import { getBranches, getBranchById, getBranchProductsTable, upsertBranchProduct } from "@/lib/branches";
import { baseProducts } from "@/lib/catalog-data";
import { hashPassword } from "@/lib/server/security";

const ORDER_LIFETIME_MS = 30 * 60 * 1000;

/*
  Demo model layer for the Simba Supermarket System.
  These JS objects mirror the requested database design:

  User: id, name, email, password, role, branch_id
  Branch: id, name, location
  Product: id, name, price, description
  BranchProduct: id, branch_id, product_id, stock_quantity
  Order: id, user_id, branch_id, status, total_amount, created_at, expires_at
  OrderItem: id, order_id, product_id, quantity
  Payment: id, order_id, amount_paid, payment_type

  In production, these repositories can be swapped for Prisma/SQL models
  without changing the route or UI contracts.
*/

const users = [
  {
    id: "user-owner",
    name: "Simba Owner",
    email: "owner@simba.rw",
    password: hashPassword("owner123"),
    role: "owner",
    branch_id: null,
  },
  {
    id: "user-admin",
    name: "Simba Admin",
    email: "admin@simba.rw",
    password: hashPassword("admin123"),
    role: "admin",
    branch_id: null,
  },
  {
    id: "user-rep-kimironko",
    name: "Kimironko Representative",
    email: "rep@simba.rw",
    password: hashPassword("rep123"),
    role: "representative",
    branch_id: "branch-kimironko",
  },
  {
    id: "user-buyer",
    name: "Simba Buyer",
    email: "buyer@simba.rw",
    password: hashPassword("buyer123"),
    role: "buyer",
    branch_id: null,
  },
];

const orders = [];
const orderItems = [];
const payments = [];
const reviews = [];

function createId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function normalizeNullableId(value) {
  if (value === undefined || value === null) return null;
  const next = String(value).trim();
  return next.length ? next : null;
}

function normalizeReviewRating(rating) {
  const numericRating = Number(rating);

  if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
    throw new Error("Rating must be an integer between 1 and 5.");
  }

  return numericRating;
}

function normalizeReviewComment(comment) {
  const normalized = String(comment ?? "").trim();

  if (normalized.length < 3) {
    throw new Error("Review comment must be at least 3 characters.");
  }

  if (normalized.length > 600) {
    throw new Error("Review comment cannot exceed 600 characters.");
  }

  return normalized;
}

function normalizeReviewTarget({ productId, branchId }) {
  const normalizedProductId = normalizeNullableId(productId);
  const normalizedBranchId = normalizeNullableId(branchId);

  if (!normalizedProductId && !normalizedBranchId) {
    throw new Error("Attach the review to a product or a branch.");
  }

  const parsedProductId = normalizedProductId ? Number(normalizedProductId) : null;
  if (normalizedProductId && !Number.isInteger(parsedProductId)) {
    throw new Error("Invalid product.");
  }

  if (normalizedBranchId && !getBranches().some((branch) => branch.id === normalizedBranchId)) {
    throw new Error("Invalid branch.");
  }

  return {
    productId: parsedProductId,
    branchId: normalizedBranchId,
  };
}

export function serializeReview(review) {
  const user = sanitizeUser(getUserById(review.user_id));
  const product = review.product_id ? getProductById(review.product_id) : null;
  const branch = review.branch_id ? getBranchById(review.branch_id) : null;

  return {
    id: review.id,
    user_id: review.user_id,
    user_name: user?.name ?? "Unknown Buyer",
    product_id: review.product_id,
    branch_id: review.branch_id,
    order_id: review.order_id,
    rating: review.rating,
    comment: review.comment,
    created_at: review.created_at,
    product: product
      ? {
          id: product.id,
          name: product.name,
        }
      : null,
    branch: branch
      ? {
          id: branch.id,
          name: branch.name,
          location: branch.location,
        }
      : null,
  };
}

export function sanitizeUser(user) {
  if (!user) return null;

  const { password, ...rest } = user;
  return {
    ...rest,
    branch: user.branch_id ? getBranchById(user.branch_id) : null,
  };
}

export function getUsers() {
  return users.map(sanitizeUser);
}

export function getUserByEmail(email) {
  return users.find((user) => user.email.toLowerCase() === String(email).toLowerCase()) ?? null;
}

export function getUserById(userId) {
  return users.find((user) => user.id === userId) ?? null;
}

export function createBuyer({ name, email, password }) {
  const existing = getUserByEmail(email);
  if (existing) {
    throw new Error("A user with this email already exists.");
  }

  const user = {
    id: createId("user"),
    name,
    email,
    password: hashPassword(password),
    role: "buyer",
    branch_id: null,
  };

  users.push(user);
  return sanitizeUser(user);
}

export function assignUserBranch({ userId, branchId }) {
  const user = getUserById(userId);
  if (!user) {
    throw new Error("User not found.");
  }

  user.branch_id = branchId;
  return sanitizeUser(user);
}

export function getProducts() {
  return baseProducts;
}

export function getProductById(productId) {
  return baseProducts.find((product) => product.id === Number(productId)) ?? null;
}

export function updateBranchInventory({ branchId, productId, stockQuantity }) {
  return upsertBranchProduct({ branchId, productId, stockQuantity });
}

export function expireStaleOrders(now = new Date()) {
  orders.forEach((order) => {
    if (order.status === "active" && new Date(order.expires_at) <= now) {
      order.status = "canceled";
    }
  });
}

function getOrderBalance(orderId) {
  const order = orders.find((entry) => entry.id === orderId);
  const paid = payments
    .filter((payment) => payment.order_id === orderId)
    .reduce((sum, payment) => sum + payment.amount_paid, 0);

  return {
    total: order?.total_amount ?? 0,
    paid,
    remaining: Math.max(0, (order?.total_amount ?? 0) - paid),
  };
}

export function createOrder({ userId, branchId, items, paymentType }) {
  expireStaleOrders();

  if (!items?.length) {
    throw new Error("Cart is empty.");
  }

  const lineItems = items.map((item) => {
    const product = getProductById(item.productId);
    if (!product) {
      throw new Error(`Product ${item.productId} not found.`);
    }

    const stock = getBranchProductsTable().find(
      (branchProduct) => branchProduct.branch_id === branchId && branchProduct.product_id === Number(item.productId)
    );

    if (!stock || stock.stock_quantity < item.quantity) {
      throw new Error(`${product.name} is not available in the selected branch.`);
    }

    return {
      id: createId("order-item"),
      product,
      product_id: product.id,
      quantity: Number(item.quantity),
    };
  });

  const subtotal = lineItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = lineItems.length ? 2500 : 0;
  const total = subtotal + deliveryFee;
  const createdAt = new Date();
  const expiresAt = new Date(createdAt.getTime() + ORDER_LIFETIME_MS);

  const order = {
    id: createId("order"),
    user_id: userId,
    branch_id: branchId,
    status: paymentType === "full" ? "completed" : "active",
    total_amount: total,
    created_at: createdAt.toISOString(),
    expires_at: expiresAt.toISOString(),
  };

  orders.push(order);

  lineItems.forEach((item) => {
    orderItems.push({
      id: item.id,
      order_id: order.id,
      product_id: item.product_id,
      quantity: item.quantity,
    });

    updateBranchInventory({
      branchId,
      productId: item.product_id,
      stockQuantity:
        (getBranchProductsTable().find(
          (branchProduct) => branchProduct.branch_id === branchId && branchProduct.product_id === item.product_id
        )?.stock_quantity ?? 0) - item.quantity,
    });
  });

  recordPayment({
    orderId: order.id,
    amountPaid: paymentType === "deposit" ? Math.ceil(total * 0.2) : total,
    paymentType,
  });

  return getOrderById(order.id);
}

export function recordPayment({ orderId, amountPaid, paymentType }) {
  const order = orders.find((entry) => entry.id === orderId);
  if (!order) {
    throw new Error("Order not found.");
  }

  payments.push({
    id: createId("payment"),
    order_id: orderId,
    amount_paid: Number(amountPaid),
    payment_type: paymentType,
  });

  const balance = getOrderBalance(orderId);
  if (balance.remaining <= 0) {
    order.status = "completed";
  }

  return {
    orderId,
    ...balance,
  };
}

export function updateOrderStatus({ orderId, status }) {
  const order = orders.find((entry) => entry.id === orderId);
  if (!order) {
    throw new Error("Order not found.");
  }

  const allowedStatuses = ["active", "completed", "canceled"];
  const normalizedStatus = String(status ?? "").trim().toLowerCase();

  if (!allowedStatuses.includes(normalizedStatus)) {
    throw new Error("Invalid order status.");
  }

  order.status = normalizedStatus;
  return getOrderById(orderId);
}

export function getOrderById(orderId) {
  expireStaleOrders();

  const order = orders.find((entry) => entry.id === orderId);
  if (!order) return null;

  const items = orderItems
    .filter((item) => item.order_id === order.id)
    .map((item) => ({
      ...item,
      product: getProductById(item.product_id),
    }));

  const orderPayments = payments.filter((payment) => payment.order_id === order.id);
  const user = sanitizeUser(getUserById(order.user_id));
  const branch = getBranchById(order.branch_id);

  return {
    ...order,
    user,
    branch,
    items,
    payments: orderPayments,
    balance: getOrderBalance(order.id),
  };
}

export function getOrdersForSession(session) {
  expireStaleOrders();

  const visibleOrders =
    session.role === "owner" || session.role === "admin"
      ? orders
      : session.role === "representative"
        ? orders.filter((order) => order.branch_id === session.branchId)
        : orders.filter((order) => order.user_id === session.userId);

  return visibleOrders.map((order) => getOrderById(order.id));
}

export function createReview({ userId, orderId, productId, branchId, rating, comment }) {
  const user = getUserById(userId);
  if (!user) {
    throw new Error("User not found.");
  }

  if (user.role !== "buyer") {
    throw new Error("Only buyers can submit reviews.");
  }

  const order = getOrderById(orderId);
  if (!order) {
    throw new Error("Order not found.");
  }

  if (order.user?.id !== userId) {
    throw new Error("You can only review your own orders.");
  }

  if (order.status !== "completed") {
    throw new Error("Reviews can only be submitted after order completion.");
  }

  const target = normalizeReviewTarget({ productId, branchId });

  if (target.productId) {
    const hasProductInOrder = order.items.some((item) => item.product_id === target.productId);
    if (!hasProductInOrder) {
      throw new Error("You can only review products included in the selected order.");
    }
  }

  if (target.branchId && target.branchId !== order.branch?.id) {
    throw new Error("Branch review must match the order branch.");
  }

  if (target.productId) {
    const existingProductReview = reviews.find(
      (review) => review.order_id === order.id && review.product_id === target.productId
    );

    if (existingProductReview) {
      throw new Error("You already reviewed this product for the selected order.");
    }
  }

  if (!target.productId && target.branchId) {
    const existingBranchReview = reviews.find(
      (review) => review.order_id === order.id && !review.product_id && review.branch_id === target.branchId
    );

    if (existingBranchReview) {
      throw new Error("You already reviewed this branch for the selected order.");
    }
  }

  const review = {
    id: createId("review"),
    user_id: userId,
    product_id: target.productId,
    branch_id: target.branchId,
    order_id: order.id,
    rating: normalizeReviewRating(rating),
    comment: normalizeReviewComment(comment),
    created_at: new Date().toISOString(),
  };

  reviews.push(review);
  return serializeReview(review);
}

export function deleteReview(reviewId) {
  const index = reviews.findIndex((review) => review.id === reviewId);

  if (index === -1) {
    return null;
  }

  const [deleted] = reviews.splice(index, 1);
  return serializeReview(deleted);
}

export function getReviews({ productId, branchId } = {}) {
  const normalizedProductIdRaw = normalizeNullableId(productId);
  const normalizedProductId = normalizedProductIdRaw === null ? null : Number(normalizedProductIdRaw);
  const normalizedBranchId = normalizeNullableId(branchId);

  let filtered = reviews;

  if (normalizedProductId !== null && !Number.isInteger(normalizedProductId)) {
    throw new Error("Invalid product.");
  }

  if (normalizedProductId !== null) {
    filtered = filtered.filter((review) => review.product_id === normalizedProductId);
  }

  if (normalizedBranchId !== null) {
    filtered = filtered.filter((review) => review.branch_id === normalizedBranchId);
  }

  return [...filtered]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .map(serializeReview);
}

export function getProductRatingSummary(productId) {
  const normalizedProductId = Number(productId);
  const productReviews = reviews.filter((review) => review.product_id === normalizedProductId);
  const count = productReviews.length;
  const average = count
    ? Number((productReviews.reduce((sum, review) => sum + review.rating, 0) / count).toFixed(1))
    : 0;

  return { count, average };
}

export function getBranchRatingSummary(branchId) {
  const normalizedBranchId = normalizeNullableId(branchId);
  const branchReviews = reviews.filter((review) => review.branch_id === normalizedBranchId);
  const count = branchReviews.length;
  const average = count
    ? Number((branchReviews.reduce((sum, review) => sum + review.rating, 0) / count).toFixed(1))
    : 0;

  return { count, average };
}

export function getDashboardMetrics(session) {
  expireStaleOrders();

  const visibleOrders = getOrdersForSession(session);
  const visibleBranches =
    session.role === "representative"
      ? getBranches().filter((branch) => branch.id === session.branchId)
      : getBranches();

  const visibleUsers =
    session.role === "owner"
      ? getUsers()
      : session.role === "admin"
        ? getUsers().filter((user) => user.role !== "owner")
        : [];

  const branchProducts =
    session.role === "representative"
      ? getBranchProductsTable().filter((item) => item.branch_id === session.branchId)
      : getBranchProductsTable();

  return {
    orderCount: visibleOrders.length,
    activeOrders: visibleOrders.filter((order) => order.status === "active").length,
    completedOrders: visibleOrders.filter((order) => order.status === "completed").length,
    totalRevenue: visibleOrders.reduce((sum, order) => sum + order.balance.paid, 0),
    outstandingRevenue: visibleOrders.reduce((sum, order) => sum + order.balance.remaining, 0),
    branchCount: visibleBranches.length,
    userCount: visibleUsers.length,
    branchProductCount: branchProducts.length,
  };
}

export function getLowStockProducts(session, limit = 8) {
  const threshold = 10;
  const visibleBranchProducts =
    session.role === "representative"
      ? getBranchProductsTable().filter((item) => item.branch_id === session.branchId)
      : getBranchProductsTable();

  return visibleBranchProducts
    .filter((item) => item.stock_quantity <= threshold)
    .map((item) => ({
      id: item.id,
      branch: getBranchById(item.branch_id),
      product: getProductById(item.product_id),
      stockQuantity: item.stock_quantity,
    }))
    .sort((a, b) => a.stockQuantity - b.stockQuantity || a.product.name.localeCompare(b.product.name))
    .slice(0, limit);
}

export function getBranchPerformanceSummary(session) {
  expireStaleOrders();

  const visibleBranches =
    session.role === "representative"
      ? getBranches().filter((branch) => branch.id === session.branchId)
      : getBranches();

  return visibleBranches.map((branch) => {
    const branchOrders = orders.filter((order) => order.branch_id === branch.id);
    const branchRevenue = branchOrders.reduce((sum, order) => sum + getOrderBalance(order.id).paid, 0);
    const branchOutstanding = branchOrders.reduce((sum, order) => sum + getOrderBalance(order.id).remaining, 0);
    const branchInventory = getBranchProductsTable().filter((item) => item.branch_id === branch.id);
    const lowStockCount = branchInventory.filter((item) => item.stock_quantity <= 10).length;

    return {
      branch,
      orderCount: branchOrders.length,
      completedOrders: branchOrders.filter((order) => order.status === "completed").length,
      activeOrders: branchOrders.filter((order) => order.status === "active").length,
      revenue: branchRevenue,
      outstanding: branchOutstanding,
      lowStockCount,
      productCount: branchInventory.length,
    };
  });
}

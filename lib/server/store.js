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

function createId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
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

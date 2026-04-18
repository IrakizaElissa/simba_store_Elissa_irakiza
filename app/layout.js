import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";
import { Header } from "@/components/header";

export const metadata = {
  title: {
    default: "Simba Store",
    template: "%s | Simba Store",
  },
  description:
    "Simba Store is a modern e-commerce experience inspired by Amazon-style shopping, with product discovery, search, filters, cart management, and responsive design.",
  keywords: ["Simba Store", "e-commerce", "online shopping", "Rwanda", "Next.js"],
  openGraph: {
    title: "Simba Store",
    description: "A modern marketplace shopping experience built with Next.js.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-slate-100 text-slate-950 antialiased dark:bg-slate-950 dark:text-slate-50">
        <AppProviders>
          <div className="min-h-screen">
            <Header />
            {children}
          </div>
        </AppProviders>
      </body>
    </html>
  );
}

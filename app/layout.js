import "./globals.css";

export const metadata = {
  title: "Dev Idea Vault",
  description: "A full-stack serverless mini project built for Vercel deployment.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
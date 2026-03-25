import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body className="min-h-full flex flex-col">
        {" "}
        <nav style={{ padding: "10px", background: "#eee" }}>
          <Link href="/">Home</Link> | <Link href="/products">Products</Link>
        </nav>
        <main style={{ padding: "20px" }}>{children}</main>
      </body>
    </html>
  );
}

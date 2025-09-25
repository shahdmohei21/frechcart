// app/layout.tsx
import "./globals.css";
import MainLayout from "../components/MainLayout";

export const metadata = {
  title: "Fresh Cart",
  description: "Shopping app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}

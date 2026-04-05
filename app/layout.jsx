import "./globals.css";

export const metadata = {
  title: "Zorvyn — Financial Intelligence Suite",
  description: "AI-powered wealth intelligence, transaction management and financial insights for Kushal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

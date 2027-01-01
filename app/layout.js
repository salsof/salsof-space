import "./globals.css";

export const metadata = {
  title: "Salsof Space",
  description: "An interactive portfolio shaped like a pastel hotel."
};

export const viewport = {
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" />
        <link rel="stylesheet" href="/transition.css" />
        <script src="/transition.js" />
      </head>
      <body>{children}</body>
    </html>
  );
}

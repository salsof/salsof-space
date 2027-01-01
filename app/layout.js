export const metadata = {
  title: "Salsof Space",
  description: "An interactive portfolio shaped like a pastel hotel."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

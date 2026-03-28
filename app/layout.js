import "./globals.css";

export const metadata = {
  title: "Rin Bopharoth | Pharmacy Student Portfolio",
  description: "A professional web portfolio for a pharmacy student.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

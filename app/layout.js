import "./globals.css";

export const metadata = {
  title: "RAGEBITE",
  description: "RAGEBITE is a product design and development company. We design, build and improve custom software for businesses, with one team accountable for the work.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

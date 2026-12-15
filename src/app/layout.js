import "./globals.css";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata = {
  title: "BerryX Systems",
  description:
    "RxFlow by BerryX Systems — the all-in-one pharma distribution and field-sales platform. Billing, stock, secondary sales and the CBO field app in one system.",
  openGraph: {
    title: "BerryX Systems",
    description:
      "RxFlow by BerryX Systems — run your entire pharma business on one platform.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="js">
      <body>{children}</body>
    </html>
  );
}

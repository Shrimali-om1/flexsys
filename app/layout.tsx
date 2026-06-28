import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flexsys Gummi Hoses Pvt. Ltd. — Quality · Performance · Assurance",
  description:
    "Flexsys Gummi Hoses Pvt. Ltd. — manufacturer of high pressure hydraulic, steam and industrial rubber hoses. Pan-India dealer network, Ahmedabad, India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&family=Lato:ital,wght@0,300;0,400;0,700;1,400&family=Oswald:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

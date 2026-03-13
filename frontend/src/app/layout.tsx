import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins, Roboto } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto",
});
const roboto = Roboto({ 
  subsets: ['latin'],
  weight: ["100","200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "TripNest",
  description: "TripNes is a travel planning application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" href="favicon.png" type="image/x-icon" />
      </head>
      <body className={`${poppins.variable} ${roboto.variable}`}>
        <Providers>
            {children}
            <Toaster position="top-center" />
        </Providers>
        </body>
    </html>
  )
}
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "URSCRAP",
  description: "The B2B Scrap Material Platform is an online marketplace where companies can buy and sell scrap materials. It supports three user roles: Admin, Seller, and Buyer. Sellers can list products after admin approval and buyers can contact sellers directly or through a “Deal with Us” option. The system includes features like membership-based posting, post approvals, and admin-managed transactions.",
  icons: {
    icon: '/urscrap-logo.jpg',
  },
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";

import {
  Geist,
  Geist_Mono,
} from "next/font/google";

import "./globals.css";

import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable:
    "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono =
  Geist_Mono({
    variable:
      "--font-geist-mono",
    subsets: ["latin"],
  });

export const metadata:
  Metadata = {

  title:
    "HostBill - Billing Management",

  description:
    "Professional Hosting & Ads Billing Management System",

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (

    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >

      <body
  suppressHydrationWarning={true}
  className="bg-[#020617] text-white antialiased"
>

        {/* TOAST */}

        <Toaster
          position="top-right"
          toastOptions={{

            duration: 3000,

            style: {

              background:
                "#0f172a",

              color:
                "#fff",

              border:
                "1px solid rgba(255,255,255,0.1)",

              borderRadius:
                "18px",

              padding:
                "16px",

              fontWeight:
                "600",

            },

            success: {

              iconTheme: {

                primary:
                  "#22c55e",

                secondary:
                  "#fff",

              },

            },

            error: {

              iconTheme: {

                primary:
                  "#ef4444",

                secondary:
                  "#fff",

              },

            },

          }}
        />

        {children}

      </body>

    </html>

  );

}
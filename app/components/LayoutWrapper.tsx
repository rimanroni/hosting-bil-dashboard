"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useRouter,
  usePathname,
} from "next/navigation";

import Sidebar from "./Sidebar";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {

  const router =
    useRouter();

  const pathname =
    usePathname();

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const isLoggedIn =
      localStorage.getItem(
        "hostbill_logged_in"
      );

    // LOGIN PAGE ALLOW
    if (
      pathname === "/login"
    ) {

      setLoading(false);

      return;

    }

    // NOT LOGGED IN
    if (!isLoggedIn) {

      router.push(
        "/login"
      );

      return;

    }

    setLoading(false);

  }, [pathname, router]);

  // LOADING SCREEN

  if (loading) {

    return (

      <div className="min-h-screen bg-[#020617] flex items-center justify-center">

        <div className="text-center">

          <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>

          <h2 className="text-3xl font-black text-white">

            HostBill

          </h2>

          <p className="text-gray-400 mt-2">

            Secure Loading...

          </p>

        </div>

      </div>

    );

  }

  return (

    <div className="flex bg-[#020617] min-h-screen overflow-hidden">

      {/* SIDEBAR */}

      <Sidebar />

      {/* PAGE CONTENT */}

      <main className="flex-1 p-4 lg:p-6 overflow-y-auto lg:ml-0 mt-[80px] lg:mt-0">

        {children}

      </main>

    </div>

  );

}
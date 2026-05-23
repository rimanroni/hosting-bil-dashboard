"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  PlusCircle,
  Wallet,
 Megaphone,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { useState } from "react";

export default function Sidebar() {

  const pathname =
    usePathname();

  const [isOpen, setIsOpen] =
    useState(false);

  const menuItems = [

    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },

    {
      name: "Clients",
      href: "/clients",
      icon: Users,
    },

    {
      name: "Add Client",
      href: "/add-client",
      icon: PlusCircle,
    },

    {
      name: "Payments",
      href: "/payments",
      icon: Wallet,
    },

    {
      name: "Ads Clients",
      href: "/ads",
      icon: Megaphone,
    },

    {
      name: "Analytics",
      href: "/analytics",
      icon: BarChart3,
    },

    {
      name: "Settings",
      href: "/settings",
      icon: Settings,
    },

  ];

  const logout = () => {

    localStorage.removeItem(
      "hostbill_logged_in"
    );

    window.location.href =
      "/login";

  };

  return (

    <>

      {/* MOBILE TOPBAR */}

      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#020617]/95 backdrop-blur-xl border-b border-white/10 px-5 py-4 flex items-center justify-between">

        <Link href="/dashboard">

          <h1 className="text-3xl font-black text-white">

            Host
            <span className="text-blue-500">
              Bill
            </span>

          </h1>

        </Link>

        <button
          onClick={() =>
            setIsOpen(!isOpen)
          }
          className="text-white"
        >

          {isOpen ? (
            <X size={30} />
          ) : (
            <Menu size={30} />
          )}

        </button>

      </div>

      {/* OVERLAY */}

      {isOpen && (

        <div
          onClick={() =>
            setIsOpen(false)
          }
          className="lg:hidden fixed inset-0 bg-black/60 z-40"
        />

      )}

      {/* SIDEBAR */}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 w-[280px] bg-[#020617]/95 backdrop-blur-2xl border-r border-white/10 min-h-screen flex flex-col justify-between transition-all duration-300

        ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >

        <div>

          {/* LOGO */}

          <div className="p-6 pt-24 lg:pt-6">

            <Link href="/dashboard">

              <h1 className="text-5xl font-black text-white cursor-pointer">

                Host
                <span className="text-blue-500">
                  Bill
                </span>

              </h1>

            </Link>

            <p className="text-gray-400 mt-2 text-sm">

              Billing Management

            </p>

          </div>

          {/* MENU */}

          <nav className="px-4 space-y-3">

            {menuItems.map(
              (item) => {

                const Icon =
                  item.icon;

                const isActive =
                  pathname ===
                  item.href;

                return (

                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() =>
                      setIsOpen(false)
                    }
                    className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all text-white font-semibold border

                    ${
                      isActive
                        ? "bg-blue-600 border-blue-500 shadow-lg shadow-blue-500/30 scale-[1.02]"
                        : "bg-white/5 border-white/5 hover:bg-white/10 hover:scale-[1.01]"
                    }`}
                  >

                    <Icon size={22} />

                    <span>
                      {item.name}
                    </span>

                  </Link>

                );

              }
            )}

          </nav>

        </div>

        {/* FOOTER */}

        <div className="p-4">

          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 rounded-3xl p-5 mb-4 border border-green-500/20">

            <p className="text-gray-400 text-sm">

              Active System

            </p>

            <h2 className="text-4xl font-black text-green-400 mt-2">

              ONLINE

            </h2>

            <p className="text-xs text-gray-500 mt-2 break-all">

              hostingbill.xyz

            </p>

          </div>

          {/* LOGOUT */}

          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-3 bg-red-500/20 hover:bg-red-500/30 text-red-400 py-4 rounded-2xl font-bold transition-all"
          >

            <LogOut size={20} />

            Logout

          </button>

        </div>

      </aside>

    </>

  );

}
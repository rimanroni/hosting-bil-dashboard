"use client";

import Sidebar from "../components/Sidebar";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {

  const [clients, setClients] =
    useState<any[]>([]);

  const [payments, setPayments] =
    useState<any[]>([]);

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData = async () => {

    const {
      data: clientsData,
    } = await supabase
      .from("clients")
      .select("*");

    const {
      data: paymentsData,
    } = await supabase
      .from("payments")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    setClients(clientsData || []);

    setPayments(paymentsData || []);

  };

  // TOTAL REVENUE
  const totalRevenue =
    clients.reduce(
      (acc, client) =>
        acc +
        Number(
          client.amount || 0
        ),
      0
    );

  // PAID REVENUE
  const paidRevenue =
    payments.reduce(
      (acc, payment) =>
        acc +
        Number(
          payment.amount || 0
        ),
      0
    );

  // DUE
  const dueRevenue =
    totalRevenue -
    paidRevenue;

  // TOTAL CLIENTS
  const totalClients =
    clients.length;

  // HOSTING CLIENTS
  const hostingClients =
    clients.filter(
      (client) =>
        client.service_type ===
        "Hosting"
    );

  // ADS CLIENTS
  const adsClients =
    clients.filter(
      (client) =>
        client.service_type ===
        "Facebook Ads"
    );

  // HOSTING REVENUE
  const hostingRevenue =
    hostingClients.reduce(
      (acc, client) =>
        acc +
        Number(
          client.amount || 0
        ),
      0
    );

  // ADS REVENUE
  const adsRevenue =
    adsClients.reduce(
      (acc, client) =>
        acc +
        Number(
          client.amount || 0
        ),
      0
    );

  // ADS PROFIT
  const adsProfit =
    adsClients.reduce(
      (acc, client) =>
        acc +
        Number(
          client.profit || 0
        ),
      0
    );

  // TODAY
  const today =
    new Date();

  // RENEWALS
  const renewalClients =
    [...clients]

      .filter(
        (client) =>
          client.renewal_date
      )

      .sort((a, b) => {

        const dateA =
          new Date(
            a.renewal_date
          ).getTime();

        const dateB =
          new Date(
            b.renewal_date
          ).getTime();

        return dateA - dateB;

      });

  // OVERDUE
  const overdueClients =
    renewalClients.filter(
      (client) => {

        const renewal =
          new Date(
            client.renewal_date
          );

        return renewal < today;

      }
    );

  return (

    <div className="min-h-screen bg-[#020817] flex">

      <Sidebar />

      <div className="flex-1 p-5 text-white overflow-x-hidden">

        {/* HEADER */}

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

          <div>

            <h1 className="text-5xl lg:text-6xl font-black">

              Billing Dashboard

            </h1>

            <p className="text-gray-400 mt-2 text-lg">

              Hosting & Ads Billing Management

            </p>

          </div>

          <div className="flex flex-wrap gap-3">

            <Link
              href="/add-client"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-4 rounded-2xl font-bold transition"
            >

              + Add Client

            </Link>

            <Link
              href="/clients"
              className="bg-[#1e293b] hover:bg-[#334155] px-6 py-4 rounded-2xl font-bold transition"
            >

              Clients

            </Link>

            <Link
              href="/payments"
              className="bg-green-600 hover:bg-green-700 px-6 py-4 rounded-2xl font-bold transition"
            >

              Payments

            </Link>

          </div>

        </div>

        {/* TOP STATS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-5">

          <div className="bg-gradient-to-br from-blue-600/20 to-cyan-500/10 border border-blue-500/20 rounded-3xl p-6">

            <p className="text-gray-400">

              Total Revenue

            </p>

            <h2 className="text-5xl font-black text-blue-400 mt-3">

              ৳{totalRevenue}

            </h2>

          </div>

          <div className="bg-gradient-to-br from-green-600/20 to-emerald-500/10 border border-green-500/20 rounded-3xl p-6">

            <p className="text-gray-400">

              Paid Revenue

            </p>

            <h2 className="text-5xl font-black text-green-400 mt-3">

              ৳{paidRevenue}

            </h2>

          </div>

          <div className="bg-gradient-to-br from-yellow-600/20 to-orange-500/10 border border-yellow-500/20 rounded-3xl p-6">

            <p className="text-gray-400">

              Due Revenue

            </p>

            <h2 className="text-5xl font-black text-yellow-400 mt-3">

              ৳{dueRevenue}

            </h2>

          </div>

          <div className="bg-gradient-to-br from-red-600/20 to-pink-500/10 border border-red-500/20 rounded-3xl p-6">

            <p className="text-gray-400">

              Overdue Clients

            </p>

            <h2 className="text-5xl font-black text-red-400 mt-3">

              {overdueClients.length}

            </h2>

          </div>

        </div>

        {/* SECOND ROW */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-5">

          <div className="bg-[#0f172a] rounded-3xl p-6 border border-white/10">

            <p className="text-gray-400">

              Total Clients

            </p>

            <h2 className="text-5xl font-black text-white mt-3">

              {totalClients}

            </h2>

          </div>

          <div className="bg-[#0f172a] rounded-3xl p-6 border border-white/10">

            <p className="text-gray-400">

              Hosting Revenue

            </p>

            <h2 className="text-5xl font-black text-cyan-400 mt-3">

              ৳{hostingRevenue}

            </h2>

            <p className="text-sm text-gray-400 mt-2">

              {hostingClients.length} Hosting Clients

            </p>

          </div>

          <div className="bg-[#0f172a] rounded-3xl p-6 border border-white/10">

            <p className="text-gray-400">

              Ads Revenue

            </p>

            <h2 className="text-5xl font-black text-pink-400 mt-3">

              ৳{adsRevenue}

            </h2>

            <p className="text-sm text-gray-400 mt-2">

              Profit: ৳{adsProfit}

            </p>

          </div>

          <div className="bg-[#0f172a] rounded-3xl p-6 border border-white/10">

            <p className="text-gray-400">

              Total Payments

            </p>

            <h2 className="text-5xl font-black text-green-400 mt-3">

              {payments.length}

            </h2>

          </div>

        </div>

        {/* MAIN GRID */}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

          {/* RENEWAL TABLE */}

          <div className="xl:col-span-2 bg-[#0f172a] rounded-3xl border border-white/10 overflow-hidden">

            <div className="p-6 border-b border-white/10">

              <h2 className="text-3xl font-black">

                Running Renewal Dates

              </h2>

              <p className="text-gray-400 mt-1">

                Upcoming & overdue hosting renewals

              </p>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-[#172554]">

                  <tr>

                    <th className="text-left p-5">

                      Client

                    </th>

                    <th className="text-left p-5">

                      Service

                    </th>

                    <th className="text-left p-5">

                      Amount

                    </th>

                    <th className="text-left p-5">

                      Renewal

                    </th>

                    <th className="text-left p-5">

                      Status

                    </th>

                  </tr>

                </thead>

                <tbody>

                  {renewalClients.length === 0 ? (

                    <tr>

                      <td
                        colSpan={5}
                        className="p-10 text-center text-gray-400"
                      >

                        No renewal data found

                      </td>

                    </tr>

                  ) : (

                    renewalClients.map(
                      (
                        client,
                        index
                      ) => {

                        const renewalDate =
                          new Date(
                            client.renewal_date
                          );

                        const diffDays =
                          Math.ceil(
                            (
                              renewalDate.getTime() -
                              today.getTime()
                            ) /
                              (
                                1000 *
                                60 *
                                60 *
                                24
                              )
                          );

                        return (

                          <tr
                            key={index}
                            className="border-b border-white/5"
                          >

                            <td className="p-5 font-bold">

                              {client.client_name}

                            </td>

                            <td className="p-5">

                              {client.service_type}

                            </td>

                            <td className="p-5 text-yellow-400 font-bold">

                              ৳{client.amount}

                            </td>

                            <td className="p-5">

                              {client.renewal_date}

                            </td>

                            <td className="p-5">

                              {diffDays > 0 ? (

                                <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl text-sm font-bold">

                                  {diffDays} Days Left

                                </span>

                              ) : diffDays === 0 ? (

                                <span className="bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-xl text-sm font-bold">

                                  Today

                                </span>

                              ) : (

                                <span className="bg-red-500/20 text-red-400 px-4 py-2 rounded-xl text-sm font-bold">

                                  {Math.abs(
                                    diffDays
                                  )}{" "}
                                  Days Overdue

                                </span>

                              )}

                            </td>

                          </tr>

                        );

                      }
                    )

                  )}

                </tbody>

              </table>

            </div>

          </div>

          {/* RECENT PAYMENTS */}

          <div className="bg-[#0f172a] rounded-3xl border border-white/10 p-6">

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-3xl font-black">

                Recent Payments

              </h2>

              <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-bold">

                Live

              </span>

            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">

              {payments.length > 0 ? (

                payments.slice(0, 10).map(
                  (
                    payment,
                    index
                  ) => (

                    <div
                      key={index}
                      className="bg-[#111827] border border-white/5 rounded-2xl p-4"
                    >

                      <div className="flex items-center justify-between mb-2">

                        <h3 className="font-bold text-lg">

                          {
                            payment.client_name
                          }

                        </h3>

                        <span className="text-green-400 font-black">

                          ৳
                          {
                            payment.amount
                          }

                        </span>

                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-400">

                        <span>

                          {
                            payment.payment_method ||
                            "Manual"
                          }

                        </span>

                        <span>

                          {new Date(
                            payment.created_at
                          ).toLocaleDateString()}

                        </span>

                      </div>

                    </div>

                  )
                )

              ) : (

                <div className="text-center text-gray-400 py-10">

                  No payments found

                </div>

              )}

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}
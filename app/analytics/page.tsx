"use client";

import { useEffect, useState } from "react";

import LayoutWrapper from "../components/LayoutWrapper";

import { supabase } from "../lib/supabase";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function AnalyticsPage() {

  const [clients, setClients] =
    useState<any[]>([]);

  const [payments, setPayments] =
    useState<any[]>([]);

  useEffect(() => {

    fetchData();

  }, []);

  async function fetchData() {

    const {
      data: clientData,
    } = await supabase
      .from("clients")
      .select("*");

    const {
      data: paymentData,
    } = await supabase
      .from("payments")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    setClients(
      clientData || []
    );

    setPayments(
      paymentData || []
    );

  }

  // TOTAL REVENUE

  const totalRevenue =
    clients.reduce(
      (sum, client) =>
        sum +
        Number(
          client.amount || 0
        ),
      0
    );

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
          "Ads" ||
        client.service_type ===
          "Facebook Ads"
    );

  // HOSTING REVENUE

  const hostingRevenue =
    hostingClients.reduce(
      (sum, client) =>
        sum +
        Number(
          client.amount || 0
        ),
      0
    );

  // ADS REVENUE

  const adsRevenue =
    adsClients.reduce(
      (sum, client) =>
        sum +
        Number(
          client.amount || 0
        ),
      0
    );

  // PAID REVENUE

  const paidRevenue =
    payments.reduce(
      (sum, payment) =>
        sum +
        Number(
          payment.amount || 0
        ),
      0
    );

  // DUE REVENUE

  const dueRevenue =
    totalRevenue -
    paidRevenue;

  // ACTIVE CLIENTS

  const activeClients =
    clients.filter(
      (client) =>
        client.status ===
        "Active"
    );

  // OVERDUE CLIENTS

  const overdueClients =
    clients.filter(
      (client) =>
        client.status ===
        "Overdue"
    );

  // PROFIT

  const totalProfit =
    adsClients.reduce(
      (sum, client) =>
        sum +
        Number(
          client.profit || 0
        ),
      0
    );

  // CHART DATA

  const revenueData = [

    {
      name: "Hosting",
      value: hostingRevenue,
    },

    {
      name: "Ads",
      value: adsRevenue,
    },

  ];

  const paymentChartData = [

    {
      name: "Paid",
      value: paidRevenue,
    },

    {
      name: "Due",
      value: dueRevenue,
    },

  ];

  return (

    <LayoutWrapper>

      <div className="pb-10 space-y-6">

        {/* HEADER */}

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

          <div>

            <h1 className="text-4xl lg:text-6xl font-black text-white">

              Analytics

            </h1>

            <p className="text-gray-400 mt-2 text-lg">

              Business analytics & financial overview

            </p>

          </div>

          <div className="bg-green-500/10 border border-green-500/20 px-5 py-4 rounded-2xl">

            <p className="text-green-400 font-bold">

              Live Analytics Active

            </p>

          </div>

        </div>

        {/* TOP STATS */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 border border-green-500/20 rounded-3xl p-7">

            <p className="text-gray-400">

              Total Revenue

            </p>

            <h2 className="text-5xl font-black text-green-400 mt-4">

              ৳{totalRevenue}

            </h2>

          </div>

          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/5 border border-cyan-500/20 rounded-3xl p-7">

            <p className="text-gray-400">

              Paid Revenue

            </p>

            <h2 className="text-5xl font-black text-cyan-400 mt-4">

              ৳{paidRevenue}

            </h2>

          </div>

          <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/5 border border-yellow-500/20 rounded-3xl p-7">

            <p className="text-gray-400">

              Due Revenue

            </p>

            <h2 className="text-5xl font-black text-yellow-400 mt-4">

              ৳{dueRevenue}

            </h2>

          </div>

          <div className="bg-gradient-to-br from-pink-500/10 to-purple-500/5 border border-pink-500/20 rounded-3xl p-7">

            <p className="text-gray-400">

              Total Profit

            </p>

            <h2 className="text-5xl font-black text-pink-400 mt-4">

              ৳{totalProfit}

            </h2>

          </div>

        </div>

        {/* CLIENT STATS */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-7">

            <p className="text-gray-400">

              Total Clients

            </p>

            <h2 className="text-5xl font-black text-blue-400 mt-4">

              {clients.length}

            </h2>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-7">

            <p className="text-gray-400">

              Active Clients

            </p>

            <h2 className="text-5xl font-black text-green-400 mt-4">

              {activeClients.length}

            </h2>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-7">

            <p className="text-gray-400">

              Overdue Clients

            </p>

            <h2 className="text-5xl font-black text-red-400 mt-4">

              {overdueClients.length}

            </h2>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-7">

            <p className="text-gray-400">

              Total Payments

            </p>

            <h2 className="text-5xl font-black text-purple-400 mt-4">

              {payments.length}

            </h2>

          </div>

        </div>

        {/* CHARTS */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {/* BAR CHART */}

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

            <h2 className="text-3xl font-black text-white mb-6">

              Revenue Breakdown

            </h2>

            <div className="h-[350px]">

              <ResponsiveContainer width="100%" height="100%">

                <BarChart data={revenueData}>

                  <XAxis dataKey="name" />

                  <YAxis />

                  <Tooltip />

                  <Bar
                    dataKey="value"
                    radius={[12, 12, 0, 0]}
                    fill="#06b6d4"
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

          {/* PIE CHART */}

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

            <h2 className="text-3xl font-black text-white mb-6">

              Payment Overview

            </h2>

            <div className="h-[350px]">

              <ResponsiveContainer width="100%" height="100%">

                <PieChart>

                  <Pie
                    data={paymentChartData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={110}
                    label
                  >

                    <Cell fill="#22c55e" />

                    <Cell fill="#facc15" />

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>

        {/* RECENT PAYMENTS */}

        <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">

          <div className="p-6 border-b border-white/10">

            <h2 className="text-3xl font-black text-white">

              Recent Payments

            </h2>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[700px]">

              <thead className="bg-white/5">

                <tr className="text-left text-white">

                  <th className="p-5">

                    Client

                  </th>

                  <th className="p-5">

                    Amount

                  </th>

                  <th className="p-5">

                    Method

                  </th>

                  <th className="p-5">

                    TRX ID

                  </th>

                  <th className="p-5">

                    Status

                  </th>

                </tr>

              </thead>

              <tbody>

                {payments.length === 0 ? (

                  <tr>

                    <td
                      colSpan={5}
                      className="text-center py-12 text-gray-500"
                    >

                      No payment history found

                    </td>

                  </tr>

                ) : (

                  payments
                    .slice(0, 8)
                    .map(
                      (
                        payment: any
                      ) => (

                        <tr
                          key={payment.id}
                          className="border-t border-white/5"
                        >

                          <td className="p-5 text-white font-semibold">

                            {
                              payment.client_name
                            }

                          </td>

                          <td className="p-5 text-yellow-400 font-bold">

                            ৳
                            {
                              payment.amount
                            }

                          </td>

                          <td className="p-5 text-white">

                            {
                              payment.payment_method
                            }

                          </td>

                          <td className="p-5 text-cyan-400">

                            {
                              payment.trx_id
                            }

                          </td>

                          <td className="p-5">

                            <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-bold">

                              {
                                payment.status
                              }

                            </span>

                          </td>

                        </tr>

                      )
                    )

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </LayoutWrapper>

  );

}
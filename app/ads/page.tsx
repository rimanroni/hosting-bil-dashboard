"use client";

import {
  useEffect,
  useState,
} from "react";

import LayoutWrapper from "../components/LayoutWrapper";

import { supabase } from "../lib/supabase";

export default function AdsPage() {

  const [clients, setClients] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    fetchAdsClients();

  }, []);

  const fetchAdsClients =
    async () => {

      setLoading(true);

      const { data, error } =
        await supabase
          .from("clients")
          .select("*")
          .eq(
            "service_type",
            "Facebook Ads"
          );

      if (!error && data) {

        setClients(data);

      }

      setLoading(false);

    };

  const totalBudget =
    clients.reduce(
      (sum, client) =>
        sum +
        Number(
          client.monthly_budget || 0
        ),
      0
    );

  const totalProfit =
    clients.reduce(
      (sum, client) =>
        sum +
        Number(
          client.profit || 0
        ),
      0
    );

  return (

    <LayoutWrapper>

      <div className="space-y-8">

        {/* HEADER */}

        <div>

          <h1 className="text-5xl lg:text-7xl font-black text-white">

            Ads Clients

          </h1>

          <p className="text-gray-400 mt-3 text-lg">

            Facebook ads client management

          </p>

        </div>

        {/* STATS */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <p className="text-gray-400 text-lg">

              Total Ads Clients

            </p>

            <h2 className="text-6xl font-black text-pink-400 mt-4">

              {clients.length}

            </h2>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <p className="text-gray-400 text-lg">

              Monthly Budget

            </p>

            <h2 className="text-6xl font-black text-yellow-400 mt-4">

              ৳{totalBudget}

            </h2>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <p className="text-gray-400 text-lg">

              Profit

            </p>

            <h2 className="text-6xl font-black text-green-400 mt-4">

              ৳{totalProfit}

            </h2>

          </div>

        </div>

        {/* CLIENTS TABLE */}

        <div className="bg-white/5 border border-white/10 rounded-[35px] overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-white/5">

                <tr className="text-left text-white">

                  <th className="px-6 py-5">
                    Client
                  </th>

                  <th className="px-6 py-5">
                    WhatsApp
                  </th>

                  <th className="px-6 py-5">
                    Website
                  </th>

                  <th className="px-6 py-5">
                    Monthly Budget
                  </th>

                  <th className="px-6 py-5">
                    Ad Spend
                  </th>

                  <th className="px-6 py-5">
                    Profit
                  </th>

                </tr>

              </thead>

              <tbody>

                {loading ? (

                  <tr>

                    <td
                      colSpan={6}
                      className="text-center py-16 text-gray-400"
                    >

                      Loading...

                    </td>

                  </tr>

                ) : clients.length ===
                  0 ? (

                  <tr>

                    <td
                      colSpan={6}
                      className="text-center py-16 text-gray-500"
                    >

                      No ads clients found

                    </td>

                  </tr>

                ) : (

                  clients.map(
                    (client) => (

                      <tr
                        key={client.id}
                        className="border-t border-white/5 hover:bg-white/5 transition-all"
                      >

                        <td className="px-6 py-6">

                          <h2 className="text-white font-bold text-lg">

                            {
                              client.client_name
                            }

                          </h2>

                        </td>

                        <td className="px-6 py-6 text-green-400 font-semibold">

                          {
                            client.whatsapp
                          }

                        </td>

                        <td className="px-6 py-6">

                          <a
                            href={
                              client.website
                            }
                            target="_blank"
                            className="text-blue-400 underline"
                          >

                            {
                              client.website
                            }

                          </a>

                        </td>

                        <td className="px-6 py-6 text-yellow-400 font-bold">

                          ৳
                          {
                            client.monthly_budget ||
                            0
                          }

                        </td>

                        <td className="px-6 py-6 text-red-400 font-bold">

                          ৳
                          {
                            client.ad_spend ||
                            0
                          }

                        </td>

                        <td className="px-6 py-6 text-green-400 font-bold">

                          ৳
                          {
                            client.profit ||
                            0
                          }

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
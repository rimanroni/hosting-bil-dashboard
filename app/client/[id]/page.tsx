"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function ClientDetailsPage() {

  const params = useParams();

  const router = useRouter();

  const [client, setClient] =
    useState<any>(null);

  useEffect(() => {

    fetch("/api/clients")
      .then((res) => res.json())
      .then((data) => {

        const foundClient =
          data.find(
            (item: any) =>
              item.id == params.id
          );

        setClient(foundClient);
      });

  }, [params.id]);

  if (!client) {

    return (
      <div className="min-h-screen bg-[#020617] text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  const whatsappMessage = `Hello ${client.clientName}

Service: ${client.serviceType}
Amount: ৳${client.amount}
Renewal: ${client.dueDate}

Invoice:
https://hosting.clickboostwebs.tech/invoice/${client.id}`;

  const whatsappUrl =
    `https://wa.me/88${client.phone}?text=${encodeURIComponent(whatsappMessage)}`;

  return (

    <div className="min-h-screen bg-[#020617] text-white p-6">

      <div className="max-w-7xl mx-auto">

        {/* TOP */}

        <div className="flex items-center justify-between mb-8">

          <div>

            <h1 className="text-5xl font-black">
              {client.clientName}
            </h1>

            <p className="text-gray-400 mt-2">
              Full Client Profile & Billing
            </p>

          </div>

          <button
            onClick={() =>
              router.push("/clients")
            }
            className="bg-white/10 hover:bg-white/20 px-5 py-3 rounded-2xl"
          >
            ← Back
          </button>

        </div>

        {/* GRID */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT */}

          <div className="lg:col-span-2 space-y-6">

            {/* CLIENT CARD */}

            <div className="bg-[#0f172a] border border-white/10 rounded-3xl p-8">

              <div className="flex items-center justify-between">

                <div>

                  <h2 className="text-4xl font-black">
                    {client.clientName}
                  </h2>

                  <p className="text-gray-400 mt-3">
                    {client.phone}
                  </p>

                </div>

                <div>

                  <span
                    className={`px-5 py-2 rounded-full text-sm font-bold

                    ${
                      client.status === "Paid"
                        ? "bg-green-500/20 text-green-400"

                        : client.status === "Overdue"
                        ? "bg-red-500/20 text-red-400"

                        : "bg-yellow-500/20 text-yellow-400"
                    }

                    `}
                  >

                    {client.status}

                  </span>

                </div>

              </div>

            </div>

            {/* WEBSITE */}

            <div className="bg-[#0f172a] border border-white/10 rounded-3xl p-8">

              <h2 className="text-2xl font-bold mb-5">
                Website / Assets
              </h2>

              <div className="space-y-4">

                {
                  client.websites &&
                  client.websites.length > 0

                    ? client.websites.map(
                        (
                          site: string,
                          index: number
                        ) => (

                          <div
                            key={index}
                            className="bg-white/5 rounded-2xl p-4"
                          >

                            <p className="text-blue-400">
                              {site}
                            </p>

                          </div>
                        )
                      )

                    : (

                      <div className="bg-white/5 rounded-2xl p-4">

                        No Website Added

                      </div>
                    )
                }

              </div>

            </div>

            {/* NOTES */}

            <div className="bg-[#0f172a] border border-white/10 rounded-3xl p-8">

              <h2 className="text-2xl font-bold mb-5">
                Notes
              </h2>

              <div className="bg-white/5 rounded-2xl p-5 text-gray-300">

                {
                  client.notes ||
                  "No Notes Added"
                }

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="space-y-6">

            {/* BILLING */}

            <div className="bg-[#0f172a] border border-white/10 rounded-3xl p-8">

              <h2 className="text-2xl font-bold mb-5">
                Billing Info
              </h2>

              <div className="space-y-4">

                <div className="bg-white/5 rounded-2xl p-4">

                  <p className="text-gray-400 text-sm">
                    Service
                  </p>

                  <h3 className="text-xl font-bold mt-2">
                    {client.serviceType}
                  </h3>

                </div>

                <div className="bg-white/5 rounded-2xl p-4">

                  <p className="text-gray-400 text-sm">
                    Amount
                  </p>

                  <h3 className="text-3xl font-black text-yellow-400 mt-2">
                    ৳{client.amount}
                  </h3>

                </div>

                <div className="bg-white/5 rounded-2xl p-4">

                  <p className="text-gray-400 text-sm">
                    Renewal Date
                  </p>

                  <h3 className="text-xl font-bold mt-2">
                    {client.dueDate}
                  </h3>

                </div>

              </div>

            </div>

            {/* ADS */}

            <div className="bg-[#0f172a] border border-white/10 rounded-3xl p-8">

              <h2 className="text-2xl font-bold mb-5">
                Ads Info
              </h2>

              <div className="space-y-4">

                <div className="bg-white/5 rounded-2xl p-4">

                  <p className="text-gray-400 text-sm">
                    Facebook Page
                  </p>

                  <h3 className="mt-2 text-blue-400 break-all">
                    {
                      client.facebookPage ||
                      "Not Added"
                    }
                  </h3>

                </div>

                <div className="bg-white/5 rounded-2xl p-4">

                  <p className="text-gray-400 text-sm">
                    Ad Budget
                  </p>

                  <h3 className="text-3xl font-black text-pink-400 mt-2">
                    ৳
                    {
                      client.monthlyBudget || 0
                    }
                  </h3>

                </div>

                <div className="bg-white/5 rounded-2xl p-4">

                  <p className="text-gray-400 text-sm">
                    Profit
                  </p>

                  <h3 className="text-3xl font-black text-green-400 mt-2">
                    ৳
                    {
                      client.profit || 0
                    }
                  </h3>

                </div>

              </div>

            </div>

            {/* ACTION */}

            <div className="bg-[#0f172a] border border-white/10 rounded-3xl p-8">

              <h2 className="text-2xl font-bold mb-5">
                Quick Actions
              </h2>

              <div className="space-y-4">

                <a
                  href={whatsappUrl}
                  target="_blank"
                  className="block bg-green-600 hover:bg-green-700 text-center px-5 py-4 rounded-2xl font-bold"
                >
                  WhatsApp Client
                </a>

                <button
                  onClick={() =>
                    router.push(
                      `/invoice/${client.id}`
                    )
                  }
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-black px-5 py-4 rounded-2xl font-bold"
                >
                  View Invoice
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import LayoutWrapper from "../../components/LayoutWrapper";
import { supabase } from "@/lib/supabase";

export default function InvoicePage() {

  const params = useParams();

  const id = params.id;

  const [client, setClient] =
    useState<any>(null);

  useEffect(() => {

    fetchClient();

  }, []);

  const fetchClient = async () => {

    const { data, error } =
      await supabase
        .from("clients")
        .select("*")
        .eq("id", id)
        .single();

    if (!error) {

      setClient(data);

    }
  };

  const handlePrint = () => {

    window.print();

  };

  const handleWhatsApp = () => {

    if (!client) return;

    const website =
      client.website ||
      "No website";

    const websiteLink =
      website !== "No website"
        ? website.startsWith("http")
          ? website
          : `https://${website}`
        : "No website";

    const message = `IMPORTANT RENEWAL NOTICE

Hello ${client.client_name},

Your hosting renewal payment is currently pending.

━━━━━━━━━━━━━━━
Website: ${websiteLink}
Service: ${client.service_type}
Invoice Amount: BDT ${client.amount}
Renewal Date: ${client.renewal_date}
━━━━━━━━━━━━━━━

To avoid service interruption please complete your payment immediately.

If payment is not completed within 7 days:

- Your website may go OFFLINE
- Hosting access can be suspended
- Server data can be permanently removed

PAYMENT NUMBER:
01326552304

Payment Methods:
- bKash Personal
- Nagad Personal
- Rocket Personal

Send Money Only

After payment send your transaction ID for confirmation.

HostBill Billing Department`;

    window.open(
      `https://wa.me/88${client.whatsapp}?text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  if (!client) {

    return (

      <LayoutWrapper >

        <div className="text-white">

          Loading...

        </div>

      </LayoutWrapper>
    );
  }

  return (

    <LayoutWrapper>

      <div className="max-w-2xl mx-auto pb-10">

        {/* TOP */}

        <div className="flex items-center justify-between mb-4">

          <div>

            <h1 className="text-3xl font-black text-white">

              Invoice

            </h1>

            <p className="text-sm text-gray-400">

              Professional Client Billing

            </p>

          </div>

          <div className="flex gap-2">

            <button
              onClick={handlePrint}
              className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-xl text-white font-bold text-sm"
            >

              Print

            </button>

            <button
              onClick={handleWhatsApp}
              className="bg-green-500 hover:bg-green-600 px-5 py-2 rounded-xl text-white font-bold text-sm"
            >

              WhatsApp

            </button>

          </div>

        </div>

        {/* CARD */}

        <div className="bg-[#071a47] border border-[#1c2f63] rounded-3xl p-6">

          {/* HEADER */}

          <div className="flex justify-between items-start border-b border-[#22366d] pb-5">

            <div>

              <h2 className="text-5xl font-black text-blue-500">

                HostBill

              </h2>

              <p className="text-gray-400 text-sm mt-1">

                Premium Hosting Platform

              </p>

            </div>

            <div className="text-right">

              <h2 className="text-4xl font-black text-white">

                INVOICE

              </h2>

              <p className="text-gray-400 text-sm mt-2">

                Invoice ID: #{client.id}

              </p>

              <p className="text-gray-400 text-sm">

                Renewal: {client.renewal_date}

              </p>
              <p className="text-gray-400 text-sm">

  Date: {new Date().toLocaleDateString()}

</p>

            </div>

          </div>

          {/* CLIENT */}

          <div className="grid md:grid-cols-2 gap-6 mt-6">

            <div>

              <p className="text-gray-500 uppercase text-xs tracking-widest mb-3">

                Bill To

              </p>

              <h2 className="text-3xl font-black text-white">

                {client.client_name}

              </h2>

              <p className="text-green-400 mt-2 text-sm">

                {client.whatsapp}

              </p>

              {client.website && (

                <a
                  href={
                    client.website.startsWith(
                      "http"
                    )
                      ? client.website
                      : `https://${client.website}`
                  }
                  target="_blank"
                  className="text-blue-400 underline text-sm mt-2 block"
                >

                  {client.website}

                </a>

              )}

            </div>

            {/* PAYMENT */}

            <div className="bg-[#11285f] rounded-2xl p-5 h-fit">

              <p className="text-gray-400 text-sm">

                Payment Status

              </p>

              <div className="inline-block bg-yellow-500/20 text-yellow-400 px-4 py-1 rounded-full text-sm font-bold mt-3">

                {client.status || "UNPAID"}

              </div>

              <div className="mt-5">

                <p className="text-gray-400 text-sm">

                  Total Amount

                </p>

                <h1 className="text-6xl font-black text-blue-400 mt-1">

                  ৳{client.amount}

                </h1>

              </div>

            </div>

          </div>

          {/* SERVICE */}

          <div className="mt-6 border border-[#22366d] rounded-2xl overflow-hidden">

            <div className="grid grid-cols-3 bg-[#11285f] px-5 py-4 text-sm font-bold text-white">

              <span>Service</span>

              <span>Status</span>

              <span className="text-right">

                Amount

              </span>

            </div>

            <div className="grid grid-cols-3 px-5 py-5 items-center">

              <div>

                <h2 className="text-2xl font-black text-white">

                  {client.service_type}

                </h2>

                <p className="text-gray-500 text-sm mt-1">

                  Monthly Subscription

                </p>

              </div>

              <div>

                <span className="bg-green-500/20 text-green-400 px-4 py-1 rounded-full text-sm font-bold">

                  Active

                </span>

              </div>

              <div className="text-right">

                <h2 className="text-4xl font-black text-white">

                  ৳{client.amount}

                </h2>

              </div>

            </div>

          </div>

          {/* TOTAL */}

          <div className="flex justify-end mt-6">

            <div className="bg-[#11285f] rounded-2xl p-5 w-full md:w-[280px]">

              <div className="flex justify-between text-gray-300 text-sm">

                <span>Subtotal</span>

                <span>

                  ৳{client.amount}

                </span>

              </div>

              <div className="flex justify-between text-gray-300 text-sm mt-3">

                <span>Tax</span>

                <span>৳0</span>

              </div>

              <div className="border-t border-[#2a4384] mt-4 pt-4 flex justify-between items-center">

                <span className="text-3xl font-black text-white">

                  Total

                </span>

                <span className="text-5xl font-black text-blue-400">

                  ৳{client.amount}

                </span>

              </div>

            </div>

          </div>

          {/* FOOTER */}

          <div className="border-t border-[#22366d] mt-7 pt-5 text-center">

            <h2 className="text-3xl font-black text-white">

              Thank you for your business ❤️

            </h2>

            <p className="text-gray-400 text-sm mt-2">

              Automatically generated by HostBill

            </p>

          </div>

        </div>

      </div>

    </LayoutWrapper>
  );
}
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import LayoutWrapper from "../../components/LayoutWrapper";
import { supabase } from "../../../lib/supabase";

export default function ClientDetailsPage() {

  const params = useParams();

  const [client, setClient] =
    useState<any>(null);

  const [payments, setPayments] =
    useState<any[]>([]);

  const [paymentStatus, setPaymentStatus] =
    useState("Pending");

  const [daysLeft, setDaysLeft] =
    useState(0);

  useEffect(() => {

    fetchClient();

  }, []);

  const fetchClient = async () => {

    const { data } = await supabase
      .from("clients")
      .select("*")
      .eq("id", params.id)
      .single();

    setClient(data);

    if (data) {

      checkPayment(data);

      fetchPayments(
        data.client_name
      );

    }

  };

  const fetchPayments = async (
    clientName: string
  ) => {

    const { data } = await supabase
      .from("payments")
      .select("*")
      .eq(
        "client_name",
        clientName
      )
      .order("created_at", {
        ascending: false,
      });

    if (data) {

      setPayments(data);

    }

  };

  const checkPayment = async (
    clientData: any
  ) => {

    const today = new Date();

    const renewalDate =
      new Date(
        clientData.renewal_date
      );

    const diffTime =
      renewalDate.getTime() -
      today.getTime();

    const diffDays = Math.ceil(
      diffTime /
        (
          1000 *
          60 *
          60 *
          24
        )
    );

    setDaysLeft(diffDays);

    const {
      data: payments,
    } = await supabase
      .from("payments")
      .select("*")
      .eq(
        "client_name",
        clientData.client_name
      );

    const hasPayment =
      payments &&
      payments.length > 0;

    if (
      hasPayment &&
      diffDays > 3
    ) {

      setPaymentStatus(
        "Paid"
      );

    } else {

      setPaymentStatus(
        "Pending"
      );

    }

  };

  const handleWhatsApp = () => {

    const website =
      client?.website ||
      "No website";

    const websiteLink =
      website !== "No website"
        ? website.startsWith(
            "http"
          )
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

      <LayoutWrapper>

        <div className="flex items-center justify-center h-[70vh]">

          <div className="text-center">

            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

            <p className="text-white text-lg font-bold">

              Loading Client...

            </p>

          </div>

        </div>

      </LayoutWrapper>

    );

  }

  return (

    <LayoutWrapper>

      <div className="space-y-6">

        {/* HEADER */}

        <div className="bg-gradient-to-r from-[#071739] to-[#0A1E48] border border-[#16325B] rounded-3xl p-8">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

            <div>

              <h1 className="text-5xl font-black text-white mb-2">

                {client.client_name}

              </h1>

              <p className="text-gray-400 text-lg">

                Premium Client Management Panel

              </p>

            </div>

            <div className="flex flex-wrap gap-3">

              <button
                onClick={handleWhatsApp}
                className="bg-green-500 hover:bg-green-600 transition-all duration-300 text-white px-6 py-3 rounded-2xl font-bold shadow-lg"
              >

                WhatsApp

              </button>

              <Link href={`/invoice/${client.id}`}>

                <button className="bg-yellow-500 hover:bg-yellow-600 transition-all duration-300 text-black px-6 py-3 rounded-2xl font-bold shadow-lg">

                  Create Invoice

                </button>

              </Link>

            </div>

          </div>

        </div>

        {/* TOP STATS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

          <div className="bg-[#071739] border border-[#16325B] rounded-3xl p-6">

            <p className="text-gray-400 text-sm mb-2">

              Total Amount

            </p>

            <h2 className="text-5xl font-black text-blue-400">

              ৳{client.amount}

            </h2>

          </div>

          <div className="bg-[#071739] border border-[#16325B] rounded-3xl p-6">

            <p className="text-gray-400 text-sm mb-2">

              Service Type

            </p>

            <h2 className="text-3xl font-black text-white">

              {client.service_type}

            </h2>

          </div>

          <div className="bg-[#071739] border border-[#16325B] rounded-3xl p-6">

            <p className="text-gray-400 text-sm mb-2">

              Days Left

            </p>

            <h2 className="text-4xl font-black text-green-400">

              {daysLeft}

            </h2>

          </div>

          <div className="bg-[#071739] border border-[#16325B] rounded-3xl p-6">

            <p className="text-gray-400 text-sm mb-2">

              Payment Status

            </p>

            <span
              className={`inline-block px-5 py-2 rounded-full text-sm font-bold ${
                paymentStatus === "Paid"
                  ? "bg-green-500/20 text-green-400"
                  : "bg-yellow-500/20 text-yellow-400"
              }`}
            >

              {paymentStatus}

            </span>

          </div>

        </div>

        {/* MAIN GRID */}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* CLIENT INFO */}

          <div className="bg-[#071739] border border-[#16325B] rounded-3xl p-7">

            <h2 className="text-3xl font-black text-white mb-6">

              Client Information

            </h2>

            <div className="space-y-6">

              <div>

                <p className="text-gray-400 text-sm mb-1">

                  WhatsApp Number

                </p>

                <h3 className="text-3xl font-black text-green-400">

                  {client.whatsapp}

                </h3>

              </div>

              <div>

                <p className="text-gray-400 text-sm mb-1">

                  Renewal Date

                </p>

                <h3 className="text-2xl font-bold text-white">

                  {client.renewal_date}

                </h3>

              </div>

              <div>

                <p className="text-gray-400 text-sm mb-1">

                  Current Status

                </p>

                <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-bold">

                  Active Client

                </span>

              </div>

            </div>

          </div>

          {/* WEBSITE */}

          <div className="bg-[#071739] border border-[#16325B] rounded-3xl p-7">

            <h2 className="text-3xl font-black text-white mb-6">

              Website & Assets

            </h2>

            <div className="space-y-6">

              <div>

                <p className="text-gray-400 text-sm mb-2">

                  Website

                </p>

                {client.website ? (

                  <a
                    href={
                      client.website.startsWith(
                        "http"
                      )
                        ? client.website
                        : `https://${client.website}`
                    }
                    target="_blank"
                    className="text-blue-400 underline break-all text-lg"
                  >

                    {client.website}

                  </a>

                ) : (

                  <p className="text-gray-500">

                    No Website

                  </p>

                )}

              </div>

              <div>

                <p className="text-gray-400 text-sm mb-2">

                  Facebook Page

                </p>

                {client.facebook_page ? (

                  <a
                    href={client.facebook_page}
                    target="_blank"
                    className="text-blue-400 underline break-all text-lg"
                  >

                    Open Facebook Page

                  </a>

                ) : (

                  <p className="text-gray-500">

                    No Facebook Page

                  </p>

                )}

              </div>

            </div>

          </div>

          {/* QUICK ACTION */}

          <div className="bg-[#071739] border border-[#16325B] rounded-3xl p-7">

            <h2 className="text-3xl font-black text-white mb-6">

              Quick Actions

            </h2>

            <div className="flex flex-col gap-4">

              <button
                onClick={handleWhatsApp}
                className="w-full bg-green-500 hover:bg-green-600 transition-all duration-300 py-4 rounded-2xl text-white font-bold text-lg"
              >

                WhatsApp Message

              </button>

              <Link href={`/invoice/${client.id}`}>

                <button className="w-full bg-yellow-500 hover:bg-yellow-600 transition-all duration-300 py-4 rounded-2xl text-black font-bold text-lg">

                  Create Invoice

                </button>

              </Link>

              <Link href={`/edit-client/${client.id}`}>

                <button className="w-full bg-blue-500 hover:bg-blue-600 transition-all duration-300 py-4 rounded-2xl text-white font-bold text-lg">

                  Edit Client

                </button>

              </Link>

            </div>

          </div>

        </div>

        {/* PAYMENT HISTORY */}

        <div className="bg-[#071739] border border-[#16325B] rounded-3xl p-7">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-3xl font-black text-white">

              Payment History

            </h2>

            <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-bold">

              Live Records

            </span>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b border-[#16325B]">

                  <th className="text-left text-gray-400 py-4">

                    Date

                  </th>

                  <th className="text-left text-gray-400 py-4">

                    Amount

                  </th>

                  <th className="text-left text-gray-400 py-4">

                    Method

                  </th>

                  <th className="text-left text-gray-400 py-4">

                    Status

                  </th>

                </tr>

              </thead>

              <tbody>

                {payments.length > 0 ? (

                  payments.map(
                    (
                      payment,
                      index
                    ) => (

                      <tr
                        key={index}
                        className="border-b border-[#16325B]"
                      >

                        <td className="py-5 text-white">

                          {new Date(
                            payment.created_at
                          ).toLocaleDateString()}

                        </td>

                        <td className="py-5 text-green-400 font-black">

                          ৳{payment.amount}

                        </td>

                        <td className="py-5 text-blue-400">

                          {payment.payment_method || "Manual"}

                        </td>

                        <td className="py-5">

                          <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-bold">

                            Paid

                          </span>

                        </td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan={4}
                      className="py-10 text-center text-gray-500"
                    >

                      No payment history found

                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </LayoutWrapper>

  );

}
"use client";

import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { supabase } from "@/lib/supabase";

interface Payment {
  id: number;
  client_name: string;
  amount: string;
  payment_method: string;
  trx_id: string;
  status: string;
  notes: string;
  created_at: string;
}

export default function PaymentsPage() {

  const [payments, setPayments] =
    useState<Payment[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  useEffect(() => {

    fetchPayments();

  }, []);

  // FETCH PAYMENTS

  const fetchPayments = async () => {

    setLoading(true);

    const { data, error } =
      await supabase
        .from("payments")
        .select("*")
        .order("id", {
          ascending: false,
        });

    if (!error && data) {

      setPayments(data);

    }

    setLoading(false);

  };

  // DELETE PAYMENT

  const deletePayment = async (
    id: number
  ) => {

    const confirmDelete =
      confirm(
        "Delete this payment?"
      );

    if (!confirmDelete)
      return;

    await supabase
      .from("payments")
      .delete()
      .eq("id", id);

    fetchPayments();

  };

  // FILTER SEARCH

  const filteredPayments =
    payments.filter((payment) => {

      const searchText =
        search
          .toLowerCase()
          .trim();

      return (

        payment.client_name
          ?.toLowerCase()
          .includes(
            searchText
          ) ||

        payment.trx_id
          ?.toLowerCase()
          .includes(
            searchText
          ) ||

        payment.payment_method
          ?.toLowerCase()
          .includes(
            searchText
          ) ||

        payment.status
          ?.toLowerCase()
          .includes(
            searchText
          )

      );

    });

  // STATS

  const totalPaid =
    payments
      .filter(
        (item) =>
          item.status ===
          "Paid"
      )
      .reduce(
        (sum, item) =>
          sum +
          Number(
            item.amount || 0
          ),
        0
      );

  const totalPending =
    payments
      .filter(
        (item) =>
          item.status ===
          "Pending"
      )
      .reduce(
        (sum, item) =>
          sum +
          Number(
            item.amount || 0
          ),
        0
      );

  return (

    <div className="flex bg-[#020b3f] min-h-screen text-white">

      <Sidebar />

      <main className="flex-1 p-8">

        {/* TOP */}

        <div className="flex items-center justify-between">

          <div>

            <h1 className="text-5xl font-black">

              Payments History

            </h1>

            <p className="text-gray-400 mt-2">

              Hosting & billing payment overview

            </p>

          </div>

        </div>

        {/* ALERT */}

        <div className="bg-red-500/10 border border-red-500/20 rounded-3xl p-5 mt-8">

          <h2 className="text-2xl font-black text-red-400">

            Payment Tracking System Active

          </h2>

          <p className="text-gray-400 mt-2">

            All client payments and trx history are syncing automatically.

          </p>

        </div>

        {/* SEARCH */}

        <div className="bg-[#08174d] border border-[#1b2b6d] rounded-3xl p-5 mt-8">

          <input
            type="text"
            placeholder="Search client, trx id, payment method..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="w-full bg-[#020817] border border-[#1b2b6d] rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500"
          />

        </div>

        {/* STATS */}

        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div className="bg-[#08174d] border border-[#1b2b6d] rounded-3xl p-6">

            <p className="text-gray-400">

              Total Payments

            </p>

            <h2 className="text-6xl font-black mt-3 text-blue-400">

              {
                payments.length
              }

            </h2>

          </div>

          <div className="bg-[#08174d] border border-[#1b2b6d] rounded-3xl p-6">

            <p className="text-gray-400">

              Paid Amount

            </p>

            <h2 className="text-6xl font-black mt-3 text-green-400">

              ৳{totalPaid}

            </h2>

          </div>

          <div className="bg-[#08174d] border border-[#1b2b6d] rounded-3xl p-6">

            <p className="text-gray-400">

              Pending Amount

            </p>

            <h2 className="text-6xl font-black mt-3 text-yellow-400">

              ৳{totalPending}

            </h2>

          </div>

        </div>

        {/* TABLE */}

        <div className="bg-[#08174d] border border-[#1b2b6d] rounded-3xl overflow-hidden mt-8">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-[#10215f]">

                <tr>

                  <th className="p-5 text-left">
                    Client
                  </th>

                  <th className="p-5 text-left">
                    Amount
                  </th>

                  <th className="p-5 text-left">
                    Method
                  </th>

                  <th className="p-5 text-left">
                    TRX ID
                  </th>

                  <th className="p-5 text-left">
                    Status
                  </th>

                  <th className="p-5 text-left">
                    Date
                  </th>

                  <th className="p-5 text-left">
                    Notes
                  </th>

                  <th className="p-5 text-left">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {loading ? (

                  <tr>

                    <td
                      colSpan={8}
                      className="text-center p-10 text-gray-400"
                    >

                      Loading...

                    </td>

                  </tr>

                ) : filteredPayments.length ===
                  0 ? (

                  <tr>

                    <td
                      colSpan={8}
                      className="text-center p-10 text-gray-400"
                    >

                      No payments found

                    </td>

                  </tr>

                ) : (

                  filteredPayments.map(
                    (payment) => (

                      <tr
                        key={
                          payment.id
                        }
                        className="border-t border-[#1b2b6d]"
                      >

                        {/* CLIENT */}

                        <td className="p-5 font-bold text-white">

                          {
                            payment.client_name
                          }

                        </td>

                        {/* AMOUNT */}

                        <td className="p-5 font-black text-3xl text-white">

                          ৳
                          {
                            payment.amount
                          }

                        </td>

                        {/* METHOD */}

                        <td className="p-5">

                          <span
                            className={`px-4 py-2 rounded-full text-sm font-bold ${
                              payment.payment_method
                                ?.toLowerCase()
                                .includes("bkash")

                                ? "bg-pink-500/20 text-pink-400"

                                : payment.payment_method
                                    ?.toLowerCase()
                                    .includes("nagad")

                                ? "bg-orange-500/20 text-orange-400"

                                : payment.payment_method
                                    ?.toLowerCase()
                                    .includes("rocket")

                                ? "bg-purple-500/20 text-purple-400"

                                : "bg-blue-500/20 text-blue-400"
                            }`}
                          >

                            {
                              payment.payment_method
                            }

                          </span>

                        </td>

                        {/* TRX */}

                        <td className="p-5 text-yellow-400 font-bold">

                          {
                            payment.trx_id
                          }

                        </td>

                        {/* STATUS */}

                        <td className="p-5">

                          <span
                            className={`px-4 py-2 rounded-full text-sm font-bold ${
                              payment.status ===
                              "Paid"
                                ? "bg-green-500/20 text-green-400"
                                : "bg-yellow-500/20 text-yellow-400"
                            }`}
                          >

                            {
                              payment.status
                            }

                          </span>

                        </td>

                        {/* DATE */}

                        <td className="p-5 text-gray-300">

                          {new Date(
                            payment.created_at
                          ).toLocaleString()}

                        </td>

                        {/* NOTES */}

                        <td className="p-5 text-gray-400">

                          {
                            payment.notes ||
                            "-"
                          }

                        </td>

                        {/* ACTION */}

                        <td className="p-5">

                          <button
                            onClick={() =>
                              deletePayment(
                                payment.id
                              )
                            }
                            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl text-sm font-bold transition"
                          >

                            Delete

                          </button>

                        </td>

                      </tr>

                    )
                  )

                )}

              </tbody>

            </table>

          </div>

        </div>

      </main>

    </div>

  );

}
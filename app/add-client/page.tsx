"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

export default function AddClientPage() {

  const [loading, setLoading] = useState(false);

  const [clientName, setClientName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [serviceType, setServiceType] = useState("Hosting");
  const [amount, setAmount] = useState("");
  const [renewalDate, setRenewalDate] = useState("");

  const [monthlyBudget, setMonthlyBudget] = useState("");
  const [adSpend, setAdSpend] = useState("");
  const [profit, setProfit] = useState("");

  const [facebookPage, setFacebookPage] = useState("");
  const [adAccountId, setAdAccountId] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (
      !clientName ||
      !whatsapp ||
      !amount
    ) {

     toast.success(
        "Please fill required fields"
      );

      return;
    }

    setLoading(true);

    const formattedWebsite =
      websiteUrl
        ? websiteUrl.startsWith("http")
          ? websiteUrl
          : `https://${websiteUrl}`
        : "";

    const { error } =
      await supabase
        .from("clients")
        .insert([
          {
            client_name:
              clientName,

            whatsapp:
              whatsapp,

            service_type:
              serviceType,

            amount:
              amount,

            renewal_date:
              renewalDate,

            monthly_budget:
              monthlyBudget,

            ad_spend:
              adSpend,

            profit:
              profit,

            facebook_page:
              facebookPage,

            ad_account_id:
              adAccountId,

            website:
              formattedWebsite,

            status:
              "Active",
          },
        ]);

    setLoading(false);

    if (error) {

      console.log(error);

      toast.error(
        "Failed to save client"
      );

      return;
    }

    toast.success(
      "Client Added Successfully"
    );

    setClientName("");
    setWhatsapp("");
    setServiceType("Hosting");
    setAmount("");
    setRenewalDate("");

    setMonthlyBudget("");
    setAdSpend("");
    setProfit("");

    setFacebookPage("");
    setAdAccountId("");
    setWebsiteUrl("");
  };

  return (

    <div className="min-h-screen bg-[#020b24] text-white flex">

      {/* SIDEBAR */}

      <aside className="w-[230px] bg-[#081127] border-r border-[#14203d] p-4 hidden md:flex flex-col">

        <div className="mb-8">

          <h1 className="text-4xl font-black">
            Host
            <span className="text-blue-500">
              Bill
            </span>
          </h1>

          <p className="text-gray-400 text-sm">
            Billing Management
          </p>

        </div>

        <nav className="flex flex-col gap-3">

          <Link
            href="/dashboard"
            className="bg-[#101a35] hover:bg-blue-600 transition-all rounded-2xl px-4 py-4 font-semibold"
          >
            Dashboard
          </Link>

          <Link
            href="/clients"
            className="bg-[#101a35] hover:bg-blue-600 transition-all rounded-2xl px-4 py-4 font-semibold"
          >
            Clients
          </Link>

          <Link
            href="/add-client"
            className="bg-blue-600 rounded-2xl px-4 py-4 font-semibold"
          >
            Add Client
          </Link>

          <Link
            href="/payments"
            className="bg-[#101a35] hover:bg-blue-600 transition-all rounded-2xl px-4 py-4 font-semibold"
          >
            Payments
          </Link>

          <Link
            href="/analytics"
            className="bg-[#101a35] hover:bg-blue-600 transition-all rounded-2xl px-4 py-4 font-semibold"
          >
            Analytics
          </Link>

          <Link
            href="/settings"
            className="bg-[#101a35] hover:bg-blue-600 transition-all rounded-2xl px-4 py-4 font-semibold"
          >
            Settings
          </Link>

        </nav>

        <div className="mt-auto">

          <div className="bg-[#101a35] rounded-2xl p-4 mb-4">

            <p className="text-gray-400 text-sm">
              Active System
            </p>

            <h2 className="text-5xl font-black text-green-400">
              ONLINE
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              hostingbill.xyz
            </p>

          </div>

          <button className="w-full bg-red-900/40 hover:bg-red-700 transition-all rounded-2xl py-4 font-semibold text-red-300">
            Logout
          </button>

        </div>

      </aside>

      {/* MAIN */}

      <main className="flex-1 p-6 md:p-10 overflow-y-auto">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h1 className="text-5xl md:text-7xl font-black">
              Add New Client
            </h1>

            <p className="text-gray-400 mt-2">
              Hosting & Ads Client Management
            </p>

          </div>

          <Link
            href="/dashboard"
            className="bg-[#101a35] hover:bg-blue-600 transition-all px-6 py-4 rounded-2xl font-semibold"
          >
            ← Dashboard
          </Link>

        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#0b1630] border border-[#1b2b4d] rounded-3xl p-8"
        >

          <div className="grid md:grid-cols-2 gap-8">

            {/* CLIENT NAME */}

            <div>

              <label className="block mb-3 text-gray-300">
                Client Name
              </label>

              <input
                type="text"
                value={clientName}
                onChange={(e) =>
                  setClientName(
                    e.target.value
                  )
                }
                className="w-full bg-[#020817] border border-[#1a2b52] rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            {/* WHATSAPP */}

            <div>

              <label className="block mb-3 text-gray-300">
                WhatsApp Number
              </label>

              <input
                type="text"
                value={whatsapp}
                onChange={(e) =>
                  setWhatsapp(
                    e.target.value
                  )
                }
                className="w-full bg-[#020817] border border-[#1a2b52] rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            {/* SERVICE */}

            <div>

              <label className="block mb-3 text-gray-300">
                Service Type
              </label>

              <select
                value={serviceType}
                onChange={(e) =>
                  setServiceType(
                    e.target.value
                  )
                }
                className="w-full bg-[#020817] border border-[#1a2b52] rounded-2xl px-5 py-4 outline-none"
              >

                <option>
                  Hosting
                </option>

                <option>
                  Facebook Ads
                </option>

                <option>
                  Website
                </option>

                <option>
                  SEO
                </option>

              </select>

            </div>

            {/* AMOUNT */}

            <div>

              <label className="block mb-3 text-gray-300">
                Total Amount
              </label>

              <input
                type="number"
                value={amount}
                onChange={(e) =>
                  setAmount(
                    e.target.value
                  )
                }
                className="w-full bg-[#020817] border border-[#1a2b52] rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            {/* DATE */}

            <div>

              <label className="block mb-3 text-gray-300">
                Renewal Date
              </label>

              <input
                type="date"
                value={renewalDate}
                onChange={(e) =>
                  setRenewalDate(
                    e.target.value
                  )
                }
                className="w-full bg-[#020817] border border-[#1a2b52] rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            {/* MONTHLY BUDGET */}

            <div>

              <label className="block mb-3 text-gray-300">
                Monthly Budget
              </label>

              <input
                type="number"
                value={monthlyBudget}
                onChange={(e) =>
                  setMonthlyBudget(
                    e.target.value
                  )
                }
                className="w-full bg-[#020817] border border-[#1a2b52] rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            {/* AD SPEND */}

            <div>

              <label className="block mb-3 text-gray-300">
                Ad Spend
              </label>

              <input
                type="number"
                value={adSpend}
                onChange={(e) =>
                  setAdSpend(
                    e.target.value
                  )
                }
                className="w-full bg-[#020817] border border-[#1a2b52] rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            {/* PROFIT */}

            <div>

              <label className="block mb-3 text-gray-300">
                Profit
              </label>

              <input
                type="number"
                value={profit}
                onChange={(e) =>
                  setProfit(
                    e.target.value
                  )
                }
                className="w-full bg-[#020817] border border-[#1a2b52] rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            {/* FACEBOOK */}

            <div>

              <label className="block mb-3 text-gray-300">
                Facebook Page
              </label>

              <input
                type="text"
                value={facebookPage}
                onChange={(e) =>
                  setFacebookPage(
                    e.target.value
                  )
                }
                className="w-full bg-[#020817] border border-[#1a2b52] rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            {/* AD ACCOUNT */}

            <div>

              <label className="block mb-3 text-gray-300">
                Ad Account ID
              </label>

              <input
                type="text"
                value={adAccountId}
                onChange={(e) =>
                  setAdAccountId(
                    e.target.value
                  )
                }
                className="w-full bg-[#020817] border border-[#1a2b52] rounded-2xl px-5 py-4 outline-none"
              />

            </div>

          </div>

          {/* WEBSITE */}

          <div className="mt-8">

            <label className="block mb-3 text-gray-300">
              Website URL
            </label>

            <input
              type="text"
              value={websiteUrl}
              onChange={(e) =>
                setWebsiteUrl(
                  e.target.value
                )
              }
              placeholder="example.com"
              className="w-full bg-[#020817] border border-[#1a2b52] rounded-2xl px-5 py-4 outline-none"
            />

          </div>

          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="mt-10 bg-blue-600 hover:bg-blue-700 transition-all rounded-2xl px-8 py-4 font-bold text-lg"
          >

            {
              loading
                ? "Saving..."
                : "Save Client"
            }

          </button>

        </form>

      </main>

    </div>
  );
}
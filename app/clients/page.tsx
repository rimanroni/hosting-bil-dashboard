"use client";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import Link from "next/link";
import LayoutWrapper from "../components/LayoutWrapper";
import { supabase } from "../../lib/supabase";

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [payingId, setPayingId] =
  useState<number | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchClients();
  }, []);

  // FETCH CLIENTS
  const fetchClients = async () => {
    const { data } = await supabase
      .from("clients")
      .select("*")
      .order("id", { ascending: false });

    if (data) setClients(data);
  };

  // DELETE CLIENT
  const handleDelete = async (id: number) => {
    const confirmDelete = confirm("Delete this client?");
    if (!confirmDelete) return;

    await supabase.from("clients").delete().eq("id", id);
    fetchClients();
  };

  // CLEAN URL
  const cleanUrl = (url: string) => {
    return (url || "")
      .toLowerCase()
      .trim()
      .replace("https://", "")
      .replace("http://", "")
      .replace("www.", "")
      .replaceAll("/", "");
  };

  // SEARCH FILTER
  const filteredClients = clients.filter((client) => {
    const searchText = cleanUrl(search);
    const clientName = (client.client_name || "").toLowerCase().trim();
    const whatsapp = (client.whatsapp || "").toLowerCase().trim();
    const website = cleanUrl(client.website || client.website_url || "");

    return clientName.includes(searchText) || whatsapp.includes(searchText) || website.includes(searchText);
  });

  // RENEWAL STATUS
  const getRenewalStatus = (renewalDate: string) => {
    const today = new Date();
    const renew = new Date(renewalDate);
    today.setHours(0, 0, 0, 0);
    renew.setHours(0, 0, 0, 0);

    const diff = Math.ceil((renew.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (diff < 0) return { text: `${Math.abs(diff)} Days Overdue`, className: "bg-red-500/20 text-red-400" };
    if (diff === 0) return { text: "Today", className: "bg-yellow-500/20 text-yellow-400" };
    return { text: `${diff} Days Left`, className: "bg-green-500/20 text-green-400" };
  };

  // STATS
  const hostingClients = clients.filter((c) => c.service_type === "Hosting");
  const adsClients = clients.filter((c) => c.service_type === "Facebook Ads");
  const hostingRevenue = hostingClients.reduce((sum, c) => sum + Number(c.amount || 0), 0);
  const adsRevenue = adsClients.reduce((sum, c) => sum + Number(c.amount || 0), 0);

  return (
    <LayoutWrapper>
      {/* TOP */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-5xl font-black text-white">Clients Management</h1>
          <p className="text-gray-400 mt-2 text-lg">Manage all hosting & ads clients</p>
        </div>
        <Link href="/add-client">
          <button className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white px-7 py-4 rounded-2xl font-bold">
            + Add Client
          </button>
        </Link>
      </div>

      {/* SEARCH */}
      <div className="bg-[#071739] border border-[#16325B] rounded-3xl p-5 mb-6">
        <input
          type="text"
          placeholder="Search client, phone or website..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#020817] border border-[#16325B] rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500"
        />
      </div>

      {/* TABLE */}
      <div className="bg-[#071739] border border-[#16325B] rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0B1D44]">
              <tr>
                <th className="p-5 text-left">Client</th>
                <th className="p-5 text-left">WhatsApp</th>
                <th className="p-5 text-left">Service</th>
                <th className="p-5 text-left">Amount</th>
                <th className="p-5 text-left">Renewal</th>
                <th className="p-5 text-left">Website</th>
                <th className="p-5 text-left">Status</th>
                <th className="p-5 text-left">Actions</th>
                <th className="p-5 text-left">Manage</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.length > 0 ? (
                filteredClients.map((client) => {
                  const rawNumber = (client.whatsapp || "").replace(/\D/g, "");
                  const formattedNumber = rawNumber.startsWith("88") ? rawNumber : `88${rawNumber.replace(/^0/, "")}`;
                  const renewalStatus = getRenewalStatus(client.renewal_date);

                  const whatsappMessage = `IMPORTANT RENEWAL NOTICE

Hello ${client.client_name},

Website: ${client.website || client.website_url}
Service: ${client.service_type}
Amount: BDT ${client.amount}
Renewal Date: ${client.renewal_date}

Please complete your payment.

HostBill Billing Department`;

                  return (
                    <tr key={client.id} className="border-t border-[#16325B]">
                      {/* CLIENT */}
                      <td className="p-5">
                        <Link href={`/clients/${client.id}`}>
                          <div className="cursor-pointer">
                            <h3 className="text-2xl font-bold text-white">{client.client_name}</h3>
                            <p className="text-gray-500 mt-1">ID: #{client.id}</p>
                          </div>
                        </Link>
                      </td>
                      {/* PHONE */}
                      <td className="p-5 text-green-400 font-bold">{client.whatsapp}</td>
                      {/* SERVICE */}
                      <td className="p-5">
                        <span
                          className={`px-4 py-2 rounded-full text-sm font-bold ${
                            client.service_type === "Facebook Ads" ? "bg-pink-500/20 text-pink-400" : "bg-blue-500/20 text-blue-400"
                          }`}
                        >
                          {client.service_type}
                        </span>
                      </td>
                      {/* AMOUNT */}
                      <td className="p-5 text-white text-3xl font-black">৳{client.amount}</td>
                      {/* RENEWAL */}
                      <td className="p-5 text-gray-300">{client.renewal_date}</td>
                      {/* WEBSITE */}
                      <td className="p-5">
                        <a href={client.website || client.website_url} target="_blank" className="text-blue-400 underline">
                          {client.website || client.website_url}
                        </a>
                      </td>
                      {/* STATUS */}
                      <td className="p-5">
                        <span className={`px-4 py-2 rounded-full text-sm font-bold ${renewalStatus.className}`}>{renewalStatus.text}</span>
                      </td>
                      {/* ACTIONS */}
                      <td className="p-5">
                        <div className="flex gap-2 flex-wrap">
                          {/* WHATSAPP */}
                          <a
                            href={`https://api.whatsapp.com/send?phone=${formattedNumber}&text=${encodeURIComponent(
                              whatsappMessage
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <button className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-xl text-sm font-bold text-white">WhatsApp</button>
                          </a>
                          {/* INVOICE */}
                          <Link href={`/invoice/${client.id}`}>
                            <button className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-xl text-sm font-bold text-black">Invoice</button>
                          </Link>
                          {/* PAYMENT */}
                          {/* PAYMENT */}
<button
  disabled={payingId === client.id}
  onClick={async () => {

    if (payingId === client.id) return;

    setPayingId(client.id);

    try {

      // CURRENT MONTH
      const paymentMonth = new Date()
        .toISOString()
        .slice(0, 7);

      // CHECK EXISTING PAYMENT
      const { data: existingPayment } =
        await supabase
          .from("payments")
          .select("*")
          .eq("client_id", client.id)
          .eq("payment_month", paymentMonth)
          .maybeSingle();

      // IF ALREADY PAID
      if (existingPayment) {

       toast.success("This client already paid this month!");

        return;

      }

      // INPUTS
      const trxId = prompt("Enter TRX ID");

      if (!trxId) return;

      const paymentMethod =
        prompt("Payment Method") || "Manual";

      // INSERT PAYMENT
      const { error } = await supabase
        .from("payments")
        .insert([
          {
            client_id: client.id,
            client_name: client.client_name,
            amount: client.amount,
            payment_method: paymentMethod,
            trx_id: trxId,
            status: "Paid",
            payment_month: paymentMonth,
          },
        ]);

      if (error) {

        console.log(error);

        toast.error("Payment Failed");

        return;

      }

      // NEXT RENEW DATE
      const nextDate = new Date(
        client.renewal_date
      );

      nextDate.setMonth(
        nextDate.getMonth() + 1
      );

      const formattedDate =
        nextDate.toISOString().split("T")[0];

      // UPDATE CLIENT
      await supabase
        .from("clients")
        .update({
          renewal_date: formattedDate,
        })
        .eq("id", client.id);

     toast.success("Payment Added Successfully");

      fetchClients();

    } catch (err) {

      console.log(err);

      toast.error("Something went wrong");

    } finally {

      setPayingId(null);

    }

  }}

  className={`px-4 py-2 rounded-xl text-sm font-bold text-white ${
    payingId === client.id
      ? "bg-gray-500 cursor-not-allowed"
      : "bg-cyan-500 hover:bg-cyan-600"
  }`}
>
  {payingId === client.id
    ? "Processing..."
    : "Mark Paid"}
</button>
                
                        </div>
                      </td>
                      {/* MANAGE */}
                      <td className="p-5">
                        <div className="flex gap-2">
                          <Link href={`/edit-client/${client.id}`}>
                            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl text-sm font-bold text-white">Edit</button>
                          </Link>
                            <button
  onClick={async () => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this client?"
    );

    if (!confirmDelete) return;

    await handleDelete(client.id);

  }}
  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl text-sm font-bold text-white"
>
  Delete
</button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={9} className="text-center py-10 text-gray-400">
                    No clients found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 gap-6 mt-6">
        <div className="bg-[#071739] border border-[#16325B] rounded-3xl p-7">
          <p className="text-gray-400">Hosting Revenue</p>
          <h2 className="text-5xl font-black text-blue-400 mt-4">৳{hostingRevenue}</h2>
          <p className="text-gray-500 mt-2">{hostingClients.length} Hosting Clients</p>
        </div>
        <div className="bg-[#071739] border border-[#16325B] rounded-3xl p-7">
          <p className="text-gray-400">Ads Revenue</p>
          <h2 className="text-5xl font-black text-pink-400 mt-4">৳{adsRevenue}</h2>
          <p className="text-gray-500 mt-2">{adsClients.length} Ads Clients</p>
        </div>
      </div>
    </LayoutWrapper>
  );
}
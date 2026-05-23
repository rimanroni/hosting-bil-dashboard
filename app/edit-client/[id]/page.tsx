"use client";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import LayoutWrapper from "../../components/LayoutWrapper";
import { supabase } from "../../lib/supabase";

export default function EditClientPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    client_name: "",
    whatsapp: "",
    service_type: "Hosting",
    amount: "",
    renewal_date: "",
    status: "Active",

    website: "",
    facebook_page: "",
    ad_account_id: "",

    monthly_budget: "",
    ad_spend: "",
    profit: "",

    notes: "",
  });

  useEffect(() => {
    fetchClient();
  }, []);

  const fetchClient = async () => {
    const { data, error } = await supabase
      .from("clients")
      .select("*")
      .eq("id", id)
      .single();

    if (data) {
      setFormData({
        client_name: data.client_name || "",
        whatsapp: data.whatsapp || "",
        service_type: data.service_type || "Hosting",
        amount: data.amount || "",
        renewal_date: data.renewal_date || "",
        status: data.status || "Active",

        website: data.website || "",
        facebook_page: data.facebook_page || "",
        ad_account_id: data.ad_account_id || "",

        monthly_budget: data.monthly_budget || "",
        ad_spend: data.ad_spend || "",
        profit: data.profit || "",

        notes: data.notes || "",
      });
    }

    if (error) {
      console.log(error);
     toast.success("Client load failed");
    }
  };

  const handleUpdate = async (e: any) => {
    e.preventDefault();

    setLoading(true);

    const { error } = await supabase
      .from("clients")
      .update({
        client_name: formData.client_name,
        whatsapp: formData.whatsapp,
        service_type: formData.service_type,
        amount: formData.amount,
        renewal_date: formData.renewal_date,
        status: formData.status,

        website: formData.website,
        facebook_page: formData.facebook_page,
        ad_account_id: formData.ad_account_id,

        monthly_budget: formData.monthly_budget,
        ad_spend: formData.ad_spend,
        profit: formData.profit,

        notes: formData.notes,
      })
      .eq("id", id);

    setLoading(false);

    if (error) {
      console.log(error);
     toast.error(error.message);
    } else {
      toast.success("Client Updated Successfully 😎");
      router.push("/clients");
    }
  };

  return (
    <LayoutWrapper>
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-5xl font-black text-white">
              Edit Client
            </h1>

            <p className="text-gray-400 mt-2">
              Update hosting & ads client details
            </p>
          </div>

          <button
            onClick={() => router.push("/clients")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold"
          >
            ← Back Clients
          </button>
        </div>

        <form
          onSubmit={handleUpdate}
          className="bg-white/5 border border-white/10 rounded-[35px] p-8"
        >

          <div className="grid lg:grid-cols-2 gap-8">

            <div>
              <label className="text-gray-300 mb-3 block">
                Client Name
              </label>

              <input
                type="text"
                value={formData.client_name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    client_name: e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
              />
            </div>

            <div>
              <label className="text-gray-300 mb-3 block">
                WhatsApp Number
              </label>

              <input
                type="text"
                value={formData.whatsapp}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    whatsapp: e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
              />
            </div>

            <div>
              <label className="text-gray-300 mb-3 block">
                Service Type
              </label>

              <select
                value={formData.service_type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    service_type: e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
              >
                <option>Hosting</option>
                <option>Facebook Ads</option>
              </select>
            </div>

            <div>
              <label className="text-gray-300 mb-3 block">
                Total Amount
              </label>

              <input
                type="number"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    amount: e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
              />
            </div>

            <div>
              <label className="text-gray-300 mb-3 block">
                Renewal Date
              </label>

              <input
                type="date"
                value={formData.renewal_date}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    renewal_date: e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
              />
            </div>

            <div>
              <label className="text-gray-300 mb-3 block">
                Payment Status
              </label>

              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
              >
                <option>Active</option>
                <option>Due</option>
                <option>Paid</option>
              </select>
            </div>

            <div>
              <label className="text-gray-300 mb-3 block">
                Monthly Budget
              </label>

              <input
                type="number"
                value={formData.monthly_budget}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    monthly_budget: e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
              />
            </div>

            <div>
              <label className="text-gray-300 mb-3 block">
                Ad Spend
              </label>

              <input
                type="number"
                value={formData.ad_spend}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    ad_spend: e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
              />
            </div>

            <div>
              <label className="text-gray-300 mb-3 block">
                Profit
              </label>

              <input
                type="number"
                value={formData.profit}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    profit: e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
              />
            </div>

            <div>
              <label className="text-gray-300 mb-3 block">
                Website URL
              </label>

              <input
                type="text"
                value={formData.website}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    website: e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
              />
            </div>

            <div>
              <label className="text-gray-300 mb-3 block">
                Facebook Page
              </label>

              <input
                type="text"
                value={formData.facebook_page}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    facebook_page: e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
              />
            </div>

            <div>
              <label className="text-gray-300 mb-3 block">
                Ad Account ID
              </label>

              <input
                type="text"
                value={formData.ad_account_id}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    ad_account_id: e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
              />
            </div>

          </div>

          <div className="mt-8">
            <label className="text-gray-300 mb-3 block">
              Notes
            </label>

            <textarea
              rows={5}
              value={formData.notes}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  notes: e.target.value,
                })
              }
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl font-bold"
          >
            {loading ? "Updating..." : "Update Client"}
          </button>

        </form>
      </div>
    </LayoutWrapper>
  );
}
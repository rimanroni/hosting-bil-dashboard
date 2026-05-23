"use client";

import {
  useEffect,
  useState,
} from "react";

import LayoutWrapper from "../components/LayoutWrapper";

import toast from "react-hot-toast";

export default function SettingsPage() {

  const [settings, setSettings] =
    useState({

      companyName:
        "HostBill",

      adminEmail:
        "admin@gmail.com",

      whatsapp:
        "01326552304",

      bkash:
        "01326552304",

      nagad:
        "01326552304",

      rocket:
        "01326552304",

      invoiceFooter:
        "Thank you for using HostBill",

    });

  useEffect(() => {

    const saved =
      localStorage.getItem(
        "hostbill_settings"
      );

    if (saved) {

      setSettings(
        JSON.parse(saved)
      );

    }

  }, []);

  const handleSave = () => {

    localStorage.setItem(
      "hostbill_settings",
      JSON.stringify(
        settings
      )
    );

    toast.success(
      "Settings Saved Successfully"
    );

  };

  return (

    <LayoutWrapper>

      <div className="space-y-8">

        {/* HEADER */}

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

          <div>

            <h1 className="text-4xl lg:text-6xl font-black text-white">

              Settings

            </h1>

            <p className="text-gray-400 mt-2 text-lg">

              System settings & billing configuration

            </p>

          </div>

          <div className="bg-blue-500/10 border border-blue-500/20 px-5 py-4 rounded-2xl">

            <p className="text-blue-400 font-bold">

              HostBill System Settings

            </p>

          </div>

        </div>

        {/* SETTINGS CARD */}

        <div className="bg-white/5 border border-white/10 rounded-[35px] p-6 lg:p-10 max-w-5xl">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* COMPANY */}

            <div>

              <label className="text-white block mb-3 font-semibold">

                Company Name

              </label>

              <input
                type="text"
                value={
                  settings.companyName
                }
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    companyName:
                      e.target.value,
                  })
                }
                className="w-full bg-[#020617] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition-all"
              />

            </div>

            {/* EMAIL */}

            <div>

              <label className="text-white block mb-3 font-semibold">

                Admin Email

              </label>

              <input
                type="email"
                value={
                  settings.adminEmail
                }
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    adminEmail:
                      e.target.value,
                  })
                }
                className="w-full bg-[#020617] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition-all"
              />

            </div>

            {/* WHATSAPP */}

            <div>

              <label className="text-white block mb-3 font-semibold">

                WhatsApp Number

              </label>

              <input
                type="text"
                value={
                  settings.whatsapp
                }
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    whatsapp:
                      e.target.value,
                  })
                }
                className="w-full bg-[#020617] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition-all"
              />

            </div>

            {/* BKASH */}

            <div>

              <label className="text-white block mb-3 font-semibold">

                bKash Number

              </label>

              <input
                type="text"
                value={
                  settings.bkash
                }
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    bkash:
                      e.target.value,
                  })
                }
                className="w-full bg-[#020617] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition-all"
              />

            </div>

            {/* NAGAD */}

            <div>

              <label className="text-white block mb-3 font-semibold">

                Nagad Number

              </label>

              <input
                type="text"
                value={
                  settings.nagad
                }
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    nagad:
                      e.target.value,
                  })
                }
                className="w-full bg-[#020617] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition-all"
              />

            </div>

            {/* ROCKET */}

            <div>

              <label className="text-white block mb-3 font-semibold">

                Rocket Number

              </label>

              <input
                type="text"
                value={
                  settings.rocket
                }
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    rocket:
                      e.target.value,
                  })
                }
                className="w-full bg-[#020617] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition-all"
              />

            </div>

          </div>

          {/* FOOTER */}

          <div className="mt-6">

            <label className="text-white block mb-3 font-semibold">

              Invoice Footer Message

            </label>

            <textarea
              rows={5}
              value={
                settings.invoiceFooter
              }
              onChange={(e) =>
                setSettings({
                  ...settings,
                  invoiceFooter:
                    e.target.value,
                })
              }
              className="w-full bg-[#020617] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition-all resize-none"
            />

          </div>

          {/* SAVE BTN */}

          <div className="mt-8">

            <button
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-black text-lg transition-all hover:scale-[1.02]"
            >

              Save Settings

            </button>

          </div>

        </div>

      </div>

    </LayoutWrapper>

  );

}
"use client";

import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { locales, getDictionary } from "@/i18n/dictionary";
import { useSettings } from "@/contexts/SettingsContext";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(4),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function SettingsPage() {
  const { locale, setLocale, notificationsEnabled, toggleNotifications } =
    useSettings();
  const t = getDictionary(locale);
  const [contactStatus, setContactStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setContactStatus("loading");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      setContactStatus("error");
      return;
    }

    setContactStatus("success");
    reset();
  };

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-zinc-900">
          {t.settings}
        </h1>
        <p className="text-sm text-zinc-500">
          {locale === "ar"
            ? "خصص تجربتك في التطبيق واختر ما يناسبك."
            : "Personalize the app to match your preferences."}
        </p>
      </header>

      <section className="space-y-6 rounded-[28px] border border-orange-100 bg-white/80 p-6 shadow-lg shadow-orange-100">
        <h2 className="text-lg font-semibold text-zinc-900">
          {t.language}
        </h2>
        <div className="flex flex-wrap gap-3">
          {locales.map((option) => (
            <button
              key={option}
              onClick={() => setLocale(option)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                locale === option
                  ? "border-orange-500 bg-orange-500 text-white"
                  : "border-orange-200 text-orange-600 hover:bg-orange-50"
              }`}
            >
              {t[option]}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-6 rounded-[28px] border border-orange-100 bg-white/80 p-6 shadow-lg shadow-orange-100">
        <h2 className="text-lg font-semibold text-zinc-900">
          {t.notifications}
        </h2>
        <button
          onClick={toggleNotifications}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            notificationsEnabled
              ? "bg-orange-500 text-white shadow"
              : "border border-orange-200 text-orange-600 hover:bg-orange-50"
          }`}
        >
          {notificationsEnabled ? t.notificationsOn : t.notificationsOff}
        </button>
      </section>

      <section className="space-y-6 rounded-[28px] border border-orange-100 bg-white/80 p-6 shadow-lg shadow-orange-100">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-zinc-900">
            {t.contactUs}
          </h2>
          <p className="text-sm text-zinc-500">
            {locale === "ar"
              ? "يسعدنا تواصلك معنا لأي استفسار أو ملاحظات."
              : "We would love to hear from you. Send us your questions or feedback."}
          </p>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700">
              {t.fullName}
            </label>
            <input
              type="text"
              {...register("name")}
              className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
            />
            {errors.name && (
              <p className="text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700">
              {t.contactEmail}
            </label>
            <input
              type="email"
              {...register("email")}
              className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
            />
            {errors.email && (
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700">
              {t.message}
            </label>
            <textarea
              rows={4}
              {...register("message")}
              className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
            />
            {errors.message && (
              <p className="text-xs text-red-500">{errors.message.message}</p>
            )}
          </div>
          {contactStatus === "success" && (
            <p className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-600">
              {locale === "ar"
                ? "تم إرسال رسالتك بنجاح."
                : "Message sent successfully."}
            </p>
          )}
          {contactStatus === "error" && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {locale === "ar"
                ? "حدث خطأ أثناء إرسال الرسالة."
                : "Failed to send message."}
            </p>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "..." : t.submit}
          </button>
        </form>
      </section>
    </div>
  );
}

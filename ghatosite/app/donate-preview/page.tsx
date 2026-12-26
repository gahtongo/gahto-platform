"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent, useState } from "react";
import {
  ArrowRight,
  Building2,
  CreditCard,
  Globe,
  HeartHandshake,
  Landmark,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const supportExamples = [
  {
    title: "Sewing and trade tools",
    examples: "Sewing machines, fabrics, hairdressing kits, baking equipment, carpentry tools and other trade supplies.",
    image: "/images/donate-sewing-preview.png",
    alt: "Sewing machine and tailoring supplies in a workshop",
  },
  {
    title: "Laptops and learning",
    examples: "Working laptops, tablets, books, training materials, connectivity and useful software access.",
    image: "/images/donate-laptop-preview.png",
    alt: "Laptop and learning materials on a training table",
  },
  {
    title: "Cameras and creative tools",
    examples: "Cameras, accessories and equipment that can support photography, media or other creative skills.",
    image: "/images/donate-camera-preview.png",
    alt: "Digital camera and photography accessories",
  },
  {
    title: "Printing and embroidery",
    examples: "Monogram and embroidery machines, large-format printing machines, and related supplies for practical training or enterprise.",
    image: "/images/donate-printing-preview.png",
    alt: "Commercial monogram embroidery machine beside a large-format printer",
  },
  {
    title: "Skills and opportunities",
    examples: "Free classes, apprenticeships, mentorship, workspace, professional services and job introductions.",
    image: "/images/donate-training-preview.png",
    alt: "Adults learning a practical skill together in a workshop",
  },
];

export default function DonatePreviewPage() {
  const [offerType, setOfferType] = useState("Equipment or supplies");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [offer, setOffer] = useState("");
  const [availability, setAvailability] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

  const handleOfferSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    setSuccess("");
    setError("");

    const message = [
      "Support offer from donate preview",
      `Offer type: ${offerType}`,
      `Phone: ${phone.trim() || "Not provided"}`,
      `Location: ${location.trim()}`,
      `Availability: ${availability.trim()}`,
      `Offer details: ${offer.trim()}`,
    ].join("\n");

    try {
      setIsSubmitting(true);
      const response = await fetch(`${API_BASE}/api/v1/contact-messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message }),
      });

      if (response.status === 503) {
        setError("Your offer was saved, but the admin email could not be delivered. Please contact info@gahto.org if it is time-sensitive; do not submit it again.");
        return;
      }
      if (!response.ok) {
        setError("We could not submit your offer. Please check the details and try again.");
        return;
      }

      setSuccess("Thank you. Your offer has been sent to GAHTO for review.");
      setName("");
      setEmail("");
      setPhone("");
      setLocation("");
      setOffer("");
      setAvailability("");
    } catch {
      setError("Unable to connect right now. Please try again later or email info@gahto.org.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="overflow-x-hidden bg-white text-black">
      <div className="bg-amber-50 px-4 py-2 text-center text-xs font-semibold text-amber-950 sm:text-sm">
        Design preview for review. Online payment actions are not enabled on this page; support offers use the existing GAHTO contact inbox.
      </div>
      {/* 💰 HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-black text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.18),transparent_28%),radial-gradient(circle_at_left_center,rgba(59,130,246,0.14),transparent_34%)]" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-white/90 backdrop-blur-md">
            <HeartHandshake className="h-4 w-4 text-red-400" />
            Support survivors. Strengthen rescue work.
          </div>

          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
            You Can Save a Life Today
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-gray-300 leading-relaxed">
            Your support helps rescue victims, provide care, raise awareness,
            and rebuild lives with dignity, protection, and hope.
          </p>
        </div>
      </section>

      {/* 💳 DONATION OPTIONS */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Give to GAHTO
            </h2>
            <p className="mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
              You can give by bank transfer. Other ways to contribute, including
              equipment and skills, are shown below.
            </p>
          </div>

          <div className="mt-10 grid lg:grid-cols-3 gap-6">
            {/* BANK TRANSFER */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm hover:shadow-xl transition duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <Landmark className="h-5 w-5" />
              </div>

              <h3 className="mt-5 text-xl font-bold text-gray-900">
                Bank Transfer
              </h3>
              <p className="mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
                Use GAHTO&apos;s official account details below for a direct transfer.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-gray-50 p-4 sm:p-5 space-y-3 text-sm sm:text-base">
                <p>
                  <strong>Bank Name:</strong> First Bank of Nigeria
                </p>
                <p className="border-y border-slate-200 py-3">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-600">Account number</span>
                  <strong className="mt-1 block break-all text-3xl font-extrabold tracking-tight text-blue-950 tabular-nums sm:text-4xl">2034925346</strong>
                </p>
                <p>
                  <strong>Account Name:</strong> <span className="break-words">Global Anti Human Trafficking Organization</span>
                </p>
                <p>
                  <strong>Swift Code:</strong> FBNINGLA
                </p>
              </div>

              <div className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3.5 font-semibold text-gray-900">
                <Building2 className="h-4 w-4" />
                <span>Official bank transfer details</span>
              </div>
            </div>

            {/* PAYSTACK */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm hover:shadow-xl transition duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                <CreditCard className="h-5 w-5" />
              </div>

              <h3 className="mt-5 text-xl font-bold text-gray-900">
                Paystack
              </h3>
              <p className="mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
                Best for donors in Nigeria and other supported African markets.
                Fast, secure, and convenient for local card and bank payments.
              </p>

              <div className="mt-5 rounded-2xl bg-green-50 border border-green-100 p-4 text-sm text-green-800">
                Recommended for local supporters
              </div>

              <button disabled className="mt-6 inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3.5 font-semibold text-white opacity-65">
                <CreditCard className="h-4 w-4" />
                <span>Paystack preview only</span>
              </button>
            </div>

            {/* STRIPE */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm hover:shadow-xl transition duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-900">
                <Globe className="h-5 w-5" />
              </div>

              <h3 className="mt-5 text-xl font-bold text-gray-900">
                Stripe
              </h3>
              <p className="mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
                Ideal for international supporters who want to contribute using
                global cards and other supported international payment methods.
              </p>

              <div className="mt-5 rounded-2xl bg-blue-50 border border-blue-100 p-4 text-sm text-blue-900">
                Recommended for international donors
              </div>

              <button disabled className="mt-6 inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-blue-900 px-5 py-3.5 font-semibold text-white opacity-65">
                <Globe className="h-4 w-4" />
                <span>Stripe preview only</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* NON-CASH SUPPORT PREVIEW */}
      <section className="bg-[#f8f7f3] px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="ways-to-support-title">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-700">More ways to stand with GAHTO</p>
              <h2 id="ways-to-support-title" className="mt-4 max-w-xl text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
                Giving is more than money.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
                The right equipment, a useful skill or an open door can help someone build a livelihood after rescue. Tell us what you can offer, and we will discuss where it fits a real need.
              </p>
              <a href="#offer-support" className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-3 font-semibold text-white transition hover:bg-red-800">Tell us what you can offer <ArrowRight className="h-4 w-4" /></a>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
              <Image
                src="/images/donate-skills-equipment-preview.png"
                alt="Sewing machine, laptop, camera, books and tools arranged in a training workspace"
                width={1672}
                height={940}
                className="h-auto w-full object-cover"
                priority
              />
              <div className="border-t border-slate-200 px-5 py-3 text-xs font-medium text-slate-600">Illustrative image · Practical support for skills and self-reliance</div>
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {supportExamples.map(({ title, examples, image, alt }) => (
              <div key={title} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <Image src={image} alt={alt} width={1536} height={1024} className="aspect-[4/3] w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-950">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{examples}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-3xl border-l-4 border-red-700 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <p className="max-w-2xl text-slate-800"><strong>Have something else to offer?</strong> These are examples, not a complete list. Tell us what you have in mind, including its condition, location and availability.</p>
            <a href="#offer-support" className="inline-flex shrink-0 items-center gap-2 font-bold text-blue-950 hover:underline">Make an offer <ArrowRight className="h-4 w-4" /></a>
          </div>

          <div id="offer-support" className="mt-12 grid gap-8 rounded-[2rem] bg-blue-950 p-6 text-white sm:p-9 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-300">Offer practical support</p>
              <h3 className="mt-4 text-2xl font-bold sm:text-3xl">Tell us what you can contribute.</h3>
              <p className="mt-4 leading-relaxed text-blue-100">Describe an item, a skill or another opportunity. GAHTO will review your offer and contact you to discuss whether it matches a current need. Please do not send items before arrangements are confirmed.</p>
            </div>
            <form onSubmit={handleOfferSubmit} className="grid gap-4 rounded-2xl bg-white p-5 text-slate-900 sm:grid-cols-2 sm:p-7">
              <label className="text-sm font-semibold">Name<input required minLength={2} maxLength={255} value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-3 font-normal" /></label>
              <label className="text-sm font-semibold">Email<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-3 font-normal" /></label>
              <label className="text-sm font-semibold">Phone / WhatsApp (optional)<input type="tel" maxLength={40} value={phone} onChange={(event) => setPhone(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-3 font-normal" /></label>
              <label className="text-sm font-semibold">Location<input required maxLength={120} value={location} onChange={(event) => setLocation(event.target.value)} placeholder="City and state / country" className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-3 font-normal" /></label>
              <label className="text-sm font-semibold">I can offer<select value={offerType} onChange={(event) => setOfferType(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 font-normal"><option>Equipment or supplies</option><option>Free skills training</option><option>Mentorship or apprenticeship</option><option>Workspace or professional service</option><option>Another form of support</option></select></label>
              <label className="text-sm font-semibold">When is it available?<input required maxLength={120} value={availability} onChange={(event) => setAvailability(event.target.value)} placeholder="For example, this month" className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-3 font-normal" /></label>
              <label className="text-sm font-semibold sm:col-span-2">Describe your offer<textarea required minLength={5} maxLength={3500} rows={4} value={offer} onChange={(event) => setOffer(event.target.value)} placeholder="What can you provide? For equipment, please include quantity and condition. For training, include the skill and how it could be taught." className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-3 font-normal" /></label>
              {success && <p role="status" className="flex items-start gap-2 text-sm text-emerald-700 sm:col-span-2"><CheckCircle2 className="h-5 w-5 shrink-0" />{success}</p>}
              {error && <p role="alert" className="flex items-start gap-2 text-sm text-red-700 sm:col-span-2"><AlertCircle className="h-5 w-5 shrink-0" />{error}</p>}
              <button disabled={isSubmitting} type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-3 font-semibold text-white transition hover:bg-red-800 disabled:opacity-60 sm:col-span-2">{isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />} Submit offer to GAHTO</button>
              <p className="text-xs leading-relaxed text-slate-600 sm:col-span-2">This form uses GAHTO’s contact inbox. Do not include sensitive survivor or case details.</p>
            </form>
          </div>
        </div>
      </section>

      {/* 🔒 TRUST STRIP */}
      <section className="bg-gray-50 px-4 py-16 sm:px-6">
        <div className="max-w-5xl mx-auto rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-red-50 text-blue-900">
            <ShieldCheck className="h-6 w-6" />
          </div>

          <h2 className="mt-5 text-2xl sm:text-3xl font-bold text-gray-900">
            Secure giving, real impact
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-gray-600 leading-relaxed text-sm sm:text-base">
            Your donation helps expand awareness efforts, survivor support,
            emergency response, and anti-trafficking intervention work.
          </p>
        </div>
      </section>

      {/* ⚡ QUICK CTA */}
      <section className="relative overflow-hidden bg-black px-4 py-16 text-center text-white sm:px-6 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.18),transparent_28%),radial-gradient(circle_at_left_center,rgba(59,130,246,0.12),transparent_34%)]" />

        <div className="relative max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Every Contribution Matters
          </h2>

          <p className="mt-4 text-gray-300 leading-relaxed">
            You are directly supporting rescue, rehabilitation, prevention,
            and hope for vulnerable individuals and survivors.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 font-semibold text-white hover:bg-red-700 transition">
              <HeartHandshake className="h-5 w-5" />
              <span>Contact GAHTO</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white hover:bg-white/10 transition"
            >
              <ArrowRight className="h-5 w-5" />
              <span>Ask About Giving</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

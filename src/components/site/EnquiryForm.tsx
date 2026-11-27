import { useState, type FormEvent } from "react";
import { Check, MessageCircle, Phone, Send } from "lucide-react";
import { destinations, site } from "@/lib/site-data";

const inputClass =
  "w-full border-0 border-b border-border bg-transparent px-0 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-stone focus:border-forest";

const labelClass = "text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground";

export function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const email = String(data.get("email") ?? "");
    const destination = String(data.get("destination") ?? "");
    const dates = String(data.get("dates") ?? "");
    const travellers = String(data.get("travellers") ?? "");
    const budget = String(data.get("budget") ?? "");
    const message = String(data.get("message") ?? "");

    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Destination: ${destination || "Not decided"}`,
      `Travel dates: ${dates || "Flexible"}`,
      `Travellers: ${travellers || "Not specified"}`,
      `Budget: ${budget || "Not specified"}`,
      "",
      "Message:",
      message || "—",
    ].join("\n");

    const subject = encodeURIComponent(`Trip enquiry — ${name || "Travel World Holidays"}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="border border-forest/20 bg-card p-8 text-center sm:p-10">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-5 font-display text-3xl text-foreground">
          Thank you — your enquiry is ready.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          Your email app should have opened with the details filled in. If it did not, call or
          WhatsApp us directly and we will take it from there.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={`tel:${site.phoneHref}`}
            className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ivory"
          >
            <Phone className="h-4 w-4" />
            Call us
          </a>
          <a
            href={`https://wa.me/${site.phoneHref.replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-foreground"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-border bg-card p-6 sm:p-8">
      <div className={compact ? "grid gap-5" : "grid gap-5 sm:grid-cols-2"}>
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name
          </label>
          <input id="name" name="name" required placeholder="Your name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+91"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="destination" className={labelClass}>
            Destination
          </label>
          <select id="destination" name="destination" className={`${inputClass} text-foreground`}>
            <option value="">Not decided yet</option>
            {destinations.map((destination) => (
              <option key={destination.slug} value={destination.name}>
                {destination.name}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="dates" className={labelClass}>
            Travel dates
          </label>
          <input id="dates" name="dates" placeholder="e.g. 12–18 December" className={inputClass} />
        </div>
        <div>
          <label htmlFor="travellers" className={labelClass}>
            Travellers
          </label>
          <input
            id="travellers"
            name="travellers"
            type="number"
            min="1"
            placeholder="Number of guests"
            className={inputClass}
          />
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <label htmlFor="budget" className={labelClass}>
            Budget per person
          </label>
          <select id="budget" name="budget" className={`${inputClass} text-foreground`}>
            <option value="">Not sure yet</option>
            <option value="Under ₹25,000">Under ₹25,000</option>
            <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
            <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
            <option value="₹1,00,000 – ₹2,00,000">₹1,00,000 – ₹2,00,000</option>
            <option value="Above ₹2,00,000">Above ₹2,00,000</option>
          </select>
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <label htmlFor="message" className={labelClass}>
            What kind of trip are you planning?
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            placeholder="Tell us about the trip, the people travelling and anything that matters."
            className={`${inputClass} resize-none`}
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[0.7rem] leading-relaxed text-muted-foreground">
          We reply within one working day. No spam, no automated calls.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-forest-deep"
        >
          Send enquiry
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone, Plus } from "lucide-react";
import mumbaiImg from "@/assets/site/mumbai.jpg";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { faqs, memberships, site } from "@/lib/site-data";

const title = "Contact — Travel World Holidays";
const description =
  "Talk to Travel World Holidays in Mulund, Mumbai. Call, email or send an enquiry and we will get back within one working day.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Travel World Holidays, Sant Jalaram Bappa Market, S L Road, Mulund West, Mumbai 400080",
)}`;

function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Let's plan something."
        description="Call us, email us or send a short brief. A real person reads every enquiry — usually within one working day."
      >
        <div className="mt-8 flex flex-wrap gap-6 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ivory/60">
          {memberships.map((membership) => (
            <span key={membership}>{membership}</span>
          ))}
        </div>
      </PageHero>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-[100rem] gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <Reveal>
            <div>
              <span className="eyebrow text-forest">Send a brief</span>
              <h2 className="display-md mt-4">Tell us about the trip.</h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                The more you tell us, the better the first route will be. Dates and destination can
                be flexible — we will work with what you have.
              </p>
              <div className="mt-8">
                <EnquiryForm />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-5">
              <div className="border border-border bg-card p-6">
                <span className="eyebrow text-forest">Talk to us</span>
                <div className="mt-5 space-y-4 text-sm">
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="flex gap-3 text-foreground hover:text-forest"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <span>
                      {site.phone}
                      <span className="block text-xs text-muted-foreground">
                        Primary / WhatsApp
                      </span>
                    </span>
                  </a>
                  <a
                    href={`tel:${site.landlineHref}`}
                    className="flex gap-3 text-foreground hover:text-forest"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <span>
                      {site.landline}
                      <span className="block text-xs text-muted-foreground">Office landline</span>
                    </span>
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex gap-3 break-all text-foreground hover:text-forest"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <span>
                      {site.email}
                      <span className="block text-xs text-muted-foreground">Email</span>
                    </span>
                  </a>
                  <a
                    href={`https://wa.me/${site.phoneHref.replace("+", "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex gap-3 text-foreground hover:text-forest"
                  >
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <span>WhatsApp us</span>
                  </a>
                </div>
              </div>

              <div className="border border-border bg-card p-6">
                <span className="eyebrow text-forest">Visit</span>
                <div className="mt-5 space-y-4 text-sm">
                  <div className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <div>
                      <p className="font-medium text-foreground">Registered office</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {site.address.line1},<br />
                        {site.address.line2},<br />
                        {site.address.city}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 border-t border-border pt-4">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <div>
                      <p className="font-medium text-foreground">Corporate desk</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {site.secondaryAddress.line1},<br />
                        {site.secondaryAddress.line2},<br />
                        {site.secondaryAddress.city}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-border bg-card p-6">
                <span className="eyebrow text-forest">Hours</span>
                <p className="mt-4 flex items-start gap-3 text-sm text-muted-foreground">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  {site.hours}
                </p>
                <p className="mt-4 text-[0.68rem] text-muted-foreground">
                  GST {site.gst} · MSME {site.msme}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8">
        <div className="mx-auto max-w-[100rem]">
          <div className="relative isolate overflow-hidden bg-forest-deep">
            <img
              src={mumbaiImg}
              alt="Mumbai"
              loading="lazy"
              className="absolute inset-0 -z-20 h-full w-full object-cover opacity-50"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep via-forest-deep/85 to-forest-deep/30" />
            <div className="relative grid gap-8 p-6 text-ivory sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-14">
              <div>
                <span className="eyebrow text-gold">Find us</span>
                <h2 className="display-md mt-3 text-ivory">Mulund West, Mumbai.</h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-ivory/70">
                  Our office is in Sant Jalaram Bappa Market, opposite Oswal Super Market on S. L.
                  Road — a short drive from Mulund station. Corporate meetings are by appointment.
                </p>
              </div>
              <div className="border border-ivory/20 bg-forest-deep/60 p-5 backdrop-blur-sm sm:p-6">
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <p className="text-sm leading-relaxed text-ivory/80">
                    {site.address.line1},<br />
                    {site.address.line2},<br />
                    {site.address.city}
                  </p>
                </div>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-ivory"
                >
                  Get directions
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[100rem] gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <span className="eyebrow text-forest">Questions</span>
            <h2 className="display-md mt-4 text-balance">A few things people ask.</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Still unsure about something? Call us — it is usually faster than an email.
            </p>
          </div>
          <div className="divide-y divide-border border-t border-border">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <span className="font-display text-xl text-foreground">{faq.q}</span>
                  <Plus className="mt-1 h-4 w-4 shrink-0 text-forest transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

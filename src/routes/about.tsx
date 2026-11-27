import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Globe2, HeartHandshake, Plane } from "lucide-react";
import heroImg from "@/assets/site/switzerland.jpg";
import storyImg from "@/assets/site/golden-triangle.jpg";
import storyImg2 from "@/assets/site/europe.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { clients, memberships, site, stats, values } from "@/lib/site-data";

const title = "About — Travel World Holidays";
const description =
  "Founded in Mumbai in 2014, Travel World Holidays is an inbound and outbound travel house with a worldwide representative network and a personal service ethos.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About us"
        title="A Mumbai travel house, built on the ground."
        description="Since 2014, Travel World Holidays has connected travellers, agents and companies to destinations across India and the world — with the kind of service that only comes from knowing the ground."
        image={heroImg}
      >
        <div className="mt-10 grid max-w-3xl grid-cols-2 gap-6 border-t border-ivory/20 pt-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl text-gold">{stat.value}</p>
              <p className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ivory/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[100rem] gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <div>
              <span className="eyebrow text-forest">Our story</span>
              <h2 className="display-md mt-4 text-balance">
                Competitive rates, global connections, personal service.
              </h2>
              <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                <p>
                  Travel World Holidays was founded in 2014 as a dedicated inbound and outbound
                  wholesale travel company. Today we work with a network of representatives
                  worldwide, linking suppliers to travel agents, tour operators, companies and
                  direct travellers.
                </p>
                <p>
                  The company is fully automated and technology-driven, but the work is still
                  personal. Each client is assigned an account manager and a dedicated operations
                  consultant who understand the file, the destination and the people travelling.
                </p>
                <p>
                  The parent company also has interests in hotels, resorts, inbound and outbound
                  products, event management and consultancy — which means we can solve problems
                  beyond the itinerary.
                </p>
              </div>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {[
                  { icon: Plane, label: "Inbound & outbound" },
                  { icon: Globe2, label: "Worldwide network" },
                  { icon: HeartHandshake, label: "Neutral partner" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 border border-border px-3 py-2.5 text-xs text-foreground"
                  >
                    <item.icon className="h-4 w-4 text-forest" />
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid gap-4 sm:grid-cols-2">
              <img
                src={storyImg}
                alt="Taj Mahal"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover sm:mt-10"
              />
              <img
                src={storyImg2}
                alt="Paris"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-forest-deep px-5 py-20 text-ivory sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[100rem] gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="flex items-start gap-5">
              <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold/50 font-display text-2xl text-gold">
                GK
              </span>
              <div>
                <p className="font-display text-3xl leading-snug text-ivory">
                  “{site.founder.quote}”
                </p>
                <p className="mt-5 text-sm font-semibold text-gold">{site.founder.name}</p>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ivory/50">
                  {site.founder.role}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid gap-8 sm:grid-cols-2">
              <div className="border-t border-ivory/20 pt-5">
                <span className="eyebrow text-gold">Vision</span>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                  To be the undisputed leader in the global wholesale travel business.
                </p>
              </div>
              <div className="border-t border-ivory/20 pt-5">
                <span className="eyebrow text-gold">Mission</span>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                  Develop the most competitive and comprehensive range of products and services,
                  with sufficient allocations in each territory to meet the requirements of partner
                  offices and customers globally.
                </p>
              </div>
              <div className="border-t border-ivory/20 pt-5 sm:col-span-2">
                <span className="eyebrow text-gold">The aim</span>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                  Exceed market expectations, deliver the highest quality of service, maintain
                  competitive prices, communicate clearly and remain neutral — never competing with
                  the customers we serve.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[100rem]">
          <Reveal>
            <div className="border-b border-border pb-5">
              <span className="eyebrow text-forest">What we value</span>
              <h2 className="display-md mt-3">Four principles we keep returning to.</h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.05}>
                <div className="border-t border-border pt-5">
                  <p className="font-display text-4xl text-gold">0{index + 1}</p>
                  <h3 className="mt-3 font-display text-xl text-foreground">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-[100rem] gap-10 lg:grid-cols-3">
          <div>
            <span className="eyebrow text-forest">Memberships</span>
            <div className="mt-4 flex flex-wrap gap-2">
              {memberships.map((membership) => (
                <span
                  key={membership}
                  className="rounded-full border border-border px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-foreground"
                >
                  {membership}
                </span>
              ))}
            </div>
          </div>
          <div>
            <span className="eyebrow text-forest">Registrations</span>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-forest" />
                GST {site.gst}
              </p>
              <p className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-forest" />
                MSME {site.msme}
              </p>
            </div>
          </div>
          <div>
            <span className="eyebrow text-forest">Our clients</span>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {clients.slice(0, 5).join(" · ")} and more.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-[100rem]">
          <p className="eyebrow text-center text-muted-foreground">
            A few of the organisations we work with
          </p>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 text-center sm:grid-cols-3 lg:grid-cols-5">
            {clients.map((client) => (
              <p key={client} className="font-display text-lg text-foreground/55">
                {client}
              </p>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Work with us"
        title="A partner who knows the ground."
        description="Whether it is one family or a company offsite, we plan it the same way — properly."
        image={storyImg2}
      />
    </main>
  );
}

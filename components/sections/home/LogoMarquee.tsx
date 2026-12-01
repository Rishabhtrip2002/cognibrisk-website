import Image from "next/image";

export type ClientLogo = {
  name: string;
  src: string;
};

export const clients: ClientLogo[] = [
  { name: "Adhira Solar", src: "/clients/adhira-solar.avif" },
  { name: "Anant Skin", src: "/clients/anant-skin.webp" },
  { name: "Brisk Switch Gear", src: "/clients/brisk-switch-gear.webp" },
  { name: "Deepak Electotech", src: "/clients/deepak-electotech.png" },
  { name: "Firetech Solution", src: "/clients/firetech-solution.png" },
  { name: "Galaxy Construction", src: "/clients/galaxy-construction-logo.png" },
  { name: "Green Arrow Solar", src: "/clients/green-arrow-solar.png" },
  { name: "Green Energy Solution", src: "/clients/green-energy-solution.png" },
  { name: "Jagdamba", src: "/clients/jagdamba-logo.png" },
  { name: "Junio8", src: "/clients/junio8logo1.jpeg" },
  { name: "OM", src: "/clients/om-logo.png" },
  { name: "Renew Light Energy", src: "/clients/renew-light-energy-logo.png" },
  { name: "Shams Eco Energy", src: "/clients/shams-eco-enegrgy.png" },
  { name: "Suthar Furniture", src: "/clients/suthar-furniture.png" },
  { name: "Xolympia Fitness", src: "/clients/xolympia-fitness.webp" },
];

function Mark({ client }: { client: ClientLogo }) {
  return (
    <li className="flex shrink-0 items-center gap-3 px-6 md:px-8">
      <div className="flex h-11 w-28 items-center justify-center rounded-lg border border-line/60 bg-white/70 px-2.5 py-1.5 shadow-xs transition-transform duration-300 hover:scale-105">
        <div className="relative h-full w-full">
          <Image src={client.src} alt={client.name} fill sizes="96px" className="object-contain" />
        </div>
      </div>
      <span className="font-display text-sm font-semibold tracking-tight whitespace-nowrap text-ink">
        {client.name}
      </span>
    </li>
  );
}

export function LogoMarquee() {
  return (
    <section
      aria-label="Clients"
      className="relative z-10 border-y border-line bg-ivory/70 py-8 backdrop-blur"
    >
      <div className="container-page mb-5 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-slate">
          Trusted by businesses, founders and teams across India &amp; globally
        </p>
        <span className="text-xs font-semibold tracking-widest text-burgundy uppercase">
          Our Clients
        </span>
      </div>
      <div
        data-loop
        className="group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
      >
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {[0, 1].map((dup) => (
            <ul
              key={dup}
              aria-hidden={dup === 1 || undefined}
              className="flex shrink-0 items-center"
            >
              {clients.map((c) => (
                <Mark key={`${dup}-${c.name}`} client={c} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

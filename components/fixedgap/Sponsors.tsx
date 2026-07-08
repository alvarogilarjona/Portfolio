"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import Reveal from "../Reveal";

const sponsors = [
  { name: "AWS", logo: "/logos/awsBlanco.png" },
  { name: "Ayuntamiento de Madrid", logo: "/logos/ayuntamiento-madrid.png" },
  { name: "Bosch", logo: "/logos/BoschDefinitivo.png" },
  { name: "Bupa", logo: "/logos/Bupa.jpeg" },
  { name: "Cátedra Bosch", logo: "/logos/catedraBosch.jpeg" },
  { name: "Comunidad de Madrid", logo: "/logos/ComunidadMadrid.png" },
  { name: "Oakley", logo: "/logos/oakley.png" },
  { name: "Real Colegio Complutense", logo: "/logos/Real_Colegio_Complutense.png" },
  { name: "Saturno Labs", logo: "/logos/saturno.png" },
  { name: "Universidad Complutense", logo: "/logos/Universidad_Complutense.png" },
];

export default function Sponsors() {
  const { locale } = useLanguage();

  return (
    <section className="border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <Reveal>
          <h2 className="font-display font-semibold text-2xl sm:text-3xl text-center mb-12">
            {locale === "es" ? "Apoyado por" : "Supported by"}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
            {sponsors.map((sponsor) => (
              <div
                key={sponsor.name}
                className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100"
              >
                <Image
                  src={sponsor.logo}
                  alt={sponsor.name}
                  width={120}
                  height={60}
                  className="max-w-full h-auto object-contain"
                  style={{ maxHeight: "60px" }}
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

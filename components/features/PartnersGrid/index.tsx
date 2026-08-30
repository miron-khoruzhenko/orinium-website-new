import { PartnersData } from "@/types/sanity"
import { getTranslations } from "next-intl/server"
import Link from "next/link"
import Image from "next/image"

export default async function PartnersGrid(props: {
  data: PartnersData | null
}) {
  const t = await getTranslations("home.partners")

  const partners = props.data?.partners || []

  return (
    <section id="partners" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-bold text-4xl lg:text-5xl mb-4 text-center">{t("title")}</h2>
        <p className="text-xl text-gray-400 mb-16 text-center">{t("subtitle")}</p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {partners.filter(Boolean).map((partner) => (
            <Link
              key={partner.name}
              href={partner.website || '#'}
              target={partner.website ? '_blank' : undefined}
              rel={partner.website ? 'noopener noreferrer' : undefined}
              className="border border-white/30 p-8 flex items-center justify-center hover:border-white transition-all group min-h-[120px]"
            >
              {partner.logoUrl ? (
                // Логотип: ЧБ по умолчанию, цветной при наведении
                <Image
                  src={partner.logoUrl}
                  alt={partner.logoAlt || partner.name}
                  width={180}
                  height={60}
                  className="max-h-16 w-auto object-contain grayscale brightness-200 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-500"
                />
              ) : (
                // Fallback: текст если нет логотипа
                <span className="font-display font-bold text-lg text-center">{partner.name}</span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

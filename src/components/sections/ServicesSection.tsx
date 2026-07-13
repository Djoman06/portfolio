import { services } from '../../data/services'
import { FadeIn } from '../ui/FadeIn'
import { SectionTitle } from '../ui/SectionTitle'

export function ServicesSection() {
  return (
    <section id="services" className="relative rounded-t-[42px] bg-white px-5 py-24 text-ink sm:rounded-t-[54px] sm:px-8 md:rounded-t-[68px] md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle dark>SERVICES</SectionTitle>
        <div className="mt-16 border-t border-black/15 md:mt-24">
          {services.map((service, index) => (
            <FadeIn key={service.number} delay={index * .08} y={24}>
              <article className="group grid gap-4 border-b border-black/15 py-8 sm:grid-cols-[170px_1fr] sm:items-start sm:py-11 md:grid-cols-[230px_1fr]">
                <p className="text-[clamp(4rem,9vw,8rem)] font-black leading-[.8] tracking-[-.08em] transition-transform duration-500 group-hover:translate-x-3">{service.number}</p>
                <div><h3 className="text-xl font-medium uppercase sm:text-2xl md:text-3xl">{service.name}</h3><p className="mt-3 max-w-2xl text-base font-light leading-relaxed text-black/60 sm:text-lg">{service.description}</p></div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

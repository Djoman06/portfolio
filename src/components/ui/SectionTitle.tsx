import { FadeIn } from './FadeIn'

interface SectionTitleProps {
  children: string
  dark?: boolean
  align?: 'left' | 'center'
}

export function SectionTitle({ children, dark = false, align = 'center' }: SectionTitleProps) {
  return (
    <FadeIn y={40}>
      <h2 className={`${dark ? 'text-ink' : 'hero-heading'} ${align === 'left' ? 'text-left' : 'text-center'} section-title`}>
        {children}
      </h2>
    </FadeIn>
  )
}

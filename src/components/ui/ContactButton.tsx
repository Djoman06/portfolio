import { ArrowUpRight } from 'lucide-react'

interface ContactButtonProps {
  href?: string
  label?: string
  variant?: 'primary' | 'outline'
  disabled?: boolean
}

export function ContactButton({ href = '#contact', label = 'Me contacter', variant = 'primary', disabled = false }: ContactButtonProps) {
  const classes = `button-base ${variant === 'primary' ? 'button-primary' : 'button-outline'} ${disabled ? 'cursor-not-allowed opacity-40' : ''}`
  if (disabled || !href) return <span aria-disabled="true" className={classes}>{label}<ArrowUpRight size={17} /></span>
  return <a className={classes} href={href}>{label}<ArrowUpRight size={17} /></a>
}

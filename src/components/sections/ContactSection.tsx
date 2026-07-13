import { Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import { FormEvent, useState } from 'react'
import { profile } from '../../data/profile'
import { socialLinks } from '../../data/socialLinks'
import { sendContactMessage, type ContactPayload } from '../../services/contact'
import { FadeIn } from '../ui/FadeIn'
import { SectionTitle } from '../ui/SectionTitle'

type Errors = Partial<Record<keyof ContactPayload, string>>
const initialForm: ContactPayload = { name: '', email: '', subject: '', message: '' }

function validate(values: ContactPayload): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Veuillez saisir au moins 2 caractères.'
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Veuillez saisir une adresse e-mail valide.'
  if (values.subject.trim().length < 3) errors.subject = 'Veuillez préciser le sujet.'
  if (values.message.trim().length < 20) errors.message = 'Votre message doit contenir au moins 20 caractères.'
  return errors
}

export function ContactSection() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState<Errors>({})
  const [notice, setNotice] = useState('')
  const github = socialLinks.find(link => link.label === 'GitHub')?.url
  const linkedin = socialLinks.find(link => link.label === 'LinkedIn')?.url

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors); setNotice('')
    if (Object.keys(nextErrors).length) return
    const result = await sendContactMessage(form)
    if (!result.configured) setNotice("L’envoi direct n’est pas encore configuré. Utilisez le bouton e-mail ci-dessous pour transmettre votre message.")
  }

  const update = (key: keyof ContactPayload, value: string) => setForm(prev => ({ ...prev, [key]: value }))
  const fields: { key: keyof ContactPayload; label: string; type?: string; placeholder: string }[] = [
    { key: 'name', label: 'Nom', placeholder: 'Votre nom' }, { key: 'email', label: 'Adresse e-mail', type: 'email', placeholder: 'vous@exemple.com' }, { key: 'subject', label: 'Sujet', placeholder: 'Parlons de votre projet' },
  ]

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-28 sm:px-8 md:px-10 md:py-36">
      <div aria-hidden="true" className="absolute -right-40 top-0 size-[550px] rounded-full bg-violet/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1450px]">
        <SectionTitle align="left">TRAVAILLONS ENSEMBLE</SectionTitle>
        <div className="mt-12 grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <FadeIn x={-30} y={0}>
            <p className="max-w-lg text-xl leading-relaxed text-mist md:text-2xl">Vous avez un projet, une opportunité professionnelle ou une idée à développer ? Contactez-moi afin que nous puissions en discuter.</p>
            <div className="mt-10 space-y-4 text-white/60">
              <a href={`mailto:${profile.email}`} className="contact-line"><Mail size={19} />{profile.email}</a>
              <p className="contact-line"><MapPin size={19} />{profile.location}</p>
              {github ? <a className="contact-line" href={github}><Github size={19} />GitHub</a> : <span className="contact-line opacity-35" title="Lien à renseigner"><Github size={19} />GitHub — à renseigner</span>}
              {linkedin ? <a className="contact-line" href={linkedin}><Linkedin size={19} />LinkedIn</a> : <span className="contact-line opacity-35" title="Lien à renseigner"><Linkedin size={19} />LinkedIn — à renseigner</span>}
            </div>
          </FadeIn>
          <FadeIn x={30} y={0}>
            <form onSubmit={submit} noValidate className="rounded-[35px] border border-white/10 bg-white/[.035] p-5 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                {fields.map(field => <label key={field.key} className={field.key === 'subject' ? 'sm:col-span-2' : ''}><span className="field-label">{field.label}</span><input className="field" type={field.type ?? 'text'} value={form[field.key]} onChange={e => update(field.key, e.target.value)} placeholder={field.placeholder} aria-invalid={Boolean(errors[field.key])} aria-describedby={`${field.key}-error`} /><span id={`${field.key}-error`} className="field-error">{errors[field.key]}</span></label>)}
                <label className="sm:col-span-2"><span className="field-label">Message</span><textarea className="field min-h-36 resize-y" value={form.message} onChange={e => update('message', e.target.value)} placeholder="Décrivez brièvement votre besoin…" aria-invalid={Boolean(errors.message)} aria-describedby="message-error" /><span id="message-error" className="field-error">{errors.message}</span></label>
              </div>
              {notice && <p role="status" className="mt-5 rounded-2xl border border-acid/20 bg-acid/5 p-4 text-sm text-acid">{notice}</p>}
              <div className="mt-7 flex flex-wrap gap-3">
                <button type="submit" className="button-base button-primary">Envoyer le message <Send size={16} /></button>
                <a href={`mailto:${profile.email}`} className="button-base button-outline">Envoyer par e-mail <Mail size={16} /></a>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

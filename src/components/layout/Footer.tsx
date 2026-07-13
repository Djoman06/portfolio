import { profile } from '../../data/profile'
import { socialLinks } from '../../data/socialLinks'

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 sm:px-8 md:px-10">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
        <p><strong className="font-medium text-mist">{profile.displayName}</strong> — {profile.role}</p>
        <p>© {new Date().getFullYear()}. Tous droits réservés.</p>
        <div className="flex gap-5">
          {socialLinks.map(link => link.url ? <a className="hover:text-white" key={link.label} href={link.url} target={link.url.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{link.label}</a> : <span className="cursor-not-allowed opacity-35" key={link.label} title="Lien à renseigner">{link.label}</span>)}
        </div>
      </div>
    </footer>
  )
}

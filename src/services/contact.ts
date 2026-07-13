export interface ContactPayload { name: string; email: string; subject: string; message: string }

// Point d’intégration : branchez ici EmailJS, Formspree ou votre propre API.
export async function sendContactMessage(payload: ContactPayload): Promise<{ configured: boolean }> {
  void payload
  return { configured: false }
}

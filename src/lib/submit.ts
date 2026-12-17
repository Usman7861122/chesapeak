/* Set PUBLIC_FORM_ENDPOINT in .env (for example a Formspree or Netlify Forms URL) to make the forms send. */
const ENDPOINT = (import.meta as any).env?.PUBLIC_FORM_ENDPOINT as string | undefined;

export async function submitForm(kind: string, data: Record<string, FormDataEntryValue>): Promise<'sent' | 'unavailable' | 'error'> {
  if (!ENDPOINT) return 'unavailable';
  try {
    const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ form: kind, ...data }) });
    return res.ok ? 'sent' : 'error';
  } catch {
    return 'error';
  }
}

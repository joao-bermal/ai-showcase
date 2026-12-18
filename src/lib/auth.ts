// Optional password gate for the hosted demo. When DEMO_PASSWORD is unset (local runs),
// everything is open.

export const AUTH_COOKIE = 'showcase_auth';

export async function passwordToken(password: string): Promise<string> {
  const data = new TextEncoder().encode(`${password}:ai-showcase`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function isAuthorized(cookieValue: string | undefined): Promise<boolean> {
  const password = process.env.DEMO_PASSWORD;
  if (!password) return true;
  return cookieValue === (await passwordToken(password));
}

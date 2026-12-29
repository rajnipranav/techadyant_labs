import { getSupabase } from './supabase';
import { track } from './track';

export const DOWNLOAD_HELP = 'Please try again, or email info@techadyant.com and we will send you the file.';

/**
 * Start a report download. Resolves to null when the browser has been sent to the
 * file, or to a message that must be shown to the reader.
 */
export async function startDownload(slug: string, asset?: 'data' | 'deck'): Promise<string | null> {
  const url = `/api/download?report=${encodeURIComponent(slug)}${asset ? `&asset=${asset}` : ''}`;
  const auth = getSupabase()?.auth;
  const request = (token?: string) => fetch(url, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  try {
    // getSession() renews an expired sign-in, which matters when a tab was left open.
    const token = (await auth?.getSession())?.data.session?.access_token;
    let res = await request(token);
    if (res.status === 401 && token) {
      const renewed = (await auth?.refreshSession())?.data.session?.access_token;
      if (renewed) res = await request(renewed);
    }
    const data = await res.json().catch(() => null);
    if (res.ok && data?.url) {
      track('file_download', { file_name: slug, file_extension: asset === 'data' ? 'xlsx' : asset === 'deck' ? 'pptx' : 'pdf' });
      window.location.assign(data.url);
      return null;
    }
    if (res.status === 401) return 'Your sign-in has expired. Please sign out, sign in again and retry the download.';
    return data?.message || `The download could not start. ${DOWNLOAD_HELP}`;
  } catch {
    return `The download could not start. Check your connection. ${DOWNLOAD_HELP}`;
  }
}

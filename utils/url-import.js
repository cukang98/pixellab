'use client';

export async function fetchImageAsFile(url) {
  const proxied = url;
  const res = await fetch(proxied, { mode: 'cors' });
  if (!res.ok) throw new Error(`Failed to fetch (${res.status})`);
  const blob = await res.blob();
  if (!blob.type.startsWith('image/')) throw new Error('URL does not point to an image');
  const name = url.split('/').pop()?.split('?')[0] || `image-${Date.now()}`;
  return new File([blob], name, { type: blob.type });
}

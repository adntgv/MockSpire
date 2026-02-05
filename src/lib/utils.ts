import { customAlphabet } from 'nanoid';

const nanoid = customAlphabet('abcdefghijklmnopqrstuvwxyz0123456789', 8);

export function generateSlug(): string {
  return nanoid();
}

export function getBaseUrl(): string {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
}

export function getAnonymousToken(): string {
  if (typeof window === 'undefined') return '';
  let token = localStorage.getItem('mockspire_anon_token');
  if (!token) {
    token = `anon_${customAlphabet('abcdefghijklmnopqrstuvwxyz0123456789', 32)()}`;
    localStorage.setItem('mockspire_anon_token', token);
  }
  return token;
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}

import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Icon files live in `public/icons/`, written there by `npm run icons`.
 *
 * The art arrives in whatever format it was saved as — most are JPEG, a couple
 * are PNG — so the data refers to an extension-less slug and the renderer tries
 * each candidate in turn. That keeps a format change from silently breaking an
 * icon, and means a file can be swapped without touching the talent data.
 */
export const ICON_EXTENSIONS = ['jpg', 'png', 'webp'] as const

export function iconUrl(name: string, extension: string): string {
  return `/icons/${name}.${extension}`
}

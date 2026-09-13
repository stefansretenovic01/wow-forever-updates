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
  // Built as a runtime string, so it misses the rewriting Vite does to
  // `/`-absolute URLs it can see at build time. BASE_URL (trailing slash
  // included) keeps it correct under the GitHub Pages repo subpath.
  return `${import.meta.env.BASE_URL}icons/${name}.${extension}`
}

/**
 * Tree background art lives in `public/backgrounds/` under the same slug as
 * the tree's spec icon, so a background is added by dropping a file next to
 * the icon it matches — no data edit.
 *
 * Unlike `iconUrl` there is no extension probing: these are decorative, a
 * missing file just leaves the plain card, and probing would mean rendering a
 * broken `<img>` per tree to find out. `npm run assets` writes the real
 * extension, so keep the source files JPEG.
 */
export function treeBackgroundUrl(icon: string): string {
  return `${import.meta.env.BASE_URL}backgrounds/${icon}.jpg`
}

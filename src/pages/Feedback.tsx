const HANDLE = 'Sreti0x'
const TWEET_URL = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`@${HANDLE} `)}`

export function Feedback() {
  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6">
      <div className="max-w-xl rounded-[var(--radius-card)] border border-border bg-card/92 p-6 backdrop-blur-sm">
        <h1 className="text-xl font-semibold tracking-tight">Feedback</h1>

        <p className="mt-2 text-muted-foreground">
          For feedback and/or requests for new features tweet me{' '}
          <span className="font-medium text-foreground">@{HANDLE}</span>
        </p>

        <a
          href={TWEET_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-tile)] border border-border-strong bg-muted px-4 text-sm font-semibold transition-colors duration-[var(--duration-instant)] hover:border-foreground/60 hover:bg-surface"
        >
          <XLogo />
          Tweet @{HANDLE}
        </a>
      </div>
    </div>
  )
}

function XLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

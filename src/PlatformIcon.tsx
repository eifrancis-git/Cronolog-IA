const platformIcons = {
  conversation: (
    <>
      <path d="M20.5 11.5a7.5 7.5 0 0 1-7.5 7.5H8l-4.5 2 1.3-4.5a7.5 7.5 0 0 1 6.2-12.5h2a7.5 7.5 0 0 1 7.5 7.5Z" />
      <path d="M8.5 11.5h.1m3.4 0h.1m3.4 0h.1" strokeWidth="2.3" />
    </>
  ),
  sparkles: (
    <>
      <path d="M11 3c.9 4.5 2.5 6.1 7 7-4.5.9-6.1 2.5-7 7-.9-4.5-2.5-6.1-7-7 4.5-.9 6.1-2.5 7-7Z" />
      <path d="M19 14v6m-3-3h6M5 17v4m-2-2h4" />
    </>
  ),
  writing: (
    <>
      <path d="M6 4h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H9l-5.5 3v-4.5A3 3 0 0 1 3 14V7a3 3 0 0 1 3-3Z" />
      <path d="M7 8.5h10M7 12.5h6" />
    </>
  ),
  notebook: (
    <>
      <path d="M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5M8 4v16M3 8h2m-2 4h2m-2 4h2m6-3h4m-4 3h3" />
      <path d="M18.5 2.5c.5 2.6 1.4 3.5 4 4-2.6.5-3.5 1.4-4 4-.5-2.6-1.4-3.5-4-4 2.6-.5 3.5-1.4 4-4Z" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m16 8-2 6-6 2 2-6 6-2Z" />
    </>
  ),
  research: (
    <>
      <path d="M10 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h8l4 4v3m-4-7v4h4M7 8h3m-3 4h3m-3 4h1.5" />
      <circle cx="15.5" cy="15.5" r="3.5" />
      <path d="m18 18 3 3" />
    </>
  ),
  canvas: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 8.5h18m-14 7 3-3 3 3 2-2 3 3M6.5 6.25h.01m3 0h.01" />
    </>
  ),
  wand: (
    <>
      <path d="m4 17 10-10 3 3L7 20l-3 1v-4Zm8-8 3 3M7 3v5M4.5 5.5h5m9 9v6m-3-3h6M20 3v4m-2-2h4" />
    </>
  ),
  graduation: (
    <>
      <path d="M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9Zm4.5 2.2v5.5c2.5 2.5 7.5 2.5 10 0v-5.5M21.5 9v6" />
    </>
  ),
  flashcards: (
    <>
      <rect x="3" y="8" width="15" height="12" rx="2" />
      <path d="M6 5.5A2 2 0 0 1 8 4h11a2 2 0 0 1 2 2v9a2 2 0 0 1-1 1.7M7 12h7m-7 4h4" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3 12h18M5.4 6.2c3.6 2.4 9.6 2.4 13.2 0M5.4 17.8c3.6-2.4 9.6-2.4 13.2 0" />
    </>
  ),
} as const;

export type PlatformIconName = keyof typeof platformIcons;

export default function PlatformIcon({ name }: { name: PlatformIconName }) {
  return (
    <span className="guide-tool-icon" aria-hidden="true">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {platformIcons[name]}
      </svg>
    </span>
  );
}

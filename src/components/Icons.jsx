const base = (size) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
});

export function ArrowDown({ size = 16, weight = 'regular' }) {
  return (
    <svg {...base(size)} strokeWidth={weight === 'bold' ? 2.2 : 1.75}>
      <path d="M12 5v14M5.5 12.5 12 19l6.5-6.5" />
    </svg>
  );
}

export function ArrowUpRight({ size = 16, weight = 'regular' }) {
  return (
    <svg {...base(size)} strokeWidth={weight === 'bold' ? 2.2 : 1.75}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </svg>
  );
}

export function Check({ size = 16, weight = 'regular' }) {
  return (
    <svg {...base(size)} strokeWidth={weight === 'bold' ? 2.3 : 1.8}>
      <path d="m4.5 12.75 5 5 10-11" />
    </svg>
  );
}

export function Copy({ size = 16 }) {
  return (
    <svg {...base(size)} strokeWidth={1.75}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function DownloadSimple({ size = 16 }) {
  return (
    <svg {...base(size)} strokeWidth={1.75}>
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M4 19.5h16" />
    </svg>
  );
}

export function EnvelopeSimple({ size = 16 }) {
  return (
    <svg {...base(size)} strokeWidth={1.75}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}

export function GithubLogo({ size = 16 }) {
  return (
    <svg {...base(size)} strokeWidth={1.7}>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

export function LinkedinLogo({ size = 16 }) {
  return (
    <svg {...base(size)} strokeWidth={1.75}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 11v5M8 8v.01M12 16v-5m0 2a2 2 0 0 1 4 0v3" />
    </svg>
  );
}

export function List({ size = 18 }) {
  return (
    <svg {...base(size)} strokeWidth={1.8}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function Moon({ size = 17 }) {
  return (
    <svg {...base(size)} strokeWidth={1.75}>
      <path d="M20.2 14.5A8.2 8.2 0 0 1 9.5 3.8a8.5 8.5 0 1 0 10.7 10.7Z" />
    </svg>
  );
}

export function Sun({ size = 17 }) {
  return (
    <svg {...base(size)} strokeWidth={1.75}>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

export function X({ size = 18 }) {
  return (
    <svg {...base(size)} strokeWidth={1.85}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

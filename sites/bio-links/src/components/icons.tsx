import type { IconName } from "@/clients/types";

const PATHS: Record<IconName, string> = {
  cake: "M12 3c.8 1 1.2 1.8 1.2 2.5a1.2 1.2 0 0 1-2.4 0C10.8 4.8 11.2 4 12 3Zm-6 9h12a2 2 0 0 1 2 2v6H4v-6a2 2 0 0 1 2-2Zm6-4v4M4 16c1.3 0 1.3 1 2.7 1s1.3-1 2.6-1 1.3 1 2.7 1 1.3-1 2.7-1 1.3 1 2.6 1 1.4-1 2.7-1",
  baby: "M9 12h.01M15 12h.01M10 16c.6.5 1.2.7 2 .7s1.4-.2 2-.7M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 0c-1 1.5-1 3 0 4",
  briefcase: "M4 8h16v11H4zM9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 13h16",
  calendar: "M5 6h14v14H5zM5 10h14M9 4v4M15 4v4M9 14h2",
  home: "M4 11 12 4l8 7v9h-5v-6H9v6H4z",
  key: "M14.5 9.5a4 4 0 1 0-1.6 3.2L20 20m-3-3 2-2m-4 0 1.5-1.5",
  chart: "M4 20h16M7 16v-4M12 16V8M17 16v-7",
  search: "M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm4.5 10.5L20 20",
  camera: "M4 8h3l2-2h6l2 2h3v11H4zM12 11a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  rings: "M9 9a5 5 0 1 0 0 10A5 5 0 0 0 9 9Zm6 0a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM10.5 6.5 12 4l1.5 2.5",
  cap: "M3 9.5 12 5l9 4.5-9 4.5zM7 11.5V16c1.5 1.3 3.2 2 5 2s3.5-.7 5-2v-4.5M21 9.5V14",
  star: "m12 4 2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z",
};

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function ChevronIcon() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 3.5 4.5 4.5L6 12.5" />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.4 18.6Z" />
      <path d="M9.2 8.6c.2-.5.6-.6 1-.5l.6 1.4c.1.3 0 .5-.2.7l-.4.4a5.5 5.5 0 0 0 2.8 2.8l.4-.4c.2-.2.4-.3.7-.2l1.4.6c.1.4 0 .8-.5 1-.7.4-1.6.4-2.5 0a8 8 0 0 1-3.5-3.5c-.4-.9-.4-1.8.2-2.3Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 21v-7.2h2.4l.4-2.8h-2.8V9.2c0-.8.2-1.4 1.4-1.4h1.5V5.3a20 20 0 0 0-2.2-.1c-2.2 0-3.7 1.3-3.7 3.8V11H8v2.8h2.5V21Z" />
    </svg>
  );
}

export function StarIcon({ fill = 1 }: { fill?: number }) {
  const id = `star-${Math.round(fill * 100)}`;
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 24 24">
      <defs>
        <linearGradient id={id}>
          <stop offset={fill} stopColor="currentColor" />
          <stop offset={fill} stopColor="currentColor" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" />
    </svg>
  );
}

export function RingsIcon() {
  return (
    <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="9" cy="14" r="5" />
      <circle cx="15" cy="14" r="5" />
      <path d="M10.5 6.5 12 4l1.5 2.5" />
    </svg>
  );
}

export function GlobeIcon() {
  return (
    <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" />
    </svg>
  );
}

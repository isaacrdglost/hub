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

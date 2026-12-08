/** All dates show in the user's timezone, regardless of where the server runs. */
export const TIME_ZONE = process.env.NEXT_PUBLIC_HUB_TIMEZONE ?? "America/Sao_Paulo";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", timeZone: TIME_ZONE });
const timeFormatter = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: TIME_ZONE });
const dayFormatter = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: TIME_ZONE,
});
const dayKeyFormatter = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE });

export function formatDate(date: Date): string {
  return dateFormatter.format(date).replace(" de ", " ").replace(".", "");
}

export function formatTime(date: Date): string {
  return timeFormatter.format(date);
}

export function formatDateTime(date: Date): string {
  return `${formatDate(date)}, ${formatTime(date)}`;
}

/** YYYY-MM-DD in the hub timezone, for grouping by day. */
export function dayKey(date: Date): string {
  return dayKeyFormatter.format(date);
}

export function formatDay(date: Date, now = new Date()): string {
  const key = dayKey(date);
  if (key === dayKey(now)) return "Hoje";
  if (key === dayKey(new Date(now.getTime() - 86_400_000))) return "Ontem";
  const text = dayFormatter.format(date);
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function formatRelative(date: Date, now = new Date()): string {
  const minutes = Math.round((now.getTime() - date.getTime()) / 60_000);
  if (minutes < 1) return "agora";
  if (minutes < 60) return `há ${minutes} min`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `há ${hours} h`;
  const days = Math.round(hours / 24);
  if (days < 7) return days === 1 ? "ontem" : `há ${days} dias`;
  return formatDate(date);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function plural(count: number, singular: string, pluralForm: string): string {
  return `${count} ${count === 1 ? singular : pluralForm}`;
}

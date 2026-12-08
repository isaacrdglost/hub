const dateFormatter = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short" });

export function formatDate(date: Date): string {
  return dateFormatter.format(date).replace(" de ", " ").replace(".", "");
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function plural(count: number, singular: string, pluralForm: string): string {
  return `${count} ${count === 1 ? singular : pluralForm}`;
}

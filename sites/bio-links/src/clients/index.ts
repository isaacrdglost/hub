import { boaFesta } from "./boa-festa";
import { thiagoBond } from "./thiago-bond";
import type { BioClient } from "./types";

export const CLIENTS: BioClient[] = [boaFesta, thiagoBond];

export function findClient(slug: string): BioClient | undefined {
  return CLIENTS.find((client) => client.slug === slug);
}

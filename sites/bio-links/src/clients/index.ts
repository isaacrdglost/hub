import { arianeDecoracao } from "./ariane-decoracao";
import { boaFesta } from "./boa-festa";
import { thiagoBond } from "./thiago-bond";
import { vivianeCorreia } from "./viviane-correia";
import type { BioClient } from "./types";

export const CLIENTS: BioClient[] = [boaFesta, thiagoBond, arianeDecoracao, vivianeCorreia];

export function findClient(slug: string): BioClient | undefined {
  return CLIENTS.find((client) => client.slug === slug);
}

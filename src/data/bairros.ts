// Bairros de cada cidade (base de CEP dos Correios via ViaCEP). Lista legível em docs/bairros-por-cidade.md.
// Cada bairro vira uma página em /desentupidora-em-<cidade>/<bairro>/.
import lista from './bairros-por-cidade.json';
import { cidades, cidadePath, type Cidade } from './cidades';

export interface Bairro {
  nome: string;
  slug: string;
  cidade: Cidade;
}

export function slugify(texto: string) {
  return texto
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const porCidade = lista as Record<string, string[]>;

export function bairrosDaCidade(cidade: Cidade): Bairro[] {
  return (porCidade[cidade.slug] ?? []).map((nome) => ({ nome, slug: slugify(nome), cidade }));
}

export const todosBairros: Bairro[] = cidades.flatMap(bairrosDaCidade);

export function bairroPath(b: Bairro) {
  return `${cidadePath(b.cidade)}${b.slug}/`;
}

// Bairros próximos na lista da mesma cidade (para links internos entre páginas de bairro)
export function bairrosProximos(b: Bairro, quantidade = 8): Bairro[] {
  const lista = bairrosDaCidade(b.cidade);
  const i = lista.findIndex((x) => x.slug === b.slug);
  const resto = lista.filter((x) => x.slug !== b.slug);
  const inicio = Math.max(0, Math.min(i - Math.floor(quantidade / 2), resto.length - quantidade));
  return resto.slice(inicio, inicio + quantidade);
}

// Número estável a partir de um texto, para variar textos e fotos entre páginas sem sorteio a cada build
export function semente(texto: string) {
  let h = 0;
  for (const ch of texto) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

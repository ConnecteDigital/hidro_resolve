// Bairros de cada cidade para o menu do cabeçalho. Fica num arquivo só, baixado quando o menu abre,
// para não repetir quase 800 links no HTML de todas as páginas.
import type { APIRoute } from 'astro';
import { cidades, cidadePath } from '../data/cidades';
import { bairrosDaCidade, bairroPath } from '../data/bairros';

export const GET: APIRoute = () => {
  const dados = Object.fromEntries(
    cidades.map((c) => [
      c.slug,
      { nome: c.nome, url: cidadePath(c), bairros: bairrosDaCidade(c).map((b) => [b.nome, bairroPath(b)]) },
    ]),
  );
  return new Response(JSON.stringify(dados), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};

import { idiomaPadrao, idiomas, outrosIdiomas, type Idioma, type Versoes } from '../i18n';

/**
 * Traduções de artigos e projetos.
 *
 * O original fica na pasta principal e a tradução, com o MESMO nome de arquivo, numa
 * subpasta do idioma: `blog/refit-de-lancha.md` ↔ `blog/en/refit-de-lancha.md`.
 * É o nome igual que liga um ao outro.
 */
interface Item {
  id: string;
  data: { endereco?: string };
}

export const idiomaDoItem = (item: Item): Idioma =>
  outrosIdiomas.find((l) => item.id.startsWith(`${l}/`)) ?? idiomaPadrao;

/** Nome do arquivo sem a pasta do idioma: igual em todas as traduções. */
export const chaveDe = (item: Item) =>
  idiomaDoItem(item) === idiomaPadrao ? item.id : item.id.slice(item.id.indexOf('/') + 1);

/** Parte final do endereço da página. */
export const enderecoDe = (item: Item) => item.data.endereco ?? chaveDe(item);

/** Endereços do mesmo conteúdo nos idiomas em que ele está publicado. */
export async function versoesDoConteudo(
  item: Item,
  publicados: (idioma: Idioma) => Promise<Item[]>,
  rota: (idioma: Idioma, endereco: string) => string,
): Promise<Versoes> {
  const versoes: Versoes = {};
  for (const l of idiomas) {
    const par = (await publicados(l)).find((outro) => chaveDe(outro) === chaveDe(item));
    if (par) versoes[l] = rota(l, enderecoDe(par));
  }
  return versoes;
}

import { pt, type Textos } from './pt';
import { en } from './en';
import { es } from './es';
import { it } from './it';

export const idiomas = ['pt', 'en', 'es', 'it'] as const;
export type Idioma = (typeof idiomas)[number];
/** O português mora na raiz do site; os demais, em /en, /es e /it. */
export const idiomaPadrao: Idioma = 'pt';
export const outrosIdiomas = idiomas.filter((l) => l !== idiomaPadrao);

export const infoIdioma: Record<Idioma, { nome: string; html: string; og: string }> = {
  pt: { nome: 'Português', html: 'pt-BR', og: 'pt_BR' },
  en: { nome: 'English', html: 'en', og: 'en_US' },
  es: { nome: 'Español', html: 'es', og: 'es_ES' },
  it: { nome: 'Italiano', html: 'it', og: 'it_IT' },
};

const textos: Record<Idioma, Textos> = { pt, en, es, it };
export const textosDe = (idioma: Idioma): Textos => textos[idioma];

/** Nome da pasta de projetos no endereço de cada idioma. */
export const pastaProjetos: Record<Idioma, string> = {
  pt: 'projetos',
  en: 'projects',
  es: 'proyectos',
  it: 'progetti',
};

/** Endereço da página sem barra no final ("/" para o início). */
export const caminhoLimpo = (url: URL) => url.pathname.replace(/\/$/, '') || '/';

/** O idioma vem do próprio endereço: /en/... é inglês, sem prefixo é português. */
export function idiomaDe(url: URL): Idioma {
  const primeiro = url.pathname.split('/')[1];
  return outrosIdiomas.find((l) => l === primeiro) ?? idiomaPadrao;
}

const prefixo = (idioma: Idioma) => (idioma === idiomaPadrao ? '' : `/${idioma}`);

export const rotas = {
  inicio: (l: Idioma) => prefixo(l) || '/',
  /** Seção da página inicial, a partir de qualquer página. */
  secao: (l: Idioma, id: string) => `${prefixo(l) || '/'}#${id}`,
  projetos: (l: Idioma) => `${prefixo(l)}/${pastaProjetos[l]}`,
  projeto: (l: Idioma, endereco: string) => `${prefixo(l)}/${pastaProjetos[l]}/${endereco}`,
  blog: (l: Idioma) => `${prefixo(l)}/blog`,
  artigo: (l: Idioma, endereco: string) => `${prefixo(l)}/blog/${endereco}`,
};

/** Endereço da mesma página em cada idioma. Falta a chave quando não há tradução. */
export type Versoes = Partial<Record<Idioma, string>>;

export const versoesDe = (rota: (l: Idioma) => string): Versoes =>
  Object.fromEntries(idiomas.map((l) => [l, rota(l)]));

/** Monta o que os componentes usam: idioma, textos e links de seção. */
export function contexto(url: URL) {
  const idioma = idiomaDe(url);
  const inicio = caminhoLimpo(url) === rotas.inicio(idioma);
  return {
    idioma,
    t: textosDe(idioma),
    inicio,
    /** Na página inicial a âncora é local; nas outras, leva ao início do idioma. */
    ancora: (id: string) => (inicio ? `#${id}` : rotas.secao(idioma, id)),
  };
}

export const menu = (idioma: Idioma) => {
  const { nav } = textosDe(idioma);
  return [
    { label: nav.sobre, secao: 'sobre' },
    { label: nav.interiores, secao: 'interiores' },
    { label: nav.refit, secao: 'refit' },
    { label: nav.antesDepois, secao: 'antes-depois' },
    { label: nav.metodo, secao: 'metodo' },
    { label: nav.projetos, href: rotas.projetos(idioma) },
    { label: nav.blog, href: rotas.blog(idioma) },
    // Parcerias fora do ar por ora; devolver esta linha reativa o link.
    // { label: nav.parcerias, secao: 'parcerias' },
  ] as { label: string; secao?: string; href?: string }[];
};

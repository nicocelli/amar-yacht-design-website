export const SITE_URL = 'https://amaryacht.design';

/** Os textos do site ficam em src/i18n (um arquivo por idioma). Aqui, só o que não se traduz. */
export const brand = {
  name: 'A·MAR Yacht Design',
  shortName: 'A·MAR',
  founder: 'Jessica Zancanella',
  region: 'SC',
  country: 'BR',
} as const;

export const contact = {
  /** Formato internacional, só dígitos — usado no link wa.me */
  whatsapp: '5547999334564',
  phoneDisplay: '(47) 99933-4564',
  /** Com o código do país, para quem acessa em outro idioma. */
  phoneDisplayIntl: '+55 47 99933-4564',
  phoneHref: '+5547999334564',
  instagramHandle: '@amaryachtdesign',
  instagramUrl: 'https://www.instagram.com/amaryachtdesign',
  email: 'jessica@amaryacht.design' as string | null,
} as const;

/**
 * Esteira de marcas do mercado náutico.
 *
 * ATENÇÃO — LISTA PROVISÓRIA, PENDENTE DE CURADORIA.
 * São os estaleiros mais relevantes do mercado brasileiro e os líderes globais,
 * levantados em pesquisa. Não representam clientes nem parceiros da A·MAR: por
 * isso o rótulo da seção descreve o mercado, e não uma relação comercial.
 * Ao definir a lista final, ajustar também o texto de `Marcas.astro` se a seção
 * passar a afirmar parceria de fato.
 *
 * Fontes: Mundo Náutico (marcas mais buscadas no Brasil), Boat International
 * Global Order Book via Perfil Náutico (líderes mundiais).
 */
export const marcasNauticas = [
  'Schaefer Yachts',
  'Azimut Yachts',
  'Intermarine',
  'Ferretti',
  'Real Powerboats',
  'Princess',
  'NX Boats',
  'Sunseeker',
  'Fibrafort',
  'Sanlorenzo',
  'Cimitarra',
  'Beneteau',
  'Focker',
  'Sessa Marine',
  'Ventura Marine',
  'Benetti',
  'Triton',
  'Sea Ray',
] as const;

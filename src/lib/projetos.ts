import { getCollection } from 'astro:content';
import type { Idioma } from '../i18n';
import { idiomaDoItem } from './traducoes';

/** Projetos publicados em um idioma: sem rascunhos, por `ordem` e depois pelo ano mais recente. */
export async function publishedProjects(idioma: Idioma) {
  return (await getCollection('projetos', (projeto) => !projeto.data.draft && idiomaDoItem(projeto) === idioma))
    .sort((a, b) => a.data.ordem - b.data.ordem || b.data.ano - a.data.ano);
}

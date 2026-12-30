import { getCollection } from 'astro:content';
import { infoIdioma, type Idioma } from '../i18n';
import { idiomaDoItem } from './traducoes';

/** Artigos publicados em um idioma, do mais recente ao mais antigo. */
export async function publishedPosts(idioma: Idioma) {
  const now = new Date();
  return (await getCollection('blog', (post) => !post.data.draft && post.data.publishedAt <= now && idiomaDoItem(post) === idioma))
    .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export const formatDate = (date: Date, idioma: Idioma) => new Intl.DateTimeFormat(infoIdioma[idioma].og.replace('_', '-'), {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(date);

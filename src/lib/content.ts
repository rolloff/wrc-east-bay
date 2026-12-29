import { getEntry } from 'astro:content';

export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('src/content/site.yml is missing');
  return entry.data;
}

/** Returns a Markdown page as HTML, with the join details from site.yml filled in. */
export async function getPageHtml(name: string) {
  const site = await getSite();
  const html = (await getEntry('pages', name))?.rendered?.html;
  if (!html) throw new Error(`src/content/${name}.md is missing or empty`);

  const filled = html
    .replaceAll('{{joinYear}}', site.joinYear)
    .replaceAll('{{joinShortLink}}', site.joinShortLink)
    .replaceAll('href="join-form"', `href="${site.joinForm.replaceAll('&', '&amp;')}"`);

  const unknown = filled.match(/\{\{.*?\}\}/);
  if (unknown) throw new Error(`src/content/${name}.md uses ${unknown[0]}, which isn't a known placeholder`);
  return filled;
}

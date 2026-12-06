import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { company } from '../../data/site';
import { getPosts } from '../../lib/journal';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  return rss({
    title: `${company.name} journal`,
    description: 'Engineering notes from Karlion, a software company in Nairobi.',
    site: site ?? 'https://karlion.vercel.app',
    trailingSlash: true,
    customData: '<language>en-gb</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.published,
      link: `/journal/${post.id}/`,
      categories: post.data.tags,
      author: `${company.email} (${company.founder})`,
    })),
  });
};

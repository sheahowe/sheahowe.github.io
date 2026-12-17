import type { APIRoute } from 'astro';
import { SITE } from '../consts';
import {
  formatDate,
  getPostPath,
  getReadingTime,
  getPosts,
  getTagCounts,
  getTagPath,
} from '../lib/posts';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const tags = getTagCounts(posts);

  const entries = [
    ...posts.map((post) => ({
      kind: 'article',
      title: post.data.title,
      description: post.data.description,
      url: getPostPath(post),
      tags: post.data.tags,
      meta: `${formatDate(post.data.pubDate)} · ${getReadingTime(post)} 分钟`,
      content: post.body ?? '',
    })),
    {
      kind: 'page',
      title: '首页',
      description: SITE.tagline,
      url: '/',
      tags: ['首页', 'home'],
      meta: 'PAGE',
    },
    {
      kind: 'page',
      title: '全部文章',
      description: '按时间浏览全部文章。',
      url: '/posts/',
      tags: ['文章', 'archive'],
      meta: 'PAGE',
    },
    {
      kind: 'page',
      title: '主题花园',
      description: '沿着标签和主题散步，发现文章之间的连接。',
      url: '/tags/',
      tags: ['花园', '标签', '主题', 'garden'],
      meta: 'PAGE',
    },
    {
      kind: 'page',
      title: '现在',
      description: '此刻正在写、在读与在想的事。',
      url: '/now/',
      tags: ['现在', 'now'],
      meta: 'PAGE',
    },
    {
      kind: 'page',
      title: '关于',
      description: `关于 ${SITE.name} 和这个小站。`,
      url: '/about/',
      tags: ['关于', 'about'],
      meta: 'PAGE',
    },
    {
      kind: 'page',
      title: 'RSS 订阅',
      description: '用你喜欢的阅读器订阅更新。',
      url: '/rss.xml',
      tags: ['rss', '订阅'],
      meta: 'FEED',
    },
    ...tags.map(({ tag, count }) => ({
      kind: 'topic',
      title: `#${tag}`,
      description: `这个主题下共有 ${count} 篇文章。`,
      url: getTagPath(tag),
      tags: [tag, '主题', '标签'],
      meta: `${count.toString().padStart(2, '0')} NOTES`,
    })),
  ];

  return new Response(JSON.stringify(entries), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

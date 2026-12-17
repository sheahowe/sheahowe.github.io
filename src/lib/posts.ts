import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export type TagCount = {
  tag: string;
  count: number;
};

/** All published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );
}

export function getPostPath(post: Post): string {
  return `/posts/${post.id}/`;
}

/** A CSS-safe, stable identifier for cross-document view transitions. */
export function getPostTransitionId(post: Post): string {
  return post.id.replace(
    /[^a-zA-Z0-9_-]/g,
    (char) => `-u${char.codePointAt(0)?.toString(16) ?? '0'}`,
  );
}

export function getTagPath(tag: string): string {
  return `/tags/${encodeURIComponent(tag)}/`;
}

/** A deliberately rough reading estimate: Chinese characters count faster than English words. */
export function getReadingTime(post: Post): number {
  const text = post.body ?? '';
  const chineseCharacters = (text.match(/[\u3400-\u9fff]/g) ?? []).length;
  const withoutChinese = text
    .replace(/[\u3400-\u9fff]/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ');
  const words = withoutChinese.trim()
    ? withoutChinese.trim().split(/\s+/).length
    : 0;

  return Math.max(1, Math.ceil(chineseCharacters / 320 + words / 180));
}

export function formatDate(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}

export function getTagCounts(posts: Post[]): TagCount[] {
  const counts = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort(
      (a, b) =>
        b.count - a.count || a.tag.localeCompare(b.tag, 'zh-CN'),
    );
}

export function getRelatedPosts(
  posts: Post[],
  current: Post,
  limit = 2,
): Post[] {
  const currentTags = new Set(current.data.tags);

  return posts
    .filter((post) => post.id !== current.id)
    .map((post) => ({
      post,
      shared: post.data.tags.filter((tag) => currentTags.has(tag)).length,
    }))
    .sort(
      (a, b) =>
        b.shared - a.shared ||
        b.post.data.pubDate.getTime() - a.post.data.pubDate.getTime(),
    )
    .slice(0, limit)
    .map(({ post }) => post);
}

export function getPostNeighbors(posts: Post[], current: Post) {
  const index = posts.findIndex((post) => post.id === current.id);

  return {
    // "上一篇" means the article written before this one.
    previous: index >= 0 ? posts[index + 1] : undefined,
    next: index >= 0 ? posts[index - 1] : undefined,
  };
}

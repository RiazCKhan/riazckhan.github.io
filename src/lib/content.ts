// Reading content in the orders the decisions set (D41, D43, D57).
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Post = CollectionEntry<'posts'>;

export async function getProjects(): Promise<Project[]> {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}

// Newest first; two posts on the same date are ordered by title, A to Z (D43).
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('posts')).sort(
    (a, b) => b.data.date.localeCompare(a.data.date) || a.data.title.localeCompare(b.data.title),
  );
}

export const getAbout = () => getEntry('about', 'about');
export const getResume = () => getEntry('resume', 'resume');

// "2026-11-01" → "1 Nov 2026" (D68). Reads the text directly, so no time zone can shift the day.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

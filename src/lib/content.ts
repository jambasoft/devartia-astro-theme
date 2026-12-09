import { getCollection } from 'astro:content';
export async function getProjects() {
  return (await getCollection('projects', ({ data }) => !data.draft)).sort((a,b) => b.data.date.getTime() - a.data.date.getTime());
}
export async function getPosts() {
  return (await getCollection('posts', ({ data }) => !data.draft)).sort((a,b) => b.data.date.getTime() - a.data.date.getTime());
}
export async function getServices() {
  return (await getCollection('services', ({ data }) => !data.draft)).sort((a,b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}
export const formatDate = (date: Date) => new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' }).format(date);

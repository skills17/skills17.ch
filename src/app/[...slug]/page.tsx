import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContentPage } from '../../components/content-page';
import { getPage, pages } from '../../lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map((page) => ({ slug: page.href.slice(1).split('/') }));
}

export async function generateMetadata({ params }: PageProps<'/[...slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(`/${slug.join('/')}`);
  if (!page) notFound();
  return { title: page.title, description: page.description };
}

export default async function Page({ params }: PageProps<'/[...slug]'>) {
  const { slug } = await params;
  const page = getPage(`/${slug.join('/')}`);
  if (!page) notFound();
  return <ContentPage page={page} />;
}

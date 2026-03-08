import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TrainingCategoryPage } from '@/components/sections/TrainingCategoryPage';
import { getTrainingCategory } from '@/content/services';

const SLUG = 'personal-development-training';

const category = getTrainingCategory(SLUG);

export const metadata: Metadata = category
  ? {
      title: category.meta.title,
      description: category.meta.description,
      openGraph: {
        title: category.meta.title,
        description: category.meta.description,
      },
    }
  : {};

export default function Page() {
  if (!category) notFound();
  return (
    <TrainingCategoryPage
      category={category}
      breadcrumbItems={[{ name: category.title, href: `/${SLUG}` }]}
    />
  );
}

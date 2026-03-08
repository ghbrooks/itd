import type { Metadata } from 'next';
import Link from 'next/link';
import { Hero } from '@/components/sections/Hero';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { getAllBlogPosts } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Read ITD articles, tips and ideas on soft skills training, leadership, management, communication and more.',
};

const breadcrumbs = [{ name: 'Blog', href: '/blog' }];

export default async function BlogPage() {
  const posts = await getAllBlogPosts();

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Breadcrumbs items={breadcrumbs} />
      <Hero
        heading="ITD Blog"
        subheading="Articles, tips and ideas on soft skills training from the ITD team."
        variant="compact"
      />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          {posts.length > 0 ? (
            <div className="space-y-8">
              {posts.map((post) => (
                <article key={post.slug} className="rounded-lg border border-gray-200 p-6 transition-shadow hover:shadow-lg">
                  <Link href={`/blog/${post.slug}`}>
                    <time className="text-xs text-gray-500">{post.date}</time>
                    <h2 className="mt-1 text-xl font-semibold text-gray-900 hover:text-itd-600">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">{post.excerpt}</p>
                    <span className="mt-3 inline-flex text-sm font-medium text-itd-600">
                      Read more
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h2 className="text-xl font-semibold text-gray-800">Blog Coming Soon</h2>
              <p className="mt-2 text-gray-600">
                We are currently migrating our blog content. Check back soon for articles, tips and ideas on soft skills training.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

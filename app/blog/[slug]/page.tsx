import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { draftMode } from 'next/headers';
import { SRCImage, StructuredText, toNextMetadata } from 'react-datocms';
import { performRequest } from '@/lib/datocms';
import type { BlogPost } from '@/lib/types';

type Props = { params: Promise<{ slug: string }> };

const POST_QUERY = `
    query Post($slug:String) {
        blogPost(filter: { slug: { eq: $slug } }) {
            id
            title
            slug
            excerpt
            coverImage {
                responsiveImage(imgixParams: { w: 1200, h: 630, fit: crop, auto: format }) {
                    src srcSet width height alt title base64 sizes
                }
            }
            content { value }
            _seoMetaTags { attributes content tag }
        }    
    }
`;

async function getPost(slug: string) {
    const { isEnabled } = await draftMode();
    const { blogPost } = await performRequest<{ blogPost: BlogPost | null }>(POST_QUERY, {
    variables: { slug },
    includeDrafts: isEnabled,
  });
  return blogPost
}

// Pre-build a page for every published post

export async function generateStaticParams() {
    const { allBlogPosts } = await performRequest<{ allBlogPosts: { slug: string }[] }>(
    `query { allBlogPosts { slug } }`,
  );
  return allBlogPosts.map((post) => ({ slug: post.slug }));
}

// <title>, description and social tags come from DatoCMS

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return post ? toNextMetadata(post._seoMetaTags) : {};
}

export default async function PostPage({ params }: Props) {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) notFound();

    return (
         <article className="mx-auto max-w-3xl px-6 py-16">
            <Link href="/blog" className="text-sm font-semibold text-indigo-700 hover:underline">
                ← All posts
            </Link>
            <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">{post.title}</h1>
            <p className="mt-4 text-lg text-slate-600">{post.excerpt}</p>

            {post.coverImage && (
                <div className="mt-10 overflow-hidden rounded-2xl">
                    <SRCImage data={post.coverImage.responsiveImage} priority />
                </div>
            )}
            <div className="prose prose-lg prose-slate mt-12 max-w-none prose-headings:tracking-tight prose-a:text-indigo-700">
                <StructuredText data={post.content} />
            </div>
         </article>
    )
}
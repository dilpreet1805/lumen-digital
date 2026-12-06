import Link from "next/link";
import { draftMode } from "next/headers";
import { SRCImage } from "react-datocms";
import { performRequest } from "@/lib/datocms";
import { BlogPostSummary } from "@/lib/types";

const POSTS_QUERY = `
    query AllPosts {
        allBlogPosts(orderBy: _createdAt_DESC) {
            id
            title
            slug
            excerpt
            coverImage {
                responsiveImage(imgixParams: { w: 600, h: 400, fit: crop, auto: format }) {
                    src srcSet width height alt title base64 sizes
                }
            }
        }
    }
`;

export default async function BlogPage() {
    const { isEnabled } = await draftMode();
    const { allBlogPosts } = await performRequest<{ allBlogPosts: BlogPostSummary[] }>(POSTS_QUERY, {
    includeDrafts: isEnabled,
  });

  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-700">Blog</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">Insights from our team</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Ideas on headless CMS, web performance and AI, from the people who build with them every day.
        </p>

         <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {allBlogPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group">
                    {post.coverImage && (
                        <div className="overflow-hidden rounded-2xl">
                            <SRCImage 
                                data={post.coverImage.responsiveImage}
                                imgClassName="transition duration-300 group-hover:scale-105"
                            />
                        </div>
                    )}
                    <h2 className="mt-5 text-xl font-semibold group-hover:text-indigo-700">{post.title}</h2>
                     <p className="mt-2 line-clamp-3 text-slate-600">{post.excerpt}</p>
                     <span className="mt-4 inline-block text-sm font-semibold text-indigo-700">Read more →</span>
                </Link>
            ))}
         </div>
    </main>
  );
}
import { ArrowLeft, CalendarDays } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '../components/Badge';
import { Container } from '../components/Container';
import { posts } from '../data/posts';
import { NotFound } from './NotFound';

export function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return <NotFound />;
  }

  const relatedPosts = posts
    .filter((item) => item.slug !== post.slug && item.tags.some((tag) => post.tags.includes(tag)))
    .slice(0, 2);

  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <Container className="py-10 sm:py-14">
          <Link
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-blue-700"
            to="/blog"
          >
            <ArrowLeft className="h-4 w-4" />
            返回博客
          </Link>

          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                {post.date}
              </span>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} tone="blue">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <h1 className="mt-5 text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">{post.excerpt}</p>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50">
        <Container className="py-12 sm:py-14">
          <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <ReactMarkdown className="markdown-body">{post.content}</ReactMarkdown>
          </article>

          {relatedPosts.length > 0 && (
            <div className="mt-8">
              <h2 className="text-xl font-bold text-slate-950">相关文章</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {relatedPosts.map((item) => (
                  <Link
                    className="rounded-lg border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-soft"
                    key={item.slug}
                    to={`/blog/${item.slug}`}
                  >
                    <p className="text-sm text-slate-500">{item.date}</p>
                    <h3 className="mt-2 font-bold text-slate-950">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}

import { CalendarDays, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { BlogPost } from '../data/posts';
import { Badge } from './Badge';

type BlogCardProps = {
  post: BlogPost;
};

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-soft">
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
      <h2 className="mt-4 text-xl font-bold tracking-normal text-slate-950">{post.title}</h2>
      <p className="mt-3 leading-7 text-slate-600">{post.excerpt}</p>
      <Link
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-900"
        to={`/blog/${post.slug}`}
      >
        阅读文章
        <ChevronRight className="h-4 w-4" />
      </Link>
    </article>
  );
}

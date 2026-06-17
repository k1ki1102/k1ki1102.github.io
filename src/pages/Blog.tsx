import { useMemo, useState } from 'react';
import { Archive } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BlogCard } from '../components/BlogCard';
import { Container } from '../components/Container';
import { PageHeader } from '../components/PageHeader';
import { posts } from '../data/posts';

const allTag = '全部';

export function Blog() {
  const [activeTag, setActiveTag] = useState(allTag);

  const tags = useMemo(() => {
    return [allTag, ...Array.from(new Set(posts.flatMap((post) => post.tags)))];
  }, []);

  const filteredPosts = useMemo(() => {
    if (activeTag === allTag) {
      return posts;
    }

    return posts.filter((post) => post.tags.includes(activeTag));
  }, [activeTag]);

  return (
    <>
      <PageHeader
        description="记录 Java 后端、计算机网络、数据库和项目复盘相关笔记。"
        eyebrow="Blog"
        title="学习笔记"
      />

      <section className="bg-slate-50">
        <Container className="py-10 sm:py-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => {
                const isActive = tag === activeTag;
                return (
                  <button
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'border-slate-950 bg-slate-950 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-500 hover:text-blue-700'
                    }`}
                    key={tag}
                    onClick={() => setActiveTag(tag)}
                    type="button"
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
            <Link
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:border-blue-500 hover:text-blue-700"
              to="/archive"
            >
              <Archive className="h-4 w-4" />
              文章归档
            </Link>
          </div>

          <div className="mt-8 grid gap-5">
            {filteredPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

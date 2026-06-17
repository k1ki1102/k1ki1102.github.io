import { Archive as ArchiveIcon, CalendarDays, FileText, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/Badge';
import { Container } from '../components/Container';
import { PageHeader } from '../components/PageHeader';
import { posts } from '../data/posts';

const monthFormatter = new Intl.DateTimeFormat('zh-CN', {
  month: 'long',
});

const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

const archiveGroups = sortedPosts.reduce<
  Array<{
    year: string;
    months: Array<{
      month: string;
      posts: typeof posts;
    }>;
  }>
>((groups, post) => {
  const date = new Date(`${post.date}T00:00:00`);
  const year = String(date.getFullYear());
  const month = monthFormatter.format(date);

  let yearGroup = groups.find((group) => group.year === year);
  if (!yearGroup) {
    yearGroup = { year, months: [] };
    groups.push(yearGroup);
  }

  let monthGroup = yearGroup.months.find((group) => group.month === month);
  if (!monthGroup) {
    monthGroup = { month, posts: [] };
    yearGroup.months.push(monthGroup);
  }

  monthGroup.posts.push(post);
  return groups;
}, []);

const tagCounts = Array.from(
  posts
    .flatMap((post) => post.tags)
    .reduce((counts, tagName) => {
      counts.set(tagName, (counts.get(tagName) ?? 0) + 1);
      return counts;
    }, new Map<string, number>()),
).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN'));

export function Archive() {
  return (
    <>
      <PageHeader
        description="按时间整理博客文章，方便回看不同阶段的学习记录。"
        eyebrow="Archive"
        title="文章归档"
      />

      <section className="bg-slate-50">
        <Container className="grid gap-8 py-14 sm:py-16 lg:grid-cols-[1fr_18rem] lg:items-start">
          <div className="space-y-8">
            {archiveGroups.map((yearGroup) => (
              <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm" key={yearGroup.year}>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-slate-950 text-white">
                    <ArchiveIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-slate-500">年份</p>
                    <h2 className="text-2xl font-bold text-slate-950">{yearGroup.year}</h2>
                  </div>
                </div>

                <div className="mt-6 space-y-7">
                  {yearGroup.months.map((monthGroup) => (
                    <div key={`${yearGroup.year}-${monthGroup.month}`}>
                      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                        <CalendarDays className="h-4 w-4 text-blue-700" />
                        <h3 className="font-semibold text-slate-950">{monthGroup.month}</h3>
                        <span className="text-sm text-slate-500">{monthGroup.posts.length} 篇</span>
                      </div>

                      <div className="mt-4 grid gap-3">
                        {monthGroup.posts.map((post) => (
                          <Link
                            className="group rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-white hover:shadow-soft"
                            key={post.slug}
                            to={`/blog/${post.slug}`}
                          >
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div>
                                <p className="text-sm text-slate-500">{post.date}</p>
                                <h4 className="mt-2 text-lg font-bold text-slate-950 group-hover:text-blue-700">
                                  {post.title}
                                </h4>
                                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                                  {post.excerpt}
                                </p>
                              </div>
                              <div className="flex flex-wrap gap-2 sm:max-w-60 sm:justify-end">
                                {post.tags.map((tagName) => (
                                  <Badge key={tagName} tone="blue">
                                    {tagName}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <aside className="space-y-5">
            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-blue-50 text-blue-700">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm text-slate-500">文章总数</p>
                  <p className="text-2xl font-bold text-slate-950">{posts.length}</p>
                </div>
              </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-blue-50 text-blue-700">
                  <Tag className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm text-slate-500">标签数量</p>
                  <p className="text-2xl font-bold text-slate-950">{tagCounts.length}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {tagCounts.map(([tagName, count]) => (
                  <span
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                    key={tagName}
                  >
                    {tagName}
                    <span className="text-slate-400">{count}</span>
                  </span>
                ))}
              </div>
            </section>
          </aside>
        </Container>
      </section>
    </>
  );
}

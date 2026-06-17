import { ArrowRight, BookOpen, Database, Github, Mail, Server, TerminalSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/Badge';
import { ButtonLink } from '../components/ButtonLink';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { posts } from '../data/posts';
import { projects } from '../data/projects';
import { profile, techStack } from '../data/profile';

const quickFacts = [
  { label: '博客主题', value: 'Java 后端学习笔记', icon: Server },
  { label: '专业背景', value: profile.major, icon: TerminalSquare },
  { label: '项目记录', value: '校园论坛社区系统', icon: Database },
];

export function Home() {
  const mainProject = projects[0];
  const recentPosts = posts.slice(0, 3);

  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-24">
          <div>
            <Badge tone="dark">个人博客</Badge>
            <h1 className="mt-6 text-4xl font-bold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">{profile.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink icon={<BookOpen className="h-4 w-4" />} to="/blog">
                阅读博客
              </ButtonLink>
              <ButtonLink icon={<ArrowRight className="h-4 w-4" />} to="/projects" variant="secondary">
                查看项目
              </ButtonLink>
              <ButtonLink icon={<Mail className="h-4 w-4" />} to="/contact" variant="ghost">
                联系我
              </ButtonLink>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-950 p-6 text-slate-100 shadow-soft">
            <p className="text-sm font-semibold text-blue-300">近期关注</p>
            <h2 className="mt-3 text-2xl font-bold tracking-normal">把学过的东西讲清楚</h2>
            <div className="mt-6 space-y-4">
              <div className="border-l-2 border-blue-400 pl-4">
                <p className="font-semibold">Spring Boot 项目复盘</p>
                <p className="mt-1 text-sm leading-6 text-slate-400">接口设计、业务分层、异常处理和项目结构。</p>
              </div>
              <div className="border-l-2 border-green-400 pl-4">
                <p className="font-semibold">MySQL / Redis 基础</p>
                <p className="mt-1 text-sm leading-6 text-slate-400">索引、事务、缓存设计和高频业务场景。</p>
              </div>
              <div className="border-l-2 border-yellow-400 pl-4">
                <p className="font-semibold">计算机网络笔记</p>
                <p className="mt-1 text-sm leading-6 text-slate-400">TCP、UDP、Socket 和常见网络问题。</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50">
        <Container className="grid gap-4 py-10 md:grid-cols-3">
          {quickFacts.map((fact) => {
            const Icon = fact.icon;
            return (
              <div className="rounded-lg border border-slate-200 bg-white p-5" key={fact.label}>
                <Icon className="h-5 w-5 text-blue-700" />
                <p className="mt-4 text-sm text-slate-500">{fact.label}</p>
                <p className="mt-1 font-semibold text-slate-950">{fact.value}</p>
              </div>
            );
          })}
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionHeading
            description="围绕 Java 后端学习路线，整理框架、数据库、缓存、中间件和工程实践。"
            eyebrow="Tech Stack"
            title="技术栈概览"
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {techStack.slice(0, 5).map((group) => (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-5" key={group.category}>
                <h3 className="font-semibold text-slate-950">{group.category}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <Container className="grid gap-8 py-14 sm:py-16 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            description="整理完整项目的业务功能、技术栈和实践收获。"
            eyebrow="Project"
            title="重点项目"
          />
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-950">{mainProject.name}</h3>
            <p className="mt-3 leading-7 text-slate-600">{mainProject.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {mainProject.stack.slice(0, 6).map((item) => (
                <Badge key={item} tone="blue">
                  {item}
                </Badge>
              ))}
            </div>
            <Link
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
              to="/projects"
            >
              查看项目详情
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-14 sm:py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              description="记录 Java 后端、计算机基础和项目复盘中的关键知识点。"
              eyebrow="Blog"
              title="最新文章"
            />
            <Link
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
              to="/blog"
            >
              查看全部
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {recentPosts.map((post) => (
              <Link
                className="rounded-lg border border-slate-200 bg-slate-50 p-5 transition hover:border-blue-200 hover:bg-white hover:shadow-soft"
                key={post.slug}
                to={`/blog/${post.slug}`}
              >
                <p className="text-sm text-slate-500">{post.date}</p>
                <h3 className="mt-3 text-lg font-bold text-slate-950">{post.title}</h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-200 bg-slate-950 text-white">
        <Container className="flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-300">Contact</p>
            <h2 className="mt-2 text-2xl font-bold tracking-normal">欢迎交流 Java 后端学习、项目实践和技术博客</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              external
              icon={<Github className="h-4 w-4" />}
              to={profile.github}
              variant="secondary"
            >
              GitHub
            </ButtonLink>
            <ButtonLink icon={<Mail className="h-4 w-4" />} to="/contact" variant="secondary">
              联系方式
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}

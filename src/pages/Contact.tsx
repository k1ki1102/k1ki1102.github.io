import { ExternalLink, Github, Globe2, Mail } from 'lucide-react';
import { ButtonLink } from '../components/ButtonLink';
import { Container } from '../components/Container';
import { PageHeader } from '../components/PageHeader';
import { profile } from '../data/profile';

const contactItems = [
  {
    label: '邮箱',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: 'GitHub',
    value: profile.github,
    href: profile.github,
    icon: Github,
  },
  {
    label: '个人博客',
    value: profile.homepage,
    href: profile.homepage,
    icon: Globe2,
  },
];

export function Contact() {
  return (
    <>
      <PageHeader
        description="欢迎通过邮箱或 GitHub 与我交流 Java 后端学习、项目实践和技术博客。"
        eyebrow="Contact"
        title="联系方式"
      />

      <section className="bg-slate-50">
        <Container className="grid gap-8 py-14 sm:py-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-950">k1ki</h2>
            <p className="mt-5 leading-8 text-slate-600">{profile.intro}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink external icon={<Mail className="h-4 w-4" />} to={`mailto:${profile.email}`}>
                发送邮件
              </ButtonLink>
              <ButtonLink
                external
                icon={<Github className="h-4 w-4" />}
                to={profile.github}
                variant="secondary"
              >
                GitHub
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-4">
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  className="group flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-soft"
                  href={item.href}
                  key={item.label}
                  rel="noreferrer"
                  target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-md bg-blue-50 text-blue-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-slate-500">{item.label}</span>
                      <span className="mt-1 block truncate font-semibold text-slate-950">
                        {item.value}
                      </span>
                    </span>
                  </span>
                  <ExternalLink className="h-4 w-4 flex-none text-slate-400 transition group-hover:text-blue-700" />
                </a>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}

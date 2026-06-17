import { CheckCircle2 } from 'lucide-react';
import { Container } from '../components/Container';
import { PageHeader } from '../components/PageHeader';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { projects } from '../data/projects';

const projectKeywords = [
  '业务分层设计',
  '用户认证',
  '缓存设计',
  '异步消息',
  '全文检索',
  '定时任务',
  '数据统计',
  '性能优化意识',
];

export function Projects() {
  return (
    <>
      <PageHeader
        description="整理项目背景、功能模块、技术栈和实践收获。"
        eyebrow="Projects"
        title="项目与作品集"
      />

      <section className="bg-slate-50">
        <Container className="py-14 sm:py-16">
          <div className="grid gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <Container className="py-14 sm:py-16">
          <SectionHeading
            description="从项目实践中沉淀出来的能力关键词。"
            eyebrow="Keywords"
            title="项目能力关键词"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projectKeywords.map((keyword) => (
              <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4" key={keyword}>
                <CheckCircle2 className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-slate-800">{keyword}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

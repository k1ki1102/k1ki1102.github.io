import { CheckCircle2, ExternalLink, Layers3 } from 'lucide-react';
import type { Project } from '../data/projects';
import { Badge } from './Badge';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
            <Layers3 className="h-4 w-4" />
            核心项目
          </div>
          <h2 className="mt-4 text-2xl font-bold tracking-normal text-slate-950">
            {project.name}
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">{project.summary}</p>
        </div>
        <a
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:border-blue-500 hover:text-blue-700"
          href={project.githubUrl}
          rel="noreferrer"
          target="_blank"
        >
          GitHub
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-semibold text-slate-950">技术栈</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-950">项目功能</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.features.map((feature) => (
              <Badge key={feature} tone="blue">
                {feature}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-950">核心亮点</h3>
          <ul className="mt-3 space-y-3">
            {project.highlights.map((highlight) => (
              <li className="flex gap-3 text-sm leading-6 text-slate-600" key={highlight}>
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-blue-600" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

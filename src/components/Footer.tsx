import { Github, Mail } from 'lucide-react';
import { Container } from './Container';
import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-950">{profile.name}</p>
          <p className="mt-1 text-sm text-slate-500">个人博客</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            aria-label="发送邮件"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:border-blue-500 hover:text-blue-700"
            href={`mailto:${profile.email}`}
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:border-blue-500 hover:text-blue-700"
            href={profile.github}
            rel="noreferrer"
            target="_blank"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </Container>
    </footer>
  );
}

import { ArrowLeft } from 'lucide-react';
import { ButtonLink } from '../components/ButtonLink';
import { Container } from '../components/Container';

export function NotFound() {
  return (
    <section className="bg-slate-50">
      <Container className="flex min-h-[60vh] flex-col items-start justify-center py-16">
        <p className="text-sm font-semibold text-blue-700">404</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-950">页面不存在</h1>
        <p className="mt-4 max-w-xl leading-7 text-slate-600">
          当前地址没有匹配到对应页面，请返回首页继续浏览博客内容。
        </p>
        <div className="mt-8">
          <ButtonLink icon={<ArrowLeft className="h-4 w-4" />} to="/">
            返回首页
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

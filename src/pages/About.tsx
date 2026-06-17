import { CheckCircle2, GraduationCap, Target } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Container } from '../components/Container';
import { PageHeader } from '../components/PageHeader';
import { SectionHeading } from '../components/SectionHeading';
import { careerGoals, education, learningFocus, techStack } from '../data/profile';

export function About() {
  return (
    <>
      <PageHeader
        description="记录我的专业背景、技术积累和当前学习方向。"
        eyebrow="About"
        title="关于我"
      />

      <section className="bg-slate-50">
        <Container className="grid gap-8 py-14 sm:py-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-blue-50 text-blue-700">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm text-slate-500">教育背景</p>
                <h2 className="text-xl font-bold text-slate-950">{education.school}</h2>
              </div>
            </div>
            <p className="mt-5 leading-7 text-slate-600">{education.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {education.highlights.map((item) => (
                <Badge key={item} tone="blue">
                  {item}
                </Badge>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-slate-950 text-white">
                <Target className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm text-slate-500">成长目标</p>
                <h2 className="text-xl font-bold text-slate-950">持续记录与实践</h2>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {careerGoals.map((goal) => (
                <li className="flex gap-3 leading-7 text-slate-600" key={goal}>
                  <CheckCircle2 className="mt-1 h-4 w-4 flex-none text-blue-600" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionHeading
            description="围绕后端学习和项目实践整理技术栈。"
            eyebrow="Skills"
            title="技术栈"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {techStack.map((group) => (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-5" key={group.category}>
                <h3 className="text-lg font-bold text-slate-950">{group.category}</h3>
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

      <section className="border-t border-slate-200 bg-slate-50">
        <Container className="py-14 sm:py-16">
          <SectionHeading
            description="持续围绕项目实践、后端基础和技术表达做沉淀。"
            eyebrow="Learning"
            title="当前学习方向"
          />
          <div className="grid gap-4 md:grid-cols-2">
            {learningFocus.map((item) => (
              <div className="flex gap-3 rounded-lg border border-slate-200 bg-white p-5" key={item}>
                <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-blue-600" />
                <p className="leading-7 text-slate-600">{item}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

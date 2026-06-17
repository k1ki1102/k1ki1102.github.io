export type Project = {
  id: string;
  name: string;
  stack: string[];
  summary: string;
  features: string[];
  highlights: string[];
  githubUrl: string;
};

export const projects: Project[] = [
  {
    id: 'campus-forum',
    name: '校园论坛社区系统',
    stack: [
      'Spring Boot',
      'MyBatis',
      'MySQL',
      'Redis',
      'Kafka',
      'Elasticsearch',
      'Quartz',
      'Caffeine',
    ],
    summary:
      '面向校园交流场景的 Java 后端项目，围绕用户、帖子、互动、通知、搜索和数据统计等模块进行系统化实践。',
    features: [
      '注册登录',
      '发帖评论',
      '私信',
      '点赞关注',
      '系统通知',
      '全文搜索',
      '热度排行',
      '数据统计',
    ],
    highlights: [
      '使用 Spring Boot + MyBatis 完成核心业务接口和数据访问层开发',
      '使用 Redis 处理验证码、登录凭证、点赞、关注等高频数据场景',
      '使用 Kafka 解耦系统通知、评论、点赞等事件驱动流程',
      '使用 Elasticsearch 支持帖子全文搜索，提高内容检索能力',
      '使用 Quartz 定时任务与 Caffeine 本地缓存优化热帖排行计算',
    ],
    githubUrl: 'https://github.com/k1ki1102/forum-community',
  },
];

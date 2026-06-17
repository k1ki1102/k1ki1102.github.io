export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  content: string;
};

export const posts: BlogPost[] = [
  {
    slug: 'java-hashmap-notes',
    title: 'Java HashMap 学习笔记',
    date: '2026-03-12',
    tags: ['Java', '集合框架', '面试基础'],
    excerpt:
      '整理 HashMap 的底层结构、扩容机制、哈希冲突处理方式，以及面试中常见的追问点。',
    content: `
## 为什么要学习 HashMap

HashMap 是 Java 后端开发中最常用的数据结构之一。它不仅出现在业务代码中，也经常出现在缓存、参数组装、数据聚合和面试题中。

## 核心结构

HashMap 的核心是数组加链表加红黑树。数组用于定位桶位，链表用于处理哈希冲突。当冲突链表长度达到阈值，并且数组容量满足要求时，链表会转为红黑树，从而降低极端冲突下的查询成本。

## put 流程

1. 对 key 的 hashCode 做扰动计算。
2. 根据数组长度计算桶位下标。
3. 如果桶位为空，直接插入。
4. 如果桶位已有节点，比较 key 是否相同，相同则覆盖 value。
5. 如果不同，则追加到链表或红黑树中。
6. 插入后如果元素数量超过阈值，则触发扩容。

~~~java
Map<String, Integer> scoreMap = new HashMap<>();
scoreMap.put("Java", 90);
scoreMap.put("MySQL", 85);
~~~

## 扩容机制

默认负载因子是 0.75。当元素数量超过容量乘以负载因子时，HashMap 会进行扩容，通常容量变为原来的两倍。扩容会重新分布元素，因此在能预估数据量时，提前指定容量可以减少扩容成本。

## 面试关注点

- 为什么容量通常是 2 的幂。
- 为什么需要 hash 扰动。
- HashMap 是否线程安全。
- JDK 1.7 和 JDK 1.8 在结构上的差异。
- HashMap 和 ConcurrentHashMap 的使用边界。
`,
  },
  {
    slug: 'tcp-udp-socket-understanding',
    title: 'TCP、UDP、Socket 理解',
    date: '2026-03-26',
    tags: ['计算机网络', 'TCP', 'Socket'],
    excerpt:
      '从传输层协议和编程接口两个角度，梳理 TCP、UDP 与 Socket 的关系和典型使用场景。',
    content: `
## TCP 和 UDP 的区别

TCP 是面向连接的可靠传输协议，适合对数据完整性、顺序性要求高的场景。UDP 是无连接协议，传输开销更低，适合实时性要求高、允许少量丢包的场景。

## TCP 的特点

- 需要三次握手建立连接。
- 通过序列号和确认机制保证可靠传输。
- 通过滑动窗口进行流量控制。
- 通过拥塞控制避免网络过载。

## UDP 的特点

- 不需要建立连接。
- 不保证可靠性和顺序。
- 首部更小，延迟更低。
- 常用于直播、语音、游戏同步、DNS 查询等场景。

## Socket 是什么

Socket 不是协议，而是操作系统提供给应用程序的网络编程接口。应用层可以通过 Socket 使用 TCP 或 UDP 完成网络通信。

## 学习建议

理解网络编程时，不要只背协议定义。可以结合抓包、简单 Echo Server、HTTP 请求流程一起学习，这样更容易建立完整认知。
`,
  },
  {
    slug: 'spring-boot-project-summary',
    title: 'Spring Boot 项目总结',
    date: '2026-04-09',
    tags: ['Spring Boot', '项目复盘', 'Java 后端'],
    excerpt:
      '总结 Spring Boot 项目的分层结构、配置管理、接口开发、异常处理和项目复盘方法。',
    content: `
## 项目分层

一个清晰的 Spring Boot 项目通常会拆分为 Controller、Service、Mapper、Entity、DTO、VO、Config 等模块。Controller 负责接收请求，Service 负责业务逻辑，Mapper 负责数据库访问。

## 配置管理

常见配置包括数据库连接、Redis、Kafka、Elasticsearch、日志级别和环境变量。配置应区分开发环境和生产环境，避免把敏感信息直接写入代码仓库。

## 接口开发关注点

- 请求参数校验。
- 统一响应结构。
- 统一异常处理。
- 登录态和权限校验。
- 日志记录和问题定位。

## 复盘方式

项目复盘可以从业务目标、模块划分、核心流程、技术选型、遇到的问题、解决方案和优化方向几个维度展开。能讲清楚为什么这样设计，比只罗列技术栈更重要。
`,
  },
  {
    slug: 'redis-in-project',
    title: 'Redis 在项目中的使用',
    date: '2026-04-21',
    tags: ['Redis', '缓存', '项目实践'],
    excerpt:
      '结合社区系统场景，整理 Redis 在验证码、登录凭证、点赞关注、缓存热点数据等模块中的使用方式。',
    content: `
## Redis 适合解决什么问题

Redis 常用于缓存、计数器、分布式会话、排行榜、限流、消息队列辅助等场景。它的优势是读写速度快，数据结构丰富，适合处理高频访问数据。

## 社区项目中的使用场景

- 验证码：设置较短过期时间，避免频繁访问数据库。
- 登录凭证：存储用户登录状态，支持快速校验。
- 点赞关注：使用 Set 结构维护关系数据。
- 热帖缓存：缓存热度排行结果，减少重复计算。

## 缓存一致性

使用缓存时要考虑数据更新后的同步策略。常见做法包括先更新数据库再删除缓存、设置合理过期时间、对热点数据进行预热等。

## 表达方式

介绍 Redis 时可以结合具体业务场景说明数据结构选择。例如点赞功能为什么适合 Set，排行榜为什么可以考虑 ZSet，登录态为什么适合设置过期时间。
`,
  },
];

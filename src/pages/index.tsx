import { useEffect, useLayoutEffect, useState } from 'react';
import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import styles from './index.module.css';

/** 服务端渲染时用普通副作用钩子, 避免布局钩子的告警 */
const useClientLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/** 线性图标容器：描边跟随文字颜色，尺寸与着色由外部样式控制 */
function SvgIcon({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

/** 终端图标：方形窗口加提示符与光标线 */
function TerminalIcon({ className }: { className?: string }) {
  return (
    <SvgIcon className={className}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="m9 8 4 4-4 4" />
      <line x1="15" y1="16" x2="17" y2="16" />
    </SvgIcon>
  );
}

/** 显示器图标：屏幕与底座 */
function MonitorIcon({ className }: { className?: string }) {
  return (
    <SvgIcon className={className}>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </SvgIcon>
  );
}

/** 右箭头图标：入口悬停时右移强调方向感 */
function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <SvgIcon className={className}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </SvgIcon>
  );
}

/** FFmpeg 板块各分类入口 */
const FFMPEG_CATEGORIES = [
  { name: '快速开始', href: '/ffmpeg/快速开始/安装 ffmpeg/' },
  { name: '流媒体介绍', href: '/ffmpeg/流媒体介绍/视频文件工作的基本原理/' },
  { name: 'ffprobe 命令', href: '/ffmpeg/ffprobe 命令/ffprobe 查看媒体文件头信息/' },
  { name: 'ffmpeg 进阶使用', href: '/ffmpeg/ffmpeg 进阶使用/ffmpeg 的 map 参数/' },
];

/** 操作系统三个子板块入口 */
const SYSTEMS = [
  { name: 'Linux', href: '/system/linux/VIM 文本编辑器/VIM 环境配置/' },
  { name: 'Windows', href: '/system/windows/ISO 镜像文件下载及系统U盘制作/' },
  { name: 'MacOS', href: '/system/macos/在根目录创建文件/' },
];

type MiniSection = {
  name: string;
  sub: string;
  href: string;
  icon: ReactNode;
};

/** 其余板块入口：整卡直达各板块首篇笔记 */
const MINI_SECTIONS: MiniSection[] = [
  {
    name: 'Java',
    sub: 'Java · Spring · Kafka',
    href: '/java/命令行临时切换 JDK 版本/',
    icon: (
      <SvgIcon className={styles.iconMuted}>
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </SvgIcon>
    ),
  },
  {
    name: '数据库',
    sub: 'PostgreSQL · SQL 基础',
    href: '/database/basics/INSERT SELECT 语法/',
    icon: (
      <SvgIcon className={styles.iconMuted}>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
      </SvgIcon>
    ),
  },
  {
    name: 'Python',
    sub: 'pyenv · 虚拟环境 · PyTorch',
    href: '/python/使用 pyenv 实现 Python 多版本管理/',
    icon: (
      <SvgIcon className={styles.iconMuted}>
        <path d="m16 18 6-6-6-6" />
        <path d="m8 6-6 6 6 6" />
      </SvgIcon>
    ),
  },
  {
    name: 'Rust',
    sub: 'AsMut · Trait · 闭包',
    href: '/rust/AsMut/',
    icon: (
      <SvgIcon className={styles.iconMuted}>
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </SvgIcon>
    ),
  },
  {
    name: '工具',
    sub: 'Git · Protocol · Excel',
    href: '/tools/git/设置用户身份相关信息/',
    icon: (
      <SvgIcon className={styles.iconMuted}>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </SvgIcon>
    ),
  },
  {
    name: '博客',
    sub: '历年文章',
    href: '/blog/',
    icon: (
      <SvgIcon className={styles.iconMuted}>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </SvgIcon>
    ),
  },
];

/** 终端卡片里逐字敲出的命令内容：一段按着色分词的命令文本 */
const TERMINAL_LINES: {
  indent?: boolean;
  tokens: { text: string; cls?: 'prompt' | 'input' | 'output' | 'comment' }[];
}[] = [
  {
    tokens: [
      { text: '$', cls: 'prompt' },
      { text: ' ffmpeg ' },
      { text: '-i', cls: 'input' },
      { text: ' input.mp4 ' },
      { text: '-i', cls: 'input' },
      { text: ' cover.jpg \\' },
    ],
  },
  {
    indent: true,
    tokens: [
      { text: '-map', cls: 'output' },
      { text: ' 0:v ' },
      { text: '-map', cls: 'output' },
      { text: ' 0:a ' },
      { text: '-map', cls: 'output' },
      { text: ' 1:v \\' },
    ],
  },
  {
    indent: true,
    tokens: [
      { text: '-c:v:1', cls: 'output' },
      { text: ' mjpeg ' },
      { text: '-disposition:v:1', cls: 'output' },
      { text: ' attached_pic \\' },
    ],
  },
  { indent: true, tokens: [{ text: 'output.mp4' }] },
  {
    tokens: [{ text: '# 音视频流直接拷贝，只有封面重新编码', cls: 'comment' }],
  },
];

/** 终端卡片：命令逐字敲出后光标停在末行闪烁，关闭动效时直接展示全文 */
function TerminalCard() {
  const totalChars = TERMINAL_LINES.reduce(
    (sum, line) => sum + line.tokens.reduce((n, t) => n + t.text.length, 0),
    0,
  );
  // 初值给全文：服务端渲染与无脚本环境看到完整命令, 挂载后再从零敲出
  const [typed, setTyped] = useState(totalChars);
  const [typing, setTyping] = useState(false);

  useClientLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    setTyped(0);
    setTyping(true);
    let count = 0;
    const timer = window.setInterval(() => {
      count += 1;
      setTyped(count);
      if (count >= totalChars) {
        window.clearInterval(timer);
        setTyping(false);
      }
    }, 24);
    return () => window.clearInterval(timer);
  }, [totalChars]);

  // 按已敲出的字符数切片各行，光标停在当前正在敲的那一行
  let remaining = typed;
  let cursorLine = -1;
  const lines = TERMINAL_LINES.map((line, idx) => {
    const parts = [];
    for (const token of line.tokens) {
      if (remaining <= 0) {
        break;
      }
      const take = Math.min(remaining, token.text.length);
      parts.push(
        take === token.text.length
          ? token
          : { ...token, text: token.text.slice(0, take) },
      );
      remaining -= take;
    }
    if (parts.length > 0) {
      cursorLine = idx;
    }
    return parts;
  });

  return (
    <figure className={styles.terminal}>
      <figcaption className={styles.terminalBar}>
        <span className={styles.terminalDot} />
        <span className={styles.terminalDot} />
        <span className={styles.terminalDot} />
        <span className={styles.terminalTitle}>~/journal · zsh</span>
      </figcaption>
      <div className={styles.terminalBody}>
        {lines.map((parts, idx) => (
          <p key={idx} className={TERMINAL_LINES[idx].indent ? styles.indent : undefined}>
            {parts.map((token, i) => (
              <span
                key={i}
                className={token.cls ? styles[token.cls] : undefined}>
                {token.text}
              </span>
            ))}
            {typing && idx === cursorLine && (
              <span className={styles.cursorSolid} />
            )}
          </p>
        ))}
        {!typing && (
          <p>
            <span className={styles.cursor} />
          </p>
        )}
      </div>
    </figure>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="个人技术手记：FFmpeg、操作系统、Java 生态、数据库、编程语言与常用工具的实战笔记">
      <main className={styles.page}>
        {/* 首屏：左侧文案与入口，右侧取自笔记的终端示例 */}
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <h1 className={styles.heroTitle}>把踩过的坑，记成查得到的笔记</h1>
            <p className={styles.heroLead}>
              {siteConfig.title}，一本个人技术手记。FFmpeg
              音视频处理、操作系统、Java 生态、数据库、编程语言与常用工具的实战笔记都在这里。
            </p>
            <div className={styles.actions}>
              <Link
                to="/ffmpeg/快速开始/安装 ffmpeg/"
                className={styles.primaryButton}>
                <TerminalIcon className={styles.iconInline} />
                阅读 FFmpeg 笔记
              </Link>
              <a href="#sections" className={styles.secondaryButton}>
                看看都有什么
              </a>
            </div>
            <p className={styles.heroStat}>180 篇笔记 · 16 篇博客 · 六大板块</p>
          </div>

          <TerminalCard />
        </section>

        {/* 板块入口：大板块做成带分类胶囊的完整入口，其余板块轻量小卡 */}
        <section id="sections" className={styles.sections}>
          <h2 className={styles.sectionHeading}>现在就能读</h2>
          <div className={styles.cardGrid}>
            <div className={styles.card}>
              <div className={styles.cardHead}>
                <div>
                  <h3 className={styles.cardTitle}>
                    <TerminalIcon className={styles.iconPrimary} />
                    FFmpeg
                  </h3>
                  <p className={styles.cardDesc}>
                    流媒体领域瑞士军刀的实战笔记：容器、编解码器与常用命令的原理和用法。
                  </p>
                </div>
                <Link
                  to="/ffmpeg/快速开始/安装 ffmpeg/"
                  className={styles.cardEntry}>
                  进入
                  <ArrowRightIcon className={styles.iconInline} />
                </Link>
              </div>
              <div className={styles.pillRow}>
                {FFMPEG_CATEGORIES.map((category) => (
                  <Link
                    key={category.name}
                    to={category.href}
                    className={styles.pill}>
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardHead}>
                <div>
                  <h3 className={styles.cardTitle}>
                    <MonitorIcon className={styles.iconPrimary} />
                    操作系统
                  </h3>
                  <p className={styles.cardDesc}>
                    Linux 为主、Windows 与 MacOS
                    为辅：Shell、文件系统、用户权限与网络配置的实战笔记。
                  </p>
                </div>
                <Link
                  to="/system/linux/VIM 文本编辑器/VIM 环境配置/"
                  className={styles.cardEntry}>
                  进入
                  <ArrowRightIcon className={styles.iconInline} />
                </Link>
              </div>
              <div className={styles.pillRow}>
                {SYSTEMS.map((system) => (
                  <Link key={system.name} to={system.href} className={styles.pill}>
                    {system.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <h2
            className={`${styles.sectionHeading} ${styles.moreHeading}`}>
            更多板块
          </h2>
          <div className={styles.miniGrid}>
            {MINI_SECTIONS.map((section) => (
              <Link
                key={section.name}
                to={section.href}
                className={styles.miniCard}>
                {section.icon}
                <div>
                  <p className={styles.miniName}>{section.name}</p>
                  <p className={styles.miniSub}>{section.sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <footer className={styles.pageFooter}>
          <p className={styles.pageFooterInner}>
            <span>ituknown.org · {siteConfig.title}</span>
            <span aria-hidden="true">｜</span>
            <span>
              基于{' '}
              <a
                href="https://github.com/facebook/docusaurus"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.pageFooterLink}>
                Docusaurus
              </a>{' '}
              构建
            </span>
          </p>
        </footer>
      </main>
    </Layout>
  );
}

/* eslint-disable react/no-unknown-property */
import CONFIG from './config'
import { themeConsoleStyle } from '@/lib/themeConsoleStyle'
/**
 * 此处样式只对当前主题生效
 * 此处不支持tailwindCSS的 @apply 语法
 * @returns
 */
const Style = () => {
  return <style jsx global>{`

  // 底色
  .dark body{
      background-color: black;
  }
  // 文本不可选取
    .forbid-copy {
        user-select: none;
        -webkit-user-select: none;
        -ms-user-select: none;
    }

  #theme-simple #announcement-content {
    /* background-color: #f6f6f6; */
  }

  #theme-simple .blog-item-title {
    color: #276077;
  }

  .dark #theme-simple .blog-item-title {
    color: #d1d5db;
  }

  .notion {
    margin-top: 0 !important;
    margin-bottom: 0 !important;
  }


  /*  菜单下划线动画 */
  #theme-simple .menu-link {
      text-decoration: none;
      background-image: linear-gradient(#dd3333, #dd3333);
      background-repeat: no-repeat;
      background-position: bottom center;
      background-size: 0 2px;
      transition: background-size 100ms ease-in-out;
  }

  #theme-simple .menu-link:hover {
      background-size: 100% 2px;
      color: #dd3333;
      cursor: pointer;
  }




  /* ===== Frank 视觉增强（2026-12-22，React Bits / Aceternity 风格，纯 CSS 无新依赖） ===== */

  /* 动态渐变标题文字 */
  #theme-simple header .text-2xl {
    background: linear-gradient(90deg, #2563eb, #7c3aed, #db2777, #2563eb);
    background-size: 300% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: frank-gradient-flow 8s ease infinite;
  }
  @keyframes frank-gradient-flow {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  /* 头像流光边框 */
  #theme-simple header img.rounded-full {
    box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.35), 0 8px 32px rgba(37, 99, 235, 0.35);
    transition: box-shadow 0.4s ease, transform 0.4s ease;
  }
  #theme-simple header img.rounded-full:hover {
    box-shadow: 0 0 0 4px rgba(219, 39, 119, 0.45), 0 12px 40px rgba(124, 58, 237, 0.45);
  }

  /* 文章标题渐变下划线 + hover 位移 */
  #theme-simple .blog-item-title {
    background-image: linear-gradient(90deg, #2563eb, #db2777);
    background-repeat: no-repeat;
    background-position: bottom left;
    background-size: 0 3px;
    transition: background-size 0.35s ease, color 0.35s ease;
  }
  #theme-simple .blog-item-title:hover {
    background-size: 100% 3px;
    color: #7c3aed;
  }
  .dark #theme-simple .blog-item-title:hover { color: #c4b5fd; }

  /* 正文链接流光下划线 */
  #theme-simple #article-wrapper a {
    background-image: linear-gradient(90deg, #2563eb, #7c3aed);
    background-repeat: no-repeat;
    background-position: bottom left;
    background-size: 100% 1px;
    transition: background-size 0.3s ease;
  }
  #theme-simple #article-wrapper a:hover { background-size: 100% 3px; }

  /* 代码块圆角 + 微光边框 */
  #theme-simple pre {
    border-radius: 12px !important;
    border: 1px solid rgba(124, 58, 237, 0.25);
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
  }

  /* 选中文字配色 */
  #theme-simple ::selection { background: rgba(124, 58, 237, 0.85); color: #fff; }

  /* 渐变滚动条 */
  #theme-simple ::-webkit-scrollbar { width: 10px; height: 10px; }
  #theme-simple ::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #2563eb, #7c3aed, #db2777);
    border-radius: 8px;
  }
  #theme-simple ::-webkit-scrollbar-track { background: transparent; }

  /* 页面柔和入场 */
  #theme-simple #container-wrapper { animation: frank-fade-up 0.7s ease both; }
  @keyframes frank-fade-up {
    from { opacity: 0; transform: translateY(14px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @media (prefers-reduced-motion: reduce) {
    #theme-simple header .text-2xl, #theme-simple #container-wrapper { animation: none; }
  }

      ${themeConsoleStyle('simple', CONFIG)}
  
      /* ===== Liquid Glass (Apple-style, pure CSS) ===== */
      #theme-simple header, #theme-simple nav {
        background: rgba(255,255,255,.55) !important;
        backdrop-filter: blur(18px) saturate(180%);
        -webkit-backdrop-filter: blur(18px) saturate(180%);
        border-bottom: 1px solid rgba(255,255,255,.6);
        box-shadow: inset 0 1px 0 rgba(255,255,255,.7), 0 8px 32px rgba(31,38,135,.08);
      }
      .dark #theme-simple header, .dark #theme-simple nav {
        background: rgba(20,20,30,.45) !important;
        border-bottom-color: rgba(255,255,255,.12);
        box-shadow: inset 0 1px 0 rgba(255,255,255,.15), 0 8px 32px rgba(0,0,0,.35);
      }
      #theme-simple .blog-item-title { transition: opacity .2s; }
      #theme-simple button, #theme-simple input[type="text"], #theme-simple input[type="search"] {
        background: rgba(255,255,255,.5);
        backdrop-filter: blur(12px) saturate(160%);
        -webkit-backdrop-filter: blur(12px) saturate(160%);
        border: 1px solid rgba(255,255,255,.65);
        border-radius: 999px;
        box-shadow: inset 0 1px 0 rgba(255,255,255,.8), 0 4px 16px rgba(31,38,135,.10);
        transition: transform .18s ease, box-shadow .18s ease;
      }
      #theme-simple button:hover { transform: translateY(-1px); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 8px 24px rgba(31,38,135,.16); }
      #theme-simple button:active { transform: scale(.97); }
      .dark #theme-simple button, .dark #theme-simple input[type="text"] {
        background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.18);
        box-shadow: inset 0 1px 0 rgba(255,255,255,.2), 0 4px 16px rgba(0,0,0,.3);
      }
`}</style>
}

export { Style }

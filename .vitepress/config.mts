import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "FE-Interviews",
  description: "前端常见问题总结",
  base: "/fe-interview/",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "首页", link: "/" },
      { text: "性能优化", link: "/performance/预加载" },
      { text: "Vue/React框架", link: "/frameworks" },
      { text: "打包构建", link: "/build" },
      { text: "AI相关", link: "/ai/SSE" },
      { text: "手写代码与场景方案", link: "/coding-challenges/早高峰秒杀页面渲染" },
      { text: "其他", link: "/misc/css画三角形" },
      { text: "笔记", link: "/notes/nginx配置https" },
    ],
    sidebar: {
      "/ai/": {
        items: [
          {
            text: "AI",
            link: "/ai",
            items: [
              { text: "1. SSE", link: "/ai/SSE" },
              {
                text: "2. 验收流程重构",
                link: "/ai/验收流程重构",
              },
              {
                text: "3. Spec-Driven Skills 应该怎么选？",
                link: "/ai/spec-driven-skills",
              },
              {
                text: "4. Spec困境",
                link: "/ai/spec困境",
              },
            ],
          },
        ],
      },
      "/coding-challenges/": {
        items: [
          {
            text: "场景方案",
            link: "/coding-challenges",
            items: [
              {
                text: "1. 早高峰秒杀页面渲染",
                link: "/coding-challenges/早高峰秒杀页面渲染",
              },
              {
                text: "2. 低端机型SSR白屏超过2S优化方案",
                link: "/coding-challenges/低端机型SSR白屏超过2S优化方案",
              },
            ],
          },
        ],
      },
      "/notes/": {
        items: [
          {
            text: "笔记",
            link: "/notes",
            items: [
              { text: "1. nginx配置https", link: "/notes/nginx配置https" },
            ],
          },
        ],
      },
      "/performance/": {
        items: [
          {
            text: "性能",
            link: "/performance",
            items: [{ text: "1. 预加载", link: "/performance/预加载" }],
          },
        ],
      },
      "/misc/": {
        items: [
          {
            text: "其他",
            link: "/misc",
            items: [
              { text: "1. css画三角形", link: "/misc/css画三角形" },
              { text: "2. 如何实现0.5px边框", link: "/misc/如何实现0_5px边框" },
              {
                text: "3. 什么是BFC，它能解决哪些布局问题？",
                link: "/misc/什么是BFC",
              },
              {
                text: "4. 微前端",
                link: "/misc/微前端",
              },
              {
                text: "5. 谈谈JS二进制：File、Blob、FileReader、ArrayBuffer、Base64",
                link: "/misc/js二进制",
              },
            ],
          },
        ],
      },
    },
    docFooter: {
      prev: "上一篇文章",
      next: "下一篇文章",
    },
    // socialLinks: [
    //   { icon: "github", link: "https://github.com/vuejs/vitepress" },
    // ],
  },
  head: [
    [
      "link",
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/fe-interview/logo.svg",
      },
    ],
  ],
  cleanUrls: true,
  rewrites(id) {
    return id.replace(/(\d+)-([^/]+\.md)$/, "$2");
  },
  ignoreDeadLinks: true
  // markdown: {
  //   config: (md) => {
  //     const render = md.render;
  //     md.render = function (src, env) {
  //       return `<div v-pre>${render.call(this, src, env)}</div>`;
  //     };
  //   },
  //   html: false,
  //   attrs: false,
  // },
});

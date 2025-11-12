import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Vue.js',
  description: '',
  vite: {
    server: {
      port: 3001,
      host: true,
    },
  },
  themeConfig: {
    nav: [
      { text: '홈', link: '/' },
      { text: 'Vue 개념', link: '/intro' },
      { text: 'Vue 실습', link: '/project-intro' }
    ],
    sidebar: [
      {
        text: 'Vue 개념',
        items: [
          { text: '소개', link: '/intro' },
          { text: 'ref와 reactive', link: '/reactive-system' },
          { text: 'computed와 watch', link: '/computed-watch' },
          { text: '템플릿 문법', link: '/template-syntax' },
          { text: '라이프사이클', link: '/life-cycle' },
          { text: 'props와 emit', link: '/props-emit' },
          { text: '상태 관리', link: '/state-management' },
        ],
      },
      {
        text: 'Vue 실습',
        items: [
          { text: '데모 프로젝트', link: '/project-intro' },
          { text: '프로젝트 실행 순서', link: '/project-start' },
          { text: '순수 자바스크립트와 비교', link: '/js-compare' },
          { text: '리액트와 비교', link: '/js-compare-react' },
        ]
      }
    ],
  },
});

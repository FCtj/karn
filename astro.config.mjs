// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// KARN 물류 SaaS 대시보드: 프로젝트 자료와 스터디 내용을 장(chapter) 단위 페이지로 쌓는다.
// 배포 주소: https://karn.needslab.co.kr/dashboard/ (GitHub Pages)
// 새 페이지는 src/content/docs/ 아래에 .mdx로 추가하고, 아래 sidebar에 등록한다.
export default defineConfig({
	site: 'https://karn.needslab.co.kr',
	base: '/dashboard',
	integrations: [
		starlight({
			title: 'KARN 물류 SaaS',
			description: '창고 · 해외 수입 · 호주 배송 통합 물류 SaaS 프로젝트 대시보드',
			locales: {
				root: { label: '한국어', lang: 'ko' },
			},
			head: [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } }],
			customCss: [
				'@fontsource/ibm-plex-sans-kr/400.css',
				'@fontsource/ibm-plex-sans-kr/600.css',
				'@fontsource/ibm-plex-sans-kr/700.css',
				'@fontsource/ibm-plex-mono/400.css',
				'@fontsource/ibm-plex-mono/600.css',
				'./src/styles/custom.css',
			],
			lastUpdated: false,
			pagination: true,
			sidebar: [
				{ label: '한눈에 보기', link: '/dashboard/' },
				{
					label: '개발 현황',
					items: [{ label: '창고관리 개발 계획', slug: 'dev/wms-plan' }],
				},
				{
					label: '기초',
					items: [{ label: 'SaaS와 클라우드 모델', slug: 'basics/cloud-models' }],
				},
				{
					label: '프로젝트',
					items: [
						{ label: '배경과 경쟁 제품', slug: 'project/background' },
						{ label: '요구사항', slug: 'project/requirements' },
					],
				},
				{
					label: '도메인',
					items: [
						{ label: '창고 관리 (WMS)', slug: 'domains/wms' },
						{ label: '해외 수입·특송', slug: 'domains/express' },
						{ label: '호주 배송 (TMS)', slug: 'domains/tms' },
					],
				},
				{
					label: '설계',
					items: [
						{ label: '통합 플랫폼 구조', slug: 'design/platform' },
						{ label: '웹 전용 기술', slug: 'design/web-only' },
						{ label: '호주 규제 체크', slug: 'design/regulations' },
						{ label: '로드맵', slug: 'design/roadmap' },
					],
				},
				{
					label: '참고',
					items: [
						{ label: '용어집', slug: 'reference/glossary' },
						{ label: '진행 기록', slug: 'reference/log' },
					],
				},
			],
		}),
	],
});

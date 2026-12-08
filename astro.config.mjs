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
			head: [
				{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } },
				// 왼쪽 메뉴 접기 (넓은 화면 전용, 상태는 브라우저에 기억)
				{ tag: 'script', content: "(()=>{const K='karn-dash-sb';let c=false;try{c=localStorage.getItem(K)==='1'}catch(e){}if(c)document.documentElement.classList.add('sb-collapsed');addEventListener('DOMContentLoaded',()=>{const t=document.querySelector('.header .title-wrapper');if(!t)return;const b=document.createElement('button');b.type='button';b.className='sb-toggle';const sync=()=>{const on=document.documentElement.classList.contains('sb-collapsed');b.textContent=on?'›':'‹';b.setAttribute('aria-expanded',String(!on));b.setAttribute('aria-label',on?'메뉴 펼치기':'메뉴 접기');b.title=on?'메뉴 펼치기':'메뉴 접기'};sync();b.addEventListener('click',()=>{const on=document.documentElement.classList.toggle('sb-collapsed');try{localStorage.setItem(K,on?'1':'0')}catch(e){}sync()});t.prepend(b)})})();" },
			],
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
				{ label: '한눈에 보기', link: '/' },
				{
					label: '창고관리 서비스',
					items: [
						{ label: '서비스 개요 · 시연 앱', slug: 'dev/wms-service' },
						{ label: '창고관리 기획', slug: 'dev/wms-plan' },
						{ label: '창고 업무 흐름 (UX)', slug: 'dev/wms-ux' },
						{ label: '화면 와이어프레임', slug: 'dev/wms-wireframes' },
						{ label: '업무 규칙과 권한', slug: 'dev/wms-rules' },
						{ label: '기능 근거·경쟁 비교', slug: 'dev/wms-evidence' },
					],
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

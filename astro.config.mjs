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
			// 아티팩트 작업 공간 목차와 같은 묶음·번호(공개 범위만: 기초·설계 장은 넣지 않음)
			sidebar: [
				{ label: '시작', items: [{ label: '한눈에 보기', link: '/', attrs: { 'data-n': '00' } }] },
				{
					label: '창고관리 서비스 · 개발 중',
					items: [
						{ label: '서비스 개요 · 시연 앱', slug: 'dev/wms-service', attrs: { 'data-n': 'W0' } },
						{ label: '업무 흐름 (UX)', slug: 'dev/wms-ux', attrs: { 'data-n': 'W1' } },
						{ label: '요구사항 확정안', slug: 'dev/wms-plan', attrs: { 'data-n': 'W2' } },
						{ label: '업무 규칙과 권한', slug: 'dev/wms-rules', attrs: { 'data-n': 'W3' } },
						{ label: '기능 근거·경쟁 비교', slug: 'dev/wms-evidence', attrs: { 'data-n': 'W4' } },
						{ label: '화면 와이어프레임', slug: 'dev/wms-wireframes', attrs: { 'data-n': 'W5' } },
						{ label: '로트·유통기한 기획', slug: 'dev/wms-lot-plan', attrs: { 'data-n': 'W6' } },
						{ label: '로트 업무 흐름 (UX)', slug: 'dev/wms-lot-ux', attrs: { 'data-n': 'W6' } },
						{ label: '로트 화면 와이어프레임', slug: 'dev/wms-lot-wireframes', attrs: { 'data-n': 'W6' } },
						{ label: '종이 출력 기획', slug: 'dev/wms-print-plan', attrs: { 'data-n': 'W7' } },
						{ label: '휴대폰 카메라 스캔 · 홈 화면 앱', slug: 'dev/wms-camera-scan', attrs: { 'data-n': 'W8' } },
						{ label: '실사 · 반품 · 재고 조정', slug: 'dev/wms-count-return-plan', attrs: { 'data-n': 'W9' } },
						{ label: '화주 포털', slug: 'dev/wms-portal-plan', attrs: { 'data-n': 'W10' } },
						{ label: '화주별 요율 · 청구', slug: 'dev/wms-billing-plan', attrs: { 'data-n': 'W11' } },
						{ label: 'API · 웹훅 · 상품 일괄 등록', slug: 'dev/wms-api-plan', attrs: { 'data-n': 'W12' } },
						{ label: 'Shopify 연동 (스토어 연결 대기)', slug: 'dev/wms-shopify-plan', attrs: { 'data-n': 'W13' } },
						{ label: '구역 색', slug: 'dev/wms-zone-colors', attrs: { 'data-n': 'W14' } },
						{ label: '재고 이동', slug: 'dev/wms-transfers', attrs: { 'data-n': 'W15' } },
						{ label: '시리얼 번호', slug: 'dev/wms-serials', attrs: { 'data-n': 'W16' } },
						{ label: '날짜 지정 재고', slug: 'dev/wms-stock-as-of', attrs: { 'data-n': 'W17' } },
						{ label: '영어 화면', slug: 'dev/wms-english', attrs: { 'data-n': 'W18' } },
						{ label: '보관 온도', slug: 'dev/wms-storage-temp', attrs: { 'data-n': 'W19' } },
						{ label: '다음 묶음(웨이브·도크·크로스도킹)', slug: 'dev/wms-next-plan', attrs: { 'data-n': 'W20' } },
						{ label: 'W21(보충·ABC 실사·생산성·라벨 프린터)', slug: 'dev/wms-w21-plan', attrs: { 'data-n': 'W21' } },
						{ label: 'W22(부가 작업·마감 경고·소진 예측·큰 글씨)', slug: 'dev/wms-w22-plan', attrs: { 'data-n': 'W22' } },
						{ label: 'W23(쓰는 기능·세트 조립·반품 분석·SLA·음성)', slug: 'dev/wms-w23-plan', attrs: { 'data-n': 'W23' } },
						{ label: 'W24(대용량·실기기 키트·포털 엑셀·재입고 검사)', slug: 'dev/wms-w24-plan', attrs: { 'data-n': 'W24' } },
						{ label: 'W25(날짜 지정 재고·현장 처음 쓸 때)', slug: 'dev/wms-w25-plan', attrs: { 'data-n': 'W25' } },
						{ label: 'W26(장갑 56px·연속 스캔·현장 영어)', slug: 'dev/wms-w26-plan', attrs: { 'data-n': 'W26' } },
						{ label: 'W27(Tab 스캐너·공용 기기 미전송·화면 읽기 영어)', slug: 'dev/wms-w27-plan', attrs: { 'data-n': 'W27' } },
					],
				},
				{
					label: '호주 배송 기획 · 검토 중',
					items: [
						{ label: '서비스 개요 · 시연 앱', slug: 'dev/tms-service', attrs: { 'data-n': 'T0' } },
						{ label: '업무 흐름 (UX)', slug: 'dev/tms-ux', attrs: { 'data-n': 'T1' } },
						{ label: '요구사항 확정안', slug: 'dev/tms-req', attrs: { 'data-n': 'T2' } },
						{ label: '1차 상세 기획', slug: 'dev/tms-plan', attrs: { 'data-n': 'T3' } },
						{ label: '기능 근거·경쟁 비교', slug: 'dev/tms-evidence', attrs: { 'data-n': 'T4' } },
						{ label: '화면 와이어프레임', slug: 'dev/tms-wireframes', attrs: { 'data-n': 'T5' } },
						{ label: '경로 계산 엔진 결정 (검토 중)', slug: 'dev/tms-routing-decision', attrs: { 'data-n': 'T6' } },
						{ label: '문자 공급사 결정 (검토 중)', slug: 'dev/tms-sms-decision', attrs: { 'data-n': 'T7' } },
						{ label: '다음 기능 기획 (검토 중)', slug: 'dev/tms-next-plan', attrs: { 'data-n': 'T8' } },
						{ label: 'T9 기획 (검토 중)', slug: 'dev/tms-t9-plan', attrs: { 'data-n': 'T9' } },
						{ label: 'T10 기획 (검토 중)', slug: 'dev/tms-t10-plan', attrs: { 'data-n': 'T10' } },
					],
				},
				{
					label: '해외 수입·특송 · 개발 중',
					items: [
						{ label: '서비스 개요 · 시연 앱', slug: 'dev/exp-service', attrs: { 'data-n': 'X0' } },
						{ label: '업무 흐름 (UX)', slug: 'dev/exp-ux', attrs: { 'data-n': 'X1' } },
						{ label: '요구사항 확정안', slug: 'dev/exp-req', attrs: { 'data-n': 'X2' } },
						{ label: '1차 상세 기획', slug: 'dev/exp-plan', attrs: { 'data-n': 'X3' } },
						{ label: '기능 근거·경쟁 비교', slug: 'dev/exp-evidence', attrs: { 'data-n': 'X4' } },
						{ label: '화면 와이어프레임', slug: 'dev/exp-wireframes', attrs: { 'data-n': 'X5' } },
						{ label: '종이 출력 기획', slug: 'dev/exp-print-plan', attrs: { 'data-n': 'X6' } },
						{ label: '역방향(호주→한국) 기획', slug: 'dev/exp-reverse-plan', attrs: { 'data-n': 'X7' } },
						{ label: '재포장 기획', slug: 'dev/exp-repack-plan', attrs: { 'data-n': 'X8' } },
						{ label: '보관료 기획', slug: 'dev/exp-storage-plan', attrs: { 'data-n': 'X9' } },
						{ label: '보류 서류 올리기 기획', slug: 'dev/exp-hold-docs-plan', attrs: { 'data-n': 'X10' } },
						{ label: '설정 편집 화면 기획', slug: 'dev/exp-settings-plan', attrs: { 'data-n': 'X11' } },
						{ label: 'API·웹훅 기획', slug: 'dev/exp-api-plan', attrs: { 'data-n': 'X12' } },
						{ label: '편별·건별 손익 기획', slug: 'dev/exp-pl-plan', attrs: { 'data-n': 'X13' } },
						{ label: '구역별 요율 기획', slug: 'dev/exp-zone-plan', attrs: { 'data-n': 'X14' } },
						{ label: '현장 영어·HS code·박스 나누기 기획', slug: 'dev/exp-partial-plan', attrs: { 'data-n': 'X15' } },
						{ label: '홈페이지 견적기·회원 가입·B2B 엑셀 예약 기획', slug: 'dev/exp-next-plan', attrs: { 'data-n': 'X16' } },
						{ label: '센터 간 이송 기획', slug: 'dev/exp-transfer-plan', attrs: { 'data-n': 'X17' } },
						{ label: '미수 관리 기획', slug: 'dev/exp-receivables-plan', attrs: { 'data-n': 'X18' } },
						{ label: '해상 컨테이너 기획', slug: 'dev/exp-sea-plan', attrs: { 'data-n': 'X19' } },
						{ label: '해상 부피 요율 기획', slug: 'dev/exp-sea-rate-plan', attrs: { 'data-n': 'X20' } },
					],
				},
				{
					label: '플랫폼 · 검토 중',
					items: [
						{ label: '1차 상세 기획', slug: 'dev/platform-plan', attrs: { 'data-n': 'P1' } },
						{ label: '개인정보 처리방침 (초안)', slug: 'dev/legal-privacy', attrs: { 'data-n': 'P2' } },
						{ label: '이용약관 (초안)', slug: 'dev/legal-terms', attrs: { 'data-n': 'P3' } },
						{ label: '자동화 의사결정 공개 (초안)', slug: 'dev/legal-adm', attrs: { 'data-n': 'P4' } },
						{ label: '다음 묶음: 가입 점검·운영 알림', slug: 'dev/platform-ops-plan', attrs: { 'data-n': 'P5' } },
						{ label: '다음 묶음 2: 백업·예시 데이터', slug: 'dev/platform-next2', attrs: { 'data-n': 'P6' } },
						{ label: '고객 회사 보안', slug: 'dev/platform-trust', attrs: { 'data-n': 'P7' } },
						{ label: '자기 도메인·로고·일괄 초대', slug: 'dev/platform-brand', attrs: { 'data-n': 'P8' } },
						{ label: '운영팀이 덜 바쁘게', slug: 'dev/platform-ops-light', attrs: { 'data-n': 'P9' } },
						{ label: '매일 자동 점검·운영 문서', slug: 'dev/platform-daily', attrs: { 'data-n': 'P10' } },
						{ label: '네 앱 공통 건강 점검', slug: 'dev/platform-health-audit', attrs: { 'data-n': 'P11' } },
					],
				},
				{
					label: '프로젝트',
					items: [
						{ label: '배경과 경쟁 제품', slug: 'project/background', attrs: { 'data-n': '02' } },
						{ label: '요구사항', slug: 'project/requirements', attrs: { 'data-n': '03' } },
						{ label: '추가 요구 반영 현황', slug: 'project/feedback-status', attrs: { 'data-n': '03+' } },
						{ label: '실운영 로드맵', slug: 'project/roadmap', attrs: { 'data-n': '07' } },
						{ label: '서비스 보고 자료 (슬라이드)', slug: 'project/briefing', attrs: { 'data-n': '08' } },
						{ label: '운영 문서', slug: 'project/ops-docs', attrs: { 'data-n': '09' } },
					],
				},
				{
					label: '도메인',
					items: [
						{ label: '창고 관리 (WMS)', slug: 'domains/wms', attrs: { 'data-n': '04' } },
						{ label: '해외 수입·특송', slug: 'domains/express', attrs: { 'data-n': '05' } },
						{ label: '호주 배송 (TMS)', slug: 'domains/tms', attrs: { 'data-n': '06' } },
					],
				},
				{
					label: '참고',
					items: [
						{ label: '기초 공부 ↗', link: 'https://study.karn.needslab.co.kr/', attrs: { 'data-n': 'S', target: '_blank', rel: 'noopener' } },
						{ label: '용어집', slug: 'reference/glossary', attrs: { 'data-n': 'Aa' } },
						{ label: '진행 기록', slug: 'reference/log', attrs: { 'data-n': '↻' } },
					],
				},
			],
		}),
	],
});

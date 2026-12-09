// 프로젝트 진행 단계. 단계가 끝나면 status를 바꾸고 진행 기록(log.ts)에도 남긴다.
export type Status = 'done' | 'next' | 'todo';

export const progress: { phase: string; title: string; status: Status }[] = [
	{ phase: '0', title: '경쟁 분석과 요구사항 정리', status: 'done' },
	{ phase: '1', title: '패키지별 필요 항목 조사 3종', status: 'done' },
	{ phase: '2', title: '통합 관리자 화면 구조 기획', status: 'done' },
	{ phase: '3', title: '창고관리 요구사항 확정', status: 'done' },
	{ phase: '4', title: '창고관리 업무 흐름(UX)·화면 기획', status: 'done' },
	{ phase: '5', title: '창고관리 MVP 개발 (10일 중 9일 완료)', status: 'next' },
	{ phase: '6', title: '호주 배송(TMS) 기획 → MVP (기획 중)', status: 'next' },
	{ phase: '7', title: '해외 수입·특송 MVP 개발 (10일 완료·시연 앱 공개, 종이 출력·회사 관리 연동 개발 완료)', status: 'next' },
	{ phase: '8', title: '세 모듈 통합 시연', status: 'todo' },
];

# KARN 물류 SaaS 대시보드

창고 · 해외 수입 · 호주 배송 통합 물류 SaaS 프로젝트의 진행 현황과 정리 자료를 모아 두는 웹사이트입니다.
배포 주소: https://karn.needslab.co.kr/dashboard/
[Astro](https://astro.build) + [Starlight](https://starlight.astro.build)로 만든 정적 사이트입니다.

## 실행

```bash
npm install        # 처음 한 번
npm run dev        # 개발 서버: http://localhost:4321 (수정하면 바로 반영)
npm run build      # 배포용 정적 파일을 dist/에 생성
npm run preview    # dist/ 결과물을 로컬에서 확인
```

## 구조

```
src/
├── content/docs/          ← 페이지 본문 (.mdx). 폴더 구조가 곧 URL
│   ├── index.mdx          ← 한눈에 보기 (홈)
│   ├── basics/            ← 기초 개념
│   ├── project/           ← 배경, 요구사항
│   ├── domains/           ← 창고(wms), 수입·특송(express), 배송(tms)
│   ├── design/            ← 통합 구조, 웹 전용 기술, 규제, 로드맵
│   └── reference/         ← 용어집, 학습 로그
├── components/            ← 시각화 컴포넌트 (Flow, States, Phone, Chip 등)
├── data/                  ← 용어집·학습 로그·진행 단계 데이터
└── styles/custom.css      ← 색과 글꼴 토큰 (라이트/다크)
astro.config.mjs           ← 사이트 제목과 사이드바 메뉴
```

## 내용 추가하는 법

| 하고 싶은 일 | 수정할 곳 |
|---|---|
| 새 장(페이지) 추가 | `src/content/docs/<분류>/<이름>.mdx` 만들고 `astro.config.mjs`의 `sidebar`에 등록 |
| 용어 추가 | `src/data/glossary.ts` |
| 진행 기록 남기기 | `src/data/log.ts` 배열 맨 앞 |
| 진행 단계 갱신 | `src/data/progress.ts`의 `status` (`done` / `next` / `todo`) |

### 페이지에서 쓸 수 있는 컴포넌트

| 컴포넌트 | 용도 | 예시 |
|---|---|---|
| `Chip` | 상태·분류 칩 | `<Chip kind="mvp">MVP</Chip>` (kind: mvp, v2, v3, exp, wms, tms, good, warn, crit, code) |
| `Flow` | 업무 흐름 | `<Flow steps={[{ title: '입고', sub: '스캔', mod: 'wms' }]} />` |
| `States` | 상태 전이 | `<States items={['NEW', { label: 'DONE', kind: 'end' }]} />` |
| `Phone` | 현장 모바일 화면 예시 | `domains/tms.mdx` 참고 |
| Starlight 기본 | 카드, 안내 상자, 탭 | `Card`, `CardGrid`, `Aside`, `Tabs` ([문서](https://starlight.astro.build/components/using-components/)) |

## 메모

- **공개 사이트입니다.** 내부 메모, 개인 정보, 검증되지 않은 사실은 올리지 않습니다.
- `main` 브랜치에 push하면 GitHub Actions가 빌드해 GitHub Pages에 배포합니다(`.github/workflows/deploy.yml`).

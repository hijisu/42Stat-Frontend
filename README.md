# 42Stat Frontend

> 이 저장소는 [42Statistics/42Stat-Frontend](https://github.com/42Statistics/42Stat-Frontend)의 포크입니다.
> 42경산(캠퍼스 69)에서 운영하기 위해 수정했으며, 원본 README는 아래에 그대로 두었습니다.
> 아래 소개와 서비스 링크는 **원본 42Stat(42서울)** 에 대한 설명입니다.

## 42경산 포크 변경점

- 서비스 소개 문구를 "42경산"으로 변경 (`index.html`, `Seo.tsx`)
- 홈 대시보드의 "평가 포인트 랭킹"을 숨김 (코드는 삭제하지 않고 주석 처리)
- "블랙홀 계산기" 메뉴를 내비게이션에서 제거
- 랜딩 페이지에서 인기 프로젝트 데이터가 없을 때도 동작하도록 수정
- 개발 서버에서 `/graphql` 요청을 백엔드로 프록시하도록 `vite.config.ts` 설정 추가
- `Dockerfile.prod`와 `nginx.conf`로 정적 빌드 결과를 nginx로 서빙

---

안녕하세요, 42Stat입니다.

42Stat은 42서울의 교육생들을 위한 통계 서비스입니다.  
Intra에 흩어져 있는 데이터를 모아 보여주는 일을 수행하고 있습니다.

<https://stat.42seoul.kr>

## Tech Stack

- **React** v18.2
- **TypeScript** v4.9
- **GraphQL** & **Apollo Client** & **Codegen**
- **@emotion/styled**
- **ApexCharts**
- **Jotai**
- **Vite**
- **Pnpm**
- **Prettier** & **Eslint**
- **Github Actions**
- 자세한 내용은 `package.json`을 참고해주세요.

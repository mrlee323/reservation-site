# 예약사이트

React, Next.js, TypeScript를 사용한 현대적인 예약 시스템입니다.

## 기술 스택

- **Frontend**: React 19, Next.js 15, TypeScript
- **Styling**: Tailwind CSS, Emotion
- **State Management**: Recoil
- **Data Fetching**: React Query (TanStack Query)
- **Testing**: Vitest, Testing Library
- **Component Documentation**: Storybook
- **Package Manager**: Yarn Berry

## 주요 기능

- 서비스 목록 조회
- 실시간 예약 시스템
- 예약 내역 관리
- 반응형 디자인

## 시작하기

### 설치

```bash
yarn install
```

### 개발 서버 실행

```bash
yarn dev
```

### 빌드

```bash
yarn build
```

### 테스트 실행

```bash
yarn test
```

### Storybook 실행

```bash
yarn storybook
```

## 프로젝트 구조

```
src/
├── app/                 # Next.js App Router
├── components/          # 재사용 가능한 컴포넌트
├── hooks/              # 커스텀 훅
├── lib/                # 유틸리티 함수
├── providers/          # React Query, Recoil Providers
├── stores/             # Recoil atoms
├── types/              # TypeScript 타입 정의
└── test/               # 테스트 설정
```

## 추천 Open API

예약사이트 개발에 활용할 수 있는 유용한 Open API들:

1. **Google Calendar API** - 일정 관리 및 동기화
2. **Stripe API** - 결제 시스템
3. **SendGrid API** - 이메일 알림
4. **Twilio API** - SMS 알림
5. **Google Maps API** - 위치 기반 서비스
6. **Weather API** - 날씨 정보 (외부 활동 예약시)

## 라이센스

MIT

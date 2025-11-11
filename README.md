# 설문조사 프론트엔드 데모 프로젝트

이 프로젝트는 Vue.js를 사용하여 구현한 간단한 설문조사(Survey) 애플리케이션의 프론트엔드입니다.

## 주요 기능

- **사용자 인증**
  - 일반 사용자 및 관리자 로그인
  - 회원가입
- **설문 참여 (일반 사용자)**
  - 참여 가능한 설문 목록 조회
  - 설문 상세 보기 및 투표 기능
- **설문 관리 (관리자)**
  - 전체 설문 목록 조회
  - 신규 설문 및 선택지 생성
  - 설문 결과 확인 (총 투표 수, 선택지별 득표율 등)

## 기술 스택

- **Framework**: Vue.js 3
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Library**: Element Plus
- **State Management**: Pinia
- **Routing**: Vue Router
- **API Client**: Axios
- **Build Tool**: Vite

## 실행 방법

1.  **의존성 설치**
    ```shell
    npm install
    ```

2.  **개발 서버 실행**
    ```shell
    npm run dev
    ```

3.  **프로덕션 빌드**
    ```shell
    npm run build
    ```

## 프로젝트 구조

주요 디렉토리 구조는 다음과 같습니다.

```
.
├── src
│   ├── api/             # 백엔드 API 연동을 위한 Axios 인스턴스 및 API 함수 정의
│   ├── router/          # Vue Router를 사용한 페이지 라우팅 설정
│   ├── layouts/         # 페이지의 전체적인 레이아웃을 정의하는 컴포넌트
│   ├── views/           # 라우터에 연결되는 페이지 레벨의 컴포넌트
│   ├── components/      # 여러 페이지에서 재사용되는 공통 컴포넌트
│   ├── composables/     # 재사용 가능한 로직을 캡슐화한 함수
│   ├── stores/          # Pinia를 사용한 전역 상태 관리
│   ├── types/           # 프로젝트에서 사용되는 TypeScript 타입 정의
│   └── utils/           # 유틸리티 함수
```

## 문서 (VitePress)

Vue에 관한 개념 설명은 VitePress를 사용하여 문서를 관리하였습니다.
`docs` 디렉토리에서 관련 파일들을 확인할 수 있습니다.

1.  **문서 개발 서버 실행**
    ```shell
    npm run docs:dev
    ```

2.  **문서 빌드**
    ```shell
    npm run docs:build
    ```

# 데모 프로젝트
## 프로젝트 개요
설문 등록 및 투표할 수 있는 설문/투표 시스템 프로젝트 입니다.<br>
관리자는 설문을 등록 및 관리 할 수 있으며, 사용자는 초대받은 설문에 투표할 수 있습니다.

## 주요 기능
- **관리자(ADMIN)**
  - 설문 작성 및 등록
  - 전체 설문 목록 조회
  - 설문 결과 조회
- **일반 사용자(USER)**
  - 초대받은 설문 조회
  - 투표 참여

## 기술 스택

#### Frontend
- **Framework & Language**: Vue.js 3, TypeScript
- **Styling**: Tailwind CSS
- **UI Library**: Element Plus
- **State Management**: Pinia
- **Routing**: Vue Router
- **API Client**: Axios
- **Build Tool**: Vite


#### Backend
- **Framework & Language**: Java, Spring Boot 3.3
- **Database**: H2 In-memory DB, JPA
- **API Documentation**: SpringDoc (Swagger UI)
- **Build Tool**: Gradle

## 프로젝트 구조
**frontend**
```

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
└── package.json
```

**backend**
```

├── src/main/java/com/example/backdemoproject/
│   ├── config/          # 애플리케이션 설정 (Swagger, Web 등)
│   ├── controller/      # API 엔드포인트 정의
│   ├── dto/             # 데이터 전송 객체 (Request/Response)
│   ├── entity/          # 데이터베이스 엔티티
│   ├── enums/           # 공통 열거형
│   ├── exception/       # 전역 예외 처리
│   ├── repository/      # 데이터베이스 접근 계층 (JPA)
│   └── service/         # 비즈니스 로직 처리
├── src/main/resources/  # 설정 파일 (application.properties), SQL 스크립트 등
└── build.gradle         # Gradle 빌드 설정
```

## API 엔드포인트

### Survey API (`/api/surveys`)

- `[GET] /api/surveys`: 설문 목록 조회
- `[GET] /api/surveys/{id}`: 설문 상세 조회
- `[POST] /api/surveys`: 설문 생성
- `[POST] /api/surveys/{id}/vote`: 설문 투표
- `[GET] /api/surveys/{id}/result`: 설문 결과 조회

### User API (`/api/users`)

- `[GET] /api/users`: 모든 사용자 조회
- `[GET] /api/users/login/{username}`: 사용자 로그인
- `[POST] /api/users/login`: 관리자 로그인
- `[POST] /api/users/register`: 사용자 등록

::: details DB 테이블
### DB 테이블

#### 1. User (사용자)
| Column   | Type | Description      |
|----------| --- |------------------|
| id       | Long (PK) | 사용자 고유 ID        |
| name | String | 사용자 이름           |
| email    | String | 이메일              |
| password | String | 사용자 비밀번호         |
| role     | Enum | 권한 (ADMIN, USER) |

#### 2. Survey (설문)
| Column      | Type | Description            |
|-------------| --- |------------------------|
| id          | Long (PK) | 설문 고유 ID               |
| title       | String | 설문 제목                  |
| description | String | 설문 설명                  |
| creator     | Long (FK) | 작성한 관리자 ID     |
| status      | Enum | 설문 상태 (ACTIVE, CLOSED) |
| created_at  | LocalDateTime | 생성 일시                  |
| due_date    | LocalDateTime | 마감일                    |

#### 3. SurveyOption (설문 선택지)
| Column | Type | Description |
| --- | --- | --- |
| id | Long (PK) | 선택지 고유 ID |
| survey_id | Long (FK) | 설문 ID (Survey) |
| option_text | String | 선택지 내용 |
| order_num | Integer | 선택지 순서 |

#### 4. SurveyInvitation (설문 초대)
| Column | Type | Description |
| --- | --- | --- |
| id | Long (PK) | 초대 고유 ID |
| survey_id | Long (FK) | 설문 ID (Survey) |
| user_id | Long (FK) | 초대받은 사용자 ID (User) |

#### 5. Vote (투표/답변)
| Column | Type | Description |
| --- | --- | --- |
| id | Long (PK) | 투표 고유 ID |
| survey_id | Long (FK) | 설문 ID (Survey) |
| user_id | Long (FK) | 투표한 사용자 ID (User) |
| option_id | Long (FK) | 선택한 옵션 ID (SurveyOption) |
| created_at | LocalDateTime | 투표 일시 |
:::

## 프로젝트 들어가기

### 프로젝트 URL

- [API](http://15.165.180.203:8028/swagger-ui/index.html)

- [화면](http://sohyun-front-demo-project-dev-bucket.s3-website.ap-northeast-2.amazonaws.com)

::: details 계정
   - 관리자: admin/manager
   - 사용자: (임시) user1, user2, user3로 로그인 가능
:::


### 프로젝트 Repository

- [backend](https://code.etribe.co.kr/sohyun/back-demo-project)

- [frontend](https://code.etribe.co.kr/sohyun/front-demo-project)
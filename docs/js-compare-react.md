# Vue vs React

## 1. 양방향 바인딩 vs 단방향 데이터 흐름

### Vue
```vue
<script setup>
const searchWord = ref('');
</script>

<template>
  <input v-model="searchWord" />
  <p>검색어: {{ searchWord }}</p>
</template>
```
**양방향 바인딩으로 간결하게 표현**

### React
```tsx
const [searchWord, setSearchWord] = useState('');

return (
  <>
    <input 
      value={searchWord} 
      onChange={(e) => setSearchWord(e.target.value)} 
    />
    <p>검색어: {searchWord}</p>
  </>
);
```
**단방향 데이터 흐름으로 데이터 흐름이 명확함**

---

## 2. 템플릿 vs JSX

### Vue
```vue
<template>
  <div v-if="isVoted">투표가 완료된 설문입니다.</div>
  <div v-else>🙋‍♀️ 투표 항목을 선택해주세요!</div>
  
  <ul>
    <li v-for="item in items" :key="item.id">
      {{ item.title }}
    </li>
  </ul>
</template>
```
**템플릿 문법: HTML에 익숙한 디렉티브 제공**

### React
```tsx
return (
  <>
    {isVoted ? <div>투표가 완료된 설문입니다.</div> : <div>🙋‍♀️ 투표 항목을 선택해주세요!</div>}
    
    <ul>
      {items.map(item => (
        <li key={item.id}>
          {item.title}
        </li>
      ))}
    </ul>
  </>
);
```
**JSX 문법: JavaScript의 모든 기능을 활용 가능**

---

## 3. 계산된 값 (Computed vs useMemo)

### Vue
```vue
<script setup>
const surveyInfo = ref<SurveyInfo | null>(null);

// 의존성 자동 추적
const isVoted = computed(() => 
  !!surveyInfo.value?.userVoteOptionId || 
  surveyInfo.value?.status === 'CLOSED'
);
</script>

<template>
  <el-text :type="isVoted ? 'primary' : ''">
    {{ isVoted ? '투표가 완료된 설문입니다.' : '🙋‍♀️ 투표 항목을 선택해주세요!' }}
  </el-text>
  <el-radio-group :disabled="isVoted">
    <!-- ... -->
  </el-radio-group>
  <el-button :disabled="isVoted">투표하기</el-button>
</template>
```
**의존성 자동 추적**

### React
```tsx
const [surveyInfo, setSurveyInfo] = useState<SurveyInfo | null>(null);

// 의존성 명시 필요
const isVoted = useMemo(() => 
  !!surveyInfo?.userVoteOptionId || 
  surveyInfo?.status === 'CLOSED',
  [surveyInfo]
);

return (
  <>
    <Text type={isVoted ? 'primary' : ''}>
      {isVoted ? '투표가 완료된 설문입니다.' : '🙋‍♀️ 투표 항목을 선택해주세요!'}
    </Text>
    <RadioGroup disabled={isVoted}>
      {/* ... */}
    </RadioGroup>
    <Button disabled={isVoted}>투표하기</Button>
  </>
);
```
**의존성 배열 명시 필요**

---

## 4. 조건부 & 리스트 렌더링

### Vue
```vue
<template>
  <template v-if="filteredList.length">
    <survey-card
      v-for="survey in filteredList"
      :key="survey.id"
      :survey="survey"
    />
  </template>
  
  <template v-else>
    <el-empty description="검색 결과가 없습니다." />
  </template>
</template>
```
**선언적 디렉티브로 의도가 명확함**

### React
```tsx
return (
  <>
    {filteredList.length ? (
      filteredList.map(survey => (
        <SurveyCard
          key={survey.id}
          survey={survey}
        />
      ))
    ) : (
      <Empty description="검색 결과가 없습니다." />
    )}
  </>
);
```
**JavaScript 표현식 사용 (map/filter 함수 활용)**

---

## 5. 부모-자식 통신

### Vue
```vue
<!-- 자식: SurveyCard.vue -->
<script setup>
const props = defineProps<{
  survey: Survey;
  role: UserRole;
}>();

const emit = defineEmits<{
  clickDetail: [surveyId: number];
  clickResult: [surveyId: number];
}>();
</script>

<template>
  <div>
    <h3>{{ survey.title }}</h3>
    <el-button @click="emit('clickDetail', survey.id)">
      상세보기
    </el-button>
  </div>
</template>

<!-- 부모 -->
<template>
  <survey-card
    :survey="survey"
    :role="USER_ROLE.USER"
    @click-detail="handleDetailClick"
  />
</template>
```
**Props와 Emit으로 명확한 인터페이스 정의**

### React
```tsx
// 자식: SurveyCard.tsx
interface SurveyCardProps {
  survey: Survey;
  role: UserRole;
  onClickDetail: (surveyId: number) => void;
  onClickResult: (surveyId: number) => void;
}

function SurveyCard({ 
  survey, 
  role, 
  onClickDetail, 
  onClickResult 
}: SurveyCardProps) {
  return (
    <div>
      <h3>{survey.title}</h3>
      <Button onClick={() => onClickDetail(survey.id)}>
        상세보기
      </Button>
    </div>
  );
}

// 부모
<SurveyCard
  survey={survey}
  role={UserRole.USER}
  onClickDetail={handleDetailClick}
/>
```
**모든 것을 Props로 전달**

---

## 6. 생명주기 & 사이드 이펙트

### Vue
```vue
<script setup>
// 마운트 시 한 번 실행
onMounted(() => {
  fetchSurveyList();
});

// route.params.id가 변경될 때마다 실행
watch(() => route.params.id, (newId) => {
  fetchData(newId);
}, { immediate: true });
</script>
```
**생명주기 훅과 watch로 명확하게 구분**

### React
```tsx
// 마운트 시 한 번 실행
useEffect(() => {
  fetchSurveyList();
}, []);

// params.id가 변경될 때마다 실행
useEffect(() => {
  fetchData(params.id);
}, [params.id]);
```
**useEffect로 모든 사이드 이펙트 처리, 의존성 배열 관리 필요**

---

## 7. 컴포넌트 구조

### Vue
```vue
<script setup>
import { ref, computed, onMounted } from 'vue';

// 로직
const count = ref(0);
const doubleCount = computed(() => count.value * 2);

onMounted(() => {
  console.log('mounted');
});
</script>

<template>
  <!-- 구조 -->
  <button @click="count++">{{ count }}</button>
  <p>{{ doubleCount }}</p>
</template>

<style scoped>
/* 스타일 */
button {
  color: blue;
}
</style>
```
**관심사 분리 (SFC): 로직, 구조, 스타일이 명확히 구분됨**

### React
```tsx
import { useState, useMemo, useEffect } from 'react';
import styled from 'styled-components';

const StyledButton = styled.button`
  color: blue;
`;

function Counter() {
  // 로직
  const [count, setCount] = useState(0);
  const doubleCount = useMemo(() => count * 2, [count]);
  
  useEffect(() => {
    console.log('mounted');
  }, []);
  
  // 구조
  return (
    <>
      <StyledButton onClick={() => setCount(count + 1)}>
        {count}
      </StyledButton>
      <p>{doubleCount}</p>
    </>
  );
}
```
**JavaScript 중심: 모든 것을 JavaScript로 표현**

---

::: details 더 알아보기

### Vue와 React 심층 비교

#### 1. 프레임워크 vs 라이브러리

**Vue: 통합된 개발 경험**
- 공식 라우터(Vue Router), 상태관리(Pinia), 빌드 도구(Vite) 제공
- 명확한 가이드라인과 컨벤션
- 빠른 개발과 낮은 진입 장벽

**React: 자유로운 조합**
- 뷰 레이어만 제공, 라우터와 상태관리는 선택
- 프로젝트마다 다른 아키텍처 가능
- 높은 유연성이지만 "선택의 피로" 존재
- 생태계가 더 크고 다양함

#### 2. 반응성 시스템

**Vue: Proxy 기반 자동 추적**
```js
const state = reactive({ count: 0 });
state.count++; // 자동으로 UI 업데이트
```
- 상태를 변경하면 자동으로 화면이 업데이트됨
- 의존성 자동 추적으로 보일러플레이트 감소
- 직관적이지만 내부 동작은 복잡

**React: 불변성 기반 명시적 제어**
```js
const [count, setCount] = useState(0);
setCount(count + 1); // 명시적 업데이트
```
- `setState`를 호출해야만 리렌더링 발생
- 상태 변경 시점이 명확하여 디버깅 용이
- 불변성 유지가 필수
- 예측 가능하지만 코드가 장황할 수 있음

#### 3. 성능 최적화

**Vue: 컴파일러가 자동 처리**
```vue
<div class="static">
  <h1>{{ dynamic }}</h1>  <!-- 이 부분만 업데이트 -->
  <p>Static content</p>    <!-- 정적 콘텐츠는 최적화 -->
</div>
```
- 빌드 시점에 정적/동적 구분하여 최적화
- 템플릿 컴파일러가 최적화 힌트 자동 생성
- 개발자가 신경 쓸 필요 없음
- Virtual DOM의 diff 비용 최소화

**React: 개발자가 수동 최적화**
```jsx
const Component = React.memo(({ data }) => {
  const value = useMemo(() => compute(data), [data]);
  const handleClick = useCallback(() => {
    // ...
  }, []);
  
  return <div>{value}</div>;
});
```
- `memo`, `useMemo`, `useCallback`으로 직접 최적화
- 최적화 지점이 명확하지만 코드 복잡도 증가
- 의존성 배열 관리 필요
- 불필요한 리렌더링 방지를 위한 추가 작업

#### 4. TypeScript 지원

**Vue**
- `<script setup lang="ts">`로 전환 간단
- `defineProps`, `defineEmits`의 타입 추론이 강력
- 템플릿 내부에서 타입 체크 제한적
- Volar 플러그인으로 개선됨

**React**
- JSX 자체가 TypeScript와 자연스럽게 통합
- 모든 것이 TypeScript 코드이므로 완벽한 타입 체크
- Props 타입 정의가 직관적
- 제네릭 컴포넌트 작성이 용이

#### 5. 학습 곡선

**Vue**
- HTML, CSS에 익숙하면 빠르게 시작 가능
- 템플릿 문법이 직관적
- Options API → Composition API 전환 필요
- 개념이 점진적으로 도입됨

**React**
- JavaScript에 익숙해야 함
- JSX 문법 학습 필요
- Hooks의 규칙과 클로저 이해 필요
- 상태 관리, 라우팅 등 추가 학습 필요

:::

### 정리

**Vue의 강점**
- 직관적인 템플릿 문법과 양방향 바인딩
- 자동화된 최적화와 낮은 러닝 커브
- 통합된 도구와 명확한 가이드라인

**React의 강점**
- JavaScript의 완전한 표현력 활용
- 명시적인 데이터 흐름과 상태 관리
- 거대한 생태계와 커뮤니티
- 대규모 프로젝트와 복잡한 상태 관리에 유리

어느 쪽이 더 낫다고 단정하기 어렵지만, 프로젝트의 성격에 따라 더 적합한 프레임워크를 선택하는 것이 중요하다고 생각합니다.
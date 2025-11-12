## 1. 양방향 바인딩 vs 단방향 데이터 흐름

### Vue
```vue
<input v-model="searchWord" />
```
**양방향 바인딩으로 간결하게 표현 가능함**

### React
```jsx
<input 
  value={searchWord} 
  onChange={(e) => setSearchWord(e.target.value)} 
/>
```
**데이터 흐름이 명확함**

---

## 2. 템플릿 vs JSX

### Vue
```vue
<div v-if="isVoted">투표 완료</div>
<li v-for="item in items" :key="item.id">
```
**템플릿 문법: HTML에 익숙하도록 제공**

### React
```jsx
{isVoted && <div>투표 완료</div>}
{items.map(item => <li key={item.id}>)}
```
**JSX 문법: JavaScript의 모든 기능을 활용 가능**

---

## 3. 의존성 추적

### Vue
```vue
const filteredList = computed(() => {
  return surveyList.value.filter(s => 
    s.title.includes(searchWord.value)
  );
});
```
**의존성 자동 추적**

### React
```jsx
const filteredList = useMemo(() => {
  return surveyList.filter(s => 
    s.title.includes(searchWord)
  );
}, [surveyList, searchWord]);
```
**의존성 명시**

---

## 4. 컴포넌트 구조

### Vue
```vue
<script setup>
// 로직
</script>

<template>
  <!-- 구조 -->
</template>

<style scoped>
/* 스타일 */
</style>
```
**관심사 분리 (SFC): 로직, 구조, 스타일이 명확히 구분됨**

### React
```jsx
const StyledButton = styled.button`...`;

function Counter() {
  const [count, setCount] = useState(0);
  return <StyledButton>{count}</StyledButton>;
}
```
**JavaScript 중심: 모든 것을 JavaScript로 표현 가능**

---
::: details 더보기
### Vue와 React 비교

#### 1. 프레임워크 vs 라이브러리

**Vue: 통합된 개발 경험**
- 공식 라우터, 상태관리, 빌드 도구를 제공
- 명확한 구조를 가짐
- 빠른 개발과 낮은 진입 장벽

**React: 자유로운 조합**
- 뷰 레이어만 제공하고 나머지는 직접 채택해야함
- 프로젝트마다 다른 아키텍처 구성 가능
- 높은 유연성이지만 선택의 피로감 존재

#### 2. 반응성

**Vue: Proxy 기반 자동 추적**
```js
const state = reactive({ count: 0 });
state.count++; // 자동으로 UI 업데이트
```
- 상태를 변경하면 자동으로 화면이 업데이트됨
- 의존성 자동 추적
- 직관적이지만 내부 동작은 복잡

**React: 불변성 기반 명시적 제어**
```js
const [count, setCount] = useState(0);
setCount(count + 1); // 명시적 업데이트
```
- `setState`를 호출해야만 리렌더링 발생
- 상태 변경 시점이 명확하여 디버깅 용이
- 보일러플레이트가 많지만 예측 가능

#### 3. 성능 최적화

**Vue: 컴파일러가 자동 처리**
```vue
<div class="static">
  <h1>{{ dynamic }}</h1>  <!-- 이 부분만 업데이트 -->
  <p>Static content</p>    <!-- 정적 콘텐츠는 최적화 -->
</div>
```
- 빌드 시점에 정적/동적 구분하여 최적화
- 개발자가 신경 쓸 필요 없음

**React: 개발자가 수동 최적화**
```jsx
const Component = React.memo(({ data }) => {
  const value = useMemo(() => compute(data), [data]);
  return <div>{value}</div>;
});
```
- `memo`, `useMemo`, `useCallback`으로 직접 최적화
- 최적화 지점이 명확하지만 코드 복잡도 증가
:::
### 정리
- Vue는 직관적인 문법과 자동화된 최적화로 빠른 개발이 가능하며, 명확한 구조로 학습하기 수월합니다.
- React는 명시적인 제어와 JavaScript의 완전한 표현력으로 복잡한 상태 관리와 세밀한 최적화가 가능합니다.

어느 쪽이 더 낫다고 단정하기 어렵지만, 프로젝트의 성격에 따라 더 적합한 프레임워크를 선택하는 것이 중요하다고 생각합니다.
# Vue vs React

## 1. 양방향 바인딩 (v-model)

### 기본 사용

#### Vue
```vue
<script setup>
const searchWord = ref('');
</script>

<template>
  <input v-model="searchWord" />
</template>
```
**v-model 한 줄로 끝**

#### React
```jsx
function SearchInput() {
  const [searchWord, setSearchWord] = useState('');
  
  return (
    <input 
      value={searchWord} 
      onChange={(e) => setSearchWord(e.target.value)} 
    />
  );
}
```
**value와 onChange를 각각 작성**

### 부모-자식 컴포넌트 간 양방향 바인딩

#### Vue
```vue
<!-- 자식 컴포넌트 -->
<script setup>
const searchWord = defineModel();
</script>

<template>
  <input v-model="searchWord" />
</template>

<!-- 부모 컴포넌트 -->
<ChildComponent v-model="searchWord" />
```
**defineModel 한 줄로 부모-자식 양방향 바인딩**

#### React
```jsx
// 자식 컴포넌트
function ChildComponent({ search, onSearchChange }) {
  return (
    <input 
      value={search} 
      onChange={(e) => onSearchChange(e.target.value)} 
    />
  );
}

// 부모 컴포넌트
function Parent() {
  const [searchWord, setSearchWord] = useState('');
  
  return (
    <ChildComponent 
      search={searchWord} 
      onSearchChange={setSearchWord} 
    />
  );
}
```
**props와 콜백 함수를 각각 전달**

---

## 2. 템플릿 문법 vs JSX

### Vue
```vue
<template>
  <div v-if="isVoted" class="voted">투표 완료</div>
  <div v-else>
    <button @click="handleSubmit">투표하기</button>
  </div>
  
  <ul>
    <li v-for="survey in surveyList" :key="survey.id">
      {{ survey.title }}
    </li>
  </ul>
</template>
```
**HTML과 유사한 문법, v-if와 v-for 디렉티브**

### React
```jsx
return (
  <>
    {isVoted ? (
      <div className="voted">투표 완료</div>
    ) : (
      <div>
        <button onClick={handleSubmit}>투표하기</button>
      </div>
    )}
    
    <ul>
      {surveyList.map(survey => (
        <li key={survey.id}>{survey.title}</li>
      ))}
    </ul>
  </>
);
```
**JavaScript 표현식 사용, 삼항연산자와 map 함수**

---

## 3. 자동 의존성 추적 (computed)

### Vue
```vue
<script setup>
const searchWord = ref('');
const surveyList = ref([]);

// 의존성 자동 추적!
const filteredList = computed(() => {
  return surveyList.value.filter(s => 
    s.title.includes(searchWord.value)
  );
});
</script>
```
**의존성 배열 불필요, 자동으로 추적**

### React
```jsx
function SurveyList() {
  const [searchWord, setSearchWord] = useState('');
  const [surveyList, setSurveyList] = useState([]);
  
  // 의존성 배열을 직접 명시해야 함
  const filteredList = useMemo(() => {
    return surveyList.filter(s => 
      s.title.includes(searchWord)
    );
  }, [surveyList, searchWord]);
}
```
**의존성 배열을 수동으로 작성, 누락 시 버그 발생**

---

## 4. 명확한 관심사 분리

### Vue
```vue
<script setup>
// 로직
const count = ref(0);
const increment = () => count.value++;
</script>

<template>
  <!-- 구조 -->
  <button @click="increment">{{ count }}</button>
</template>

<style scoped>
/* 스타일 */
button {
  padding: 10px;
  background: blue;
}
</style>
```
**script, template, style이 명확하게 구분**

### React
```jsx
import styled from 'styled-components';

// 스타일
const StyledButton = styled.button`
  padding: 10px;
  background: blue;
`;

function Counter() {
  // 로직
  const [count, setCount] = useState(0);
  const increment = () => setCount(count + 1);
  
  // 구조
  return (
    <StyledButton onClick={increment}>
      {count}
    </StyledButton>
  );
}
```
**로직, 구조, 스타일이 하나의 함수에 혼재**
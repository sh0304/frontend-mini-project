# Vue vs Vanilla JS

## 1. 자동 반응성 (Reactivity)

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
**데이터만 바꾸면 화면이 자동으로 업데이트**

### Vanilla JS
```javascript
let searchWord = '';

input.addEventListener('input', (e) => {
  searchWord = e.target.value;
  // 화면 업데이트를 직접 해야 함
  document.querySelector('p').textContent = `검색어: ${searchWord}`;
});
```
**데이터 변경 + 화면 업데이트를 매번 직접 처리**

---

## 2. 계산된 값 (computed)

### Vue
```vue
<script setup>
const surveyInfo = ref<SurveyInfo | null>(null);

// 여러 조건을 조합한 계산된 값
const isVoted = computed(() => 
  !!surveyInfo.value?.userVoteOptionId || 
  surveyInfo.value?.status === 'CLOSED'
);
</script>

<template>
  <el-text :type="isVoted ? 'primary' : ''">
    {{ isVoted ? '투표 완료' : '투표 가능' }}
  </el-text>
  <el-radio-group :disabled="isVoted">
    <!-- ... -->
  </el-radio-group>
  <el-button :disabled="isVoted">투표하기</el-button>
</template>
```
**한 번 계산 후 캐싱, 의존 값이 바뀌면 자동 재계산**

### Vanilla JS
```javascript
class SurveyDetail {
  // 매번 함수 호출 (캐싱 없음)
  isVoted() {
    return !!this.surveyInfo?.userVoteOptionId || 
           this.surveyInfo?.status === 'CLOSED';
  }

  render() {
    const text = document.createElement('span');
    text.className = this.isVoted() ? 'primary' : '';  // 1번 호출
    text.textContent = this.isVoted() ? '투표 완료' : '투표 가능';  // 2번 호출

    const radioGroup = this.createRadioGroup();
    radioGroup.disabled = this.isVoted();  // 3번 호출

    const button = document.createElement('button');
    button.disabled = this.isVoted();  // 4번 호출
    button.textContent = '투표하기';
    
    // 같은 계산을 4번 반복!
  }
  
  // surveyInfo가 바뀌면 수동 렌더링
  updateSurveyInfo(newInfo) {
    this.surveyInfo = newInfo;
    this.render();
  }
}
```
**매번 함수 호출, 캐싱 없음, 같은 계산 반복**

---

## 3. 조건부 렌더링 (v-if / v-else)

### Vue
```vue
<template>
  <template v-if="surveyList?.length">
    <survey-card
      v-for="survey in surveyList"
      :key="survey.id"
      :survey="survey"
    />
  </template>
  
  <template v-else>
    <el-empty description="설문 목록이 없습니다." />
  </template>
</template>
```
**조건에 따라 자동으로 DOM 추가/제거**

### Vanilla JS
```javascript
render() {
  const container = document.querySelector('.survey-list');
  container.innerHTML = '';
  
  // 조건문으로 분기
  if (this.surveyList?.length) {
    this.surveyList.forEach(survey => {
      const card = new SurveyCard({ survey });
      container.appendChild(card.render());
    });
  } else {
    const empty = document.createElement('div');
    empty.textContent = '설문 목록이 없습니다.';
    container.appendChild(empty);
  }
}

// 목록이 바뀌면 수동으로 render() 호출
updateList(newList) {
  this.surveyList = newList;
  this.render();
}
```
**조건문 + DOM 조작 직접 작성, 상태 변경 시 수동 렌더링**

---

## 4. 리스트 렌더링 (v-for)

### Vue
```vue
<template>
  <survey-card
    v-for="survey in filteredList"
    :key="survey.id"
    :survey="survey"
  />
</template>
```
**v-for 한 줄, 변경 시 최소한의 DOM만 업데이트**

### Vanilla JS
```javascript
render() {
  const container = document.querySelector('.list');
  container.innerHTML = ''; // 전체 삭제
  
  this.filteredList.forEach(survey => {
    const card = new SurveyCard({ survey });
    container.appendChild(card.render());
  });
}

// 검색어 한 글자만 바뀌어도 전체 재생성!
updateSearch(value) {
  this.searchWord = value;
  this.render();
}
```
**전체 DOM 삭제 후 재생성**

---

## 5. 부모-자식 통신 (Props & Emit)

### Vue
```vue
<!-- 자식: SurveyCard.vue -->
<script setup>
const props = defineProps<{
  survey: Survey;
  role: UserRole;
}>();

const emit = defineEmits<{
  (e: 'clickDetail', surveyId: number): void;
  (e: 'clickResult', surveyId: number): void;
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
**Props로 데이터 전달, Emit으로 이벤트 전송, 명확한 타입 체크**

### Vanilla JS
```javascript
// 자식
class SurveyCard {
  constructor(config) {
    // props 역할
    this.survey = config.survey;
    this.role = config.role;
    
    // emit 역할 (콜백 함수)
    this.onClickDetail = config.onClickDetail;
    this.onClickResult = config.onClickResult;
    
    // 타입 체크 직접 구현
    if (!this.survey) {
      throw new Error('survey is required');
    }
    if (typeof this.onClickDetail !== 'function') {
      throw new Error('onClickDetail must be a function');
    }
  }

  render() {
    const card = document.createElement('div');
    
    const title = document.createElement('h3');
    title.textContent = this.survey.title;
    
    const button = document.createElement('button');
    button.textContent = '상세보기';
    button.addEventListener('click', () => {
      this.onClickDetail(this.survey.id);  // 콜백 함수 호출
    });
    
    card.appendChild(title);
    card.appendChild(button);
    return card;
  }
}

// 부모
class SurveyList {
  render() {
    const card = new SurveyCard({
      survey: this.survey,
      role: 'USER',
      onClickDetail: (id) => this.handleDetailClick(id),
      onClickResult: (id) => this.handleResultClick(id)
    });
    
    return card.render();
  }
}
```
**config 객체로 전달, 타입 체크 수동 구현, 콜백 함수명 불일치 가능**

---

## 6. 생명주기 관리 (Lifecycle Hooks)

### Vue
```vue
<script setup>
onMounted(() => {
  fetchSurveyList();
});

watch(() => route.params.id, fetchData, { immediate: true });
</script>
```
**명확한 생명주기 훅, 자동 실행**

### Vanilla JS
```javascript
class SurveyList {
  constructor() {
    this.isFirstRender = true;
  }
  
  // 수동으로 호출해야 함
  async mounted() {
    await this.fetchList();
    this.render();
  }
}

// 라우터에서 수동 호출
class Router {
  navigate(path) {
    const component = this.components[path];
    if (component.isFirstRender) {
      component.mounted(); // 수동
      component.isFirstRender = false;
    }
  }
}
```
**생명주기 함수를 수동으로 호출, 플래그 관리**
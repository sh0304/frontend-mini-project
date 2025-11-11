<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { Plus, Delete } from '@element-plus/icons-vue';
import { userApi } from '@/api/userApi';
import type { SurveyForm, UserListInfo } from '@/types/types';
import { surveyApi } from '@/api/surveyApi';
import { useUserStore } from '@/stores/userStore';
import { storeToRefs } from 'pinia';

const router = useRouter();
const { user } = storeToRefs(useUserStore());

// 사용자 목록
const userList = ref<UserListInfo[]>([]);
const selectedUserIds = ref<number[]>([]);

// 폼 데이터
const formData = reactive<SurveyForm>({
  title: '',
  description: '',
  dueDate: '',
  options: [
    { optionText: '', orderNum: 1 },
    { optionText: '', orderNum: 2 },
  ],
});

const initFormData = () => {
  formData.title = '';
  formData.description = '';
  formData.dueDate = '';
  formData.options = [
    { optionText: '', orderNum: 1 },
    { optionText: '', orderNum: 2 },
  ];
  selectedUserIds.value = [];
};

// date-picker - 오늘 이후 날짜만 선택 가능
const disabledDate = (time: Date) => {
  return time.getTime() < Date.now() - 24 * 60 * 60 * 1000;
};

// 옵션 추가
const addOption = () => {
  const newOrderNum = formData.options.length + 1;
  formData.options.push({
    optionText: '',
    orderNum: newOrderNum,
  });
};

// 옵션 삭제
const removeOption = (index: number) => {
  if (formData.options.length <= 2) {
    ElMessage.warning('최소 2개의 선택지가 필요합니다');
    return;
  }
  formData.options.splice(index, 1);
  // orderNum 재정렬
  formData.options.forEach((opt, idx) => {
    opt.orderNum = idx + 1;
  });
};

const handleCancel = () => {
  router.push('/backoffice/survey');
};

// 제출
const handleSubmit = async () => {
  if (!formData.title.trim()) {
    ElMessage.warning('설문 제목을 입력해주세요.');
    return;
  }

  const invalidOptions = formData.options.filter((option) => !option.optionText.trim());

  if (invalidOptions.length) {
    ElMessage.warning('선택지를 입력해주세요.');
    return;
  }

  const submitData = {
    ...formData,
    creatorId: user.value?.userId ?? -1,
    invitedUserIds: selectedUserIds.value,
  };
  const response = await surveyApi.createSurvey(submitData);

  if (response && response.status === 201) {
    initFormData();
    ElMessage.success('설문이 등록되었습니다');
    router.push({ path: '/backoffice/survey', query: { refresh: 'true' } });
  }
};

const fetchUserList = async () => {
  try {
    const data = await userApi.getAllUser();
    userList.value = data;
  } catch {
    userList.value = [];
  }
};

onMounted(() => {
  fetchUserList();
});
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <el-card shadow="never">
        <template #header>
          <div class="flex items-center justify-between">
            <h1 class="text-2xl font-bold text-gray-900">설문 등록</h1>
          </div>
        </template>

        <el-form :model="formData" label-position="top">
          <!-- 설문 정보 섹션 -->
          <div class="mb-8">
            <el-form-item label="설문 제목" prop="title">
              <el-input
                v-model="formData.title"
                placeholder="설문 제목을 입력하세요"
                maxlength="200"
                show-word-limit
                clearable
              />
            </el-form-item>

            <el-form-item label="설문 설명" prop="description">
              <el-input
                v-model="formData.description"
                type="textarea"
                :rows="3"
                placeholder="설문에 대한 설명을 입력하세요"
                maxlength="1000"
                show-word-limit
              />
            </el-form-item>

            <el-form-item label="마감일" prop="dueDate">
              <el-date-picker
                v-model="formData.dueDate"
                type="date"
                placeholder="마감일을 선택하세요"
                format="YYYY-MM-DD"
                :disabled-date="disabledDate"
                style="width: 100%"
              />
            </el-form-item>
          </div>

          <!-- 선택지 섹션 -->
          <div class="mb-8">
            <div class="flex items-center justify-between mb-4">
              <el-text>선택지</el-text>
              <el-button type="primary" :icon="Plus" size="small" @click="addOption">
                선택지 추가
              </el-button>
            </div>

            <div class="space-y-3">
              <div
                v-for="(option, index) in formData.options"
                :key="index"
                class="flex items-center gap-3"
              >
                <el-text size="small">{{ index + 1 }}</el-text>
                <el-input v-model="option.optionText" placeholder="선택지를 입력하세요" />
                <el-button
                  type="danger"
                  :icon="Delete"
                  circle
                  :disabled="formData.options.length <= 2"
                  @click="removeOption(index)"
                />
              </div>
            </div>

            <el-text size="small" type="info" class="mt-2">
              * 최소 2개 이상의 선택지가 필요합니다
            </el-text>
          </div>

          <!-- 사용자 초대 섹션 -->
          <div class="mb-8">
            <el-text class="flex mb-4">사용자 초대</el-text>
            <el-select
              v-model="selectedUserIds"
              multiple
              filterable
              placeholder="초대할 사용자를 선택하세요"
              style="width: 100%"
              collapse-tags
              collapse-tags-tooltip
              :max-collapse-tags="3"
            >
              <el-option
                v-for="user in userList"
                :key="user.userId"
                :label="user.userName"
                :value="user.userId"
              />
            </el-select>
          </div>
        </el-form>

        <!-- 버튼 -->
        <div class="flex justify-center gap-4 mt-8 pt-6 border-t">
          <el-button size="large" @click="handleCancel"> 취소 </el-button>
          <el-button type="primary" size="large" @click="handleSubmit"> 등록 </el-button>
        </div>
      </el-card>
    </div>
  </div>
</template>

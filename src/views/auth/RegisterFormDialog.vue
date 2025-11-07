<script setup lang="ts">
import { userApi } from '@/api/userApi';
import type { UserRegisterForm } from '@/types/types';
import { ElMessage } from 'element-plus';
import { computed, reactive } from 'vue';

interface Props {
  open: boolean;
}

interface Emits {
  (e: 'update:open', value: boolean): void;
}

const props = defineProps<Props>();
const emits = defineEmits<Emits>();

const formData = reactive<UserRegisterForm>({
  userName: '',
  userEmail: '',
});

const isOpen = computed<boolean>({
  get: () => props.open,
  set: (value) => emits('update:open', value),
});

const closeDialog = () => {
  emits('update:open', false);
};

const handleSubmit = async () => {
  if (!formData.userName) {
    ElMessage.warning('이름을 입력해주세요');
    return;
  }

  if (!formData.userEmail) {
    ElMessage.warning('이메일을 입력해주세요');
    return;
  }

  const response = await userApi.registerUser(formData);

  if (response && response.status === 200) {
    ElMessage.success('등록되었습니다.');
    closeDialog();
  }
};
</script>

<template>
  <el-dialog v-model="isOpen" title="사용자 등록" width="500" :close-on-click-modal="false">
    <el-form ref="formRef" :model="formData" label-width="100px" label-position="right">
      <el-form-item label="사용자명" prop="userName">
        <el-input
          v-model="formData.userName"
          placeholder="사용자명을 입력하세요"
          clearable
          maxlength="50"
          show-word-limit
        />
      </el-form-item>

      <el-form-item label="이메일" prop="userEmail">
        <el-input
          v-model="formData.userEmail"
          placeholder="이메일을 입력하세요"
          type="email"
          clearable
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="closeDialog">취소</el-button>
        <el-button type="primary" @click="handleSubmit"> 등록 </el-button>
      </div>
    </template>
  </el-dialog>
</template>

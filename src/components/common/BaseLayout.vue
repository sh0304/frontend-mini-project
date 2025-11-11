<script setup lang="ts">
import { useUserStore } from '@/stores/userStore';
import { USER_ROLE } from '@/utils/util';
import { SwitchButton } from '@element-plus/icons-vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';

const props = defineProps({
  title: { type: String, required: true },
  subTitle: { type: String, default: '' },
});

const router = useRouter();
const { logout } = useUserStore();
const { user } = storeToRefs(useUserStore());

const handleLogout = () => {
  logout();
  if (user.value?.userRole === USER_ROLE.ADMIN) {
    router.push('/backoffice/login');
  } else {
    router.push('/login');
  }
};

const onDirectHome = () => {
  if (user.value?.userRole === USER_ROLE.ADMIN) {
    router.push('/backoffice/survey');
  } else {
    router.push('/');
  }
};
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <div class="bg-white border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="flex justify-between items-start">
          <div>
            <h1 class="text-2xl font-bold cursor-pointer" @click="onDirectHome">
              {{ props.title }}
            </h1>
            <el-text v-if="subTitle" class="flex mt-2">{{ props.subTitle }}</el-text>
          </div>
          <el-button type="info" size="small" plain @click="handleLogout">
            <el-icon><SwitchButton /></el-icon>
            <span>로그아웃</span>
          </el-button>
        </div>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <slot />
    </div>
  </div>
</template>

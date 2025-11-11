import { userApi } from '@/api/userApi';
import type { LoginForm, UserInfo, UserRole } from '@/types/types';
import { USER_ROLE } from '@/utils/util';
import { ElMessage } from 'element-plus';
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useUserStore = defineStore('user', () => {
  const user = ref<UserInfo | null>(null);

  // 관리자 로그인
  const fetchLoginAdmin = async (data: LoginForm) => {
    try {
      const userData: UserInfo = await userApi.loginAdmin({
        userName: data.userName,
        password: data.password || '',
      });

      user.value = userData;

      ElMessage.success(`성공적으로 로그인되었습니다.`);
      return true;
    } catch {
      user.value = null;
      return false;
    }
  };

  // 사용자 로그인
  const fetchLoginUser = async (data: LoginForm) => {
    try {
      const userData: UserInfo = await userApi.loginUser(data.userName);
      user.value = userData;

      ElMessage.success(`환영합니다! ${userData.userName}님😊`);
      return true;
    } catch {
      user.value = null;
      return false;
    }
  };

  // 로그아웃
  const logout = () => {
    user.value = null;
  };

  // 로그인
  const login = async ({ data, role }: { data: LoginForm; role: UserRole }) => {
    if (role === USER_ROLE.ADMIN) {
      return await fetchLoginAdmin(data);
    } else {
      return await fetchLoginUser(data);
    }
  };

  const isLoggedIn = computed<boolean>(() => !!user.value);

  return { user, isLoggedIn, login, logout };
});

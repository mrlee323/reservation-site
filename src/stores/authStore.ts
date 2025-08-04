import { atom } from "jotai";
import { User, LoginCredentials, RegisterCredentials } from "@/types/auth";

// 기본 인증 상태
export const authStateAtom = atom<{
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}>({
  user: null,
  isAuthenticated: false,
  isLoading: false,
});

// 로그인 함수
export const loginAtom = atom(
  null,
  async (get, set, credentials: LoginCredentials) => {
    set(authStateAtom, (prev) => ({ ...prev, isLoading: true }));

    try {
      // TODO: 실제 API 호출로 대체
      // 임시 로그인 로직 (실제로는 서버에서 검증)
      if (credentials.email && credentials.password) {
        const mockUser: User = {
          id: "1",
          email: credentials.email,
          name: credentials.email.split("@")[0],
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        // 로컬 스토리지에 저장
        localStorage.setItem("user", JSON.stringify(mockUser));

        set(authStateAtom, {
          user: mockUser,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        throw new Error("이메일과 비밀번호를 입력해주세요.");
      }
    } catch (error) {
      set(authStateAtom, (prev) => ({ ...prev, isLoading: false }));
      throw error;
    }
  }
);

// 회원가입 함수
export const registerAtom = atom(
  null,
  async (get, set, credentials: RegisterCredentials) => {
    set(authStateAtom, (prev) => ({ ...prev, isLoading: true }));

    try {
      // TODO: 실제 API 호출로 대체
      // 임시 회원가입 로직
      if (credentials.password !== credentials.confirmPassword) {
        throw new Error("비밀번호가 일치하지 않습니다.");
      }

      const mockUser: User = {
        id: Date.now().toString(),
        email: credentials.email,
        name: credentials.name,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // 로컬 스토리지에 저장
      localStorage.setItem("user", JSON.stringify(mockUser));

      set(authStateAtom, {
        user: mockUser,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      set(authStateAtom, (prev) => ({ ...prev, isLoading: false }));
      throw error;
    }
  }
);

// 로그아웃 함수
export const logoutAtom = atom(null, (get, set) => {
  localStorage.removeItem("user");
  set(authStateAtom, {
    user: null,
    isAuthenticated: false,
    isLoading: false,
  });
});

// 초기 인증 상태 복원
export const initializeAuthAtom = atom(null, (get, set) => {
  const savedUser = localStorage.getItem("user");
  if (savedUser) {
    try {
      const user = JSON.parse(savedUser);
      set(authStateAtom, {
        user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      localStorage.removeItem("user");
    }
  }
});

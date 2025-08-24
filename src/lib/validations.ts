// 공통 검증 함수들
export const validations = {
  // 사업자등록번호 검증
  businessNumber: (val: string) =>
    val.length === 10 ? '' : '사업자등록번호 10자리를 입력해주세요.',

  // 비밀번호 검증
  password: (pwd: string) => {
    if (pwd.length < 8 || pwd.length > 15)
      return '8~15자리 영문, 숫자, 특수문자로 입력해주세요';
    if (
      !/[a-zA-Z]/.test(pwd) ||
      !/\d/.test(pwd) ||
      !/[!@#$%^&*(),.?":{}|<>]/.test(pwd)
    )
      return '8~15자리 영문, 숫자, 특수문자로 입력해주세요';
    return '';
  },

  // 비밀번호 확인 검증
  passwordConfirm: (password: string, confirmPassword: string) => {
    if (password !== confirmPassword) return '비밀번호가 일치하지 않습니다.';
    return '';
  },

  // 생년월일 검증
  birthDate: (date: string) => {
    if (date.length !== 8) return '생년월일이 올바르지 않거나 미래 날짜입니다.';
    const year = parseInt(date.slice(0, 4));
    const month = parseInt(date.slice(4, 6));
    const day = parseInt(date.slice(6, 8));
    const today = new Date();
    if (year < 1900 || year > today.getFullYear())
      return '생년월일이 올바르지 않거나 미래 날짜입니다.';
    if (month < 1 || month > 12)
      return '생년월일이 올바르지 않거나 미래 날짜입니다.';
    if (day < 1 || day > 31)
      return '생년월일이 올바르지 않거나 미래 날짜입니다.';
    if (year === today.getFullYear() && month > today.getMonth() + 1)
      return '생년월일이 올바르지 않거나 미래 날짜입니다.';
    return '';
  },

  // 전화번호 검증
  phone: (phone: string) =>
    /^010\d{8}$/.test(phone) ? '' : '01012345678 형식으로 입력',

  // 이메일 검증
  email: (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? ''
      : '이메일 형식이 올바르지 않습니다.',
};

// 검증 타입 정의
export type ValidationStatus = 'idle' | 'error' | 'success';
export type ValidationRule = (value: string) => string;

export interface RegisterFormErrors {
  fullname?: string;
  email?: string;
  birthday?: string;
  phone?: string;
  userName?: string;
  password?: string;
}
export interface LoginFormErors {
  username?: string;
  password?: string;
}
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthdate: string;
  username: string;
}
export interface RegisterFormValues {
  firstName?: string;
  lastName?: string;
  fullname?: string;
  email?: string;
  birthdate?: string;
  phone?: string;
  username?: string;
  password?: string;
}
export interface LoginFormValues {
  userName?: string;
  password?: string;
}

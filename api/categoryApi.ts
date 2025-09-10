import AsyncStorage from "@react-native-async-storage/async-storage";
import { AxiosResponse } from "axios";
import axiosInstance from "./axiosInstance";

export interface Category {
  id: number;
  code: string;
  description: string;
}
interface PagedResponse<T> {
  resultData: {
    currentPage: number;
    data: T[];
    totalPages: number;
    totalItems: number;
  };
  isSuccess: boolean;
  message: string;
}
const getAuthHeader = async () => {
  const token = await AsyncStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};
export const getAllCategories = async (
  pageNumber = 1,
  pageSize = 10
): Promise<AxiosResponse<PagedResponse<Category>>> => {
  const authHeader = await getAuthHeader();
  return axiosInstance.get("/category/get-all", {
    ...authHeader,
    params: { pageNumber, pageSize },
  });
};
export const getCategoryById = async (id: number) => {
  const authHeader = await getAuthHeader();
  return axiosInstance.get(`/category/${id}`, authHeader);
};
export const updateCategory = async (id: number, data: Category) => {
  const authHeader = await getAuthHeader();
  return axiosInstance.put(`/category/${id}`, data, {
    ...authHeader,
    headers: {
      ...authHeader.headers,
      "Content-Type": "application/json-patch+json",
    },
  });
};
export const deleteCategory = async (id: number) => {
  const authHeader = await getAuthHeader();
  return axiosInstance.delete(`/category/${id}`, authHeader);
};

export const addCategory = async (data: {
  code: string;
  description: string;
}) => {
  const token = await AsyncStorage.getItem("token");
  return axiosInstance.post("/category", data, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json-patch+json",
    },
  });
};

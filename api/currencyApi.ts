import AsyncStorage from "@react-native-async-storage/async-storage";
import axiosInstance from "./axiosInstance";
import { AxiosResponse } from "axios";

export interface Currency {
  id: number;
  code: string;
  description: string;
  exchangeRate: number;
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

export const getAllCurrencies = async (
  pageNumber = 1,
  pageSize = 50
): Promise<AxiosResponse<PagedResponse<Currency>>> => {
  const authHeader = await getAuthHeader();
  return axiosInstance.get("/currency/get-all", {
    ...authHeader,
    params: { pageNumber, pageSize },
  });
};

export const getCurrencyById = async (id: number) => {
  const authHeader = await getAuthHeader();
  return axiosInstance.get(`/currency/${id}`, authHeader);
};

export const addCurrency = async (data: {
  code: string;
  description: string;
  exchangeRate: number;
}) => {
  const authHeader = await getAuthHeader();
  return axiosInstance.post("/currency", data, {
    ...authHeader,
    headers: {
      ...authHeader.headers,
      "Content-Type": "application/json-patch+json",
    },
  });
};

export const updateCurrency = async (
  id: number,
  data: { code: string; description: string; exchangeRate: number }
) => {
  const authHeader = await getAuthHeader();
  return axiosInstance.put(`/currency/${id}`, data, {
    ...authHeader,
    headers: {
      ...authHeader.headers,
      "Content-Type": "application/json-patch+json",
    },
  });
};

export const deleteCurrency = async (id: number) => {
  const authHeader = await getAuthHeader();
  return axiosInstance.delete(`/currency/${id}`, authHeader);
};

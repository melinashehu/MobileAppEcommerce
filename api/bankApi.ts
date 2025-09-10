import AsyncStorage from "@react-native-async-storage/async-storage";
import { AxiosResponse } from "axios";
import axiosInstance from "./axiosInstance";

export interface BankAccount {
  id?: number;
  code: string;
  name: string;
  currencyId: number;
  balance: number;
  clientId: number;
  isActive: boolean;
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

export const getAllBankAccounts = async (
  pageNumber = 1,
  pageSize = 10
): Promise<AxiosResponse<PagedResponse<BankAccount>>> => {
  const authHeader = await getAuthHeader();
  return axiosInstance.get("/bankaccount/get-all", {
    ...authHeader,
    params: { pageNumber, pageSize },
  });
};

export const getBankAccountById = async (id: number) => {
  const authHeader = await getAuthHeader();
  return axiosInstance.get(`/bankaccount/${id}`, authHeader);
};

export const updateBank = async (id: number, data: BankAccount) => {
  const authHeader = await getAuthHeader();
  return axiosInstance.put(`/bankaccount/${id}`, data, {
    ...authHeader,
    headers: {
      ...authHeader.headers,
      "Content-Type": "application/json-patch+json",
    },
  });
};

export const deleteBank = async (id: number) => {
  const authHeader = await getAuthHeader();
  return axiosInstance.delete(`/bankaccount/${id}`, authHeader);
};

export const addBank = async (data: {
  code: string;
  name: string;
  currencyId: number;
  balance: number;
  clientId: number;
  isActive: boolean;
}) => {
  const token = await AsyncStorage.getItem("token");
  return axiosInstance.post("/bankaccount", data, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json-patch+json",
    },
  });
};

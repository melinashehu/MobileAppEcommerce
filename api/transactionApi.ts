import AsyncStorage from "@react-native-async-storage/async-storage";
import { AxiosResponse } from "axios";
import axiosInstance from "./axiosInstance";

export interface BankTransaction {
  id?: number;
  bankAccountId: number;
  action: number;
  amount: number;
  description: string;
  isActive: boolean;
  createdAt?: string;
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

export const getAllTransactions = async (
  pageNumber = 1,
  pageSize = 10
): Promise<AxiosResponse<PagedResponse<BankTransaction>>> => {
  const authHeader = await getAuthHeader();
  return axiosInstance.get("/banktransaction/get-all", {
    ...authHeader,
    params: { pageNumber, pageSize },
  });
};

export const getTransactionById = async (id: number) => {
  const authHeader = await getAuthHeader();
  return axiosInstance.get(`/banktransaction/${id}`, authHeader);
};

export const deleteTransaction = async (id: number) => {
  const authHeader = await getAuthHeader();
  return axiosInstance.delete(`/banktransaction/${id}`, authHeader);
};

export const addTransaction = async (data: {
  bankAccountId: number;
  action: number;
  amount: number;
  description: string;
  isActive: boolean;
}) => {
  const token = await AsyncStorage.getItem("token");
  return axiosInstance.post("/banktransaction", data, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json-patch+json",
    },
  });
};

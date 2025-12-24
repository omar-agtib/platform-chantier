import axios from "axios";
import { ERP_CONFIG } from "../config/erp.js";

const client = axios.create({
  baseURL: ERP_CONFIG.baseUrl,
  timeout: ERP_CONFIG.timeout,
  headers: {
    "Content-Type": "application/json",
    "x-api-key": ERP_CONFIG.apiKey,
  },
});

export const erpGet = async (endpoint: string) => {
  return client.get(endpoint).then((r) => r.data);
};

export const erpPost = async (endpoint: string, data: any) => {
  return client.post(endpoint, data).then((r) => r.data);
};

export const erpPut = async (endpoint: string, data: any) => {
  return client.put(endpoint, data).then((r) => r.data);
};

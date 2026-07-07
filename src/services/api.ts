// Thin Axios wrapper for talking to the backend REST API.
import axios from "axios";

const api = axios.create({
  baseURL: "https://e-commerce-chat-bot-using-rag-ai-be.onrender.com", // direct backend URL
});

export interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  warranty: string;
  shipping: string;
}

export interface PageDoc {
  _id: string;
  title: string;
  url: string;
  type: string;
  content: string;
}

export interface ChatSource {
  title: string;
  url: string;
}

export interface ChatResponse {
  answer: string;
  sources: ChatSource[];
  debug?: unknown;
}

export const getProducts = () => api.get<Product[]>("/products").then((r) => r.data);

export const getProductById = (id: string) =>
  api.get<Product>(`/products/${id}`).then((r) => r.data);

export const getPages = () => api.get<PageDoc[]>("/pages").then((r) => r.data);

export const sendChatMessage = (question: string) =>
  api.post<ChatResponse>("/chat", { question }).then((r) => r.data);

export const triggerReindex = () => api.post("/reindex").then((r) => r.data);

export default api;

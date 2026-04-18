import type { Product } from "@/data/mockData";
import type { UserProfile } from "@/services/recommendationService";
import * as mockService from "@/services/recommendationService";

const API_BASE_URL = import.meta.env.VITE_API_URL || "";
const useRealAPI = (): boolean => Boolean(API_BASE_URL);

export interface GeneticAlgorithmResponse {
  user_id: number;
  recommendations: {
    product_id: number;
    score: number; 
    generation: number; 
  }[];
  metadata: {
    algorithm: string;
    generations: number;
    population_size: number;
    fitness_score: number;
    execution_time_ms: number;
  };
}

export interface APIUserResponse {
  user_id: number;
  age: number;
  country: string;
  total_views: number;
  total_clicks: number;
  total_purchases: number;
}

export interface APICategoryResponse {
  category: string;
  products: Product[];
}

export async function fetchUser(userId: number): Promise<UserProfile | null> {
  if (useRealAPI()) {
    // === سيتم تفعيله عند ربط Python API ===
    // const response = await fetch(`${API_BASE_URL}/api/users/${userId}`);
    // if (!response.ok) return null;
    // const data: APIUserResponse = await response.json();
    // return {
    //   user_id: data.user_id,
    //   age: data.age,
    //   country: data.country,
    //   views: data.total_views,
    //   clicks: data.total_clicks,
    //   purchases: data.total_purchases,
    // };
  }
  return mockService.getUserById(userId);
}

export async function fetchCategoryRecommendations(userId: number): Promise<{ products: Product[]; category: string }> {
  if (useRealAPI()) {
    // === سيتم تفعيله عند ربط Python API ===
    // const response = await fetch(`${API_BASE_URL}/api/recommendations/category/${userId}`);
    // const data: APICategoryResponse = await response.json();
    // return data;
  }
  return mockService.getRecommendationsByCategory(userId);
}


export async function fetchSimilarUserRecommendations(userId: number): Promise<Product[]> {
  if (useRealAPI()) {
    // === سيتم تفعيله عند ربط Python API ===
    // const response = await fetch(`${API_BASE_URL}/api/recommendations/similar/${userId}`);
    // const data = await response.json();
    // return data.products;
  }
  return mockService.getRecommendationsBySimilarUsers(userId);
}

export async function fetchTopRatedRecommendations(userId: number): Promise<Product[]> {
  if (useRealAPI()) {
    // === سيتم تفعيله عند ربط Python API ===
    // const response = await fetch(`${API_BASE_URL}/api/recommendations/top-rated/${userId}`);
    // const data = await response.json();
    // return data.products;
  }
  return mockService.getTopRatedProducts(userId);
}


export async function fetchGeneticRecommendations(userId: number): Promise<Product[]> {
  if (useRealAPI()) {
    // === سيتم تفعيله عند ربط خوارزمية Python الجينية ===
    // const response = await fetch(`${API_BASE_URL}/api/recommendations/genetic/${userId}`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({
    //     population_size: 50,
    //     generations: 100,
    //     mutation_rate: 0.1,
    //     crossover_rate: 0.8,
    //     top_n: 6,
    //   }),
    // });
    // const data: GeneticAlgorithmResponse = await response.json();
    // // تحويل نتائج الخوارزمية إلى منتجات
    // const productIds = data.recommendations.map(r => r.product_id);
    // const productsResponse = await fetch(`${API_BASE_URL}/api/products?ids=${productIds.join(",")}`);
    // return productsResponse.json();
  }
  return mockService.getAIPlaceholderProducts();
}


export async function fetchOptimizedRecommendations(userId: number): Promise<Product[]> {
  if (useRealAPI()) {
    // === سيتم تفعيله عند ربط Python API ===
    // const response = await fetch(`${API_BASE_URL}/api/recommendations/optimized/${userId}`);
    // const data = await response.json();
    // return data.products;
  }
  return mockService.getOptimizedRecommendations(userId);
}

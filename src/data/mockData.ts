export type Category = "Toys" | "Clothes" | "Perfumes" | "Sports" | "Home Appliances" | "Books" | "Electronics";

export interface User {
  user_id: number;
  age: number;
  country: string;
}

export interface Product {
  product_id: number;
  category: Category;
  price: number;
  avgRating: number;
  ratingCount: number;
}

export interface Behavior {
  user_id: number;
  product_id: number;
  action: "viewed" | "clicked" | "purchased";
}

export interface Rating {
  user_id: number;
  product_id: number;
  rating: number;
}

export const countryNameAr: Record<string, string> = {
  Qatar: "قطر",
  Jordan: "الأردن",
  Morocco: "المغرب",
  Egypt: "مصر",
  UAE: "الإمارات",
  Kuwait: "الكويت",
  "Saudi Arabia": "السعودية",
  Syria: "سوريا",
};

export const categoryNameAr: Record<string, string> = {
  Toys: "ألعاب",
  Clothes: "ملابس",
  Perfumes: "عطور",
  Sports: "رياضة",
  "Home Appliances": "أجهزة منزلية",
  Books: "كتب",
  Electronics: "إلكترونيات",
};

let _users: User[] = [];
let _products: Product[] = [];
let _behaviors: Behavior[] = [];
let _ratings: Rating[] = [];
let _loaded = false;
let _loadPromise: Promise<void> | null = null;

export async function loadData(): Promise<void> {
  if (_loaded) return;
  if (_loadPromise) return _loadPromise;

  _loadPromise = (async () => {
    const [u, p, b, r] = await Promise.all([
      fetch("/data/users.json").then((r) => r.json()),
      fetch("/data/products.json").then((r) => r.json()),
      fetch("/data/behaviors.json").then((r) => r.json()),
      fetch("/data/ratings.json").then((r) => r.json()),
    ]);
    _users = u;
    _products = p;
    _behaviors = b;
    _ratings = r;
    _loaded = true;
  })();

  return _loadPromise;
}

export function getUsers(): User[] { return _users; }
export function getProducts(): Product[] { return _products; }
export function getBehaviors(): Behavior[] { return _behaviors; }
export function getRatings(): Rating[] { return _ratings; }

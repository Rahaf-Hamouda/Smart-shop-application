import {
  loadData, getUsers, getProducts, getBehaviors, getRatings,
  type User, type Product,
} from "@/data/mockData";

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export interface UserProfile extends User {
  views: number;
  clicks: number;
  purchases: number;
}

export async function getUserById(userId: number): Promise<UserProfile | null> {
  await loadData();
  await delay(200);
  const user = getUsers().find((u) => u.user_id === userId);
  if (!user) return null;
  const userBehaviors = getBehaviors().filter((b) => b.user_id === userId);
  return {
    ...user,
    views: userBehaviors.filter((b) => b.action === "viewed").length,
    clicks: userBehaviors.filter((b) => b.action === "clicked").length,
    purchases: userBehaviors.filter((b) => b.action === "purchased").length,
  };
}

export async function getRecommendationsByCategory(userId: number): Promise<{ products: Product[]; category: string }> {
  await loadData();
  await delay(400);
  const behaviors = getBehaviors();
  const products = getProducts();
  const userBehaviors = behaviors.filter((b) => b.user_id === userId);
  const interactedIds = new Set(userBehaviors.map((b) => b.product_id));

  const catCount: Record<string, number> = {};
  userBehaviors.forEach((b) => {
    const p = products.find((pr) => pr.product_id === b.product_id);
    if (p) catCount[p.category] = (catCount[p.category] || 0) + 1;
  });

  const topCategory = Object.entries(catCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "Electronics";

  const recs = products
    .filter((p) => p.category === topCategory && !interactedIds.has(p.product_id))
    .sort((a, b) => b.avgRating - a.avgRating)
    .slice(0, 8);

  return {
    products: recs.length ? recs : products.filter((p) => p.category === topCategory).slice(0, 6),
    category: topCategory,
  };
}

export async function getRecommendationsBySimilarUsers(userId: number): Promise<Product[]> {
  await loadData();
  await delay(500);
  const users = getUsers();
  const behaviors = getBehaviors();
  const products = getProducts();
  const user = users.find((u) => u.user_id === userId);
  if (!user) return [];

  const userInteracted = new Set(behaviors.filter((b) => b.user_id === userId).map((b) => b.product_id));

  const similarUsers = users.filter(
    (u) => u.user_id !== userId && (u.country === user.country || Math.abs(u.age - user.age) <= 5)
  );

  const productScores: Record<number, number> = {};
  similarUsers.forEach((su) => {
    behaviors
      .filter((b) => b.user_id === su.user_id && b.action === "purchased" && !userInteracted.has(b.product_id))
      .forEach((b) => {
        productScores[b.product_id] = (productScores[b.product_id] || 0) + 1;
      });
  });

  return Object.entries(productScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([id]) => products.find((p) => p.product_id === Number(id))!)
    .filter(Boolean);
}

export async function getTopRatedProducts(userId: number): Promise<Product[]> {
  await loadData();
  await delay(300);
  const behaviors = getBehaviors();
  const products = getProducts();
  const ratings = getRatings();
  const userInteracted = new Set(behaviors.filter((b) => b.user_id === userId).map((b) => b.product_id));

  const productRatings: Record<number, { sum: number; count: number }> = {};
  ratings.forEach((r) => {
    if (!productRatings[r.product_id]) productRatings[r.product_id] = { sum: 0, count: 0 };
    productRatings[r.product_id].sum += r.rating;
    productRatings[r.product_id].count++;
  });

  return Object.entries(productRatings)
    .filter(([id, data]) => data.sum / data.count >= 4 && !userInteracted.has(Number(id)))
    .sort((a, b) => b[1].sum / b[1].count - a[1].sum / a[1].count)
    .slice(0, 8)
    .map(([id]) => products.find((p) => p.product_id === Number(id))!)
    .filter(Boolean);
}

export async function getAIPlaceholderProducts(): Promise<Product[]> {
  await loadData();
  await delay(200);
  const products = getProducts();
  const shuffled = [...products].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 6);
}

export async function getOptimizedRecommendations(userId: number): Promise<Product[]> {
  await loadData();
  await delay(600);
  const behaviors = getBehaviors();
  const products = getProducts();
  const users = getUsers();
  const ratings = getRatings();
  const user = users.find((u) => u.user_id === userId);
  if (!user) return [];

  const userBehaviors = behaviors.filter((b) => b.user_id === userId);
  const interactedIds = new Set(userBehaviors.map((b) => b.product_id));

  const similarUsers = users.filter(
    (u) => u.user_id !== userId &&
           (u.country === user.country || Math.abs(u.age - user.age) <= 10) &&
           Math.abs(u.budget - user.budget) <= 1000
  );

  const productScores: Record<number, number> = {};
  const categoryScores: Record<string, number> = {};

  userBehaviors.forEach((b) => {
    const p = products.find((pr) => pr.product_id === b.product_id);
    if (p) {
      const score = b.action === 'purchased' ? 3 : b.action === 'clicked' ? 2 : 1;
      productScores[p.product_id] = (productScores[p.product_id] || 0) + score;
      categoryScores[p.category] = (categoryScores[p.category] || 0) + score;
    }
  });

  similarUsers.forEach((su) => {
    behaviors
      .filter((b) => b.user_id === su.user_id && !interactedIds.has(b.product_id))
      .forEach((b) => {
        const score = b.action === 'purchased' ? 2 : b.action === 'clicked' ? 1 : 0.5;
        productScores[b.product_id] = (productScores[b.product_id] || 0) + score;
      });
  });

  const productRatings: Record<number, { sum: number; count: number }> = {};
  ratings.forEach((r) => {
    if (!productRatings[r.product_id]) productRatings[r.product_id] = { sum: 0, count: 0 };
    productRatings[r.product_id].sum += r.rating;
    productRatings[r.product_id].count++;
  });

  Object.entries(productRatings).forEach(([id, data]) => {
    const rating = data.sum / data.count;
    productScores[Number(id)] = (productScores[Number(id)] || 0) + rating;
  });

  const topCategory = Object.entries(categoryScores).sort((a, b) => b[1] - a[1])[0]?.[0];

  let recommendations = Object.entries(productScores)
    .filter(([id]) => {
      const p = products.find((pr) => pr.product_id === Number(id));
      return p && p.price <= user.budget * 1.2 && (topCategory ? p.category === topCategory : true) && !interactedIds.has(Number(id));
    })
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id]) => products.find((p) => p.product_id === Number(id))!)
    .filter(Boolean);

  if (recommendations.length < 5 && topCategory) {
    const additional = products
      .filter((p) => p.category === topCategory && p.price <= user.budget * 1.5 && !interactedIds.has(p.product_id) && !recommendations.some((r) => r.product_id === p.product_id))
      .sort((a, b) => b.avgRating - a.avgRating)
      .slice(0, 5 - recommendations.length);
    recommendations.push(...additional);
  }

  if (recommendations.length < 5) {
    const topRated = products
      .filter((p) => !interactedIds.has(p.product_id) && !recommendations.some((r) => r.product_id === p.product_id))
      .sort((a, b) => b.avgRating - a.avgRating)
      .slice(0, 5 - recommendations.length);
    recommendations.push(...topRated);
  }

  if (recommendations.length < 5) {
    const remaining = products
      .filter((p) => !interactedIds.has(p.product_id) && !recommendations.some((r) => r.product_id === p.product_id))
      .slice(0, 5 - recommendations.length);
    recommendations.push(...remaining);
  }

  return recommendations.slice(0, 5);
}

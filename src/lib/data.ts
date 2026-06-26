import type { Product, Category, Post, Order, OrderItem, DiscountCode, InventoryLog } from "@/types";
import { getSupabaseClient } from "@/lib/supabase";

export async function fetchProducts(): Promise<Product[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data, error } = await client
    .from("products")
    .select("*, categories(*)")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) return [];
  return (data as Product[]) ?? [];
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const client = getSupabaseClient();
  if (!client) return null;

  const { data, error } = await client
    .from("products")
    .select("*, categories(*)")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error) return null;
  return data as Product;
}

export async function fetchCategories(): Promise<Category[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data, error } = await client
    .from("categories")
    .select("*")
    .order("name");

  if (error) return [];
  return (data as Category[]) ?? [];
}

export async function fetchAllProducts(): Promise<Product[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data, error } = await client
    .from("products")
    .select("*, categories(*)")
    .order("created_at", { ascending: false });

  if (error) return [];
  return (data as Product[]) ?? [];
}

export async function fetchPosts(): Promise<Post[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data, error } = await client
    .from("posts")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false });

  if (error) return [];
  return (data as Post[]) ?? [];
}

export async function fetchPostBySlug(slug: string): Promise<Post | null> {
  const client = getSupabaseClient();
  if (!client) return null;

  const { data, error } = await client
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (error) return null;
  return data as Post;
}

export async function fetchAllPosts(): Promise<Post[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data, error } = await client
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return [];
  return (data as Post[]) ?? [];
}

export async function fetchOrders(): Promise<Order[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data, error } = await client
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return [];
  return (data as Order[]) ?? [];
}

export async function fetchOrderItems(orderId: string): Promise<OrderItem[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data, error } = await client
    .from("order_items")
    .select("*, products(*)")
    .eq("order_id", orderId);

  if (error) return [];
  return (data as OrderItem[]) ?? [];
}

export async function fetchDiscountCodes(): Promise<DiscountCode[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data, error } = await client
    .from("discount_codes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return [];
  return (data as DiscountCode[]) ?? [];
}

export async function validateDiscountCode(code: string): Promise<DiscountCode | null> {
  const client = getSupabaseClient();
  if (!client) return null;

  const { data, error } = await client
    .from("discount_codes")
    .select("*")
    .eq("code", code.toUpperCase())
    .eq("is_active", true)
    .single();

  if (error || !data) return null;

  const discount = data as DiscountCode;
  if (discount.expires_at && new Date(discount.expires_at) < new Date()) return null;
  if (discount.max_uses !== null && discount.current_uses >= discount.max_uses) return null;

  return discount;
}

export async function fetchInventoryLogs(): Promise<InventoryLog[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data, error } = await client
    .from("inventory_logs")
    .select("*, products(*)")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) return [];
  return (data as InventoryLog[]) ?? [];
}

export async function createProduct(product: Partial<Product>): Promise<Product | null> {
  const client = getSupabaseClient();
  if (!client) return null;

  const { data, error } = await client
    .from("products")
    .insert(product)
    .select()
    .single();

  if (error) return null;
  return data as Product;
}

export async function updateProduct(id: string, product: Partial<Product>): Promise<Product | null> {
  const client = getSupabaseClient();
  if (!client) return null;

  const { data, error } = await client
    .from("products")
    .update(product)
    .eq("id", id)
    .select()
    .single();

  if (error) return null;
  return data as Product;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client) return false;

  const { error } = await client.from("products").delete().eq("id", id);
  return !error;
}

export async function createDiscountCode(discount: Partial<DiscountCode>): Promise<DiscountCode | null> {
  const client = getSupabaseClient();
  if (!client) return null;

  const { data, error } = await client
    .from("discount_codes")
    .insert(discount)
    .select()
    .single();

  if (error) return null;
  return data as DiscountCode;
}

export async function updateDiscountCode(id: string, discount: Partial<DiscountCode>): Promise<DiscountCode | null> {
  const client = getSupabaseClient();
  if (!client) return null;

  const { data, error } = await client
    .from("discount_codes")
    .update(discount)
    .eq("id", id)
    .select()
    .single();

  if (error) return null;
  return data as DiscountCode;
}

export async function deleteDiscountCode(id: string): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client) return false;

  const { error } = await client.from("discount_codes").delete().eq("id", id);
  return !error;
}

export async function createOrder(order: Partial<Order>, items: Partial<OrderItem>[]): Promise<Order | null> {
  const client = getSupabaseClient();
  if (!client) return null;

  const { data: orderData, error: orderError } = await client
    .from("orders")
    .insert(order)
    .select()
    .single();

  if (orderError || !orderData) return null;

  const orderItems = items.map((item) => ({
    ...item,
    order_id: orderData.id,
  }));

  const { error: itemsError } = await client.from("order_items").insert(orderItems);
  if (itemsError) return null;

  return orderData as Order;
}

export async function logInventoryChange(
  productId: string,
  changeAmount: number,
  reason: string,
  previousStock: number,
  newStock: number
): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;

  await client.from("inventory_logs").insert({
    product_id: productId,
    change_amount: changeAmount,
    reason,
    previous_stock: previousStock,
    new_stock: newStock,
  });
}

export async function updateProductStock(productId: string, newStock: number, reason: string): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client) return false;

  const { data: product } = await client
    .from("products")
    .select("stock")
    .eq("id", productId)
    .single();

  if (!product) return false;

  const previousStock = product.stock as number;

  const { error } = await client
    .from("products")
    .update({ stock: newStock })
    .eq("id", productId);

  if (error) return false;

  await logInventoryChange(productId, newStock - previousStock, reason, previousStock, newStock);
  return true;
}

export async function incrementDiscountUsage(codeId: string): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;

  const { data } = await client
    .from("discount_codes")
    .select("current_uses")
    .eq("id", codeId)
    .single();

  if (data) {
    await client
      .from("discount_codes")
      .update({ current_uses: (data.current_uses as number) + 1 })
      .eq("id", codeId);
  }
}

export async function fetchLowStockProducts(threshold = 5): Promise<Product[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data, error } = await client
    .from("products")
    .select("*")
    .lte("stock", threshold)
    .gt("stock", 0)
    .eq("is_active", true)
    .order("stock");

  if (error) return [];
  return (data as Product[]) ?? [];
}

export async function fetchSalesMetrics(): Promise<{ totalSales: number; orderCount: number; averageOrder: number }> {
  const client = getSupabaseClient();
  if (!client) return { totalSales: 0, orderCount: 0, averageOrder: 0 };

  const { data, error } = await client
    .from("orders")
    .select("total")
    .neq("status", "cancelled");

  if (error || !data) return { totalSales: 0, orderCount: 0, averageOrder: 0 };

  const totalSales = data.reduce((sum, order) => sum + Number(order.total), 0);
  const orderCount = data.length;
  const averageOrder = orderCount > 0 ? totalSales / orderCount : 0;

  return { totalSales, orderCount, averageOrder };
}

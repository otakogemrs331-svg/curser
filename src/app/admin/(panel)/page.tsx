import Link from "next/link";
import {
  fetchSalesMetrics,
  fetchOrders,
  fetchLowStockProducts,
  fetchInventoryLogs,
} from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { IconAlert, IconPackage } from "@/components/icons";

export const metadata = {
  title: "Admin Dashboard",
};

export default async function AdminDashboardPage() {
  const [metrics, orders, lowStock, inventoryLogs] = await Promise.all([
    fetchSalesMetrics(),
    fetchOrders(),
    fetchLowStockProducts(),
    fetchInventoryLogs(),
  ]);

  return (
    <div>
      <h1 className="heading-section">Sales Dashboard</h1>
      <p className="text-body mt-2 text-sm">Live metrics from your Supabase database.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <div className="card-luxury">
          <p className="text-xs uppercase tracking-widest text-cream/60">Total Sales</p>
          <p className="mt-2 font-serif text-3xl text-gold">
            {formatCurrency(metrics.totalSales)}
          </p>
        </div>
        <div className="card-luxury">
          <p className="text-xs uppercase tracking-widest text-cream/60">Total Orders</p>
          <p className="mt-2 font-serif text-3xl text-gold">{metrics.orderCount}</p>
        </div>
        <div className="card-luxury">
          <p className="text-xs uppercase tracking-widest text-cream/60">Average Order</p>
          <p className="mt-2 font-serif text-3xl text-gold">
            {formatCurrency(metrics.averageOrder)}
          </p>
        </div>
      </div>

      {lowStock.length > 0 && (
        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2">
            <IconAlert className="h-5 w-5 text-gold" />
            <h2 className="font-serif text-lg text-gold">Low Stock Alerts</h2>
          </div>
          <div className="space-y-3">
            {lowStock.map((product) => (
              <div
                key={product.id}
                className="card-luxury flex items-center justify-between py-4"
              >
                <div>
                  <p className="font-serif text-cream">{product.title}</p>
                  <p className="text-sm text-cream/60">
                    Only {product.stock} units remaining
                  </p>
                </div>
                <Link
                  href={`/admin/products/${product.id}/edit`}
                  className="btn-secondary px-4 py-2 text-xs"
                >
                  Restock
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <IconPackage className="h-5 w-5 text-gold" />
            <h2 className="font-serif text-lg text-gold">Recent Orders</h2>
          </div>
          {orders.length > 0 ? (
            <div className="space-y-3">
              {orders.slice(0, 10).map((order) => (
                <div key={order.id} className="card-luxury py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-xs text-cream/60">
                        {order.id.slice(0, 8)}...
                      </p>
                      <p className="mt-1 text-sm text-cream">
                        {formatDate(order.created_at)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-serif text-gold">
                        {formatCurrency(order.total)}
                      </p>
                      <span className="mt-1 inline-block rounded-sm border border-cream/20 px-2 py-0.5 text-xs uppercase text-cream/60">
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card-luxury py-8 text-center text-cream/60">
              No orders yet.
            </div>
          )}
          <Link href="/admin/orders" className="link-luxury mt-4 inline-block text-sm">
            View all orders →
          </Link>
        </div>

        <div>
          <h2 className="mb-4 font-serif text-lg text-gold">Inventory Logs</h2>
          {inventoryLogs.length > 0 ? (
            <div className="space-y-3">
              {inventoryLogs.slice(0, 10).map((log) => (
                <div key={log.id} className="card-luxury py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-cream">
                        {log.products?.title ?? "Unknown Product"}
                      </p>
                      <p className="text-xs text-cream/60">{log.reason}</p>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-serif ${
                          log.change_amount >= 0 ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {log.change_amount >= 0 ? "+" : ""}
                        {log.change_amount}
                      </p>
                      <p className="text-xs text-cream/60">
                        {log.previous_stock} → {log.new_stock}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card-luxury py-8 text-center text-cream/60">
              No inventory changes recorded.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { fetchOrders } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export const metadata = {
  title: "Order History",
};

export default async function AdminOrdersPage() {
  const orders = await fetchOrders();

  return (
    <div>
      <h1 className="heading-section">Order History</h1>
      <p className="text-body mt-2 text-sm">
        Complete log of customer purchases — {orders.length} total orders.
      </p>

      <div className="mt-8 space-y-4">
        {orders.length === 0 ? (
          <div className="card-luxury py-12 text-center text-cream/60">
            No orders recorded yet.
          </div>
        ) : (
          orders.map((order) => {
            const address = order.shipping_address as {
              fullName?: string;
              email?: string;
              city?: string;
              state?: string;
            };
            return (
              <div key={order.id} className="card-luxury">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-cream/60">{order.id}</p>
                    <p className="mt-1 font-serif text-cream">
                      {address?.fullName ?? "Guest"}
                    </p>
                    <p className="text-sm text-cream/60">{address?.email}</p>
                    <p className="mt-1 text-xs text-cream/40">
                      {formatDate(order.created_at)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-xl text-gold">
                      {formatCurrency(order.total)}
                    </p>
                    <span className="mt-1 inline-block rounded-sm border border-cream/20 px-2 py-0.5 text-xs uppercase text-cream/60">
                      {order.status}
                    </span>
                  </div>
                </div>
                <div className="mt-4 grid gap-2 border-t border-cream/10 pt-4 text-sm sm:grid-cols-4">
                  <div>
                    <span className="text-cream/60">Subtotal</span>
                    <p>{formatCurrency(order.subtotal)}</p>
                  </div>
                  <div>
                    <span className="text-cream/60">Tax</span>
                    <p>{formatCurrency(order.tax)}</p>
                  </div>
                  <div>
                    <span className="text-cream/60">Shipping</span>
                    <p>{formatCurrency(order.shipping)}</p>
                  </div>
                  {order.discount > 0 && (
                    <div>
                      <span className="text-cream/60">Discount</span>
                      <p className="text-gold">-{formatCurrency(order.discount)}</p>
                    </div>
                  )}
                </div>
                {order.tracking_number && (
                  <p className="mt-3 text-xs text-cream/60">
                    Tracking: <span className="font-mono text-gold">{order.tracking_number}</span>
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

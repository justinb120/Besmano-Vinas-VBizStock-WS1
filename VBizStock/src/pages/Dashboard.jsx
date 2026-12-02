import { Link } from "react-router-dom";
import { money } from "../api.js";
import { useFetch } from "../components/hooks.js";

export default function Dashboard() {
  const { data, error } = useFetch("/api/dashboard");
  const today = new Date().toLocaleDateString("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section className="view">
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="welcome-row">
        <div>
          <h2>Store overview</h2>
          <p>Here’s what’s happening with your products and sales.</p>
        </div>
        <span className="date-label">{today}</span>
      </div>
      <div className="stats-grid">
        <article className="stat-card">
          <div className="stat-icon purple">▣</div>
          <p>Total Products</p>
          <strong>{data?.products ?? "—"}</strong>
          <small>Registered products</small>
        </article>
        <article className="stat-card">
          <div className="stat-icon green">₱</div>
          <p>Total Sales</p>
          <strong>{data ? money(data.total_sales) : "—"}</strong>
          <small>From recorded sales</small>
        </article>
        <article className="stat-card">
          <div className="stat-icon orange">↕</div>
          <p>Inventory Movements</p>
          <strong>{data?.movements ?? "—"}</strong>
          <small>Stock activity records</small>
        </article>
        <article className="stat-card">
          <div className="stat-icon blue">!</div>
          <p>Low Stock Items</p>
          <strong>{data?.low_stock ?? "—"}</strong>
          <small>At or below reorder level</small>
        </article>
      </div>
      <div className="content-grid">
        <article className="panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Inventory Movements</h3>
              <p>Latest stock activity</p>
            </div>
            <Link className="text-button" to="/products">View products →</Link>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Product</th><th>Movement</th><th>Quantity</th><th>Date</th></tr>
              </thead>
              <tbody>
                {data?.recent_movements.length ? data.recent_movements.map((movement) => (
                  <tr key={movement.movement_id}>
                    <td>{movement.product_name}</td>
                    <td>
                      <span className={`pill ${movement.movement_type.toLowerCase()}`}>
                        {movement.movement_type.replace("_", " ")}
                      </span>
                    </td>
                    <td>{movement.quantity}</td>
                    <td>{String(movement.movement_date).slice(0, 10)}</td>
                  </tr>
                )) : (
                  <tr><td colSpan="4">{data ? "No inventory movements yet." : "Loading…"}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </article>
        <article className="panel">
          <div className="panel-heading">
            <div>
              <h3>Stock Overview</h3>
              <p>Current quantity by product</p>
            </div>
            <Link className="text-button" to="/sales">Create a sale →</Link>
          </div>
          <div className="stock-list">
            {data?.stock_overview.length ? data.stock_overview.map((product) => {
              const percentage = Math.min(
                100,
                (product.stock_quantity / Math.max(product.reorder_level * 3, 1)) * 100,
              );
              return (
                <div key={product.product_id}>
                  <div className="stock-item-head">
                    <strong>{product.product_name}</strong>
                    <span>{product.stock_quantity} units</span>
                  </div>
                  <div className="progress"><span style={{ width: `${percentage}%` }} /></div>
                </div>
              );
            }) : (
              <p>{data ? "No products yet. Add products to see stock levels." : "Loading…"}</p>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}

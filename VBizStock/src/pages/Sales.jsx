import { useMemo, useState } from "react";
import { api, money } from "../api.js";
import { useFetch } from "../components/hooks.js";

export default function Sales() {
  const products = useFetch("/api/products");
  const items = useFetch("/api/sales/items");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState({});
  const [quantities, setQuantities] = useState({});
  const [message, setMessage] = useState("");
  const [pageError, setPageError] = useState("");
  const [busy, setBusy] = useState(false);

  const productList = products.data || [];
  const cartEntries = Object.entries(cart);
  const total = cartEntries.reduce((sum, [, item]) => sum + item.quantity * item.unit_price, 0);
  const term = query.trim().toLowerCase();
  const availableProducts = useMemo(
    () => productList.filter((product) =>
      product.status !== "Inactive" &&
      (!term || `${product.product_name} ${product.sku}`.toLowerCase().includes(term)),
    ),
    [productList, term],
  );
  const saleItems = useMemo(
    () => (items.data || []).filter((item) =>
      !term || `${item.sale_id} ${item.product_name}`.toLowerCase().includes(term),
    ),
    [items.data, term],
  );

  const addToCart = (product) => {
    const quantity = Number(quantities[product.product_id] ?? 1);
    const existingQuantity = cart[product.product_id]?.quantity || 0;
    if (!Number.isInteger(quantity) || quantity < 1 || existingQuantity + quantity > product.stock_quantity) {
      setMessage("Enter a valid quantity that does not exceed available stock.");
      return;
    }
    setCart((current) => ({
      ...current,
      [product.product_id]: {
        quantity: (current[product.product_id]?.quantity || 0) + quantity,
        unit_price: Number(product.unit_price),
      },
    }));
    setMessage("");
  };

  const removeFromCart = (productId) => {
    setCart((current) => {
      const next = { ...current };
      delete next[productId];
      return next;
    });
    setMessage("");
  };

  const checkout = async () => {
    setBusy(true);
    setMessage("");
    try {
      const result = await api("POST", "/api/sales", {
        items: cartEntries.map(([product_id, item]) => ({
          product_id: Number(product_id),
          quantity: item.quantity,
        })),
      });
      setCart({});
      await Promise.all([products.reload(), items.reload()]);
      setMessage(`${result.reference} completed. Inventory has been reduced.`);
    } catch (error) {
      setMessage(error.message);
      await products.reload();
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="view">
      {(pageError || products.error || items.error) && (
        <p className="form-error" role="alert">{pageError || products.error || items.error}</p>
      )}
      <div className="section-toolbar">
        <div>
          <h2>Create a Sale</h2>
          <p>Select products, add them to the cart, and complete checkout.</p>
        </div>
      </div>
      <div className="panel">
        <div className="panel-heading">
          <div>
            <h3>Products</h3>
            <p>Only active products are available for checkout.</p>
          </div>
        </div>
        <div className="table-tools">
          <input
            type="search"
            placeholder="Search product name or SKU..."
            aria-label="Search products for checkout"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Product</th><th>SKU</th><th>Unit Price</th><th>In Stock</th><th>Quantity</th><th>Action</th></tr>
            </thead>
            <tbody>
              {availableProducts.length ? availableProducts.map((product) => (
                <tr key={product.product_id}>
                  <td>{product.product_name}</td>
                  <td>{product.sku}</td>
                  <td>{money(product.unit_price)}</td>
                  <td>{product.stock_quantity}</td>
                  <td>
                    <input
                      className="cart-quantity"
                      type="number"
                      min="1"
                      max={product.stock_quantity}
                      value={quantities[product.product_id] ?? 1}
                      onChange={(event) => setQuantities((current) => ({
                        ...current,
                        [product.product_id]: event.target.value,
                      }))}
                      aria-label={`Quantity of ${product.product_name}`}
                      disabled={product.stock_quantity === 0}
                    />
                  </td>
                  <td>
                    <button
                      className="primary-btn add-to-cart-btn"
                      type="button"
                      disabled={product.stock_quantity === 0}
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6">
                    {products.data === null ? "Loading…" : productList.length ? "No active products match your search." : "No products available."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <div className="cart-heading"><h3>Cart</h3></div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Product</th><th>Quantity</th><th>Unit Price</th><th>Subtotal</th><th>Action</th></tr>
            </thead>
            <tbody>
              {cartEntries.length ? cartEntries.map(([id, item]) => (
                <tr key={id}>
                  <td>{productList.find((product) => product.product_id === Number(id))?.product_name || "Unknown"}</td>
                  <td>{item.quantity}</td>
                  <td>{money(item.unit_price)}</td>
                  <td>{money(item.quantity * item.unit_price)}</td>
                  <td><button className="delete-btn" type="button" onClick={() => removeFromCart(id)}>Remove</button></td>
                </tr>
              )) : (
                <tr><td colSpan="5">Your cart is empty.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="cart-footer">
          <p className="form-error" role="status" aria-live="polite">{message}</p>
          <strong>Total: <span>{money(total)}</span></strong>
          <button className="primary-btn" type="button" disabled={!cartEntries.length || busy} onClick={checkout}>
            {busy ? "Completing..." : "Complete Sale"}
          </button>
        </div>
      </div>

      <div className="panel sales-detail">
        <div className="panel-heading">
          <div>
            <h3>Sale History</h3>
            <p>Read-only record of completed sale items.</p>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Sale ID</th><th>Product</th><th>Quantity</th><th>Unit Price</th><th>Discount</th><th>Subtotal</th></tr>
            </thead>
            <tbody>
              {saleItems.length ? saleItems.map((item) => (
                <tr key={`${item.sale_id}-${item.product_id}`}>
                  <td>#{item.sale_id}</td>
                  <td>{item.product_name}</td>
                  <td>{item.quantity}</td>
                  <td>{money(item.unit_price)}</td>
                  <td>{money(item.discount)}</td>
                  <td>{money(item.subtotal)}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6">
                    {items.data === null ? "Loading…" : items.data?.length ? "No sale items match your search." : "No sales yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

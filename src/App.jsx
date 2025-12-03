import React, { useEffect, useState } from "react";
import "./styles.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    sku: "",
    price: "",
    stock: "",
    category: "อาหาร",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const backendUrl = "http://localhost:3000";

  // ดึงสินค้าจาก backend
  useEffect(() => {
    fetch(`${backendUrl}/api/products`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("ไม่สามารถโหลดสินค้าจาก server");
        setLoading(false);
      });
  }, []);

  // เพิ่มสินค้าใหม่
  const addProduct = () => {
    fetch(`${backendUrl}/api/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newProduct.name,
        sku: newProduct.sku,
        price: Number(newProduct.price),
        stock: Number(newProduct.stock),
        category: newProduct.category,
      }),
    })
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.errors ? data.errors.join(", ") : "Error");
        }
        return res.json();
      })
      .then((data) => {
        setProducts([...products, data]);
        setNewProduct({
          name: "",
          sku: "",
          price: "",
          stock: "",
          category: "อาหาร",
        });
      })
      .catch((err) => alert("เพิ่มสินค้าไม่สำเร็จ: " + err.message));
  };

  // ขายสินค้า (ตัดสต็อก 1 ชิ้น)
  const sellProduct = (id) => {
    fetch(`${backendUrl}/api/products/sell`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: id, quantity: 1 }),
    })
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Error");
        }
        return res.json();
      })
      .then((updated) => {
        setProducts(products.map((p) => (p.id === updated.id ? updated : p)));
      })
      .catch((err) => alert("ขายสินค้าไม่สำเร็จ: " + err.message));
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container">
      <h1>ระบบจัดการสินค้า</h1>

      <table className="product-table">
        <thead>
          <tr>
            <th>SKU</th>
            <th>ชื่อสินค้า</th>
            <th>หมวดหมู่</th>
            <th>ราคา</th>
            <th>สต็อก</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className={p.stock === 0 ? "out-of-stock" : ""}>
              <td>{p.sku}</td>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>{p.price.toFixed(2)}</td>
              <td className={p.stock < 10 && p.stock > 0 ? "low-stock" : ""}>
                {p.stock}
              </td>
              <td>
                <button
                  disabled={p.stock <= 0}
                  onClick={() => sellProduct(p.id)}
                >
                  ขาย
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>เพิ่มสินค้าใหม่</h2>
      <div className="form-grid">
        <input
          placeholder="ชื่อสินค้า"
          value={newProduct.name}
          onChange={(e) =>
            setNewProduct({ ...newProduct, name: e.target.value })
          }
        />
        <input
          placeholder="SKU"
          value={newProduct.sku}
          onChange={(e) =>
            setNewProduct({ ...newProduct, sku: e.target.value })
          }
        />
        <input
          placeholder="ราคา"
          type="number"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({ ...newProduct, price: e.target.value })
          }
        />
        <input
          placeholder="สต็อก"
          type="number"
          value={newProduct.stock}
          onChange={(e) =>
            setNewProduct({ ...newProduct, stock: e.target.value })
          }
        />
        <select
          value={newProduct.category}
          onChange={(e) =>
            setNewProduct({ ...newProduct, category: e.target.value })
          }
        >
          <option>อาหาร</option>
          <option>เครื่องดื่ม</option>
          <option>ของใช้</option>
          <option>เสื้อผ้า</option>
        </select>
        <button onClick={addProduct}>เพิ่มสินค้า</button>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import "./styles.css";

export default function App() {
  // Mock data เริ่มต้น
  const initialProducts = [
    {
      id: 1,
      sku: "FOOD001",
      name: "ข้าวผัด",
      category: "อาหาร",
      price: 45.0,
      stock: 20,
    },
    {
      id: 2,
      sku: "DRINK001",
      name: "น้ำส้ม",
      category: "เครื่องดื่ม",
      price: 25.0,
      stock: 50,
    },
    {
      id: 3,
      sku: "USE001",
      name: "สบู่",
      category: "ของใช้",
      price: 35.0,
      stock: 0,
    },
    {
      id: 4,
      sku: "CLOTH001",
      name: "เสื้อยืด",
      category: "เสื้อผ้า",
      price: 299.0,
      stock: 5,
    },
  ];

  const [products, setProducts] = useState(initialProducts);
  const [newProduct, setNewProduct] = useState({
    name: "",
    sku: "",
    price: "",
    stock: "",
    category: "อาหาร",
  });

  // เพิ่มสินค้าใหม่
  const addProduct = () => {
    const newId = Math.max(...products.map((p) => p.id)) + 1;
    setProducts([
      ...products,
      {
        ...newProduct,
        id: newId,
        price: Number(newProduct.price),
        stock: Number(newProduct.stock),
      },
    ]);
    setNewProduct({
      name: "",
      sku: "",
      price: "",
      stock: "",
      category: "อาหาร",
    });
  };

  // ขายสินค้า
  const sellProduct = (id) => {
    setProducts(
      products.map((p) =>
        p.id === id && p.stock > 0 ? { ...p, stock: p.stock - 1 } : p
      )
    );
  };

  return (
    <div className="container">
      <h1>ระบบจัดการสินค้า (Mock Data)</h1>

      <table className="product-table">
        <thead>
          <tr>
            <th>SKU</th>
            <th>ชื่อสินค้า</th>
            <th>หมวดหมู่</th>
            <th>ราคา (฿)</th>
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
                  className="btn"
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
        <button className="btn add-btn" onClick={addProduct}>
          เพิ่มสินค้า
        </button>
      </div>
    </div>
  );
}

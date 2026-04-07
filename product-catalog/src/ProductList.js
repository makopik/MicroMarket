import React from "react";

const ProductList = ({ title }) => {
  const products = [
    { id: 1, name: "Ноутбук мощный", price: "100 000 ₽" },
    { id: 2, name: "Мышь беспроводная", price: "2 500 ₽" },
    { id: 3, name: "Монитор 4K", price: "35 000 ₽" },
  ];

  const addToCart = (product) => {
    const event = new CustomEvent("MICRO_MARKET_ADD_TO_CART", {
      detail: { id: product.id, name: product.name },
    });
    window.dispatchEvent(event);
  };

  return (
    <div
      style={{
        padding: "15px",
        backgroundColor: "#fffbe6",
        border: "2px dashed #ffe58f",
        borderRadius: "10px",
      }}
    >
      <h3 style={{ color: "#856404", marginTop: 0 }}>{title || "Каталог"}</h3>
      <div style={{ display: "grid", gap: "10px" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px",
              background: "#fff",
              border: "1px solid #f0f0f0",
            }}
          >
            <span>
              {product.name} — <b>{product.price}</b>
            </span>
            <button
              onClick={() => addToCart(product)}
              style={{
                backgroundColor: "#52c41a",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Добавить
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;

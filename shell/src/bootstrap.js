import React, { Suspense, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

const RemoteProductList = React.lazy(() => import("catalog/ProductList"));

class MicrofrontendError extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: "20px", border: "2px solid red", color: "red" }}>
          <h3>Упс! Модуль временно недоступен</h3>
          <button onClick={() => window.location.reload()}>
            Обновить страницу
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const App = () => {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const handleAdd = (event) => {
      console.log("Событие поймано в Shell:", event.detail);
      setCartCount((prev) => prev + 1);
    };

    window.addEventListener("MICRO_MARKET_ADD_TO_CART", handleAdd);
    return () =>
      window.removeEventListener("MICRO_MARKET_ADD_TO_CART", handleAdd);
  }, []);

  return (
    <BrowserRouter>
      <div
        style={{
          fontFamily: "Arial",
          padding: "20px",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #eee",
            marginBottom: "20px",
            paddingBottom: "10px",
          }}
        >
          <div>
            <Link
              to="/"
              style={{
                marginRight: "15px",
                textDecoration: "none",
                color: "blue",
              }}
            >
              🏠 Главная
            </Link>
            <Link
              to="/catalog"
              style={{ textDecoration: "none", color: "blue" }}
            >
              📦 Каталог
            </Link>
          </div>
          <div style={{ fontSize: "1.2rem" }}>
            🛒 Корзина: <b>{cartCount}</b>
          </div>
        </nav>

        <div
          style={{
            padding: "20px",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <Routes>
            <Route
              path="/"
              element={
                <div>
                  <h2>Добро пожаловать в Micro-Market!</h2>
                  <p>Это главная страница Shell-приложения.</p>
                </div>
              }
            />
            <Route
              path="/catalog/*"
              element={
                <MicrofrontendError>
                  <Suspense fallback="⏳ Загрузка модуля каталога...">
                    <RemoteProductList title="Витрина товаров (Remote)" />
                  </Suspense>
                </MicrofrontendError>
              }
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

const root = createRoot(document.getElementById("root"));
root.render(<App />);

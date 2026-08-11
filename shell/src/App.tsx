import React from "react";
import { Typography, Container, Box } from "@micro-market/shared-ui/src";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage/LoginPage";
import { AuthProvider } from "@micro-market/shared-ui/src/core/auth/AuthContext/AuthContext";
import { ProtectedRoute } from "@micro-market/shared-ui/src/core/auth/ProtectedRoute/ProtectedRoute";
import MainLayout from "@micro-market/shared-ui/src/core/layout/MainLayout";

const RemotePhotoGrid = React.lazy(() => import("gallery/PhotoGrid"));

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Container maxWidth="lg">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route element={<ProtectedRoute />} />
            <Route
              path="/"
              element={
                <MainLayout>
                  <Box>
                    <React.Suspense
                      fallback={<Typography>Загрузка галереи...</Typography>}
                    >
                      <RemotePhotoGrid />
                    </React.Suspense>
                  </Box>
                </MainLayout>
              }
            />
          </Routes>
        </Container>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;

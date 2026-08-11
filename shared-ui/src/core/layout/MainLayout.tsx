import React, { ReactNode } from "react";
import Header from "./Header/Header";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout(props: MainLayoutProps) {
  const { children } = props;
  return (
    <>
      <Header />
      {children}
    </>
  );
}

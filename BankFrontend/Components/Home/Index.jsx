import React from "react";
import HomeLayout from "../Layout/HomeLayout/Index";
import LoginPage from "./Login/Index";

export default function HomePage() {
  return (
    <>
      <HomeLayout>
        <LoginPage/>
      </HomeLayout>
    </>
  );
}

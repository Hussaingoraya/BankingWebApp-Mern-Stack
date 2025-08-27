import React from "react";
import { BrowserRouter, Routes , Route } from "react-router-dom";
import HomePage from "../Components/Home/Index";
import Dashboard from "../Components/Admin";
import NewEmployee from "../Components/Admin/NewEmployee";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/new-emp" element={<NewEmployee />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

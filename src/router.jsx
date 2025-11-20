import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import PayslipForm from "./pages/PayslipForm";
import EmployeePayslip from "./pages/EmployeePayslip";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/form" element={<PayslipForm />} />
        <Route path="/payslip" element={<EmployeePayslip />} />
      </Routes>
    </BrowserRouter>
  );
}

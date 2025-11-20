import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/* ⭐ Convert number → Indian Rupee in words */
function numberToWords(num) {
  if (!num) return "";
  num = Math.round(num);

  const a = [
    "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
    "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
    "Sixteen", "Seventeen", "Eighteen", "Nineteen",
  ];
  const b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  function inWords(n) {
    if (n < 20) return a[n];
    if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
    if (n < 1000)
      return a[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " + inWords(n % 100) : "");
    if (n < 100000)
      return inWords(Math.floor(n / 1000)) + " Thousand" + (n % 1000 ? " " + inWords(n % 1000) : "");
    if (n < 10000000)
      return inWords(Math.floor(n / 100000)) + " Lakh" + (n % 100000 ? " " + inWords(n % 100000) : "");

    return inWords(Math.floor(n / 10000000)) + " Crore" + (n % 10000000 ? " " + inWords(n % 10000000) : "");
  }

  return inWords(num);
}

export default function PayslipForm() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    empId: "",
    period: "",
    paidDays: "",
    lopDays: "",
    basic: "",
    incentive: "",
    tax: "",
  });

  const handleSubmit = () => {
    navigate("/payslip", { state: data });
  };

  // NET PAY
  const gross = Number(data.basic) + Number(data.incentive);
  const deduction = Number(data.tax);
  const netPay = gross - deduction;

  // ⭐ Amount in words
  const amountInWords =
    netPay > 0 ? `Indian Rupee ${numberToWords(netPay)} Only` : "";

  return (
    <div className="min-h-screen bg-[#f3ffe8]">

      {/* HEADER */}
      <div className="w-full flex justify-between items-center px-10 py-6 bg-white shadow-md">
        <div>
          <h1 className="text-4xl font-extrabold text-purple-800">
            VETRI IT SYSTEMS
          </h1>
          <p className="text-3xl text-gray-600 mt-1">-Employee Payslip-</p>
        </div>

        <div className="flex items-center gap-6">
          <button
            className="text-3xl font-bold text-purple-700 hover:text-purple-900"
            onClick={handleSubmit}
          >
            Generate Payslip
          </button>

          <button
            onClick={() => navigate("/")}
            className="bg-purple-800 text-white px-6 py-3 rounded-xl text-lg font-semibold hover:bg-purple-900"
          >
            Logout
          </button>
        </div>
      </div>

      {/* PAGE CONTENT */}
      <div className="p-10">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          EMPLOYEE PAYSLIP GENERATOR
        </h2>

        {/* BIG WHITE CARD */}
        <div className="max-w-6xl border border-2 mx-auto bg-white shadow-xl rounded-3xl p-10">

          {/* COMPANY TOP SECTION */}
          <div className="flex justify-between items-start">
            <img src="/logo.png" className="w-32 h-32" />

            <div className="text-right">
              <p className="text-gray-800 text-2xl">Payslip for the Month</p>
              <h2 className="text-3xl mb-1 font-bold text-gray-900">
                OCTOBER 2025
              </h2>
            </div>
          </div>

          {/* COMPANY ADDRESS */}
          <div className="mt-6">
            <h3 className="text-3xl font-bold text-gray-900">
              VETRI IT SYSTEMS PVT LTD.,
            </h3>
            <p className="text-xl text-gray-800 mt-2">
              Shanthi complex, Second floor,<br />
              Surandai, Tenkasi - 627 859 <br />
              India
            </p>
          </div>

          {/* HR LINE */}
          <div className="flex justify-center mt-8 mb-6">
            <div className="w-4/5 border-t border-gray-300"></div>
          </div>
{/* EMPLOYEE PAY SUMMARY */}
<h2 className="text-2xl font-bold text-purple-800 mt-6 mb-6">
  Employee Pay Summary<span className="text-red-600">*</span>
</h2>

{/* 2 COLUMN GRID */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-12">

  {/* LEFT SIDE */}
  <div className="space-y-8">

    {/* Employee Name */}
    <div className="flex items-center">
      <label className="text-lg font-bold text-gray-700 w-40">
        Employee Name :
      </label>
      <input
        type="text"
        value={data.name}
        onChange={(e) => setData({ ...data, name: e.target.value })}
        className="flex-1 p-3  border-4 rounded-lg bg-white "
      />
    </div>

    {/* Employee ID */}
    <div className="flex items-center">
      <label className="text-lg font-bold text-gray-700 w-40">
        Employee ID :
      </label>
      <input
        type="text"
        value={data.empId}
        onChange={(e) => setData({ ...data, empId: e.target.value })}
        className="flex-1 p-3 border-4 rounded-lg bg-white "
      />
    </div>

    {/* Pay Period */}
    <div className="flex items-center">
      <label className="text-lg font-bold text-gray-700 w-40">
        Pay Period :
      </label>
      <input
        type="text"
        value={data.period}
        onChange={(e) => setData({ ...data, period: e.target.value })}
        className="flex-1 p-3 border-4 rounded-lg bg-white "
      />
    </div>

  </div>

  {/* RIGHT SIDE */}
  <div className="space-y-8">

    {/* Paid Days */}
    <div className="flex items-center">
      <label className="text-lg font-bold text-gray-700 w-40">
        Paid Days :
      </label>
      <input
        type="text"
        value={data.paidDays}
        onChange={(e) => setData({ ...data, paidDays: e.target.value })}
        className="flex-1 p-3 border-4 rounded-lg bg-white "
      />
    </div>

    {/* Loss of Pay Days */}
    <div className="flex items-center">
      <label className="text-lg font-bold text-gray-700 w-40">
        Loss of Pay Days :
      </label>
      <input
        type="text"
        value={data.lopDays}
        onChange={(e) => setData({ ...data, lopDays: e.target.value })}
        className="flex-1 p-3 border-4 rounded-lg bg-white "
      />
    </div>

    {/* Payment Date */}
    <div className="flex items-center">
      <label className="text-lg font-bold text-gray-700 w-40">
        Payment Date :
      </label>
      <input
        type="text"
        value="Oct 15, 2025"
        readOnly
        className="flex-1 p-3 border-4 rounded-lg bg-gray-100 shadow-sm"
      />
    </div>

  </div>
</div>


          {/* HR LINE */}
          <div className="flex justify-center mt-10 mb-6">
            <div className="w-4/5 border-t border-gray-300"></div>
          </div>

          {/* INCOME DETAILS */}
          <h2 className="text-2xl font-bold text-purple-800 mt-6 mb-6">
            Income Details<span className="text-red-600">*</span>
          </h2>

          <div className="grid grid-cols-1  md:grid-cols-2 gap-10">

            {/* EARNINGS TABLE */}
            <div className="border-4 rounded-2xl overflow-hidden shadow">
              <div className="bg-[#f3ffe8] px-6 py-4 flex justify-between font-semibold text-lg rounded-t-2xl">
                <span>Earnings</span>
                <span>Amount</span>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">Basic</span>
                  <input
                    type="number"
                    value={data.basic}
                    onChange={(e) =>
                      setData({ ...data, basic: e.target.value })
                    }
                    className="w-40 p-2 border-4 rounded-md bg-white shadow-sm"
                  />
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">Incentive</span>
                  <input
                    type="number"
                    value={data.incentive}
                    onChange={(e) =>
                      setData({ ...data, incentive: e.target.value })
                    }
                    className="w-40 p-2 border-4 rounded-md bg-white shadow-sm"
                  />
                </div>
              </div>

              <div className="bg-purple-800 text-white flex justify-between px-6 py-4 text-lg font-semibold rounded-b-2xl">
                <span>Gross Earnings</span>
                <span>₹ {gross}</span>
              </div>
            </div>

            {/* DEDUCTION TABLE */}
            <div className="border-4 rounded-2xl overflow-hidden shadow">
              <div className="bg-[#f3ffe8] px-6 py-4 flex justify-between font-semibold text-lg rounded-t-2xl">
                <span>Deduction</span>
                <span>Amount</span>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">Income Tax</span>
                  <input
                    type="number"
                    value={data.tax}
                    onChange={(e) =>
                      setData({ ...data, tax: e.target.value })
                    }
                    className="w-40 p-2 border-4 rounded-md bg-white shadow-sm"
                  />
                </div>

                {/* Blank row to align height */}
                <div className="flex justify-between items-center opacity-0">
                  <span>Blank</span>
                  <input className="w-40 p-2 border-4 rounded-md" />
                </div>
              </div>

              <div className="bg-purple-800 text-white flex justify-between px-6 py-4 text-lg font-semibold rounded-b-2xl">
                <span>Total Deduction</span>
                <span>₹ {deduction}</span>
              </div>
            </div>
          </div>

          {/* HR LINE BEFORE NET PAY */}
          <div className="flex justify-center mt-10 mb-6">
            <div className="w-4/5 border-t border-gray-300"></div>
          </div>

          {/* ⭐ TOTAL NET PAYABLE BOX ⭐ */}
          <div className="bg-[#f3ffe8] flex justify-between items-center px-8 py-6 rounded-2xl shadow">

            <div>
              <h3 className="text-2xl font-extrabold text-gray-900">
                TOTAL NET PAYABLE
              </h3>
              <p className="text-lg text-gray-700 mt-1">
                Gross Earnings - Total Deduction
              </p>
            </div>

            <div className="bg-purple-800 text-white text-2xl font-bold px-8 py-3 rounded-xl">
              ₹ {netPay > 0 ? netPay.toLocaleString() : 0}
            </div>
          </div>

          {/* ⭐ AMOUNT IN WORDS ⭐ */}
          <div className="mt-6 flex justify-end">
            <p className="text-gray-700 text-right text-lg">
              <strong>Amount in words :</strong> {amountInWords || "—"}
            </p>
          </div>

          {/* HR LINE */}
          <div className="flex justify-center mt-10 mb-6">
            <div className="w-4/5 border-t border-gray-300"></div>
          </div>

          {/* SUBMIT BUTTON */}
          <div className="text-center mt-8">
            <button
              onClick={handleSubmit}
              className="bg-purple-800 text-white px-14 py-4 rounded-full text-2xl font-semibold hover:bg-purple-900 shadow-lg"
            >
              Generate Payslip
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

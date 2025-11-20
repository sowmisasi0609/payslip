import React, { useMemo, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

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

export default function EmployeePayslip() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const payslipRef = useRef();

  const sample = {
    name: "Yedidyah Cherub",
    empId: "1122334455",
    period: "Sep 1, 2025 – Sep 30, 2025",
    paidDays: "26",
    lopDays: "0",
    paymentDate: "Oct 15, 2025",
    basic: 15000,
    incentive: 1000,
    tax: 500,
    companyAddressLines: ["Shanthi complex, Second floor,", "Surandai, Tenkasi - 627 859", "India"],
    authorisedName: "Authorised Name",
  };

  const data = {
    name: state?.name ?? sample.name,
    empId: state?.empId ?? sample.empId,
    period: state?.period ?? sample.period,
    paidDays: state?.paidDays ?? sample.paidDays,
    lopDays: state?.lopDays ?? sample.lopDays,
    paymentDate: state?.paymentDate ?? sample.paymentDate,
    basic: Number(state?.basic ?? sample.basic),
    incentive: Number(state?.incentive ?? sample.incentive),
    tax: Number(state?.tax ?? sample.tax),
    companyAddressLines: sample.companyAddressLines,
    authorisedName: sample.authorisedName,
  };

  const gross = data.basic + data.incentive;
  const deduction = data.tax;
  const netPay = gross - deduction;

  const amountInWords = useMemo(() => {
    const words = numberToWords(netPay);
    return words ? `Indian Rupee ${words} Only` : "";
  }, [netPay]);

  const logoPath = "/logo.png";
  const printIcon = "/print icon.png";
  const downloadIcon = "/download icon.png";

  const handlePrint = () => window.print();

  const handleDownloadPDF = async () => {
    const input = payslipRef.current;
    const canvas = await html2canvas(input, { scale: 2 });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const width = pdf.internal.pageSize.getWidth();
    const height = (canvas.height * width) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, width, height);
    pdf.save("employee-payslip.pdf");
  };

  return (
    <div className="min-h-screen bg-[#f3ffe8] print:bg-white">

      {/* HEADER */}
      <div className="w-full flex justify-between items-center px-8 py-6 bg-white shadow-md">
        <div>
          <h1 className="text-4xl font-extrabold text-purple-800">VETRI IT SYSTEMS</h1>
          <p className="text-3xl text-gray-800 mt-1">-Employee Payslip-</p>
        </div>

        <div className="flex items-center gap-6">
          <button onClick={() => navigate("/form")} className="text-3xl font-bold text-purple-700 hover:text-purple-900">
            Generate Payslip
          </button>

          <button onClick={() => navigate("/")} className="bg-purple-800 text-white px-5 py-2 rounded-lg text-lg font-semibold hover:bg-purple-900">
            Logout
          </button>
        </div>
      </div>

      {/* TITLE + BUTTONS */}
      <div className="max-w-6xl mx-auto px-8 mt-8 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-6">EMPLOYEE PAYSLIP</h2>

        <div className="flex flex-wrap justify-center items-center gap-4">
          <button onClick={handlePrint} className="flex items-center gap-2 bg-white border px-6 py-3 rounded-xl shadow hover:shadow-md">
            <img src={printIcon} className="w-6 h-6" />
            <span className="font-medium">Print</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-2 px-6 py-3 rounded-xl shadow hover:shadow-md"
            style={{ backgroundColor: "#3C3084", color: "white" }}
          >
            <img src={downloadIcon} className="w-6 h-6" />
            <span className="font-medium">Download</span>
          </button>
        </div>
      </div>

      {/* MAIN PAYSLIP CARD */}
      <div
        ref={payslipRef}
        className="max-w-6xl mx-auto px-4 md:px-10 mt-10 mb-20 bg-white shadow-xl rounded-3xl p-6 md:p-10"
      >

        {/* TOP */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
          <div>
            <img src={logoPath} className="w-28 h-28 object-contain mb-4" />
            <h3 className="text-2xl font-extrabold text-[#3C3084]">
              VETRI IT SYSTEMS PVT LTD.,
            </h3>
            <p className="text-gray-700 mt-2 leading-relaxed">
              Shanthi complex, Second floor,<br />
              Surandai, Tenkasi - 627 859<br />
              India
            </p>
          </div>

          <div className="text-left ml-10">
            <p className="text-xl font-semibold text-[#3C3084] underline mb-4">
              Employee Statement
            </p>

            <div className="text-gray-800 text-base space-y-2">
              <div className="flex"><span className="w-40 font-semibold">Employee Name :</span>{data.name}</div>
              <div className="flex"><span className="w-40 font-semibold">Employee ID :</span>{data.empId}</div>
              <div className="flex"><span className="w-40 font-semibold">Pay Period :</span>{data.period}</div>
              <div className="flex"><span className="w-40 font-semibold">Paid Days :</span>{data.paidDays}</div>
              <div className="flex"><span className="w-40 font-semibold">Loss of Pay Days :</span>{data.lopDays}</div>
              <div className="flex"><span className="w-40 font-semibold">Payment Date :</span>{data.paymentDate}</div>
            </div>
          </div>
        </div>

        {/* HR */}
        <div className="flex justify-center my-8">
          <div className="w-11/12 border-t border-gray-300"></div>
        </div>

        {/* EARNINGS + DEDUCTIONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Earnings */}
          <div className="border rounded-xl overflow-hidden flex flex-col">
            <div className="bg-[#f3ffe8] px-6 py-3 flex justify-between font-semibold text-lg">
              <span>Earnings</span><span>Amount</span>
            </div>

            <div className="p-6 space-y-4 flex-1">
              <div className="flex justify-between">
                <span className="text-gray-700">Basic</span>
                <span className="font-semibold">₹ {data.basic.toLocaleString()}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-700">Incentive</span>
                <span className="font-semibold">₹ {data.incentive.toLocaleString()}</span>
              </div>
            </div>

            <div className="bg-purple-800 text-white px-6 py-4 flex justify-between text-lg font-semibold">
              <span>Gross Earnings</span>
              <span>₹ {gross.toLocaleString()}</span>
            </div>
          </div>

          {/* Deductions */}
          <div className="border rounded-xl overflow-hidden flex flex-col">
            <div className="bg-[#f3ffe8] px-6 py-3 flex justify-between font-semibold text-lg">
              <span>Deduction</span><span>Amount</span>
            </div>

            <div className="p-6 space-y-4 flex-1">
              <div className="flex justify-between">
                <span className="text-gray-700">Income Tax</span>
                <span className="font-semibold">₹ {data.tax.toLocaleString()}</span>
              </div>
            </div>

            <div className="bg-purple-800 text-white px-6 py-4 flex justify-between text-lg font-semibold">
              <span>Total Deduction</span>
              <span>₹ {deduction.toLocaleString()}</span>
            </div>
          </div>

        </div>

        {/* NET PAY */}
        <div className="mt-8">
          <div className="bg-[#f3ffe8] rounded-xl p-6 flex justify-between items-center">
            <div>
              <h4 className="text-2xl font-extrabold">TOTAL NET PAYABLE</h4>
              <p>Gross Earnings - Total Deduction</p>
            </div>

            <div className="bg-purple-800 text-white px-6 py-3 rounded-lg text-2xl font-bold">
              ₹ {netPay.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Words */}
        <div className="mt-6 flex justify-end">
          <p className="text-gray-700 text-right">
            <strong>Amount in words :</strong> {amountInWords}
          </p>
        </div>

        {/* HR */}
        <div className="flex justify-center my-8">
          <div className="w-11/12 border-t border-gray-300"></div>
        </div>

        {/* Acknowledgement */}
        <div className="mt-16">
          <h3 className="text-center text-lg font-bold text-[#3C3084] tracking-wide">
            ACKNOWLEDGED BY,
          </h3>

          <div className="grid grid-cols-2 gap-10 mt-10">
            <div>
              <div className="border-t-2 border-[#3C3084] w-72"></div>
              <p className="mt-4 font-semibold">{data.name}</p>
              <p className="text-sm text-gray-700">Employee, VETRI IT SYSTEMS PVT LTD.</p>
            </div>

            <div className="text-right">
              <div className="border-t-2 border-[#3C3084] w-72 ml-auto"></div>
              <p className="mt-4 font-semibold">{data.authorisedName}</p>
              <p className="text-sm text-gray-700">Managing Director, VETRI IT SYSTEMS PVT LTD.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

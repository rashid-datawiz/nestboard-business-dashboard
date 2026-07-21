import { useState } from "react";
import { exportXLSX, exportPDF } from "../utils/exporters";

// data = { kpis, orders, products } from dashboard
export default function ExportMenu({ data, range }) {
  const [open, setOpen] = useState(false);

  const doPDF = () => {
    exportPDF({
      title: `NestBoard Report (${range.from} → ${range.to})`,
      columns: ["Order", "Customer", "Date", "Amount", "Status"],
      rows: data.orders.map(o => [o.ref, o.customer, o.date, `$${o.amount}`, o.status]),
      filename: `nestboard-report-${range.from}.pdf`,
    });
    setOpen(false);
  };

  const doXLSX = () => {
    // multi-sheet workbook: KPIs + Orders + Products
    const flatKpis = data.kpis.map(k => ({ Metric: k.label, Value: k.value, "Change %": k.change }));
    exportXLSX(
      [...data.orders.map(o => ({ Order:o.ref, Customer:o.customer, Date:o.date, Amount:o.amount, Status:o.status }))],
      `nestboard-orders-${range.from}.xlsx`, "Orders"
    );
    // Also drop a KPI file (optional second export)
    exportXLSX(flatKpis, `nestboard-kpis-${range.from}.xlsx`, "KPIs");
    setOpen(false);
  };

  return (
    <div className="dp-wrap">
      <button className="btn primary" onClick={() => setOpen(!open)}>⬇ Export ▾</button>
      {open && (
        <div className="dp-panel">
          <button className="menu-item" onClick={doPDF}>📄 Export as PDF</button>
          <button className="menu-item" onClick={doXLSX}>📊 Export as XLSX</button>
        </div>
      )}
    </div>
  );
}
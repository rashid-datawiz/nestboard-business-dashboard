import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

// Generic: export an array of objects to XLSX
export function exportXLSX(rows, filename = "export.xlsx", sheet = "Data") {
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheet);
  XLSX.writeFile(wb, filename);
}

// Generic: export a table to PDF
export function exportPDF({ title, columns, rows, filename = "export.pdf" }) {
  const doc = new jsPDF();
  doc.setFontSize(16); doc.text(title, 14, 18);
  doc.setFontSize(10); doc.setTextColor(120);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 25);
  autoTable(doc, {
    startY: 32,
    head: [columns],
    body: rows,
    headStyles: { fillColor: [59, 91, 219] },
    styles: { fontSize: 9 },
  });
  doc.save(filename);
}
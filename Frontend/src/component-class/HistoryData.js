import React from 'react';
import { jsPDF } from 'jspdf';

export default function HistoryData(props) {

  const handleDownloadPDF = () => {
    const doc = new jsPDF();

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Out Pass", 60, 20);

    // Line
    doc.setDrawColor(0);
    doc.setLineWidth(0.5);
    doc.line(20, 25, 190, 25);

    // Leave details
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 40);
    doc.text(`Application No: ${props.serial}`, 20, 50);
    doc.text(`Permission Type: ${props.leavetype}`, 20, 60);
    doc.text(`Reason: ${props.reason}`, 20, 70);
    doc.text(`Start Date: ${props.dateapplied}`, 20, 80);
    doc.text(`No. of Days: ${props.noofdays}`, 20, 90);
    doc.text(`Status: Approved`, 20, 100);

    // Approval text
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 128, 0);
    doc.text("Out Pass Approved.", 20, 115);


    doc.save(`OutPass_${props.serial}.pdf`);
  };

  const displayStatus = props.status
    ? "Pending"
    : (props.reject ? "Approved" : "Rejected");

  return (
    <tr
      key={props.serial}
      className={`table-${(props.status ? "warning" : (props.reject ? "success" : "danger"))}`}
    >
      <td><strong>{props.serial}</strong></td>
      <td>{props.leavetype}</td>
      <td className='text-truncate' style={{ maxWidth: 150 }}>{props.reason}</td>
      <td>{props.dateapplied}</td>
      <td>{props.noofdays}</td>
      <td>
        {displayStatus}
        {displayStatus === "Approved" && (
          <button
            className="btn btn-sm btn-success ms-2"
            onClick={handleDownloadPDF}
          >
            Download PDF
          </button>
        )}
      </td>
    </tr>
  );
}

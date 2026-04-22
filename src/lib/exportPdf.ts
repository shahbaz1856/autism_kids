import jsPDF from "jspdf";
import { ScreeningResult } from "@/context/ScreeningContext";

const buildPDF = (result: ScreeningResult): jsPDF => {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const w = doc.internal.pageSize.getWidth();
  const margin = 20;
  let y = 25;

  // Header
  doc.setFillColor(45, 166, 153); // primary teal
  doc.rect(0, 0, w, 40, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("ASD Screening Report", margin, y);
  y += 10;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(
    `Generated: ${result.timestamp.toLocaleDateString()} at ${result.timestamp.toLocaleTimeString()}`,
    margin,
    y
  );
  y = 52;

  // Severity badge
  doc.setTextColor(40, 40, 40);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Severity Classification", margin, y);
  y += 10;

  const severityColors: Record<string, [number, number, number]> = {
    Normal: [34, 197, 94],
    Mild: [250, 204, 21],
    Moderate: [249, 115, 22],
    Severe: [239, 68, 68],
  };
  const color = severityColors[result.severity] ?? [100, 100, 100];

  doc.setFillColor(...color);
  doc.roundedRect(margin, y, 50, 14, 3, 3, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");
  doc.text(result.severity, margin + 25, y + 9.5, { align: "center" });
  y += 24;

  // Overall score
  doc.setTextColor(40, 40, 40);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text(`Overall Score: ${result.overallScore}/100`, margin, y);
  y += 14;

  // Score breakdown table
  doc.setFontSize(14);
  doc.text("Score Breakdown", margin, y);
  y += 8;

  const scores = [
    { label: "Facial Analysis (MobileNetV2)", value: result.facialScore },
    { label: "Behavioral Questionnaire (ADOS-based)", value: result.behavioralScore },
    { label: "Overall (40% facial + 60% behavioral)", value: result.overallScore },
  ];

  // Table header
  doc.setFillColor(240, 240, 240);
  doc.rect(margin, y, w - margin * 2, 10, "F");
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(60, 60, 60);
  doc.text("Metric", margin + 4, y + 7);
  doc.text("Score", w - margin - 20, y + 7, { align: "center" });
  y += 10;

  doc.setFont("helvetica", "normal");
  scores.forEach((s) => {
    doc.setDrawColor(220, 220, 220);
    doc.line(margin, y, w - margin, y);
    doc.setTextColor(40, 40, 40);
    doc.text(s.label, margin + 4, y + 7);
    doc.text(`${s.value}%`, w - margin - 20, y + 7, { align: "center" });
    y += 10;
  });
  doc.line(margin, y, w - margin, y);
  y += 12;

  // Guidance
  const guidanceMap: Record<string, string> = {
    Normal: "No significant indicators of ASD were detected. Continue monitoring developmental milestones. Regular pediatric check-ups are recommended.",
    Mild: "Some mild indicators were detected that may warrant further observation. Consider scheduling a follow-up with a developmental pediatrician.",
    Moderate: "Moderate indicators suggest further professional evaluation is recommended. Consult with a qualified specialist for a thorough diagnostic assessment.",
    Severe: "Significant indicators were detected. Please seek a comprehensive diagnostic evaluation from a certified professional as soon as possible.",
  };

  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Recommended Next Steps", margin, y);
  y += 8;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  const guidance = guidanceMap[result.severity] ?? "";
  const lines = doc.splitTextToSize(guidance, w - margin * 2);
  doc.text(lines, margin, y);
  y += lines.length * 5 + 10;

  // Disclaimer
  doc.setFillColor(255, 248, 230);
  doc.roundedRect(margin, y, w - margin * 2, 22, 2, 2, "F");
  doc.setFontSize(8);
  doc.setTextColor(120, 100, 50);
  doc.setFont("helvetica", "bold");
  doc.text("⚠ Disclaimer", margin + 4, y + 6);
  doc.setFont("helvetica", "normal");
  const disclaimer = doc.splitTextToSize(
    "This is a research screening tool and not a certified diagnostic instrument. Results should not replace professional medical evaluation. Always consult qualified healthcare professionals for official evaluation.",
    w - margin * 2 - 8
  );
  doc.text(disclaimer, margin + 4, y + 12);

  // Footer
  const pageH = doc.internal.pageSize.getHeight();
  doc.setFontSize(8);
  doc.setTextColor(160, 160, 160);
  doc.text("ASD Early Screening App • Research Use Only", w / 2, pageH - 10, {
    align: "center",
  });

  return doc;
};

export const exportResultAsPDF = (result: ScreeningResult) => {
  const doc = buildPDF(result);
  doc.save(`ASD-Screening-Report-${result.timestamp.toISOString().slice(0, 10)}.pdf`);
};

export const shareResultAsPDF = async (result: ScreeningResult) => {
  const doc = buildPDF(result);
  const filename = `ASD-Screening-Report-${result.timestamp.toISOString().slice(0, 10)}.pdf`;
  const blob = doc.output("blob");
  const file = new File([blob], filename, { type: "application/pdf" });

  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({
        title: "ASD Screening Report",
        text: `ASD Screening Result: ${result.severity} (Score: ${result.overallScore}/100)`,
        files: [file],
      });
      return;
    } catch (err) {
      if ((err as DOMException)?.name === "AbortError") return;
    }
  }

  const subject = encodeURIComponent("ASD Screening Report");
  const body = encodeURIComponent(
    `ASD Early Screening Report\n` +
    `Date: ${result.timestamp.toLocaleDateString()}\n` +
    `Severity: ${result.severity}\n` +
    `Overall Score: ${result.overallScore}/100\n` +
    `Facial Score: ${result.facialScore}%\n` +
    `Behavioral Score: ${result.behavioralScore}%\n\n` +
    `Note: This is a research screening tool, not a clinical diagnosis.`
  );
  window.open(`mailto:?subject=${subject}&body=${body}`, "_blank");
};

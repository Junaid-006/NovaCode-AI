
import jsPDF from "jspdf";
import { CodeReview, Language } from "@/types/review";

interface ReportOptions {
  language: Language;
  code: string;
  review: CodeReview;
  createdAt?: string;
}

export function generateReviewReport({
  language,
  code,
  review,
  createdAt,
}: ReportOptions) {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;

  let y = 20;

  const colors = {
    navy: [19, 24, 40] as [number, number, number],
    purple: [126, 119, 255] as [number, number, number],
    text: [45, 52, 70] as [number, number, number],
    muted: [115, 125, 145] as [number, number, number],
    light: [240, 242, 248] as [number, number, number],
  };

  function addPageIfNeeded(requiredHeight: number) {
    if (y + requiredHeight > pageHeight - 20) {
      pdf.addPage();
      y = 20;
    }
  }

  function addSectionTitle(title: string) {
    addPageIfNeeded(15);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(13);
    pdf.setTextColor(...colors.purple);
    pdf.text(title, margin, y);
    y += 9;
  }

  function addParagraph(text: string, fontSize = 10) {
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(fontSize);
    pdf.setTextColor(...colors.text);

    const lines = pdf.splitTextToSize(text, contentWidth);

    for (const line of lines) {
      addPageIfNeeded(6);
      pdf.text(line, margin, y);
      y += 5;
    }

    y += 3;
  }

  function addCodeBlock(source: string) {
    const lines = pdf.splitTextToSize(source || "No code provided.", contentWidth - 12);
    const lineHeight = 4.5;
    const maxLinesPerPage = Math.floor((pageHeight - 45) / lineHeight);

    for (let index = 0; index < lines.length; index += maxLinesPerPage) {
      const chunk = lines.slice(index, index + maxLinesPerPage);
      const blockHeight = chunk.length * lineHeight + 12;

      addPageIfNeeded(blockHeight);

      pdf.setFillColor(...colors.light);
      pdf.roundedRect(margin, y - 5, contentWidth, blockHeight, 2, 2, "F");

      pdf.setFont("courier", "normal");
      pdf.setFontSize(8);
      pdf.setTextColor(...colors.text);

      chunk.forEach((line: string) => {
        pdf.text(line, margin + 6, y);
        y += lineHeight;
      });

      y += 10;
    }
  }

  // Header
  pdf.setFillColor(...colors.navy);
  pdf.rect(0, 0, pageWidth, 48, "F");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(21);
  pdf.setTextColor(255, 255, 255);
  pdf.text("NovaCode AI", margin, 22);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(190, 198, 220);
  pdf.text("AI-POWERED CODE REVIEW REPORT", margin, 31);

  pdf.setFontSize(8);
  pdf.text(
    `Generated: ${new Date(createdAt || Date.now()).toLocaleString()}`,
    margin,
    40
  );

  y = 61;

  // Overview
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(16);
  pdf.setTextColor(...colors.text);
  pdf.text("Review Overview", margin, y);
  y += 12;

  pdf.setFontSize(10);
  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(...colors.muted);
  pdf.text(`Programming Language: ${language.toUpperCase()}`, margin, y);
  y += 8;

  // Score
  pdf.setFillColor(...colors.light);
  pdf.roundedRect(margin, y, contentWidth, 25, 3, 3, "F");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);
  pdf.setTextColor(...colors.purple);
  pdf.text(`${review.score}/100`, margin + 7, y + 11);

  pdf.setFontSize(8);
  pdf.setTextColor(...colors.muted);
  pdf.text("CODE QUALITY SCORE", margin + 7, y + 18);

  pdf.setFontSize(10);
  pdf.setTextColor(...colors.text);
  pdf.text(
    `Issues detected: ${review.issues.length}`,
    margin + 65,
    y + 14
  );

  y += 36;

  addSectionTitle("Executive Summary");
  addParagraph(review.summary);

  // Issues
  addSectionTitle("Detected Issues");

  if (review.issues.length === 0) {
    addParagraph("No issues were identified in this review.");
  } else {
    review.issues.forEach((issue, index) => {
      addPageIfNeeded(35);

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(10);
      pdf.setTextColor(...colors.text);
      pdf.text(`${index + 1}. ${issue.title}`, margin, y);
      y += 6;

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(8);
      pdf.setTextColor(
        issue.severity === "high" ? 220 : issue.severity === "medium" ? 190 : 120,
        issue.severity === "high" ? 65 : issue.severity === "medium" ? 125 : 145,
        95
      );
      pdf.text(
        `${issue.severity.toUpperCase()} SEVERITY  |  LINE ${issue.line}`,
        margin,
        y
      );
      y += 6;

      addParagraph(issue.description, 9);

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(9);
      pdf.setTextColor(...colors.purple);
      pdf.text("Suggested fix:", margin, y);
      y += 5;

      addParagraph(issue.suggestion, 9);
    });
  }

  // Strengths
  addSectionTitle("Code Strengths");

  if (review.strengths.length === 0) {
    addParagraph("No strengths were provided.");
  } else {
    review.strengths.forEach((strength) => {
      addParagraph(`• ${strength}`, 9);
    });
  }

  // Complexity
  addSectionTitle("Complexity Analysis");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);
  pdf.setTextColor(...colors.text);
  pdf.text(`Time Complexity: ${review.complexity.time}`, margin, y);
  y += 7;

  pdf.text(`Space Complexity: ${review.complexity.space}`, margin, y);
  y += 8;

  addParagraph(review.complexity.explanation, 9);

  // Improved code
  addSectionTitle("Improved Code");
  addCodeBlock(review.improvedCode);

  // Original code
  addSectionTitle("Original Submitted Code");
  addCodeBlock(code);

  // Footer
  const totalPages = pdf.getNumberOfPages();

  for (let page = 1; page <= totalPages; page++) {
    pdf.setPage(page);
    pdf.setDrawColor(220, 224, 235);
    pdf.line(margin, pageHeight - 13, pageWidth - margin, pageHeight - 13);

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.setTextColor(...colors.muted);

    pdf.text("Generated by NovaCode AI", margin, pageHeight - 8);
    pdf.text(
      `Page ${page} of ${totalPages}`,
      pageWidth - margin,
      pageHeight - 8,
      { align: "right" }
    );
  }

  const filename = `NovaCode_AI_Report_${language}_${Date.now()}.pdf`;

  pdf.save(filename);
}

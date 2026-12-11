import { jsPDF } from "jspdf";
import type {
  MealEntry,
  ScreeningResult,
  SymptomEntry,
  User,
} from "../context/AuthContext";
import { formatIndonesianDate, getLocalDateKey } from "./date";

export interface MedicineReportEntry {
  id: number;
  name: string;
  time: string;
  frequency: string;
  active: boolean;
}

interface PatientReportData {
  user: User;
  screenings: ScreeningResult[];
  symptoms: SymptomEntry[];
  meals: MealEntry[];
  medicines: MedicineReportEntry[];
}

const CATEGORY_LABELS: Record<MealEntry["category"], string> = {
  breakfast: "Sarapan",
  lunch: "Makan siang",
  dinner: "Makan malam",
  snack: "Camilan",
};

function getPlan(risk?: ScreeningResult["risk"]) {
  if (risk === "Tinggi") {
    return "Segera konsultasi dengan dokter untuk pemeriksaan dan penanganan lebih lanjut.";
  }
  if (risk === "Sedang") {
    return "Konsultasi dengan dokter dan lanjutkan pemantauan gejala serta pola makan.";
  }
  if (risk === "Rendah") {
    return "Pertahankan pola hidup sehat dan lakukan skrining ulang bila keluhan meningkat.";
  }
  return "Lanjutkan pencatatan gejala, pola makan, dan kepatuhan terhadap jadwal obat.";
}

export function exportPatientReportPdf({
  user,
  screenings,
  symptoms,
  meals,
  medicines,
}: PatientReportData) {
  const document = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = document.internal.pageSize.getWidth();
  const pageHeight = document.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  const ensureSpace = (height: number) => {
    if (y + height > pageHeight - 18) {
      document.addPage();
      y = 18;
    }
  };

  const addText = (
    text: string,
    options: { size?: number; bold?: boolean; color?: [number, number, number] } = {},
  ) => {
    document.setFont("helvetica", options.bold ? "bold" : "normal");
    document.setFontSize(options.size ?? 10);
    document.setTextColor(...(options.color ?? [55, 65, 81]));
    const lines = document.splitTextToSize(text, contentWidth);
    const lineHeight = (options.size ?? 10) * 0.45;
    ensureSpace(lines.length * lineHeight + 2);
    document.text(lines, margin, y);
    y += lines.length * lineHeight + 2;
  };

  const addSectionTitle = (title: string) => {
    ensureSpace(14);
    y += 3;
    document.setFillColor(224, 242, 254);
    document.roundedRect(margin, y, contentWidth, 10, 2, 2, "F");
    document.setFont("helvetica", "bold");
    document.setFontSize(12);
    document.setTextColor(8, 145, 178);
    document.text(title, margin + 4, y + 6.5);
    y += 14;
  };

  const addLabelValue = (label: string, value: string) => {
    ensureSpace(7);
    document.setFont("helvetica", "bold");
    document.setFontSize(9);
    document.setTextColor(31, 41, 55);
    document.text(`${label}:`, margin, y);
    document.setFont("helvetica", "normal");
    const valueLines = document.splitTextToSize(value || "-", contentWidth - 34);
    document.text(valueLines, margin + 34, y);
    y += Math.max(5, valueLines.length * 4);
  };

  const addTable = (headers: string[], rows: string[][], widths: number[]) => {
    const drawHeader = () => {
      ensureSpace(9);
      document.setFillColor(8, 145, 178);
      document.rect(margin, y, contentWidth, 8, "F");
      document.setFont("helvetica", "bold");
      document.setFontSize(8);
      document.setTextColor(255, 255, 255);
      let x = margin;
      headers.forEach((header, index) => {
        document.text(header, x + 2, y + 5.3);
        x += widths[index];
      });
      y += 8;
    };

    drawHeader();
    rows.forEach((row, rowIndex) => {
      const cells = row.map((cell, index) =>
        document.splitTextToSize(cell || "-", widths[index] - 4),
      );
      const rowHeight = Math.max(8, ...cells.map((cell) => cell.length * 3.6 + 3));
      if (y + rowHeight > pageHeight - 18) {
        document.addPage();
        y = 18;
        drawHeader();
      }

      if (rowIndex % 2 === 0) {
        document.setFillColor(248, 250, 252);
        document.rect(margin, y, contentWidth, rowHeight, "F");
      }
      document.setDrawColor(226, 232, 240);
      document.rect(margin, y, contentWidth, rowHeight);
      document.setFont("helvetica", "normal");
      document.setFontSize(8);
      document.setTextColor(55, 65, 81);
      let x = margin;
      cells.forEach((cell, index) => {
        document.text(cell, x + 2, y + 4.5);
        x += widths[index];
      });
      y += rowHeight;
    });
    y += 3;
  };

  document.setFillColor(8, 145, 178);
  document.rect(0, 0, pageWidth, 34, "F");
  document.setFont("helvetica", "bold");
  document.setFontSize(20);
  document.setTextColor(255, 255, 255);
  document.text("Laporan Kesehatan GerdMobile", margin, 16);
  document.setFont("helvetica", "normal");
  document.setFontSize(9);
  document.text(`Diekspor pada ${formatIndonesianDate(getLocalDateKey())}`, margin, 24);
  y = 42;

  addSectionTitle("Identitas Pasien");
  addLabelValue("Nama", user.name);
  addLabelValue("Email", user.email);
  addLabelValue("No. HP", user.phone || "-");
  addLabelValue("Tanggal lahir", user.birthDate ? formatIndonesianDate(user.birthDate) : "-");
  addLabelValue("Jenis kelamin", user.gender);
  addLabelValue(
    "Riwayat penyakit",
    user.medicalHistory.length ? user.medicalHistory.join(", ") : "Tidak ada",
  );

  addSectionTitle("CPPT - Catatan Perkembangan Pasien Terintegrasi");
  addText(
    "Ringkasan S/O/A/P ini dibuat otomatis dari data yang dicatat pasien dan belum divalidasi oleh tenaga kesehatan.",
    { size: 8, color: [100, 116, 139] },
  );

  const cpptDates = Array.from(
    new Set([
      ...screenings.map((item) => item.date),
      ...symptoms.map((item) => item.date),
      ...meals.map((item) => item.date),
    ]),
  ).sort((a, b) => b.localeCompare(a));

  if (cpptDates.length === 0) {
    addText("Belum ada data untuk membentuk CPPT.");
  } else {
    cpptDates.forEach((date) => {
      const daySymptoms = symptoms.filter((item) => item.date === date);
      const dayScreenings = screenings.filter((item) => item.date === date);
      const dayMeals = meals.filter((item) => item.date === date);
      const latestDayScreening = dayScreenings.at(-1);

      ensureSpace(30);
      addText(formatIndonesianDate(date), { size: 10, bold: true, color: [8, 145, 178] });
      addLabelValue(
        "S (Subjektif)",
        daySymptoms.length
          ? daySymptoms
              .map((item) => `${item.notes || item.symptoms.join(", ")} (skala ${item.severity}/10)`)
              .join("; ")
          : "Tidak ada keluhan yang dicatat.",
      );
      addLabelValue(
        "O (Objektif)",
        [
          latestDayScreening
            ? `Skor GERD-Q ${latestDayScreening.score}, risiko ${latestDayScreening.risk}`
            : "Belum ada hasil skrining",
          dayMeals.length
            ? `${dayMeals.length} catatan makan (${dayMeals.filter((item) => item.isGERDFriendly).length} ramah GERD)`
            : "Belum ada catatan makan",
        ].join("; "),
      );
      addLabelValue(
        "A (Asesmen)",
        latestDayScreening
          ? `Hasil skrining menunjukkan risiko GERD ${latestDayScreening.risk.toLowerCase()}.`
          : "Belum dapat ditentukan dari data skrining.",
      );
      addLabelValue("P (Rencana)", getPlan(latestDayScreening?.risk));
      y += 2;
    });
  }

  addSectionTitle("Riwayat Skrining GERD-Q");
  if (screenings.length) {
    addTable(
      ["Tanggal", "Skor", "Risiko"],
      [...screenings]
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((item) => [formatIndonesianDate(item.date), String(item.score), item.risk]),
      [86, 40, 52],
    );
  } else {
    addText("Belum ada riwayat skrining.");
  }

  addSectionTitle("Riwayat dan Jadwal Obat");
  if (medicines.length) {
    addTable(
      ["Nama obat", "Jam", "Frekuensi", "Status"],
      medicines.map((item) => [
        item.name,
        item.time,
        item.frequency,
        item.active ? "Aktif" : "Nonaktif",
      ]),
      [56, 28, 54, 40],
    );
  } else {
    addText("Belum ada jadwal obat.");
  }

  addSectionTitle("Riwayat Pola Makan");
  if (meals.length) {
    addTable(
      ["Tanggal / Jam", "Kategori", "Makanan", "Status GERD"],
      [...meals]
        .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`))
        .map((item) => [
          `${formatIndonesianDate(item.date)}\n${item.time}`,
          CATEGORY_LABELS[item.category],
          item.notes ? `${item.foodName} - ${item.notes}` : item.foodName,
          item.isGERDFriendly ? "Aman" : "Pantangan",
        ]),
      [48, 38, 58, 34],
    );
  } else {
    addText("Belum ada riwayat pola makan.");
  }

  const totalPages = document.getNumberOfPages();
  for (let page = 1; page <= totalPages; page += 1) {
    document.setPage(page);
    document.setFont("helvetica", "normal");
    document.setFontSize(8);
    document.setTextColor(100, 116, 139);
    document.text(
      `GerdMobile | Halaman ${page} dari ${totalPages}`,
      pageWidth / 2,
      pageHeight - 8,
      { align: "center" },
    );
  }

  const safeName = user.name.trim().replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "");
  document.save(`laporan-gerdmobile-${safeName || "pasien"}-${getLocalDateKey()}.pdf`);
}

import { jsPDF } from "jspdf";
import { CareSchedule } from "../engine/scheduleEngine";

export function exportPlantCarePdf(schedule: CareSchedule) {
const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
const { plant } = schedule;

// 1. Header Banner
doc.setFillColor(20, 83, 45); // Deep Botanical Green
doc.rect(0, 0, 210, 38, "F");
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(19);
doc.text("PLANT CARE & WATERING CALENDAR", 15, 18);
doc.setFont("helvetica", "normal");
doc.setFontSize(10);
doc.text(
`${plant.category.toUpperCase()} • ${plant.scientificName.toUpperCase()}`,
15,
27
);

// 2. Plant Profile & Room Match Card
doc.setFillColor(243, 244, 246);
doc.roundedRect(15, 45, 180, 42, 3, 3, "F");

doc.setTextColor(20, 83, 45);
doc.setFont("helvetica", "bold");
doc.setFontSize(14);
doc.text(plant.name, 20, 55);

doc.setTextColor(55, 65, 81);
doc.setFont("helvetica", "normal");
doc.setFontSize(10);
doc.text(`Light Match: ${schedule.lightCompatibility}`, 20, 63);
doc.text(
`Humidity: ${plant.humidityPreference} • Pet Safety: ${
plant.petSafe ? "Pet-Friendly (Non-Toxic)" : "Toxic to Pets (Keep Out of Reach)"
}`,
20,
70
);
doc.text(`Ideal Soil Mix: ${plant.soilMix}`, 20, 77);

// 3. Three Key Care Milestone Cards
const cards = [
{
title: `WATER EVERY ${schedule.wateringIntervalDays} DAYS`,
value: `Next: ${schedule.nextWaterDate}`,
color: [30, 64, 175] as [number, number, number]
},
{
title: "NEXT FERTILIZER",
value: schedule.nextFertilizeDate,
color: [22, 101, 52] as [number, number, number]
},
{
title: "NEXT REPOT CHECK",
value: schedule.nextRepotDate,
color: [180, 83, 9] as [number, number, number]
}
];

cards.forEach((c, i) => {
const x = 15 + i * 62;
doc.setFillColor(...c.color);
doc.roundedRect(x, 94, 56, 28, 2, 2, "F");
doc.setFillColor(255, 255, 255);
doc.rect(x + 0.5, 101, 55, 20.5, "F");

doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(8);
doc.text(c.title, x + 3, 99);

doc.setTextColor(17, 24, 39);
doc.setFontSize(9.5);
doc.text(doc.splitTextToSize(c.value, 50), x + 3, 108);
});

// 4. Upcoming Care Checklist Table
doc.setTextColor(20, 83, 45);
doc.setFont("helvetica", "bold");
doc.setFontSize(12);
doc.text("Upcoming Action Schedule", 15, 134);

let rowY = 140;
schedule.upcomingTasks.forEach((item, idx) => {
doc.setFillColor(idx % 2 === 0 ? 249 : 243, 250, 251);
doc.rect(15, rowY - 4, 180, 10, "F");

doc.setTextColor(20, 83, 45);
doc.setFont("helvetica", "bold");
doc.setFontSize(9.5);
doc.text(item.dayLabel, 18, rowY + 2);

doc.setTextColor(31, 41, 55);
doc.setFont("helvetica", "normal");
doc.text(item.task, 62, rowY + 2);
rowY += 11;
});

// 5. Tailored Care Advice & Companion Plants Box
const boxY = rowY + 6;
doc.setFillColor(220, 252, 231);
doc.roundedRect(15, boxY, 180, 52, 3, 3, "F");

doc.setTextColor(20, 83, 45);
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text("Care Guide & Companion Plants", 20, boxY + 9);

doc.setTextColor(31, 41, 55);
doc.setFont("helvetica", "normal");
doc.setFontSize(10);
const advice = `${schedule.tailoredSummary}\n\nGreat Companion Plants: ${plant.companions.join(", ")}`;
doc.text(doc.splitTextToSize(advice, 170), 20, boxY + 17);

// Footer
doc.setTextColor(107, 114, 128);
doc.setFontSize(8.5);
doc.text(
`Generated on ${new Date().toLocaleDateString()} • Botanical Care & Garden Companion`,
15,
282
);

const safeFilename = `${plant.name}_Care_Calendar.pdf`.replace(/[^a-zA-Z0-9_]/g, "_");
doc.save(safeFilename);
}

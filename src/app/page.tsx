"use client";

import React, { useState, useMemo, useEffect } from "react";
import { GLOBAL_PLANTS, LightRequirement, PlantCategory } from "@/lib/data/globalPlants";
import { buildPlantCareSchedule, SeasonMode } from "@/lib/engine/scheduleEngine";
import { exportPlantCarePdf } from "@/lib/pdf/generatePlantPdf";
import {
Sprout,
Download,
Sun,
Droplets,
Calendar,
PlusCircle,
ShieldCheck,
AlertTriangle,
CheckCircle2,
Search
} from "lucide-react";

type FilterTab = "ALL" | PlantCategory | "PET_SAFE";
type PotMaterial = "standard" | "terracotta";

interface TrackedPlant {
id: string;
nickname: string;
plantName: string;
potMaterial: PotMaterial;
nextWaterDate: string;
}

export default function PlantCareDashboard() {
const [activeFilter, setActiveFilter] = useState<FilterTab>("ALL");
const [searchTerm, setSearchTerm] = useState("");
const [selectedPlantId, setSelectedPlantId] = useState("monstera");
const [roomLight, setRoomLight] = useState<LightRequirement>("Bright Indirect Light");
const [seasonMode, setSeasonMode] = useState<SeasonMode>("active");
const [potMaterial, setPotMaterial] = useState<PotMaterial>("standard");
const [nickname, setNickname] = useState("");
const [trackedPlants, setTrackedPlants] = useState<TrackedPlant[]>([]);
const [today, setToday] = useState<Date | null>(null);

useEffect(() => {
setToday(new Date());
}, []);

// Filter plants for easy customer browsing
const filteredPlants = useMemo(() => {
return Object.values(GLOBAL_PLANTS).filter((plant) => {
const matchesTab =
activeFilter === "ALL"
? true
: activeFilter === "PET_SAFE"
? plant.petSafe
: plant.category === activeFilter;

const q = searchTerm.toLowerCase().trim();
const matchesSearch =
!q ||
plant.name.toLowerCase().includes(q) ||
plant.scientificName.toLowerCase().includes(q) ||
plant.lightNeeded.toLowerCase().includes(q);

return matchesTab && matchesSearch;
});
}, [activeFilter, searchTerm]);

// Ensure selected plant stays valid when filtering
const activePlant = useMemo(() => {
const found = filteredPlants.find((p) => p.id === selectedPlantId);
return found || filteredPlants[0] || GLOBAL_PLANTS.monstera;
}, [filteredPlants, selectedPlantId]);

// Build care schedule + adjust for Terracotta vs. Standard pot
const schedule = useMemo(() => {
const base = buildPlantCareSchedule(
activePlant,
roomLight,
seasonMode,
today || new Date(2026, 0, 1)
);
if (potMaterial === "terracotta") {
const adjustedDays = Math.max(2, Math.round(base.wateringIntervalDays * 0.75));
const nextWater = new Date();
nextWater.setDate(nextWater.getDate() + adjustedDays);
const formattedWater = nextWater.toLocaleDateString("en-US", {
weekday: "short",
month: "short",
day: "numeric",
year: "numeric"
});

return {
...base,
wateringIntervalDays: adjustedDays,
nextWaterDate: formattedWater,
tailoredSummary: `[Terracotta Pot Adjustment: Porous clay wicks moisture faster, watering tightened to every ${adjustedDays} days] ${base.tailoredSummary}`
};
}
return base;
}, [activePlant, roomLight, seasonMode, potMaterial]);

function handleAddPlant() {
setTrackedPlants((prev) => [
{
id: crypto.randomUUID(),
nickname: nickname.trim() || schedule.plant.name,
plantName: schedule.plant.name,
potMaterial,
nextWaterDate: schedule.nextWaterDate
},
...prev
]);
setNickname("");
}

return (
<main className="min-h-screen bg-stone-50 p-5 md:p-10 text-stone-900">
<div className="max-w-5xl mx-auto space-y-6">
{/* Header */}
<header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-stone-200 pb-6">
<div>
<h1 className="text-3xl font-bold text-emerald-950 flex items-center gap-2">
<Sprout className="text-emerald-600 w-8 h-8" /> Potted &amp; Patio Plant Care Planner
</h1>
<p className="text-stone-600 text-sm mt-1">
Personalized watering, pot-drainage, light &amp; pet-safety schedules for indoor and patio plants.
</p>
</div>

<button
onClick={() => exportPlantCarePdf(schedule)}
className="flex items-center justify-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white px-5 py-3 rounded-xl font-semibold shadow-sm cursor-pointer transition"
>
<Download className="w-4 h-4" /> Download Care PDF
</button>
</header>

{/* Customer Browse & Filter Bar */}
<section className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-4">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
{/* Category & Lifestyle Filter Pills */}
<div className="flex flex-wrap gap-2">
{(
[
{ id: "ALL", label: "All Plants (15)" },
{ id: "Indoor Houseplant", label: "Indoor Houseplants" },
{ id: "Balcony & Patio", label: "Balcony & Patio" },
{ id: "PET_SAFE", label: "🐾 Pet-Safe Only" }
] as { id: FilterTab; label: string }[]
).map((tab) => (
<button
key={tab.id}
onClick={() => setActiveFilter(tab.id)}
className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${
activeFilter === tab.id
? "bg-emerald-800 text-white"
: "bg-stone-100 text-stone-700 hover:bg-stone-200"
}`}
>
{tab.label}
</button>
))}
</div>

{/* Quick Plant Search */}
<div className="relative w-full sm:w-64">
<Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
<input
type="text"
value={searchTerm}
onChange={(e) => setSearchTerm(e.target.value)}
placeholder="Search plant or light..."
className="w-full border border-stone-300 rounded-lg pl-9 pr-3 py-1.5 text-sm"
/>
</div>
</div>

{/* 4-Column Tailored Setup Controls */}
<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
<div>
<label className="block text-xs font-bold uppercase text-stone-500 mb-1">
1. Select Plant ({filteredPlants.length})
</label>
<select
value={activePlant.id}
onChange={(e) => setSelectedPlantId(e.target.value)}
className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm bg-white font-medium"
>
{filteredPlants.map((p) => (
<option key={p.id} value={p.id}>
{p.name}
</option>
))}
</select>
</div>

<div>
<label className="block text-xs font-bold uppercase text-stone-500 mb-1">
2. Spot / Light Level
</label>
<select
value={roomLight}
onChange={(e) => setRoomLight(e.target.value as LightRequirement)}
className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm bg-white font-medium"
>
<option value="Bright Indirect Light">Bright Indirect (Window)</option>
<option value="Full Sun (6+ hrs)">Full Sun (Balcony / Sill)</option>
<option value="Low to Medium Light">Low / Medium Light</option>
</select>
</div>

<div>
<label className="block text-xs font-bold uppercase text-stone-500 mb-1">
3. Pot Material
</label>
<select
value={potMaterial}
onChange={(e) => setPotMaterial(e.target.value as PotMaterial)}
className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm bg-white font-medium"
>
<option value="standard">Ceramic / Plastic Pot</option>
<option value="terracotta">Terracotta / Clay Pot</option>
</select>
</div>

<div>
<label className="block text-xs font-bold uppercase text-stone-500 mb-1">
4. Current Season
</label>
<select
value={seasonMode}
onChange={(e) => setSeasonMode(e.target.value as SeasonMode)}
className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm bg-white font-medium"
>
<option value="active">Active Growth (Warm)</option>
<option value="dormant">Slow / Cool Season</option>
</select>
</div>
</div>
</section>

{/* Main Plant Care Card */}
<section className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-sm space-y-6">
<div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
<div>
<div className="flex flex-wrap items-center gap-2">
<span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-md">
{schedule.plant.category}
</span>
<span className="text-xs italic text-stone-500">{schedule.plant.scientificName}</span>
{schedule.plant.petSafe ? (
<span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-md">
<ShieldCheck className="w-3.5 h-3.5" /> Pet-Safe
</span>
) : (
<span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-800 bg-rose-50 px-2.5 py-1 rounded-md">
<AlertTriangle className="w-3.5 h-3.5" /> Toxic to Pets
</span>
)}
</div>

<h2 className="text-2xl font-bold mt-2 text-stone-900">{schedule.plant.name}</h2>
<p className="text-sm text-stone-600 flex items-center gap-1.5 mt-1">
<Sun className="w-4 h-4 text-amber-500" /> {schedule.lightCompatibility} • Humidity:{" "}
{schedule.plant.humidityPreference}
</p>
</div>

{/* Save to Personal Collection */}
<div className="flex gap-2">
<input
type="text"
value={nickname}
onChange={(e) => setNickname(e.target.value)}
placeholder="Spot (e.g. Bedroom)"
className="border border-stone-300 rounded-lg px-3 py-2 text-sm w-44"
/>
<button
onClick={handleAddPlant}
className="flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer"
>
<PlusCircle className="w-4 h-4" /> Save Plant
</button>
</div>
</div>

{/* 3 Key Care Cards */}
<div className="grid md:grid-cols-3 gap-4">
<div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
<div className="text-xs font-bold text-blue-900 uppercase flex items-center gap-1">
<Droplets className="w-3.5 h-3.5" /> Water Every {schedule.wateringIntervalDays} Days
</div>
<div className="text-base font-bold text-blue-950 mt-1">Next: {schedule.nextWaterDate}</div>
</div>

<div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
<div className="text-xs font-bold text-emerald-900 uppercase">Next Fertilizer</div>
<div className="text-base font-bold text-emerald-950 mt-1">{schedule.nextFertilizeDate}</div>
</div>

<div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
<div className="text-xs font-bold text-amber-900 uppercase">Next Repot Check</div>
<div className="text-base font-bold text-amber-950 mt-1">{schedule.nextRepotDate}</div>
</div>
</div>

{/* Upcoming Action Checklist */}
<div className="space-y-2">
<h3 className="text-sm font-bold uppercase tracking-wider text-stone-500">
Upcoming Care Routine
</h3>
<div className="divide-y border border-stone-200 rounded-xl overflow-hidden">
{schedule.upcomingTasks.map((item, i) => (
<div key={i} className="p-3.5 bg-stone-50/60 flex items-center gap-3 text-sm">
<CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
<span className="font-bold text-stone-800 w-36 shrink-0">{item.dayLabel}</span>
<span className="text-stone-600">{item.task}</span>
</div>
))}
</div>
</div>

{/* Soil Mix & Companion Plants */}
<div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-sm space-y-2">
<p>
<strong>Recommended Potting Mix:</strong> {schedule.plant.soilMix}
</p>
<p>
<strong>Tailored Care Notes:</strong> {schedule.tailoredSummary}
</p>
<p>
<strong>Best Companion Plants:</strong> {schedule.plant.companions.join(", ")}
</p>
</div>
</section>

{/* Saved Plant Collection */}
<section className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
<h3 className="text-lg font-bold flex items-center gap-2 text-stone-900">
<Calendar className="w-5 h-5 text-emerald-700" /> My Saved Plants ({trackedPlants.length})
</h3>
{trackedPlants.length === 0 ? (
<p className="text-sm text-stone-500">
Enter a spot/nickname above and click <strong>&ldquo;Save Plant&rdquo;</strong> to build your collection.
</p>
) : (
<div className="divide-y">
{trackedPlants.map((item) => (
<div key={item.id} className="py-3 flex justify-between items-center text-sm">
<div>
<div className="font-bold text-stone-900">{item.nickname}</div>
<div className="text-stone-500">
{item.plantName} • {item.potMaterial === "terracotta" ? "Terracotta Pot" : "Ceramic/Plastic Pot"}
</div>
</div>
<div className="text-blue-800 font-semibold bg-blue-50 px-3 py-1 rounded-full">
Water: {item.nextWaterDate}
</div>
</div>
))}
</div>
)}
</section>
</div>
</main>
);
}

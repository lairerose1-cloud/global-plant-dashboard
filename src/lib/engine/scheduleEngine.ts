import { PlantSpec, LightRequirement } from "../data/globalPlants";

export type SeasonMode = "active" | "dormant";

export interface CareSchedule {
plant: PlantSpec;
roomLight: LightRequirement;
seasonMode: SeasonMode;
lightCompatibility: string;
wateringIntervalDays: number;
nextWaterDate: string;
nextFertilizeDate: string;
nextRepotDate: string;
upcomingTasks: Array<{ dayLabel: string; task: string }>;
tailoredSummary: string;
}

export function buildPlantCareSchedule(
plant: PlantSpec,
roomLight: LightRequirement,
seasonMode: SeasonMode,
baseDate: Date = new Date(2026, 0, 1) // Safe fallback for initial server pass
): CareSchedule {
const today = baseDate;
const fmt = (d: Date) =>
d.toLocaleDateString("en-US", {
weekday: "short",
month: "short",
day: "numeric",
year: "numeric"
});

// 1. Adjust watering interval by season & light exposure
let wateringIntervalDays =
seasonMode === "active" ? plant.waterEveryDays : plant.winterWaterEveryDays;

if (roomLight === "Full Sun (6+ hrs)" && plant.lightNeeded !== "Full Sun (6+ hrs)") {
wateringIntervalDays = Math.max(2, wateringIntervalDays - 2);
}

// 2. Evaluate light compatibility
let lightCompatibility = "Optimal Light Match";
if (roomLight === plant.lightNeeded) {
lightCompatibility = `Ideal Match (${roomLight})`;
} else if (
plant.lightNeeded === "Full Sun (6+ hrs)" &&
roomLight === "Low to Medium Light"
) {
lightCompatibility = "Light Warning: Needs brighter sun or a grow light";
} else if (
plant.lightNeeded === "Low to Medium Light" &&
roomLight === "Full Sun (6+ hrs)"
) {
lightCompatibility = "Caution: Direct sun may scorch leaves — pull back from window";
} else {
lightCompatibility = `Acceptable (${roomLight} vs. preferred ${plant.lightNeeded})`;
}

// 3. Calculate exact upcoming dates
const nextWater = new Date(today);
nextWater.setDate(today.getDate() + wateringIntervalDays);

const fertilizeDays =
seasonMode === "active" ? plant.fertilizeEveryDays : plant.fertilizeEveryDays * 2;
const nextFertilize = new Date(today);
nextFertilize.setDate(today.getDate() + fertilizeDays);

const nextRepot = new Date(today);
nextRepot.setMonth(today.getMonth() + plant.repotMonths);

// 4. Build a 14-day actionable care checklist
const upcomingTasks: Array<{ dayLabel: string; task: string }> = [
{
dayLabel: "Today",
task: `Check top 2 inches of soil moisture & inspect leaves for pests.`
},
{
dayLabel: fmt(nextWater),
task: `Water thoroughly (${plant.humidityPreference} humidity recommended).`
}
];

const secondWater = new Date(nextWater);
secondWater.setDate(nextWater.getDate() + wateringIntervalDays);
if (secondWater.getTime() - today.getTime() <= 16 * 24 * 60 * 60 * 1000) {
upcomingTasks.push({
dayLabel: fmt(secondWater),
task: `Second scheduled watering check.`
});
}

upcomingTasks.push({
dayLabel: fmt(nextFertilize),
task:
seasonMode === "active"
? `Apply diluted balanced liquid fertilizer.`
: `Light winter feed check (skip if growth has paused).`
});

const tailoredSummary = `${lightCompatibility}. Water every ${wateringIntervalDays} days during ${
seasonMode === "active" ? "active spring/summer growth" : "cooler/slower months"
}. ${plant.careSteps}`;

return {
plant,
roomLight,
seasonMode,
lightCompatibility,
wateringIntervalDays,
nextWaterDate: fmt(nextWater),
nextFertilizeDate: fmt(nextFertilize),
nextRepotDate: fmt(nextRepot),
upcomingTasks,
tailoredSummary
};
}

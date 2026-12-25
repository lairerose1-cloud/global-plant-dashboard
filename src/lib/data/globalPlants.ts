export type PlantCategory = "Indoor Houseplant" | "Balcony & Patio" | "Home Garden";
export type LightRequirement = "Bright Indirect Light" | "Full Sun (6+ hrs)" | "Low to Medium Light";

export interface PlantSpec {
id: string;
name: string;
scientificName: string;
category: PlantCategory;
lightNeeded: LightRequirement;
waterEveryDays: number;
winterWaterEveryDays: number;
humidityPreference: "High (60%+)" | "Medium (40–60%)" | "Low / Average";
fertilizeEveryDays: number;
repotMonths: number;
soilMix: string;
petSafe: boolean;
companions: string[];
careSteps: string;
}

export const GLOBAL_PLANTS: Record<string, PlantSpec> = {
// --- INDOOR HOUSEPLANTS ---
monstera: {
id: "monstera",
name: "Monstera Deliciosa (Swiss Cheese Plant)",
scientificName: "Monstera deliciosa",
category: "Indoor Houseplant",
lightNeeded: "Bright Indirect Light",
waterEveryDays: 7,
winterWaterEveryDays: 12,
humidityPreference: "High (60%+)",
fertilizeEveryDays: 30,
repotMonths: 18,
soilMix: "Chunky Aroid Mix (40% Potting Soil, 30% Orchid Bark, 30% Perlite)",
petSafe: false,
companions: ["Golden Pothos", "Heartleaf Philodendron", "Peace Lily"],
careSteps: "Allow top 2 inches of soil to dry between waterings. Wipe dust off leaves monthly and add a moss pole to support climbing aerial roots."
},
snake_plant: {
id: "snake_plant",
name: "Snake Plant (Mother-in-Law's Tongue)",
scientificName: "Dracaena trifasciata",
category: "Indoor Houseplant",
lightNeeded: "Low to Medium Light",
waterEveryDays: 14,
winterWaterEveryDays: 28,
humidityPreference: "Low / Average",
fertilizeEveryDays: 60,
repotMonths: 24,
soilMix: "Fast-Draining Cactus & Succulent Mix with extra Perlite",
petSafe: false,
companions: ["ZZ Plant", "Spider Plant", "Aloe Vera"],
careSteps: "Let soil dry out completely before watering. Overwatering causes root rot—always empty excess water from the saucer."
},
pothos: {
id: "pothos",
name: "Golden Pothos (Devil's Ivy)",
scientificName: "Epipremnum aureum",
category: "Indoor Houseplant",
lightNeeded: "Low to Medium Light",
waterEveryDays: 7,
winterWaterEveryDays: 14,
humidityPreference: "Medium (40–60%)",
fertilizeEveryDays: 30,
repotMonths: 18,
soilMix: "Standard Well-Draining Indoor Potting Soil + 20% Perlite",
petSafe: false,
companions: ["Monstera Deliciosa", "Spider Plant", "Philodendron"],
careSteps: "Water when top 1–2 inches of soil feel dry or leaves slightly droop. Trim trailing vines just below a node to encourage fuller growth."
},
fiddle_leaf: {
id: "fiddle_leaf",
name: "Fiddle Leaf Fig",
scientificName: "Ficus lyrata",
category: "Indoor Houseplant",
lightNeeded: "Bright Indirect Light",
waterEveryDays: 8,
winterWaterEveryDays: 14,
humidityPreference: "Medium (40–60%)",
fertilizeEveryDays: 30,
repotMonths: 12,
soilMix: "Well-Aerated Indoor Loam with Pine Bark and Perlite",
petSafe: false,
companions: ["Rubber Plant", "Bird of Paradise"],
careSteps: "Keep in one consistent bright spot away from AC vents or cold drafts. Rotate a quarter-turn every 2 weeks for straight, balanced growth."
},
zz_plant: {
id: "zz_plant",
name: "ZZ Plant",
scientificName: "Zamioculcas zamiifolia",
category: "Indoor Houseplant",
lightNeeded: "Low to Medium Light",
waterEveryDays: 14,
winterWaterEveryDays: 28,
humidityPreference: "Low / Average",
fertilizeEveryDays: 60,
repotMonths: 24,
soilMix: "Well-Draining Potting Mix with Perlite or Coarse Sand",
petSafe: false,
companions: ["Snake Plant", "Peace Lily", "Spider Plant"],
careSteps: "Stores water in underground rhizomes—wait until soil is completely dry before watering. Thrives on neglect and tolerates low-light offices."
},
peace_lily: {
id: "peace_lily",
name: "Peace Lily",
scientificName: "Spathiphyllum wallisii",
category: "Indoor Houseplant",
lightNeeded: "Low to Medium Light",
waterEveryDays: 6,
winterWaterEveryDays: 10,
humidityPreference: "High (60%+)",
fertilizeEveryDays: 45,
repotMonths: 12,
soilMix: "Peat-Free Coco Coir Potting Mix with Perlite for Moisture Retention",
petSafe: false,
companions: ["Calathea Orbifolia", "Boston Fern", "Golden Pothos"],
careSteps: "Dramatically droops when thirsty and perks up hours after watering. Use filtered or room-temperature water to avoid brown leaf tips."
},
spider_plant: {
id: "spider_plant",
name: "Spider Plant",
scientificName: "Chlorophytum comosum",
category: "Indoor Houseplant",
lightNeeded: "Bright Indirect Light",
waterEveryDays: 7,
winterWaterEveryDays: 12,
humidityPreference: "Medium (40–60%)",
fertilizeEveryDays: 30,
repotMonths: 12,
soilMix: "All-Purpose Well-Draining Potting Soil",
petSafe: true,
companions: ["Boston Fern", "Calathea", "Parlor Palm"],
careSteps: "Keep soil lightly moist in spring/summer and drier in winter. Snip off baby 'spiderettes' once they form roots to pot new plants."
},
rubber_plant: {
id: "rubber_plant",
name: "Rubber Plant (Burgundy Ficus)",
scientificName: "Ficus elastica",
category: "Indoor Houseplant",
lightNeeded: "Bright Indirect Light",
waterEveryDays: 8,
winterWaterEveryDays: 14,
humidityPreference: "Medium (40–60%)",
fertilizeEveryDays: 30,
repotMonths: 18,
soilMix: "60% Potting Soil, 20% Pine Bark, 20% Perlite",
petSafe: false,
companions: ["Fiddle Leaf Fig", "Monstera Deliciosa"],
careSteps: "Let top 2 inches dry out before watering thoroughly. Wipe its large glossy leaves with a damp cloth every few weeks so it can photosynthesize efficiently."
},
calathea: {
id: "calathea",
name: "Calathea Orbifolia (Prayer Plant)",
scientificName: "Goeppertia orbifolia",
category: "Indoor Houseplant",
lightNeeded: "Low to Medium Light",
waterEveryDays: 5,
winterWaterEveryDays: 9,
humidityPreference: "High (60%+)",
fertilizeEveryDays: 30,
repotMonths: 12,
soilMix: "Moisture-Retentive Coco Coir, Peat Moss & Perlite Mix",
petSafe: true,
companions: ["Boston Fern", "Spider Plant", "Peace Lily"],
careSteps: "Use rainwater, distilled, or filtered water to prevent crispy edges. Group near a humidifier or pebble tray; avoid direct midday sun."
},
aloe_vera: {
id: "aloe_vera",
name: "Aloe Vera",
scientificName: "Aloe barbadensis miller",
category: "Indoor Houseplant",
lightNeeded: "Full Sun (6+ hrs)",
waterEveryDays: 14,
winterWaterEveryDays: 28,
humidityPreference: "Low / Average",
fertilizeEveryDays: 60,
repotMonths: 24,
soilMix: "Gritty Succulent & Cactus Mix with Pumice or Coarse Sand",
petSafe: false,
companions: ["Snake Plant", "Jade Plant", "Echeveria"],
careSteps: "Place on your sunniest windowsill. Drench soil thoroughly, then wait until the pot is bone-dry all the way through before watering again."
},

// --- BALCONY & POTTED PATIO PLANTS ---
bird_of_paradise: {
id: "bird_of_paradise",
name: "White Bird of Paradise",
scientificName: "Strelitzia nicolai",
category: "Balcony & Patio",
lightNeeded: "Bright Indirect Light",
waterEveryDays: 7,
winterWaterEveryDays: 14,
humidityPreference: "High (60%+)",
fertilizeEveryDays: 21,
repotMonths: 24,
soilMix: "Rich Loamy Potting Mix with Perlite & Compost",
petSafe: false,
companions: ["Fiddle Leaf Fig", "Boston Fern", "Hibiscus"],
careSteps: "Loves bright light and warm patio or sunny living room spots. Mist leaves regularly and feed heavily during spring and summer growth."
},
boston_fern: {
id: "boston_fern",
name: "Boston Fern (Hanging Basket)",
scientificName: "Nephrolepis exaltata",
category: "Balcony & Patio",
lightNeeded: "Bright Indirect Light",
waterEveryDays: 4,
winterWaterEveryDays: 7,
humidityPreference: "High (60%+)",
fertilizeEveryDays: 30,
repotMonths: 12,
soilMix: "Rich, Moisture-Holding Peat/Coco Mix with Leaf Mold",
petSafe: true,
companions: ["Calathea", "Spider Plant", "Peace Lily"],
careSteps: "Never let soil dry out completely—keep evenly damp like a wrung-out sponge. Mist fronds daily in dry indoor air or shaded patios."
},
lavender_potted: {
id: "lavender_potted",
name: "Potted English Lavender",
scientificName: "Lavandula angustifolia",
category: "Balcony & Patio",
lightNeeded: "Full Sun (6+ hrs)",
waterEveryDays: 5,
winterWaterEveryDays: 12,
humidityPreference: "Low / Average",
fertilizeEveryDays: 60,
repotMonths: 18,
soilMix: "Alkaline, Gritty Mediterranean Mix (Potting Soil + Perlite/Grit)",
petSafe: false,
companions: ["Potted Rosemary", "Geraniums", "Sweet Basil"],
careSteps: "Use a terracotta pot with drainage holes so roots breathe. Water only when top 2 inches dry out and prune spent flower stems after blooming."
},
dwarf_lemon: {
id: "dwarf_lemon",
name: "Potted Dwarf Meyer Lemon Tree",
scientificName: "Citrus × meyeri",
category: "Balcony & Patio",
lightNeeded: "Full Sun (6+ hrs)",
waterEveryDays: 4,
winterWaterEveryDays: 9,
humidityPreference: "Medium (40–60%)",
fertilizeEveryDays: 21,
repotMonths: 24,
soilMix: "Slightly Acidic Citrus & Cactus Potting Mix with Pine Bark",
petSafe: false,
companions: ["Sweet Basil", "Marigold", "Lavender"],
careSteps: "Needs at least 6–8 hours of direct sunlight daily. Feed with a citrus-specific fertilizer containing iron and magnesium from spring to autumn."
},
geranium: {
id: "geranium",
name: "Patio Zonal Geranium",
scientificName: "Pelargonium × hortorum",
category: "Balcony & Patio",
lightNeeded: "Full Sun (6+ hrs)",
waterEveryDays: 4,
winterWaterEveryDays: 10,
humidityPreference: "Low / Average",
fertilizeEveryDays: 14,
repotMonths: 12,
soilMix: "Well-Drained Container Potting Mix + Perlite",
petSafe: false,
companions: ["English Lavender", "Petunias", "Sweet Alyssum"],
careSteps: "Deadhead faded flower clusters at the base of the stem to trigger continuous blooms all season. Allow top inch of soil to dry between waterings."
}
};

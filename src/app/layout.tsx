import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
title: "Potted & Patio Plant Care Planner",
description: "Personalized watering, light, soil & companion schedules for houseplants and patio gardens"
};

export default function RootLayout({
children
}: {
children: React.ReactNode;
}) {
return (
<html lang="en">
<body className="antialiased">{children}</body>
</html>
);
}
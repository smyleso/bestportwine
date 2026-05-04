import fs from "fs";
import path from "path";
import { Wine } from "./types";

const winesDirectory = path.join(process.cwd(), "content/wines");

export function getAllWines(): Wine[] {
  const fileNames = fs.readdirSync(winesDirectory);
  const wines = fileNames
    .filter((f) => f.endsWith(".json"))
    .map((fileName) => {
      const filePath = path.join(winesDirectory, fileName);
      const fileContents = fs.readFileSync(filePath, "utf8");
      return JSON.parse(fileContents) as Wine;
    });
  return wines.sort((a, b) => b.rating - a.rating);
}

export function getWineBySlug(slug: string): Wine | undefined {
  const filePath = path.join(winesDirectory, `${slug}.json`);
  if (!fs.existsSync(filePath)) return undefined;
  const fileContents = fs.readFileSync(filePath, "utf8");
  return JSON.parse(fileContents) as Wine;
}

export function getWinesByCategory(category: string): Wine[] {
  return getAllWines().filter((w) => w.category === category);
}

export function getTopWines(count: number = 10): Wine[] {
  return getAllWines().slice(0, count);
}

export function getWinesByPriceRange(maxPrice: number): Wine[] {
  return getAllWines().filter((w) => w.priceRange.low <= maxPrice);
}

export function getRelatedWines(wine: Wine): Wine[] {
  return wine.relatedWines
    .map((slug) => getWineBySlug(slug))
    .filter((w): w is Wine => w !== undefined);
}

export function getAllWineSlugs(): { category: string; wine: string }[] {
  return getAllWines().map((w) => ({
    category: w.category,
    wine: w.slug,
  }));
}

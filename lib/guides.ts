import fs from "fs";
import path from "path";
import { Guide } from "./types";

const guidesDirectory = path.join(process.cwd(), "content/guides");

export function getAllGuides(): Guide[] {
  const fileNames = fs.readdirSync(guidesDirectory);
  return fileNames
    .filter((f) => f.endsWith(".json"))
    .map((fileName) => {
      const filePath = path.join(guidesDirectory, fileName);
      const fileContents = fs.readFileSync(filePath, "utf8");
      return JSON.parse(fileContents) as Guide;
    });
}

export function getGuideBySlug(slug: string): Guide | undefined {
  const filePath = path.join(guidesDirectory, `${slug}.json`);
  if (!fs.existsSync(filePath)) return undefined;
  const fileContents = fs.readFileSync(filePath, "utf8");
  return JSON.parse(fileContents) as Guide;
}

export function getAllGuideSlugs(): string[] {
  return getAllGuides().map((g) => g.slug);
}

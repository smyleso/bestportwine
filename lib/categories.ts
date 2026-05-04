import fs from "fs";
import path from "path";
import { Category } from "./types";

const categoriesDirectory = path.join(process.cwd(), "content/categories");

export function getAllCategories(): Category[] {
  const fileNames = fs.readdirSync(categoriesDirectory);
  return fileNames
    .filter((f) => f.endsWith(".json"))
    .map((fileName) => {
      const filePath = path.join(categoriesDirectory, fileName);
      const fileContents = fs.readFileSync(filePath, "utf8");
      return JSON.parse(fileContents) as Category;
    });
}

export function getCategoryBySlug(slug: string): Category | undefined {
  const filePath = path.join(categoriesDirectory, `${slug}.json`);
  if (!fs.existsSync(filePath)) return undefined;
  const fileContents = fs.readFileSync(filePath, "utf8");
  return JSON.parse(fileContents) as Category;
}

export function getAllCategorySlugs(): string[] {
  return getAllCategories().map((c) => c.slug);
}

export const CATEGORY_ORDER = [
  "vintage-port",
  "tawny-port",
  "colheita-port",
  "lbv-port",
  "ruby-port",
  "white-port",
  "rose-port",
  "crusted-port",
];

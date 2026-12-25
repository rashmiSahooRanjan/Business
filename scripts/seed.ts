import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import {
  DEFAULT_BUSINESS_SETTINGS,
  DEFAULT_CATEGORIES,
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_PRODUCTS,
} from "../src/lib/constants";
import { BusinessSettings } from "../src/models/BusinessSettings";
import { Category } from "../src/models/Category";
import { GalleryItem } from "../src/models/Gallery";
import { Product } from "../src/models/Product";
import { User } from "../src/models/User";

function loadEnvFileIfPresent(filename: string) {
  const fullPath = path.resolve(process.cwd(), filename);
  if (!fs.existsSync(fullPath)) return;
  const content = fs.readFileSync(fullPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFileIfPresent(".env.local");
loadEnvFileIfPresent(".env");

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("ERROR: MONGODB_URI is not set. Add it to .env.local or your environment before running seed.");
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB.");

  for (const cat of DEFAULT_CATEGORIES) {
    await Category.updateOne({ slug: cat.slug }, { $setOnInsert: cat }, { upsert: true });
  }
  console.log(`Seeded ${DEFAULT_CATEGORIES.length} categories (existing records preserved).`);

  for (const prod of DEFAULT_PRODUCTS) {
    await Product.updateOne({ slug: prod.slug }, { $setOnInsert: prod }, { upsert: true });
  }
  console.log(`Seeded ${DEFAULT_PRODUCTS.length} products (existing records preserved).`);

  const existingGalleryCount = await GalleryItem.countDocuments();
  if (existingGalleryCount === 0) {
    await GalleryItem.insertMany(DEFAULT_GALLERY_ITEMS);
    console.log(`Seeded ${DEFAULT_GALLERY_ITEMS.length} sample gallery items.`);
  } else {
    console.log(`Gallery already has ${existingGalleryCount} items; skipping.`);
  }

  await BusinessSettings.updateOne(
    { singletonKey: "primary" },
    { $setOnInsert: { singletonKey: "primary", ...DEFAULT_BUSINESS_SETTINGS } },
    { upsert: true }
  );
  console.log("Ensured default business settings record exists.");

  const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  const adminName = process.env.SEED_ADMIN_NAME?.trim() || "Administrator";

  if (adminEmail && adminPassword && adminPassword.length >= 10) {
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash(adminPassword, 12);
      await User.create({
        name: adminName,
        email: adminEmail,
        passwordHash,
        role: "admin",
      });
      console.log(`Created admin account for ${adminEmail}. Change password after first login.`);
    } else {
      console.log(`Admin user ${adminEmail} already exists; skipping.`);
    }
  } else {
    console.log(
      "Skipping admin creation: set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD (10+ chars) to create the initial admin account."
    );
  }

  await mongoose.disconnect();
  console.log("Seed completed successfully.");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});

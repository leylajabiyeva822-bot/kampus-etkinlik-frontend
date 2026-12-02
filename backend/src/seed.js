import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import { seedEvents } from "./data/seed-events.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";

await connectDatabase();

await Event.deleteMany({});
await User.deleteMany({});

const passwordHash = await bcrypt.hash("Seed123456!", 10);
const seedUser = await User.create({
  name: "Seed Kullanıcı",
  email: "seed@kampus.edu.tr",
  passwordHash,
});

const eventsWithOwner = seedEvents.map((ev) => ({
  ...ev,
  owner: seedUser._id,
}));

const created = await Event.insertMany(eventsWithOwner);
console.log(`${created.length} etkinlik eklendi`);

await mongoose.disconnect();
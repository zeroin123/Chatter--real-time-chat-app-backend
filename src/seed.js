import mongoose from "mongoose";
import "dotenv/config";

import  connectDB  from "./db/db.js";

import Users from "./models/Users.js";


import { users } from "./fake-data.js";

async function seed() {
  await connectDB();

  await Users.deleteMany({});

  await Users.insertMany(users);


  console.log("Database seeded successfully");

  await mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});

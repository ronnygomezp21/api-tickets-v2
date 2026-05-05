import { AppDataSource } from "./config/data-source";
import { createApp } from "./app";
import { seedProfiles } from "./utils/profileSeeder";
import * as dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000;

AppDataSource.initialize()
  .then(async () => {
    console.log("Database connection established successfully.");
    
    await seedProfiles();
    
    const app = createApp();
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error during Data Source initialization:", error);
  });

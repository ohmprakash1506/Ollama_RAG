import express from "express";
import cors from "cors";

import router from "./route/route";
import sequelize from "./dbConfig/database";
import ENV from "./utils/env";

const app = express();
const port = ENV.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

sequelize
  .authenticate()
  .then(() => {
    console.log("Database connection has been established successfully.");
  })
  .catch((err: any) => {
    console.error("Unable to connect to the database:", err);
  });

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.use("/api/v1", router);

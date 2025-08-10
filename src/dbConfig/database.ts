import { Sequelize } from "sequelize";

import ENV from "../utils/env"; 

const databaseName = ENV.DB_NAME || ""
const databaseUser = ENV.DB_USER || ""
const databasePassword = ENV.DB_PASS || ""

const sequelize = new Sequelize(
  databaseName,
  databaseUser,
  databasePassword,
  {
    host: ENV.DB_HOST,
    port: Number(ENV.DB_PORT),
    dialect: "postgres",
    logging: true,
  }
);

export default sequelize;

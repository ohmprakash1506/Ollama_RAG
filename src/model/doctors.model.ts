import { DataTypes } from "sequelize";
import sequelize from "../dbConfig/database";

const Doctors: any = sequelize.define(
  "doctors",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    specialization: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    experience: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "doctors",
    timestamps: true,
  });

  export default Doctors;
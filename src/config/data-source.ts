import "reflect-metadata";
import { DataSource } from "typeorm";
import * as dotenv from "dotenv";
import { Profile } from "../entities/Profile";
import { Module } from "../entities/Module";
import { Option } from "../entities/Option";
import { ProfileOption } from "../entities/ProfileOption";
import { User } from "../entities/User";
import { Ticket } from "../entities/Ticket";
import { Comment } from "../entities/Comment";
import { Assignment } from "../entities/Assignment";

dotenv.config();

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432"),
    username: process.env.DB_USERNAME || "postgres",
    password: process.env.DB_PASSWORD || "password",
    database: process.env.DB_DATABASE || "tickets_db",
    synchronize: true,
    logging: false,
    entities: [
        Profile,
        Module,
        Option,
        ProfileOption,
        User,
        Ticket,
        Comment,
        Assignment
    ],
    migrations: [],
    subscribers: [],
});

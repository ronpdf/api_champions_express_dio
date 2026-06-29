import { Clubmodel } from "../models/clubs-model";
import fs from "fs/promises";

const database = [
    {
        id:1,
        name: "real madrid",
    },
];

export const findAllClubs = async (): Promise<Clubmodel[]> => {
    const data  = await fs.readFile("./src/data/clubs.json", "utf-8");
    const clubs:Clubmodel[] = JSON.parse(data);
    return clubs;
};
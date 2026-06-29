import { PlayerModel } from "../models/player-model";
import { statisticsModel } from "../models/statistics-model";


const database: PlayerModel[]=[
    {
    id: 1, 
    name:"messi",
    club: "inter miami",
    nationality:"argentina",
    positiion:"forward",
    statics:{
        overall:93,
        pace: 85,
        shooting: 94,
        passing: 91,
        dribbling: 95,
        defending: 38,
        physical: 65,
    },
},

 {
    id: 2, 
    name:"cr7",
    club: "al hilal",
    nationality:"portugal",
    positiion:"forward",
    statics:{
        overall:92,
        pace: 80,
        shooting: 93,
        passing: 95,
        dribbling: 99,
        defending: 37,
        physical: 88,
    },
},

 {
    id: 3, 
    name:"vini jr",
    club: "ral madrid",
    nationality:"brazil",
    positiion:"forward",
    statics:{
        overall:93,
        pace: 85,
        shooting: 94,
        passing: 91,
        dribbling: 95,
        defending: 35,
        physical: 90,
    },
},
    
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return database;
};

export const findPlayerById = async (
    id:number
): Promise<PlayerModel | undefined> => {
    return database.find((player) => player.id === id);
};

export const insertPlayer  = async (player: PlayerModel) => {
    database.push(player);
};

export const deleteOnePlayer = async (id: number) => {
    const  index  = database.findIndex(p => p.id === id);
    if(index !== -1){
        database.splice(index, 1);
        return true;
    }
    return false;
};

export const findAndModifyPlayer = async (id: number, statistics: statisticsModel):Promise<PlayerModel> => {
    const  playerIndex  = database.findIndex(player => player.id === id);
     if(playerIndex !== -1){
        database[playerIndex].statics = statistics;
    }
    return database[playerIndex];
};
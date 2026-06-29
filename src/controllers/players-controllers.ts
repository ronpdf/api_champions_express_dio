
import  { Request, Response} from "express";
import * as service from "../services/players-service";
import { noContent } from "../utils/http-helper";
import { statisticsModel } from "../models/statistics-model";


export const getPlayer = async (req: Request, res: Response)=> {
        const HttpReponse  = await service.getPlayerService()
        res.status(HttpReponse.statusCode).json(HttpReponse.body);
    };

export const getPlayerById = async (req: Request, res: Response)=> {
        const id  = parseInt(req.params.id as string, 10);
        //console.log(id);
        const HttpReponse = await service.getPlayerByIdService(id);
        res.status(HttpReponse.statusCode).json(HttpReponse.body);
    };

export const postPlayer = async (req: Request, res: Response)=> {
    const bodyValue = req.body;
    const HttpReponse = await service.createPlayerService(bodyValue);
    if(HttpReponse){
    res.status(HttpReponse.statusCode).json(HttpReponse.body);
    }
    // else{
    //     const response = await noContent();
    //     res.status(response.statusCode).json(response.body);
    // }
};


export const deletePlayer = async (req: Request, res: Response)=> {
        const id  = parseInt(req.params.id as string, 10);
        const HttpReponse = await service.deletePlayerService(id);
        res.status(HttpReponse.statusCode).json(HttpReponse.body);
    };

export const updatePlayer = async (req: Request, res: Response)=> {
        const id  = parseInt(req.params.id as string, 10);
        const bodyValue: statisticsModel = req.body;
        const HttpReponse = await service.updatePlayerService(id, bodyValue);
        res.status(HttpReponse.statusCode).json(HttpReponse.body);
    };    
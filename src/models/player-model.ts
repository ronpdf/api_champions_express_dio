export interface PlayerModel {
    id: number;
    name: string;
    club: string;
    nationality: string;
    positiion: string;
    statics: {
        overall: number;
        pace: number;
        shooting: number;
        passing: number;
        dribbling: number;
        defending: number;
        physical: number;
    }

}


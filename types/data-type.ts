export type DataType = {
    spot_id:number;
    title:string;
    intro:string;
    position:{
        x:number;
        y:number;
    }
    banner:string;
    carousel:string[],
    audio:{
        audio_id:number,
        audio_name:string;
        audio_src:string;
    }
}
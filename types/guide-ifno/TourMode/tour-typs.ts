import { TourDataType } from "./tour-data-type";

export type TourType = {
    id: number;
    tourIntro: {
        alias: string;
        linkText: string;
        title: string;
        intro: string;
    };
    tourData: TourDataType[]
}
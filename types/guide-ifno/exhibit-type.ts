import { LanguageEnum } from "../global-types";
import { MediaTypeEnum } from "../project-types";

export type exhibitType = {
    title: string;
    subtitle: string;
    description: string;
    alias: string;
    order: number;
    language: LanguageEnum;
    featureImage: string;
    gallery: {
        name: string,
        type: MediaTypeEnum,
        url: string
    }[];
    audio_info?: {
        name: string;
        type: string;
        url: string;
        autoStart: number;
        startFrom: number;
    }
}
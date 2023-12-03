import { LanguageEnum } from "../global-types";
import { MediaTypeEnum } from "../project-types";
export type exhibitWithAreaAliasType = {
    title: string;
    subtitle: string;
    description: string;
    alias: string;
    order: number;
    language: LanguageEnum.ZH_TW | LanguageEnum.EN;
    featureImage?: string;
    featureImageFolder?: string;
    featureImageFile?: string | number;
    gallery?: {
        name: string,
        type: MediaTypeEnum.PHOTO,
        url: string
    }[];
    audio_info?: {
        name: string;
        type: string;
        url: string;
        autoStart: number;
        startFrom: number;
    };
    audioFileName: string;
    areaAlias: string
}
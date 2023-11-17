import { LanguageEnum } from "../global-types"
import { exhibitType } from "./exhibit-type";
import { galleryType } from "./gallery-type";

export type exportAreaType = {
    language: LanguageEnum;
    title: string;
    subtitle: string;
    alias: string;
    description: string;
    order: number;
    LanguageEnum: LanguageEnum,
    featureImage?: string;
    gallery?:galleryType[],
    exhibits?: exhibitType[]|any[]
}
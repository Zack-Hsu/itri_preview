import { useRouter } from "next/router";
import BaseTemplate from "../../../../components/Template/BaseTemplate/BaseTemplate";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import PlayList from "../../../../components/PlayList/PlayList";
import guideInfo from "../../../../data/guide-info";
import nextI18nextConfig from "../../../../next-i18next.config";
import { useTranslation } from "next-i18next";
import Carousel from "../../../../components/Carousel/Carousel";
import { LanguageEnum } from "../../../../types/global-types";
import { MediaTypeEnum } from "../../../../types/project-types";
import MusicPlayer from "../../../../components/MusicPlayer/MusicPlayer";
import { exportAreaType } from "../../../../types/guide-ifno/expoArea-type";
import { useEffect, useState } from "react";
type exhibitType = {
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
}
export default function Area() {
    const router = useRouter();
    const { t } = useTranslation(["content-area"])
    type imgFileExtType = ".png" | ".svg" | ".jpg" | ".PNG" | ".SVG" | ".JPG"
    const imgExts: imgFileExtType[] = [".png", ".svg", ".jpg"]
    const [imgFileExt, setImgFileExt] = useState<".png" | ".svg" | ".jpg" | ".PNG" | ".SVG" | ".JPG">(".png")
    let { locale, query } = router
    const { name } = query;
    locale = locale ? locale : nextI18nextConfig.i18n.defaultLocale
    let actExhibit!: exhibitType
    let actArea: exportAreaType
    let exhibits!: exhibitType[]
    const [standByExhibit, setStandByExhibit] = useState<exhibitType | null>()
    guideInfo["zh-TW"].expoAreas.map((area) => {
        area.exhibits.map((exhibit: any) => {
            if (exhibit.alias == name) {
                // 目前的展點
                actExhibit = exhibit
                // 目前的展區
                actArea = area
            }
        })
    })
    /** 前往下個展點 */
    const nextExhibit = () => {
        if (actArea.exhibits) {
            let actIdx: number = 0;
            actArea.exhibits.map((exhibit, idx: number = 0) => {
                if (exhibit.alias == actExhibit.alias) {
                    actIdx = idx + 1
                }
            })
            setStandByExhibit(actArea.exhibits[actIdx])
        }
    }
    /** 前往前個展點 */
    const prevExhibit = () => {
        if (actArea.exhibits) {
            let actIdx: number = 0;
            actArea.exhibits.map((exhibit, idx: number = 0) => {
                if (exhibit.alias == actExhibit.alias) {
                    actIdx = idx - 1
                }
            })
            setStandByExhibit(actArea.exhibits[actIdx])
        }
    }
    /** 切換展點時執行的事項 */
    useEffect(() => {
        if (standByExhibit) {
            location.href = `/FreeMode/exhibit/${standByExhibit.alias}`
        }
    }, [standByExhibit])
    //
    return (
        <BaseTemplate>
            {actExhibit.gallery ?
                <Carousel carouselItems={actExhibit.gallery} /> : null
            }
            {actExhibit.featureImageFile ?
                <div className="w-100 text-center">
                    <img
                        src={`/assets/images/${actExhibit.featureImageFolder}/${actExhibit.featureImageFile}${imgExts[0]}`}
                        alt=""
                        className="img-fluid exhibit-feature-img"
                        onError={(e) => {
                            e.currentTarget.remove()
                        }}
                    />
                    <img
                        src={`/assets/images/${actExhibit.featureImageFolder}/${actExhibit.featureImageFile}${imgExts[1]}`}
                        alt=""
                        className="img-fluid exhibit-feature-img"
                        onError={(e) => {
                            e.currentTarget.remove()
                        }}
                    />
                    <img
                        src={`/assets/images/${actExhibit.featureImageFolder}/${actExhibit.featureImageFile}${imgExts[2]}`}
                        alt=""
                        className="img-fluid exhibit-feature-img"
                        onError={(e) => {
                            e.currentTarget.remove()
                        }}
                    />
                </div> : null
            }
            {actExhibit.audioFileName == "" ? <div className="row align-items-center">
                <img src="/assets/images/icon/prev.svg" alt="" style={{ width: 75, height: "auto" }} onClick={prevExhibit} />
                <div className="col">
                    <h4 className="text-center mt-3 text-20">{actExhibit.title}</h4>
                    {/**<h6 className="text-center">{actArea.title}</h6>*/}
                    <h6 className="text-center text-12">{actExhibit.subtitle}</h6>
                </div>
                <img src="/assets/images/icon/next.svg" alt="" style={{ width: 75, height: "auto" }} onClick={nextExhibit} />
            </div> :
                <div className="w-100">
                    <h4 className="text-center mt-3 text-20">{actExhibit.title}</h4>
                    {/**<h6 className="text-center">{actArea.title}</h6>*/}
                    <h6 className="text-center text-12">{actExhibit.subtitle}</h6>
                </div>

            }
            {/** 舊版data type */}
            {/**
             * 
            {actExhibit.audio_info ?
                <>
                    <MusicPlayer
                        src={actExhibit.audio_info.url}
                        prevExhibit={() => { prevExhibit() }}
                        nextExhibit={() => { nextExhibit() }}
                    />
                </> : null
            }
             */}
            {/** 新版data type */}
            {actExhibit.audioFileName != "" ?
                <>
                    <MusicPlayer
                        src={actExhibit.audioFileName}
                        prevExhibit={() => { alert(); prevExhibit() }}
                        nextExhibit={() => { nextExhibit() }}
                    />
                </> : null
            }
            <div className="col-12 text-14 mt-3">
                <div className="description exhibit-description bg--secondary pd-1 border-radius-5">
                    <small className="text-gray">展品介紹</small>
                    {actExhibit.description}
                </div>
            </div>
        </BaseTemplate>
    );
}
export async function getStaticProps(context: any) {
    // extract the locale identifier from the URL
    const { locale } = context
    return {
        props: {
            // pass the translation props to the page component
            ...(await serverSideTranslations(locale)),
        },
    }
}
export async function getStaticPaths() {
    let paths: any[] = []
    let exhibits: string[] = []
    guideInfo["zh-TW"].expoAreas.map((area) => {
        area.exhibits.map((exhibit) => {
            if (exhibit.alias) {
                exhibits.push(exhibit.alias)
            }
        })
    })
    let { i18n } = require("../../../../next-i18next.config")
    let { locales } = i18n
    exhibits.map((exhibit) => {
        locales.map((locale: string) => {
            paths.push({
                params: { name: exhibit },
                locale: locale
            })
        })
    })
    return {
        paths,
        fallback: false,
    };
}

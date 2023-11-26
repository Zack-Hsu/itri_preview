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
    featureImage: string;
    gallery: {
        name: string,
        type: MediaTypeEnum.PHOTO,
        url: string
    }[];
    audio_info: {
        name: string;
        type: string;
        url: string;
        autoStart: number;
        startFrom: number;
    }
}
export default function Area() {
    const router = useRouter();
    const { t } = useTranslation(["content-area"])
    let { locale, query } = router
    locale = locale ? locale : nextI18nextConfig.i18n.defaultLocale
    const { name } = query;

    let actExhibit!: exhibitType
    let actArea!: exportAreaType
    let exhibits!: exhibitType[]
    const [standByExhibit, setStandByExhibit] = useState()
    guideInfo["zh-TW"].expoAreas.map((area) => {
        area.exhibits.map((exhibit: any) => {
            if (exhibit.alias == name) {
                actExhibit = exhibit
                actArea = area
            }
        })
        area.exhibits.sort((a: any, b: any) => {
            // Compare 'order' values
            if (a.order < b.order) {
                return -1;
            } else if (a.order > b.order) {
                return 1;
            } else {
                return 0;
            }
        })
    })
    const nextExhibit = () => {
        guideInfo["zh-TW"].expoAreas.map((area: any) => {
            area.exhibits.map((itm: exhibitType) => {
                if (itm.order == actExhibit.order + 1) {
                    setStandByExhibit(itm)
                }
            })
        })
    }
    const prevExhibit = () => {
        guideInfo["zh-TW"].expoAreas.map((area: any) => {
            area.exhibits.map((itm: exhibitType) => {
                if (itm.order == actExhibit.order - 1) {
                    setStandByExhibit(itm)
                }
            })
        })
    }
    useEffect(() => {
        if (standByExhibit) {
            location.href = `/FreeMode/exhibit/${standByExhibit.alias}`
        }
    }, [standByExhibit])
    return (
        <BaseTemplate>
            {actExhibit.gallery ?
                <Carousel carouselItems={actExhibit.gallery} /> : null
            }
            {!actExhibit.audio_info ? <div className="row align-items-center">
                <img src="/assets/images/icon/prev.svg" alt="" style={{ width: 75, height: "auto" }} onClick={prevExhibit} />
                <div className="col">
                    <h4 className="text-center mt-3">{actExhibit.title}</h4>
                    {/**<h6 className="text-center">{actArea.title}</h6>*/}
                    <h6 className="text-center">{actExhibit.subtitle}</h6>
                </div>
                <img src="/assets/images/icon/next.svg" alt="" style={{ width: 75, height: "auto" }} onClick={nextExhibit} />
            </div> :
                <div className="w-100">
                    <h4 className="text-center mt-3">{actExhibit.title}</h4>
                    {/**<h6 className="text-center">{actArea.title}</h6>*/}
                    <h6 className="text-center">{actExhibit.subtitle}</h6>
                </div>

            }

            {actExhibit.audio_info ?
                <>
                    <MusicPlayer src={actExhibit.audio_info.url} />
                </> : null
            }
            <div className="col-12 text-14 mt-3">
                <div className="exhibit-description bg--secondary pd-1 border-radius-5">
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

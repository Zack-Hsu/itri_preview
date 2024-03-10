import { useRouter } from "next/router";
import BaseTemplate from "../../../../../../components/Template/BaseTemplate/BaseTemplate";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import PlayList from "../../../../../../components/PlayList/PlayList";
import guideInfo from "../../../../../../data/guide-info";
import nextI18nextConfig from "../../../../../../next-i18next.config";
import { useTranslation } from "next-i18next";
import Carousel from "../../../../../../components/Carousel/Carousel";
import { LanguageEnum } from "../../../../../../types/global-types";
import { MediaTypeEnum } from "../../../../../../types/project-types";
import MusicPlayer from "../../../../../../components/MusicPlayer/MusicPlayer";
import { exportAreaType } from "../../../../../../types/guide-ifno/expoArea-type";
import { useEffect, useState } from "react";
import { exhibitType } from "../../../../../../types/guide-ifno/exhibit-type";
import { Provider, useDispatch, useSelector } from "react-redux";
import exhibit, { setActiveArea, setActiveExhibitAlias } from "../../../../../../store/slices/exhibit";
import { RootState } from "../../../../../../store";
import { useParams } from "next/navigation";
import { makeStaticProps } from "../../../../../../lib/getStatic";

export default function Area() {
    const router = useRouter();
    const { t } = useTranslation(["content-exhibit"])
    const selector = useSelector((state: RootState) => state.exhibit);
    const dispatch = useDispatch()

    type imgFileExtType = ".png" | ".svg" | ".jpg" | ".PNG" | ".SVG" | ".JPG"
    const imgExts: imgFileExtType[] = [".png", ".svg", ".jpg"]
    const [imgFileExt, setImgFileExt] = useState<".png" | ".svg" | ".jpg" | ".PNG" | ".SVG" | ".JPG">(".png")
    let { query } = router
    let { locale } = query
    const { name, area } = query;
    locale = locale ? locale : nextI18nextConfig.i18n.defaultLocale
    let actExhibit!: exhibitType
    let actArea!: exportAreaType
    let exhibits!: exhibitType[]
    let exhibitCount: number
    let lastExhibit
    const [standByExhibit, setStandByExhibit] = useState<exhibitType | null>()
    guideInfo[locale as "zh-TW" | "en"].expoAreas.map((area) => {
        area.exhibits.map((exhibit: any) => {
            if (exhibit.alias == name) {
                let exhibitCount = exhibit.length
                // 目前的展點
                actExhibit = exhibit
                // 目前的展區
                actArea = area
                // 展點總數量
                lastExhibit = actArea.exhibits![actArea.exhibits!.length - 1]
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
        if (standByExhibit && standByExhibit != undefined) {
            dispatch(setActiveExhibitAlias(standByExhibit?.alias))
            dispatch(setActiveArea(area))
            location.href = `/${locale}/FreeMode/exhibit/${area}/${standByExhibit.alias}`
        }
    }, [standByExhibit])
    /** 儲存當前點位 */
    useEffect(() => {
        dispatch(setActiveExhibitAlias(name))
        dispatch(setActiveArea(area))
        if (actExhibit.alias == lastExhibit!.alias) {
            (document.querySelector("#next-btn") as HTMLElement)?.remove()
        }
    }, [])
    return (
        <BaseTemplate>
            {(actExhibit.featureImageFile != "-" && actExhibit.featureImageFile != "-0" && actExhibit.featureImageFile != "") ?
                <div
                    className="w-100 text-center d-flex align-items-center justify-content-center"
                >
                    <div style={{ width: '95vw', height: '95vw' }}>
                        <img
                            src={`/assets/images/FreeMode/${actExhibit.featureImageFolder}/${actExhibit.featureImageFile}.png`}
                            alt=""
                            className="exhibit-feature-img"
                            onError={(e) => {
                                //e.currentTarget.remove()
                                e.currentTarget.src = "/assets/images/no-img.png"
                            }}

                        />
                    </div>
                </div> : <div
                    className="w-100 text-center d-flex align-items-center justify-content-center"
                >
                    <div style={{ width: '95vw', height: '95vw' }}>
                        <img
                            src={`/assets/images/no-img.png`}
                            alt=""
                            className="exhibit-feature-img"
                            onError={(e) => {
                                e.currentTarget.remove()
                            }}

                        />
                    </div>
                </div>
            }
            {actExhibit.audioFileName == "" ?
                <div className="row align-items-center justify-content-center">
                    <div className="col-auto p-0">
                        <img id="prev-btn" src="/assets/images/icon/prev.svg" alt="" style={{ width: 50, height: "auto" }} onClick={prevExhibit} />
                    </div>
                    <div className="col p-0" style={{ overflow: "hidden", position: "relative" }}>
                        <div className="d-inline-flex">
                            <h4 className="text-start mt-3 text-20 ">{actExhibit.title}</h4>
                        </div>
                    </div>
                    <div className="col-auto p-0">
                        <img id="next-btn" src="/assets/images/icon/next.svg" alt="" style={{ width: 50, height: "auto" }} onClick={nextExhibit} />
                    </div>
                    <h6 className="text-start text-14 text--subtitle-gray">{actExhibit.subtitle}</h6>
                    <h6 className="text-start text-14 text--gray">{actArea?.title}</h6>
                </div>
                :
                <div className="w-100">
                    <div style={{ overflow: "hidden", position: "relative", margin: "0px auto" }}>
                        <div className="d-inline-flex">
                            <h4 className="text-start mt-3 text-20">{actExhibit.title}</h4>
                        </div>
                        <h6 className="text-start text-14 text--subtitle-gray">{actExhibit.subtitle}</h6>
                        <h6 className="text-start text-14 text--gray">{actArea?.title}</h6>
                    </div>
                </div>

            }
            {/** 新版data type */}
            {actExhibit.audioFileName != "" ?
                <>
                    <MusicPlayer
                        src={`/assets/audios/40min-tour-${locale}/${actExhibit.audioFileName}.mp3`}
                        prevExhibit={() => { prevExhibit() }}
                        nextExhibit={() => { nextExhibit() }}
                    />
                </> : null
            }
            <div className="col-12 text-14 mt-3">
                <div className="bg--secondary text--subititle-gray text-14 pd-1 border-radius-5 white-space-pre" style={{ lineHeight: '150%' }}>
                    <small className="text-gray">{t("exhibit_intro")}</small>
                    <br />
                    {actExhibit.description}
                </div>
            </div>
        </BaseTemplate>
    );
}


let getStaticProps = makeStaticProps(["content-exhibit", "component-template", "common", "language", "component-TopTabs", "component-ExhibitSearchBar"])
function getStaticPaths() {
    let paths: any[] = []
    let exhibits: { area: string, name: string }[] = []
    guideInfo["zh-TW"].expoAreas.map((area) => {
        area.exhibits.map((exhibit) => {
            if (exhibit.alias) {
                exhibits.push({
                    area: area.alias,
                    name: exhibit.alias
                })
            }
        })
    })
    let { i18n } = require("../../../../../../next-i18next.config")
    let { locales } = i18n
    exhibits.map((exhibit) => {
        locales.map((locale: string) => {
            paths.push({
                params: { area: exhibit.area, name: exhibit.name, locale: locale }
            })
        })
    })
    return {
        paths,
        fallback: false,
    };
}

export { getStaticProps, getStaticPaths }
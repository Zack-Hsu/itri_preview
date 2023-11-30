import Navigation from "../../../../components/Layout/Navigation/Navigation";
import BaseTemplate from "../../../../components/Template/BaseTemplate/BaseTemplate";
import { useTranslation } from 'next-i18next'
import { Provider } from 'react-redux'
import store from "../../../../store";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useRouter } from "next/router";
import guideInfo from "../../../../data/guide-info";
import { TourType } from "../../../../types/guide-ifno/TourMode/tour-typs";
import { useEffect, useState } from "react";
import Link from "next/link";
import { TourDataType } from "../../../../types/guide-ifno/TourMode/tour-data-type";
import { exhibitType } from "../../../../types/guide-ifno/exhibit-type";
import MusicPlayer from "../../../../components/MusicPlayer/MusicPlayer";
import TourTemplate from "../../../../components/Template/TourTemplate/TourTemplate";

export default function TourMode() {
    const { t } = useTranslation(["content-TourMode-TourAlias", "language", "content-home"])
    const { pathname, query, locale } = useRouter()
    const { TourAlias } = query
    const [activeTour, setActiveTour] = useState<TourType>()
    const [isShowAreaPosition, setIsShowAreaPosition] = useState<boolean>(false)
    const [actExhibitIdx, setActExhibitIdx] = useState<number>(0)
    const [actExhibit, setActExhibit] = useState<TourDataType>()
    const [countDown, setCountDown] = useState(30)

    /** 前往下個展點 */
    const nextExhibit = () => {
        if (activeTour) {
            if (actExhibitIdx < activeTour?.tourData.length) {
                setActExhibitIdx(actExhibitIdx + 1)
            }
        }
    }
    /** 前往前個展點 */
    const prevExhibit = () => {
        if (actExhibitIdx > 0) {
            setActExhibitIdx(actExhibitIdx - 1)
        }
    }
    useEffect(() => {
        setTimeout(() => {
            setIsShowAreaPosition(false)
        }, 30 * 1000);
        setActExhibit(activeTour?.tourData[actExhibitIdx]);
        setIsShowAreaPosition(true)
    }, [actExhibitIdx])
    useEffect(() => {
        if (isShowAreaPosition) {
            const countDownFunc = setInterval(() => {
                setCountDown((prevCount) => prevCount - 1)
            }, 1000)
            if (countDown <= 1) {
                clearInterval(countDownFunc)
                setCountDown(30)
            }
        }
    }, [isShowAreaPosition])
    useEffect(() => {
        let actTour!: TourType
        guideInfo[locale as "zh-TW" | "en"].tourList.map((tour: TourType) => {
            if (tour.tourIntro.alias == TourAlias) {
                actTour = tour
            }
        })
        setActiveTour(actTour)
        setActExhibit(actTour?.tourData[actExhibitIdx]);
    }, [])
    return (
        <TourTemplate>
            <Provider store={store}>
                {isShowAreaPosition ?
                    <div className="w-100 mt-3 text-center">
                        <h4>
                            請移動至此位置
                        </h4>
                        <h6 className="text-14">
                            雙指可放大看
                        </h6>
                        <img
                            src={`/assets/images/TourMode/${TourAlias}/area_no/${actExhibit?.map_no}.png`}
                            alt="" className="img-fluid mt-3"
                        />
                        <h6 className="text-14 text-center mt-3">
                            <small id="countdown">{countDown}</small>
                            {t("coutdown_notice")}
                        </h6>
                        <button className="btn btn--primary col-12 " onClick={() => { setIsShowAreaPosition(false) }}>我已經到達</button>
                    </div> :
                    <>
                        {actExhibit?.featureImageFile ?
                            <div className="w-100 text-center d-flex align-items-center justify-content-center" style={{ height: 325 }}>
                                <img
                                    src={`/assets/images/TourMode/${TourAlias}/${actExhibit?.featureImageFile}.png`}
                                    alt=""
                                    className="exhibit-feature-img"
                                />
                            </div> : null
                        }
                        {actExhibit?.audioFileName == "" ? <div className="row align-items-center">
                            <img src="/assets/images/icon/prev.svg" alt="" style={{ width: 75, height: "auto" }} onClick={prevExhibit} />
                            <div className="col">
                                <h4 className="text-center mt-3 text-20">{actExhibit?.title}</h4>
                                {/**<h6 className="text-center">{actArea.title}</h6>*/}
                                <h6 className="text-center text-12">{actExhibit.subtitle}</h6>
                            </div>
                            <img src="/assets/images/icon/next.svg" alt="" style={{ width: 75, height: "auto" }} onClick={nextExhibit} />
                        </div> :
                            <div className="w-100">
                                <h4 className="text-center mt-3 text-20">{actExhibit?.title}</h4>
                                {/**<h6 className="text-center">{actArea.title}</h6>*/}
                                <h6 className="text-center text-12">{actExhibit?.subtitle}</h6>
                            </div>

                        }
                        {/** 新版data type */}
                        {actExhibit?.audioFileName != "" ?
                            <>
                                <MusicPlayer
                                    src={`/assets/audios/${TourAlias}-tour-${locale}/${actExhibit?.audioFileName}.mp3`}
                                    isAutoPlay={true}
                                    isAutoNext={true}
                                    prevExhibit={() => { prevExhibit() }}
                                    nextExhibit={() => { nextExhibit() }}
                                />
                            </> : null
                        }
                        <div className="col-12 text-14 mt-3">
                            <small className="text-gray">{t("exhibit_intro")}</small>
                            <div className="description exhibit-description bg--secondary pd-1 border-radius-5">
                                {actExhibit?.description}
                            </div>
                        </div>
                    </>
                }

            </Provider>
        </TourTemplate>
    )
}

function AreaPositionSection(props: any) {
    return (
        <div className="w-100">
            <img src="" alt="" />
        </div>
    )
}

export async function getStaticProps(context: any) {
    // extract the locale identifier from the URL
    const { locale } = context
    return {
        props: {
            // pass the translation props to the page component
            ...(await serverSideTranslations(locale))
        },
    }
}
export async function getStaticPaths() {
    let paths: any[] = []
    let tours: string[] = []
    guideInfo["zh-TW"].tourList.map((tour: TourType) => {
        tours.push(tour.tourIntro.alias)
    })
    let { i18n } = require("../../../../next-i18next.config")
    let { locales } = i18n
    tours.map((tour) => {
        locales.map((locale: string) => {
            paths.push({
                params: { TourAlias: tour },
                locale: locale
            })
        })
    })
    return {
        paths,
        fallback: false,
    };
}


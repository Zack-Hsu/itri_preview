import Navigation from "../../../../../components/Layout/Navigation/Navigation";
import BaseTemplate from "../../../../../components/Template/BaseTemplate/BaseTemplate";
import { useTranslation } from 'next-i18next'
import { Provider } from 'react-redux'
import store from "../../../../../store";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useRouter } from "next/router";
import guideInfo from "../../../../../data/guide-info";
import { TourType } from "../../../../../types/guide-ifno/TourMode/tour-typs";
import { useEffect, useState } from "react";
import Link from "next/link";
import { TourDataType } from "../../../../../types/guide-ifno/TourMode/tour-data-type";
import { exhibitType } from "../../../../../types/guide-ifno/exhibit-type";
import MusicPlayer from "../../../../../components/MusicPlayer/MusicPlayer";
import TourTemplate from "../../../../../components/Template/TourTemplate/TourTemplate";
import TwoTabs from "../../../../../components/TwoTabs/TwoTabs";
import PlayList from "../../../../../components/PlayList/PlayList";
import Image from "next/image";
import useLocalStorage from "../../../../../utils/localStorage/useLocalStorage";
import Draggable from "react-draggable";
import usePinchZoom from "../../../../../utils/pinchZoom/usePinchZoom";
import removePinchZoomEventListener from "../../../../../utils/pinchZoom/removePinchZoomEventListener";
import PinchZoomElement from "../../../../../components/PinchZoomElment/PinchZoomElement";
import { makeStaticProps } from "../../../../../lib/getStatic";

type saveTourToLocalStorageType = {
    activeTourId?: number;
    actExhibitIdx: number;
    isComplete: boolean
}

export default function TourMode() {
    const { t } = useTranslation(["content-TourMode-Guiding", "language", "global"])
    const { pathname, query } = useRouter()
    let { locale } = query
    const { TourAlias } = query
    const [activeTour, setActiveTour] = useState<TourType>()
    const [isShowAreaPosition, setIsShowAreaPosition] = useState<boolean>(false)
    const [isShowGuideList, setIsShowGuideList] = useState<boolean>(false)
    const [actExhibitIdx, setActExhibitIdx] = useState<number>(0)
    const [actExhibit, setActExhibit] = useState<TourDataType>()
    const [actTab, setActTab] = useState<string>("detail")
    const [countDown, setCountDown] = useState(30)
    const [isDomLoad, setIsDomLoad] = useState(false)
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
    /** 當展點切換時 */
    useEffect(() => {
        if (activeTour) {
            //removePinchZoomEventListener(".pinchable")
            //usePinchZoom(".pinchable")
            const showAreaPos = () => { setIsShowAreaPosition(false); clearTimeout(setup) }
            let setup = setTimeout(showAreaPos, 30 * 1000);

            setActExhibit(activeTour?.tourData[actExhibitIdx]);
            setIsShowAreaPosition(true)
            let saveTourToLocalStorage: saveTourToLocalStorageType = { activeTourId: activeTour?.id, actExhibitIdx: actExhibitIdx, isComplete: false }
            if (activeTour?.tourData.length >= actExhibitIdx + 1) {
                saveTourToLocalStorage = { activeTourId: activeTour?.id, actExhibitIdx: actExhibitIdx, isComplete: true }
            }
            localStorage.setItem(`TourMode-${activeTour?.id}`, JSON.stringify(saveTourToLocalStorage))
        }
    }, [actExhibitIdx])
    /** 是否顯示區域時 - map 地圖指引 */
    useEffect(() => {
        if (isShowAreaPosition) {
            const countDownFunc = setInterval(() => {
                setCountDown((prevCount) => prevCount - 1)
            }, 1000)
            setTimeout(() => {
                clearInterval(countDownFunc)
                setCountDown(30)
            }, 30000)
            return () => {
                clearInterval(countDownFunc)
                setCountDown(30)
            }
        }
    }, [isShowAreaPosition])
    /** component loading 時 */
    useEffect(() => {
        let actTour!: TourType
        guideInfo[locale as "zh-TW" | "en"].tourList.map((tour: TourType) => {
            if (tour.tourIntro.alias == TourAlias) {
                actTour = tour
            }
        })
        setActiveTour(actTour)
        if (localStorage && localStorage[`TourMode-${actTour.id}`]) {
            let tourModeSavedInLocalStorage: saveTourToLocalStorageType = JSON.parse(localStorage[`TourMode-${actTour.id}`])
            setActExhibitIdx(tourModeSavedInLocalStorage['actExhibitIdx'])
            setActExhibit(actTour?.tourData[tourModeSavedInLocalStorage['actExhibitIdx']])
        } else {
            setActExhibit(actTour?.tourData[actExhibitIdx]);
        }
    }, [])
    return (
        <TourTemplate>
            <div style={{ height: 55, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <TwoTabs
                    showGuidingList={(isShow: boolean) => {
                        setIsShowGuideList(isShow)
                    }}
                />
            </div>
            {/** 判斷使否開啟導覽清單 */}
            {
                isShowGuideList ?
                    <div id="tour-mode-list" style={locale == 'en' ? { top: "135px" } : {}}>
                        <ul className="list-group list--group p-3" style={{ maxWidth: "720px", margin: '0 auto' }}>
                            {guideInfo[locale as "zh-TW" | "en"].tourList.map((tour: TourType) => {
                                if (tour.tourIntro.alias == TourAlias) {
                                    let units: string[] = []
                                    let ids: number[] = []
                                    tour.tourData.map((data: TourDataType, idx: number) => {
                                        if (units.indexOf(data.unit) == -1) {
                                            units.push(data.unit)
                                            ids.push(idx)
                                        }
                                    })
                                    return tour.tourData.map((data: TourDataType, idx: number) => {
                                        return (
                                            <>
                                                {ids.includes(idx) ?
                                                    <h6 className="text-16 text--light list-unit mt-2" style={{ padding: "0 1rem" }}>{data.unit}</h6>
                                                    : null
                                                }
                                                <li className={`list-group-item ${idx == actExhibitIdx ? "bg--primary" : "bg--body-dark"} border--secondary border-unset border-radius-5 mb-1`} >
                                                    <a className="row align-items-center text-decoration-none text--light"
                                                        onClick={() => {
                                                            setActExhibitIdx(idx);
                                                            (document.querySelector("#tab-detail") as HTMLElement).click()
                                                        }}>
                                                        <div className="col-3 d-flex align-items-center justify-content-center">
                                                            <div className="bg--secondary d-flex justify-content-center" style={{ height: 55, width: 55 }}>
                                                                {data.featureImageFile != "" ?
                                                                    <Image
                                                                        src={`/assets/images/TourMode/${TourAlias}/${data?.featureImageFile}.png`}
                                                                        alt=""
                                                                        className="cover-parent border-radius-5"
                                                                        width={55}
                                                                        height={55}
                                                                        loading="lazy"
                                                                    /> :
                                                                    <Image
                                                                        src={`/assets/images/no-img.png`}
                                                                        alt=""
                                                                        className="cover-parent border-radius-5"
                                                                        width={55}
                                                                        height={55}
                                                                        loading="lazy"
                                                                    />
                                                                }
                                                            </div>
                                                        </div>
                                                        {
                                                            idx == actExhibitIdx ?
                                                                <div className="col p-1">
                                                                    <h6 className="text-12 ellipsis-two-line">{data.subtitle}</h6>
                                                                    <h5 className="text-14 ellipsis-two-line">{data.title}</h5>
                                                                </div> :
                                                                <div className="col p-1">
                                                                    <h6 className="text-12 ellipsis-two-line text--dark-gray">{data.subtitle}</h6>
                                                                    <h5 className="text-14 ellipsis-two-line text--dark-gray">{data.title}</h5>
                                                                </div>

                                                        }
                                                    </a>
                                                </li>
                                            </>
                                        )
                                    })
                                }
                            })}
                        </ul>
                    </div>
                    : null
            }
            {/*** 播放內容 or 導覽地圖 */}
            {
                isShowAreaPosition && activeTour && (actExhibitIdx < activeTour?.tourData.length) ?// 打開導覽地圖
                    (
                        <div className="animate__animated animate__fadeIn" style={{ height: 'calc(100vh - 115px)', display: isShowGuideList ? "none" : 'flex' }}>
                            <div className="w-100 mt-3 text-center">
                                <h4 className="text-20">
                                    {t("move_to_area")}
                                </h4>
                                <h6 className="text-16 text--gray mt-1">{actExhibit?.unit}</h6>

                                <h6 className="text-16 text--gray mt-1">{actExhibit?.subtitle}</h6>
                                <div className="overflow-hidden d-flex justify-content-center" style={{ maxWidth: "100vw", margin: "0 -1rem" }} >
                                    {/**
                                     * 
                                    <img src={`/assets/images/TourMode/${TourAlias}/area_no/${actExhibit?.map_no}.png`} alt="" className="img-fluid" />
                                     */}
                                    <PinchZoomElement>
                                        <img className="img-fluid pinchable" src={`/assets/images/TourMode/${TourAlias}/area_no/${actExhibit?.map_no}.png`} alt="" />
                                    </PinchZoomElement>
                                    {/**
                                     * 
                                    <Draggable>
                                        <div
                                            key={actExhibitIdx}
                                            className="pinchable"
                                            style={{
                                                background: `url('/assets/images/TourMode/${TourAlias}/area_no/${actExhibit?.map_no}.png')`,
                                                backgroundRepeat: 'no-repeat',
                                                backgroundSize: "contain",
                                                width: '100%',
                                                height: "300px"
                                            }}
                                        />
                                    </Draggable>
                                     */}
                                </div>
                                <h6 className="text-14 mt-3">{t("pinch_to_zoom")}</h6>
                                <h6 className="text-14 text-center mt-3">
                                    <small id="countdown">{countDown}</small>
                                    {t("countdown_notice")}
                                </h6>
                                <button className="btn btn--primary col-12 d-flex align-items-center justify-content-center" style={{ height: 60 }} onClick={() => { setIsShowAreaPosition(false) }}>{t("arrived")}</button>
                            </div>
                        </div>
                    )
                    :
                    (activeTour && actExhibitIdx < activeTour?.tourData.length) ? //顯示播放內容
                        <div className="animate__animated animate__fadeIn">
                            <h6 className="text-14 pl-1 mb-3" onClick={() => { setIsShowAreaPosition(true) }}>
                                <img src="/assets/images/icon/Arrow-Left.svg" alt="" width={16} height={16} className="mr-1" />
                                {t("back_to_map")}
                            </h6>
                            {actExhibit?.featureImageFile != "" ?
                                <div className="w-100 text-center d-flex align-items-center justify-content-center" >
                                    <div style={{ height: '90vw', width: '90vw' }}>
                                        <img
                                            src={`/assets/images/TourMode/${TourAlias}/${actExhibit?.featureImageFile}.png`}
                                            alt=""
                                            className="exhibit-feature-img"
                                        />
                                    </div>
                                </div> :
                                <div className="w-100 text-center d-flex align-items-center justify-content-center" >
                                    <div style={{ height: '90vw', width: '90vw' }}>
                                        <img
                                            src={`/assets/images/no-img.png`}
                                            alt=""
                                            className="exhibit-feature-img"
                                        />
                                    </div>
                                </div>
                            }
                            {
                                actExhibit?.audioFileName == "" ?
                                    <div className="row align-items-center">
                                        <img src="/assets/images/icon/prev.svg" alt="" style={{ width: 75, height: "auto" }} onClick={prevExhibit} />
                                        <div className="col">
                                            <h4 className="text-start mt-3 text-20 marquee">{actExhibit?.title}</h4>
                                            <h6 className="text-center text-12">{actExhibit.subtitle}</h6>
                                        </div>
                                        <img src="/assets/images/icon/next.svg" alt="" style={{ width: 75, height: "auto" }} onClick={nextExhibit} />
                                    </div>
                                    :
                                    <div className="w-100">
                                        <div style={{ overflow: "hidden", position: "relative", margin: "0px auto" }}>
                                            <div className="d-inline-flex">
                                                <h4 className="text-start mt-3 text-20">{actExhibit?.title}</h4>
                                            </div>
                                            <h6 className="text-start text-12 text--subtitle-gray">{actExhibit?.subtitle}</h6>
                                            <h6 className="text-start text-12 text--gray">{actExhibit?.unit}</h6>
                                        </div>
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
                                    </div>
                            }
                        </div> :
                        <div className="d-flex align-items-center justify-content-center" style={{ height: 'calc(100vh - 115px)' }}>{/** 完成目前這個TourMode */}
                            <div className="w-100">
                                <h6 className="text-center text-20 text--light">{t("global.complete")}</h6>
                                <h6 className="text-center text-20 white-space-pre mt-3">{activeTour?.tourIntro.title}</h6>
                                <h6 className="text-center text-12 text--gray">{t("global.select_mode")}</h6>
                                {guideInfo[locale as 'zh-TW' | 'en'].tourList.map((tour: TourType) => {
                                    if (tour.tourIntro.alias == TourAlias) return null
                                    return (
                                        <Link
                                            className={`btn btn--primary w-100 mt-1 btn-height-60`}
                                            href={`/${locale}/TourMode/${tour.tourIntro.alias}`}
                                            onClick={() => {
                                                let savedToLocalStorageTourMode: saveTourToLocalStorageType = {
                                                    activeTourId: tour.id,
                                                    actExhibitIdx: 0,
                                                    isComplete: false
                                                }
                                                localStorage[`TourMode-${tour.id}`] = JSON.stringify(savedToLocalStorageTourMode)
                                            }}
                                        >
                                            {tour.tourIntro.linkText}
                                        </Link>
                                    )
                                })}
                                <Link className="btn btn--primary w-100 mt-2 btn-height-60" href={`/${locale}/FreeMode/area`}>{t("global.free_mode")}</Link>
                                <h6 className="text-14 mt-3 mb-3 text-center" style={{ color: "#C4C4C4" }}>{t("one_more_time")}</h6>
                                {guideInfo[locale as 'zh-TW' | 'en'].tourList.map((tour: TourType) => {
                                    if (tour.tourIntro.alias == TourAlias) {
                                        return (
                                            <Link
                                                className={`btn btn--secondary w-100 mt-1 btn-height-60`}
                                                href={`/${locale}/TourMode/${tour.tourIntro.alias}`}
                                                onClick={() => {
                                                    let savedToLocalStorageTourMode: saveTourToLocalStorageType = {
                                                        activeTourId: tour.id,
                                                        actExhibitIdx: 0,
                                                        isComplete: false
                                                    }
                                                    localStorage[`TourMode-${tour.id}`] = JSON.stringify(savedToLocalStorageTourMode)
                                                }}
                                            >
                                                {tour.tourIntro.linkText}
                                            </Link>
                                        )
                                    }
                                })}
                            </div>
                        </div>
            }
        </TourTemplate>
    )
}
let getStaticProps = makeStaticProps(["global", "content-TourMode-Guiding", "content-home", "component-template", "common", "language", "component-TopTabs", "component-ExhibitSearchBar", "component-TwoTabs"])
function getStaticPaths() {
    let paths: any[] = []
    let tours: string[] = []
    guideInfo["zh-TW"].tourList.map((tour: TourType) => {
        tours.push(tour.tourIntro.alias)
    })
    //let { i18n } = require("../../../../next-i18next.config")
    let { i18n } = require("../../../../../next-i18next.config")
    let { locales } = i18n
    tours.map((tour) => {
        locales.map((locale: string) => {
            paths.push({
                params: { TourAlias: tour, locale: locale },

            })
        })
    })
    return {
        paths,
        fallback: false,
    };
}

export { getStaticPaths, getStaticProps }
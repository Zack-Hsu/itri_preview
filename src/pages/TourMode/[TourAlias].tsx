import Navigation from "../../../components/Layout/Navigation/Navigation";
import BaseTemplate from "../../../components/Template/BaseTemplate/BaseTemplate";
import { useTranslation } from 'next-i18next'
import { Provider } from 'react-redux'
import store from "../../../store";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useRouter } from "next/router";
import guideInfo from "../../../data/guide-info";
import { TourType } from "../../../types/guide-ifno/TourMode/tour-typs";
import { useEffect, useState } from "react";
import Link from "next/link";
import TourTemplate from "../../../components/Template/TourTemplate/TourTemplate";
import NoTopTabTemplate from "../../../components/Template/NoTopTabTemplate/NoTopTabTemplate";

export default function TourMode() {
    const { t } = useTranslation(["content-TourMode-TourAlias", "language", "content-home"])
    const { pathname, query, locale } = useRouter()
    const { TourAlias } = query
    const [activeTour, setActiveTour] = useState<TourType>()
    useEffect(() => {
        let actTour!: TourType
        guideInfo[locale as "zh-TW" | "en"].tourList.map((tour: TourType) => {
            if (tour.tourIntro.alias == TourAlias) {
                actTour = tour
            }
        })
        setActiveTour(actTour)
    }, [])
    return (
        <NoTopTabTemplate>
            <div className="row p-1" style={{ width: 280, margin: "0 auto" }}>
                <h4 className="mt-3 text-center text-20">{activeTour?.tourIntro.title}</h4>
                <p className="text-16 text-center text--gray">
                    {activeTour?.tourIntro.intro}
                </p>
                <div className="text-center mt-3 text--gray">
                    <small>{t("notice")}</small>
                </div>
                <div className="col-12 text-center mt-1">
                    <Link className="btn btn--primary col-8" href={`/${locale}/TourMode/Guiding/${TourAlias}`}>{t("start_btn")}</Link>
                </div>
            </div>
        </NoTopTabTemplate>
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
    let { i18n } = require("../../../next-i18next.config")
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


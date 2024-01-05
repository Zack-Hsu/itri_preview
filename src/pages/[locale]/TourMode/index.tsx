import Navigation from "../../../../components/Layout/Navigation/Navigation";
import BaseTemplate from "../../../../components/Template/BaseTemplate/BaseTemplate";
import { useTranslation } from 'next-i18next'
import { Provider } from 'react-redux'
import store from "../../../../store";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Link from "next/link";
import { useRouter } from "next/router";
import guideInfo from "../../../../data/guide-info";
import { useEffect, useState } from "react";
import { TourType } from "../../../../types/guide-ifno/TourMode/tour-typs";
import { makeStaticProps } from "../../../../lib/getStatic";

export default function TourMode() {
    const { locale, pathname } = useRouter()
    const [tours, setTours] = useState<any[]>()
    const { t } = useTranslation(["content-TourMode-Index", "language", "content-home"])
    useEffect(() => {
        let tourList = guideInfo[locale as "zh-TW" | "en"].tourList.map((tour: TourType) => {
            return tour
        })
        setTours(tourList)
    }, [])
    return (
        <BaseTemplate>
            <Provider store={store}>
                {tours?.map((tour: TourType) => {
                    return (
                        <div className="w-100 text-center">
                            <Link className="btn btn--secondary w-100" href={`/${locale}/TourMode/${tour.tourIntro.alias}`} >
                                <img src="/assets/images/icon/globe.svg" alt="" />
                                {tour.tourIntro.title}
                            </Link>
                        </div>
                    )
                })}
            </Provider>
        </BaseTemplate>
    )
}


let getStaticProps = makeStaticProps(["content-TourMode-Index", "content-home", "component-template", "common", "language", "component-TopTabs", "component-ExhibitSearchBar"])
function getStaticPaths() {
    let paths: any[] = []
    let { i18n } = require("../../../../next-i18next.config")
    let { locales } = i18n
    locales.map((locale: string) => {
        paths.push({
            params: { locale: locale }
        })
    })
    return {
        paths,
        fallback: false,
    };
}

export { getStaticProps, getStaticPaths }


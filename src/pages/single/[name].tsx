import { useRouter } from "next/router";
import BaseTemplate from "../../../components/Template/BaseTemplate/BaseTemplate";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import PlayList from "../../../components/PlayList/PlayList";
import guideInfo from "../../../data/guide-info";
import nextI18nextConfig from "../../../next-i18next.config";
import { useTranslation } from "next-i18next";
import Carousel from "../../../components/Carousel/Carousel";

export default function Area() {
    const router = useRouter();
    const { t } = useTranslation(["content-area"])
    let { locale, query } = router
    locale = locale ? locale : nextI18nextConfig.i18n.defaultLocale
    const { name } = query;
    let spots: any[] = []
    let area
    guideInfo["zh-TW"].expoAreas.map((itm) => {
        if (itm.alias == name) {
            spots = itm.spots
            area = itm
        }
    })
    return (
        <BaseTemplate>
            <Carousel></Carousel>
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
    let spots: string[]
    guideInfo["zh-TW"].expoAreas.map((area) => {
        area.spots.map((spot) => {
            spots.push(spot.title)
        })
    })
    let { i18n } = require("../../../next-i18next.config")
    let { locales } = i18n
    spots.map((spot) => {
        locales.map((locale: string) => {
            paths.push({
                params: { name: spot },
                locale: locale
            })
        })
    })
    return {
        paths,
        fallback: false,
    };
}

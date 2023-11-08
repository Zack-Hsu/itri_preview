import { useRouter } from "next/router";
import BaseTemplate from "../../../components/Template/BaseTemplate/BaseTemplate";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import PlayList from "../../../components/PlayList/PlayList";
import guideInfo from "../../../data/guide-info";
import nextI18nextConfig from "../../../next-i18next.config";

export default function Area() {
    const router = useRouter();
    let { locale, query } = router
    locale = locale ? locale : nextI18nextConfig.i18n.defaultLocale
    const { name } = query;
    let spots: any[] = []
    guideInfo["zh-TW"].expoAreas.map((itm) => {
        if (itm.title == name) {
            spots = itm.spots
        }
    })
    return (
        <BaseTemplate>
            <h1>{name}</h1>
            {spots.length > 0 ?
                <PlayList data={spots} /> : null
            }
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
    let areas: string[] = guideInfo["zh-TW"].expoAreas.map((area) => { return area.title })
    let { i18n } = require("../../../next-i18next.config")
    let { locales } = i18n
    areas.map((area) => {
        locales.map((locale: string) => {
            paths.push({
                params: { name: area },
                locale: locale
            })
        })
    })
    return {
        paths,
        fallback: false,
    };
}

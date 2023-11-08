import { useRouter } from "next/router";
import BaseTemplate from "../../../components/Template/BaseTemplate/BaseTemplate";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function TourGuide() {
    const router = useRouter();
    const { locale, query } = router
    const { name } = query;
    return (
        <BaseTemplate>
            <div>
                <h6>語系: {locale}</h6>
                <h1> {name}</h1>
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
    let tours: string[] = ["draytek", "acs"]
    let { i18n } = require("../../../next-i18next.config")
    let { locales } = i18n
    tours.map((tour) => {
        locales.map((locale: string) => {
            paths.push({
                params: { name: tour },
                locale: locale
            })
        })
    })
    return {
        paths,
        fallback: false,
    };
}

import { useRouter } from "next/router";
import BaseTemplate from "../../../../components/Template/BaseTemplate/BaseTemplate";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import PlayList from "../../../../components/PlayList/PlayList";
import guideInfo from "../../../../data/guide-info";
import { useTranslation } from "next-i18next";
import AreaList from "../../../../components/AreaList/AreaList";

export default function Area() {
    const router = useRouter();
    let { locale, query } = router
    const { name } = query;
    const { t } = useTranslation(["content-area"])
    return (
        <BaseTemplate>
            <div className="w-100">
                <img src="/assets/images/guide-map.png" alt="" className="img-fluid" />
            </div>
            <h4 className="text-center mt-3 text-20">- {t("self-guide")} -</h4>
            <div className="w-100 text-center">
                <small className="text-center mt-1 text-14 text--dark-gray">{t("select-area")}</small>
            </div>
            <div className="container mt-3">
                <AreaList data={guideInfo[locale as "zh-TW" | "en"].expoAreas} />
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

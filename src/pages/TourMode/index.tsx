import Navigation from "../../../components/Layout/Navigation/Navigation";
import BaseTemplate from "../../../components/Template/BaseTemplate/BaseTemplate";
import { useTranslation } from 'next-i18next'
import { Provider } from 'react-redux'
import store from "../../../store";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function TourMode() {
    const { t } = useTranslation(["content-TourMode-Index", "language", "content-home"])
    return (
        <BaseTemplate>
            <Provider store={store}>
                <div className="w-100 text-center">
                    <a className="btn btn--secondary w-100" href='/en/FreeMode/area'>
                        <img src="/assets/images/icon/globe.svg" alt="" />
                        {t("20min_tour")}
                    </a>
                </div>
                <div className="w-100 text-center mt-3">
                    <a className="btn btn--secondary w-100" href='/zh-TW/FreeMode/area'>
                        <img src="/assets/images/icon/globe.svg" alt="" />
                        {t("40min_tour")}
                    </a>
                </div>
            </Provider>
        </BaseTemplate>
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

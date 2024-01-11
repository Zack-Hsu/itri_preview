import { useRouter } from "next/router";
import BaseTemplate from "../../../../../components/Template/BaseTemplate/BaseTemplate";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import PlayList from "../../../../../components/PlayList/PlayList";
import guideInfo from "../../../../../data/guide-info";
import nextI18nextConfig from "../../../../../next-i18next.config";
import { useTranslation } from "next-i18next";
import { LanguageEnum } from "../../../../../types/global-types";
import { exportAreaType } from "../../../../../types/guide-ifno/expoArea-type";
import { exhibitType } from "../../../../../types/guide-ifno/exhibit-type";
import Draggable from "react-draggable";
import { makeStaticProps } from "../../../../../lib/getStatic";

export default function Area() {
    // use router
    const router = useRouter();
    const { t } = useTranslation(["content-area"])
    let { query } = router
    // locale 從 query 中取得
    let { locale, name } = query
    // 檢查是否是有效的 LanguageEnum 值
    locale = locale ? locale : nextI18nextConfig.i18n.defaultLocale
    let exhibits: exportAreaType["exhibits"] = []
    let area: any;
    guideInfo[locale as LanguageEnum.EN | LanguageEnum.ZH_TW].expoAreas.map((itm: exportAreaType) => {
        if (itm.alias == name) {
            exhibits = itm.exhibits
            area = itm
        }
    })
    return (
        <BaseTemplate>
            <br />
            <h4 className="text-center text-16">{area.title}</h4>
            <br />
            <div className="row">
                <img className="img-fluid" src={area.featureImage} alt="" />
            </div>
            <div className="col-12 mt-3">
                <p className="bg--dark description text-start text--subtitle-gray white-space-pre" style={exhibits.length == 0 ? { maxHeight: 'unset' } : {}}>
                    {area.description}
                </p>
            </div>
            {exhibits.length > 0 ?
                <PlayList title={area.title} data={exhibits} area={area} /> : null
            }
        </BaseTemplate>
    );
}



let getStaticProps = makeStaticProps(["content-area", "component-template", "common", "language", "component-TopTabs", "component-ExhibitSearchBar"])
function getStaticPaths() {
    let paths: any[] = []
    let areas: string[] = guideInfo["zh-TW"].expoAreas.map((area) => { return area.alias })
    let { i18n } = require("../../../../../next-i18next.config")
    let { locales } = i18n
    areas.map((area) => {
        locales.map((locale: string) => {
            paths.push({
                params: { name: area, locale: locale }
            })
        })
    })
    return {
        paths,
        fallback: false,
    };
}
export { getStaticProps, getStaticPaths }
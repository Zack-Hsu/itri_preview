import { useEffect, useState } from "react"
import { useTranslation } from 'next-i18next';
import { useRouter } from "next/router";
const i18nConf = require("../../../next-i18next.config").i18n


export default function LanguageSelector(
    props: { show: boolean }
) {
    const { show } = props
    const { locales } = i18nConf
    //const [pathname, setPathname] = useState("")
    const { t, i18n } = useTranslation(["language"]);
    let { pathname, query, asPath } = useRouter();
    let { locale } = query
    asPath = asPath.replace(locale as "en/" | "zh-TW/", "")
    useEffect(() => {
    }, [])
    return (
        <ul className={`dropdown-menu ${show ? 'active' : ''}`} style={{ position: "absolute", right: 0 }}>
            {locales.map((itm: string, idx: number) => {
                if (locale == itm) {
                    return (
                        <li className="dropdown-item text-center" key={idx}>
                            <img src="/assets/images/icon/check.svg" alt="" />
                            {t(itm)}
                        </li>
                    )
                }
                return (
                    <li
                        className="dropdown-item text-center"
                        key={idx}
                        onClick={() => {
                            i18n.changeLanguage(itm)

                            location.href = `/${itm}/${asPath}`
                        }}>
                        {t(itm)}
                    </li>
                )
            })}
        </ul>
    )
}
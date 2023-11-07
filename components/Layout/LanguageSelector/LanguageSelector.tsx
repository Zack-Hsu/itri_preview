import { useEffect, useState } from "react"
import { useTranslation } from 'next-i18next';
import { useRouter } from "next/router";

const i18nConf = require("../../../next-i18next.config").i18n


export default function LanguageSelector() {
    const { locales } = i18nConf
    //const [pathname, setPathname] = useState("")
    const { t, i18n } = useTranslation(["language"]);
    let { pathname, query } = useRouter();

    useEffect(() => {
        //setPathname(pathname)

    }, [])
    return (
        <ul className="dropdown-menu">
            {locales.map((itm: string, idx: number) => {
                if (pathname == itm) {
                    return <li className="dropdown-item" key={idx}>
                        <img src="/assets/images/icon/check.svg" alt="" />
                        {t(itm)}
                    </li>

                }
                return (
                    <li
                        className="dropdown-item"
                        key={idx}
                        onClick={() => {
                            i18n.changeLanguage(itm)
                            //useRouter().push({ pathname, query }, undefined, { locale: itm })
                        }}>
                        {t(itm)}
                    </li>
                )
            })}
        </ul>
    )
}
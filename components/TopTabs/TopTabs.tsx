import { useRouter } from "next/router"
import { useEffect, useState } from "react"
import { useTranslation } from 'next-i18next';

export default function TopTabs() {
    const router = useRouter()
    const { locale, pathname } = router
    const { t, i18n } = useTranslation(["component-TopTabs"]);
    const [activeTab, setActiveTab] = useState<string>("all")
    useEffect(() => {
        switch (pathname) {
            case "/FreeMode/exhibit/[name]":
                setActiveTab("detail")
                break;
            case "/FreeMode/area/[name]":
                setActiveTab("list")
                break;
        }

    }, [])
    return (
        <div className="container mt-3 mb-3">
            <ul className="nav nav-pills nav-justified">
                <li className="nav-item">
                    <a className={`nav-link ${activeTab == 'all' ? 'active' : ""}`} aria-current="page" href={`/${locale}/FreeMode/area`}>{t("overview")}</a>
                </li>
                <li className="nav-item">
                    <a className={`nav-link ${activeTab == 'list' ? 'active' : ""}`} href={`/${locale}/FreeMode/area/`}>{t("list")}</a>
                </li>
                <li className="nav-item">
                    <a className={`nav-link ${activeTab == 'detail' ? 'active' : ""}`} href="#">{t("detail")}</a>
                </li>
            </ul>
        </div >

    )
}
import { useRouter } from "next/router"
import { useEffect, useState } from "react"
import { useTranslation } from 'next-i18next';

export default function TwoTabs(props: any) {
    const router = useRouter()
    const { locale, pathname } = router
    const { t, i18n } = useTranslation(["component-TwoTabs"]);
    const [activeTab, setActiveTab] = useState<string>("detail")
    useEffect(() => {
        if (activeTab == 'all') {
            props.showGuidingList(true)
        } else {
            props.showGuidingList(false)
        }
    }, [activeTab])
    useEffect(() => {
        switch (pathname) {
            case "/[locale]/TourMode/[TourAlias]":
                setActiveTab("detail")
                break;
            case "/[locale]/TourMode/Guiding/[TourAlias]":
                setActiveTab("detail")
                break;
        }
    }, [])
    return (
        <>
            <div className="container mt-3 mb-3">
                <ul className="nav nav-pills nav-justified">
                    <li className="nav-item">
                        <a id="tab-all" className={`nav-link ${activeTab == 'all' ? 'active' : ""}`} aria-current="page" onClick={() => { setActiveTab("all") }}>{t("list")}</a>
                    </li>
                    <li className="nav-item">
                        <a id="tab-detail" className={`nav-link ${activeTab == 'detail' ? 'active' : ""}`} onClick={() => { setActiveTab("detail") }}>{t("detail")}</a>
                    </li>
                </ul>
            </div >
        </>

    )
}
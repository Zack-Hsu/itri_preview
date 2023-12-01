import { useRouter } from "next/router"
import { useEffect, useState } from "react"
import { useTranslation } from 'next-i18next';

export default function TopTabs() {
    const router = useRouter()
    const { locale, pathname } = router
    const { t, i18n } = useTranslation(["component-TopTabs"]);
    const [activeTab, setActiveTab] = useState<string>("all")
    const [exhibitLink, setExhibitLink] = useState<string | null>()
    const [areaLink, setAreaLink] = useState<string | null>()
    useEffect(() => {
        switch (pathname) {
            case "/FreeMode/exhibit/[name]":
                setActiveTab("detail")
                break;
            case "/FreeMode/area/[name]":
                setActiveTab("list")
                break;
        }
        //activeExhibit
        //activeArea
        if (localStorage.getItem("activeExhibit")) {
            setExhibitLink(`/${locale}/FreeMode/exhibit/${localStorage.getItem("activeExhibit")}`)
        }
        if (localStorage.getItem("activeArea")) {
            setExhibitLink(`/${locale}/FreeMode/area/${localStorage.getItem("activeArea")}`)

        }
    }, [])
    return (
        <div className="container mt-3 mb-3">
            <ul className="nav nav-pills nav-justified">
                <li className="nav-item">
                    <a className={`nav-link ${activeTab == 'all' ? 'active' : ""}`} aria-current="page" href={`/${locale}/FreeMode/area`}>{t("overview")}</a>
                </li>
                <li className="nav-item">
                    <a className={`nav-link ${activeTab == 'list' ? 'active' : ""}`}
                        onClick={() => {
                            if (areaLink) {
                                location.href = areaLink
                            }
                            else {
                                alert("你尚未進入展覽")
                            }
                        }}
                    >{t("list")}</a>
                </li>
                <li className="nav-item">
                    <a className={`nav-link ${activeTab == 'detail' ? 'active' : ""}`} onClick={() => {
                        if (exhibitLink) {
                            location.href = exhibitLink
                        }
                        else {
                            alert("你尚未進入展覽")
                        }
                    }}>{t("detail")}</a>
                </li>
            </ul>
        </div >

    )
}
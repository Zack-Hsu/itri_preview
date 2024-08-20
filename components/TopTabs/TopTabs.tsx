import { useRouter } from "next/router"
import { useEffect, useState } from "react"
import { useTranslation } from 'next-i18next';
import useActiveExhibit from "../../utils/localStorage/useActiveExhibit";

export default function TopTabs() {
    const router = useRouter()
    const { pathname, query } = router
    let { locale } = query
    const { t, i18n } = useTranslation(["component-TopTabs"]);
    const [activeTab, setActiveTab] = useState<string>("all")
    const [exhibitLink, setExhibitLink] = useState<string | null>()
    const [areaLink, setAreaLink] = useState<string | null>()
    useEffect(() => {
        switch (pathname) {
            case "/[locale]/FreeMode/exhibit/[area]/[name]":
                setActiveTab("detail")
                setAreaLink(`/${locale}/FreeMode/area/${query.area}/`)
                break;
            case "/[locale]/FreeMode/area/[name]":
                setActiveTab("list")
                break;
        }
        let { activeExhibit, activeArea } = useActiveExhibit()
        if (activeExhibit && activeArea) {
            setExhibitLink(`/${locale}/FreeMode/exhibit/${activeArea}/${activeExhibit}`)
        }
        if (activeArea) {
            setAreaLink(`/${locale}/FreeMode/area/${activeArea}`)
        }
    }, [])
    return (
        <div className="container mt-3 mb-3">
            <ul className="nav nav-pills nav-justified">
                <li className="nav-item">
                    <a className={`nav-link ${activeTab == 'all' ? 'active' : ""}`} aria-current="page" href={`/${locale}/FreeMode/area`}>{t("overview")}</a>
                </li>
                <li className="nav-item cursor-pointer">
                    <a className={`nav-link ${activeTab == 'list' ? 'active' : ""}`}
                        onClick={() => {
                            if (areaLink) {
                                location.href = areaLink
                            }
                            else {
                                if (locale == "en") {
                                    alert("Please return to the Overview and select an area to learn more about the exhibits")
                                } else {
                                    alert("請點回展區總覽，選擇導覽區域，了解更多展品")
                                }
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
                            if (locale == "en") {
                                alert("Please return to the Overview and select an area to learn more about the exhibits")
                            } else {
                                alert("請點回展區總覽，選擇導覽區域，了解更多展品")
                            }
                        }
                    }}>{t("detail")}</a>
                </li>
            </ul>
        </div >

    )
}
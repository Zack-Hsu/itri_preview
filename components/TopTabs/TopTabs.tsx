import { useRouter } from "next/router"
import { useEffect, useState } from "react"

export default function TopTabs() {
    const router = useRouter()
    const { locale, pathname } = router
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
                    <a className={`nav-link ${activeTab == 'all' ? 'active' : ""}`} aria-current="page" href={`/${locale}/FreeMode/area`}>展區總覽</a>
                </li>
                <li className="nav-item">
                    <a className={`nav-link ${activeTab == 'list' ? 'active' : ""}`} href={`/${locale}/FreeMode/area/`}>展品列表</a>
                </li>
                <li className="nav-item">
                    <a className={`nav-link ${activeTab == 'detail' ? 'active' : ""}`} href="#">詳細資訊</a>
                </li>
            </ul>
        </div >

    )
}
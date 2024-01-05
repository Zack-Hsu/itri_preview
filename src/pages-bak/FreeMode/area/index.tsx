import { useRouter } from "next/router";
import BaseTemplate from "../../../../components/Template/BaseTemplate/BaseTemplate";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import PlayList from "../../../../components/PlayList/PlayList";
import guideInfo from "../../../../data/guide-info";
import { useTranslation } from "next-i18next";
import AreaList from "../../../../components/AreaList/AreaList";
import { useEffect } from "react";
import Draggable from "react-draggable";
import usePinchZoom from "../../../../utils/pinchZoom/usePinchZoom";

export default function Area() {
    const router = useRouter();
    let { locale, query } = router
    const { name } = query;
    const { t } = useTranslation(["content-area"])
    useEffect(() => {
        usePinchZoom(".pinchable")
    }, [])
    return (
        <BaseTemplate>
            <div className="overflow-hidden d-flex justify-content-center" style={{ width: "100vw", margin: "0 -1rem" }} >
                {/**
                 * 
                <img src="/assets/images/guide-map.png" alt="" className="img-fluid" />
                */}
                <div className="w-100 d-flex justify-content-center" style={{ background: "rgb(103, 106, 107)" }}>
                    <Draggable
                        bounds={{ top: -150, bottom: 150, left: -150, right: 150 }}
                        defaultPosition={{ x: 0, y: 0 }}
                    >
                        <img className="pinchable img-fluid" src="/assets/images/guide-map.png" alt="" />
                        {/**
                     * 
                    <div className="pinchable" style={{ backgroundImage: "url('/assets/images/guide-map.png')", backgroundRepeat: 'no-repeat', width: '100%', height: "300px" }}></div>
                     */}
                    </Draggable>
                </div>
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

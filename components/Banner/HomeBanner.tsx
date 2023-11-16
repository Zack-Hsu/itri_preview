import { useTranslation } from "next-i18next"

export default function HomeBanner() {
    const { t } = useTranslation(["content-home"]);

    return (
        <div className="w-100 bg-light p-3">
            <div className="row">
                <div className="col-8 text-dark border-end">
                    <h5>{t("banner.title.0")}</h5>
                    <h5>{t("banner.title.1")}</h5>
                    <h5>{t("banner.title.2")}</h5>
                    <div className="col-12"><small>{t("banner.description.0")}</small></div>
                    <div className="col-12"><small>{t("banner.description.1")}</small></div>
                    <div className="col-12"><small>{t("banner.description.2")}</small></div>
                </div>
                <div className="col-4"></div>
            </div>
        </div>
    )
}
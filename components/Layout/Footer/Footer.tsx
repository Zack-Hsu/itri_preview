import { useRouter } from "next/router"
import { useTranslation } from 'next-i18next';

export default function Footer() {
    const router = useRouter()
    const { pathname, query } = router
    let { locale } = query
    const { t, i18n } = useTranslation(["footer"]);
    return (
        <div className="w-100 text-center" style={{ marginBottom: 30 }}>
            <div
                dangerouslySetInnerHTML={{
                    __html: `
                    <script>
                        document.querySelectorAll("img").forEach((itm)=>{
                            itm.addEventListener("error",()=>{
                                itm.setAttribute("src","/assets/images/no-img.png?param=error")
                            })
                        })
                    </script>
                ` }}
            />
            <small id="footer" className="w-100 ">{t("intellectual_property_rights")}</small>
        </div>
    )
}
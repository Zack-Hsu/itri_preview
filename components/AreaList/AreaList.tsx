import { useRouter } from "next/router"
import { useTranslation } from 'next-i18next';
import Link from "next/link";


interface props {
    data: any[]
}

export default function AreaList(props: props) {
    const { locale } = useRouter()
    const { data } = props
    const { t, i18n } = useTranslation();
    return (
        <ul className="list-group list--group" style={{ maxWidth: "540px" }}>
            {data.map((itm: any) => {
                return (
                    <li
                        className="list-group-item radius-5px bg--secondary border--secondary p-0 mb-2 cursor-pointer"
                        onClick={() => {
                            //i18n.changeLanguage(locale)
                            //location.href = `/FreeMode/area/${itm.alias}`
                        }}
                    >
                        <Link className="col-12 text-light text-decoration-none" href={`/${locale}/FreeMode/area/${itm.alias}`}>
                            <div className="row align-items-center">
                                <div className="col-auto">
                                    <div style={{ width: 60, height: 60 }}>
                                        <img src={itm.featureImage || "/assets/images/test.png"} alt="" className="cover-parent" />
                                    </div>
                                </div>
                                <div className="col-8" style={{ padding: '.5rem' }} >
                                    <h6 className="text-15 ellipsis-two-line">{itm.title}</h6>
                                </div>
                            </div>
                        </Link>
                    </li>
                )
            })}

        </ul>
    )
}
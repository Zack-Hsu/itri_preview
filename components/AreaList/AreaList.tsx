import { useRouter } from "next/router"
import { useTranslation } from 'next-i18next';
import { useEffect, useState } from "react"
import Link from "next/link";
import Image from "next/image";


interface props {
    data: any[]
}

export default function AreaList(props: props) {
    const { query } = useRouter()
    let { locale } = query
    const { data } = props
    const { t, i18n } = useTranslation();
    const [isImgOk, setIsImgOk] = useState<boolean>(false)
    return (
        <ul className="list-group list--group">
            {data.map((itm: any, idx: number) => {
                //${isImgOk ? "" : "place-holder-shimmer"}
                return (
                    <li
                        key={idx}
                        className={`list-group-item radius-5px bg--secondary border--secondary p-0 mb-05 cursor-pointer `}
                        onClick={() => {
                            //i18n.changeLanguage(locale)
                            //location.href = `/FreeMode/area/${itm.alias}`
                        }}
                        style={{ height: 60 }}
                    >
                        <Link className="col-12 text-light text-decoration-none" href={`/${locale}/FreeMode/area/${itm.alias}`}>
                            <div className="row align-items-center">
                                <div className="col-auto">
                                    <div style={{ width: 60, height: 60 }}>
                                        <img
                                            src={itm.featureImage}
                                            width={60}
                                            height={60}
                                            alt=""
                                            className="cover-parent"
                                            onError={(e) => {
                                                e.currentTarget.src = "/assets/images/no-img.png"
                                            }}
                                        />
                                    </div>
                                </div>
                                <div className="col-8" style={{ padding: '1rem .1rem' }} >
                                    <h6 className="text-15 ellipsis-two-line mb-0">{itm.title}</h6>
                                </div>
                            </div>
                        </Link>
                    </li>
                )
            })}

        </ul>
    )
}
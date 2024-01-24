import { useRouter } from "next/router"
import { exhibitType } from "../../types/guide-ifno/exhibit-type"
import { useSelector } from "react-redux"
import { RootState } from "../../store"
import Link from "next/link"
import { exportAreaType } from "../../types/guide-ifno/expoArea-type"
import { useEffect, useState } from "react"
import useActiveExhibit from "../../utils/localStorage/useActiveExhibit"
import Image from "next/image"
import UImage from "../UImage/UImage"

interface props {
    title: string
    data: any[]
    area?: exportAreaType
}



export default function PlayList(props: props) {
    let { data, area } = props
    let { locale } = useRouter().query
    const [activeArea, setActiveArea] = useState<string | null>()
    const [activeExhibit, setActiveExhibit] = useState<string | null>()
    useEffect(() => {
        const { activeArea, activeExhibit } = useActiveExhibit()
        setActiveArea(activeArea)
        setActiveExhibit(activeExhibit)
    }, [])
    if (area) {
        return (
            <ul className="list-group list--group">
                {data.map((itm: exhibitType) => {
                    let isActive: boolean = `/${area?.alias}/${itm.alias}` == `/${activeArea}/${activeExhibit}` ? true : false
                    return (
                        <li className={`list-group-item ${isActive ? "bg--primary" : "bg--none"} mb-1 border-radius-5`} style={{ padding: '0 .25rem', border: 'unset' }}>
                            <Link
                                className={`row align-items-center text-decoration-none text--light pd-1`}
                                href={`/${locale}/FreeMode/exhibit/${area?.alias}/${itm.alias}`}
                            >
                                <div className="col-3 d-flex align-items-center justify-content-center">
                                    <div className="bg--secondary d-flex justify-content-center" style={{ height: 55, width: 55 }}>
                                        {/**
                                         * 
                                        <Image
                                            src={(itm.featureImageFile != "-" && itm.featureImageFile != "") ?
                                                `/assets/images/FreeMode/${itm.featureImageFolder}/${itm.featureImageFile}.png` :
                                                "/assets/images/no-img.png"
                                            }
                                            width={55}
                                            height={55}
                                            fill={false}
                                            alt=""
                                            className="cover-parent border-radius-5"
                                            loading="lazy"

                                        />
                                         */}
                                        <UImage
                                            imgSrc={(itm.featureImageFile != "-" && itm.featureImageFile != "" && itm.featureImageFile != "-0") ?
                                                `/assets/images/FreeMode/${itm.featureImageFolder}/${itm.featureImageFile}.png` :
                                                `/assets/images/no-img.png?featureImageFile=${itm.featureImageFile}`
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="col p-1">
                                    <h6 className="text-14 text--light-white">{itm.subtitle}</h6>
                                    <h5 className="text-16 ellipsis-two-line">{itm.title}</h5>
                                </div>
                            </Link>
                        </li>
                    )
                })}
            </ul>
        )
    } else {
        /** 使用搜尋時 */
        return (
            <ul className="list-group list--group" style={{ maxWidth: "540px" }}>
                {data.map((itm: any) => {
                    return (
                        <li className="list-group-item bg--none border--secondary mb-1 border-radius-5" style={{ padding: '0 .25rem', border: "unset" }}>
                            <Link className="row align-items-center text-decoration-none text--light pd-1" href={`/${locale}/FreeMode/exhibit/${itm.areaAlias}/${itm.alias}`}>
                                <div className="col-3 d-flex align-items-center justify-content-center">
                                    <div className="bg--secondary d-flex justify-content-center" style={{ height: 55, width: 55 }}>
                                        <UImage
                                            imgSrc={(itm.featureImageFile != "-" && itm.featureImageFile != "" && itm.featureImageFile != "-0") ?
                                                `/assets/images/FreeMode/${itm.featureImageFolder}/${itm.featureImageFile}.png` :
                                                `/assets/images/no-img.png?featureImageFile=${itm.featureImageFile}`
                                            }
                                        />
                                        {/*<img src={`/assets/images/FreeMode/${itm.featureImageFolder}/${itm.featureImageFile}.png`} alt="" className="cover-parent border-radius-5" />*/}
                                    </div>
                                </div>
                                <div className="col p-1">
                                    <h6 className="text-12">{itm.subtitle}</h6>
                                    <h5 className="text-14">{itm.title}</h5>
                                </div>
                            </Link>
                        </li>
                    )
                })}
            </ul>
        )
    }
}
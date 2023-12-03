import { useRouter } from "next/router"
import { exhibitType } from "../../types/guide-ifno/exhibit-type"
import { useSelector } from "react-redux"
import { RootState } from "../../store"
import Link from "next/link"
import { exportAreaType } from "../../types/guide-ifno/expoArea-type"

interface props {
    title: string
    data: any[]
    area?: exportAreaType
}

export default function PlayList(props: props) {
    let { data, area } = props
    if (area) {
        return (
            <ul className="list-group list--group" style={{ maxWidth: "540px" }}>
                {data.map((itm: exhibitType) => {
                    return (
                        <li className="list-group-item bg--secondary border--secondary mb-1" style={{ padding: '0 .25rem' }}>
                            <Link className="row align-items-center text-decoration-none text--light pd-1" href={`/FreeMode/exhibit/${area?.alias}/${itm.alias}`}>
                                <div className="col-3 d-flex align-items-center justify-content-center">
                                    <div className="bg--secondary d-flex justify-content-center" style={{ height: 55, width: 55 }}>
                                        <img src={`/assets/images/FreeMode/${itm.featureImageFolder}/${itm.featureImageFile}.png`} alt="" className="cover-parent border-radius-5" />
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
    } else {
        /** 使用搜尋時 */
        return (
            <ul className="list-group list--group" style={{ maxWidth: "540px" }}>
                {data.map((itm: any) => {
                    return (
                        <li className="list-group-item bg--secondary border--secondary mb-1" style={{ padding: '0 .25rem' }}>
                            <Link className="row align-items-center text-decoration-none text--light pd-1" href={`/FreeMode/exhibit/${itm.areaAlias}/${itm.alias}`}>
                                <div className="col-3 d-flex align-items-center justify-content-center">
                                    <div className="bg--secondary d-flex justify-content-center" style={{ height: 55, width: 55 }}>
                                        <img src={`/assets/images/FreeMode/${itm.featureImageFolder}/${itm.featureImageFile}.png`} alt="" className="cover-parent border-radius-5" />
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
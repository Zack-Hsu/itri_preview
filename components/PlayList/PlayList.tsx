import { useRouter } from "next/router"
import { exhibitType } from "../../types/guide-ifno/exhibit-type"
import { useSelector } from "react-redux"
import { RootState } from "../../store"

interface props {
    title: string
    data: any[]
}

export default function PlayList(props: props) {
    const { data, title } = props
    return (
        <ul className="list-group list--group" style={{ maxWidth: "540px" }}>
            {data.map((itm: exhibitType) => {
                return (
                    <li className="list-group-item bg--secondary border--secondary mb-1" style={{ padding: '0 .25rem' }}>
                        <a className="row align-items-center text-decoration-none text--light" href={`/FreeMode/exhibit/${itm.alias}`}>
                            <div className="col-4 pd-1 d-flex align-items-center justify-content-center">
                                <div style={{ width: 55, height: 55 }}>
                                    <img src={`/assets/images/${itm.featureImageFolder}/${itm.featureImageFile}.png`} alt="" style={{ width: 'auto', height: 55 }} />
                                    <img src={`/assets/images/${itm.featureImageFolder}/${itm.featureImageFile}.svg`} alt="" style={{ width: 'auto', height: 55 }} />
                                    <img src={`/assets/images/${itm.featureImageFolder}/${itm.featureImageFile}.jpg`} alt="" style={{ width: 'auto', height: 55 }} />
                                </div>
                            </div>
                            <div className="col-8 p-1">
                                <h6 className="text-12">{itm.subtitle}</h6>
                                <h5 className="text-14">{itm.title}</h5>
                            </div>
                        </a>
                    </li>
                )
            })}

        </ul>
    )
}
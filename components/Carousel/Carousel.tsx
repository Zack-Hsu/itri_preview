import { useEffect, useState } from "react"

interface propsType {
    carouselItems: carouselItemType[]
}
interface carouselItemType {
    url: string
}
export default function Carousel(props: propsType) {
    const { carouselItems } = props
    const [actCarouselIdx, setActCarouselIdx] = useState<number>(0)
    const [carouselAni, setCarouselAni] = useState<string>('')
    useEffect(() => {
        document.querySelector("#u-carousel .carousel-item.active")?.setAttribute('class', `carousel-item active ${carouselAni}`)
        document.querySelector("#u-carousel .carousel-item.active")?.setAttribute('class', `carousel-item active ${carouselAni}`)
    }, [actCarouselIdx])
    return (
        <div id="u-carousel" className="carousel slide">
            <div className="carousel-inner">
                {carouselItems.map((itm: carouselItemType, idx: number) => {
                    return (
                        <div key={idx} className={`carousel-item ${idx == actCarouselIdx ? 'active' : ''}`}  >
                            <div className="row justify-content-center pd-0" style={{ height: 335 }}>
                                <img src={itm.url} className="img-fluid-by-height" alt="..." />
                            </div>
                        </div>
                    )
                })}
            </div>
            <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExample"
                data-bs-slide="prev"
                onClick={() => {
                    setCarouselAni("animate__animated animate__fadeInLeft")
                    setActCarouselIdx(actCarouselIdx - 1 < 0 ? carouselItems.length - 1 : actCarouselIdx - 1)
                }}>
                <span className="carousel-control-prev-icon" aria-hidden="true" />
                <span className="visually-hidden">Previous</span>
            </button>
            <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExample"
                data-bs-slide="next"
                onClick={() => {
                    setCarouselAni("animate__animated animate__fadeInRight")
                    setActCarouselIdx(actCarouselIdx + 1 >= carouselItems.length ? 0 : actCarouselIdx + 1)
                }}>
                <span className="carousel-control-next-icon" aria-hidden="true" />
                <span className="visually-hidden">
                    Next
                </span>
            </button>
        </div >

    )
}
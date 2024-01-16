import Image from "next/image"
import { useState } from "react"

export default function UImage(props: {
    imgSrc: string
    width?: number
    height?: number
    fill?: boolean
    className?: string
    loading?: "lazy" | "eager" | undefined
}) {
    const [ImgSrc, setImgSrc] = useState<string>(props.imgSrc)
    return (
        <img
            src={ImgSrc}
            width={props.width || 55}
            height={props.height || 55}
            alt=""
            className={props.className || "cover-parent border-radius-5"}
            onError={() => { setImgSrc("/assets/images/no-img.png?param=error") }}
        />
    )
    /*
    return (
        <Image
            src={ImgSrc}
            width={props.width || 55}
            height={props.height || 55}
            fill={props.fill || false}
            alt=""
            className={props.className || "cover-parent border-radius-5"}
            loading={props.loading || "lazy"}
            onError={() => { setImgSrc("/assets/images/no-img.png") }}
        />
    )*/
}
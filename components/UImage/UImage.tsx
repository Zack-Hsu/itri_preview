import Image from "next/image"
import { useState, useRef, useEffect } from "react"

export default function UImage(props: {
    imgSrc: string
    width?: number
    height?: number
    fill?: boolean
    className?: string
    loading?: "lazy" | "eager" | undefined
}) {
    const imgRef = useRef<HTMLImageElement>(null);
    const [ImgSrc, setImgSrc] = useState<string>(props.imgSrc)
    const errorFunc = () => {
        setImgSrc("/assets/images/no-img.png?param=error")
    }
    useEffect(() => {
        imgRef.current?.addEventListener("error", () => {
            errorFunc()
        })
    }, [])
    return (
        <img
            ref={imgRef}
            src={ImgSrc}
            width={props.width || 55}
            height={props.height || 55}
            alt=""
            className={props.className || "cover-parent border-radius-5"}
            onError={errorFunc}
        />
    )
}
import { useDispatch, useSelector } from "react-redux"
import style from "./AudioPlayer.module.scss"
import { RootState } from "../../store"
import { setIsPlay } from "../../store/slices/audio"
import { useEffect } from "react"


export default function AudioPlayer(props: any) {
    const { audioData } = props
    const dispath = useDispatch()
    let audioSlice = useSelector((state: RootState) => state.audio)
    const { src } = audioData
    if (audioData) {
        return (
            <div className="">
                <button className="btn btn-sm btn-primary" onClick={() => { dispath(setIsPlay()) }}>Play</button>
                <audio className={style["audio-player"]} autoPlay controls src={src}>
                    <source src={src} type="audio/mpeg" />
                </audio>
            </div>
        )
    } else {
        return (
            <div className="">
                <small>暫無音檔</small>
            </div>
        )
    }
}
import { useDispatch, useSelector } from "react-redux"
import style from "./AudioPlayer.module.scss"
import { RootState } from "../../store"
import { setIsPlay } from "../../store/slices/audio"
import { useEffect } from "react"


export default function (props: any) {
    const { audioData } = props
    const dispath = useDispatch()
    let audioSlice = useSelector((state: RootState) => state.audio)
    if (audioData) {
        return (
            <div className="">
                <button className="btn btn-sm btn-primary">Start</button>
                <audio className={style["audio-player"]} autoPlay controls src={`${audioData.audioSrc}${audioData.musicFile}`}>
                    <source src={`${audioData.audioSrc}${audioData.musicFile}`} type="audio/mpeg" />
                </audio>
            </div>
        )
    } else {
        return (
            <div className="">
                {JSON.stringify(audioSlice.isPlay)}
                <button className="btn btn-sm btn-primary" onClick={() => { dispath(setIsPlay()) }}>OK</button>
                <audio src="" className={style["audio-player"]}>
                    <source></source>
                </audio>
            </div>
        )
    }
}
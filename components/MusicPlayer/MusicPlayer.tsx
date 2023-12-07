import React, { useState, useRef, useEffect } from 'react';
import useFormatTime from '../../utils/useFormatTime';

interface propsType {
    src: string;
    prevExhibit?: any;
    nextExhibit?: any;
    isAutoPlay?: boolean
    isAutoNext?: boolean
}

function MusicPlayer(props: propsType) {
    const { src } = props
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [durationTime, setDurationTime] = useState<number>(0)
    const [currentTime, setCurrentTime] = useState(0);

    const playPauseToggle = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const seekBackward = () => {
        if (audioRef.current) {
            audioRef.current.currentTime -= 15;
        }
    };

    const seekForward = () => {
        if (audioRef.current) {
            audioRef.current.currentTime += 15;
        }
    };

    const updateProgress = () => {
        if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
        }
    };

    const onProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (audioRef.current) {
            const newTime = parseFloat(e.target.value);
            audioRef.current.currentTime = newTime;
            setCurrentTime(newTime);
        }
    };
    useEffect(() => {
        const inputElement = document.querySelector('input.audio-slider-controller') as HTMLInputElement
        const maxAttribute: string | null = inputElement.getAttribute("max");
        let maxAsInt: number = 0
        if (maxAttribute !== null) {
            maxAsInt = parseInt(maxAttribute, 10);
        } else {
        }
        inputElement.style.background = `-webkit-linear-gradient(left, #E7E7E7 0%, #E7E7E7 ${currentTime / maxAsInt * 100}%, transparent ${currentTime / maxAsInt * 100}%, transparent 100%)`;
    }, [currentTime])
    useEffect(() => {
        setDurationTime(Number(audioRef.current?.duration))
    }, [])
    return (
        <div className='row'>
            <audio
                ref={audioRef}
                className='w-100'
                src={src}
                onTimeUpdate={updateProgress}
                autoPlay={props.isAutoPlay != null ? props.isAutoPlay : false}
                onDurationChange={(e) => {
                    setDurationTime(Number(audioRef.current?.duration))
                }}
                onPlay={() => {
                    setIsPlaying(true)
                }}
                onEnded={() => {
                    if (props.isAutoNext) {
                        props.nextExhibit()
                    }
                }}
            />
            <div className="col-12">
                <div className="row align-items-center p-3">
                    <div className="col-12 pd-0 audio-slider-container text-center align-items-center d-flex justify-content-center">
                        <input
                            type="range"
                            className='col-12 audio-slider-controller'
                            min={0}
                            max={audioRef.current ? audioRef.current.duration : 0}
                            step={5}
                            value={currentTime}
                            onChange={onProgressChange}
                        />
                    </div>
                    <div className="col-6">{useFormatTime(currentTime)}</div>
                    <div className="col-6 text-end">{useFormatTime(durationTime)}</div>

                </div>
            </div>
            <div className="col-12 text-center mt-3">
                <div className="row justify-content-center">
                    <img className='audio-control prev-exhibit' src="/assets/images/icon/prev.svg" alt="" style={{ width: '75px', height: "auto" }} onClick={() => { props.prevExhibit() }} />
                    <img className='audio-control audio-control-prev' src="/assets/images/icon/iconoir_backward-15-seconds.svg" alt="" onClick={seekBackward} style={{ width: '75px', height: "auto" }} />
                    <img className='audio-control ' src={`/assets/images/icon/${!isPlaying ? 'play' : 'pause'}-btn.svg`} alt="" onClick={playPauseToggle} style={{ width: '75px', height: "auto" }} />
                    <img className='audio-control audio-control-next' src="/assets/images/icon/iconoir_forward-15-seconds.svg" alt="" onClick={seekForward} style={{ width: '75px', height: "auto" }} />
                    <img className='audio-control prev-exhibit' src="/assets/images/icon/next.svg" alt="" style={{ width: '75px', height: "auto" }} onClick={() => { props.nextExhibit() }} />
                </div>
            </div>
            <div dangerouslySetInnerHTML={{
                __html: `
                <style>
                    .audio-slider-container{
                        height:3px;
                        background:#353535
                    }
                    input[type=range] {
                        height: 3px;
                        -webkit-appearance: none;
                        margin: 10px 0;
                        width: 100%;
                        background:transparent;
                    }
                    input[type=range]:focus {
                        outline: none;
                    }
                    input[type=range]::-webkit-slider-runnable-track {
                        width: 100%;
                        height: 0px;
                        cursor: pointer;
                        animate: 0.2s;
                        box-shadow: 1px 1px 1px #000000;
                        background: #353535;
                        border-radius: 3px;
                        border: 0px solid #010101;
                    }
                    input[type=range]::-webkit-slider-thumb {
                        box-shadow: 0px 0px 0px #000031;
                        border: 0px solid #00001E;
                        height: 8px;
                        width: 8px;
                        border-radius: 8px;
                        background: #E7E7E7;
                        cursor: pointer;
                        -webkit-appearance: none;
                        margin-top: -3.5px;
                    }
                    input[type=range]:focus::-webkit-slider-runnable-track {
                        background: #353535;
                    }
                    input[type=range]::-moz-range-track {
                        width: 100%;
                        height: 3px;
                        cursor: pointer;
                        animate: 0.2s;
                        box-shadow: 1px 1px 1px #000000;
                        background: #353535;
                        border-radius: 3px;
                        border: 0px solid #010101;
                    }
                    input[type=range]::-moz-range-thumb {
                        box-shadow: 0px 0px 0px #000031;
                        border: 0px solid #00001E;
                        height: 8px;
                        width: 8px;
                        border-radius: 8px;
                        background: #E7E7E7;
                        cursor: pointer;
                    }
                    input[type=range]::-ms-track {
                        width: 100%;
                        height: 3px;
                        cursor: pointer;
                        animate: 0.2s;
                        background: transparent;
                        border-color: transparent;
                        color: transparent;
                    }
                    input[type=range]::-ms-fill-lower {
                        background: #353535;
                        border: 0px solid #010101;
                        border-radius: 6px;
                        box-shadow: 1px 1px 1px #000000;
                    }
                    input[type=range]::-ms-fill-upper {
                        background: #353535;
                        border: 0px solid #010101;
                        border-radius: 6px;
                        box-shadow: 1px 1px 1px #000000;
                    }
                    input[type=range]::-ms-thumb {
                        margin-top: 1px;
                        box-shadow: 0px 0px 0px #000031;
                        border: 0px solid #00001E;
                        height: 8px;
                        width: 8px;
                        border-radius: 8px;
                        background: #E7E7E7;
                        cursor: pointer;
                    }
                    input[type=range]:focus::-ms-fill-lower {
                        background: #353535;
                    }
                    input[type=range]:focus::-ms-fill-upper {
                        background: #353535;
                    }
                </style>
            `}}></div>
        </div>
    );
};

export default MusicPlayer;

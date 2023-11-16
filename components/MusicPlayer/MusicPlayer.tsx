import React, { useState, useRef, useEffect } from 'react';

const MusicPlayer: React.FC = () => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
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
            console.log(maxAsInt);
        } else {
        }
        inputElement.style.background = `-webkit-linear-gradient(left, #f22 0%, #f22 ${currentTime / maxAsInt * 100}%, #fff ${currentTime / maxAsInt * 100}%, #fff 100%)`;
    }, [currentTime])
    useEffect(() => {
        const inputElement = document.querySelector('input.audio-slider-controller') as HTMLInputElement

        let currentVal = inputElement.value;

        inputElement.addEventListener('click', () => {
            currentVal = inputElement.value;
        });


    }, [])
    return (
        <div className='row'>
            <audio
                ref={audioRef}
                className='w-100'
                src="/assets/audios/test-voice.mp3"
                onTimeUpdate={updateProgress}
            />
            <input
                type="range"
                className='col-12 audio-slider-controller'
                min={0}
                max={audioRef.current ? audioRef.current.duration : 0}
                step={5}
                value={currentTime}
                onChange={onProgressChange}
            />
            <div className="col-12 text-center">
                <div className="row justify-content-center">
                    <img className='audio-control audio-control-prev' src="/assets/images/icon/iconoir_backward-15-seconds.svg" alt="" onClick={seekBackward} style={{ width: '75px', height: "auto" }} />
                    <img className='audio-control ' src="/assets/images/icon/play-btn.svg" alt="" onClick={playPauseToggle} style={{ width: '75px', height: "auto" }} />
                    <img className='audio-control audio-control-next' src="/assets/images/icon/iconoir_forward-15-seconds.svg" alt="" onClick={seekForward} style={{ width: '75px', height: "auto" }} />
                </div>
            </div>
        </div>
    );
};

export default MusicPlayer;
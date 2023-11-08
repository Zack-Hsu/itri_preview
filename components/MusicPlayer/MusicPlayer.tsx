import React, { useState, useRef } from 'react';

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

    return (
        <div>
            <audio
                ref={audioRef}
                src="your-audio-file.mp3"
                onTimeUpdate={updateProgress}
            />
            <button onClick={playPauseToggle}>
                {isPlaying ? '暫停' : '撥放'}
            </button>
            <button onClick={seekBackward}>往前15秒</button>
            <button onClick={seekForward}>往後15秒</button>
            <input
                type="range"
                min={0}
                className='form-range'
                max={audioRef.current ? audioRef.current.duration : 0}
                value={currentTime}
                onChange={onProgressChange}
            />
        </div>
    );
};

export default MusicPlayer;
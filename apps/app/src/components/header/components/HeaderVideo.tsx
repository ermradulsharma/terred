'use client';

import React, { useRef, useState } from 'react';
import playBtn from '@assets/icons/videoplaybtn.png';
import Image from 'next/image';

const HeaderVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="relative w-full h-[700px] mt-5 ">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        loop
        muted
        autoPlay
        playsInline
        onClick={handlePlayPause}
      >
        <source src="/videos/headerintro.mp4" type="video/mp4" />
      </video>
      {!isPlaying && (
        <button
          onClick={handlePlayPause}
          className="absolute inset-0 flex items-center justify-center  hover:bg-opacity-75 transition-opacity"
        >
          <Image width={97} height={90} src={playBtn} alt="video" />
        </button>
      )}
    </div>
  );
};

export default HeaderVideo;

'use client';
import React, {
  useState,
  DragEvent,
  ChangeEvent,
  useRef,
  SetStateAction,
} from 'react';
import { BsCloudDownload, BsCloudUpload } from 'react-icons/bs';
import {
  uploadPhotosToBackend,
  uploadVideoToBackend,
} from '@utils/helperFunctions';

interface PROPS {
  setVideoUrl?: React.Dispatch<SetStateAction<string | null>>;
}

const VideoUploader = ({ setVideoUrl }: PROPS) => {
  const [isDraggableArea, setIsDraggableArea] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files[0]; // Get the first file, since we want to upload one video

    try {
      //@ts-expect-error
      const response = await uploadVideoToBackend([file], 'video'); // Update the upload function to handle videos.
      //@ts-expect-error
      setVideoUrl && setVideoUrl(response); // Assuming the response contains the video URL as a string.
      console.log('Video uploaded successfully', response);
    } catch (error) {
      console.error('Failed to upload video:', error);
    } finally {
      setIsDraggableArea(false);
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const files = e.target.files ? Array.from(e.target.files) : [];
    const file = files[0];

    try {
      //@ts-expect-error
      const response = await uploadVideoToBackend([file], 'video');
      //@ts-expect-error
      setVideoUrl && setVideoUrl(response); // Assuming response contains the video URL as a string.
      console.log('Video uploaded successfully', response);
    } catch (error) {
      console.error('Failed to upload video:', error);
    }
  };

  const handleDivClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div
      className={`m-2 cursor-pointer ${isDraggableArea ? 'border =' : 'border '}`}
      onDrop={handleDrop}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDraggableArea(true);
      }}
      onDragEnter={() => setIsDraggableArea(true)}
      onDragLeave={() => setIsDraggableArea(false)}
      onClick={handleDivClick}
    >
      <div className="p-4 text-center text-black dark:bg-black dark:text-white">
        <input
          type="file"
          accept="video/*"
          onChange={handleFileChange}
          className="hidden"
          id="fileInput"
          ref={fileInputRef}
        />
        {isDraggableArea ? (
          <BsCloudDownload className="inline-block mb-2 text-4xl text-gray-500" />
        ) : (
          <BsCloudUpload className="inline-block mb-2 text-4xl text-gray-500" />
        )}
        <p className="text-black dark:text-white">
          Drag & Drop or Click to Upload Video
        </p>
      </div>
    </div>
  );
};

export default VideoUploader;

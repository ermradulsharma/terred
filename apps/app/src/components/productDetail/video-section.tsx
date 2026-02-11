const VideoSection = () => {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-4">How to use?</h2>
      <div className="relative w-full h-64">
        <video
          controls
          className="w-full h-full object-cover rounded-lg"
          poster="/videos/headerintro.mp4" // Thumbnail image for video
        >
          <source src="/videos/headerintro.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
};

export default VideoSection;

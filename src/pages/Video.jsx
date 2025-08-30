import React, { useState } from 'react';
import video1 from "../assets/video/video1.mp4";

const Video = () => {
  
      const [videoUrl, setVideoUrl] = useState("");
      const lectures = [
          { url: video1 },
          {  url: video1},
          { url: video1 },
        ];
    
      const handlePlay = () => {
        setVideoUrl(lectures[0].url)
       
      };
    
    return (
        <div>
             <button
              onClick={handlePlay}
              className="bg-blue-600 text-white py-2 px-3 rounded-lg shadow hover:bg-blue-700"
            >
              ▶ Play Video
            </button>
            {videoUrl && (
              <div className="mt-6 col-span-full">
                <Video
                  src={videoUrl}
                  controls
                  className="w-full rounded-lg shadow"
                >
                  Your browser does not support the video tag.
                </Video>
              </div>
            )}
        </div>
    );
};

export default Video;
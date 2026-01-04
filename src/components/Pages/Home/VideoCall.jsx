import React from "react";

const VideoCall = ({ active }) => {
  return (
    <div className="bg-black rounded-xl text-white p-6 flex items-center justify-center">
      {active ? (
        <div className="text-center">
          <div className="text-6xl mb-4">🎥</div>
          <div>Simulated video call in progress</div>
        </div>
      ) : (
        <div className="text-center">
          <div className="text-6xl mb-4">📺</div>
          <div>Video preview</div>
        </div>
      )}
    </div>
  );
};

export default VideoCall;

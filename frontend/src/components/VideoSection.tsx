
import React from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const VideoSection = () => {
  return (
    <section className="py-20 px-4 bg-[#0a0b14] relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            See DOMU AI in Action
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Watch how our AI agents transform business workflows
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* First Video */}
          <div className="relative overflow-hidden rounded-lg border border-[#1eb0ff]/20 shadow-lg shadow-[#1eb0ff]/10">
            <AspectRatio ratio={16/9}>
              <div className="flex items-center justify-center w-full h-full bg-[#0f1526]">
                <video 
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/placeholder.svg"
                >
                  <source src="/videos/demo-video-1.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </AspectRatio>
          </div>
          
          {/* Second Video */}
          <div className="relative overflow-hidden rounded-lg border border-[#1eb0ff]/20 shadow-lg shadow-[#1eb0ff]/10">
            <AspectRatio ratio={16/9}>
              <div className="flex items-center justify-center w-full h-full bg-[#0f1526]">
                <video 
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/placeholder.svg"
                >
                  <source src="/videos/demo-video-2.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </AspectRatio>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;

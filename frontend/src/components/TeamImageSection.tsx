
import React from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const TeamImageSection = () => {
  return (
    <section className="py-12 px-4 bg-[#0a0b14] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <AspectRatio ratio={16/9} className="overflow-hidden rounded-lg border border-[#1eb0ff]/20 shadow-lg shadow-[#1eb0ff]/10">
          <div className="w-full h-full">
            <video 
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              poster="/lovable-uploads/c83be227-a649-4e5c-bd55-d2f2168b384e.png"
            >
              <source src="/videos/team-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </AspectRatio>
      </div>
    </section>
  );
};

export default TeamImageSection;


import React from "react";
import EarlyAccessForm from "./EarlyAccessForm";

const EarlyAccessSection = () => {
  return (
    <section id="early-access-section" className="py-20 px-4 bg-gradient-to-b from-[#0a0b14] to-[#151722] relative">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-tech-grid bg-[length:20px_20px] opacity-10 pointer-events-none"></div>
      
      {/* Glowing elements */}
      <div className="absolute top-40 left-20 w-32 h-32 bg-[#1eb0ff] rounded-full blur-[100px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-40 right-20 w-40 h-40 bg-[#1eb0ff] rounded-full blur-[100px] opacity-20 animate-pulse"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Get Early Access
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Join the future of AI-powered business automation
          </p>
        </div>
        
        <EarlyAccessForm />
      </div>
    </section>
  );
};

export default EarlyAccessSection;

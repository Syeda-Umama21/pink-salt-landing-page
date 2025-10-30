"use client";
import React from "react";

interface HeaderTitleProps {
  title?: string;
  subtitle?: string;
  description?: string;
}

const HeaderTitle = ({ title, subtitle, description }: HeaderTitleProps) => {
  return (
    <div className="text-center mb-5 max-w-[400px] mx-auto">
      {subtitle && (
        <p
          data-aos="fade-up"
          className="text-sm bg-clip-text text-transparent bg-pink-400"
        >
          {subtitle}
        </p>
      )}
      {title && (
        <h1
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-4xl font-bold mb-4 whitespace-nowrap"
        >
          {title}
        </h1>
      )}
      {description && (
        <p
          data-aos="fade-up"
          data-aos-delay="400"
          className="text-sm text-gray-500 "
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default HeaderTitle;

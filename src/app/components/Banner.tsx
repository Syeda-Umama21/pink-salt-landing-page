"use client";

import React from "react";
import Image from "next/image";
import { GiCrystalBars, GiMineralHeart, GiMountainCave } from "react-icons/gi";
import Container from "./Container";


const Banner = () => {
  return (
    <Container>
    <section className="min-h-[550px] bg-gray-100 flex justify-center items-center backdrop-blur-xl py-12 sm:py-0">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          {/* Image Section */}
          <div data-aos="flip-up" className="flex justify-center">
            <Image
              src="/banner.png"
              alt="Pink Salt Premium Himalayan Salt"
              width={630}
              height={30}
              className="max-w-[330px] w-full drop-shadow-2xl"
              priority
            />
          </div>

          {/* Text Section */}
          <div className="flex flex-col justify-center gap-6">
            <h1
              data-aos="fade-up"
              className="text-3xl sm:text-4xl font-bold text-gray-800"
            >
              Discover the Purity of{" "} <br />
              <span className="text-pink-500">Pink Salt</span>
            </h1>

            <p
              data-aos="fade-up"
              className="text-sm text-gray-600 tracking-wide leading-6"
            >
              At <strong>Pink Salt</strong>, we bring you nature’s finest
              Himalayan salt — hand-mined, 100% pure, and rich in essential
              minerals. Perfect for cooking, wellness, and beauty rituals.
              <br />
              <br />
              Experience the authentic taste and natural goodness that make
              every meal special. Crafted with love, packed with care.
            </p>

           {/* Icons */}
<div className="flex gap-6">
  <div data-aos="fade-up">
    <GiCrystalBars className="text-4xl h-20 w-20 shadow-sm p-5 rounded-full bg-pink-100 text-pink-600" />
  </div>
  <div data-aos="fade-up" data-aos-delay="200">
    <GiMineralHeart className="text-4xl h-20 w-20 shadow-sm p-5 rounded-full bg-rose-100 text-rose-500" />
  </div>
  <div data-aos="fade-up" data-aos-delay="400">
    <GiMountainCave className="text-4xl h-20 w-20 shadow-sm p-5 rounded-full bg-red-100 text-red-500" />
  </div>
</div>


            {/* Button */}
            <div data-aos="fade-up" data-aos-delay="500">
              <button className="bg-gradient-to-r from-pink-400 to-rose-500 text-white font-semibold py-2 px-8 rounded-full shadow-lg hover:scale-105 transition duration-300">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
    </Container>
  );
};

export default Banner;

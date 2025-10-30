"use client";

import Image from "next/image";
import Container from "./Container";

const Hero = () => {
  return (
    <Container>
    <section
      className="min-h-[550px] bg-gray-100 flex justify-center items-center overflow-hidden"
      data-aos="fade-up"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-10 items-center px-4 pl-14">

        {/*  Text Section */}
        <div className="order-2 sm:order-1 text-center sm:text-left flex flex-col gap-5">
          <h1
            data-aos="zoom-out"
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-gray-900"
          >
            Welcome to{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-pink-600 to-pink-500 drop-shadow-[2px_2px_0_rgba(255,255,255,0.7)]">
            Pink Salt
            </span>{" "}
            
          </h1>

          <p
            data-aos="fade-up"
            className="text-gray-700 text-sm sm:text-base max-w-md mx-auto sm:mx-0"
          >
            Enjoy freshly grilled burgers, premium ingredients, and delicious
            sides — made to order, your way.
          </p>

          <div data-aos="fade-up" data-aos-delay="300">
            <button className="bg-gradient-to-r from-pink-400 to-rose-500 hover:scale-105 transition-transform duration-200 text-black font-semibold py-3 px-6 rounded-full shadow-md">
              Order Now
            </button>
          </div>
        </div>

        {/*  Image Section */}
        <div
          className="order-1 sm:order-2 flex justify-center items-center"
          data-aos="fade-left"
          data-aos-delay="200"
        >
          <Image
            src="/salt.png"
            alt="Burger"
            width={300}
            height={300}
            priority
            className="drop-shadow-[-6px_20px_15px_rgba(0,0,0,0.6)] hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </section>
    </Container>
  );
};

export default Hero;

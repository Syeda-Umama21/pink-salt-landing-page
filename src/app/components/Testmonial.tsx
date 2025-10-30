"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import HeaderTitle from "./HeaderTitle";
import { testimonialData } from "../data";
import Container from "./Container";

const Testimonial: React.FC = () => {
  return (
     <Container>
    <section className=" bg-gray-100 pb-14  ">
      <div className="container mx-auto">
        <HeaderTitle
          title="What People Are Saying"
          subtitle="What our customers say"
          description="Discover what people love about Pink Salt — pure, natural, and full of goodness."
        />

        <div className="max-w-[600px] mx-auto  ">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop
            speed={800}
            slidesPerView={1}
            spaceBetween={20}
          >
            {testimonialData.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="text-center shadow-lg p-6 rounded-xl space-y-3 my-8 bg-white">
                  {/* Centered image */}
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={90}
                    height={90}
                    className="rounded-full mx-auto block w-28 h-28"

                  />

                  <p className="text-gray-500 text-sm italic">“{item.testimonial}”</p>
                  <h1 className="text-lg font-semibold text-gray-800">{item.name}</h1>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
    </Container>
  );
};

export default Testimonial;

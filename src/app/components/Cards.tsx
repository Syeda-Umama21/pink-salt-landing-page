"use client";
import React from "react";
import Image from "next/image";
import HeaderTitle from "./HeaderTitle";
import { cardsData } from "../data";
import Container from "./Container";

export default function Cards() {
  return (
    <Container>
    <section className=" bg-gray-100">
      <div className="py-5 lg:py-10 container mx-auto px-6 mt-0">
        <HeaderTitle
          title="Our Cards"
          subtitle="Popular Items"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis delectus architecto error nesciunt."
        />

        <div className=" mt-0 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
          {cardsData.map((card) => (
            <div
              key={card.id}
              data-aos="fade-up"
              data-aos-delay={card.aosDelay}
              className="rounded-2xl bg-white hover:bg-pink-400 hover:text-black relative shadow-xl duration-300 group max-w-[250px] p-2"
            >
              <div className="h-[70px] mt-7 mb-4">
                <Image
                  src="/pac.png"
                  alt={card.name}
                  width={80}
                  height={80}
                className=" mx-auto group-hover:scale-105 duration-300"                />
              </div>

              <div className="p-1 text-center">
                <h1 className="text-[18px] font-bold ">{card.name}</h1>
                <p className="text-gray-500 group-hover:text-black duration-300 text-xs line-clamp-2">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </Container>
  );
}

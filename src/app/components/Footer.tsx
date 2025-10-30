"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { footerLinks } from "../data";
import { FaFacebook, FaInstagram, FaLinkedin, FaLocationArrow, FaMobileAlt } from "react-icons/fa";
import Container from "./Container";

const Footer = () => {
  return (
    <Container>
    <footer className="bg-gray-100 border-t border-gray-100 pl-7" data-aos="fade-up">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-3 gap-8 py-10 px-4">

        {/* ✅ Company Info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image
             src="/log.png"
              alt="Logo"
               width={114} 
               height={94}
                className="rounded-full"
                 />
                 
          </div>
                 <br/>
              <h1 className="text-2xl font-bold">Pink Salt</h1>

          <p className="text-sm text-gray-600 mb-4">
            Delicious burgers, fresh ingredients, and great taste — always made your way.
          </p>

          <div className="flex flex-col gap-2 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <FaLocationArrow /> Noida, Uttar Pradesh
            </div>
            <div className="flex items-center gap-2">
              <FaMobileAlt /> +91 123456789
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <FaInstagram className="text-2xl hover:text-pink-500 cursor-pointer" />
            <FaFacebook className="text-2xl hover:text-blue-600 cursor-pointer" />
            <FaLinkedin className="text-2xl hover:text-blue-500 cursor-pointer" />
          </div>
        </div>

        {/* ✅ Footer Links — Dynamic */}
        <div className="md:col-span-2 grid grid-cols-2 gap-6">
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h2 className="text-xl font-semibold mb-3">{section.title}</h2>
              <ul className="space-y-2 text-gray-700">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-pink-400 transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center text-sm text-gray-500 py-4 border-t border-gray-200">
        © 2024 | Pink Salt
      </div>
    </footer>
    </Container>
  );
};

export default Footer;

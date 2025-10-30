"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Blog } from "../data";

interface BlogCardProps {
  blog: Blog;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog }) => {
  return (
    <Link
      href={blog.href}
      className=" block bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:scale-105 transition-transform duration-300 w-full max-w-sm"
    >
      <div className="relative h-48 w-full">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
        <p className="text-gray-500 text-sm">{blog.description}</p>
      </div>
    </Link>
  );
};

export default BlogCard;

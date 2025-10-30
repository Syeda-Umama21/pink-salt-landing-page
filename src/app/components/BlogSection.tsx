"use client";
import React from "react";
import { blogs } from "../data";
import BlogCard from "./BlogCard";
import Container from "./Container";

const BlogSection = () => {
  return (
    <Container>
    <section className=" py-11 pb-24 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-4 text-center">Our Blog</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Discover tips, recipes, and guides to make your meals extraordinary.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </section>
    </Container>
  );
};

export default BlogSection;

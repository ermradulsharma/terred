'use client';
import React from 'react';
import aboutIMG from '@assets/images/about-us.jpg'; // Importing image
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const AboutPage = () => {
  const router = useRouter();
  return (
    <div className="py-12 flex flex-col gap-32">
      {/* About Section */}
      <section className="">
        <h1 className="text-4xl font-bold text-center mb-10 text-gray-900">
          About Terre – D
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left Image */}
          <div className="flex justify-center md:justify-start">
            <Image
              src={aboutIMG}
              width={900}
              height={900}
              alt="About us"
              className="h-[500px] object-cover shadow-lg"
            />
          </div>
          {/* Right Text */}
          <div className="text-left md:mr-14">
            <h2 className="text-3xl font-bold text-green-700 mb-4">
              Terre – D
            </h2>
            <p className="text-gray-700 mb-6 text-xl leading-relaxed container mr-10 text-justify">
              At Terre D, we are passionate about bringing you the finest in
              Korean skincare and their solutions. Our curated selection
              features premium products crafted with the latest advancements in
              beauty science, designed to address your unique skincare and hair
              care needs. We believe in the power of natural ingredients and
              innovative formulas, ensuring that every product delivers visible
              results while being gentle on your skin and hair.
            </p>
            <button
              onClick={() => router.push('/contact')}
              className="bg-green-700 text-white py-3 px-6 rounded-md hover:bg-green-800 transition duration-300 text-sm font-medium"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
      <section className="flex flex-col md:flex-row min-h-[400px] xl:min-h-[600px] gap-0">
        <div
          className="w-full md:w-1/2 h-[400px] xl:h-[600px] bg-cover bg-center relative"
          style={{
            backgroundImage: "url('/images/aboutIMG1.jpg')",
          }}
        >
          <div className="absolute inset-0 flex items-end justify-center">
            <div className="bg-white/80 p-8 rounded-none shadow-lg w-2/3 md:min-h-[350px] xl:min-h-[500px]">
              <h3 className="text-4xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600 md:text-2xl">
                We are committed to empowering individuals by providing
                nature-inspired and technologically advanced skincare solutions
                that are effective and tailored to each person’s unique needs,
                while prioritizing environmental sustainability.
              </p>
            </div>
          </div>
          .
        </div>

        <div
          className="w-full md:w-1/2 h-[400px] xl:h-[600px] bg-cover bg-center relative"
          style={{
            backgroundImage: "url('/images/aboutIMG2.jpg')",
          }}
        >
          <div className="absolute inset-0 flex items-end justify-center">
            <div className="bg-white/80 p-8 rounded-none shadow-lg w-2/3 md:min-h-[350px] xl:min-h-[500px]">
              <h3 className="text-4xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-600 md:text-2xl">
                To create a world where personalized, effective, and
                high-quality skincare is effortlessly accessible in every home.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;

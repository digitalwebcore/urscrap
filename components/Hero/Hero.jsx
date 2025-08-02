import React from "react";
import Image from "next/image";
import Link from "next/link";

function Hero() {
  return (
    <section className="bg-white py-20 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gray-900">
          Turn{" "}
          <span className="bg-[#eea62b] text-black px-3 py-1 rounded-full inline-block">
            Scrap
          </span>{" "}
          into Cash
          <br className="hidden md:block" />
          Buy Smart, Sell Smarter
        </h1>

        <p className="text-gray-600 mt-6 text-base font-medium max-w-3xl mx-auto">
          Discover efficient scrap recycling services right in your
          neighborhood! We're dedicated to providing convenient and reliable
          scrap recycling solutions to businesses and individuals alike.
        </p>

        <p className="text-gray-600 mt-2 text-base font-medium max-w-3xl mx-auto">
          Whether you have metal, paper, plastic, or electronics to recycle, our
          experienced team is here to help.
        </p>

        <Link href="/auth/seller/signin">
          <button className="mt-8 px-6 py-3 bg-gradient-to-b from-[#0f4659] to-[#000] text-white rounded-full hover:bg-gray-800 transition">
            Get Started →
          </button>
        </Link>
      </div>

    
    </section>
  );
}

export default Hero;

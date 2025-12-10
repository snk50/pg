"use client";

import Image from "next/image";
import Link from "next/link";
import { KnowMore } from "./KnowMore";
import BannerSlider from "./banner";
import { FaCity } from "react-icons/fa6";
import { BsFillBuildingsFill } from "react-icons/bs";
import { IoBedSharp } from "react-icons/io5";
import ImageCard from "./HeroRightImageCard"

export default function HeroSection() {
  return (
    <div className="w-full bg-[#aea99e] text-[#1d1e1d]">

      {/* NAVBAR */}
      <header className="flex items-center justify-between px-6 md:px-16 py-4">
        <Image
          src="/logo.png"
          alt="logo"
          width={80}
          height={80}
          className="object-contain"
        />

        <nav className="flex items-center gap-6 text-lg font-medium">
          <Link href="/" className="hover:text-[#15537f] transition">Explore</Link>
          <KnowMore />
        </nav>
      </header>

      {/* HERO MAIN */}
      <main className="flex flex-col lg:flex-row gap-8 px-6 md:px-16 lg:px-32 pb-6">

        {/* LEFT (Slider) */}
        <div className="w-full lg:w-[70%]">
          <BannerSlider />
        </div>

        {/* RIGHT (Cards) */}
        <div className="w-full lg:w-[30%] flex flex-col gap-6">

          <ImageCard
            title="Modern Student"
            desc="New age hostel with all amenities and vibrant living space."
            img="/student.avif"
          />

          <ImageCard
            title="Co-Living Professional"
            desc="Chill hotel-style stays that are close to your office."
            img="/work.avif"
          />

          <ImageCard
            title="Managed Apartments"
            desc="Fully furnished spaces with all essentials and zero capital investment."
            img="/Apartments.avif"
          />
        </div>
      </main>

      <hr className="opacity-50" />


      {/* ICON BAR */}
      <section className="flex justify-between items-center px-6 md:px-16 lg:px-32 py-8 text-[#434440] text-lg font-semibold">
        <div className="flex items-center gap-2 "><FaCity /> <span className="text-[#15537f]">Cities</span></div>
        <div className="flex items-center gap-2"><BsFillBuildingsFill /> <span className="text-[#15537f]">Residential</span></div>
        <div className="flex items-center gap-2"><IoBedSharp /><span className="text-[#15537f]"> Beds </span></div>
      </section>

    </div>
  );
}



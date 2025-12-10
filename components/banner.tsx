"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { TbCurrentLocation } from "react-icons/tb";
import { useRouter } from "next/navigation";

export default function BannerSlider() {
  const slides = [
    {
      image: "/banner1.avif",
      title: "Come, live the new kind of Living.",
      subtitle: "Life at a professionally managed accommodation awaits you.",
    },
    {
      image: "/banner2.avif",
      title: "You've got 99 problems, but brokerage ain't one.",
      subtitle: "Move in without having to pay a fortune.",
    },
    {
      image: "/banner3.avif",
      title: "Multiple options. Zero judgements passed.",
      subtitle: "Co-ed. Girls-only. Boys-only. All types of residences available.",
    },
    {
      image: "/banner4.avif",
      title: "Spend less time commuting and more hours unwinding.",
      subtitle: "Live close to your college or workspace.",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [word, setWord] = useState(0);
  const [searchText, setSearchText] = useState("");

  const rotating = ["landmark", "location", "college", "office", "locality"];

  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const slideTimer = setInterval(
        () => setCurrent((p) => (p + 1) % slides.length),
        5000
    );
    return () => clearInterval(slideTimer);
  }, []);

  useEffect(() => {
    const wordTimer = setInterval(
        () => setWord((p) => (p + 1) % rotating.length),
        1500
    );
    return () => clearInterval(wordTimer);
  }, []);

  const handleSearch = () => {
    const query = searchText.trim();
    if (!query) return;
    router.push(`/listing?query=${encodeURIComponent(query)}`);
  };

  const handleWordClick = () => {
    const value = rotating[word];
    setSearchText(value);
    inputRef.current?.focus();
  };

  return (
      <div className="relative w-full h-[420px] md:h-[500px] rounded-xl overflow-hidden shadow-lg">
        {slides.map((slide, i) => (
            <div
                key={i}
                className={`absolute inset-0 transition-opacity duration-700 ${
                    current === i ? "opacity-100" : "opacity-0"
                }`}
            >
              <div className="flex h-full">
                {/* LEFT TEXT */}
                <div className="w-[40%] flex flex-col justify-center px-6 md:px-12 z-50">
                  <h1 className="text-[#1d1e1d] w-[190%] font-bold text-2xl md:text-5xl leading-tight">
                    {slide.title}
                  </h1>

                  <p className="text-white w-[140%] mt-4 text-sm md:text-lg">
                    {slide.subtitle}
                  </p>
                </div>

                {/* RIGHT IMAGE */}
                <div className="relative w-[60%] h-full">
                  <Image src={slide.image} alt="banner" fill className="object-cover" />
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-r from-[#1d1e1d]/50 to-transparent"></div>
            </div>
        ))}

        {/* SEARCH BAR */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white p-3 md:p-3 w-[92%] md:w-[640px] rounded-xl shadow-2xl">
          <div className="flex items-center gap-4">
            {/* LEFT TEXT */}
            <div className="flex flex-col">
              <p className="text-gray-500 text-xs md:text-sm">Find in and around...</p>

              <div className="flex items-center gap-1 text-sm md:text-base text-[#1d1e1d] mt-1">
                <span className="font-medium">Search your</span>
                <button
                    type="button"
                    onClick={handleWordClick}
                    className="font-semibold text-[#15537f] underline-offset-2 hover:underline"
                >
                  {rotating[word]}
                </button>
              </div>
            </div>

            {/* RIGHT: INPUT + ICON + BUTTON (all in one pill) */}
            <div className="flex-1 flex items-center justify-end">
              <div className="flex items-center bg-white border border-[#7ea7c7] rounded-full overflow-hidden shadow-sm w-full md:w-[380px]">
                <input
                    ref={inputRef}
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    placeholder="Enter area, college, office..."
                    className="px-4 py-2 text-sm md:text-base outline-none flex-1"
                />

                <button
                    type="button"
                    className="px-2 md:px-3 h-full flex items-center justify-center border-l bg-gray-100 hover:bg-gray-200 transition"
                >
                  <TbCurrentLocation className="text-lg md:text-xl text-[#434440]" />
                </button>

                <button
                    type="button"
                    onClick={handleSearch}
                    className="px-4 md:px-5 py-2 bg-[#15537f] text-white text-sm md:text-base font-medium h-full hover:bg-[#0e3a57] transition rounded-r-full"
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* DOTS */}
        <div className="absolute bottom-4 w-full flex justify-center gap-3">
          {slides.map((_, i) => (
              <div
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-3 w-3 rounded-full cursor-pointer transition-all ${
                      current === i ? "bg-white scale-125" : "bg-white/40"
                  }`}
              />
          ))}
        </div>
      </div>
  );
}

// app/pg/[id]/page.tsx

"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { pgList } from "../../../../components/data/pgData";

type TabKey = "occupancy" | "amenities" | "details";
type FormMode = "visit" | "reserve";

export default function PgDetailsPage() {
    const params = useParams<{ id: string }>();
    const [activeTab, setActiveTab] = useState<TabKey>("occupancy");
    const [formMode, setFormMode] = useState<FormMode>("visit");
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [showMore, setShowMore] = useState(false);

    const routeId = (params?.id ?? "").toString().trim();
    const pg = pgList.find((p: any) => (p.id ?? "").toString().trim() === routeId);

    if (!pg) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <p className="text-xl md:text-2xl text-gray-500">PG not found</p>
            </div>
        );
    }

    /* ----------------- IMAGES ----------------- */

    const images = (pg.images || []).filter(Boolean);
    const allImages = images.length > 0 ? images : [pg.primaryImage].filter(Boolean);
    const currentImage = allImages[activeImageIndex % allImages.length] || "";

    const next = () =>
        setActiveImageIndex((i) => (i + 1) % allImages.length);
    const prev = () =>
        setActiveImageIndex((i) => (i - 1 + allImages.length) % allImages.length);

    /* ----------------- META ----------------- */

    const price =
        pg.startingPrice || pg.roomTypes?.[0]?.pricePerMonth || 12999;

    const description =
        pg.description ||
        `${pg.name} in ${pg.area} offers housekeeping, WiFi, meals, and more.`;

    const shortDesc =
        description.length > 220
            ? description.slice(0, 220) + "..."
            : description;

    // Gender badge styling
    const genderColors: Record<string, { bg: string; text: string }> = {
        Boys: { bg: "bg-pink-100", text: "text-pink-700" },
        Girls: { bg: "bg-purple-100", text: "text-purple-700" },
        Unisex: { bg: "bg-teal-100", text: "text-teal-700" },
    };
    const genderStyle =
        genderColors[pg.genderLabel || "Unisex"] || genderColors["Unisex"];

    /* ----------------- AMENITIES & SERVICES ----------------- */

    const amenities =
        pg.amenitiesLabels || [
            "Attached Balcony",
            "Attached Washroom",
            "Spacious Cupboard",
        ];

    const services =
        pg.servicesLabels || [
            "Hot and Delicious Meals",
            "High-Speed WiFi",
            "Laundry Service",
            "Professional Housekeeping",
            "24x7 Security Surveillance",
        ];

    /* ----------------- FOOD MENU (DUMMY) ----------------- */

    const foodMenuDays = [
        { day: "Day 1", breakfast: "Bread Butter Jam", lunch: "Chana Dal", dinner: "Aloo Methi Masala" },
        { day: "Day 2", breakfast: "Girnar Coffee", lunch: "Chapati", dinner: "Chapati" },
        { day: "Day 3", breakfast: "Girnar Tea", lunch: "Gobi Curry", dinner: "Dal Maharaja" },
        { day: "Day 4", breakfast: "Hot Milk", lunch: "Green Salad", dinner: "Green Salad" },
        { day: "Day 5", breakfast: "Mix Veg Raita", lunch: "Plain Rice", dinner: "Plain Rice" },
        { day: "Day 6", breakfast: "Vegetable Pulao", lunch: "", dinner: "Rawa Kesari" },
        { day: "Day 7", breakfast: "", lunch: "", dinner: "" },
    ];

    /* ----------------- STICKY TAB SCROLL SYNC ----------------- */

    useEffect(() => {
        const handleScroll = () => {
            const sections: TabKey[] = ["occupancy", "amenities", "details"];
            const scrollPos = window.scrollY + 120;

            for (const section of sections) {
                const el = document.getElementById(section);
                if (el) {
                    const { offsetTop, offsetHeight } = el;
                    if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
                        setActiveTab(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10">
                {/* BREADCRUMB */}
                <nav className="text-xs md:text-sm text-gray-500 mb-6 md:mb-8">
                    Nest Living / {pg.city || "Bengaluru"} / PG in{" "}
                    {pg.area || "Bellandur"} /{" "}
                    <span className="font-medium text-gray-700">{pg.name}</span>
                </nav>

                {/* HEADER */}
                <header className="mb-8 md:mb-12">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div>
                            <div className="flex flex-wrap items-center gap-3 md:gap-5">
                                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900">
                                    {pg.name}
                                </h1>
                                <span
                                    className={`px-4 md:px-5 py-1.5 md:py-2.5 rounded-full font-semibold text-xs md:text-sm ${genderStyle.bg} ${genderStyle.text}`}
                                >
                  {pg.genderLabel || "Unisex"}
                </span>
                            </div>
                            <p className="text-sm md:text-lg text-gray-600 mt-3 md:mt-4">
                                {pg.address ||
                                    "Narendra Property, Green Glen Layout, Bellandur"}
                            </p>
                        </div>

                        <button className="self-start flex items-center gap-2 px-4 md:px-7 py-2.5 md:py-3 bg-teal-50 border border-teal-200 rounded-xl md:rounded-2xl text-xs md:text-sm lg:text-base text-teal-700 font-semibold hover:bg-teal-100 transition">
                            Show on Map
                        </button>
                    </div>
                </header>

                {/* HERO + FORM ROW */}
                <div className="grid lg:grid-cols-3 gap-8 lg:gap-10 mb-14 lg:mb-20">
                    {/* IMAGE SIDE */}
                    <div className="lg:col-span-2">
                        <div className="relative h-[260px] md:h-[380px] lg:h-[560px] rounded-2xl md:rounded-3xl overflow-hidden shadow-xl lg:shadow-2xl">
                            {currentImage && (
                                <Image
                                    src={currentImage}
                                    alt={pg.name}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            )}

                            {/* top ribbon */}
                            <div className="absolute top-4 md:top-6 left-4 md:left-6 bg-white/95 backdrop-blur-lg px-4 md:px-6 py-2 md:py-3 rounded-xl md:rounded-2xl shadow-lg text-[11px] md:text-sm font-semibold">
                                Preferred By Working Professionals
                            </div>

                            {/* gradient bottom */}
                            <div className="absolute inset-x-0 bottom-0 h-28 md:h-40 lg:h-48 bg-gradient-to-t from-black/70 to-transparent" />

                            {/* bottom info */}
                            <div className="absolute bottom-4 md:bottom-6 left-4 md:left-8 right-4 md:right-8 flex items-center justify-between text-white">
                <span className="text-xs md:text-sm lg:text-base font-semibold">
                  3 People Viewing Now
                </span>
                                <div className="flex gap-1.5 md:gap-2">
                                    {allImages.map((_, i) => (
                                        <div
                                            key={i}
                                            className={`rounded-full transition-all ${
                                                i === activeImageIndex
                                                    ? "w-6 md:w-10 h-1.5 bg-white"
                                                    : "w-2 h-1.5 bg-white/50"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* manual nav */}
                            {allImages.length > 1 && (
                                <>
                                    <button
                                        onClick={prev}
                                        className="hidden sm:flex absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-9 h-9 md:w-12 md:h-12 bg-white/90 rounded-full shadow-lg items-center justify-center text-xs md:text-sm hover:bg-white"
                                    >
                                        ‹
                                    </button>
                                    <button
                                        onClick={next}
                                        className="hidden sm:flex absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-9 h-9 md:w-12 md:h-12 bg-white/90 rounded-full shadow-lg items-center justify-center text-xs md:text-sm hover:bg-white"
                                    >
                                        ›
                                    </button>
                                </>
                            )}
                        </div>

                        {/* PRICE */}
                        <div className="mt-6 md:mt-10">
                            <p className="text-xs md:text-sm text-gray-500">Starts from</p>
                            <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-2">
                                ₹{price.toLocaleString("en-IN")}
                                <span className="text-base md:text-2xl font-normal text-gray-600">
                  /mo*
                </span>
                            </p>
                            <p className="text-[11px] md:text-sm text-gray-500 mt-2 md:mt-3">
                                *Denotes starting price inclusive of taxes
                            </p>
                        </div>
                    </div>

                    {/* FORM SIDE */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl lg:shadow-2xl border border-gray-100 p-5 md:p-6 lg:p-8 sticky top-4 md:top-8">
                            {/* top toggle */}
                            <div className="flex rounded-2xl overflow-hidden border border-teal-200 mb-6 md:mb-8">
                                <button
                                    onClick={() => setFormMode("visit")}
                                    className={`flex-1 py-3 md:py-4 text-xs md:text-sm lg:text-base font-semibold md:font-bold ${
                                        formMode === "visit"
                                            ? "bg-teal-500 text-white"
                                            : "bg-white text-teal-600"
                                    }`}
                                >
                                    Schedule a Visit
                                </button>
                                <button
                                    onClick={() => setFormMode("reserve")}
                                    className={`flex-1 py-3 md:py-4 text-xs md:text-sm lg:text-base font-semibold md:font-bold ${
                                        formMode === "reserve"
                                            ? "bg-teal-500 text-white"
                                            : "bg-white text-teal-600"
                                    }`}
                                >
                                    Reserve Now
                                </button>
                            </div>

                            {/* VISIT FORM */}
                            {formMode === "visit" && (
                                <div className="space-y-4 md:space-y-5 text-xs md:text-sm">
                                    <input
                                        type="text"
                                        placeholder="Name"
                                        className="w-full px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl bg-teal-50/60 border border-teal-200 outline-none"
                                    />
                                    <div className="flex gap-3 md:gap-4">
                                        <div className="px-4 md:px-6 py-3 md:py-4 bg-teal-50/60 border border-teal-200 rounded-xl md:rounded-2xl flex items-center justify-center">
                                            +91
                                        </div>
                                        <input
                                            type="tel"
                                            placeholder="Mobile Number"
                                            className="flex-1 px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl bg-teal-50/60 border border-teal-200 outline-none"
                                        />
                                    </div>
                                    <div className="py-3 md:py-4 px-4 md:px-6 bg-teal-50 rounded-xl md:rounded-2xl text-center text-[11px] md:text-xs text-gray-600 border border-teal-200">
                                        Minimum stay: 3 months
                                    </div>
                                    <label className="flex items-center justify-between text-xs md:text-sm">
                    <span className="flex items-center gap-2 md:gap-3 font-medium">
                      WhatsApp Updates
                    </span>
                                        <input
                                            type="checkbox"
                                            defaultChecked
                                            className="w-10 h-5 md:w-12 md:h-6 rounded-full bg-teal-500 accent-teal-500"
                                        />
                                    </label>
                                    <label className="flex items-start gap-2 md:gap-3 text-[11px] md:text-xs text-gray-600">
                                        <input
                                            type="checkbox"
                                            defaultChecked
                                            className="mt-0.5 md:mt-1"
                                        />
                                        <span>I agree to terms &amp; privacy policy</span>
                                    </label>
                                    <button className="w-full bg-teal-500 text-white font-semibold md:font-bold text-sm md:text-lg py-3 md:py-4 rounded-xl md:rounded-2xl shadow-lg hover:bg-teal-600">
                                        Schedule a Visit
                                    </button>
                                </div>
                            )}

                            {/* RESERVE FORM */}
                            {formMode === "reserve" && (
                                <div className="space-y-4 md:space-y-5 text-xs md:text-sm">
                                    <div className="bg-teal-50 border border-teal-200 rounded-xl md:rounded-2xl p-4 md:p-6 space-y-4">
                                        <div className="flex gap-3 md:gap-5">
                                            <div className="text-xs md:text-sm font-semibold">
                                                Bed
                                            </div>
                                            <p>Pay ₹1,500 to reserve</p>
                                        </div>
                                        <div className="flex gap-3 md:gap-5">
                                            <div className="text-xs md:text-sm font-semibold">
                                                Discount
                                            </div>
                                            <p>Get ₹1,000 discount</p>
                                        </div>
                                        <div className="flex gap-3 md:gap-5">
                                            <div className="text-xs md:text-sm font-semibold">
                                                Money
                                            </div>
                                            <p>100% refundable</p>
                                        </div>
                                    </div>

                                    <input
                                        type="text"
                                        placeholder="First Name"
                                        className="w-full px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl bg-teal-50/60 border border-teal-200 outline-none"
                                    />
                                    <div className="flex gap-3 md:gap-4">
                                        <div className="px-4 md:px-6 py-3 md:py-4 bg-teal-50/60 border border-teal-200 rounded-xl md:rounded-2xl flex items-center justify-center">
                                            +91
                                        </div>
                                        <input
                                            type="tel"
                                            placeholder="Mobile Number"
                                            className="flex-1 px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl bg-teal-50/60 border border-teal-200 outline-none"
                                        />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Referral Code (Optional)"
                                        className="w-full px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl bg-teal-50/60 border border-teal-200 outline-none"
                                    />
                                    <select className="w-full px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl bg-teal-50/60 border border-teal-200 outline-none">
                                        <option>Select Occupancy</option>
                                    </select>
                                    <button className="w-full bg-teal-500 text-white font-semibold md:font-bold text-sm md:text-lg py-3 md:py-4 rounded-xl md:rounded-2xl shadow-lg hover:bg-teal-600">
                                        Reserve Now
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* STICKY TAB BAR */}
                <div className="mt-12 lg:mt-20">
                    <div className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
                        <div className="max-w-7xl mx-auto px-4 md:px-6">
                            <div className="flex">
                                {(["occupancy", "amenities", "details"] as const).map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => {
                                            document.getElementById(tab)?.scrollIntoView({
                                                behavior: "smooth",
                                                block: "start",
                                            });
                                        }}
                                        className={`flex-1 py-3 md:py-4 text-sm md:text-lg font-semibold relative transition-colors ${
                                            activeTab === tab ? "text-teal-600" : "text-gray-400"
                                        }`}
                                    >
                                        {tab === "occupancy"
                                            ? "Occupancy"
                                            : tab === "amenities"
                                                ? "Amenities"
                                                : "Details"}
                                        {activeTab === tab && (
                                            <div className="absolute bottom-0 left-0 right-0 h-[2px] md:h-[3px] bg-teal-500 rounded-full" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* CONTENT SECTIONS */}
                    <div className="bg-gray-50">
                        {/* OCCUPANCY SECTION */}
                        <section
                            id="occupancy"
                            className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto"
                        >
                            <div className="space-y-12 md:space-y-16">
                                {/* cards */}
                                <div>
                                    <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-6 md:mb-8">
                                        Available Occupancies
                                    </h3>
                                    <div className="flex flex-wrap gap-6 md:gap-8">
                                        {pg.roomTypes?.map((room: any) => (
                                            <div
                                                key={room.id}
                                                className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 w-full sm:w-72 md:w-80 shadow-md border border-gray-200"
                                            >
                                                <div className="flex items-center gap-2 md:gap-3 text-xs md:text-sm text-gray-600 mb-3 md:mb-4">
                                                    Bed × {room.capacity}
                                                </div>
                                                <p className="text-base md:text-lg font-bold capitalize">
                                                    {room.type} Occupancy
                                                </p>
                                                <p className="text-2xl md:text-3xl font-bold mt-3 md:mt-4">
                                                    ₹{room.pricePerMonth.toLocaleString("en-IN")}
                                                    <span className="text-xs md:text-sm text-gray-500">
                            /mo*
                          </span>
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* amenities & services preview */}
                                <div className="grid lg:grid-cols-2 gap-10 md:gap-16">
                                    <div>
                                        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-5 md:mb-8">
                                            Amenities
                                        </h3>
                                        <div className="flex flex-wrap gap-3 md:gap-4">
                                            {amenities.map((item) => (
                                                <span
                                                    key={item}
                                                    className="px-4 md:px-6 py-2.5 md:py-3 bg-white rounded-full border border-teal-200 text-xs md:text-sm font-medium shadow-sm"
                                                >
                          {item}
                        </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-5 md:mb-8">
                                            Services
                                        </h3>
                                        <div className="flex flex-wrap gap-3 md:gap-4">
                                            {services.map((item) => (
                                                <span
                                                    key={item}
                                                    className="px-4 md:px-6 py-2.5 md:py-3 bg-white rounded-full border border-teal-200 text-xs md:text-sm font-medium shadow-sm"
                                                >
                          {item}
                        </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* food menu */}
                                <div>
                                    <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-5 md:mb-8">
                                        Food Menu
                                    </h3>
                                    <div className="bg-white rounded-2xl md:rounded-3xl border border-gray-200 overflow-hidden shadow-md md:shadow-lg">
                                        <div className="grid grid-cols-4 text-center bg-gray-50 border-b border-gray-200">
                                            <div className="py-4 md:py-5">
                                                <p className="font-semibold text-xs md:text-sm text-gray-800">
                                                    Days
                                                </p>
                                                <p className="text-[10px] md:text-xs text-gray-500 mt-1">
                                                    Mon - Sun
                                                </p>
                                            </div>
                                            <div className="py-4 md:py-5 border-l border-gray-200">
                                                <p className="font-semibold text-xs md:text-sm text-gray-800">
                                                    Breakfast
                                                </p>
                                                <p className="text-[10px] md:text-xs text-gray-500 mt-1">
                                                    07:30 - 09:00
                                                </p>
                                            </div>
                                            <div className="py-4 md:py-5 border-l border-gray-200">
                                                <p className="font-semibold text-xs md:text-sm text-gray-800">
                                                    Lunch
                                                </p>
                                                <p className="text-[10px] md:text-xs text-gray-500 mt-1">
                                                    12:30 - 14:30
                                                </p>
                                            </div>
                                            <div className="py-4 md:py-5 border-l border-gray-200">
                                                <p className="font-semibold text-xs md:text-sm text-gray-800">
                                                    Dinner
                                                </p>
                                                <p className="text-[10px] md:text-xs text-gray-500 mt-1">
                                                    19:30 - 21:00
                                                </p>
                                            </div>
                                        </div>

                                        {foodMenuDays.map((day, i) => (
                                            <div
                                                key={i}
                                                className={`grid grid-cols-4 text-center py-3 md:py-4 border-t border-gray-200 ${
                                                    i === 0 ? "bg-teal-50" : "bg-white"
                                                }`}
                                            >
                                                <div
                                                    className={`font-semibold text-xs md:text-sm ${
                                                        i === 0 ? "text-teal-700" : "text-gray-700"
                                                    }`}
                                                >
                                                    {day.day}
                                                </div>
                                                <div className="text-xs md:text-sm text-gray-700">
                                                    {day.breakfast || "-"}
                                                </div>
                                                <div className="text-xs md:text-sm text-gray-700">
                                                    {day.lunch || "-"}
                                                </div>
                                                <div className="text-xs md:text-sm text-gray-700">
                                                    {day.dinner || "-"}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <p className="text-center text-[11px] md:text-sm text-gray-500 mt-4 md:mt-6">
                                        *This food menu is currently being served and is subject to
                                        change.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* DETAILS SECTION */}
                        <section
                            id="details"
                            className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto bg-white"
                        >
                            <div className="space-y-8 md:space-y-12">
                                <div>
                                    <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-4 md:mb-6">
                                        About this residence
                                    </h3>
                                    <p className="text-sm md:text-base lg:text-lg text-gray-700 leading-relaxed max-w-4xl">
                                        {showMore ? description : shortDesc}
                                    </p>
                                    {description.length > 220 && (
                                        <button
                                            onClick={() => setShowMore(!showMore)}
                                            className="mt-3 md:mt-4 text-xs md:text-sm lg:text-base text-teal-600 font-semibold hover:underline"
                                        >
                                            {showMore ? "Read less" : "Read more"}
                                        </button>
                                    )}
                                </div>

                                <button className="w-full max-w-3xl mx-auto flex items-center justify-between px-6 md:px-10 py-5 md:py-6 bg-gray-50 rounded-2xl md:rounded-3xl hover:bg-gray-100 text-sm md:text-lg font-semibold transition">
                                    <span>Policies &amp; House Rules</span>
                                    <span className="text-2xl md:text-3xl text-gray-300">
                    ›
                  </span>
                                </button>
                            </div>
                        </section>
                    </div>
                </div>

                {/* FLOATING WHATSAPP BUTTON */}
                <div className="fixed bottom-4 md:bottom-6 right-4 md:right-6 z-50">
                    <a
                        href="https://wa.me/919876543210" // change to your number
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-11 h-11 md:w-14 md:h-14 bg-[#25D366] rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300"
                        aria-label="Chat on WhatsApp"
                    >
                        <svg
                            viewBox="0 0 32 32"
                            className="w-6 h-6 md:w-8 md:h-8 text-white"
                            fill="currentColor"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path d="M27.332 4.668c-3.08-3.08-7.18-4.78-11.55-4.78-9.012 0-16.332 7.32-16.332 16.332 0 2.876.746 5.692 2.17 8.158l-2.306-8.43 2.308 8.43c2.468 1.424 5.284 2.17 8.16 2.17 9.012 0 16.332-7.32 16.332-16.332 0-4.37-1.7-8.47-4.78-11.55zM16.25 24.75c-2.39 0-4.71-.71-6.68-2.05l-4.78 1.74 1.77-4.71c-1.48-2.14-2.26-4.66-2.26-7.22 0-7.36 5.98-13.34 13.34-13.34 3.56 0 6.91 1.39 9.43 3.91 2.52 2.52 3.91 5.87 3.91 9.43 0 7.36-5.98 13.34-13.34 13.34z" />
                            <path
                                d="M21.42 19.04c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.42-1.34-1.66-.14-.24-.02-.36.1-.48.12-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.18-.48-.36-.4-.54-.42-.18-.02-.38-.02-.58-.02-.2 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32 1.18 2.48.32.16 1.62 2.48 3.94 3.48.56.24 1 .38 1.34.48.56.18 1.06.16 1.46.1.44-.08 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"
                                fill="#fff"
                            />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    );
}

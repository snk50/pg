"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { pgList } from "./data/pgData";

const Mapbox = dynamic(
    () => import("./app/listing/sections/Mapbox"),
    { ssr: false }
);

export default function PgList() {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [hovered, setHovered] = useState<any>(null);

    useEffect(() => {
        if (typeof window === "undefined") return;
        const params = new URLSearchParams(window.location.search);
        setQuery(params.get("query") ?? "");
    }, []);

    const queryLower = query.toLowerCase();

    const filtered = useMemo(() => {
        if (!queryLower.trim()) return pgList;

        const q = queryLower.trim();
        const result = pgList.filter((pg) => {
            return (
                pg.name.toLowerCase().includes(q) ||
                pg.area.toLowerCase().includes(q) ||
                pg.city.toLowerCase().includes(q)
            );
        });

        return result.length ? result : pgList;
    }, [queryLower]);

    return (
        <div className="flex w-full h-[calc(100vh-80px)] p-6 gap-6 bg-[#f5f7fa]">
            {/* LEFT: LIST */}
            <div className="w-[48%] h-full overflow-y-auto space-y-5 pr-1">
                <h1 className="text-2xl font-bold text-[#15537f] mb-2">
                    Results for:{" "}
                    <span className="text-black font-semibold">
            {query || "All locations"}
          </span>
                </h1>

                {filtered.map((pg) => (
                    <div
                        key={pg.id}
                        onMouseEnter={() => setHovered(pg)}
                        onMouseLeave={() => setHovered(null)}
                        // go to details
                        onClick={() => router.push(`/listing/${pg.id}`)}

                        className="flex bg-white rounded-3xl shadow-md border border-[#f1f1f1] hover:border-[#1bbf83] transition cursor-pointer overflow-hidden"
                    >
                        {/* IMAGE SIDE */}
                        <div className="relative w-[40%] min-h-[220px]">
                            {pg.primaryImage && (
                                <Image
                                    src={pg.primaryImage}
                                    alt={pg.name}
                                    fill
                                    className="object-cover"
                                />
                            )}

                            <div className="absolute top-3 left-3 bg-[#31b3f2] text-white text-[11px] px-3 py-1 rounded-md shadow">
                                Preferred By Working Professionals
                            </div>

                            <div className="absolute bottom-0 left-0 right-0 bg-[#41c1a6] text-white text-sm font-semibold py-2 px-4 flex items-center gap-2">
                                <span>👀</span>
                                <span>9 People Viewing Now</span>
                            </div>
                        </div>

                        {/* DETAILS SIDE */}
                        <div className="w-[60%] px-6 py-4 flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-xl font-semibold text-[#1d1e1d]">
                                        {pg.name}
                                    </h2>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {pg.locationLabel}
                                    </p>
                                </div>

                                <div className="bg-[#fce9e5] text-[#7c4a3a] text-xs px-3 py-1 rounded-full shadow-sm">
                                    {pg.genderLabel}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mt-3">
                <span className="px-3 py-1 bg-[#e5f7f1] text-[#169c74] text-xs rounded-full">
                  Attached Balcony
                </span>
                                <span className="px-3 py-1 bg-[#e5f7f1] text-[#169c74] text-xs rounded-full">
                  Attached Washroom
                </span>
                            </div>

                            <div className="flex flex-wrap gap-2 mt-3">
                                {pg.roomTypes.map((rt) => (
                                    <span
                                        key={rt.id}
                                        className="flex items-center gap-1 px-3 py-1 border border-gray-200 rounded-full text-xs text-gray-700"
                                    >
                    🛏️ {rt.type.charAt(0).toUpperCase() + rt.type.slice(1)}
                  </span>
                                ))}
                            </div>

                            <div className="flex items-center justify-between mt-4">
                                <div>
                                    <p className="text-xs text-gray-500">Starts from</p>
                                    <p className="text-lg font-bold text-[#1d1e1d]">
                                        ₹{pg.startingPrice.toLocaleString("en-IN")}
                                        <span className="text-sm font-medium text-gray-500">
                      /mo*
                    </span>
                                    </p>
                                </div>

                                <div className="flex gap-3">
                                    {/* optional: stop click from going to details, if you want them separate */}
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            // schedule visit logic here
                                        }}
                                        className="px-5 py-2 bg-[#1bbf83] text-white text-sm font-semibold rounded-lg hover:bg-[#10a16c] transition"
                                    >
                                        SCHEDULE A VISIT
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            // callback logic here
                                        }}
                                        className="px-5 py-2 bg-white border border-[#1bbf83] text-[#1bbf83] text-sm font-semibold rounded-lg hover:bg-[#ecfbf5] transition"
                                    >
                                        REQUEST A CALLBACK
                                    </button>
                                </div>
                            </div>

                            <div className="mt-2 text-xs text-[#169c74] cursor-pointer hover:underline">
                                📍 View Directions
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* RIGHT: MAP */}
            <div className="w-[52%] h-full rounded-3xl overflow-hidden shadow-xl border border-[#f1f1f1] bg-white">
                <Mapbox locations={filtered} hovered={hovered} />
            </div>
        </div>
    );
}

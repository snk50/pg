import Image from "next/image";
import { FaCircleArrowRight } from "react-icons/fa6";

export default function ImageCard({ title, desc, img }: any) {
  return (
    <div className="relative group overflow-hidden rounded-xl shadow-md cursor-pointer transition-all duration-500 hover:shadow-xl hover:scale-[1.02]">
      
      
      <Image src={img} alt={title} width={400} height={240} className="w-full h-auto" />

      
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-all duration-500"></div>

     
      <div className="absolute bottom-3 left-3 transition-all duration-500 group-hover:opacity-0">
        <h3 className="text-[#1d1e1d] font-semibold text-sm md:text-base drop-shadow-md">
          {title}
        </h3>
      </div>

      
      <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-500">
        <p className="text-white text-xs md:text-sm leading-relaxed drop-shadow-md">
          {desc}
        </p>
      </div>

      
      <div className="absolute top-3 right-3 bg-white/90 rounded-full p-2 shadow-md transition-all duration-500 group-hover:bg-white">
        <FaCircleArrowRight className="text-[#15537f] text-xl md:text-2xl transition-transform group-hover:translate-x-1" />
      </div>

    </div>
  );
}

import { Link } from "react-router-dom";
import GlassCard from "../components/GlassCard";
import VidComp from "../components/VidComp";

const Home = () => {
  return (
    <div className="min-h-screen max-w-screen">
      <div className="w-screen h-screen bg-[#181A1B] relative">
        <VidComp opacity={60} />
        <div className="absolute top-bar top-18 sm:top-5 left-1/2 md:top-25 lg:top-5 -translate-x-1/2 px-2 sm:px-0">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 md:gap-8 z-10">
            <h1 className="text-6xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[8rem] text-[#F5F3EF] leading-none font-[Momo]">
              Designing
            </h1>
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] xl:text-[9.5rem] text-[#ED5A2E] leading-none font-[kalam]">
              Comfort,
            </h1>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 md:gap-8 mt-2 sm:mt-3 md:mt-5 z-10">
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] xl:text-[9rem] text-[#F5F3EF] leading-none font-[kalam]">
              Constructing
            </h1>
            <div className="w-full overflow-hidden h-20 sm:h-24 md:h-32 lg:h-36 rounded-full">
              <VidComp opacity={100} />
            </div>
          </div>
          <div className="flex justify-center gap-2 sm:gap-4 md:gap-8 z-10">
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] xl:text-[9.5rem] text-[#ED5A2E] leading-none font-[Momo]">
              Dreams
            </h1>
          </div>
        </div>

        <div className="absolute bottom-bar bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 px-2 sm:px-0 w-full sm:w-auto">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 md:gap-15 z-10 items-center">
            <GlassCard
              width="40"
              rounded="full"
              cstmCls="hover:scale-105 hover:shadow-[#A79A8F] hover:shadow-sm animate-in duration-150 w-full sm:w-auto"
            >
              <Link
                to="/projects"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[6.5rem] px-6 sm:px-8 md:px-10 py-2 sm:py-3 leading-none hover:text-[#ED5A2E] animate-in duration-150 font-[kalam] text-[#f5f3ef]"
              >
                Projects
              </Link>
            </GlassCard>
            <GlassCard
              width="40"
              rounded="full"
              cstmCls="hover:scale-105 hover:shadow-[#A79A8F] hover:shadow-sm animate-in duration-150 w-full sm:w-auto"
            >
              <Link
                to="/testimonials"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[6.5rem] px-6 sm:px-8 md:px-10 py-2 sm:py-3 hover:text-[#ED5A2E] animate-in duration-150 leading-none font-[kalam] text-[#f5f3ef]"
              >
                Agence
              </Link>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

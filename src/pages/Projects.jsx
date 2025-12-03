import gsap from "gsap";
import ProjectCard from "../components/ProjectCard";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";

const Projects = () => {
  const imagesArray = ['https://media.designcafe.com/wp-content/uploads/2023/09/25123635/modern-contemporary-interior-design.jpg', 'https://static.wixstatic.com/media/a5a24b_058ff74f2cbb4a8aa5794f494311a016~mv2.jpg/v1/fill/w_137,h_186,q_90,enc_avif,quality_auto/a5a24b_058ff74f2cbb4a8aa5794f494311a016~mv2.jpg', 'https://static.wixstatic.com/media/a5a24b_7cd13dd9c0c847f191ece4400877fcaf~mv2.jpg/v1/fill/w_919,h_517,q_90,enc_avif,quality_auto/a5a24b_7cd13dd9c0c847f191ece4400877fcaf~mv2.jpg', 'https://static.wixstatic.com/media/b9716b_6b240aece734430c83da62a242053a89~mv2.jpg/v1/fill/w_361,h_256,q_90,enc_avif,quality_auto/b9716b_6b240aece734430c83da62a242053a89~mv2.jpg', 'https://static.wixstatic.com/media/a5a24b_b03fff8a493d446d989ae0be92a00731~mv2.jpg/v1/fill/w_269,h_180,q_90,enc_avif,quality_auto/a5a24b_b03fff8a493d446d989ae0be92a00731~mv2.jpg'];
  const imagesArray2 = ['https://cityfurnish.com/blog/wp-content/uploads/2023/09/modren-room-home-interior-design-min-1200x675.jpg', 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG91c2UlMjBpbnRlcmlvcnxlbnwwfHwwfHx8MA%3D%3D', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGhvdXNlJTIwaW50ZXJpb3J8ZW58MHx8MHx8fDA%3D', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fGhvdXNlJTIwaW50ZXJpb3J8ZW58MHx8MHx8fDA%3D', 'https://images.unsplash.com/photo-1625602812206-5ec545ca1231?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGhvdXNlfGVufDB8MHwwfHx8MA%3D%3D',];

  gsap.registerPlugin(ScrollTrigger);
  useGSAP(() => {
    ScrollTrigger.matchMedia({
      // Mobile
      "(max-width: 639px)": function () {
        gsap.from('.prjct', {
          height: '70px',
          stagger: {
            amount: 0.1,
          },
          scrollTrigger: {
            trigger: '.projectContainer',
            start: 'top 100%',
            end: 'top -150%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      },

      // Tablet
      "(min-width: 640px) and (max-width: 1023px)": function () {
        gsap.from('.prjct', {
          height: '80px',
          stagger: {
            amount: 0.1,
          },
          scrollTrigger: {
            trigger: '.projectContainer',
            start: 'top 62%',
            end: 'top -140%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      },

      // Desktop
      "(min-width: 1024px)": function () {
        gsap.from('.prjct', {
          height: '50px',
          stagger: {
            amount: 0.1,
          },
          scrollTrigger: {
            trigger: '.projectContainer',
            start: 'top 85%',
            end: 'top -175%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      }
    });
  })
  return (
    <div className="w-full p-3 sm:p-4 md:p-5 relative overflow-x-hidden">
      <div className="w-full mt-20 sm:mt-40 md:mt-60 lg:mt-70">
        <h1 className="text-[7rem] sm:text-8xl md:text-[10rem] lg:text-[12rem] xl:text-[15rem] font-[kalam] leading-none tracking-[-0.02em]">Projects</h1>
      </div>
      <div className="w-full projectContainer mt-8 sm:mt-20 md:mt-30 lg:mt-20">

        {
          imagesArray.map((image, index) => (
            <div key={index} className="w-full prjct mt-3 sm:mt-4 md:mt-5 h-64 sm:h-80 md:h-96 lg:h-[500px] flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4 lg:gap-5">
              <ProjectCard image={image} image2={imagesArray2[index]} />
            </div>
          ))
        }
      </div>
    </div>

  );
};

export default Projects;

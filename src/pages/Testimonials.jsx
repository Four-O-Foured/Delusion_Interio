import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

// Equipe Visionnaire
const Testimonials = () => {
  const imageArray = [
    "https://static.wixstatic.com/media/a5a24b_fd00bff93e714231a473b37a4843a5df~mv2.jpg/v1/crop/x_34,y_130,w_2260,h_2713/fill/w_269,h_323,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_0314.jpg",
    "https://static.wixstatic.com/media/63f670_ae391dd571ab42a88019922a1c3802fa~mv2.jpg/v1/crop/x_0,y_0,w_4016,h_4822/fill/w_269,h_323,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSC_3990_JPG.jpg",
    "https://static.wixstatic.com/media/63f670_0cc704bef75247b9bbc6d7afc4ece559~mv2.jpg/v1/crop/x_0,y_0,w_4016,h_4822/fill/w_269,h_323,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSC_3872_JPG.jpg",
    "https://static.wixstatic.com/media/a5a24b_3cb674c2ded34dd1b514ff84e084b68b~mv2.jpg/v1/fill/w_269,h_323,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSC09984_edited_edited.jpg",
    "https://static.wixstatic.com/media/a5a24b_5139a56555194ec08002f5f05648b3c9~mv2.webp/v1/fill/w_269,h_323,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Shivangi%20NEW.webp",
    "https://static.wixstatic.com/media/a5a24b_f7df6ef33e1943fbba8bfb1c71251490~mv2.webp/v1/fill/w_269,h_323,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Puja%20NEW.webp",
    "https://static.wixstatic.com/media/a5a24b_797fe9b1392c47ebb4366920b31eee0c~mv2.webp/v1/fill/w_269,h_323,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Anupriya%20New.webp",
    "https://static.wixstatic.com/media/a5a24b_6bb61d38b72741a197da604e73911617~mv2.webp/v1/fill/w_269,h_323,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Vishnu%20NEW.webp",
    "https://static.wixstatic.com/media/b9716b_8ec9304134444d59b7a133d1837b7d28~mv2.png/v1/fill/w_269,h_323,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Prachi%20Singh%20.png",
    "https://static.wixstatic.com/media/a5a24b_2777ec6f3e7a440daf49de0861326b2e~mv2.jpg/v1/fill/w_269,h_323,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Abhishek%20New_edited.jpg",
    "https://static.wixstatic.com/media/a5a24b_fa1af024fc7247f5961db796e6b83339~mv2.webp/v1/fill/w_269,h_323,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Rohit%20NEW.webp",
    "https://static.wixstatic.com/media/a5a24b_3021fe64d7a9472dbd6f705712cdfb99~mv2.webp/v1/fill/w_269,h_323,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Amit%20New.webp"
  ]
  const imageDiv = useRef(null);
  const imageRef = useRef(null);
  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    ScrollTrigger.matchMedia({
      // Mobile
      "(max-width: 639px)": function () {
        gsap.to(imageDiv.current, {
          scrollTrigger: {
            trigger: imageDiv.current,
            start: "top 10%",
            end: "top -30%",
            pin: true,
            pinReparent: true,
            pinSpacing: true,
            pinType: "transform",
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              let index = 0;
              if (self.progress < 1) {
                index = Math.floor(self.progress * imageArray.length);
              } else {
                index = imageArray.length - 1;
              }
              imageRef.current.src = imageArray[index];
            }
          },
        });
      },

      // Tablet
      "(min-width: 640px) and (max-width: 1023px)": function () {
        gsap.to(imageDiv.current, {
          scrollTrigger: {
            trigger: imageDiv.current,
            start: "top 10%",
            end: "top -75%",
            pin: true,
            pinReparent: true,
            pinSpacing: true,
            pinType: "transform",
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              let index = 0;
              if (self.progress < 1) {
                index = Math.floor(self.progress * imageArray.length);
              } else {
                index = imageArray.length - 1;
              }
              imageRef.current.src = imageArray[index];
            }
          },
        });
      },

      // Desktop
      "(min-width: 1024px)": function () {
        gsap.to(imageDiv.current, {
          scrollTrigger: {
            trigger: imageDiv.current,
            start: "top 5%",
            end: "top -88%",
            pin: true,
            pinReparent: true,
            pinSpacing: true,
            pinType: "transform",
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              let index = 0;
              if (self.progress < 1) {
                index = Math.floor(self.progress * imageArray.length);
              } else {
                index = imageArray.length - 1;
              }
              imageRef.current.src = imageArray[index];
            }
          },
        });
      }
    });
  })

  return (
    <div className="w-full min-h-screen py-0.5">
      <div ref={imageDiv} className="w-[35%] sm:w-50 md:w-75 h-64 sm:h-80 md:h-100 bg-[#ED5A2E] absolute left-5 sm:left-[20%] overflow-hidden top-20 sm:top-60 md:top-80 rounded-4xl">
        <img ref={imageRef}
          className="w-full h-full object-cover"
          src="https://static.wixstatic.com/media/a5a24b_fd00bff93e714231a473b37a4843a5df~mv2.jpg/v1/crop/x_34,y_130,w_2260,h_2713/fill/w_269,h_323,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_0314.jpg"
          alt=""
        />
      </div>

      <div className="relative w-full">
        <div className="w-full flex flex-col gap-4 sm:gap-8 md:gap-12 lg:gap-18 mt-60 sm:mt-90 md:mt-116">
          <h1 className="text-6xl sm:text-8xl md:text-[12rem] lg:text-[16rem] xl:text-[18rem] text-right pr-4 sm:pr-6 md:pr-10 font-[Momo] leading-none">
            Equipe
          </h1>
          <h1 className="text-5xl sm:text-7xl md:text-[10rem] lg:text-[14rem] xl:text-[16rem] text-right pr-4 sm:pr-6 md:pr-10 font-[Momo] leading-none">
            Visionnaire
          </h1>
        </div>
        <div className="mt-6 sm:mt-8 md:mt-10">
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-[2.4rem] font-[nunito] px-4 sm:pl-[10%] md:pl-[20%] lg:pl-[30%] sm:pr-4">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            At <span className="text-[#ED5A2E]">Delusion Interio</span>, our
            visionary team forms the backbone of our brand, bringing together
            passionate designers, expert craftsmen, and innovative thinkers. Our
            Foundation Team and Design Visionaries work in close collaboration,
            transforming every space with excellence, trust, and elegance. Each
            member is dedicated to turning inspiration into reality and draws on
            diverse skills and artistic traditions. United by a shared vision,
            the team ensures every project reflects our commitment to quality
            and luxury—making each home uniquely refined and leaving a lasting
            impression on everyone who enters.
          </p>
        </div>
      </div>

      <div className="h-screen w-full">

      </div>
    </div>
  );
};

export default Testimonials;

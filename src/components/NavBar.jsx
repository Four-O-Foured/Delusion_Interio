import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const NavBar = () => {
  const navBarRef = useRef(null);
  const MainNavBar = useRef(null);
  const logoRef = useRef(null);
  const currentPath = useLocation().pathname;
  const navigate = useNavigate();
  const isMenuPage = location.pathname;

  useGSAP(() => {
    // Animate logo with delay
    gsap.from(logoRef.current, {
      opacity: 0,
      scale: 0.8,
      delay: 1.3,
      duration: .8,
      ease: 'power2.out',
    })

    // Animate menu button
    gsap.from(MainNavBar.current, {
      y: '-2000%',
      opacity: 0,
      delay: 1.3,
      duration: .8,
      ease: 'power2.out',
    })

    // Animate hamburger lines
    gsap.from('.ham', {
      x: '-100%',
      opacity: 0,
      delay: 2.2,
      duration: .5,
      stagger: .15,
    })
  }, [currentPath]);

  const mouseEnter = () => {
    navBarRef.current.style.height = "100%";
    navBarRef.current.style.opacity = "65%";
    MainNavBar.current.style.opacity = "80%";
  }
  const mouseLeave = () => {
    navBarRef.current.style.height = "0%";
    navBarRef.current.style.opacity = "0%";
    MainNavBar.current.style.opacity = "100%";
  }
  const handleMenuClick = () => {
    navigate('/menu');
  }
  return isMenuPage === '/' ? (
    <div className='w-full flex fixed top-0 items-start justify-between right-0 z-50'>
      <div className='p-3 sm:p-4 md:p-5 w-40 sm:w-60 md:w-75'>
        <img ref={logoRef} className='w-full object-contain' src="https://static.wixstatic.com/media/a5a24b_c35e16eac32b450fbf82cb9df0e0a692~mv2.png/v1/fill/w_291,h_57,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/NEW%20LOGO_THIN.png" alt="" />
      </div>
      <div ref={MainNavBar} onClick={handleMenuClick} onMouseEnter={mouseEnter} onMouseLeave={mouseLeave} className='w-1/4 sm:w-1/5 md:w-1/6 bg-black relative h-10 sm:h-11 md:h-12 cursor-pointer'>
        <div ref={navBarRef} className='absolute transition-all ease-in-out duration-300 top-0 left-0 w-full h-0 bg-[#ED5A2E]'>
        </div>
        <div className='absolute top-0 left-0 w-full flex z-5 flex-col gap-2 items-end p-3 sm:p-3.5 md:p-4'>
          <div className='ham h-0.5 bg-white w-10 sm:w-12 md:w-15'></div>
          <div className='ham h-0.5 bg-white w-6 sm:w-7 md:w-9'></div>
        </div>
      </div>
    </div>
  ) : isMenuPage === '/menu' ? null : (
    <div className='w-full flex fixed top-0 items-start justify-between right-0 z-50'>
      <div className='p-3 sm:p-4 md:p-5 w-40 sm:w-60 md:w-75'>
        <img ref={logoRef} className='w-full object-contain' src="https://static.wixstatic.com/media/a5a24b_c35e16eac32b450fbf82cb9df0e0a692~mv2.png/v1/fill/w_291,h_57,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/NEW%20LOGO_THIN.png" alt="" />
      </div>
      <div ref={MainNavBar} onClick={handleMenuClick} onMouseEnter={mouseEnter} onMouseLeave={mouseLeave} className='w-1/4 sm:w-1/5 md:w-1/6 bg-black relative h-10 sm:h-11 md:h-12 cursor-pointer'>
        <div ref={navBarRef} className='absolute transition-all ease-in-out duration-300 top-0 left-0 w-full h-0 bg-[#ED5A2E]'>
        </div>
        <div className='absolute top-0 left-0 w-full flex z-5 flex-col gap-2 items-end p-3 sm:p-3.5 md:p-4'>
          <div className='ham h-0.5 bg-white w-10 sm:w-12 md:w-15'></div>
          <div className='ham h-0.5 bg-white w-6 sm:w-7 md:w-9'></div>
        </div>
      </div>
    </div>
  )
}

export default NavBar
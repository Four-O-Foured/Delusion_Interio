import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { useLocation } from 'react-router-dom';


const StarsAnimation = (props) => {
    const stairParent = useRef(null);
    const currentPath = useLocation().pathname;
    const mainApplication = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline();

        tl.to(stairParent.current, {
            display: "block",
        })

        tl.from(".stair", {
            height: 0,
            stagger: {
                amount: -0.2,
            }
        })

        tl.to(".stair", {
            y: '100vh',
            stagger: {
                amount: -0.2,
            }
        })

        tl.to(stairParent.current, {
            display: "none",
        })

        tl.to('.stair', {
            y: 0,
        })


        gsap.from(mainApplication.current, {
            opacity: 0,
            delay: 1.25,
            scale: 1.3,
        })
    }, [currentPath])

    return (
        <>
            <div ref={stairParent} className='w-screen h-screen fixed top-0  left-0 z-20 hidden overflow-hidden'>
                <div className='w-full h-full flex'>

                    <div className='stair w-1/5 h-full bg-black'>
                    </div>
                    <div className='stair w-1/5 h-full bg-black'>
                    </div>
                    <div className='stair w-1/5 h-full bg-black'>
                    </div>
                    <div className='stair w-1/5 h-full bg-black'>
                    </div>
                    <div className='stair w-1/5 h-full bg-black'>
                    </div>
                </div>
            </div>

            {/* Render navbar outside the scaled container to maintain fixed positioning */}
            {props?.navbar}

            <div ref={mainApplication} className='max-w-screen min-h-screen bg-[#FAF3E1]'>

                {props?.children}

            </div>
        </>
    )
}

export default StarsAnimation
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const SmoothScroll = ({ children }) => {
    const lenisRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        // Initialize Lenis
        const lenis = new Lenis({
            duration: 1.2, // Duration of the smooth scroll animation
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing function for smooth effect
            orientation: 'vertical', // Vertical scrolling
            gestureOrientation: 'vertical', // Gesture orientation for touch devices
            smoothWheel: true, // Enable smooth wheel scrolling
            wheelMultiplier: 1, // Wheel scroll speed multiplier
            touchMultiplier: 2, // Touch scroll speed multiplier
            infinite: false, // Disable infinite scrolling
        });

        lenisRef.current = lenis;

        // Update ScrollTrigger on Lenis scroll
        lenis.on('scroll', ScrollTrigger.update);

        // Integrate with GSAP ticker for synchronized animations
        const update = (time) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(update);

        // Ensure ScrollTrigger uses Lenis for scroll calculations
        gsap.ticker.lagSmoothing(0);

        // Cleanup on unmount
        return () => {
            gsap.ticker.remove(update);
            lenis.off('scroll', ScrollTrigger.update);
            lenis.destroy();
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    // Scroll to top on route change
    useEffect(() => {
        if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { immediate: true });
            ScrollTrigger.refresh();
        }
    }, [location.pathname]);

    return <>{children}</>;
};

export default SmoothScroll;

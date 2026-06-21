import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal(ref, options = {}) {
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const {
      y = 40,
      opacity = 0,
      duration = 0.8,
      stagger = 0,
      delay = 0,
      selector = null,
    } = options;

    const targets = selector ? el.querySelectorAll(selector) : [el];
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      // Imperatively set initial state so CSS class is not needed
      gsap.set(targets, { y, opacity });

      ScrollTrigger.create({
        trigger: el,
        start: 'top 82%',
        once: true,
        onEnter: () => {
          gsap.to(targets, {
            y: 0,
            opacity: 1,
            duration,
            stagger,
            delay,
            ease: 'power3.out',
          });
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);
}


export function useFloatingAnimation(ref, options = {}) {
  useEffect(() => {
    if (!ref.current) return;
    const { duration = 6, y = 20, rotation = 5 } = options;
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        y: -y,
        rotation,
        duration,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);
}

export function useMagneticEffect(ref) {
  useEffect(() => {
    const el = ref?.current;
    if (!el) return;

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: 'power2.out' });
    };
    const handleMouseLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' });
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);
}

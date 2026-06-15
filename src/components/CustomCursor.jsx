import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if it is a touch device/mobile
    const checkTouch = () => {
      setIsMobile(
        window.matchMedia('(max-width: 768px)').matches ||
        ('ontouchstart' in window) ||
        (navigator.maxTouchPoints > 0)
      );
    };
    checkTouch();
    window.addEventListener('resize', checkTouch);

    if (isMobile) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;

    // Quick setters for better performance
    const xCursorSetter = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3.out" });
    const yCursorSetter = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3.out" });

    const xFollowerSetter = gsap.quickTo(follower, "x", { duration: 0.4, ease: "power3.out" });
    const yFollowerSetter = gsap.quickTo(follower, "y", { duration: 0.4, ease: "power3.out" });

    const onMouseMove = (e) => {
      xCursorSetter(e.clientX);
      yCursorSetter(e.clientY);

      xFollowerSetter(e.clientX - 16); // offset half of follower width (32px)
      yFollowerSetter(e.clientY - 16);
    };

    window.addEventListener('mousemove', onMouseMove);

    // Hover states listeners
    const addHoverListeners = () => {
      const interactives = document.querySelectorAll('a, button, [role="button"], input, textarea, .slider-handle, .project-card, .interactive');
      
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          gsap.to(follower, {
            scale: 2.2,
            borderColor: '#38bdf8',
            backgroundColor: 'rgba(56, 189, 248, 0.1)',
            duration: 0.3,
          });
          gsap.to(cursor, {
            scale: 0,
            duration: 0.2,
          });
        });

        el.addEventListener('mouseleave', () => {
          gsap.to(follower, {
            scale: 1,
            borderColor: '#38bdf8',
            backgroundColor: 'transparent',
            duration: 0.3,
          });
          gsap.to(cursor, {
            scale: 1,
            backgroundColor: '#38bdf8',
            duration: 0.2,
          });
        });
      });
    };

    // Use a small timeout to let components render before adding listeners
    const timer = setTimeout(addHoverListeners, 1000);

    // Re-attach hover listeners when page changes or elements mutate
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', checkTouch);
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Central Cursor Dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-primary pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 shadow-glow-primary transition-colors duration-300"
      />
      {/* Outer Follower Ring */}
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary/60 pointer-events-none z-50 transform transition-colors duration-300 shadow-glow-cyan"
      />
    </>
  );
};

export default CustomCursor;

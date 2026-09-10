import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * AnimatedCounter
 * Ultra-smooth, high-performance number counter using GSAP and direct DOM manipulation.
 * Zero React re-renders during animation to ensure 60fps/120fps stutter-free motion.
 */
export default function AnimatedCounter({
  target = 0,
  decimals = 0,
  duration = 1.8, // in seconds
  delay = 0.1,
  prefix = '',
  suffix = '',
  className = '',
}) {
  const elementRef = useRef(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const initialFormatted = `${prefix}${decimals > 0 ? (0).toFixed(decimals) : '0'}${suffix}`;
    el.textContent = initialFormatted;

    let tween = null;
    let hasAnimated = false;

    const endVal = typeof target === 'string' ? parseFloat(target) : target;
    const counterObj = { val: 0 };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            observer.disconnect();

            // Smooth GSAP animation with direct DOM updates (no React re-render overhead)
            tween = gsap.to(counterObj, {
              val: endVal,
              duration: duration,
              delay: delay,
              ease: 'power2.out',
              onUpdate: () => {
                if (el) {
                  const currentVal = counterObj.val;
                  const formatted =
                    decimals > 0
                      ? currentVal.toFixed(decimals)
                      : Math.floor(currentVal).toString();
                  el.textContent = `${prefix}${formatted}${suffix}`;
                }
              },
              onComplete: () => {
                if (el) {
                  const finalFormatted =
                    decimals > 0
                      ? endVal.toFixed(decimals)
                      : endVal.toString();
                  el.textContent = `${prefix}${finalFormatted}${suffix}`;
                }
              },
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (tween) tween.kill();
    };
  }, [target, decimals, duration, delay, prefix, suffix]);

  return (
    <span ref={elementRef} className={className}>
      {prefix}
      {decimals > 0 ? (0).toFixed(decimals) : '0'}
      {suffix}
    </span>
  );
}

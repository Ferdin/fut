"use client";

import { useRef } from "react";
import gsap from "gsap";
import style from "./BubbleStack.module.scss";
import { useGSAP } from "@gsap/react";

export default function BubbleStack() {
  const bubbleRefs = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    bubbleRefs.current.forEach((bubble, i) => {
      const random = gsap.utils.random(1, 2);
      const random_size = gsap.utils.random(0, 1);
      //   const random_color = gsap.utils.random([
      //     "#3B0270",
      //     "#6F00FF",
      //     "#E9B3FB",
      //     "#FFF1F1",
      //   ]);
      const proxy = { x: 0 };
      const angle = -random;
      console.log(`Random - ${random}, Scale Random - ${random_size}`);
      const amplitude = 20;
      const frequency = 0.05;

      gsap.set(bubble, {
        scale: random_size,
        // background: random_color,
      });

      gsap.to(proxy, {
        x: 300, // move along x
        duration: 5,
        ease: "power4.out",
        onUpdate: () => {
          gsap.set(bubble, {
            x:
              proxy.x * Math.cos(angle) -
              Math.sin(proxy.x * frequency) * amplitude * Math.sin(angle),
            y:
              proxy.x * Math.sin(angle) +
              Math.sin(proxy.x * frequency) * amplitude * Math.cos(angle),
          });
        },
        delay: i * 0.1, // stagger for variety
      });
      //   gsap.to(bubble, {
      //     opacity: 0,
      //     duration: 5,
      //     ease: "power4.inOut",
      //   });
    });
  }, []);

  return (
    <div className="flex justify-center items-center w-screen h-screen">
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            if (el) bubbleRefs.current[i] = el;
          }}
          className={style.bubble}
        />
      ))}
    </div>
  );
}

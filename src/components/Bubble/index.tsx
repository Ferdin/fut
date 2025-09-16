"use client";

import style from "./Bubble.module.scss";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef } from "react";

export default function Bubble() {
  const bubbleRef = useRef<HTMLDivElement>(null);
  const numericX: number = 500;
  useEffect(() => {
    if (bubbleRef.current) {
      console.log(getComputedStyle(bubbleRef.current).transform);
    }
  });
  useGSAP(() => {
    if (!bubbleRef.current) return;
    const amplitude = 20;
    const frequency = 0.05;
    const proxy = {
      x:
        parseFloat(
          getComputedStyle(bubbleRef.current).transform.split(",")[4]
        ) || 0,
    };

    gsap.to(proxy, {
      x: numericX,
      duration: 5,
      onUpdate: () => {
        gsap.set(bubbleRef.current, {
          x: proxy.x,
          y: Math.sin(proxy.x * frequency - Math.PI / 4) * amplitude,
        });
      },
      repeat: -1,
    });

    // separate tween for fading
    gsap.to(bubbleRef.current, {
      opacity: 0,
      duration: 5,
      repeat: -1, // or remove repeat if you want it to fade only once
    });
  }, [numericX]);
  return <div className={style.bubble}></div>;
}

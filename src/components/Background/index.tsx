"use client";

import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import gsap from "gsap";

export default function Background() {
  const columnRefsArray = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    gsap.utils.shuffle(columnRefsArray.current);
    columnRefsArray.current.forEach((column, i) => {
      gsap.to(column, {
        opacity: 0,
        yoyo: true,
        repeat: -1,
        duration: 1,
        delay: i * 0.3,
      });
    });
  }, []);

  return (
    <div className="w-dvw h-dvh blur-lg">
      <div className="flex gap-6">
        {["pink", "red", "violet", "amber"].map((color, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) columnRefsArray.current[i] = el; // assign to array
            }}
            className={`bg-${color}-300 w-96 h-screen`}
          ></div>
        ))}
      </div>
    </div>
  );
}

"use client";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
//import styles from "./MenuIcon.module.scss";

gsap.registerPlugin(MotionPathPlugin, MorphSVGPlugin);
export default function MenuIcon() {
  const equalRef = useRef(null);
  const crossRef = useRef(null);
  const svgContainer = useRef(null);
  const circleRef = useRef(null);
  const animatedPathRef = useRef(null);
  const [menu, setMenu] = useState(false);

  const onClickMenu = () => {
    setMenu((prev) => !prev);
  };
  // Hover handlers
  const onMouseEnter = () => {
    if (circleRef.current) {
      const colors = [
        "#ff6b6b",
        "#4ecdc4",
        "#45b7d1",
        "#96ceb4",
        "#ffeaa7",
        "#dda0dd",
      ];

      gsap.to(equalRef.current, {
        fill: "black",
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.to(crossRef.current, {
        fill: "black",
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.to(circleRef.current, {
        fill: colors[0],
        duration: 0.3,
        ease: "power2.out",
        onComplete: () => {
          // Create looping animation through all colors
          gsap.to(circleRef.current, {
            fill: colors.join(" "),
            duration: colors.length * 0.8,
            repeat: -1,
            yoyo: true,
            ease: "none",
            keyframes: colors.map((color) => ({
              fill: color,
              duration: 0.8,
            })),
          });
        },
      });
    }
  };

  const onMouseLeave = () => {
    if (circleRef.current) {
      // Kill any ongoing color animations
      gsap.killTweensOf(circleRef.current);
      gsap.to(circleRef.current, {
        fill: "black",
        duration: 0.3,
        ease: "power2.out",
      });
      gsap.to(equalRef.current, {
        fill: "white",
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.to(crossRef.current, {
        fill: "white",
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };
  useGSAP(
    () => {
      if (equalRef.current && crossRef.current) {
        gsap.to(equalRef.current, {
          morphSVG: menu ? crossRef.current : equalRef.current,
          transformOrigin: "center",
          rotate: menu ? 180 : 0,
          duration: 0.5,
        });
      }
    },
    { dependencies: [menu], scope: svgContainer }
  );
  useGSAP(() => {
    const tl = gsap.timeline({
      yoyo: true,
      repeat: -1,
      ease: "elastic.out(1,0.3)",
    });

    tl.to(animatedPathRef.current, { morphSVG: "#blob2", duration: 1 })
      .to(animatedPathRef.current, { morphSVG: "#blob3", duration: 1 })
      .to(animatedPathRef.current, { morphSVG: "#blob4", duration: 1 })
      .to(animatedPathRef.current, { morphSVG: "#blob5", duration: 1 })
      .to(animatedPathRef.current, { morphSVG: "#blob1", duration: 1 });
  }, []);
  return (
    <>
      <div className="flex justify-center items-center h-60">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 200 200"
          width="70"
          height="70"
          ref={svgContainer}
          onClick={onClickMenu}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          style={{ cursor: "pointer" }}
        >
          <path
            id="blob1"
            fill="#FF0066"
            d="M50.6,-13.9C58.7,8.3,53.5,37.4,33.9,53.2C14.3,69,-19.7,71.4,-43.3,55.2C-67,39.1,-80.4,4.3,-71.5,-19.2C-62.6,-42.6,-31.3,-54.8,-5,-53.1C21.3,-51.5,42.6,-36.1,50.6,-13.9Z"
            transform="translate(100 100)"
            ref={animatedPathRef}
          />
          <path
            id="blob2"
            fill="#FF0066"
            d="M63.5,-18.3C72.9,8.2,64.5,42.8,41.8,59.9C19,76.9,-18.1,76.5,-41.4,59.1C-64.7,41.7,-74.1,7.3,-64.9,-19C-55.7,-45.2,-27.8,-63.3,-0.4,-63.2C27.1,-63,54.1,-44.7,63.5,-18.3Z"
            transform="translate(100 100)"
            style={{ visibility: "hidden" }}
          />
          <path
            id="blob3"
            fill="#FF0066"
            d="M68.5,-18.5C78,7,67.6,42.8,45.6,57.5C23.6,72.3,-9.8,65.9,-32.1,48.7C-54.5,31.4,-65.7,3.2,-58.4,-19.1C-51.2,-41.5,-25.6,-57.9,1.9,-58.6C29.5,-59.2,59,-44,68.5,-18.5Z"
            transform="translate(100 100)"
            style={{ visibility: "hidden" }}
          />
          <path
            id="blob4"
            fill="#FF0066"
            d="M63,-24C69.7,0,54.8,27.5,32.1,44C9.4,60.5,-21.2,65.9,-42.4,52C-63.6,38.1,-75.3,4.9,-66.7,-21.8C-58,-48.6,-29,-68.8,-0.4,-68.7C28.2,-68.6,56.3,-48,63,-24Z"
            transform="translate(100 100)"
            style={{ visibility: "hidden" }}
          />
          <path
            id="blob5"
            fill="#FF0066"
            d="M47.7,-21.7C53,1,42.6,22.6,24.8,35.9C7.1,49.2,-17.9,54.1,-33.9,43.3C-50,32.5,-57,5.8,-49.8,-19.3C-42.6,-44.5,-21.3,-68.3,-0.1,-68.2C21.2,-68.2,42.3,-44.4,47.7,-21.7Z"
            transform="translate(100 100)"
            style={{ visibility: "hidden" }}
          />

          {/* Center the icon group at (100, 100) to align with blob center */}
          <g transform="translate(100 100)">
            <path
              ref={equalRef}
              fill="white"
              d="M-16 -8h32v4h-32zM-16 8h32v4h-32z"
              style={{ transformOrigin: "0px 0px" }}
            />
            <path
              ref={crossRef}
              fill="white"
              d="M-11 -11 L0 0 L11 -11 L15 -7 L4 4 L15 15 L11 19 L0 8 L-11 19 L-15 15 L-4 4 L-15 -7 Z"
              style={{ visibility: "hidden", transformOrigin: "0px 0px" }}
            />
          </g>
        </svg>
      </div>
    </>
  );
}

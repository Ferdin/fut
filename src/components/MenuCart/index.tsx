"use client";

import { Button } from "@heroui/react";
import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  fill?: string;
  size?: number;
  height?: number;
  width?: number;
}

export const CartIcon: React.FC<IconProps> = ({
  fill = "currentColor",
  size,
  height,
  width,
  ...props
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill={fill}
      height={size || height || 24}
      viewBox="0 0 24 24"
      width={size || width || 24}
      strokeWidth={1.5}
      stroke={fill}
      className="size-6"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
      />
    </svg>
  );
};

const MenuCart: React.FC = () => {
  return (
    <div className="flex gap-4 items-center">
      <Button
        startContent={<CartIcon fill="white" />}
        radius="none"
        className="bg-black text-white"
      >
        Cart (0)
      </Button>
    </div>
  );
};

export default MenuCart;

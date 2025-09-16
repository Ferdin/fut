import React from "react";

export default function BigMenuDropDown() {
  return (
    <div className="flex px-6 bg-gray-400 h-dvh">
      <div className="w-1/3 flex flex-col text-5xl font-light gap-4 ">
        <span>products</span>
        <span>cocktails</span>
        <span>about</span>
        <span>retail</span>
        <span>contact</span>
      </div>
      <div className="w-2/3"></div>
    </div>
  );
}

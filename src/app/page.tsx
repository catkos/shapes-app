"use client";

import Image from "next/image";
import { useState } from "react";
import ShapeGenerator from "./components/ShapeGenerator";

export default function Home() {
  const [shapeKey, setShapeKey] = useState<number>(0);
  const [showShape, setShowShape] = useState<boolean>(false);

  const onBtnClick = () => {
    setShowShape(true);
    setShapeKey((prev) => prev + 1);
  };

  return (
    <main className="w-full h-full flex flex-col justify-center items-center">
      <div className="h-96 w-full flex flex-col justify-center items-center bg-gray-900 gap-5">
        <h1 className="relative text-6xl text-center uppercase font-bold text-white">
          <span className="bg-pink-400 px-1 py-1 rounded">S</span>
          <span className="rotate-45 transform inline-block">h</span>a
          <span className=" inline-block top-5">p</span>
          es
        </h1>

        <p className="text-center text-white">get your random friend!</p>
        <button
          onClick={onBtnClick}
          className="hover:cursor-pointer bg-white p-5 rounded-md uppercase hover:bg-pink-400 transition-all"
        >
          random
        </button>
      </div>
      <div className="pS-20 grow bg-white w-full flex justify-center items-center">
        {showShape && <ShapeGenerator keyValue={shapeKey} />}
      </div>
    </main>
  );
}

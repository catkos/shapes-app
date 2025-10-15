import React, { useState } from "react";

const ShapeGenerator: React.FC<{ keyValue: number }> = ({ keyValue }) => {
  const shapes = ["circle", "square", "rectangle", "triangle"] as const;
  type Shape = (typeof shapes)[number];

  const randomShape: Shape = shapes[Math.floor(Math.random() * shapes.length)];
  function randomInt(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  const width = randomInt(55, 200);
  const height = randomInt(55, 200);
  const color = `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`;

  const x = Math.random() * 2 - 1;
  const y = Math.random() * 2 - 1;
  const z = Math.random() * 2 - 1;
  const angle = Math.floor(Math.random() * 60) + 15;

  const transformStyle = {
    transform: `rotate3d(${x.toFixed(2)}, ${y.toFixed(2)}, ${z.toFixed(
      2
    )}, ${angle}deg)`,
    transition: "all 0.6s ease",
    transformStyle: "preserve-3d" as const,
    perspective: "800px",
  };

  let shapeElement: React.ReactElement;

  switch (randomShape) {
    case "circle":
      shapeElement = (
        <div
          style={{
            width,
            height,
            borderRadius: "50%",
            backgroundColor: color,
            ...transformStyle,
          }}
        />
      );
      break;
    case "square":
      shapeElement = (
        <div
          style={{ width, height, backgroundColor: color, ...transformStyle }}
        />
      );
      break;
    case "rectangle":
      shapeElement = (
        <div
          style={{ width, height, backgroundColor: color, ...transformStyle }}
        />
      );
      break;
    case "triangle":
      shapeElement = (
        <div
          style={{
            width: 0,
            height: 0,
            borderLeft: `${width / 2}px solid transparent`,
            borderRight: `${width / 2}px solid transparent`,
            borderBottom: `${height}px solid ${color}`,
            ...transformStyle,
          }}
        />
      );
      break;
    default:
      shapeElement = <p>Unknown shape</p>;
  }

  return (
    <div
      key={keyValue}
      className="w-full h-full flex justify-center items-center transition-all duration-500 ease-in-out animate-fadeIn"
    >
      {shapeElement}
    </div>
  );
};

export default ShapeGenerator;

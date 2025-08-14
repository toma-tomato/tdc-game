"use client";

import { motion } from "framer-motion";
import React from "react";

type Props = {
  step: number;
  title: string;
  body: React.ReactNode;
  images: string[];
  imageAlt?: string;
  reverse?: boolean;         // PC에서 이미지가 왼쪽이어야 할 때
  colsMd?: 1 | 2 | 3;        // md 이상에서 이미지 그리드 열 수(기본 2)
};

const container = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, when: "beforeChildren", staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function TutorialStep({
  step,
  title,
  body,
  images,
  imageAlt = "튜토리얼 이미지",
  reverse,
  colsMd = 2,
}: Props) {
  // md 이상에서 이미지 열 수
  const mdColsClass =
    colsMd === 3 ? "md:grid-cols-3" : colsMd === 1 ? "md:grid-cols-1" : "md:grid-cols-2";

  return (
    <motion.section
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="w-full"
    >
      <div
        className={[
          "flex flex-col md:flex-row items-center gap-6 md:gap-10 ml-12 mr-12",
          reverse ? "md:flex-row-reverse" : "",
        ].join(" ")}
      >
        {/* 텍스트 */}
        <motion.div variants={item} className="md:w-1/2">
          {/* <div className="text-sm text-muted-foreground mb-1">STEP {step}</div> */}
          <h3 className="text-4xl font-ownglyph font-bold mb-3">{title}</h3>
          <div className="text-base leading-7">{body}</div>
        </motion.div>

        {/* 이미지 영역: 모바일 위쪽(세로), PC 오른쪽(가로) */}
        <motion.div variants={item} className="md:w-1/2 w-full">
          <div className={`grid grid-cols-1 ${mdColsClass} gap-4`}>
            {images.map((src, idx) => (
              <div
                key={`${src}-${idx}`}
                className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white"
              >
                <img
                  src={src}
                  alt={`${imageAlt} ${idx + 1}`}
                  className="absolute inset-0 h-full w-full object-contain"
                  loading={step === 1 && idx === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

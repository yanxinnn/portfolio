"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function LogoLink() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Link
      href="/"
      aria-label="Home"
      className={`fixed top-4 left-4 md:left-6 z-50 inline-flex items-center justify-center w-12 h-12 rounded-full transition-[background-color,box-shadow] duration-300 hover:bg-lightAccent-200 ${
        isScrolled
          ? "bg-white/50 backdrop-blur-md shadow-lg"
          : "bg-transparent backdrop-blur-none"
      }`}
    >
      <Image
        src="/daisy.png"
        alt=""
        width={32}
        height={32}
        priority
        unoptimized
        className="object-contain"
      />
    </Link>
  );
}

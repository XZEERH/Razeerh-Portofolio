"use client";

import { RefObject, useEffect, useState } from "react";

/**
 * Mengembalikan true selama elemen `ref` terlihat (sebagian) di viewport.
 * Dipakai untuk menghentikan render loop robot 3D saat hero sudah di-scroll lewat,
 * supaya tidak terus membebani GPU/baterai (lihat bagian 32-33 prompt).
 */
export function useInViewport<T extends Element>(
  ref: RefObject<T>,
  rootMargin = "0px"
): boolean {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return isVisible;
}

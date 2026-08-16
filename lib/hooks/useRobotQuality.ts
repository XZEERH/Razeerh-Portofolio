"use client";

import { useEffect, useState } from "react";

/**
 * Empat level kualitas render robot hero.
 * HIGH   -> desktop kuat, detail penuh
 * MEDIUM -> tablet / desktop rata-rata
 * LOW    -> mobile lemah, render minimal
 * FALLBACK -> tidak render 3D sama sekali, pakai poster statis
 */
export type RobotQuality = "high" | "medium" | "low" | "fallback";

interface NavigatorExtra extends Navigator {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}

function computeQuality(): RobotQuality {
  if (typeof window === "undefined") return "medium";

  const reducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (reducedMotion) return "fallback";

  const nav = navigator as NavigatorExtra;
  const ua = nav.userAgent || "";
  const isMobileUA = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const width = window.innerWidth;
  const cores = nav.hardwareConcurrency || 4;
  const mem = nav.deviceMemory; // hanya tersedia di sebagian browser (mis. Chrome Android)
  const saveData = nav.connection?.saveData;

  if (saveData) return "fallback";

  // Sinyal perangkat sangat lemah -> jangan render 3D sama sekali.
  if ((mem !== undefined && mem <= 2) || cores <= 2) return "fallback";

  const isMobile = isMobileUA || width < 768;
  const isTablet = !isMobile && width < 1200;

  if (isMobile) {
    // HP flagship (RAM & core besar) masih boleh MEDIUM, sisanya LOW demi stabilitas.
    const isStrongPhone = cores >= 8 && (mem === undefined || mem >= 6);
    return isStrongPhone ? "medium" : "low";
  }

  if (isTablet) return "medium";

  // Desktop
  const isStrongDesktop = cores >= 8 && (mem === undefined || mem >= 8);
  return isStrongDesktop ? "high" : "medium";
}

export function useRobotQuality(): RobotQuality {
  const [quality, setQuality] = useState<RobotQuality>("medium");

  useEffect(() => {
    setQuality(computeQuality());

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setQuality(computeQuality());

    mq.addEventListener?.("change", handleChange);
    return () => mq.removeEventListener?.("change", handleChange);
  }, []);

  return quality;
}

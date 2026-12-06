"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export function AOSInitializer() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      mirror: false,
      offset: 100, // Trigger animations slightly earlier
      disable: 'mobile', // Disable on mobile to prevent layout shift issues
    });
    // Refresh AOS on scroll to ensure it detects elements
    window.addEventListener("scroll", AOS.refresh);
    return () => window.removeEventListener("scroll", AOS.refresh);
  }, []);

  return null;
}
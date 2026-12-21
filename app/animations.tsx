"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Cinematic, scroll-driven choreography (GTA VI site animation language):
 * pinned/scrubbed hero, layered parallax, line-mask headline reveals,
 * scrubbed section entrances, a drawing timeline, and a giant background
 * word that drifts horizontally as you scroll.
 *
 * All initial hidden states are set by GSAP at runtime — if JS fails or
 * prefers-reduced-motion is set, the page renders fully static and visible.
 */
export default function Animations() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        reduceMotion: "(prefers-reduced-motion: reduce)",
        isDesktop: "(min-width: 721px)",
        isMobile: "(max-width: 720px)",
      },
      (context) => {
        const { reduceMotion, isDesktop } = context.conditions as {
          reduceMotion: boolean;
          isDesktop: boolean;
          isMobile: boolean;
        };
        if (reduceMotion) return;

        /* ---------- Hero intro: line-mask headline reveal ---------- */
        const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
        intro
          .from(".hero .badge", { y: 24, opacity: 0, duration: 0.7 })
          .from(
            ".hero h1 .line-inner",
            { yPercent: 115, duration: 1.05, stagger: 0.14 },
            "-=0.35",
          )
          .from(".hero .role", { y: 28, opacity: 0, duration: 0.8 }, "-=0.6")
          .from(".hero .pitch", { y: 28, opacity: 0, duration: 0.8 }, "-=0.62")
          .from(
            ".hero .btn-row .btn",
            { y: 24, opacity: 0, duration: 0.65, stagger: 0.09 },
            "-=0.55",
          )
          .from(
            ".proof-strip > div",
            { y: 26, opacity: 0, duration: 0.7, stagger: 0.1 },
            "-=0.4",
          );

        /* ---------- Hero scrub: pin, zoom out, parallax orbs ---------- */
        if (isDesktop) {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: ".hero",
                start: "top top+=64",
                end: "+=85%",
                scrub: 0.6,
                pin: true,
                anticipatePin: 1,
              },
            })
            .to(
              ".hero-inner",
              { scale: 0.9, y: -56, opacity: 0.12, ease: "power1.inOut" },
              0,
            )
            .to(".orb-a", { y: -190, x: 90, scale: 1.35, ease: "none" }, 0)
            .to(".orb-b", { y: 150, x: -70, scale: 0.8, ease: "none" }, 0)
            .to(".hero h1", { letterSpacing: "-0.015em", ease: "none" }, 0);
        } else {
          // Mobile: no pin (keeps layout honest), gentle parallax + fade.
          gsap.to(".hero-inner", {
            y: -36,
            opacity: 0.25,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top+=64",
              end: "bottom top",
              scrub: 0.5,
            },
          });
          gsap.to(".orb-a", {
            y: -90,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          });
        }

        /* ---------- Giant background word: horizontal drift ---------- */
        gsap.fromTo(
          ".giant-word span",
          { xPercent: 4 },
          {
            xPercent: -16,
            ease: "none",
            scrollTrigger: {
              trigger: "#work",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );

        /* ---------- Section headings: masked rise + stagger ---------- */
        gsap.utils.toArray<HTMLElement>("section, .contact").forEach((section) => {
          const targets = section.querySelectorAll(".kicker, h2, .lede");
          if (!targets.length) return;
          gsap.from(targets, {
            y: 54,
            opacity: 0,
            duration: 0.95,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 78%" },
          });
        });

        /* ---------- Cards: batched stagger rise with slight scale ---------- */
        ScrollTrigger.batch(".card, .exp", {
          start: "top 88%",
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { y: 72, opacity: 0, scale: 0.96 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.9,
                stagger: 0.13,
                ease: "power3.out",
                overwrite: true,
              },
            ),
        });

        /* ---------- About paragraphs ---------- */
        gsap.from(".about p", {
          y: 44,
          opacity: 0,
          duration: 0.9,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about", start: "top 75%" },
        });

        /* ---------- Experience: line draws, jobs slide in ---------- */
        gsap.fromTo(
          ".timeline-line",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".timeline",
              start: "top 72%",
              end: "bottom 55%",
              scrub: 0.5,
            },
          },
        );
        gsap.utils.toArray<HTMLElement>(".job").forEach((job) => {
          gsap.from(job, {
            x: 56,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: job, start: "top 86%" },
          });
        });

        /* ---------- Contact: cinematic scale-in ---------- */
        gsap.from(".contact", {
          scale: 0.94,
          y: 60,
          opacity: 0,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: ".contact", start: "top 84%" },
        });

        /* ---------- Nav: subtle shrink on scroll ---------- */
        gsap.to(".nav-inner", {
          height: 52,
          ease: "none",
          scrollTrigger: { start: 80, end: 320, scrub: 0.4 },
        });
      },
    );

    return () => mm.revert();
  }, []);

  return null;
}

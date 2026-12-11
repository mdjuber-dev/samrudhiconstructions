import { useCallback, useEffect, useRef, useState } from "react";

import samrudhiLogo from "@/assets/samrudhi-logo.webp";
import { RESIDENTIAL_INTERIOR_WALKTHROUGH } from "@/lib/construction-media";
import { COMPANY } from "@/lib/samrudhi-content";
import { WELCOME_INTRO_DISMISSED_EVENT } from "@/lib/welcome-intro";

const INTRO_SESSION_KEY = "samrudhi.welcome-intro-seen";
const INTRO_DURATION_MS = 5200;
const REDUCED_MOTION_DURATION_MS = 1100;

export function WelcomeSplash() {
  const [isVisible, setIsVisible] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dismissTimeoutRef = useRef<number | null>(null);

  const dismissIntro = useCallback(() => {
    if (dismissTimeoutRef.current !== null) {
      window.clearTimeout(dismissTimeoutRef.current);
      dismissTimeoutRef.current = null;
    }

    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    } catch (error) {
      console.warn("The welcome screen could not save its session state.", error);
    }
    videoRef.current?.pause();
    setIsVisible(false);
    if (window.location.hash === "#quote") {
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
    window.dispatchEvent(new Event(WELCOME_INTRO_DISMISSED_EVENT));
  }, []);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "true";
    } catch (error) {
      console.warn("The welcome screen could not read its session state.", error);
    }

    if (alreadySeen) {
      setIsVisible(false);
      if (window.location.hash === "#quote") {
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${window.location.search}`,
        );
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }
      window.setTimeout(() => window.dispatchEvent(new Event(WELCOME_INTRO_DISMISSED_EVENT)), 0);
      return;
    }

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const video = videoRef.current;
    const syncVideoPlayback = () => {
      if (!video || motionPreference.matches) {
        if (video && !video.paused) video.pause();
        return;
      }

      try {
        const playAttempt = video.play();
        if (playAttempt) {
          void playAttempt.catch((error: unknown) => {
            if (error instanceof DOMException && error.name === "NotAllowedError") return;
            console.warn(
              "The welcome background video could not start; its poster remains visible.",
              error,
            );
          });
        }
      } catch (error) {
        console.warn(
          "The welcome background video could not start; its poster remains visible.",
          error,
        );
      }
    };

    syncVideoPlayback();
    motionPreference.addEventListener("change", syncVideoPlayback);

    const duration = motionPreference.matches ? REDUCED_MOTION_DURATION_MS : INTRO_DURATION_MS;
    dismissTimeoutRef.current = window.setTimeout(dismissIntro, duration);

    return () => {
      if (dismissTimeoutRef.current !== null) {
        window.clearTimeout(dismissTimeoutRef.current);
        dismissTimeoutRef.current = null;
      }
      motionPreference.removeEventListener("change", syncVideoPlayback);
      if (video && !video.paused) video.pause();
    };
  }, [dismissIntro]);

  return (
    <section
      aria-hidden={!isVisible}
      aria-label="Welcome to Samrudhi Constructions"
      className={`welcome-splash${isVisible ? "" : " is-dismissed"}`}
      id="welcome-splash"
    >
      <video
        aria-hidden="true"
        className="welcome-video"
        loop
        muted
        playsInline
        poster={RESIDENTIAL_INTERIOR_WALKTHROUGH.poster}
        preload="metadata"
        ref={videoRef}
        src={RESIDENTIAL_INTERIOR_WALKTHROUGH.src}
      />
      <div aria-hidden="true" className="welcome-overlay" />
      <svg
        aria-hidden="true"
        className="welcome-blueprint"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
      >
        <path d="M0 690 210 530l132 88 174-202 170 150 178-228 173 176 174-100 229 166" />
        <path d="M230 530V345h112v273m174-202V230h170v336m178-228V165h173v349m174-74V285h120v248" />
        <path d="M230 398h112m174-93h170m178-93h173m174 147h120" />
        <path d="M0 690h1440M296 345v-80h54v80m286-115v-86h70v86m273-65V90h67v75" />
      </svg>
      <div aria-hidden="true" className="welcome-light" />
      <button className="welcome-skip" onClick={dismissIntro} type="button">
        Skip intro
      </button>
      <div className="welcome-content">
        <div className="welcome-logo-frame">
          <img
            alt={`${COMPANY.name} logo`}
            className="welcome-logo"
            decoding="async"
            fetchPriority="high"
            src={samrudhiLogo}
          />
        </div>
        <p className="welcome-company-name">SAMRUDHI</p>
        <p className="welcome-company-type">CONSTRUCTIONS</p>
        <p className="welcome-tagline">BUILDING DREAMS • CREATING VALUE</p>
        <span aria-hidden="true" className="welcome-divider" />
        <h2 className="welcome-title">Welcome to Samrudhi Constructions</h2>
        <p className="welcome-presenter">Presented by {COMPANY.contactName}</p>
        <p className="welcome-mantra">BUILDING A BETTER TOMORROW</p>
        <span aria-label="Loading homepage" className="welcome-loader" role="status">
          <span />
          <span />
          <span />
        </span>
      </div>
    </section>
  );
}

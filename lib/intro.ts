// Shared by the root layout (server) and TitleSequence (client). Kept out of
// the "use client" module so the server gets the real string, not a reference.

export const INTRO_KEY = "bwe:intro-seen";

/**
 * Runs in <head> before first paint. Marks <html> so the intro's starting
 * state is hidden from the very first frame, but only when motion is OK and
 * the intro hasn't already played this session.
 */
export const introGateScript = `(function(){try{if(matchMedia("(prefers-reduced-motion: no-preference)").matches&&!sessionStorage.getItem("${INTRO_KEY}")){document.documentElement.classList.add("intro-pending")}}catch(e){}})()`;

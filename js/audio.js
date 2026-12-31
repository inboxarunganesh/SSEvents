/**
 * Background music controller for Sri Sumangali Events.
 *
 * Uses a single shared HTMLAudioElement instance (no UI controls, no duplicates)
 * that attempts autoplay on load and gracefully falls back to starting on the
 * first valid user activation gesture when browser autoplay policies block sound.
 */
(function initBackgroundAudio(global) {
  "use strict";

  var AUDIO_SRC = "/images/carnatic-music.mp3";
  var AUDIO_TYPE = "audio/mpeg";
  var GLOBAL_KEY = "__ssEventsBgAudio";
  var INTERACTION_EVENTS = ["pointerdown", "click", "keydown", "touchstart"];

  // Prevent duplicate instances or overlapping playback if re-evaluated.
  if (global[GLOBAL_KEY] && global[GLOBAL_KEY].initialized) {
    return;
  }

  var state = {
    initialized: true,
    audio: null,
    isPlaying: false,
    listenersAttached: false,
    hasLoadError: false
  };
  global[GLOBAL_KEY] = state;

  function createAudioElement() {
    var audio = document.createElement("audio");
    audio.id = "bg-audio";
    audio.loop = true;
    audio.preload = "auto";
    audio.autoplay = true;
    audio.setAttribute("aria-hidden", "true");
    audio.hidden = true;

    var source = document.createElement("source");
    source.src = AUDIO_SRC;
    source.type = AUDIO_TYPE;
    audio.appendChild(source);

    audio.addEventListener("playing", function onPlaying() {
      state.isPlaying = true;
      detachInteractionListeners();
    });

    audio.addEventListener("pause", function onPause() {
      state.isPlaying = false;
    });

    audio.addEventListener("error", function onError() {
      state.hasLoadError = true;
      detachInteractionListeners();
    });

    document.body.appendChild(audio);
    return audio;
  }

  function detachInteractionListeners() {
    if (!state.listenersAttached) {
      return;
    }
    state.listenersAttached = false;
    for (var i = 0; i < INTERACTION_EVENTS.length; i += 1) {
      document.removeEventListener(INTERACTION_EVENTS[i], onFirstInteraction, true);
    }
  }

  function attachInteractionListeners() {
    if (state.listenersAttached || state.hasLoadError || state.isPlaying) {
      return;
    }
    state.listenersAttached = true;
    for (var i = 0; i < INTERACTION_EVENTS.length; i += 1) {
      document.addEventListener(INTERACTION_EVENTS[i], onFirstInteraction, {
        capture: true,
        passive: true
      });
    }
  }

  function attemptPlayback() {
    if (!state.audio || state.hasLoadError || !state.audio.paused) {
      return;
    }

    var playPromise;
    try {
      playPromise = state.audio.play();
    } catch (_) {
      // Browser blocked synchronous play call; wait for user gesture.
      attachInteractionListeners();
      return;
    }

    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(function onStarted() {
          state.isPlaying = true;
          detachInteractionListeners();
        })
        .catch(function onBlocked() {
          // Silently handle NotAllowedError / AbortError without console noise.
          attachInteractionListeners();
        });
    }
  }

  function onFirstInteraction() {
    if (state.isPlaying || state.hasLoadError) {
      detachInteractionListeners();
      return;
    }
    attemptPlayback();
  }

  function start() {
    if (!document.body) {
      return;
    }
    if (!state.audio) {
      state.audio = createAudioElement();
    }
    attemptPlayback();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})(window);

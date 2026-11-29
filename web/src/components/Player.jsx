import { useEffect, useRef, useState } from "react";

let apiPromise = null;
function loadYouTubeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if (prev) prev(); resolve(window.YT); };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => { apiPromise = null; reject(new Error("The video player couldn't load. Check your internet connection and reload the page.")); };
    document.head.appendChild(s);
  });
  return apiPromise;
}

/**
 * YouTube player that keeps one iframe alive while lectures change.
 * Reports play/pause/end and the seconds actually watched.
 */
export default function Player({ videoId, autoplay, onEnded, onState, onWatched }) {
  const host = useRef(null);
  const player = useRef(null);
  const ready = useRef(false);
  const pending = useRef(null);
  const cbs = useRef({ onEnded, onState, onWatched });
  const [error, setError] = useState(null);
  cbs.current = { onEnded, onState, onWatched };

  // Create once.
  useEffect(() => {
    let disposed = false, timer = null, tick = 0;
    loadYouTubeApi().then((YT) => {
      if (disposed || !host.current) return;
      // YouTube replaces its target element, so give it one React doesn't own.
      const target = document.createElement("div");
      host.current.appendChild(target);
      player.current = new YT.Player(target, {
        width: "100%", height: "100%", videoId,
        playerVars: { rel: 0, playsinline: 1, modestbranding: 1, autoplay: autoplay ? 1 : 0 },
        events: {
          onReady: () => {
            ready.current = true;
            if (pending.current && pending.current.id !== videoId) {
              const p = pending.current; pending.current = null;
              if (p.auto) player.current.loadVideoById(p.id); else player.current.cueVideoById(p.id);
            }
          },
          onStateChange: (e) => {
            const S = YT.PlayerState;
            if (e.data === S.PLAYING) {
              setError(null);
              cbs.current.onState && cbs.current.onState("play");
              clearInterval(timer); tick = 0;
              timer = setInterval(() => {
                tick += 1;
                if (tick >= 15) { cbs.current.onWatched && cbs.current.onWatched(15); tick = 0; }
              }, 1000);
            } else {
              if (tick > 0) { cbs.current.onWatched && cbs.current.onWatched(tick); tick = 0; }
              clearInterval(timer);
              if (e.data === S.PAUSED) cbs.current.onState && cbs.current.onState("pause");
              if (e.data === S.ENDED) cbs.current.onEnded && cbs.current.onEnded();
            }
          },
          onError: () => setError("This video can't play here. The uploader may have removed it or turned off embedding. Use Next to continue."),
        },
      });
    }).catch((e) => setError(e.message));
    return () => {
      disposed = true; clearInterval(timer);
      if (tick > 0 && cbs.current.onWatched) cbs.current.onWatched(tick);
      try { player.current && player.current.destroy(); } catch { /* ignore */ }
      if (host.current) host.current.innerHTML = "";
      player.current = null; ready.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switch videos without recreating the iframe.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setError(null);
    if (player.current && ready.current) {
      if (autoplay) player.current.loadVideoById(videoId); else player.current.cueVideoById(videoId);
    } else {
      pending.current = { id: videoId, auto: autoplay };
    }
  }, [videoId, autoplay]);

  return (
    <div className="player">
      <div ref={host} className="player-host" />
      {error && (
        <div className="player-error" role="alert"><div><b>Video unavailable</b><p>{error}</p></div></div>
      )}
    </div>
  );
}

const trailerLink = document.querySelector("[data-trailer-play]");

// The trailer link's YouTube URL is the single source for the video ID.
// Without JavaScript the poster remains an ordinary link to YouTube.
const videoId = trailerLink && new URL(trailerLink.href).searchParams.get("v");

if (videoId) {
  const trailerButton = document.createElement("button");
  trailerButton.type = "button";
  trailerButton.className = trailerLink.className;
  trailerButton.setAttribute("aria-label", "Play the Qubx 2 trailer");
  trailerButton.append(...trailerLink.childNodes);
  trailerLink.replaceWith(trailerButton);

  trailerButton.addEventListener(
    "click",
    () => {
      const player = document.createElement("iframe");
      player.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&playsinline=1&rel=0`;
      player.title = "Qubx 2 official trailer";
      player.allow =
        "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share";
      player.allowFullscreen = true;
      player.referrerPolicy = "strict-origin-when-cross-origin";
      document.querySelector("[data-trailer]").replaceChildren(player);
      player.focus();
    },
    { once: true },
  );
}

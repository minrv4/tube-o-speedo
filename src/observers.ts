import { initSpeedoController } from "./initController";

export function initPlayerObserver(
  ytPlayer: Element,
  speedoContainer: HTMLElement,
) {
  const classObserver = new MutationObserver(() => {
    chrome.storage.sync.get("hiddenController", (storage) => {
      const hidden: boolean = storage.hiddenController || false;
      const ytpChromeTop = ytPlayer.querySelector(
        ".ytp-chrome-top",
      ) as HTMLElement | null;

      if (ytPlayer.classList.contains("ytp-fullscreen") && ytpChromeTop) {
        speedoContainer.style.top = `${ytpChromeTop.offsetHeight + 8}px`;
      } else {
        speedoContainer.style.top = "";
      }

      if (!hidden) {
        if (
          ytPlayer.classList.contains("ytp-autohide") || // Нет фокуса курсора мышки на плеере
          ytPlayer.classList.contains("ended-mode") || // Видео завершено
          ytPlayer.classList.contains("ytp-player-minimized") // Мини-плеер
        ) {
          speedoContainer.style.visibility = "hidden";
        } else {
          speedoContainer.style.visibility = "visible";
        }
      }
    });
  });

  classObserver.observe(ytPlayer, {
    attributes: true,
    attributeFilter: ["class"],
  });
}

export function initVideoObserver() {
  const videoObserver = new MutationObserver((mutationsList) => {
    for (const mutation of mutationsList) {
      for (const node of mutation.addedNodes) {
        if (node.nodeName === "VIDEO") {
          // console.log("[Speedo] Video added:", (node as HTMLVideoElement).src);
          initSpeedoController(node as HTMLVideoElement);
        }
      }
    }
  });

  videoObserver.observe(document, {
    childList: true,
    subtree: true,
  });
}

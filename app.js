// Código principal do aplicativo.

if ("serviceWorker" in navigator && location.protocol === "https:") {
  // Quando o service worker assume a página, busca de novo os arquivos dela
  // para que fiquem guardados para uso offline.
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    const urls = [
      location.href,
      ...[...document.querySelectorAll("link[href], script[src]")]
        .map((element) => element.href || element.src)
    ];
    for (const url of urls) {
      fetch(url, { mode: "no-cors" }).catch(() => {});
    }
  });

  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("./sw.js", {
        updateViaCache: "none"
      });
    } catch (error) {
      console.error("Não foi possível registrar o service worker:", error);
    }
  });
}

// Código principal do aplicativo.

if ("serviceWorker" in navigator && location.protocol === "https:") {
  // Na primeira visita, o CSS externo é carregado antes de o service worker
  // assumir a página. Buscá-lo novamente o coloca no cache para uso offline.
  if (!navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      for (const { href } of document.querySelectorAll('link[rel="stylesheet"]')) {
        fetch(href, { mode: "no-cors" }).catch(() => {});
      }
    }, { once: true });
  }

  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("./sw.js", {
        updateViaCache: "none"
      });

      // Verifica se há uma versão nova do service worker.
      await registration.update();
    } catch (error) {
      console.error("Não foi possível registrar o service worker:", error);
    }
  });
}

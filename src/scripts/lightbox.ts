// Lightbox for [data-lightbox-gallery] blocks: every <a> inside is a slide
// (href / data-pswp-width / data-pswp-height; the nested <img> is the
// placeholder). PhotoSwipe's stylesheet is imported by MainLayout.
//
// MainLayout loads this with a module <script> inside #lightbox-loader and
// re-injects it (cache-busted) if that fetch fails — see the bootstrap there.
import PhotoSwipeLightbox from "photoswipe/lightbox";

declare global {
  interface Window {
    /** Set once this module has bound the lightboxes on the current page. */
    __photoSwipeReady?: boolean;
  }
}

// A retried load (cache-busted URL) executes this module a second time;
// the first copy already owns the listeners, so do nothing.
if (!window.__photoSwipeReady) {
  const lightboxes: {
    gallery: HTMLElement;
    lightbox: InstanceType<typeof PhotoSwipeLightbox>;
  }[] = [];

  const initLightboxes = () => {
    const galleries = new Set(
      document.querySelectorAll<HTMLElement>("[data-lightbox-gallery]"),
    );

    // Drop instances whose gallery left the DOM with the previous page.
    for (let i = lightboxes.length - 1; i >= 0; i--) {
      if (!galleries.has(lightboxes[i].gallery)) {
        lightboxes[i].lightbox.destroy();
        lightboxes.splice(i, 1);
      }
    }

    // Bind only galleries not bound yet, so re-running this never closes
    // a lightbox the user already opened.
    const bound = new Set(lightboxes.map((lb) => lb.gallery));
    for (const gallery of galleries) {
      if (bound.has(gallery)) continue;
      const lightbox = new PhotoSwipeLightbox({
        gallery,
        children: "a",
        pswpModule: () => import("photoswipe"),
      });
      lightbox.init();
      lightboxes.push({ gallery, lightbox });
    }
  };

  // ClientRouter: fires synchronously right after the new <body> is in
  // place — before any click on it can be processed.
  document.addEventListener("astro:after-swap", initLightboxes);
  // Module scripts run once the DOM is parsed; a retried load happens after
  // a client-side navigation already swapped the DOM in (astro:after-swap
  // fired without us), so bind whatever is on the page now.
  initLightboxes();
  window.__photoSwipeReady = true;
}

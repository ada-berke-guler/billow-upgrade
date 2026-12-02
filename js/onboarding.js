"use strict";

export function register(app) {
  /* splash: letters rise in one by one, then the coral payment dot drops onto the i */
  app.typeBrandName = function typeBrandName() {
    const brand = app.els.onboardingBrand;
    if (!brand) return Promise.resolve();
    brand.classList.remove("is-playing");
    void brand.offsetWidth;
    brand.classList.add("is-playing");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return app.wait(reduced ? 0 : 1250);
  };

  app.revealApp = function revealApp() {
    return new Promise((resolve) => {
      if (app.els.appShell) {
        app.els.appShell.hidden = false;
        app.els.appShell.classList.add("is-entering");
      }
      document.body.classList.remove("is-booting");

      if (!app.els.onboarding) {
        resolve();
        return;
      }

      app.els.onboarding.classList.add("is-leaving");
      window.setTimeout(() => {
        app.els.onboarding.hidden = true;
        app.els.onboarding.classList.remove("is-leaving");
        app.els.onboarding.setAttribute("aria-hidden", "true");
        resolve();
      }, 560);
    });
  };

  app.runSplash = async function runSplash() {
    if (!app.els.onboarding) {
      if (app.els.appShell) app.els.appShell.hidden = false;
      document.body.classList.remove("is-booting");
      return;
    }

    app.els.onboarding.hidden = false;
    if (app.els.onboardingSplash) app.els.onboardingSplash.hidden = false;
    app.els.onboardingTagline.classList.remove("is-visible");

    await app.typeBrandName();
    app.els.onboardingTagline.classList.add("is-visible");
    await app.wait(850);
    await app.revealApp();
  };

}

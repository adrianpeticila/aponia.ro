/* APONIA.ro session-recording loader.
 *
 * Cookieless Microsoft Clarity, only on public presentation pages of the
 * aponia.ro domain. The project id lives here and nowhere else, so no page
 * carries it inline.
 *
 * Any authenticated area, practice-management screen, booking flow, intake
 * form, therapist profile or patient-facing tool never references this file.
 * Every page that loads it masks all input, textarea and select fields.
 */
(function () {
  "use strict";

  if (window.location.hostname !== "aponia.ro") return;

  var dnt = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;
  if (dnt === "1" || dnt === "yes") return;
  if (navigator.globalPrivacyControl === true) return;

  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () {
      (c[a].q = c[a].q || []).push(arguments);
    };
    t = l.createElement(r);
    t.async = 1;
    t.src = "https://www.clarity.ms/tag/" + i;
    y = l.getElementsByTagName(r)[0];
    y.parentNode.insertBefore(t, y);
  })(window, document, "clarity", "script", "zu3stp3mn6");
})();

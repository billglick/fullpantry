/* Covered Cart — stage gate for the dev and test builds.
   A curtain, not a lock: these builds are static files, so this only keeps
   out casual visitors. Anyone with the stage's key link gets in once; the
   visit is remembered on that device (localStorage + cookie, 180 days) and
   the key is stripped from the address bar. Everyone else is redirected to
   the public site. Production (no stage in the path) is never gated.
   Only the SHA-256 hash of each key lives here, never the key itself. */
(function () {
  var seg = location.pathname.split("/").filter(Boolean)[0] || "";
  var stage = seg === "dev" || seg === "test" ? seg : "";
  if (!stage) return;

  /* Which stages are gated. Bill opened the test build back up on
     2026-12-13 ("no restricted access to the test site for now"); only dev
     is gated. Flip test back to true here to re-gate it. */
  var GATED = { dev: true, test: false };
  if (!GATED[stage]) return;

  var HASHES = {
    test: "78fb876b38a27517350c8330e58eb45144898f9c9f8069fd7047930690444be2",
    dev: "7a47cf9f0df01f725becdf0fea34ad455ef733be15fa89f9e80879a8ed99b1f1"
  };
  var LS_KEY = "cc_" + stage + "_gate";
  var COOKIE = "coveredcart-" + stage + "-gate";

  /* Keep these builds out of search results, and hide the page until the
     check finishes so there is no flash of the app for redirected visitors. */
  var meta = document.createElement("meta");
  meta.name = "robots";
  meta.content = "noindex, nofollow";
  document.head.appendChild(meta);
  document.documentElement.style.visibility = "hidden";

  function pass() {
    document.documentElement.style.visibility = "";
  }
  function fail() {
    location.replace("https://coveredcart.com/");
  }
  function remember(hash) {
    try { localStorage.setItem(LS_KEY, hash); } catch (e) {}
    var exp = new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toUTCString();
    document.cookie = COOKIE + "=" + hash + "; expires=" + exp + "; path=/" + stage + "; SameSite=Lax; Secure";
  }
  function remembered() {
    try { if (localStorage.getItem(LS_KEY) === HASHES[stage]) return true; } catch (e) {}
    return document.cookie.split(";").some(function (c) {
      return c.trim() === COOKIE + "=" + HASHES[stage];
    });
  }
  function sha256(text) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) {
        return b.toString(16).padStart(2, "0");
      }).join("");
    });
  }

  if (remembered()) { pass(); return; }

  var key = new URLSearchParams(location.search).get("key");
  if (!key || !crypto.subtle) { fail(); return; }
  sha256(key).then(function (hash) {
    if (hash !== HASHES[stage]) { fail(); return; }
    remember(hash);
    var url = new URL(location.href);
    url.searchParams.delete("key");
    history.replaceState(null, "", url);
    pass();
  }).catch(fail);
})();

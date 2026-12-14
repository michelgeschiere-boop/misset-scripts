/*!
 * Misset (misset.com) – site script v1
 * Webflow-site "Misset" (6b1167f57cd6e707443ef44f), gebouwd door Michel Geschiere voor Jaaf.
 * Geladen via jsDelivr in de site footer (defer), ná GSAP 3.13, ScrollTrigger en Lenis 1.3.4.
 * Swiper 11.2.6 wordt alleen geladen als er een slider in beeld komt.
 *
 * Elke module draait los in try/catch (functie r): één fout legt de rest niet stil.
 * Modules: layout, lenis, pageload, parallax, hero-depth, nav-bold, reveal, countup, nav,
 * popups, hero-focus, multiselect, page-transition, placeholders, brand-links, specs-cards, accordion, usp, filter,
 * sales-tile, split-tags, lenis-prevent, slider-images, sliders, refresh.
 * Overzicht van de data-attributen: zie README.md.
 */
!(function () {
  "use strict";
  var e = "[misset]",
    t = document.documentElement,
    a = window.matchMedia,
    n = a("(prefers-reduced-motion: reduce)").matches;
  function r(t, a) {
    try {
      a();
    } catch (a) {
      console.warn(e, t, a);
    }
  }
  function o(e, t) {
    return Array.prototype.slice.call((t || document).querySelectorAll(e));
  }
  function i() {
    r("layout", function () {
      o("[data-layout-option]").forEach(function (e) {
        "none" === getComputedStyle(e).display && e.remove();
      });
    });
    var i = null;
    function s(e) {
      return String(e)
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/&/g, " ")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }
    (r("lenis", function () {
      n ||
        "undefined" == typeof Lenis ||
        ((i = new Lenis({ lerp: 0.1 })),
        (window.missetLenis = i),
        window.gsap && window.ScrollTrigger
          ? (gsap.registerPlugin(ScrollTrigger),
            i.on("scroll", ScrollTrigger.update),
            gsap.ticker.add(function (e) {
              i.raf(1e3 * e);
            }),
            gsap.ticker.lagSmoothing(0))
          : (function e(t) {
              (i.raf(t), requestAnimationFrame(e));
            })());
    }),
      r("pageload", function () {
        var e = document.querySelector(".main-wrapper"),
          t = e && e.firstElementChild;
        if (t && window.gsap && !n) {
          var a =
              'h1, h2, p, .button-group, [class*="_tags"], [class*="_eyebrow"], [class*="_buttons"], [data-load]',
            r = o(a, t).filter(function (e) {
              if (e.closest("[data-popup], [data-reveal-group]")) return !1;
              for (var n = e.parentElement; n && n !== t;) {
                if (n.matches(a)) return !1;
                n = n.parentElement;
              }
              return null !== e.offsetParent;
            });
          if (r.length) {
            var i = 1.5 * parseFloat(getComputedStyle(e).fontSize);
            (gsap.set(r, { autoAlpha: 0, y: i }),
              gsap.to(r, {
                autoAlpha: 1,
                y: 0,
                duration: 0.8,
                ease: "expo.out",
                stagger: 0.08,
                delay: 0.1,
                clearProps: "transform,opacity,visibility",
              }));
          }
        }
      }),
      r("parallax", function () {
        if (window.gsap && window.ScrollTrigger && !n) {
          gsap.registerPlugin(ScrollTrigger);
          var e = a("(max-width: 767px)").matches;
          o("[data-hero], [data-parallax]").forEach(function (t) {
            var a = o("img", t).filter(function (e) {
              return (
                !e.closest("[data-popup]") &&
                !e.classList.contains("is-front") &&
                e.offsetHeight > 0 &&
                (t.hasAttribute("data-parallax") || /hero_image/.test(e.className))
              );
            });
            if (a.length) {
              var n = a[0].parentElement,
                r = n.offsetHeight * (e ? 0.05 : 0.075);
              (a.forEach(function (e) {
                var t = n.getBoundingClientRect().top - e.getBoundingClientRect().top;
                t < r &&
                  gsap.set(e, {
                    scale: 1 + (2 * (r - Math.max(t, 0))) / e.offsetHeight,
                    transformOrigin: "50% 50%",
                  });
              }),
                gsap.to(a, {
                  y: r,
                  ease: "none",
                  scrollTrigger: {
                    trigger: t,
                    start: "top top",
                    end: "bottom top",
                    scrub: !0,
                    invalidateOnRefresh: !1,
                  },
                }));
            }
          });
        }
      }),
      r("hero-depth", function () {
        if (window.gsap && window.ScrollTrigger && !n) {
          var h = document.querySelector(".home-hero_component"),
            F = h && h.querySelector(".home-hero_image.is-front"),
            B = h && h.querySelector(".home-hero_image:not(.is-front)");
          if (F && B && F.offsetHeight) {
            gsap.registerPlugin(ScrollTrigger);
            var m = a("(max-width: 767px)").matches,
              r = h.offsetHeight * (m ? 0.05 : 0.075),
              s = Number(gsap.getProperty(B, "scale")) || 1;
            gsap.set(F, { scale: s, transformOrigin: "62% 95%" });
            gsap.to(F, {
              y: 0.75 * r,
              scale: s * 1.015,
              ease: "none",
              scrollTrigger: { trigger: h, start: "top top", end: "bottom top", scrub: !0 },
            });
          }
        }
      }),
      r("nav-bold", function () {
        var e = o("[data-navbar] .navbar_menu .navbar_link");
        function t() {
          e.forEach(function (e) {
            ((e.style.minWidth = ""), (e.style.fontWeight = "700"));
            var t = e.getBoundingClientRect().width;
            ((e.style.fontWeight = ""), t && (e.style.minWidth = Math.ceil(t) + "px"));
          });
        }
        e.length &&
          (document.fonts && document.fonts.ready ? document.fonts.ready.then(t) : t(),
          window.addEventListener("resize", function () {
            (clearTimeout(t._t), (t._t = setTimeout(t, 200)));
          }));
      }),
      r("reveal", function () {
        var e = o("[data-reveal-group]");
        e.length && window.gsap && window.ScrollTrigger && !n
          ? (e.forEach(function (e) {
              var t = (parseFloat(e.getAttribute("data-stagger")) || 100) / 1e3,
                a = e.getAttribute("data-distance") || "2em",
                n = e.getAttribute("data-start") || "top 85%",
                r = [];
              (!(function e(t) {
                Array.prototype.forEach.call(t.children, function (t) {
                  if (!t.hasAttribute("data-ignore"))
                    return "contents" === getComputedStyle(t).display
                      ? e(t)
                      : void (t.hasAttribute("data-reveal-group-nested")
                          ? Array.prototype.forEach.call(t.children, function (e) {
                              r.push(e);
                            })
                          : r.push(t));
                });
              })(e),
                r.length &&
                  (gsap.set(r, { autoAlpha: 0, y: a }),
                  ScrollTrigger.create({
                    trigger: e,
                    start: n,
                    once: !0,
                    onEnter: function () {
                      gsap.to(r, {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.8,
                        ease: "expo.out",
                        stagger: t,
                        clearProps: "transform",
                      });
                    },
                  })));
            }),
            t.classList.remove("misset-reveal"))
          : t.classList.remove("misset-reveal");
      }),
      r("countup", function () {
        window.gsap &&
          window.ScrollTrigger &&
          o("[data-count]").forEach(function (e) {
            var t = e.textContent.trim(),
              a = t.match(/^(\D*)([\d.]+)(.*)$/);
            if (a && !n) {
              var r = parseInt(a[2].replace(/\./g, ""), 10),
                o = a[2].indexOf(".") > -1,
                i = { v: 0 };
              ((e.textContent = s(0)),
                ScrollTrigger.create({
                  trigger: e,
                  start: "top 90%",
                  once: !0,
                  onEnter: function () {
                    gsap.to(i, {
                      v: r,
                      duration: 1.6,
                      ease: "power2.out",
                      onUpdate: function () {
                        e.textContent = s(i.v);
                      },
                      onComplete: function () {
                        e.textContent = t;
                      },
                    });
                  },
                }));
            }
            function s(e) {
              return ((e = Math.round(e)), a[1] + (o ? e.toLocaleString("nl-NL") : e) + a[3]);
            }
          });
      }),
      r("nav", function () {
        var e = document.querySelector("[data-navbar]");
        if (e) {
          var t = o("[data-nav-dropdown]", e);
          (t.forEach(function (r) {
            var o,
              s = r.querySelector("[data-nav-trigger]"),
              l = "click" !== r.getAttribute("data-nav-dropdown");
            (l &&
              a("(hover: hover)").matches &&
              (r.addEventListener("mouseenter", function () {
                (clearTimeout(o),
                  (function (a) {
                    var r = t.filter(function (e) {
                        return e !== a && "open" === e.getAttribute("data-state");
                      })[0],
                      o = a.querySelector("[data-nav-panel]"),
                      s = r && r.querySelector("[data-nav-panel]"),
                      l = window.gsap && !n;
                    if (!(r && o && s && l)) return (i(a), void a.setAttribute("data-state", "open"));
                    var c = s.getBoundingClientRect(),
                      u = c.height,
                      d = t.indexOf(a) > t.indexOf(r) ? 1 : -1;
                    (e.classList.add("is-switching"), i(a), a.setAttribute("data-state", "open"));
                    var p = o.getBoundingClientRect();
                    if (Math.abs(c.left - p.left) > 2 || Math.abs(c.width - p.width) > 2)
                      e.classList.remove("is-switching");
                    else {
                      var f = Array.prototype.slice.call(o.children);
                      (gsap.killTweensOf([o].concat(f)),
                        gsap
                          .timeline({
                            onComplete: function () {
                              (gsap.set([o].concat(f), {
                                clearProps: "height,overflow,transform,opacity,visibility",
                              }),
                                e.classList.remove("is-switching"));
                            },
                          })
                          .fromTo(
                            o,
                            { height: u, overflow: "hidden" },
                            { height: p.height, duration: 0.5, ease: "expo.out" },
                            0,
                          )
                          .fromTo(
                            f,
                            { x: 32 * d, autoAlpha: 0 },
                            { x: 0, autoAlpha: 1, duration: 0.55, ease: "expo.out", stagger: 0.04 },
                            0.04,
                          ));
                    }
                  })(r));
              }),
              r.addEventListener("mouseleave", function () {
                o = setTimeout(function () {
                  r.setAttribute("data-state", "closed");
                }, 150);
              })),
              s &&
                s.addEventListener("click", function (e) {
                  if (!(l && a("(hover: hover)").matches && s.getAttribute("href"))) {
                    e.preventDefault();
                    var t = "open" === r.getAttribute("data-state");
                    (i(),
                      r.setAttribute("data-state", t ? "closed" : "open"),
                      s.setAttribute("aria-expanded", String(!t)));
                  }
                }));
          }),
            document.addEventListener("click", function (t) {
              e.contains(t.target) || i();
            }),
            document.addEventListener("keydown", function (e) {
              "Escape" === e.key && i();
            }));
          var r = document.querySelector("[data-hero]");
          r && "IntersectionObserver" in window
            ? new IntersectionObserver(
                function (t) {
                  e.setAttribute("data-theme", t[0].isIntersecting ? "dark" : "light");
                },
                { rootMargin: "-80px 0px 0px 0px" },
              ).observe(r)
            : e.setAttribute("data-theme", "light");
        }
        function i(e) {
          t.forEach(function (t) {
            t !== e && t.setAttribute("data-state", "closed");
          });
        }
      }),
      r("popups", function () {
        var a = window.gsap && !n;
        a && t.classList.add("misset-gsap");
        var r = null;
        function s(e) {
          var t = e.querySelector("[data-popup-panel]") || e.firstElementChild,
            a = t && t.querySelector(":scope > img, :scope > picture, [data-popup-image]"),
            n = o("[data-popup-item]", t);
          return (
            n.length ||
              o(":scope > *", t).forEach(function (e) {
                e !== a && (n = n.concat(o(":scope > *", e).length ? o(":scope > *", e) : [e]));
              }),
            { panel: t, img: a, items: n }
          );
        }
        function l(t, n) {
          var l = document.querySelector('[data-popup="' + t + '"]');
          if (!l) return console.warn(e, "popup niet gevonden:", t);
          ((r = n || document.activeElement),
            l._tl && l._tl.kill(),
            l.setAttribute("data-state", "open"),
            i && i.stop());
          var c = n && (n.getAttribute("data-popup-preset") || n._preset);
          if (
            ((function (e) {
              o("form", e).forEach(function (e) {
                var t = e.parentElement,
                  a = t && t.querySelector(".w-form-done"),
                  n = t && t.querySelector(".w-form-fail");
                a &&
                  "none" !== getComputedStyle(a).display &&
                  (e.reset(),
                  (e.style.display = ""),
                  (a.style.display = "none"),
                  n && (n.style.display = "none"));
                var r = o('input[type="radio"]', e);
                (r.length &&
                  !r.some(function (e) {
                    return e.checked;
                  }) &&
                  (r[0].checked = !0),
                  o("[data-multiselect]", e).forEach(function (e) {
                    e._sync && e._sync();
                  }));
              });
            })(l),
            c)
          ) {
            var u = l.querySelector('input[type="radio"][value="' + c + '"]');
            if (u) ((u.checked = !0), u.dispatchEvent(new Event("change", { bubbles: !0 })));
            else {
              var d = l.querySelector("[data-popup-subject]");
              d && (d.value = c);
            }
          }
          var p = l.querySelector("[data-popup-panel]") || l.firstElementChild;
          if ((p && (p.setAttribute("tabindex", "-1"), (p.style.outline = "none")), !a))
            return (
              requestAnimationFrame(function () {
                l.classList.add("is-visible");
              }),
              void (
                p &&
                setTimeout(function () {
                  p.focus({ preventScroll: !0 });
                }, 50)
              )
            );
          l.classList.add("is-visible");
          var f = s(l),
            g = (l._tl = gsap.timeline({
              onComplete: function () {
                p && p.focus({ preventScroll: !0 });
              },
            }));
          (g
            .fromTo(l, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: "power2.out" }, 0)
            .fromTo(
              f.panel,
              { autoAlpha: 0, y: 24, scale: 0.98 },
              { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: "expo.out" },
              0.03,
            ),
            f.img &&
              g.fromTo(
                f.img,
                { clipPath: "inset(5% 5% 5% 5% round 1.25em)", scale: 1.08 },
                { clipPath: "inset(0% 0% 0% 0% round 1.25em)", scale: 1, duration: 0.7, ease: "expo.out" },
                0.06,
              ),
            f.items.length &&
              g.fromTo(
                f.items,
                { autoAlpha: 0, y: 12 },
                { autoAlpha: 1, y: 0, duration: 0.5, ease: "expo.out", stagger: 0.03 },
                0.1,
              ));
        }
        function c(e) {
          function t() {
            (e.classList.remove("is-visible"),
              e.setAttribute("data-state", "closed"),
              i && i.start(),
              r && r.focus && r.focus({ preventScroll: !0 }));
          }
          if (!a) return (e.classList.remove("is-visible"), void setTimeout(t, 300));
          e._tl && e._tl.kill();
          var n = s(e);
          e._tl = gsap
            .timeline({
              onComplete: function () {
                (t(), gsap.set([e, n.panel, n.img, n.items].filter(Boolean), { clearProps: "all" }));
              },
            })
            .to(n.panel, { autoAlpha: 0, y: 12, scale: 0.985, duration: 0.25, ease: "power2.in" }, 0)
            .to(e, { autoAlpha: 0, duration: 0.25, ease: "power2.inOut" }, 0.08);
        }
        function u(e) {
          var t = e.indexOf("#");
          if (t < 0) return null;
          var a = e.slice(0, t);
          if (a && a.replace(location.origin, "").split("?")[0] !== location.pathname) return null;
          var n = decodeURIComponent(e.slice(t + 1)).split(":"),
            r = n[0];
          return r && document.querySelector('[data-popup="' + r + '"]')
            ? { name: r, preset: n.slice(1).join(":") }
            : null;
        }
        (document.addEventListener("click", function (e) {
          var t = e.target.closest("[data-popup-open]");
          if (t) return (e.preventDefault(), void l(t.getAttribute("data-popup-open"), t));
          var a = e.target.closest('a[href*="#"]'),
            n = a && u(a.getAttribute("href"));
          if (n) return (e.preventDefault(), e.stopPropagation(), (a._preset = n.preset), void l(n.name, a));
          var r = e.target.closest("[data-popup-close]"),
            o = e.target.closest("[data-popup]");
          if (r && o) return (e.preventDefault(), void c(o));
          o && e.target === o && c(o);
        }),
          document.addEventListener("keydown", function (e) {
            "Escape" === e.key && o('[data-popup][data-state="open"]').forEach(c);
          }));
        var d = location.hash && u(location.hash);
        d &&
          setTimeout(function () {
            l(d.name, {
              getAttribute: function () {
                return d.preset || null;
              },
            });
          }, 400);
      }),
      r("hero-focus", function () {
        var e = o("[data-focus-mobile]");
        if (e.length) {
          var t = window.matchMedia("(max-width: 991px)");
          (a(), t.addEventListener ? t.addEventListener("change", a) : t.addListener(a));
        }
        function a() {
          e.forEach(function (e) {
            var a = (e.getAttribute("data-focus-mobile") || "").trim();
            (a && !/%|px|left|right|center/.test(a) && (a += "%"),
              (e.style.objectPosition = t.matches && a ? (a.indexOf(" ") > -1 ? a : a + " 50%") : ""));
          });
        }
      }),
      r("multiselect", function () {
        (o('input[type="radio"][data-name]').forEach(function (e) {
          e.name = e.getAttribute("data-name");
        }),
          o("[data-multiselect]").forEach(function (e) {
            var t = e.querySelector("[data-multiselect-toggle]"),
              a = e.querySelector("[data-multiselect-text]"),
              n = a ? a.textContent : "";
            function r() {
              var t = o('input[type="checkbox"]:checked', e).map(function (e) {
                var t = e.parentElement.querySelector(".w-form-label");
                return t ? t.textContent.trim() : e.name;
              });
              (a && (a.textContent = t.length ? t.join(", ") : n),
                e.classList.toggle("has-value", !!t.length));
            }
            function i(a) {
              (e.classList.toggle("is-open", a), t && t.setAttribute("aria-expanded", a));
            }
            ((e._sync = r),
              t &&
                (t.addEventListener("click", function () {
                  i(!e.classList.contains("is-open"));
                }),
                t.addEventListener("keydown", function (t) {
                  (("Enter" !== t.key && " " !== t.key) ||
                    (t.preventDefault(), i(!e.classList.contains("is-open"))),
                    "Escape" === t.key && i(!1));
                })),
              e.addEventListener("change", r),
              document.addEventListener("click", function (t) {
                e.contains(t.target) || i(!1);
              }),
              r());
          }));
      }),
      r("page-transition", function () {
        if (!n && !("onpagereveal" in window) && window.gsap) {
          var e = document.querySelector(".page-wrapper") || document.body;
          (window.addEventListener("pageshow", function (t) {
            t.persisted && gsap.set(e, { clearProps: "opacity" });
          }),
            document.addEventListener("click", function (t) {
              if (!(
                t.defaultPrevented ||
                0 !== t.button ||
                t.metaKey ||
                t.ctrlKey ||
                t.shiftKey ||
                t.altKey
              )) {
                var a = t.target.closest("a[href]");
                if (a && "_blank" !== a.target && !a.hasAttribute("download")) {
                  var n = new URL(a.href, location.href);
                  n.origin !== location.origin ||
                    /^(mailto|tel):/.test(a.getAttribute("href")) ||
                    (n.pathname === location.pathname && n.search === location.search) ||
                    (t.preventDefault(),
                    gsap.to(e, {
                      opacity: 0,
                      duration: 0.35,
                      ease: "power1.in",
                      onComplete: function () {
                        location.href = n.href;
                      },
                    }));
                }
              }
            }));
        }
      }),
      r("placeholders", function () {
        o("[data-placeholder]").forEach(function (e) {
          "placeholder" in e && (e.placeholder = e.getAttribute("data-placeholder"));
        });
      }),
      r("brand-links", function () {
        // Merkkaarten op Abonneren (component-prop "Kaarten linken naar" = website): link naar de externe site
        // van het merk, in een nieuw tabblad. De URL komt uit het Abonneren-menu (externe links in de navbar), gekoppeld op merknaam.
        var secs = o('[data-brand-links="website"]');
        if (secs.length) {
          var key = function (s) {
              return (s || "").replace(/\u00ad/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
            },
            map = {};
          o('[data-navbar] a[target="_blank"]').forEach(function (a) {
            map[key(a.textContent)] = a.href;
          });
          secs.forEach(function (sec) {
            o("a.brand-card", sec).forEach(function (c) {
              var t = c.querySelector(".brand-card_title"),
                u = t && map[key(t.textContent)];
              u && ((c.href = u), (c.target = "_blank"), (c.rel = "noopener"), c.setAttribute("data-external", ""));
            });
          });
        }
      }),
      r("specs-cards", function () {
        // Aanleverspecificaties: rich text uit het CMS omzetten naar formaatkaarten.
        // Kaart = h3 + optioneel figure (voorbeeld) + p met <em>label</em>waarde-regels.
        // Opeenvolgende kaarten komen in .specs-cards, opeenvolgende blockquotes in .specs-infos.
        o(".specs_rich-text").forEach(function (rt) {
          var kids = Array.prototype.slice.call(rt.children),
            grid = null,
            infos = null,
            card = null;
          function isCardStart(el) {
            if (el.tagName !== "H3") return !1;
            var n = el.nextElementSibling;
            return !!n && (n.tagName === "FIGURE" || (n.tagName === "P" && n.firstElementChild && n.firstElementChild.tagName === "EM" && n.firstChild === n.firstElementChild));
          }
          kids.forEach(function (el) {
            var t = el.tagName;
            if (isCardStart(el)) {
              infos = null;
              grid || ((grid = document.createElement("div")), (grid.className = "specs-cards"), rt.insertBefore(grid, el));
              card = document.createElement("div");
              card.className = "specs-card";
              grid.appendChild(card);
              card.appendChild(el);
            } else if (card && (t === "FIGURE" || t === "P")) card.appendChild(el);
            else if (t === "BLOCKQUOTE") {
              grid = card = null;
              infos || ((infos = document.createElement("div")), (infos.className = "specs-infos"), rt.insertBefore(infos, el));
              infos.appendChild(el);
            } else grid = card = infos = null;
          });
          o(".specs-cards", rt).forEach(function (g) {
            g.setAttribute("data-count", g.children.length);
          });
          rt.classList.add("is-cards-ready");
        });
      }),
      r("accordion", function () {
        o("[data-accordion]").forEach(function (e) {
          var t = "true" === e.getAttribute("data-accordion-multiple"),
            a = o("[data-accordion-item]", e);
          a.forEach(function (e) {
            var n = e.querySelector("[data-accordion-toggle]");
            n &&
              (n.setAttribute("aria-expanded", "open" === e.getAttribute("data-state") ? "true" : "false"),
              n.addEventListener("keydown", function (e) {
                ("Enter" !== e.key && " " !== e.key) || (e.preventDefault(), n.click());
              }),
              n.addEventListener("click", function () {
                var r = "open" === e.getAttribute("data-state");
                (t ||
                  a.forEach(function (e) {
                    e.setAttribute("data-state", "closed");
                    var t = e.querySelector("[data-accordion-toggle]");
                    t && t.setAttribute("aria-expanded", "false");
                  }),
                  e.setAttribute("data-state", r ? "closed" : "open"),
                  n.setAttribute("aria-expanded", String(!r)),
                  setTimeout(function () {
                    window.ScrollTrigger && ScrollTrigger.refresh();
                  }, 500));
              }));
          });
        });
      }),
      r("usp", function () {
        o("[data-usp]").forEach(function (e) {
          function t() {
            e.setAttribute("data-state", "open" === e.getAttribute("data-state") ? "closed" : "open");
          }
          (e.setAttribute("role", "button"),
            e.setAttribute("tabindex", "0"),
            e.addEventListener("click", t),
            e.addEventListener("keydown", function (e) {
              ("Enter" !== e.key && " " !== e.key) || (e.preventDefault(), t());
            }));
        });
      }),
      r("filter", function () {
        var e = window.gsap && !n;
        o("[data-filter]").forEach(function (t) {
          var a = o("[data-filter-chip]", t),
            n = o("[data-filter-item]", t),
            r = null;
          function i(e) {
            (n.forEach(function (t) {
              t.setAttribute(
                "data-hidden",
                String(
                  !(function (e, t) {
                    var a = (
                      e.getAttribute("data-filter-tags") ||
                      (e.querySelector(".tag") || {}).textContent ||
                      ""
                    )
                      .split(",")
                      .map(s);
                    return "all" === t || a.indexOf(t) > -1 || a.indexOf("alle-sectoren") > -1;
                  })(t, e),
                ),
              );
            }),
              window.ScrollTrigger && ScrollTrigger.refresh());
          }
          function l(t) {
            if (t !== r) {
              var o = null === r;
              if (
                ((r = t),
                a.forEach(function (e) {
                  e.setAttribute("aria-pressed", String(e.getAttribute("data-filter-chip") === t));
                }),
                !e || o)
              )
                return i(t);
              var s = n.filter(function (e) {
                return "true" !== e.getAttribute("data-hidden");
              });
              (gsap.killTweensOf(n),
                gsap.to(s, {
                  autoAlpha: 0,
                  y: 12,
                  duration: 0.22,
                  ease: "power2.in",
                  stagger: 0.01,
                  onComplete: function () {
                    i(t);
                    var e = n.filter(function (e) {
                      return "true" !== e.getAttribute("data-hidden");
                    });
                    gsap.fromTo(
                      e,
                      { autoAlpha: 0, y: 28 },
                      {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.9,
                        ease: "expo.out",
                        stagger: 0.045,
                        clearProps: "transform,opacity,visibility",
                      },
                    );
                  },
                }));
            }
          }
          (a.forEach(function (e) {
            e.addEventListener("click", function (t) {
              (t.preventDefault(), l(e.getAttribute("data-filter-chip")));
            });
          }),
            l("all"));
          var c = t.querySelector("[data-filter-list]") || t.querySelector('[class*="_list"]');
          function u() {
            if (c && n.length) {
              var e = getComputedStyle(c),
                t = e.gridTemplateColumns.split(" ").filter(Boolean).length || 1,
                a = n.filter(function (e) {
                  return e.offsetHeight;
                })[0];
              if (a) {
                var r = Math.ceil(n.length / t),
                  o = parseFloat(e.rowGap) || 0;
                c.style.minHeight = "";
              }
            }
          }
          (u(),
            window.addEventListener("resize", function () {
              (clearTimeout(u._t), (u._t = setTimeout(u, 200)));
            }));
        });
      }),
      r("sales-tile", function () {
        var e = window.gsap && !n;
        o("[data-sales-carousel]").forEach(function (t) {
          var a = o("[data-sales-slide]", t),
            F = document.querySelector("[data-advisor-filter]"),
            N = F
              ? o("[data-advisor-name]", F).map(function (e) {
                  return e.textContent.trim().toLowerCase();
                })
              : [];
          if (N.length) {
            var K = a.filter(function (e) {
              var k = e.querySelector(".sales-tile_name");
              return k && N.indexOf(k.textContent.trim().toLowerCase()) > -1;
            });
            K.length &&
              (a.forEach(function (e) {
                K.indexOf(e) < 0 && (e.closest(".w-dyn-item") || e).remove();
              }),
              (a = K));
          }
          a.forEach(function (e) {
            var b = e.querySelector("a[data-mail]"),
              h = b && b.getAttribute("href"),
              m = b && b.getAttribute("data-mail");
            if (b && (!h || h === "#")) {
              var S = e.closest("section");
              m ? b.setAttribute("href", "mailto:" + m) : S && S.id && b.setAttribute("href", "#" + S.id);
            }
          });
          if (a.length) {
            var n = Math.floor(Math.random() * a.length);
            (l(n),
              t.setAttribute("data-ready", ""),
              a.forEach(function (e) {
                var t = e.querySelector("img");
                t && (t.loading = "eager");
              }));
            var r = t.querySelector("[data-sales-prev]"),
              i = t.querySelector("[data-sales-next]");
            if (a.length < 2)
              return (r && (r.style.display = "none"), void (i && (i.style.display = "none")));
            var s = null;
            (r &&
              r.addEventListener("click", function (e) {
                (e.preventDefault(), u(-1));
              }),
              i &&
                i.addEventListener("click", function (e) {
                  (e.preventDefault(), u(1));
                }));
          }
          function l(e) {
            a.forEach(function (t, a) {
              a === e ? t.setAttribute("data-active", "") : t.removeAttribute("data-active");
            });
          }
          function c(e) {
            var t = e.querySelector("img"),
              a = o(".sales-tile_name, .sales-tile_role, [data-sales-text]", e),
              n = e.querySelector("a, .button");
            return { photo: t, items: a.concat(n ? [n] : []) };
          }
          function u(t) {
            s && (s.progress(1), (s = null));
            var r = a[n];
            n = (n + t + a.length) % a.length;
            var o = a[n];
            if (e) {
              o.setAttribute("data-active", "");
              var i = c(r),
                u = c(o),
                d = [i.photo, u.photo].concat(i.items, u.items).filter(Boolean);
              (gsap.killTweensOf(d),
                (s = gsap
                  .timeline({
                    onComplete: function () {
                      (r.removeAttribute("data-active"), gsap.set(d, { clearProps: "all" }), (s = null));
                    },
                  })
                  .to(
                    i.items,
                    { yPercent: -50, autoAlpha: 0, duration: 0.22, ease: "power2.in", stagger: 0.02 },
                    0,
                  )
                  .to(
                    i.photo,
                    { yPercent: 3, autoAlpha: 0, filter: "blur(4px)", duration: 0.25, ease: "power2.in" },
                    0,
                  )
                  .fromTo(
                    u.photo,
                    { yPercent: 8, scale: 1.03, autoAlpha: 0, filter: "blur(8px)" },
                    { yPercent: 0, scale: 1, duration: 0.8, ease: "expo.out" },
                    0.18,
                  )
                  .to(
                    u.photo,
                    { autoAlpha: 1, filter: "blur(0px)", duration: 0.35, ease: "power2.out" },
                    0.18,
                  )
                  .fromTo(
                    u.items,
                    { yPercent: 60, autoAlpha: 0 },
                    { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: "expo.out", stagger: 0.05 },
                    0.22,
                  )));
            } else l(n);
          }
        });
      }),
      r("split-tags", function () {
        o("[data-split-tags]").forEach(function (e) {
          var t = (e.textContent || "")
            .split(",")
            .map(function (e) {
              return e.trim();
            })
            .filter(Boolean);
          if (t.length) {
            e.textContent = t[0];
            var a = e;
            t.slice(1).forEach(function (t) {
              var n = e.cloneNode(!1);
              (n.removeAttribute("data-split-tags"), (n.textContent = t), a.after(n), (a = n));
            });
          } else e.remove();
        });
      }),
      r("lenis-prevent", function () {
        o("[data-popup-panel], .navbar_mobile [data-nav-panel], [data-multiselect-list]").forEach(
          function (e) {
            e.setAttribute("data-lenis-prevent", "");
          },
        );
      }),
      r("slider-images", function () {
        var e = o("[data-slider], [data-marquee]");
        if (e.length)
          if ("IntersectionObserver" in window) {
            var t = new IntersectionObserver(
              function (e) {
                e.forEach(function (e) {
                  e.isIntersecting && (a(e.target), t.unobserve(e.target));
                });
              },
              { rootMargin: "800px 0px" },
            );
            e.forEach(function (e) {
              t.observe(e);
            });
          } else e.forEach(a);
        function a(e) {
          o("img", e).forEach(function (e) {
            ((e.loading = "eager"), (e.decoding = "async"));
          });
        }
      }),
      r("sliders", function () {
        o('[data-slider="marquee"], [data-marquee]').forEach(function (e) {
          var t = e.hasAttribute("data-marquee")
            ? e
            : e.querySelector(".swiper-wrapper") || e.firstElementChild;
          if (t && window.gsap) {
            var a = Array.prototype.slice.call(t.children);
            if (
              a.length &&
              "grid" !== getComputedStyle(t).display &&
              (e.classList.add("is-marquee"),
              a.forEach(function (e) {
                var a = e.cloneNode(!0);
                (a.setAttribute("aria-hidden", "true"),
                  o("a, button", a)
                    .concat(a.matches("a") ? [a] : [])
                    .forEach(function (e) {
                      e.setAttribute("tabindex", "-1");
                    }),
                  t.appendChild(a));
              }),
              !n)
            ) {
              ((t.style.willChange = "transform"), (t.style.backfaceVisibility = "hidden"));
              var r = null,
                i = window.innerWidth,
                s = 0,
                l = { v: 1 };
              if (
                (u(),
                window.addEventListener("resize", function () {
                  (clearTimeout(e._rt),
                    (e._rt = setTimeout(function () {
                      window.innerWidth !== i && ((i = window.innerWidth), u());
                    }, 200)));
                }),
                o("img", t).forEach(function (t) {
                  t.complete ||
                    t.addEventListener(
                      "load",
                      function () {
                        (clearTimeout(e._lt), (e._lt = setTimeout(u, 100)));
                      },
                      { once: !0 },
                    );
                }),
                matchMedia("(hover: hover) and (pointer: fine)").matches && window.gsap)
              ) {
                var c = function () {
                  r && r.updatePlaybackRate(Math.max(l.v, 1e-4));
                };
                (e.addEventListener("mouseenter", function () {
                  gsap.to(l, { v: 0, duration: 0.6, ease: "power2.out", overwrite: !0, onUpdate: c });
                }),
                  e.addEventListener("mouseleave", function () {
                    gsap.to(l, { v: 1, duration: 0.8, ease: "power2.in", overwrite: !0, onUpdate: c });
                  }));
              }
              "IntersectionObserver" in window &&
                new IntersectionObserver(
                  function (e) {
                    r && r[e[0].isIntersecting ? "play" : "pause"]();
                  },
                  { rootMargin: "200px 0px" },
                ).observe(e);
            }
          }
          function u() {
            var n = t.children[a.length].offsetLeft - a[0].offsetLeft;
            if (n && !(r && Math.abs(n - s) < 1)) {
              var o = parseFloat(e.getAttribute("data-marquee-speed")) || 40,
                i = (n / o) * 1e3,
                c = 0;
              (r && ((c = ((r.currentTime || 0) % ((s / o) * 1e3)) / ((s / o) * 1e3)), r.cancel()),
                (s = n),
                ((r = t.animate(
                  [{ transform: "translate3d(0,0,0)" }, { transform: "translate3d(" + -n + "px,0,0)" }],
                  { duration: i, iterations: 1 / 0, easing: "linear" },
                )).currentTime = c * i),
                r.updatePlaybackRate(l.v));
            }
          }
        });
        var t = o("[data-slider]").filter(function (e) {
          return "marquee" !== e.getAttribute("data-slider");
        });
        if (t.length) {
          var a = "11.2.6",
            r = null,
            i = new IntersectionObserver(
              function (t, a) {
                t.forEach(function (t) {
                  t.isIntersecting &&
                    (a.unobserve(t.target),
                    s()
                      .then(function () {
                        var e = t.target;
                        new Swiper(e.querySelector(".swiper"), {
                          slidesPerView: "auto",
                          speed: 900,
                          spaceBetween: 1.25 * parseFloat(getComputedStyle(e).fontSize),
                          breakpoints: {
                            0: { spaceBetween: 0.625 * parseFloat(getComputedStyle(e).fontSize) },
                            768: { spaceBetween: 1.25 * parseFloat(getComputedStyle(e).fontSize) },
                          },
                          grabCursor: !0,
                          watchOverflow: !0,
                          navigation: {
                            prevEl:
                              e.querySelector("[data-slider-prev]") ||
                              (e.closest("section") || e).querySelector("[data-slider-prev]"),
                            nextEl:
                              e.querySelector("[data-slider-next]") ||
                              (e.closest("section") || e).querySelector("[data-slider-next]"),
                            disabledClass: "is-disabled",
                          },
                        });
                      })
                      .catch(function (t) {
                        console.warn(e, "swiper", t);
                      }));
                });
              },
              { rootMargin: "800px 0px" },
            );
          t.forEach(function (e) {
            i.observe(e);
          });
        }
        function s() {
          return (
            r ||
            ((e = "https://cdn.jsdelivr.net/npm/swiper@" + a + "/swiper-bundle.min.css"),
            ((t = document.createElement("link")).rel = "stylesheet"),
            (t.href = e),
            document.head.appendChild(t),
            (n = "https://cdn.jsdelivr.net/npm/swiper@" + a + "/swiper-bundle.min.js"),
            (r = new Promise(function (e, t) {
              var a = document.createElement("script");
              ((a.src = n), (a.defer = !0), (a.onload = e), (a.onerror = t), document.head.appendChild(a));
            })))
          );
          var e, t, n;
        }
      }),
      r("refresh", function () {
        window.ScrollTrigger &&
          (document.fonts &&
            document.fonts.ready &&
            document.fonts.ready.then(function () {
              ScrollTrigger.refresh();
            }),
          window.addEventListener("load", function () {
            ScrollTrigger.refresh();
          }));
      }));
  }
  "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", i) : i();
})();
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest("a[data-lang]");
  if (!a) return;
  var l = a.getAttribute("data-lang"),
    L = window.Localize;
  if (L && L.setLanguage) {
    e.preventDefault();
    L.setLanguage(l);
    document.querySelectorAll("a[data-lang]").forEach(function (o) {
      o.classList.toggle("is-active", o.getAttribute("data-lang") === l);
    });
  } else if (a.getAttribute("href") === "#") e.preventDefault();
});

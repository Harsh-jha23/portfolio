/* ==========================================================================
   Harsh Kumar — Portfolio interactions
   Vanilla JavaScript, no dependencies. Everything here is progressive
   enhancement: the site stays readable and navigable if this file never loads.
   ========================================================================== */

(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------ *
   * Header state + reading progress
   * ------------------------------------------------------------------ */
  var header = doc.getElementById('site-header');
  var progress = doc.querySelector('.scroll-progress');
  var scrollQueued = false;

  function updateOnScroll() {
    var y = window.pageYOffset || root.scrollTop || 0;

    if (header) {
      header.classList.toggle('is-scrolled', y > 16);
    }

    if (progress) {
      var max = root.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      progress.style.opacity = ratio > 0.002 ? '1' : '0';
    }

    scrollQueued = false;
  }

  function queueScrollUpdate() {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener('scroll', queueScrollUpdate, { passive: true });
  window.addEventListener('resize', queueScrollUpdate);
  updateOnScroll();

  /* ------------------------------------------------------------------ *
   * Mobile navigation
   * ------------------------------------------------------------------ */
  var navToggle = doc.getElementById('nav-toggle');
  var mobileNav = doc.getElementById('mobile-nav');
  var mobileLinks = mobileNav ? Array.prototype.slice.call(mobileNav.querySelectorAll('a')) : [];
  var desktopQuery = window.matchMedia('(min-width: 961px)');

  function menuIsOpen() {
    return doc.body.classList.contains('menu-open');
  }

  function setMenu(open, returnFocus) {
    if (!navToggle || !mobileNav) return;

    doc.body.classList.toggle('menu-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.setAttribute('aria-hidden', String(!open));

    if ('inert' in mobileNav) {
      mobileNav.inert = !open;
    }

    if (open) {
      // Wait a beat so the overlay has flipped to visible (and focusable).
      window.setTimeout(function () {
        if (menuIsOpen() && mobileLinks[0]) mobileLinks[0].focus({ preventScroll: true });
      }, 70);
    } else if (returnFocus) {
      navToggle.focus({ preventScroll: true });
    }
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      setMenu(!menuIsOpen(), false);
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (menuIsOpen()) setMenu(false, false);
      });
    });

    // Close when the viewport grows into desktop layout.
    var onBreakpointChange = function (event) {
      if (event.matches && menuIsOpen()) setMenu(false, false);
    };
    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', onBreakpointChange);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(onBreakpointChange);
    }

    doc.addEventListener('keydown', function (event) {
      if (!menuIsOpen()) return;

      if (event.key === 'Escape') {
        setMenu(false, true);
        return;
      }

      // Keep keyboard focus inside the open menu and the header toggle.
      if (event.key === 'Tab') {
        var headerFocusables = header
          ? Array.prototype.slice.call(header.querySelectorAll('a, button')).filter(function (el) {
              return el.offsetWidth > 0 && el.offsetHeight > 0;
            })
          : [];
        var focusables = headerFocusables.concat(mobileLinks);
        if (!focusables.length) return;

        var first = focusables[0];
        var last = focusables[focusables.length - 1];

        if (event.shiftKey && doc.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && doc.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    // Start closed (also covers bfcache restores where body kept the class).
    setMenu(false, false);
  }

  /* ------------------------------------------------------------------ *
   * Selected work — accessible tabs
   * Desktop: sticky index + one visible panel.
   * Mobile: horizontally scrollable pills + one visible panel.
   * Without JS the .is-tabbed class is never added, so every panel shows.
   * ------------------------------------------------------------------ */
  var workLayout = doc.querySelector('.work__layout');
  var tabs = Array.prototype.slice.call(doc.querySelectorAll('.work-tab'));

  if (workLayout && tabs.length) {
    var panels = tabs.map(function (tab) {
      return doc.getElementById(tab.getAttribute('aria-controls'));
    });

    workLayout.classList.add('is-tabbed');

    var selectTab = function (index, moveFocus) {
      tabs.forEach(function (tab, i) {
        var active = i === index;
        var panel = panels[i];

        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;

        if (panel) {
          panel.classList.toggle('is-active', active);
          panel.hidden = !active;
        }
      });

      if (moveFocus) {
        tabs[index].focus();
        tabs[index].scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    };

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        if (tab.getAttribute('aria-selected') !== 'true') selectTab(i, false);
      });

      tab.addEventListener('keydown', function (event) {
        var next = null;

        switch (event.key) {
          case 'ArrowDown':
          case 'ArrowRight':
            next = (i + 1) % tabs.length;
            break;
          case 'ArrowUp':
          case 'ArrowLeft':
            next = (i - 1 + tabs.length) % tabs.length;
            break;
          case 'Home':
            next = 0;
            break;
          case 'End':
            next = tabs.length - 1;
            break;
          default:
            return;
        }

        event.preventDefault();
        selectTab(next, true);
      });
    });

    var initialIndex = tabs.findIndex(function (tab) {
      return tab.getAttribute('aria-selected') === 'true';
    });
    selectTab(initialIndex < 0 ? 0 : initialIndex, false);
  }

  /* ------------------------------------------------------------------ *
   * Scroll reveal
   * ------------------------------------------------------------------ */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));

  if (revealEls.length) {
    if ('IntersectionObserver' in window && !reduceMotion.matches) {
      var revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
      );

      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  }

  /* ------------------------------------------------------------------ *
   * Copy email button
   * ------------------------------------------------------------------ */
  var copyBtn = doc.getElementById('copy-email');

  if (copyBtn) {
    var copyLabel = copyBtn.querySelector('.copy-btn__text');
    var copyValue = copyBtn.getAttribute('data-copy') || 'kumarjhaharsh5@gmail.com';
    var copyTimer = null;

    var legacyCopy = function (text) {
      var area = doc.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      doc.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, text.length);

      var copied = false;
      try {
        copied = doc.execCommand('copy');
      } catch (err) {
        copied = false;
      }

      doc.body.removeChild(area);
      return copied;
    };

    copyBtn.addEventListener('click', function () {
      var finish = function (ok) {
        copyBtn.classList.toggle('is-copied', ok);
        if (copyLabel) copyLabel.textContent = ok ? 'Copied to clipboard' : 'Copy failed — select the address';

        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          if (copyLabel) copyLabel.textContent = 'Copy email';
        }, 2400);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(copyValue).then(
          function () {
            finish(true);
          },
          function () {
            finish(legacyCopy(copyValue));
          }
        );
      } else {
        finish(legacyCopy(copyValue));
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * Live India Standard Time clock
   * ------------------------------------------------------------------ */
  var clocks = Array.prototype.slice.call(doc.querySelectorAll('[data-ist]'));

  if (clocks.length && typeof Intl !== 'undefined') {
    var istFormatter = null;
    try {
      istFormatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (err) {
      istFormatter = null;
    }

    var tickClock = function () {
      if (!istFormatter) return;

      var parts = istFormatter.formatToParts(new Date());
      var hour = '';
      var minute = '';

      parts.forEach(function (part) {
        if (part.type === 'hour') hour = part.value;
        if (part.type === 'minute') minute = part.value;
      });

      if (hour === '24') hour = '00';

      clocks.forEach(function (el) {
        el.textContent = hour + ':' + minute;
      });
    };

    tickClock();
    window.setInterval(tickClock, 15000);
  }
})();

/* ==========================================================================
   SYM/BRK — Shared UI Utilities (Modern Web Guidance compliant)
   - Progressive-enhancement Safari fallback for <dialog closedby="any">
   - Clean returnValue reset on dialog close
   - Copy-to-clipboard buttons with live feedback
   ========================================================================== */

(function () {
  "use strict";

  function initDialogs() {
    const dialogs = document.querySelectorAll("dialog.sym-dialog");

    dialogs.forEach((dialog) => {
      dialog.addEventListener("close", () => {
        dialog.returnValue = "";
      });
    });

    // Mandatory Safari fallback for declarative <dialog closedby="any">
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };

      document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
        let pressedOutside = false;
        dialog.addEventListener("pointerdown", (e) => {
          pressedOutside = outside(e, dialog);
        });
        dialog.addEventListener("pointerup", (e) => {
          if (pressedOutside && outside(e, dialog)) {
            dialog.close();
          }
        });
      });
    }
  }

  function initCopyButtons() {
    document.addEventListener("click", async (event) => {
      const btn = event.target.closest("[data-copy]");
      if (!btn) return;
      const value = btn.getAttribute("data-copy");
      if (!value) return;

      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch {
        btn.textContent = "Copy manually";
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      }
    });
  }

  window.SYMBRK_UI = {
    getSelectedProduct() {
      const params = new URLSearchParams(window.location.search);
      const slug = (params.get("p") || "ermias").toLowerCase();
      return window.SYMBRK_PRODUCTS[slug] || window.SYMBRK_PRODUCTS.ermias;
    },
    escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    initDialogs();
    initCopyButtons();
  });
})();

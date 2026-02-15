/**
 * Myanmar Font Tools - Content Script
 *
 * Automatically detects and tags Myanmar text with appropriate font classes.
 * Supports both Myanmar Unicode and Zawgyi encodings.
 *
 * Original authors:
 * - Font Busters - Myanmar font detection
 * - MM Font Tagger - MutationObserver implementation for dynamic content
 *
 * @fileoverview Font detection and tagging for Myanmar text
 */

/**
 * Loads jQuery library if not already present.
 * @deprecated jQuery is bundled with the extension
 */
function loadJquery() {
    if (typeof jQuery === 'undefined') {
        chrome.tabs.executeScript(null, {
            file: 'jquery.min.js'
        });
    }
}

/**
 * Sets up message listener for communication with background script.
 * Handles element click events from context menu.
 */
function addHandles() {
    chrome.runtime.onMessage.addListener(function(request, sender, callBack) {
        if (request.what === 'getClickedElement') {
            callBack({
                value: 'hi'
            });
        }
    });
}

/**
 * Injects the Myanmar font CSS stylesheet into the current page.
 * Uses chrome.extension.getURL to access extension resources.
 */
function injectCss() {
    var path = chrome.extension.getURL('mm.css');
    var link = document.createElement('link');
    link.type = 'text/css';
    link.rel = 'stylesheet';
    link.href = path;
    document.head.appendChild(link);
}

/**
 * Main initialization function.
 * Sets up font detection, CSS injection, and MutationObserver for dynamic content.
 */
(function initFontTools() {
    'use strict';

    addHandles();
    injectCss();

    var list = document.querySelector('body');

    if (!list) {
        console.warn('Myanmar Font Tools: Document body not found');
        return;
    }

    /**
     * MutationObserver callback to handle DOM changes.
     * @param {MutationRecord[]} mutations - Array of mutation records
     */
    var observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList') {
                for (var i = 0; i < mutation.addedNodes.length; i++) {
                    var node = mutation.addedNodes[i];
                    if (node.nodeType !== Node.TEXT_NODE) {
                        tagNode(node);
                    }
                }
            } else if (mutation.type === 'characterData') {
                tagNode(mutation.target);
            }
        });
    });

    observer.observe(list, {
        childList: true,
        attributes: false,
        characterData: true,
        subtree: true
    });

    /** @type {RegExp} Matches any Myanmar Unicode characters */
    var regexMM = new RegExp('[\u1000-\u109f\uaa60-\uaa7f]+');

    /** @type {RegExp} Matches Unicode-specific patterns */
    var regexUni = new RegExp('[ဃငဆဇဈဉညဋဌဍဎဏဒဓနဘရဝဟဠအ]်|ျ[က-အ]ါ|ျ[ါ-း]|[^\1031]စ်|\u103e|\u103f|\u1031[^\u1000-\u1021\u103b\u1040\u106a\u106b\u107e-\u1084\u108f\u1090]|\u1031$|\u1031[က-အ]\u1032|\u1025\u102f|\u103c\u103d[\u1000-\u1001]|ည်း|ျင်း|င်|န်း|ျာ|[ာ်ါ]တ်|ြို');

    /** @type {RegExp} Matches Zawgyi-specific patterns */
    var regexZG = new RegExp('\s\u1031| ေ[က-အ]်|[က-အ]း');

    /** @type {string} CSS class for Unicode text */
    var cUnicode = '__mm';

    /** @type {string} CSS class for Zawgyi text */
    var cZawgyi = '__zg';

    /**
     * Recursively tags nodes with appropriate font class based on detected encoding.
     * @param {Node} node - DOM node to process
     */
    function tagNode(node) {
        // Skip already tagged nodes
        if (node.className && node.className.indexOf &&
            (node.className.indexOf(cUnicode) !== -1 || node.className.indexOf(cZawgyi) !== -1)) {
            return;
        }

        if (node.nodeType === Node.TEXT_NODE) {
            var text = node.textContent;

            // Skip non-Myanmar text
            if (!regexMM.test(text)) {
                return;
            }

            if (text) {
                var prNode = node.parentNode;
                text = prNode.textContent;

                // Determine encoding and apply appropriate class
                if (regexUni.test(text) && !regexZG.test(text)) {
                    prNode.className += ' ' + cUnicode;
                } else {
                    prNode.className += ' ' + cZawgyi;
                }
            }
        } else {
            // Recursively process child nodes
            for (var i = 0; i < node.childNodes.length; i++) {
                var child = node.childNodes[i];
                tagNode(child);
            }
        }
    }

    // Initial tagging of document body
    if (document && document.body) {
        tagNode(document.body);
    }
})();

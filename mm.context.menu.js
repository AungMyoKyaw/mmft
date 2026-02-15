/**
 * Myanmar Font Tools - Background Script
 *
 * Handles context menu creation and Myanmar keyboard toggle functionality.
 * This script runs as a background script in the Chrome extension.
 *
 * @fileoverview Context menu management for Myanmar keyboard input
 */

/**
 * Toggles Myanmar keyboard on/off for text input fields.
 * @param {Object} info - Context menu item info
 * @param {Object} tab - Current tab information
 */
function useMM(info, tab) {
    if (info.checked) {
        chrome.tabs.executeScript(tab.id, {
            code: '$("textarea, input:text, search").mmkb().addClass("__mm");'
        });
    } else {
        chrome.tabs.executeScript(tab.id, {
            code: '$("textarea, input:text, search").unbindMmkb().removeClass("__mm");'
        });
    }
}

/**
 * Creates the context menu item for Myanmar keyboard toggle.
 * Uses chrome.contextMenus API to add a checkbox item to the context menu.
 */
function createContextMenu() {
    try {
        chrome.contextMenus.create({
            id: 'rmm',
            title: 'Use Myanmar keyboard',
            type: 'checkbox',
            contexts: ['editable'],
            checked: false,
            onclick: useMM
        });
    } catch (ex) {
        console.error('Myanmar Font Tools: Failed to create context menu', ex);
    }
}

/**
 * Gets the clicked element from the active tab.
 * Used for communication between background and content scripts.
 * @deprecated Currently unused but kept for future extensibility
 */
function getElement() {
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
        if (tabs && tabs[0]) {
            chrome.tabs.sendMessage(tabs[0].id, { what: 'getClickedElement' }, function(response) {
                // Response callback - currently unused
            });
        }
    });
}

/**
 * Initialize the extension on load.
 */
(function init() {
    'use strict';
    createContextMenu();
})();


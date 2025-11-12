/**
 * Initializes the design settings by retrieving saved values from localStorage or
 * applying default values if none are found. Updates the design settings in the application
 * with the retrieved or default values.
 *
 * @returns {Object} An object containing design configuration values.
 * @property {string} mainColor - The primary color used in the design.
 * @property {number} baseFontSize - The base font size for the application.
 * @property {number} logoBorderRadius - The border radius of the logo element.
 * @property {number} logoOpacity - The opacity level of the logo.
 * @property {number} logoPositionTop - The top position offset for the logo.
 * @property {number} sidebarWidth - The width of the sidebar in the design.
 */
export const initializeDesign = (): {
    mainColor: string;
    baseFontSize: number;
    logoBorderRadius: number;
    logoOpacity: number;
    logoPositionTop: number;
    sidebarWidth: number;
} => {
    const savedMainColor = localStorage.getItem("design-main-color") || "#ffaf00";
    const savedBaseFontSize = localStorage.getItem("design-base-font-size") || "18";
    const savedLogoBorderRadius = localStorage.getItem("design-logo-border-radius") || "100";
    const savedLogoOpacity = localStorage.getItem("design-logo-opacity") || "1";
    const savedLogoPositionTop = localStorage.getItem("design-logo-position-top") || "10";
    const savedSidebarWidth = localStorage.getItem("design-sidebar-width") || "20";

    updateColors(savedMainColor, false);
    updateBaseFontSize(savedBaseFontSize, false);
    updateLogoBorderRadius(savedLogoBorderRadius, false);
    updateLogoOpacity(savedLogoOpacity, false);
    updateLogoPositionTop(savedLogoPositionTop, false);
    updateSidebarWidth(savedSidebarWidth, false);

    return {
        mainColor: savedMainColor,
        baseFontSize: Number(savedBaseFontSize),
        logoBorderRadius: Number(savedLogoBorderRadius),
        logoOpacity: Number(savedLogoOpacity),
        logoPositionTop: Number(savedLogoPositionTop),
        sidebarWidth: Number(savedSidebarWidth),
    };
};

/**
 * Updates the application's main color and complementary text color with the provided value.
 *
 * @param {string} newMainColor - The new main color to set, provided as a valid CSS color string.
 * @param {boolean} [store=false] - Optional parameter to determine if the new color should be stored
 *                                  in the localStorage for persistence.
 * @returns {void}
 */
export const updateColors = (newMainColor: string, store: boolean = false): void => {
    const textColor = getContrastColor(newMainColor);

    document.documentElement.style.setProperty("--main-color", newMainColor);
    document.documentElement.style.setProperty("--complementary-text-color", textColor);

    if (store) {
        localStorage.setItem("design-main-color", newMainColor);
    }
};

/**
 * Updates the base font size for the application and optionally stores the new value in localStorage.
 *
 * Adjusts the base font size by setting a CSS custom property ("--base-font-size")
 * on the root document element. If the `store` parameter is true, the new font size
 * is also saved to localStorage under the key "design-base-font-size".
 *
 * @param {string} newFontSize - The new font size value to be set. It should be provided as a string representing a numeric value.
 * @param {boolean} [store=false] - Determines whether the new font size should be stored in localStorage.
 * @returns {void}
 */
export const updateBaseFontSize = (newFontSize: string, store: boolean = false): void => {
    const newFontSizeString = Number(newFontSize) + 'px';
    document.documentElement.style.setProperty("--base-font-size", newFontSizeString);

    if (store) {
        localStorage.setItem("design-base-font-size", newFontSize);
    }
}

/**
 * Updates the border radius of the logo and optionally stores the value in local storage.
 *
 * @param {string} newRadius - The new border radius value to set for the logo.
 * @param {boolean} [store=false] - Indicates whether the new radius value should be stored in local storage.
 * @returns {void}
 */
export const updateLogoBorderRadius = (newRadius: string, store: boolean = false): void => {
    const newRadiusString = Number(newRadius) / 2 + '%';
    document.documentElement.style.setProperty("--logo-border-radius", newRadiusString);

    if (store) {
        localStorage.setItem("design-logo-border-radius", newRadius);
    }
};

/**
 * Updates the CSS custom property for the logo's opacity and optionally persists the value in local storage.
 *
 * @param {string} newOpacity - The new opacity value to apply to the logo. This should be a valid CSS opacity value.
 * @param {boolean} [store=false] - Optional boolean indicating whether to save the opacity value in local storage. Defaults to false.
 */
export const updateLogoOpacity = (newOpacity: string, store: boolean = false): void => {
    document.documentElement.style.setProperty("--logo-opacity", newOpacity);

    if (store) {
        localStorage.setItem("design-logo-opacity", newOpacity);
    }
};

/**
 * Updates the CSS variable "--logo-position-top" to reflect a new position for the logo.
 *
 * @param {string} newPosition The new top position for the logo in pixels. Should be a valid numeric string.
 * @param {boolean} [store=false] Optional parameter. If true, the new position is also stored in localStorage.
 *
 * This function modifies the root-level CSS property "--logo-position-top" to update the logo's position dynamically.
 * If the `store` parameter is set to true, the new position is saved in localStorage under the key "design-logo-position-top".
 *
 * Note: The `newPosition` parameter is expected to be a numeric string. The function appends "px" to convert it into valid CSS syntax.
 */
export const updateLogoPositionTop = (newPosition: string, store: boolean = false): void => {
    const newPositionString = Number(newPosition) + 'px';
    document.documentElement.style.setProperty("--logo-position-top", newPositionString);

    if (store) {
        localStorage.setItem("design-logo-position-top", newPosition);
    }
}

/**
 * Updates the width of the sidebar and optionally stores the new width in local storage.
 *
 * @param {string} newWidth - The new width for the sidebar, represented as a percentage string without the % sign.
 * @param {boolean} [store=false] - A flag indicating whether to persist the new width in local storage.
 * @returns {void} This function does not return a value.
 */
export const updateSidebarWidth = (newWidth: string, store: boolean = false): void => {
    const newWidthString = Number(newWidth) + '%';
    document.documentElement.style.setProperty("--col1-width", newWidthString);

    if (store) {
        localStorage.setItem("design-sidebar-width", newWidth);
    }
}

/**
 * Resets the user's design settings by removing specific design-related properties
 * stored in the browser's local storage. Once the properties are cleared, the page
 * is reloaded to apply the changes.
 *
 * Design-related properties removed include:
 * - Main color
 * - Base font size
 * - Logo border radius
 * - Logo opacity
 * - Logo position (top)
 * - Sidebar width
 *
 * This function ensures that the design is reset to its default state.
 *
 * @returns {void} Does not return a value.
 */
export const resetDesign = (): void => {
    localStorage.removeItem("design-main-color");
    localStorage.removeItem("design-base-font-size");
    localStorage.removeItem("design-logo-border-radius");
    localStorage.removeItem("design-logo-opacity");
    localStorage.removeItem("design-logo-position-top");
    localStorage.removeItem("design-sidebar-width");

    window.location.reload();
}

/**
 * Determines a high contrast color (black or white) for a given hexadecimal color input.
 *
 * This function calculates the luminance of the provided hexadecimal color
 * using the YIQ color model formula. Based on the luminance value, it returns
 * either black ("#000000") if the input color is considered light, or white
 * ("#ffffff") if the input color is considered dark.
 *
 * @param {string} hexColor - The hexadecimal representation of the color input (e.g., "#RRGGBB").
 *                            The input should start with a "#" and be followed by six hexadecimal digits.
 * @returns {string} Returns the hexadecimal color code for either black ("#000000") or white ("#ffffff"),
 *                   depending on the brightness of the input color.
 */
export const getContrastColor = (hexColor: string): string => {
    const r = parseInt(hexColor.substring(1, 3), 16);
    const g = parseInt(hexColor.substring(3, 5), 16);
    const b = parseInt(hexColor.substring(5, 7), 16);

    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 128 ? "#000000" : "#ffffff";
};

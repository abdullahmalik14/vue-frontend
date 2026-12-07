/**
 * Tailwind CSS Configuration
 *
 * Dynamically scans routeConfig to generate content paths per section.
 * Preserves theme configuration from original setup.
 * Compiles automatically with Vite via @tailwindcss/vite plugin.
 * Uses global JSON config loader for configuration loading.
 */

import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { loadJsonConfigSync } from "./src/utils/common/jsonConfigLoaderNode.js";

// Get __dirname equivalent in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Generate content paths from route configuration
 * Scans all component paths referenced in routeConfig
 * Uses global JSON config loader utility
 */
function generateContentPathsFromRouteConfig() {
  try {
    // Load route configuration using global JSON config loader
    const routeConfigPath = join(__dirname, "src/router/routeConfig.json");
    const routeConfigData = loadJsonConfigSync(routeConfigPath, {
      configName: "route_config_tailwind",
      basePath: __dirname,
      skipValidation: false,
    });

    const contentPaths = new Set([
      // Always include base paths
      "./index.html",
      "./src/**/*.{vue,js,ts,jsx,tsx}",
    ]);

    // Extract component paths from routes
    for (const route of routeConfigData) {
      // Add main component path
      if (route.componentPath) {
        const componentDir = route.componentPath
          .replace("@/", "./src/")
          .split("/")
          .slice(0, -1)
          .join("/");
        contentPaths.add(`${componentDir}/**/*.{vue,js}`);
      }

      // Add custom component paths for different roles
      if (route.customComponentPath) {
        for (const roleConfig of Object.values(route.customComponentPath)) {
          if (roleConfig.componentPath) {
            const componentDir = roleConfig.componentPath
              .replace("@/", "./src/")
              .split("/")
              .slice(0, -1)
              .join("/");
            contentPaths.add(`${componentDir}/**/*.{vue,js}`);
          }
        }
      }
    }

    console.log("[Tailwind] Generated content paths:", {
      pathCount: contentPaths.size,
    });

    return Array.from(contentPaths);
  } catch (error) {
    console.error(
      "[Tailwind] Failed to generate content paths:",
      error.message,
    );
    // Fallback to basic paths
    return ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"];
  }
}

/** @type {import('tailwindcss').Config} */
export default {
  // Dynamic content paths based on routeConfig
  content: generateContentPathsFromRouteConfig(),

  // Dark mode via class strategy
  darkMode: "class",

  // Theme configuration (preserved from original)
  theme: {
    extend: {
      // Responsive breakpoints
      screens: {
        "xs-small": "375px",
        sm: "480px",
        "md-small": "678px",
        md: "768px",
        lg: "1010px",
        xl: "1365px",
      },

      // Font families
      fontFamily: {
        sans: [
          "Poppins",
          "Inter",
          "Montserrat",
          "Open Sans",
          "arial",
          "sans-serif",
        ],
      },

      // Extended color palette
      colors: {
        // Background colors
        primary: {
          DEFAULT: "#939393",
          dark: "#181a1b",
          pink: "#FF0066",
          "pink-dark": "#b30047",
          "pink-light": "#FF1A76",
          gradient: {
            start: "#37FFD7",
            end: "#07F468",
            "start-dark": "#00ab91",
            "end-dark": "#06c454",
          },
        },
        accent: {
          pink: {
            light: "#fb5ba2",
            dark: "#940444",
          },
          green: {
            light: "#07f468",
            dark: "#06c353",
          },
        },
        disabled: {
          light: {
            bg: "#9f9f9f",
            shadow: "#636363",
            text: "#000000",
          },
          dark: {
            bg: "#4e5558",
            shadow: "#4b5154",
            text: "#e8e6e3",
          },
        },
        input: {
          DEFAULT: "rgba(255, 255, 255, 0.2)",
          dark: "rgba(24, 26, 27, 0.2)",
        },
        error: {
          DEFAULT: "#ff4848",
          dark: "#a10000",
        },
        status: {
          DEFAULT: "#FDB022",
          dark: "#B77702",
          new: "#ffe500",
          dot: {
            light: "#fdb022",
            dark: "#b77702",
          },
          trigger: {
            light: "#fac515",
            dark: "#8f6e03",
          },
        },
        avatar: {
          DEFAULT: "#4CC9F0",
          dark: "#4CC9F0",
        },
        avatar: {
          bg: {
            light: "#4cc9f0",
            dark: "#0d799a",
          },
        },
        cover: {
          overlay: "rgba(0, 0, 0, 0.5)",
        },
        // Domain-scoped profile popup tokens (same values as the generic
        // cover/status/handle tokens, but namespaced to the profile domain).
        profile: {
          cover: {
            overlay: "rgba(0, 0, 0, 0.5)",
          },
          status: {
            dot: "#FDB022",
          },
        },
        "user-handle": "#d0d5dd",
        panel: {
          light: {
            DEFAULT: "rgba(234, 236, 240, 0.7)",
            border: "#d0d5dd",
            buttonHover: "rgba(255, 255, 255, 0.1)",
          },
          dark: {
            DEFAULT: "rgba(34, 37, 38, 0.7)",
            border: "#3b4043",
            buttonHover: "rgba(24, 26, 27, 0.1)",
          },
        },
        notification: {
          hover: {
            DEFAULT: "rgba(251, 91, 162, 0.1)",
            dark: "rgba(251, 91, 162, 0.1)",
          },
        },
        sidebar: {
          bg: {
            DEFAULT: "rgba(255, 255, 255, 0.7)",
            dark: "rgba(24, 26, 27, 0.7)",
          },
          active: {
            DEFAULT: "rgba(251, 91, 162, 0.2)",
            dark: "rgba(148, 4, 68, 0.2)",
          },
          text: {
            DEFAULT: "#475467",
            dark: "#B1B1AA",
          },
          "active-text": {
            DEFAULT: "#ff0066",
            dark: "#ff1a75",
          },
          logout: {
            bg: {
              DEFAULT: "rgba(41, 112, 255, 0.1)",
              dark: "rgba(0, 60, 179, 0.1)",
            },
            hover: {
              DEFAULT: "rgba(12, 17, 29, 0.1)",
              dark: "rgba(10, 14, 23, 0.1)",
            },
            text: {
              DEFAULT: "#2970ff",
              dark: "#3698ff",
            },
          },
          help: {
            text: {
              DEFAULT: "#667085",
              dark: "#9e9589",
            },
          },
        },
        submenu: {
          bg: {
            DEFAULT: "rgba(249,250,251,0.7)",
            dark: "rgba(27,29,30,0.7)",
          },
          title: {
            text: {
              DEFAULT: "#344054",
              dark: "#bdb7af",
            },
          },
          item: {
            text: {
              DEFAULT: "#667085",
              dark: "#9e9589",
            },
            hoverText: {
              DEFAULT: "#07f468",
              dark: "#23f97a",
            },
            "hover-shadow": {
              DEFAULT: "#07f468",
              dark: "#06c353",
            },
            "hover-bg": {
              DEFAULT: "rgba(12,17,29,0.1)",
              dark: "rgba(10,14,23,0.1)",
            },
          },
        },
        text: {
          DEFAULT: "#ffffff",
          dark: "#e8e6e3",
          primary: "#0C111D",
          secondary: "#FCFAFF",
          tertiary: "#FCFCFD",

          secondary: {
            light: "#667085",
            dark: "#ffffff85",
          },
          tab: {
            light: "#344054",
            dark: "#bdb7af",
            active: {
              light: "#0c111d",
              dark: "#dbd8d3",
            },
          },
          badge: {
            light: "#667085",
            dark: "#9e9589",
          },
          notification: {
            light: "#000000",
            dark: "#e8e6e3",
          },
          time: {
            light: "#667085",
            dark: "#9e9589",
          },
          link: {
            light: "#1c39ff",
            dark: "#1c39ff",
            hover: {
              light: "#0720c1",
              dark: "#0720c1",
            },
          },
          muted: {
            light: "#344054",
            dark: "#bdb7af",
          },
          secondary: {
            light: "#667085",
            dark: "#9e9589",
          },
          darker: {
            light: "#0c111d",
            dark: "#e8e6e3",
          },
          dark: {
            mutedBluish: "#ACBACF",
            primary: "#e8e6e3",
            secondary: "#dec8ff",
            tertiary: "#e6e4e1",
            muted: "#dbd8d3",
          },
          quaternary: "#667085",
        },
        placeholder: {
          DEFAULT: "#ffffff",
          dark: "#e8e6e3",
        },
        handle: {
          light: "#d0d5dd",
          dark: "#cecac4",
        },
        border: {
          DEFAULT: "#DEE5EC",
          tab: {
            light: "#d0d5dd",
            dark: "#2f3335",
            hover: {
              light: "#667085",
              dark: "#525a6a",
            },
            active: {
              light: "#0c111d",
              dark: "#0a0e17",
            },
          },
          notification: {
            light: "#eaecf0",
            dark: "#353a3c",
            default: {
              light: "#98a2b3",
              dark: "#494f52",
            },
            warning: {
              light: "#fdb022",
              dark: "#a76d02",
            },
            success: {
              light: "#2ed3b7",
              dark: "#1f937f",
            },
            info: {
              light: "#2ce",
              dark: "#0c88a1",
            },
            destructive: {
              light: "#ff4405",
              dark: "#b12d00",
            },
          },
          icon: "#98A2B3",
          tab: "#F2F4F7",
          input: "#0C111D",
          "tab-dark": "#333739",
          "input-dark": "#857c6d",
        },
        errorBorder: {
          DEFAULT: "#ff4405",
          dark: "#b12d00",
        },
        background: {
          light: {
            DEFAULT: "rgba(255, 255, 255, 0.2)",
            input: "rgba(255, 255, 255, 0.3)",
            inputHover: "rgba(255, 255, 255, 0.5)",
          },
          dark: {
            DEFAULT: "rgba(24, 26, 27, 0.2)",
            input: "rgba(0, 0, 0, 0.3)",
            inputHover: "rgba(0, 0, 0, 0.5)",
            app: "#1A1B1B",
            cardBackground: "#333333",
            popupBg: "#424242",
          },
          header: {
            light: "#eaecf0",
            dark: "#222526",
          },
          notification: {
            light: "rgba(255, 255, 255, 0.5)",
            dark: "rgba(24, 26, 27, 0.5)",
            panel: {
              light: "rgba(255, 255, 255, 0.9)",
              dark: "rgba(24, 26, 27, 0.9)",
            },
            icon: {
              green: "#07f468",
              default: {
                light: "rgba(152, 162, 179, 0.1)",
                dark: "rgba(67, 76, 91, 0.1)",
              },
              warning: {
                light: "rgba(253, 176, 34, 0.1)",
                dark: "rgba(183, 119, 2, 0.1)",
              },
              success: {
                light: "rgba(46, 211, 183, 0.1)",
                dark: "rgba(35, 168, 151, 0.1)",
              },
              info: {
                light: "rgba(34, 204, 238, 0.1)",
                dark: "rgba(14, 152, 180, 0.1)",
              },
              destructive: {
                light: "rgba(255, 68, 5, 0.1)",
                dark: "rgba(201, 51, 0, 0.1)",
              },
            },
            smallIcon: {
              default: {
                light: "#98a2b3",
                dark: "#434c5b",
              },
              warning: {
                light: "#fdb022",
                dark: "#b77702",
              },
              success: {
                light: "#2ed3b7",
                dark: "#23a897",
              },
              info: {
                light: "#2ce",
                dark: "#0e98b4",
              },
              destructive: {
                light: "#ff4405",
                dark: "#c93300",
              },
            },
          },
        },
        bg: {
          overlay: "rgba(0, 0, 0, 0.3)",
          card: "rgba(255, 255, 255, 0.25)",
          form: "hsla(0, 0%, 100%, 0.5)",
          status: {
            light: "#ffe500",
            dark: "#a99700",
          },
          row: {
            odd: "rgba(242, 244, 247, 0.5)",
            dark: {
              odd: "rgba(30, 32, 34, 0.5)",
            },
          },
          statusTag: "#000",
          dark: {
            statusTag: "#181a1b",
            switch: "#181a1b",
            overlay: "rgba(24,26,27,0.3)",
            form: "rgba(24,26,27,0.5)",
          },
          gradient: {
            overlay: "rgba(0,0,0,0.45)",
            "overlay-dark": "rgba(24,26,27,0.45)",
            overlayLg: "rgba(0,0,0,0.9)",
            "overlayLg-dark": "rgba(24,26,27,0.9)",
          },
        },
        cta: {
          dismiss: {
            light: "#344054",
            dark: "#bdb7af",
            hover: "#1c39ff",
          },
          warning: {
            light: "#b54708",
            dark: "#f78d4f",
          },
          success: {
            light: "#107569",
            dark: "#80eee1",
          },
          info: {
            light: "#088ab2",
            dark: "#52d0f7",
          },
          destructive: {
            light: "#97180c",
            dark: "#f37266",
          },
        },
        buttonPrimary: {
          DEFAULT: "#ff0066",
          dark: "#cc0052",
        },
        buttonPrimaryBorder: {
          DEFAULT: "#ff0066",
          dark: "#b30047",
        },
        buttonSecondary: {
          DEFAULT: "rgba(255, 255, 255, 0.15)",
          dark: "rgba(24, 26, 27, 0.15)",
        },
        buttonSecondaryBorder: {
          DEFAULT: "#ffffff",
          dark: "#303436",
        },
        // Checkbox colors
        checkbox: {
          DEFAULT: "deeppink",
          dark: "#c00068",
        },
        checkboxBorder: {
          DEFAULT: "#D0D5DD",
          dark: "#3b4043",
        },
        // Dropdown colors
        dropdown: {
          DEFAULT: "#ffffff",
          dark: "#181a1b",
        },
        dropdownText: {
          DEFAULT: "#111827",
          dark: "#d6d3cd",
        },
        dropdownBorder: {
          DEFAULT: "#e5e7eb",
          dark: "#363b3d",
        },
        content: {
          primary: "#0c111d",
          secondary: "#344054",
          tertiary: "#667085",
          dark: {
            primary: "#e8e6e3",
            secondary: "#bdb7af",
            tertiary: "#b1aaa0",
          },
        },
        dash: {
          text: "#667085",
          border: "#D0D5DD",
          warning: "#ff4405",
          warningLight: "#FF7C1E",
          success: "#07f468",
          successLight: "#39FF14",
          published: "#D1E0FF",
          draft: "#FFFFFF",
          tab: {
            active: "#000",
            inactive: "#F06",
            bg: "rgba(251,91,162,0.15)",
          },
          bg: {
            light: "rgba(255,255,255,0.5)",
            lighter: "rgba(255,255,255,0.3)",
            warning: "rgba(255,68,5,0.1)",
          },
        },
        light: {
           primary: '#004eeb',
          primaryHover: '#003ebc',
          text: {
             primary: '#101828',
            secondary: '#344054',
            tertiary: '#475467',
            quaternary: '#667085',
            trendGreen: '#107569',
            trendRed: '#bc1b06',
            quaternary: "#667085",
          },
          bg: {
            container: 'hsla(0, 0%, 200%, 0.7)',
            section: 'hsla(0, 0%, 100%, 0.4)',
            button: '#fff',
          },
            border: {
            primary: '#d0d5dd',
          },
        },
         // Dark mode colors
        dark: {
          primary: '#3f9dff',
          primaryHover: '#003ebc',
          text: {
            primary: '#d6d3cd',
            secondary: '#bdb7af',
            tertiary: '#b1aaa0',
            quaternary: '#9e9589',
          },
          bg: {
            container: 'rgba(24, 26, 27, 0.7)',
            section: 'rgba(24, 26, 27, 0.4)',
            button: '#181a1b',
          },
          border: {
            primary: '#3b4043',
          },
        },
        customGrey: {
          DEFAULT: "#E3E4E1",
        },
        customGrey2: {
          DEFAULT: "#DFE1DD",
        },
        customDarkGrey: {
          DEFAULT: "#B7BBBB",
        },
        lightViolet: {
          DEFAULT: "#5549FF",
        },
        darkGrey: {
          DEFAULT: "#D1D0FE",
        },
        gray: {
          700: "#344054",
          500: "#6B7280",
          800: "#1F2937",
        },
        brightPink: {
          DEFAULT: "#FF0066",
        },
        activePink: {
          DEFAULT: "#FF0464",
        },
        fce40d: "#fce40d",
        d0d5dd: "#d0d5dd",
        ff00a6: "#ff00a6",
        dee5ec: "#dee5ec",
        "primary-text": "#221f1f",
        "primary-bg": "#f9fafb",
        "border-light": "#d0d5dd",
        "secondary-bg": "#edeff3",
        "dark-text": "#0c111d",
        "secondary-text": "#98A2B3",
        white: "#ffffff",
        "gray-text": "#667085",
        black: "#000",
        "medium-text": "#344054",
        "light-border": "#dee5ec",
        "light-bg": "#eff3f8",
        error: "#ff4405",
        "error-light": "#ff692e",
        success: "#07f468",
        "error-dark": "#ff561d",
        "dark-gray": "#475467",
        "darker-text": "#101828",
        "beige-text": "#b1aaa0",
        "light-beige": "#d6d3cd",
        "medium-beige": "#bdb7af",
        "almost-black": "#303437",
        "lightest-bg": "#f5f7fa",
        "medium-border": "#d1d5db",
        "medium-gray": "#9ca3af",
        "light-gray": "#a3a3a3",
        "dark-bg": "#20262c",
        "darker-bg": "#0b0f12",
        "dark-border": "#2f343b",
        "darker-border": "#1c1f22",
        "light-divider": "#eaecf0",
        "dark-gray-2": "#353a3c",
        timberwolf: "#dbd8d3",
        "american-silver": "#d3d0ca",
        independence: "#4a5568",
        "raisin-black-2": "#202325",
        vodka: "#bdb7ef",
        platinum: "#e8e6e3",

        // accent colors
        "blue-accent": "#004EEB",
        "blue-accent-light": "#3f9dff",
        "tag-bg": "#D1E0FF",
        "radio-border": "#d0d5dd",
        "tooltip-bg": "rgba(16,24,40,0.7)",
        "dark-tooltip-bg": "rgba(14,19,32,0.9)",
        "preview-bg": "#f2f6fc",
        "dark-preview-bg": "#1d1f20",
        "upload-bg": "rgba(255,68,5,0.1)",
        "dark-upload-bg": "rgba(201,51,0,0.1)",
        creamViolet: "#5549FF",
        "brand-pink": "#FF0464",
        "brand-textPink": "#FF128D",
        "brand-yellow": "#fec100",
        "brand-green": "#13ce66",

        // Media uploader — exact hex aliases (pixel-identical; no visual change)
        mediaUi: {
          skeleton: "#E6E6E6",
          tabsTrack: "#E8CBE1",
          linkBlue: "#155EEF",
          cyanAlt: "#06AED4",
          borderSoft: "#E4E7EC",
          grayMuted: "#999999",
          placeholder: "#757575",
          blurPanel: "#ececec",
          tooltip: "#555b67",
          inkSoft: "#9e9689",
          white80: "rgba(255,255,255,0.5)",
          whiteB2: "rgba(255,255,255,0.7)",
          whiteCC: "rgba(255,255,255,0.8)",
          primaryBgE5: "rgba(249,250,251,0.898)",
          filterStripe: "rgba(242,244,247,0.5)",
          almostBlackB2: "rgba(48,52,55,0.7)",
          mintSoft: "rgba(46,211,183,0.1)",
          black05: "rgba(0,0,0,0.05)",
          inkOverlay: "rgba(16,24,40,0.7)",
          tableOdd: "rgba(242,244,247,0.5)",
          shell40: "rgba(24,26,27,0.25)",
          shellB3: "rgba(24,26,27,0.7)",
          bulletDark: "#0d1320",
          tabActiveSoft: "rgba(52,64,84,0.1)",
        },

        // Cosmo payout page — exact brand palette (pixel-identical to prior hex)
        cosmo: {
          pink: "#ff0064",
          mint: "#00ed75",
          mintInk: "#062112",
          gold: "#ffd34e",
          purple: "#b67aff",
          ink: "#0B101D",
          inkSoft: "#21151a",
          inkMute: "#182230",
          inkDeep: "#170d12",
          shell: "#1b1d1e",
          panel: "#222526",
          roseBorder: "#633247",
          roseBorderSoft: "#653147",
          roseBorderCard: "#ad4f70",
          person: "#62545f",
          personBg: "#f0edf0",
          muted: "#aa8796",
          mutedSoft: "#6e5963",
          mutedRose: "#d2b8c4",
          mutedCard: "#dbc3ce",
          darkInk: "#bdb8af",
          darkInkSoft: "#d1cdc7",
          darkInkStrong: "#dbd8d3",
          body: "#323E54",
          tableOdd: "#e3e9f0",
          tableEven: "#ebedf3",
          tableBorderDark: "#655e53",
          statusPending: "#FFE500",
          statusPendingDark: "#a99700",
          statusPendingTextDark: "#ffe81a",
          statusOkDark: "#06c454",
          statusOkGlow: "#23f97b",
          walletFrom: "#2c0c17",
          walletTo: "#8f0a37",
          chipFrom: "#f4d678",
          chipTo: "#9c7930",
          chipOkBorder: "#0c9b5b",
          chipOkBg: "#075b36",
          chipOkText: "#a0ffd0",
          actionSaved: "#b7114d",
          actionNew: "#087546",
          actionCard: "#3c56b5",
          actionVerify: "#9a7114",
          actionWeekly: "#6c3da5",
          actionSupport: "#167182",
          flowOnboard: "#693da0",
          flowWeekly: "#087447",
          flowSaved: "#b8144e",
          flowNew: "#3b54b2",
          bankIdle: "#f6f1f3",
          bankActive: "#ddf6ea",
          bankTile: "#0d5b3b",
          selectInk: "#111",
        },
      },

      // Backdrop blur
      backdropBlur: {
        xs: "5px",
        lg: "25px",
      },

      // Box shadows
      boxShadow: {
        sh1: "0 1px 2px 0 rgba(16, 24, 40, 0.05)",
        "sh1-dark": "0 1px 2px 0 rgba(13, 19, 32, 0.05)",
        sidebar: "0 0 8px 0 rgba(0, 0, 0, 0.08)",
        // custom: "4px 0 10px 0 rgba(0, 0, 0, 0.08)",
        green: "4px 4px 0 0 #07f468",
        custom: "0px 2px 8px 0px rgba(0,0,0,0.15)",
      },
      backgroundImage: {
        "gradient-warning": `
                linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.9) 100%),
                linear-gradient(0deg, rgba(255, 68, 5, 0.1) 0%, rgba(255, 68, 5, 0.1) 100%),
                linear-gradient(0deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9))
              `,
        "dark-gradient-warning": `
                linear-gradient(90deg, rgba(24, 26, 27, 0) 0%, rgba(24, 26, 27, 0.9) 100%),
                linear-gradient(0deg, rgba(201, 51, 0, 0.1) 0%, rgba(201, 51, 0, 0.1) 100%)
              `,
              'fade-lr': 'linear-gradient(to right, #eeebf3 0%, #eadfe4 30%)',
      },
      keyframes: {
        bouncedown: {
          "0%": {
            opacity: "1",
            width: "100%",
            height: "auto",
          },
          "100%": {
            opacity: "0",
            width: "60px",
            height: "80px",
          },
        },
        bouncup: {
          "0%": {
            opacity: "0",
            width: "60px",
            height: "auto",
            bottom: "0",
            left: "0",
          },
          "80%": {
            opacity: "1",
            width: "100%",
            height: "auto",
            bottom: "2px",
            left: "2px",
          },
          "100%": {
            opacity: "1",
            width: "100%",
            height: "auto",
            bottom: "0",
            left: "0",
          },
        },
        slideFromLeft: {
          "0%": {
            transform: "translateX(0%)",
          },
          "100%": {
            transform: "translateX(78%)",
          },
        },
        slideFromRight: {
          "0%": {
            transform: "translateX(78%)",
          },
          "60%": {
            transform: "translateX(21%)",
          },
          "100%": {
            transform: "translateX(19%)",
          },
        },
        borealisBar: {
          "0%": { left: "0%", right: "100%", width: "0%" },
          "10%": { left: "0%", right: "75%", width: "25%" },
          "90%": { right: "0%", left: "75%", width: "25%" },
          "100%": { right: "0%", left: "100%", width: "25%" },
        },
        skeletonLoading: {
          "0%": { backgroundColor: "rgba(173,173,173,1)" },
          "50%": { backgroundColor: "rgba(173,173,173,0.7)" },
          "100%": { backgroundColor: "rgba(173,173,173,1)" },
        },
        profileCrossfade: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        driftLeft: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(50%)" },
        },
        driftRight: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-70%)" },
        },
        driftLeftDesktop: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(15%)" },
        },
        driftRightDesktop: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-25%)" },
        },
         fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        scaleOut: {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(0.9)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideTopFade: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        bouncedown: "bouncedown 0.1s ease forwards",
        bouncup: "bouncup 0.5s ease forwards",
        slidefromleft: "slideFromLeft 0s ease forwards",
        slidefromright: "slideFromRight 0.5s ease-in forwards",
        borealisBar: "borealisBar 2s linear infinite",
        "skeleton-loading": "skeletonLoading 1.3s ease infinite",
        profileCrossfade: "profileCrossfade 500ms linear forwards",
        driftLeft: "driftLeft 3s linear forwards",
        driftRight: "driftRight 3s linear forwards",
        driftLeftDesktop: "driftLeftDesktop 3s linear forwards",
        driftRightDesktop: "driftRightDesktop 3s linear forwards",
          'fade-in': 'fadeIn 0.2s ease-in-out',
        'fade-out': 'fadeOut 0.2s ease-in-out',
        'scale-in': 'scaleIn 0.2s ease-in-out',
        'scale-out': 'scaleOut 0.2s ease-in-out',
        'slide-up': 'slideUp 0.2s ease-in-out',
        'slide-down': 'slideDown 0.2s ease-in-out',
        'slide-left': 'slideLeft 0.2s ease-in-out',
        'slide-right': 'slideRight 0.2s ease-in-out',
        'slide-top-fade': 'slideTopFade 0.2s ease-in-out',
      },

      // Grid template columns
      gridTemplateColumns: {
        5: "repeat(5, minmax(0, 1fr))",
        6: "repeat(6, minmax(0, 1fr))",
      },

      // Custom spacing (e.g., pb-9998)
      spacing: {
        9998: "999.8rem", // Extremely large padding for special cases
      },
    },
  },

  // Safelist for complex dynamic classes
  safelist: [
    "hover:bg-[linear-gradient(180deg,rgba(87,85,85,0.50)_0%,rgba(0,0,0,0.50)_100%)]",
    "hover:[box-shadow:0px_0px_20px_0px_rgba(255,150,192,0.8)_inset,_8px_8px_30px_0px_rgba(255,0,102,0.7),_0px_0px_35px_0px_rgba(255,255,221,0.5),_-8px_-8px_30px_0px_rgba(255,0,0,0.7)]",
  ],

  // Plugins (if needed)
  plugins: [
    function ({ addComponents }) {
      addComponents({
        ".poppins-light": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "300",
          fontStyle: "normal",
        },
        ".poppins-regular": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "400",
          fontStyle: "normal",
        },
        ".poppins-medium": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "500",
          fontStyle: "normal",
        },
        ".poppins-semibold": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "600",
          fontStyle: "normal",
        },
        ".poppins-bold": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "700",
          fontStyle: "normal",
        },
        ".poppins-extrabold": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "800",
          fontStyle: "normal",
        },
        ".poppins-black": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "900",
          fontStyle: "normal",
        },
        ".poppins-light-italic": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "300",
          fontStyle: "italic",
        },
        ".poppins-regular-italic": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "400",
          fontStyle: "italic",
        },
        ".poppins-medium-italic": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "500",
          fontStyle: "italic",
        },
        ".poppins-semibold-italic": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "600",
          fontStyle: "italic",
        },
        ".poppins-bold-italic": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "700",
          fontStyle: "italic",
        },
        ".poppins-extrabold-italic": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "800",
          fontStyle: "italic",
        },
        ".poppins-black-italic": {
          fontFamily: '"Poppins", sans-serif',
          fontWeight: "900",
          fontStyle: "italic",
        },
      });
    },
  ],
};

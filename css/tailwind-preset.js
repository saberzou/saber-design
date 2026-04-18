/**
 * Saber Design System — Tailwind v4 Preset
 *
 * Usage:
 *   // tailwind.config.js
 *   import saberPreset from './css/tailwind-preset.js'
 *   export default { presets: [saberPreset] }
 *
 *   // Or in CSS with @import for v4:
 *   @import "tailwindcss";
 *   @config "./css/tailwind-preset.js";
 */

/** @type {import('tailwindcss').Config} */
const saberDesignPreset = {
  theme: {
    extend: {
      colors: {
        // Primitives
        gray: {
          50:  '#fafaf9',
          100: '#f6f5f4',
          200: '#eae9e7',
          300: '#d6d4d1',
          400: '#b9b5b0',
          500: '#a39e98',
          600: '#807b75',
          700: '#5a5650',
          800: '#31302e',
          900: '#1a1917',
          950: '#0d0c0b',
        },
        blue: {
          50:  '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#097fe8',
          600: '#0769c4',
          700: '#0555a0',
          800: '#044080',
          900: '#022d5a',
        },

        // Semantic CSS-variable-backed tokens
        text: {
          primary:   'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          tertiary:  'var(--text-tertiary)',
          inverse:   'var(--text-inverse)',
          accent:    'var(--text-accent)',
        },
        bg: {
          primary:   'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          tertiary:  'var(--bg-tertiary)',
        },
        border: {
          DEFAULT: 'var(--border-default)',
          strong:  'var(--border-strong)',
          focus:   'var(--border-focus)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          hover:   'var(--accent-hover)',
          subtle:  'var(--accent-subtle)',
        },
        error:   'var(--error)',
        warning: 'var(--warning)',
        success: 'var(--success)',
      },

      fontFamily: {
        display: ["'Archivo Black'", "'Arial Black'", 'sans-serif'],
        sans:    ["'Inter'", '-apple-system', 'BlinkMacSystemFont', "'Segoe UI'", 'sans-serif'],
        mono:    ["'JetBrains Mono'", "'Fira Code'", "'Cascadia Code'", 'monospace'],
      },

      fontSize: {
        xs:   ['12px', { lineHeight: '1.3', letterSpacing: '0px',   fontWeight: '500' }],
        sm:   ['14px', { lineHeight: '1.5', letterSpacing: '0px',   fontWeight: '400' }],
        base: ['16px', { lineHeight: '1.5', letterSpacing: '0px',   fontWeight: '400' }],
        lg:   ['18px', { lineHeight: '1.6', letterSpacing: '0px',   fontWeight: '400' }],
        xl:   ['20px', { lineHeight: '1.35',letterSpacing: '-0.1px',fontWeight: '600' }],
        '2xl':['28px', { lineHeight: '1.3', letterSpacing: '-0.2px',fontWeight: '900' }],
        '3xl':['36px', { lineHeight: '1.25',letterSpacing: '-0.3px',fontWeight: '900' }],
        '4xl':['48px', { lineHeight: '1.2', letterSpacing: '-0.5px',fontWeight: '900' }],
      },

      fontWeight: {
        regular:  '400',
        medium:   '500',
        semibold: '600',
        bold:     '700',
        black:    '900',
      },

      spacing: {
        0:  '0px',
        1:  '4px',
        2:  '8px',
        3:  '12px',
        4:  '16px',
        5:  '20px',
        6:  '24px',
        8:  '32px',
        10: '40px',
        12: '48px',
        16: '64px',
        20: '80px',
        24: '96px',
        32: '128px',
      },

      borderRadius: {
        none: '0px',
        xs:   '4px',
        sm:   '6px',
        DEFAULT:'8px',
        md:   '8px',
        lg:   '12px',
        xl:   '16px',
        '2xl':'24px',
        full: '9999px',
      },

      boxShadow: {
        none:        'none',
        xs:          '0 1px 2px rgba(0, 0, 0, 0.06)',
        sm:          '0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04)',
        DEFAULT:     '0 4px 12px rgba(0, 0, 0, 0.10), 0 2px 4px rgba(0, 0, 0, 0.06)',
        md:          '0 4px 12px rgba(0, 0, 0, 0.10), 0 2px 4px rgba(0, 0, 0, 0.06)',
        lg:          '0 8px 24px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08)',
        xl:          '0 16px 48px rgba(0, 0, 0, 0.16), 0 8px 16px rgba(0, 0, 0, 0.08)',
        focus:       '0 0 0 3px rgba(9, 127, 232, 0.30)',
        'focus-error':'0 0 0 3px rgba(246, 73, 50, 0.25)',
        inset:       'inset 0 1px 3px rgba(0, 0, 0, 0.08)',
      },

      maxWidth: {
        container: '1200px',
        wide:      '1440px',
        prose:     '720px',
      },

      transitionDuration: {
        instant: '0ms',
        fast:    '100ms',
        normal:  '200ms',
        slow:    '350ms',
      },

      transitionTimingFunction: {
        'ease-default': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'ease-spring':  'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },

      zIndex: {
        base:    '0',
        above:   '1',
        sticky:  '100',
        nav:     '200',
        overlay: '400',
        modal:   '500',
        toast:   '600',
        tooltip: '700',
      },
    },
  },
};

export default saberDesignPreset;

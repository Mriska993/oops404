/**
 * Culorile vin din variabile CSS (src/index.css), nu sunt scrise aici: așa se
 * schimbă toate odată când tragi de sfoara din dreapta (dark ↔ light).
 * Variabilele țin doar canalele RGB, ca modificatorii de opacitate să meargă în
 * continuare: `bg-bg/85`, `text-white/75`, `border-ink/15`.
 *
 * Atenție: `white` NU e alb, e culoarea textului. Pe dark e aproape alb, pe light
 * e cărbunele din logo. Unde chiar ai nevoie de alb (text peste o poză), scrie `text-[#fff]`.
 */
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: v('bg'),
        alt: v('alt'),
        surface: v('surface'),
        paper: v('paper'),
        line: 'var(--line)',
        'line-soft': 'var(--line-soft)',
        white: v('fg'),
        muted: v('muted'),
        dim: v('dim'),
        signal: '#22C55E',
        // Din logo: portocaliul-roșu de pe „s", roșul liniilor „404", cărămiziul din mijlocul gradientului.
        ember: '#E4501F',
        'ember-soft': '#F0733F',
        r404: '#EE2E24',
        rust: '#7A4A35',
        ink: v('ink'),
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        wider2: '0.12em',
        widest2: '0.2em',
        widest3: '0.3em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}

/**
 * Prepares an AI answer for display. Formulas marked as maths are left for
 * MathJax. Everywhere else symbols such as × and → already read correctly, so
 * only chemical formulas (H2O) and simple powers (x^2) are changed.
 * Expects HTML that has already been sanitised.
 */

const ELEMENTS = new Set(
  ('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo ' +
    'Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb ' +
    'Bi Po At Rn Fr Ra Ac Th Pa U Np Pu').split(' ')
);
/** Single elements written with a number. Others (B12, P1, K2) usually mean something else. */
const MOLECULES = new Set(['H2', 'N2', 'O2', 'O3', 'F2', 'Cl2', 'Br2', 'I2', 'P4', 'S8']);

// Maths in any of its four notations, code, and HTML tags.
const KEEP =
  /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?!\s)[^$\n<>]+?(?<!\s)\$(?!\d)|<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>|<[^>]+>)/g;

const FORMULA = /(^|[^A-Za-z0-9_])((?:\d{0,2})((?:[A-Z][a-z]?\d*|\((?:[A-Z][a-z]?\d*)+\)\d*)+))(?![A-Za-z0-9_])/g;

function formatFormula(match: string, before: string, whole: string, formula: string): string {
  if (!/\d/.test(formula)) return match;
  const symbols = formula.match(/[A-Z][a-z]?/g) || [];
  if (!symbols.every((symbol) => ELEMENTS.has(symbol))) return match;
  if (symbols.length < 2 && !MOLECULES.has(formula)) return match;
  const count = whole.slice(0, whole.length - formula.length);
  return before + count + formula.replace(/\d+/g, '<sub>$&</sub>');
}

function formatPlainText(text: string): string {
  return text
    .replace(FORMULA, formatFormula)
    .replace(/([A-Za-z0-9)])\^(?:\{([^{}<>]+)\}|([-−+]?\d+))/g, (_, base, group, digits) => `${base}<sup>${group ?? digits}</sup>`);
}

export function formatScienceText(html: string): string {
  return html
    .split(KEEP)
    .map((part, i) => {
      if (i % 2 === 0) return formatPlainText(part);
      if (part.startsWith('$$')) return `\\[${part.slice(2, -2).trim()}\\]`;
      if (part.startsWith('$')) return `\\(${part.slice(1, -1).trim()}\\)`;
      return part;
    })
    .join('');
}

import { CalculationStep, StandardCalcOutput } from '../types/math';

export function formatNum(n: number, maxDecimals = 6): string {
  if (!Number.isFinite(n)) return 'Undefined';
  if (Math.abs(n) < 1e-12) return '0';
  if (Math.abs(n) >= 1e12 || (Math.abs(n) > 0 && Math.abs(n) < 1e-7)) {
    return n.toExponential(6).replace(/\.?0+e/, 'e');
  }
  const factor = Math.pow(10, maxDecimals);
  const rounded = Math.round((n + Number.EPSILON * (n >= 0 ? 1 : -1)) * factor) / factor;
  if (Object.is(rounded, -0)) return '0';
  return rounded.toLocaleString('en-US', {
    maximumFractionDigits: maxDecimals,
  });
}

export function formatPlainNum(n: number, maxDecimals = 6): string {
  if (!Number.isFinite(n)) return 'Undefined';
  if (Math.abs(n) < 1e-12) return '0';
  const factor = Math.pow(10, maxDecimals);
  const rounded = Math.round((n + Number.EPSILON * (n >= 0 ? 1 : -1)) * factor) / factor;
  if (Object.is(rounded, -0)) return '0';
  return String(Number(rounded.toFixed(maxDecimals)));
}

export function parseStrictNumber(raw: string): number | null {
  const trimmed = raw.trim().replace(/,/g, '');
  if (!trimmed) return null;
  const val = Number(trimmed);
  if (!Number.isFinite(val)) return null;
  return val;
}

export function parseStrictInteger(raw: string): number | null {
  const trimmed = raw.trim().replace(/,/g, '');
  if (!/^-?\d+$/.test(trimmed)) return null;
  const val = Number(trimmed);
  if (!Number.isSafeInteger(val)) return null;
  return val;
}

// ============================================================================
// 1. EXACT BIGINT FRACTION ENGINE (Zero Floating-Point Precision Errors)
// ============================================================================

export interface ExactFraction {
  num: bigint;
  den: bigint;
}

export function gcdBigInt(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x === 0n ? 1n : x;
}

export function lcmBigInt(a: bigint, b: bigint): bigint {
  if (a === 0n || b === 0n) return 0n;
  const x = a < 0n ? -a : a;
  const y = b < 0n ? -b : b;
  return (x / gcdBigInt(x, y)) * y;
}

export function simplifyFraction(num: bigint, den: bigint): ExactFraction {
  if (den === 0n) {
    throw new Error('Denominator cannot be zero.');
  }
  if (num === 0n) {
    return { num: 0n, den: 1n };
  }
  let n = num;
  let d = den;
  if (d < 0n) {
    n = -n;
    d = -d;
  }
  const g = gcdBigInt(n, d);
  return { num: n / g, den: d / g };
}

export function decimalStringToFraction(input: string): ExactFraction {
  const cleaned = input.trim();
  if (!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(cleaned)) {
    throw new Error(`Invalid number format: "${input}"`);
  }
  const negative = cleaned.startsWith('-');
  const unsigned = cleaned.replace(/^[+-]/, '');
  if (!unsigned.includes('.')) {
    const num = BigInt(unsigned);
    return { num: negative ? -num : num, den: 1n };
  }
  const [intPart, decPart] = unsigned.split('.');
  const scale = 10n ** BigInt(decPart.length);
  const combined = BigInt((intPart || '0') + decPart);
  return simplifyFraction(negative ? -combined : combined, scale);
}

export function formatFractionString(f: ExactFraction): string {
  const s = simplifyFraction(f.num, f.den);
  if (s.den === 1n) return s.num.toString();
  return `${s.num.toString()}/${s.den.toString()}`;
}

export function formatMixedNumber(f: ExactFraction): string {
  const s = simplifyFraction(f.num, f.den);
  if (s.den === 1n) return s.num.toString();
  const absNum = s.num < 0n ? -s.num : s.num;
  if (absNum < s.den) return `${s.num}/${s.den}`;
  const whole = s.num / s.den;
  const rem = absNum % s.den;
  if (rem === 0n) return whole.toString();
  return `${whole} ${rem}/${s.den}`;
}

export function fractionToDecimalString(f: ExactFraction, precision = 8): string {
  const s = simplifyFraction(f.num, f.den);
  const val = Number(s.num) / Number(s.den);
  if (Number.isFinite(val)) {
    return formatPlainNum(val, precision);
  }
  // BigInt long division fallback for huge integers
  const neg = s.num < 0n;
  let rem = neg ? -s.num : s.num;
  const intPart = rem / s.den;
  rem = rem % s.den;
  if (rem === 0n) return (neg ? '-' : '') + intPart.toString();
  let decimals = '';
  for (let i = 0; i < precision && rem !== 0n; i++) {
    rem *= 10n;
    decimals += (rem / s.den).toString();
    rem = rem % s.den;
  }
  decimals = decimals.replace(/0+$/, '');
  return `${neg ? '-' : ''}${intPart.toString()}${decimals ? '.' + decimals : ''}`;
}

export function calculateFractions(
  mode: 'add' | 'sub' | 'mul' | 'div' | 'simplify' | 'mixed',
  aWholeRaw: string,
  aNumRaw: string,
  aDenRaw: string,
  bWholeRaw: string,
  bNumRaw: string,
  bDenRaw: string
): StandardCalcOutput {
  const parsePart = (wRaw: string, nRaw: string, dRaw: string, label: string): ExactFraction => {
    const wStr = wRaw.trim() || '0';
    const nStr = nRaw.trim();
    const dStr = dRaw.trim() || '1';
    if (!/^-?\d+$/.test(wStr)) throw new Error(`${label} whole part must be an integer.`);
    if (!/^-?\d+$/.test(nStr)) throw new Error(`${label} numerator must be an integer.`);
    if (!/^-?\d+$/.test(dStr)) throw new Error(`${label} denominator must be an integer.`);
    const w = BigInt(wStr);
    const n = BigInt(nStr);
    const d = BigInt(dStr);
    if (d === 0n) throw new Error(`${label} denominator cannot be zero.`);
    if (w !== 0n && n < 0n) {
      throw new Error(`For mixed numbers in ${label}, place any negative sign on the whole part.`);
    }
    const improperNum = w < 0n ? w * d - n : w * d + n;
    return { num: improperNum, den: d };
  };

  const f1Raw = parsePart(aWholeRaw, aNumRaw, aDenRaw, 'First fraction');
  const f1 = simplifyFraction(f1Raw.num, f1Raw.den);

  if (mode === 'simplify') {
    const g = gcdBigInt(f1Raw.num, f1Raw.den);
    return {
      primaryLabel: 'Simplified Fraction',
      primaryValue: formatFractionString(f1),
      secondaryMetrics: [
        { label: 'Mixed Number', value: formatMixedNumber(f1) },
        { label: 'Decimal Value', value: fractionToDecimalString(f1) },
        { label: 'GCD Used', value: g.toString() },
      ],
      formulaUsed: '(a ÷ GCD(a,b)) / (b ÷ GCD(a,b))',
      steps: [
        { label: 'Initial Fraction', detail: `${f1Raw.num}/${f1Raw.den}` },
        { label: 'Find GCD', detail: `GCD(${f1Raw.num < 0n ? -f1Raw.num : f1Raw.num}, ${f1Raw.den < 0n ? -f1Raw.den : f1Raw.den}) = ${g}` },
        { label: 'Divide Top & Bottom', detail: `(${f1Raw.num} ÷ ${g}) / (${f1Raw.den} ÷ ${g}) = ${formatFractionString(f1)}` },
      ],
      explanation: `Dividing both the numerator and denominator by their greatest common divisor (${g}) produces the fully reduced fraction ${formatFractionString(f1)}.`,
    };
  }

  if (mode === 'mixed') {
    const improper = `${f1.num}/${f1.den}`;
    const mixed = formatMixedNumber(f1);
    const absN = f1.num < 0n ? -f1.num : f1.num;
    const whole = f1.num / f1.den;
    const rem = absN % f1.den;
    return {
      primaryLabel: 'Mixed Number & Improper Form',
      primaryValue: mixed,
      secondaryMetrics: [
        { label: 'Improper Fraction', value: improper },
        { label: 'Decimal Value', value: fractionToDecimalString(f1) },
      ],
      formulaUsed: 'Whole = ⌊Numerator ÷ Denominator⌋, Remainder = Numerator mod Denominator',
      steps: [
        { label: 'Simplified Improper Fraction', detail: improper },
        { label: 'Integer Division', detail: `${f1.num} ÷ ${f1.den} = ${whole} with remainder ${rem}` },
        { label: 'Mixed Form', detail: mixed },
      ],
      explanation: `The improper fraction ${improper} converts to ${mixed} (or ${fractionToDecimalString(f1)} in decimal form).`,
    };
  }

  const f2Raw = parsePart(bWholeRaw, bNumRaw, bDenRaw, 'Second fraction');
  const f2 = simplifyFraction(f2Raw.num, f2Raw.den);

  let result: ExactFraction;
  let formulaUsed = '';
  const steps: CalculationStep[] = [
    { label: 'Reduced Inputs', detail: `Fraction 1 = ${formatFractionString(f1)}, Fraction 2 = ${formatFractionString(f2)}` },
  ];

  if (mode === 'add' || mode === 'sub') {
    const lcd = lcmBigInt(f1.den, f2.den);
    const m1 = lcd / f1.den;
    const m2 = lcd / f2.den;
    const n1 = f1.num * m1;
    const n2 = f2.num * m2;
    const combinedNum = mode === 'add' ? n1 + n2 : n1 - n2;
    result = simplifyFraction(combinedNum, lcd);
    const op = mode === 'add' ? '+' : '−';
    formulaUsed = mode === 'add' ? '(a/b) + (c/d) = (ad + bc) / bd' : '(a/b) − (c/d) = (ad − bc) / bd';
    steps.push(
      { label: 'Least Common Denominator (LCD)', detail: `LCM(${f1.den}, ${f2.den}) = ${lcd}` },
      { label: 'Convert to Common Denominator', detail: `${n1}/${lcd} ${op} ${n2}/${lcd} = ${combinedNum}/${lcd}` },
      { label: 'Simplify Result', detail: `${combinedNum}/${lcd} simplifies to ${formatFractionString(result)}` }
    );
  } else if (mode === 'mul') {
    const rawNum = f1.num * f2.num;
    const rawDen = f1.den * f2.den;
    result = simplifyFraction(rawNum, rawDen);
    formulaUsed = '(a/b) × (c/d) = (a × c) / (b × d)';
    steps.push(
      { label: 'Multiply Numerators & Denominators', detail: `(${f1.num} × ${f2.num}) / (${f1.den} × ${f2.den}) = ${rawNum}/${rawDen}` },
      { label: 'Simplify Result', detail: `${rawNum}/${rawDen} simplifies to ${formatFractionString(result)}` }
    );
  } else {
    if (f2.num === 0n) {
      throw new Error('Division by zero: the second fraction evaluates to 0.');
    }
    const rawNum = f1.num * f2.den;
    const rawDen = f1.den * f2.num;
    result = simplifyFraction(rawNum, rawDen);
    formulaUsed = '(a/b) ÷ (c/d) = (a × d) / (b × c)';
    steps.push(
      { label: 'Multiply by Reciprocal', detail: `${formatFractionString(f1)} × (${f2.den}/${f2.num}) = ${rawNum}/${rawDen}` },
      { label: 'Simplify Result', detail: `${rawNum}/${rawDen} simplifies to ${formatFractionString(result)}` }
    );
  }

  return {
    primaryLabel: 'Exact Fraction Result',
    primaryValue: formatFractionString(result),
    secondaryMetrics: [
      { label: 'Mixed Number', value: formatMixedNumber(result) },
      { label: 'Decimal Equivalent', value: fractionToDecimalString(result) },
      { label: 'Percentage', value: `${fractionToDecimalString({ num: result.num * 100n, den: result.den }, 4)}%` },
    ],
    formulaUsed,
    steps,
    explanation: `Using exact rational arithmetic, the result is ${formatFractionString(result)} (mixed number: ${formatMixedNumber(result)}, decimal: ${fractionToDecimalString(result)}).`,
  };
}

// ============================================================================
// 2. PERCENTAGE CALCULATOR
// ============================================================================

export type PercentageMode =
  | 'percent-of'
  | 'what-percent'
  | 'percent-increase'
  | 'percent-decrease'
  | 'percent-difference';

export function calculatePercentage(mode: PercentageMode, aRaw: string, bRaw: string): StandardCalcOutput {
  const a = parseStrictNumber(aRaw);
  const b = parseStrictNumber(bRaw);
  if (a === null || b === null) {
    throw new Error('Please enter valid numeric values in both fields.');
  }

  if (mode === 'percent-of') {
    const res = (a / 100) * b;
    return {
      primaryLabel: `${formatNum(a)}% of ${formatNum(b)}`,
      primaryValue: formatNum(res),
      secondaryMetrics: [
        { label: 'Decimal Multiplier', value: formatNum(a / 100, 6) },
        { label: 'Remaining Part', value: formatNum(b - res) },
      ],
      formulaUsed: 'Result = (P / 100) × Value',
      steps: [
        { label: 'Convert Percentage to Decimal', detail: `${formatNum(a)}% = ${formatNum(a)} ÷ 100 = ${formatNum(a / 100)}` },
        { label: 'Multiply by Value', detail: `${formatNum(a / 100)} × ${formatNum(b)} = ${formatNum(res)}` },
      ],
      explanation: `${formatNum(a)}% of ${formatNum(b)} equals ${formatNum(res)}.`,
    };
  }

  if (mode === 'what-percent') {
    if (b === 0) throw new Error('Division by zero: the total/base value cannot be 0.');
    const pct = (a / b) * 100;
    return {
      primaryLabel: `${formatNum(a)} out of ${formatNum(b)}`,
      primaryValue: `${formatNum(pct, 4)}%`,
      secondaryMetrics: [
        { label: 'Ratio (Decimal)', value: formatNum(a / b, 6) },
      ],
      formulaUsed: 'Percentage = (Part / Whole) × 100',
      steps: [
        { label: 'Divide Part by Whole', detail: `${formatNum(a)} ÷ ${formatNum(b)} = ${formatNum(a / b, 6)}` },
        { label: 'Multiply by 100', detail: `${formatNum(a / b, 6)} × 100 = ${formatNum(pct, 4)}%` },
      ],
      explanation: `${formatNum(a)} is ${formatNum(pct, 4)}% of ${formatNum(b)}.`,
    };
  }

  if (mode === 'percent-increase') {
    const increaseAmount = (a * b) / 100;
    const finalVal = a + increaseAmount;
    return {
      primaryLabel: `${formatNum(a)} increased by ${formatNum(b)}%`,
      primaryValue: formatNum(finalVal),
      secondaryMetrics: [
        { label: 'Absolute Increase', value: `+${formatNum(increaseAmount)}` },
        { label: 'Growth Factor', value: `${formatNum(1 + b / 100, 4)}×` },
      ],
      formulaUsed: 'New Value = Original × (1 + Rate / 100)',
      steps: [
        { label: 'Calculate Increase Amount', detail: `${formatNum(a)} × (${formatNum(b)} ÷ 100) = ${formatNum(increaseAmount)}` },
        { label: 'Add to Original', detail: `${formatNum(a)} + ${formatNum(increaseAmount)} = ${formatNum(finalVal)}` },
      ],
      explanation: `Increasing ${formatNum(a)} by ${formatNum(b)}% adds ${formatNum(increaseAmount)}, resulting in ${formatNum(finalVal)}.`,
    };
  }

  if (mode === 'percent-decrease') {
    const decreaseAmount = (a * b) / 100;
    const finalVal = a - decreaseAmount;
    return {
      primaryLabel: `${formatNum(a)} decreased by ${formatNum(b)}%`,
      primaryValue: formatNum(finalVal),
      secondaryMetrics: [
        { label: 'Absolute Decrease', value: `−${formatNum(decreaseAmount)}` },
        { label: 'Scale Factor', value: `${formatNum(1 - b / 100, 4)}×` },
      ],
      formulaUsed: 'New Value = Original × (1 − Rate / 100)',
      steps: [
        { label: 'Calculate Decrease Amount', detail: `${formatNum(a)} × (${formatNum(b)} ÷ 100) = ${formatNum(decreaseAmount)}` },
        { label: 'Subtract from Original', detail: `${formatNum(a)} − ${formatNum(decreaseAmount)} = ${formatNum(finalVal)}` },
      ],
      explanation: `Decreasing ${formatNum(a)} by ${formatNum(b)}% subtracts ${formatNum(decreaseAmount)}, resulting in ${formatNum(finalVal)}.`,
    };
  }

  // percent-difference
  const avg = (Math.abs(a) + Math.abs(b)) / 2;
  if (avg === 0) throw new Error('Percentage difference is undefined when both numbers are 0.');
  const diff = Math.abs(a - b);
  const pctDiff = (diff / avg) * 100;
  const pctChangeFromA = a !== 0 ? ((b - a) / Math.abs(a)) * 100 : null;
  return {
    primaryLabel: `Percentage Difference between ${formatNum(a)} and ${formatNum(b)}`,
    primaryValue: `${formatNum(pctDiff, 4)}%`,
    secondaryMetrics: [
      { label: 'Absolute Difference', value: formatNum(diff) },
      { label: 'Average Base', value: formatNum(avg) },
      ...(pctChangeFromA !== null
        ? [{ label: 'Directional Change (A → B)', value: `${pctChangeFromA >= 0 ? '+' : ''}${formatNum(pctChangeFromA, 4)}%` }]
        : []),
    ],
    formulaUsed: '% Difference = (|A − B| / ((|A| + |B|) / 2)) × 100',
    steps: [
      { label: 'Find Absolute Difference', detail: `|${formatNum(a)} − ${formatNum(b)}| = ${formatNum(diff)}` },
      { label: 'Find Average Magnitude', detail: `(${formatNum(Math.abs(a))} + ${formatNum(Math.abs(b))}) ÷ 2 = ${formatNum(avg)}` },
      { label: 'Divide and Multiply by 100', detail: `(${formatNum(diff)} ÷ ${formatNum(avg)}) × 100 = ${formatNum(pctDiff, 4)}%` },
    ],
    explanation: `The symmetric percentage difference between ${formatNum(a)} and ${formatNum(b)} is ${formatNum(pctDiff, 4)}%.`,
  };
}

// ============================================================================
// 3. SCIENTIFIC EXPRESSION EVALUATOR
// ============================================================================

export function evaluateScientificExpression(
  exprRaw: string,
  angleMode: 'DEG' | 'RAD'
): { value: number; formatted: string; steps: CalculationStep[] } {
  const cleaned = exprRaw
    .trim()
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, 'pi')
    .replace(/√\(/g, 'sqrt(')
    .replace(/√(\d+(\.\d+)?)/g, 'sqrt($1)');

  if (!cleaned) {
    throw new Error('Please enter a mathematical expression to evaluate.');
  }

  type Token =
    | { type: 'num'; value: number }
    | { type: 'ident'; value: string }
    | { type: 'op'; value: string }
    | { type: 'lparen' }
    | { type: 'rparen' }
    | { type: 'comma' };

  const tokens: Token[] = [];
  let i = 0;
  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/\d|\./.test(ch)) {
      let numStr = '';
      let dotCount = 0;
      while (i < cleaned.length && /[\d.]/.test(cleaned[i])) {
        if (cleaned[i] === '.') dotCount++;
        if (dotCount > 1) throw new Error('Invalid decimal number in expression.');
        numStr += cleaned[i++];
      }
      if (numStr === '.') throw new Error('Invalid standalone decimal point.');
      tokens.push({ type: 'num', value: parseFloat(numStr) });
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      let ident = '';
      while (i < cleaned.length && /[a-zA-Z0-9]/.test(cleaned[i])) {
        ident += cleaned[i++];
      }
      tokens.push({ type: 'ident', value: ident.toLowerCase() });
      continue;
    }
    if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i++;
      continue;
    }
    if (ch === ',') {
      tokens.push({ type: 'comma' });
      i++;
      continue;
    }
    if ('+-*/^%!'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }
    throw new Error(`Unsupported symbol "${ch}" in expression.`);
  }

  // Insert implicit multiplication (e.g., 2pi, 2(3+4), (2)(3), pi(2))
  const expanded: Token[] = [];
  for (let idx = 0; idx < tokens.length; idx++) {
    const curr = tokens[idx];
    const prev = expanded[expanded.length - 1];
    if (prev) {
      const prevIsVal =
        prev.type === 'num' ||
        prev.type === 'rparen' ||
        (prev.type === 'op' && (prev.value === '!' || prev.value === '%')) ||
        (prev.type === 'ident' && (prev.value === 'pi' || prev.value === 'e'));
      const currStartsVal =
        curr.type === 'num' || curr.type === 'lparen' || curr.type === 'ident';
      if (prevIsVal && currStartsVal) {
        expanded.push({ type: 'op', value: '*' });
      }
    }
    expanded.push(curr);
  }

  let pos = 0;
  const peek = () => expanded[pos];
  const consume = () => expanded[pos++];

  const toRad = (x: number) => (angleMode === 'DEG' ? (x * Math.PI) / 180 : x);
  const fromRad = (x: number) => (angleMode === 'DEG' ? (x * 180) / Math.PI : x);

  const factorial = (n: number): number => {
    if (!Number.isInteger(n) || n < 0) {
      throw new Error('Factorial (!) is only defined for non-negative integers.');
    }
    if (n > 170) throw new Error('Factorial input too large (maximum is 170!).');
    let res = 1;
    for (let k = 2; k <= n; k++) res *= k;
    return res;
  };

  const applyFunc = (name: string, args: number[]): number => {
    if (args.length !== 1) {
      if (name === 'pow' && args.length === 2) return Math.pow(args[0], args[1]);
      if (name === 'root' && args.length === 2) {
        if (args[0] === 0) throw new Error('0th root is undefined.');
        if (args[1] < 0 && Math.abs(args[0] % 2) === 0) {
          throw new Error('Even root of a negative number is not a real number.');
        }
        return args[1] < 0 ? -Math.pow(-args[1], 1 / args[0]) : Math.pow(args[1], 1 / args[0]);
      }
      throw new Error(`Function "${name}" expects 1 argument.`);
    }
    const x = args[0];
    switch (name) {
      case 'sin':
        return Math.abs(Math.sin(toRad(x))) < 1e-14 ? 0 : Math.sin(toRad(x));
      case 'cos':
        return Math.abs(Math.cos(toRad(x))) < 1e-14 ? 0 : Math.cos(toRad(x));
      case 'tan': {
        const c = Math.cos(toRad(x));
        if (Math.abs(c) < 1e-12) throw new Error('tan() is undefined at odd multiples of 90° (π/2 rad).');
        const t = Math.tan(toRad(x));
        return Math.abs(t) < 1e-14 ? 0 : t;
      }
      case 'asin':
        if (x < -1 || x > 1) throw new Error('asin() domain error: input must be between -1 and 1.');
        return fromRad(Math.asin(x));
      case 'acos':
        if (x < -1 || x > 1) throw new Error('acos() domain error: input must be between -1 and 1.');
        return fromRad(Math.acos(x));
      case 'atan':
        return fromRad(Math.atan(x));
      case 'sinh':
        return Math.sinh(x);
      case 'cosh':
        return Math.cosh(x);
      case 'tanh':
        return Math.tanh(x);
      case 'sqrt':
        if (x < 0) throw new Error('Square root of a negative number is not a real number.');
        return Math.sqrt(x);
      case 'cbrt':
        return Math.cbrt(x);
      case 'log':
        if (x <= 0) throw new Error('log₁₀(x) requires x > 0.');
        return Math.log10(x);
      case 'ln':
        if (x <= 0) throw new Error('ln(x) requires x > 0.');
        return Math.log(x);
      case 'log2':
        if (x <= 0) throw new Error('log₂(x) requires x > 0.');
        return Math.log2(x);
      case 'abs':
        return Math.abs(x);
      case 'exp':
        return Math.exp(x);
      case 'floor':
        return Math.floor(x);
      case 'ceil':
        return Math.ceil(x);
      case 'round':
        return Math.round(x);
      default:
        throw new Error(`Unknown function or identifier "${name}".`);
    }
  };

  function parseExpression(): number {
    let left = parseTerm();
    while (peek()?.type === 'op' && (peek() as { type: 'op'; value: string }).value.match(/^[+-]$/)) {
      const op = (consume() as { type: 'op'; value: string }).value;
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parseUnary();
    while (peek()?.type === 'op' && (peek() as { type: 'op'; value: string }).value.match(/^[*/]$/)) {
      const op = (consume() as { type: 'op'; value: string }).value;
      const right = parseUnary();
      if (op === '/') {
        if (right === 0) throw new Error('Division by zero is undefined.');
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  function parseUnary(): number {
    if (peek()?.type === 'op' && (peek() as { type: 'op'; value: string }).value === '-') {
      consume();
      return -parseUnary();
    }
    if (peek()?.type === 'op' && (peek() as { type: 'op'; value: string }).value === '+') {
      consume();
      return parseUnary();
    }
    return parsePower();
  }

  function parsePower(): number {
    const base = parsePostfix();
    if (peek()?.type === 'op' && (peek() as { type: 'op'; value: string }).value === '^') {
      consume();
      const exp = parseUnary();
      if (base === 0 && exp < 0) throw new Error('Zero raised to a negative exponent is undefined.');
      const res = Math.pow(base, exp);
      if (!Number.isFinite(res)) throw new Error('Result is undefined or exceeds numeric range.');
      return res;
    }
    return base;
  }

  function parsePostfix(): number {
    let val = parsePrimary();
    while (
      peek()?.type === 'op' &&
      ((peek() as { type: 'op'; value: string }).value === '!' ||
        (peek() as { type: 'op'; value: string }).value === '%')
    ) {
      const op = (consume() as { type: 'op'; value: string }).value;
      val = op === '!' ? factorial(val) : val / 100;
    }
    return val;
  }

  function parsePrimary(): number {
    const tok = peek();
    if (!tok) throw new Error('Unexpected end of expression.');
    if (tok.type === 'num') {
      consume();
      return tok.value;
    }
    if (tok.type === 'ident') {
      consume();
      if (tok.value === 'pi') return Math.PI;
      if (tok.value === 'e') return Math.E;
      if (peek()?.type === 'lparen') {
        consume();
        const args: number[] = [];
        if (peek()?.type !== 'rparen') {
          args.push(parseExpression());
          while (peek()?.type === 'comma') {
            consume();
            args.push(parseExpression());
          }
        }
        if (peek()?.type !== 'rparen') throw new Error(`Missing closing parenthesis for ${tok.value}().`);
        consume();
        return applyFunc(tok.value, args);
      }
      throw new Error(`Unknown constant "${tok.value}". Use "pi", "e", or a function like sin(...).`);
    }
    if (tok.type === 'lparen') {
      consume();
      const val = parseExpression();
      if (peek()?.type !== 'rparen') throw new Error('Mismatched parentheses: missing ")".');
      consume();
      return val;
    }
    throw new Error('Invalid syntax in expression.');
  }

  const result = parseExpression();
  if (pos < expanded.length) {
    throw new Error('Unexpected trailing characters or unmatched parenthesis.');
  }
  if (!Number.isFinite(result)) {
    throw new Error('Result is undefined or infinite.');
  }

  return {
    value: result,
    formatted: formatNum(result, 10),
    steps: [
      { label: 'Normalized Expression', detail: exprRaw.trim() },
      { label: 'Angle Mode', detail: angleMode === 'DEG' ? 'Degrees (360° circle)' : 'Radians (2π circle)' },
      { label: 'Evaluated Result', detail: formatNum(result, 10) },
    ],
  };
}

// ============================================================================
// 4. ALGEBRAIC EXPRESSION SIMPLIFIER & LINEAR EQUATION SOLVER
// ============================================================================

// Polynomial map: key is canonical monomial signature (e.g. "", "x", "x^2", "x*y"), value is coefficient
type PolyMap = Map<string, number>;

function normalizeVarKey(vars: Record<string, number>): string {
  const entries = Object.entries(vars)
    .filter(([, exp]) => exp !== 0)
    .sort(([a], [b]) => a.localeCompare(b));
  if (entries.length === 0) return '';
  return entries.map(([v, e]) => (e === 1 ? v : `${v}^${e}`)).join('*');
}

function parseVarKey(key: string): Record<string, number> {
  if (!key) return {};
  const res: Record<string, number> = {};
  for (const part of key.split('*')) {
    const [v, e] = part.split('^');
    res[v] = (res[v] || 0) + (e ? Number(e) : 1);
  }
  return res;
}

function addPoly(a: PolyMap, b: PolyMap, sign = 1): PolyMap {
  const out = new Map(a);
  for (const [k, v] of b.entries()) {
    const next = (out.get(k) || 0) + sign * v;
    if (Math.abs(next) < 1e-12) out.delete(k);
    else out.set(k, next);
  }
  return out;
}

function mulPoly(a: PolyMap, b: PolyMap): PolyMap {
  const out: PolyMap = new Map();
  for (const [ka, va] of a.entries()) {
    const vaMap = parseVarKey(ka);
    for (const [kb, vb] of b.entries()) {
      const vbMap = parseVarKey(kb);
      const merged: Record<string, number> = { ...vaMap };
      for (const [v, e] of Object.entries(vbMap)) {
        merged[v] = (merged[v] || 0) + e;
      }
      const key = normalizeVarKey(merged);
      const next = (out.get(key) || 0) + va * vb;
      if (Math.abs(next) < 1e-12) out.delete(key);
      else out.set(key, next);
    }
  }
  return out;
}

function formatPoly(poly: PolyMap): string {
  if (poly.size === 0) return '0';
  const entries = Array.from(poly.entries()).sort(([ka], [kb]) => {
    const da = Object.values(parseVarKey(ka)).reduce((s, x) => s + x, 0);
    const db = Object.values(parseVarKey(kb)).reduce((s, x) => s + x, 0);
    if (da !== db) return db - da;
    return ka.localeCompare(kb);
  });

  return entries
    .map(([key, coeff], idx) => {
      const neg = coeff < 0;
      const absC = Math.abs(coeff);
      const cStr = formatPlainNum(absC, 6);
      const varPretty = key
        .split('*')
        .filter(Boolean)
        .map((p) => {
          const [v, e] = p.split('^');
          return e ? `${v}^${e}` : v;
        })
        .join('');

      let term = '';
      if (!varPretty) {
        term = cStr;
      } else if (Math.abs(absC - 1) < 1e-12) {
        term = varPretty;
      } else {
        term = `${cStr}${varPretty}`;
      }

      if (idx === 0) return neg ? `-${term}` : term;
      return neg ? ` - ${term}` : ` + ${term}`;
    })
    .join('');
}

export function parseAlgebraicPolynomial(exprRaw: string): { poly: PolyMap; variables: string[] } {
  const cleaned = exprRaw.trim().replace(/−/g, '-').replace(/×/g, '*');
  if (!cleaned) throw new Error('Please enter an algebraic expression.');
  if (cleaned.includes('=')) {
    throw new Error('Expressions should not contain "=". Use the Equation Solver for equations with "=".');
  }

  type ATok =
    | { type: 'num'; val: number }
    | { type: 'var'; val: string }
    | { type: 'op'; val: string }
    | { type: 'lp' }
    | { type: 'rp' };

  const tokens: ATok[] = [];
  let i = 0;
  const varsFound = new Set<string>();

  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/\d|\./.test(ch)) {
      let s = '';
      let dots = 0;
      while (i < cleaned.length && /[\d.]/.test(cleaned[i])) {
        if (cleaned[i] === '.') dots++;
        if (dots > 1) throw new Error('Invalid decimal format in expression.');
        s += cleaned[i++];
      }
      if (s === '.') throw new Error('Invalid standalone decimal point.');
      tokens.push({ type: 'num', val: parseFloat(s) });
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      let word = '';
      while (i < cleaned.length && /[a-zA-Z]/.test(cleaned[i])) {
        word += cleaned[i++];
      }
      if (word.length > 1) {
        const lower = word.toLowerCase();
        if (['sin', 'cos', 'tan', 'log', 'ln', 'sqrt'].includes(lower)) {
          throw new Error(
            `Transcendental function "${word}()" is not supported in symbolic polynomial simplification. Use the Scientific Calculator for numerical evaluation.`
          );
        }
        // Treat multi-letter like xy as x * y
        for (const letter of word) {
          varsFound.add(letter);
          tokens.push({ type: 'var', val: letter });
        }
      } else {
        varsFound.add(word);
        tokens.push({ type: 'var', val: word });
      }
      continue;
    }
    if (ch === '(') {
      tokens.push({ type: 'lp' });
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'rp' });
      i++;
      continue;
    }
    if ('+-*/^'.includes(ch)) {
      tokens.push({ type: 'op', val: ch });
      i++;
      continue;
    }
    throw new Error(`Unsupported character "${ch}". Supported operators: +, -, *, /, ^ and parentheses.`);
  }

  // Implicit multiplication
  const expanded: ATok[] = [];
  for (const tok of tokens) {
    const prev = expanded[expanded.length - 1];
    if (prev) {
      const prevEnd = prev.type === 'num' || prev.type === 'var' || prev.type === 'rp';
      const currStart = tok.type === 'num' || tok.type === 'var' || tok.type === 'lp';
      if (prevEnd && currStart) {
        expanded.push({ type: 'op', val: '*' });
      }
    }
    expanded.push(tok);
  }

  let pos = 0;
  const peek = () => expanded[pos];
  const consume = () => expanded[pos++];

  function parseExpr(): PolyMap {
    let left = parseTerm();
    while (peek()?.type === 'op' && ((peek() as { type: 'op'; val: string }).val === '+' || (peek() as { type: 'op'; val: string }).val === '-')) {
      const op = (consume() as { type: 'op'; val: string }).val;
      const right = parseTerm();
      left = addPoly(left, right, op === '+' ? 1 : -1);
    }
    return left;
  }

  function parseTerm(): PolyMap {
    let left = parseUnary();
    while (peek()?.type === 'op' && ((peek() as { type: 'op'; val: string }).val === '*' || (peek() as { type: 'op'; val: string }).val === '/')) {
      const op = (consume() as { type: 'op'; val: string }).val;
      const right = parseUnary();
      if (op === '*') {
        left = mulPoly(left, right);
      } else {
        if (right.size === 0) throw new Error('Division by zero is undefined.');
        if (right.size > 1 || !right.has('')) {
          throw new Error('Division by variables (rational functions) is not supported in polynomial simplification.');
        }
        const divisor = right.get('')!;
        const scaled: PolyMap = new Map();
        for (const [k, v] of left.entries()) {
          scaled.set(k, v / divisor);
        }
        left = scaled;
      }
    }
    return left;
  }

  function parseUnary(): PolyMap {
    if (peek()?.type === 'op' && (peek() as { type: 'op'; val: string }).val === '-') {
      consume();
      const inner = parseUnary();
      const neg: PolyMap = new Map();
      for (const [k, v] of inner.entries()) neg.set(k, -v);
      return neg;
    }
    if (peek()?.type === 'op' && (peek() as { type: 'op'; val: string }).val === '+') {
      consume();
      return parseUnary();
    }
    return parsePow();
  }

  function parsePow(): PolyMap {
    const base = parsePrimary();
    if (peek()?.type === 'op' && (peek() as { type: 'op'; val: string }).val === '^') {
      consume();
      const expPoly = parseUnary();
      if (expPoly.size > 1 || (expPoly.size === 1 && !expPoly.has(''))) {
        throw new Error('Variable exponents are not supported in polynomial simplification.');
      }
      const exp = expPoly.get('') ?? 0;
      if (!Number.isInteger(exp) || exp < 0 || exp > 8) {
        throw new Error('Exponents must be non-negative integers up to 8.');
      }
      let res: PolyMap = new Map([['', 1]]);
      for (let k = 0; k < exp; k++) {
        res = mulPoly(res, base);
      }
      return res;
    }
    return base;
  }

  function parsePrimary(): PolyMap {
    const tok = peek();
    if (!tok) throw new Error('Unexpected end of expression.');
    if (tok.type === 'num') {
      consume();
      return tok.val === 0 ? new Map() : new Map([['', tok.val]]);
    }
    if (tok.type === 'var') {
      consume();
      return new Map([[tok.val, 1]]);
    }
    if (tok.type === 'lp') {
      consume();
      const inner = parseExpr();
      if (peek()?.type !== 'rp') throw new Error('Mismatched parentheses: missing ")".');
      consume();
      return inner;
    }
    throw new Error('Invalid algebraic syntax.');
  }

  const poly = parseExpr();
  if (pos < expanded.length) {
    throw new Error('Unexpected syntax near closing parenthesis or operator.');
  }
  return { poly, variables: Array.from(varsFound).sort() };
}

export function simplifyAlgebraExpression(
  exprRaw: string,
  evalVars?: Record<string, number>
): StandardCalcOutput {
  const { poly, variables } = parseAlgebraicPolynomial(exprRaw);
  const simplified = formatPoly(poly);

  const termCount = poly.size;
  const maxDegree = Array.from(poly.keys()).reduce((max, k) => {
    const deg = Object.values(parseVarKey(k)).reduce((s, e) => s + e, 0);
    return Math.max(max, deg);
  }, 0);

  const secondaryMetrics: { label: string; value: string }[] = [
    { label: 'Number of Terms', value: String(termCount) },
    { label: 'Polynomial Degree', value: String(maxDegree) },
    { label: 'Variables Detected', value: variables.length ? variables.join(', ') : 'Constant only' },
  ];

  const steps: CalculationStep[] = [
    { label: 'Original Expression', detail: exprRaw.trim() },
    { label: 'Expand & Distribute', detail: 'Apply distributive law to any parentheses and powers.' },
    { label: 'Combine Like Terms', detail: `Group identical variable powers and order by descending degree: ${simplified}` },
  ];

  if (evalVars && Object.keys(evalVars).length > 0 && variables.every((v) => v in evalVars)) {
    let total = 0;
    for (const [k, coeff] of poly.entries()) {
      const varMap = parseVarKey(k);
      let termVal = coeff;
      for (const [v, exp] of Object.entries(varMap)) {
        termVal *= Math.pow(evalVars[v], exp);
      }
      total += termVal;
    }
    secondaryMetrics.unshift({
      label: `Evaluated (${variables.map((v) => `${v}=${evalVars[v]}`).join(', ')})`,
      value: formatNum(total),
    });
    steps.push({
      label: 'Numerical Substitution',
      detail: `Substituting ${variables.map((v) => `${v} = ${evalVars[v]}`).join(', ')} yields ${formatNum(total)}.`,
    });
  }

  return {
    primaryLabel: 'Simplified Expression',
    primaryValue: simplified,
    secondaryMetrics,
    formulaUsed: 'Distributive Property a(b + c) = ab + ac & Combining Like Terms',
    steps,
    explanation: `After expanding parentheses and combining like terms, "${exprRaw.trim()}" simplifies to ${simplified}.`,
  };
}

export function solveLinearEquation(eqRaw: string): StandardCalcOutput {
  const parts = eqRaw.split('=');
  if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) {
    throw new Error('Please enter a valid equation containing one "=" sign (e.g., 3x + 5 = 20).');
  }
  const [lhsRaw, rhsRaw] = parts;
  const lhs = parseAlgebraicPolynomial(lhsRaw);
  const rhs = parseAlgebraicPolynomial(rhsRaw);

  const allVars = Array.from(new Set([...lhs.variables, ...rhs.variables]));
  if (allVars.length > 1) {
    throw new Error(`Multiple variables (${allVars.join(', ')}) detected. Linear Equation Solver solves equations in a single variable.`);
  }
  const v = allVars[0] || 'x';

  // Move everything to LHS: lhs - rhs = 0
  const diff = addPoly(lhs.poly, rhs.poly, -1);

  for (const key of diff.keys()) {
    if (key !== '' && key !== v) {
      throw new Error(`Non-linear term "${key}" detected. For quadratic equations (${v}²), use the Quadratic Equation Solver.`);
    }
  }

  const a = diff.get(v) || 0;
  const b = diff.get('') || 0;

  const steps: CalculationStep[] = [
    { label: 'Simplify Both Sides', detail: `${formatPoly(lhs.poly)} = ${formatPoly(rhs.poly)}` },
    { label: 'Collect Terms on Left Side', detail: `${formatPoly(diff)} = 0` },
  ];

  if (Math.abs(a) < 1e-12) {
    if (Math.abs(b) < 1e-12) {
      steps.push({ label: 'Evaluate Identity', detail: '0 = 0 holds true for every real value.' });
      return {
        primaryLabel: 'Solution Set',
        primaryValue: 'Infinitely Many Solutions',
        secondaryMetrics: [{ label: 'Equation Type', value: 'Identity (All Real Numbers)' }],
        formulaUsed: 'ax + b = 0 where a = 0 and b = 0',
        steps,
        explanation: 'Both sides are algebraically identical, so every real number satisfies the equation.',
      };
    }
    steps.push({ label: 'Evaluate Contradiction', detail: `${formatNum(b)} = 0 is false.` });
    return {
      primaryLabel: 'Solution Set',
      primaryValue: 'No Solution',
      secondaryMetrics: [{ label: 'Equation Type', value: 'Contradiction (Inconsistent)' }],
      formulaUsed: 'ax + b = 0 where a = 0 and b ≠ 0',
      steps,
      explanation: `The variable terms cancel out leaving ${formatNum(b)} = 0, which is impossible.`,
    };
  }

  const rhsConst = -b;
  const xVal = rhsConst / a;

  let exactFractionStr = formatNum(xVal);
  try {
    const fNum = decimalStringToFraction(formatPlainNum(rhsConst, 8));
    const fDen = decimalStringToFraction(formatPlainNum(a, 8));
    const exact = simplifyFraction(fNum.num * fDen.den, fNum.den * fDen.num);
    exactFractionStr = formatFractionString(exact);
  } catch {
    // keep decimal
  }

  steps.push(
    { label: `Isolate ${v} Term`, detail: `${formatPlainNum(a)}${v} = ${formatPlainNum(rhsConst)}` },
    { label: `Divide by Coefficient (${formatPlainNum(a)})`, detail: `${v} = ${formatPlainNum(rhsConst)} ÷ ${formatPlainNum(a)} = ${formatNum(xVal)}` }
  );

  return {
    primaryLabel: `Solution for ${v}`,
    primaryValue: `${v} = ${formatNum(xVal)}`,
    secondaryMetrics: [
      { label: 'Exact Fraction Form', value: exactFractionStr },
      { label: 'Decimal Form', value: formatNum(xVal, 6) },
    ],
    formulaUsed: `ax + b = 0 ⇒ x = −b / a`,
    steps,
    explanation: `Isolating ${v} gives ${v} = ${formatNum(xVal)}${exactFractionStr !== formatNum(xVal) ? ` (exact fraction: ${exactFractionStr})` : ''}.`,
  };
}

// ============================================================================
// 5. QUADRATIC EQUATION SOLVER
// ============================================================================

export function solveQuadraticEquation(aRaw: string, bRaw: string, cRaw: string): StandardCalcOutput {
  const a = parseStrictNumber(aRaw);
  const b = parseStrictNumber(bRaw);
  const c = parseStrictNumber(cRaw);
  if (a === null || b === null || c === null) {
    throw new Error('Please enter valid numbers for coefficients a, b, and c.');
  }

  if (a === 0) {
    if (b === 0) {
      throw new Error('When both a = 0 and b = 0, the expression is a constant and has no variable x to solve.');
    }
    const x = -c / b;
    return {
      primaryLabel: 'Linear Fallback (a = 0)',
      primaryValue: `x = ${formatNum(x)}`,
      secondaryMetrics: [
        { label: 'Equation Type', value: 'Linear (a = 0)' },
      ],
      formulaUsed: 'bx + c = 0 ⇒ x = −c / b',
      steps: [
        { label: 'Linear Reduction', detail: `Since a = 0, the equation reduces to ${formatNum(b)}x + (${formatNum(c)}) = 0.` },
        { label: 'Solve for x', detail: `x = −(${formatNum(c)}) / ${formatNum(b)} = ${formatNum(x)}` },
      ],
      explanation: `Because a = 0, this is a linear equation with one solution: x = ${formatNum(x)}.`,
    };
  }

  const discriminant = b * b - 4 * a * c;
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;

  const steps: CalculationStep[] = [
    { label: 'Quadratic Equation', detail: `${formatNum(a)}x² + (${formatNum(b)})x + (${formatNum(c)}) = 0` },
    { label: 'Compute Discriminant (Δ)', detail: `Δ = b² − 4ac = (${formatNum(b)})² − 4(${formatNum(a)})(${formatNum(c)}) = ${formatNum(discriminant)}` },
  ];

  if (discriminant > 0) {
    const sqrtD = Math.sqrt(discriminant);
    const x1 = (-b + sqrtD) / (2 * a);
    const x2 = (-b - sqrtD) / (2 * a);
    steps.push(
      { label: 'Nature of Roots', detail: 'Δ > 0 ⇒ Two distinct real roots' },
      { label: 'Apply Quadratic Formula', detail: `x = (−(${formatNum(b)}) ± √${formatNum(discriminant)}) / (2 × ${formatNum(a)})` },
      { label: 'Compute x₁ and x₂', detail: `x₁ = ${formatNum(x1)}, x₂ = ${formatNum(x2)}` }
    );
    return {
      primaryLabel: 'Two Distinct Real Roots',
      primaryValue: `x₁ = ${formatNum(x1)},  x₂ = ${formatNum(x2)}`,
      secondaryMetrics: [
        { label: 'Discriminant (Δ)', value: `${formatNum(discriminant)} (Δ > 0)` },
        { label: 'Root Type', value: '2 Real Roots' },
        { label: 'Vertex (h, k)', value: `(${formatNum(vertexX)}, ${formatNum(vertexY)})` },
        { label: 'Sum / Product of Roots', value: `${formatNum(-b / a)} / ${formatNum(c / a)}` },
      ],
      formulaUsed: 'x = (−b ± √(b² − 4ac)) / 2a',
      steps,
      explanation: `Because the discriminant Δ = ${formatNum(discriminant)} is positive, the parabola crosses the x-axis twice at x₁ = ${formatNum(x1)} and x₂ = ${formatNum(x2)}.`,
    };
  }

  if (Math.abs(discriminant) < 1e-12) {
    const x = -b / (2 * a);
    steps.push(
      { label: 'Nature of Roots', detail: 'Δ = 0 ⇒ One repeated real root' },
      { label: 'Apply Quadratic Formula', detail: `x = −(${formatNum(b)}) / (2 × ${formatNum(a)}) = ${formatNum(x)}` }
    );
    return {
      primaryLabel: 'One Repeated Real Root',
      primaryValue: `x = ${formatNum(x)}`,
      secondaryMetrics: [
        { label: 'Discriminant (Δ)', value: '0 (Δ = 0)' },
        { label: 'Root Type', value: 'Repeated Real Root' },
        { label: 'Vertex (h, k)', value: `(${formatNum(vertexX)}, 0)` },
      ],
      formulaUsed: 'x = −b / 2a (when Δ = 0)',
      steps,
      explanation: `Because Δ = 0, the quadratic has a single repeated real root at its vertex x = ${formatNum(x)}.`,
    };
  }

  // Complex conjugate roots
  const realPart = -b / (2 * a);
  const imagPart = Math.sqrt(-discriminant) / Math.abs(2 * a);
  const realStr = formatNum(realPart);
  const imagStr = formatNum(imagPart);
  const root1 = Math.abs(realPart) < 1e-12 ? `${imagStr}i` : `${realStr} + ${imagStr}i`;
  const root2 = Math.abs(realPart) < 1e-12 ? `−${imagStr}i` : `${realStr} − ${imagStr}i`;

  steps.push(
    { label: 'Nature of Roots', detail: 'Δ < 0 ⇒ Two complex conjugate roots' },
    { label: 'Separate Real & Imaginary Parts', detail: `−b/(2a) = ${realStr}, √|Δ|/(2a) = ${imagStr}i` },
    { label: 'Complex Conjugate Roots', detail: `x₁ = ${root1}, x₂ = ${root2}` }
  );

  return {
    primaryLabel: 'Two Complex Conjugate Roots',
    primaryValue: `x₁ = ${root1},  x₂ = ${root2}`,
    secondaryMetrics: [
      { label: 'Discriminant (Δ)', value: `${formatNum(discriminant)} (Δ < 0)` },
      { label: 'Root Type', value: 'Complex Conjugates' },
      { label: 'Vertex (h, k)', value: `(${formatNum(vertexX)}, ${formatNum(vertexY)})` },
    ],
    formulaUsed: 'x = (−b / 2a) ± (√|b² − 4ac| / 2a)i',
    steps,
    explanation: `Because Δ = ${formatNum(discriminant)} is negative, the equation has no real x-intercepts and produces two complex conjugate roots: ${root1} and ${root2}.`,
  };
}

// ============================================================================
// 6. NUMBER THEORY: LCM, HCF/GCD, PRIME CHECKER, FACTORIZATION
// ============================================================================

export function parseIntegerList(raw: string): number[] {
  const parts = raw
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length < 2) {
    throw new Error('Please enter at least 2 integers separated by commas or spaces.');
  }
  const nums: number[] = [];
  for (const p of parts) {
    const val = parseStrictInteger(p);
    if (val === null) throw new Error(`"${p}" is not a valid integer.`);
    nums.push(val);
  }
  return nums;
}

function getPrimeFactorsMap(n: number): Map<number, number> {
  const map = new Map<number, number>();
  let num = Math.abs(n);
  let d = 2;
  while (d * d <= num) {
    while (num % d === 0) {
      map.set(d, (map.get(d) || 0) + 1);
      num = Math.floor(num / d);
    }
    d = d === 2 ? 3 : d + 2;
  }
  if (num > 1) map.set(num, (map.get(num) || 0) + 1);
  return map;
}

function formatPrimeFactorMap(map: Map<number, number>): string {
  if (map.size === 0) return '1';
  const sup: Record<string, string> = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  };
  const toSup = (e: number) => String(e).split('').map((c) => sup[c] || c).join('');
  return Array.from(map.entries())
    .sort(([a], [b]) => a - b)
    .map(([p, e]) => (e === 1 ? `${p}` : `${p}${toSup(e)}`))
    .join(' × ');
}

export function calculateLCM(raw: string): StandardCalcOutput {
  const nums = parseIntegerList(raw);
  if (nums.some((n) => n === 0)) {
    throw new Error('LCM involving 0 is 0 by definition, or undefined in prime factorization. Enter non-zero integers.');
  }
  const absNums = nums.map((n) => BigInt(Math.abs(n)));
  let current = absNums[0];
  const steps: CalculationStep[] = nums.map((n) => ({
    label: `Prime Factorization of ${Math.abs(n)}`,
    detail: formatPrimeFactorMap(getPrimeFactorsMap(Math.abs(n))),
  }));

  for (let i = 1; i < absNums.length; i++) {
    const nextLcm = lcmBigInt(current, absNums[i]);
    steps.push({
      label: `Combine Step ${i}`,
      detail: `LCM(${current.toString()}, ${absNums[i].toString()}) = ${nextLcm.toString()}`,
    });
    current = nextLcm;
  }

  let gcdAll = absNums[0];
  for (let i = 1; i < absNums.length; i++) gcdAll = gcdBigInt(gcdAll, absNums[i]);

  return {
    primaryLabel: `LCM(${nums.join(', ')})`,
    primaryValue: current.toString(),
    secondaryMetrics: [
      { label: 'Numbers Count', value: String(nums.length) },
      { label: 'HCF / GCD', value: gcdAll.toString() },
    ],
    formulaUsed: 'LCM(a, b) = |a × b| / GCD(a, b)',
    steps,
    explanation: `The Least Common Multiple of ${nums.join(', ')} is ${current.toString()}, which is the smallest positive integer divisible by every number in the list.`,
  };
}

export function calculateHCF(raw: string): StandardCalcOutput {
  const nums = parseIntegerList(raw);
  if (nums.every((n) => n === 0)) {
    throw new Error('GCD(0, 0) is undefined. Enter at least one non-zero integer.');
  }
  const absNums = nums.map((n) => BigInt(Math.abs(n)));
  let current = absNums[0];
  const steps: CalculationStep[] = [];

  for (let i = 1; i < absNums.length; i++) {
    let x = current;
    let y = absNums[i];
    const euclidLogs: string[] = [];
    while (y !== 0n) {
      const q = x / y;
      const r = x % y;
      euclidLogs.push(`${x} = ${y} × ${q} + ${r}`);
      x = y;
      y = r;
    }
    steps.push({
      label: `Euclidean Steps (${current} & ${absNums[i]})`,
      detail: euclidLogs.join(' → ') + ` ⇒ GCD = ${x}`,
    });
    current = x;
  }

  let lcmAll = absNums[0];
  let hasZero = absNums.some((x) => x === 0n);
  if (!hasZero) {
    for (let i = 1; i < absNums.length; i++) lcmAll = lcmBigInt(lcmAll, absNums[i]);
  }

  return {
    primaryLabel: `HCF / GCD(${nums.join(', ')})`,
    primaryValue: current.toString(),
    secondaryMetrics: [
      { label: 'Coprime Status', value: current === 1n ? 'Yes (Mutually Coprime)' : 'No (Common Factor > 1)' },
      ...(!hasZero ? [{ label: 'LCM', value: lcmAll.toString() }] : []),
    ],
    formulaUsed: 'Euclidean Algorithm: GCD(a, b) = GCD(b, a mod b)',
    steps,
    explanation: `The Highest Common Factor (Greatest Common Divisor) of ${nums.join(', ')} is ${current.toString()}.`,
  };
}

export function checkPrimeNumber(raw: string): StandardCalcOutput {
  const n = parseStrictInteger(raw);
  if (n === null) throw new Error('Please enter a valid integer.');
  if (Math.abs(n) > 1e12) throw new Error('Maximum supported integer magnitude is 1,000,000,000,000.');

  if (n <= 1) {
    return {
      primaryLabel: `Primality Check for ${n}`,
      primaryValue: 'Neither Prime nor Composite',
      secondaryMetrics: [{ label: 'Classification', value: n < 0 ? 'Negative Integer' : n === 0 ? 'Zero' : 'Unit (1)' }],
      formulaUsed: 'A prime number must be an integer greater than 1 with exactly two positive divisors.',
      steps: [
        { label: 'Definition Check', detail: `${n} ≤ 1, so by definition it has fewer than two distinct positive divisors (1 and itself).` },
      ],
      explanation: `${n} is neither prime nor composite because prime numbers are strictly defined for integers greater than 1.`,
    };
  }

  const limit = Math.floor(Math.sqrt(n));
  let smallestFactor: number | null = null;
  if (n === 2 || n === 3) {
    smallestFactor = null;
  } else if (n % 2 === 0) {
    smallestFactor = 2;
  } else if (n % 3 === 0) {
    smallestFactor = 3;
  } else {
    for (let d = 5; d <= limit; d += 6) {
      if (n % d === 0) {
        smallestFactor = d;
        break;
      }
      if (n % (d + 2) === 0) {
        smallestFactor = d + 2;
        break;
      }
    }
  }

  const isPrime = smallestFactor === null;
  const factorsMap = getPrimeFactorsMap(n);

  return {
    primaryLabel: `Primality of ${n}`,
    primaryValue: isPrime ? `${n} is a Prime Number` : `${n} is a Composite Number`,
    secondaryMetrics: [
      { label: 'Square Root Limit (⌊√n⌋)', value: String(limit) },
      { label: 'Smallest Prime Factor', value: String(smallestFactor ?? n) },
      { label: 'Prime Factorization', value: formatPrimeFactorMap(factorsMap) },
    ],
    formulaUsed: 'Trial Division up to √n',
    steps: [
      { label: 'Compute Check Bound', detail: `√${n} ≈ ${formatNum(Math.sqrt(n), 4)}, so we only test prime divisors up to ${limit}.` },
      isPrime
        ? { label: 'Divisibility Result', detail: `No integer between 2 and ${limit} divides ${n} evenly.` }
        : { label: 'Divisor Found', detail: `${n} = ${smallestFactor} × ${n / smallestFactor!}, so ${smallestFactor} divides ${n} evenly.` },
    ],
    explanation: isPrime
      ? `${n} has no divisors other than 1 and ${n}, confirming it is prime.`
      : `${n} is composite because it can be divided evenly by ${smallestFactor} (${n} = ${smallestFactor} × ${n / smallestFactor!}).`,
  };
}

export function factorizeInteger(raw: string): StandardCalcOutput {
  const n = parseStrictInteger(raw);
  if (n === null || n < 2) {
    throw new Error('Please enter a positive integer greater than or equal to 2.');
  }
  if (n > 1e11) {
    throw new Error('Maximum supported integer for full divisor enumeration is 100,000,000,000.');
  }

  const map = getPrimeFactorsMap(n);
  const steps: CalculationStep[] = [];
  let rem = n;
  for (const [p, exp] of Array.from(map.entries()).sort(([a], [b]) => a - b)) {
    for (let k = 0; k < exp; k++) {
      steps.push({
        label: `Divide by ${p}`,
        detail: `${rem} ÷ ${p} = ${rem / p}`,
      });
      rem = rem / p;
    }
  }

  const expandedList: number[] = [];
  for (const [p, exp] of Array.from(map.entries()).sort(([a], [b]) => a - b)) {
    for (let k = 0; k < exp; k++) expandedList.push(p);
  }

  // Generate all positive divisors
  let divisors = [1];
  for (const [p, exp] of map.entries()) {
    const nextDivs: number[] = [];
    let pPow = 1;
    for (let e = 0; e <= exp; e++) {
      for (const d of divisors) nextDivs.push(d * pPow);
      pPow *= p;
    }
    divisors = nextDivs;
  }
  divisors.sort((a, b) => a - b);
  const divisorSum = divisors.reduce((acc, d) => acc + d, 0);

  return {
    primaryLabel: `Prime Factorization of ${n}`,
    primaryValue: formatPrimeFactorMap(map),
    secondaryMetrics: [
      { label: 'Expanded Product', value: expandedList.join(' × ') },
      { label: 'Total Positive Divisors', value: String(divisors.length) },
      { label: 'Sum of Divisors', value: formatNum(divisorSum) },
      {
        label: 'All Divisors',
        value: divisors.length <= 24 ? divisors.join(', ') : `${divisors.slice(0, 18).join(', ')}, ... (${divisors.length} total)`,
      },
    ],
    formulaUsed: 'Fundamental Theorem of Arithmetic: n = p₁^e₁ × p₂^e₂ × ...',
    steps,
    explanation: `Every integer greater than 1 has a unique prime factorization. ${n} factors into ${formatPrimeFactorMap(map)}.`,
  };
}

// ============================================================================
// 7. AVERAGE, RATIO & PROPORTION, PROFIT & LOSS, INTEREST
// ============================================================================

export function calculateAverageStats(raw: string): StandardCalcOutput {
  const parts = raw
    .split(/[\s,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length === 0) throw new Error('Please enter at least one number.');
  const nums: number[] = [];
  for (const p of parts) {
    const val = parseStrictNumber(p);
    if (val === null) throw new Error(`"${p}" is not a valid number.`);
    nums.push(val);
  }

  const count = nums.length;
  const sum = nums.reduce((acc, x) => acc + x, 0);
  const mean = sum / count;
  const sorted = [...nums].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[count - 1];
  const range = max - min;
  const median = count % 2 === 1 ? sorted[(count - 1) / 2] : (sorted[count / 2 - 1] + sorted[count / 2]) / 2;

  const freq = new Map<number, number>();
  for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
  const maxFreq = Math.max(...freq.values());
  const modes = maxFreq > 1 ? Array.from(freq.entries()).filter(([, c]) => c === maxFreq).map(([v]) => formatNum(v)) : [];

  return {
    primaryLabel: 'Arithmetic Mean (Average)',
    primaryValue: formatNum(mean),
    secondaryMetrics: [
      { label: 'Count (n)', value: String(count) },
      { label: 'Sum (Σx)', value: formatNum(sum) },
      { label: 'Minimum', value: formatNum(min) },
      { label: 'Maximum', value: formatNum(max) },
      { label: 'Median', value: formatNum(median) },
      { label: 'Range', value: formatNum(range) },
      { label: 'Mode', value: modes.length ? modes.join(', ') : 'None (all unique)' },
    ],
    formulaUsed: 'Mean = (x₁ + x₂ + ... + xₙ) / n',
    steps: [
      { label: 'Sum All Values', detail: `Sum = ${formatNum(sum)} across ${count} values` },
      { label: 'Divide by Count', detail: `${formatNum(sum)} ÷ ${count} = ${formatNum(mean)}` },
      { label: 'Sorted Order', detail: sorted.slice(0, 12).map((x) => formatNum(x)).join(', ') + (sorted.length > 12 ? ', ...' : '') },
    ],
    explanation: `The arithmetic mean of the ${count} numbers is ${formatNum(mean)}, with a sum of ${formatNum(sum)} ranging from ${formatNum(min)} to ${formatNum(max)}.`,
  };
}

export function calculateRatioAndProportion(
  mode: 'simplify' | 'proportion',
  aRaw: string,
  bRaw: string,
  cRaw: string,
  dRaw: string
): StandardCalcOutput {
  if (mode === 'simplify') {
    if (!aRaw.trim() || !bRaw.trim()) throw new Error('Enter both terms A and B to simplify the ratio.');
    const fA = decimalStringToFraction(aRaw);
    const fB = decimalStringToFraction(bRaw);
    if (fB.num === 0n) throw new Error('Second term B cannot be 0.');
    if (fA.num === 0n) {
      return {
        primaryLabel: `Simplified Ratio (${aRaw} : ${bRaw})`,
        primaryValue: '0 : 1',
        secondaryMetrics: [{ label: 'Fraction Form', value: '0' }],
        formulaUsed: 'A : B = (A ÷ GCD) : (B ÷ GCD)',
        steps: [{ label: 'Zero First Term', detail: '0 : B simplifies directly to 0 : 1.' }],
        explanation: `Since the first term is 0, the simplified ratio is 0 : 1.`,
      };
    }
    const commonDen = lcmBigInt(fA.den, fB.den);
    const intA = fA.num * (commonDen / fA.den);
    const intB = fB.num * (commonDen / fB.den);
    const g = gcdBigInt(intA, intB);
    let simA = intA / g;
    let simB = intB / g;
    if (simB < 0n) {
      simA = -simA;
      simB = -simB;
    }
    const total = Number(simA + simB);
    return {
      primaryLabel: `Simplified Ratio (${aRaw} : ${bRaw})`,
      primaryValue: `${simA.toString()} : ${simB.toString()}`,
      secondaryMetrics: [
        { label: 'Fraction (A/B)', value: `${simA}/${simB}` },
        { label: 'Decimal Ratio', value: formatNum(Number(simA) / Number(simB)) },
        { label: 'Percentage Share', value: total !== 0 ? `${formatNum((Number(simA) / total) * 100, 2)}% : ${formatNum((Number(simB) / total) * 100, 2)}%` : 'N/A' },
      ],
      formulaUsed: 'A : B = (A ÷ GCD(A, B)) : (B ÷ GCD(A, B))',
      steps: [
        { label: 'Scale to Integers', detail: `${intA.toString()} : ${intB.toString()}` },
        { label: 'Divide by GCD', detail: `GCD = ${g.toString()} ⇒ ${simA.toString()} : ${simB.toString()}` },
      ],
      explanation: `Dividing both parts of the ratio by ${g.toString()} yields the simplest integer form ${simA.toString()} : ${simB.toString()}.`,
    };
  }

  // Proportion A : B = C : D (leave exactly one field blank to solve for it)
  const fields = [
    { name: 'A', val: aRaw.trim() ? parseStrictNumber(aRaw) : null, raw: aRaw.trim() },
    { name: 'B', val: bRaw.trim() ? parseStrictNumber(bRaw) : null, raw: bRaw.trim() },
    { name: 'C', val: cRaw.trim() ? parseStrictNumber(cRaw) : null, raw: cRaw.trim() },
    { name: 'D', val: dRaw.trim() ? parseStrictNumber(dRaw) : null, raw: dRaw.trim() },
  ];

  for (const f of fields) {
    if (f.raw !== '' && f.val === null) {
      throw new Error(`Value for ${f.name} ("${f.raw}") is not a valid number.`);
    }
  }
  const blanks = fields.filter((f) => f.raw === '');
  if (blanks.length !== 1) {
    throw new Error('Leave exactly ONE field blank (A, B, C, or D) to solve the proportion.');
  }

  const target = blanks[0].name;
  const A = fields[0].val;
  const B = fields[1].val;
  const C = fields[2].val;
  const D = fields[3].val;

  let solved = 0;
  let formula = '';
  let stepDetail = '';

  if (target === 'A') {
    if (D === 0) throw new Error('Division by zero: D cannot be 0 when solving for A.');
    solved = (B! * C!) / D!;
    formula = 'A = (B × C) / D';
    stepDetail = `A = (${formatNum(B!)} × ${formatNum(C!)}) ÷ ${formatNum(D!)} = ${formatNum(solved)}`;
  } else if (target === 'B') {
    if (C === 0) throw new Error('Division by zero: C cannot be 0 when solving for B.');
    solved = (A! * D!) / C!;
    formula = 'B = (A × D) / C';
    stepDetail = `B = (${formatNum(A!)} × ${formatNum(D!)}) ÷ ${formatNum(C!)} = ${formatNum(solved)}`;
  } else if (target === 'C') {
    if (B === 0) throw new Error('Division by zero: B cannot be 0 when solving for C.');
    solved = (A! * D!) / B!;
    formula = 'C = (A × D) / B';
    stepDetail = `C = (${formatNum(A!)} × ${formatNum(D!)}) ÷ ${formatNum(B!)} = ${formatNum(solved)}`;
  } else {
    if (A === 0) throw new Error('Division by zero: A cannot be 0 when solving for D.');
    solved = (B! * C!) / A!;
    formula = 'D = (B × C) / A';
    stepDetail = `D = (${formatNum(B!)} × ${formatNum(C!)}) ÷ ${formatNum(A!)} = ${formatNum(solved)}`;
  }

  return {
    primaryLabel: `Missing Value (${target})`,
    primaryValue: `${target} = ${formatNum(solved)}`,
    secondaryMetrics: [
      {
        label: 'Complete Proportion',
        value: `${target === 'A' ? formatNum(solved) : formatNum(A!)} : ${target === 'B' ? formatNum(solved) : formatNum(B!)} = ${target === 'C' ? formatNum(solved) : formatNum(C!)} : ${target === 'D' ? formatNum(solved) : formatNum(D!)}`,
      },
    ],
    formulaUsed: `Cross Multiplication: A × D = B × C ⇒ ${formula}`,
    steps: [
      { label: 'Set Up Cross Product', detail: 'A × D = B × C' },
      { label: `Solve for ${target}`, detail: stepDetail },
    ],
    explanation: `Using cross-multiplication on the proportion A : B = C : D, the unknown term ${target} equals ${formatNum(solved)}.`,
  };
}

export function calculateProfitAndLoss(
  mode: 'cp-sp' | 'find-sp' | 'find-cp',
  val1Raw: string,
  val2Raw: string,
  direction: 'profit' | 'loss',
  currency: string
): StandardCalcOutput {
  const v1 = parseStrictNumber(val1Raw);
  const v2 = parseStrictNumber(val2Raw);
  if (v1 === null || v2 === null) throw new Error('Please enter valid numbers in both fields.');
  if (v1 < 0) throw new Error('Price cannot be negative.');

  if (mode === 'cp-sp') {
    if (v2 < 0) throw new Error('Selling price cannot be negative.');
    if (v1 === 0 && v2 > 0) throw new Error('Cost price cannot be 0 when calculating profit percentage.');
    const diff = v2 - v1;
    const isProfit = diff > 0;
    const isBreakEven = Math.abs(diff) < 1e-12;
    const pct = v1 !== 0 ? (Math.abs(diff) / v1) * 100 : 0;
    const marginPct = v2 !== 0 ? (diff / v2) * 100 : 0;

    return {
      primaryLabel: isBreakEven ? 'Break-Even' : isProfit ? 'Net Profit' : 'Net Loss',
      primaryValue: isBreakEven
        ? `${currency}0 (0% Gain/Loss)`
        : `${currency}${formatNum(Math.abs(diff), 2)} (${formatNum(pct, 2)}%)`,
      secondaryMetrics: [
        { label: 'Cost Price (CP)', value: `${currency}${formatNum(v1, 2)}` },
        { label: 'Selling Price (SP)', value: `${currency}${formatNum(v2, 2)}` },
        { label: isProfit ? 'Profit %' : 'Loss %', value: `${formatNum(pct, 2)}%` },
        { label: 'Margin on SP', value: `${formatNum(marginPct, 2)}%` },
      ],
      formulaUsed: isProfit ? 'Profit % = ((SP − CP) / CP) × 100' : 'Loss % = ((CP − SP) / CP) × 100',
      steps: [
        { label: 'Calculate Difference', detail: `SP − CP = ${currency}${formatNum(v2, 2)} − ${currency}${formatNum(v1, 2)} = ${currency}${formatNum(diff, 2)}` },
        { label: 'Compute Percentage on CP', detail: `(${formatNum(Math.abs(diff), 2)} ÷ ${formatNum(v1, 2)}) × 100 = ${formatNum(pct, 2)}%` },
      ],
      explanation: isBreakEven
        ? 'Selling price equals cost price, resulting in neither profit nor loss.'
        : `At a cost price of ${currency}${formatNum(v1, 2)} and selling price of ${currency}${formatNum(v2, 2)}, there is a ${isProfit ? 'profit' : 'loss'} of ${currency}${formatNum(Math.abs(diff), 2)} (${formatNum(pct, 2)}%).`,
    };
  }

  if (v2 < 0) throw new Error('Percentage rate cannot be negative.');

  if (mode === 'find-sp') {
    const sp = direction === 'profit' ? v1 * (1 + v2 / 100) : v1 * (1 - v2 / 100);
    if (sp < 0) throw new Error('Loss percentage cannot exceed 100% of cost price.');
    const amount = Math.abs(sp - v1);
    return {
      primaryLabel: 'Selling Price (SP)',
      primaryValue: `${currency}${formatNum(sp, 2)}`,
      secondaryMetrics: [
        { label: 'Cost Price (CP)', value: `${currency}${formatNum(v1, 2)}` },
        { label: direction === 'profit' ? 'Profit Amount' : 'Loss Amount', value: `${currency}${formatNum(amount, 2)}` },
      ],
      formulaUsed: direction === 'profit' ? 'SP = CP × (1 + Profit% / 100)' : 'SP = CP × (1 − Loss% / 100)',
      steps: [
        { label: 'Compute Multiplier', detail: `1 ${direction === 'profit' ? '+' : '−'} (${formatNum(v2)} ÷ 100) = ${formatNum(direction === 'profit' ? 1 + v2 / 100 : 1 - v2 / 100, 4)}` },
        { label: 'Multiply by Cost Price', detail: `${currency}${formatNum(v1, 2)} × ${formatNum(direction === 'profit' ? 1 + v2 / 100 : 1 - v2 / 100, 4)} = ${currency}${formatNum(sp, 2)}` },
      ],
      explanation: `With a ${direction} of ${formatNum(v2)}% on a cost price of ${currency}${formatNum(v1, 2)}, the selling price is ${currency}${formatNum(sp, 2)}.`,
    };
  }

  // find-cp
  const denom = direction === 'profit' ? 1 + v2 / 100 : 1 - v2 / 100;
  if (denom <= 0) throw new Error('For a loss, the percentage must be strictly less than 100%.');
  const cp = v1 / denom;
  const amount = Math.abs(v1 - cp);
  return {
    primaryLabel: 'Cost Price (CP)',
    primaryValue: `${currency}${formatNum(cp, 2)}`,
    secondaryMetrics: [
      { label: 'Selling Price (SP)', value: `${currency}${formatNum(v1, 2)}` },
      { label: direction === 'profit' ? 'Profit Amount' : 'Loss Amount', value: `${currency}${formatNum(amount, 2)}` },
    ],
    formulaUsed: direction === 'profit' ? 'CP = SP / (1 + Profit% / 100)' : 'CP = SP / (1 − Loss% / 100)',
    steps: [
      { label: 'Compute Divisor', detail: `1 ${direction === 'profit' ? '+' : '−'} (${formatNum(v2)} ÷ 100) = ${formatNum(denom, 4)}` },
      { label: 'Divide Selling Price', detail: `${currency}${formatNum(v1, 2)} ÷ ${formatNum(denom, 4)} = ${currency}${formatNum(cp, 2)}` },
    ],
    explanation: `Working backward from a selling price of ${currency}${formatNum(v1, 2)} at ${formatNum(v2)}% ${direction}, the original cost price was ${currency}${formatNum(cp, 2)}.`,
  };
}

export function calculateInterest(
  type: 'simple' | 'compound',
  pRaw: string,
  rRaw: string,
  tRaw: string,
  timeUnit: 'years' | 'months' | 'days',
  compoundingFreq: number,
  currency: string
): StandardCalcOutput {
  const P = parseStrictNumber(pRaw);
  const R = parseStrictNumber(rRaw);
  const T = parseStrictNumber(tRaw);
  if (P === null || R === null || T === null) throw new Error('Please enter valid numbers for principal, rate, and time.');
  if (P < 0 || R < 0 || T < 0) throw new Error('Principal, rate, and time must be non-negative.');

  const years = timeUnit === 'years' ? T : timeUnit === 'months' ? T / 12 : T / 365;
  const r = R / 100;

  if (type === 'simple') {
    const si = P * r * years;
    const total = P + si;
    return {
      primaryLabel: 'Simple Interest & Total Amount',
      primaryValue: `${currency}${formatNum(total, 2)}`,
      secondaryMetrics: [
        { label: 'Principal (P)', value: `${currency}${formatNum(P, 2)}` },
        { label: 'Simple Interest (SI)', value: `${currency}${formatNum(si, 2)}` },
        { label: 'Time in Years', value: `${formatNum(years, 4)} yrs` },
      ],
      formulaUsed: 'SI = (P × R × T) / 100,  Total = P + SI',
      steps: [
        { label: 'Convert Time to Years', detail: `${formatNum(T)} ${timeUnit} = ${formatNum(years, 4)} years` },
        { label: 'Calculate Simple Interest', detail: `(${formatNum(P)} × ${formatNum(R)} × ${formatNum(years, 4)}) ÷ 100 = ${currency}${formatNum(si, 2)}` },
        { label: 'Add Principal', detail: `${currency}${formatNum(P, 2)} + ${currency}${formatNum(si, 2)} = ${currency}${formatNum(total, 2)}` },
      ],
      explanation: `At ${formatNum(R)}% annual simple interest over ${formatNum(years, 4)} years, ${currency}${formatNum(P, 2)} earns ${currency}${formatNum(si, 2)} in interest for a total of ${currency}${formatNum(total, 2)}.`,
    };
  }

  const n = compoundingFreq;
  const total = P * Math.pow(1 + r / n, n * years);
  const ci = total - P;
  const siCompare = P * r * years;
  const effectiveAnnualRate = (Math.pow(1 + r / n, n) - 1) * 100;

  return {
    primaryLabel: 'Compound Total Amount',
    primaryValue: `${currency}${formatNum(total, 2)}`,
    secondaryMetrics: [
      { label: 'Compound Interest (CI)', value: `${currency}${formatNum(ci, 2)}` },
      { label: 'Principal (P)', value: `${currency}${formatNum(P, 2)}` },
      { label: 'Effective Annual Rate', value: `${formatNum(effectiveAnnualRate, 3)}%` },
      { label: 'Extra vs Simple Interest', value: `+${currency}${formatNum(ci - siCompare, 2)}` },
    ],
    formulaUsed: 'A = P × (1 + r / n)^(n × t),  CI = A − P',
    steps: [
      { label: 'Rate per Period', detail: `r / n = ${formatNum(r, 4)} / ${n} = ${formatNum(r / n, 6)}` },
      { label: 'Total Compounding Periods', detail: `n × t = ${n} × ${formatNum(years, 4)} = ${formatNum(n * years, 4)}` },
      { label: 'Compute Total Amount', detail: `${currency}${formatNum(P, 2)} × (1 + ${formatNum(r / n, 6)})^${formatNum(n * years, 4)} = ${currency}${formatNum(total, 2)}` },
      { label: 'Subtract Principal', detail: `CI = ${currency}${formatNum(total, 2)} − ${currency}${formatNum(P, 2)} = ${currency}${formatNum(ci, 2)}` },
    ],
    explanation: `Compounded ${n} time(s) per year at ${formatNum(R)}% over ${formatNum(years, 4)} years, ${currency}${formatNum(P, 2)} grows to ${currency}${formatNum(total, 2)} (${currency}${formatNum(ci, 2)} interest earned).`,
  };
}

// ============================================================================
// 8. AREA & PERIMETER, VOLUME, AND GEOMETRY CALCULATORS
// ============================================================================

export type Shape2D = 'square' | 'rectangle' | 'triangle-bh' | 'triangle-sss' | 'circle' | 'trapezoid' | 'parallelogram';

export function calculateAreaAndPerimeter(
  shape: Shape2D,
  inputs: number[],
  unit: string
): StandardCalcOutput {
  if (inputs.some((x) => !Number.isFinite(x) || x <= 0)) {
    throw new Error('All geometric dimensions must be positive numbers greater than 0.');
  }
  const u2 = `${unit}²`;

  switch (shape) {
    case 'square': {
      const [s] = inputs;
      const area = s * s;
      const perim = 4 * s;
      const diag = s * Math.SQRT2;
      return {
        primaryLabel: 'Square Area & Perimeter',
        primaryValue: `Area = ${formatNum(area)} ${u2}`,
        secondaryMetrics: [
          { label: 'Perimeter', value: `${formatNum(perim)} ${unit}` },
          { label: 'Diagonal', value: `${formatNum(diag)} ${unit}` },
        ],
        formulaUsed: 'Area = s²,  Perimeter = 4s',
        steps: [
          { label: 'Area', detail: `${formatNum(s)}² = ${formatNum(area)} ${u2}` },
          { label: 'Perimeter', detail: `4 × ${formatNum(s)} = ${formatNum(perim)} ${unit}` },
        ],
        explanation: `A square with side ${formatNum(s)} ${unit} has an area of ${formatNum(area)} ${u2} and a perimeter of ${formatNum(perim)} ${unit}.`,
      };
    }
    case 'rectangle': {
      const [l, w] = inputs;
      const area = l * w;
      const perim = 2 * (l + w);
      const diag = Math.hypot(l, w);
      return {
        primaryLabel: 'Rectangle Area & Perimeter',
        primaryValue: `Area = ${formatNum(area)} ${u2}`,
        secondaryMetrics: [
          { label: 'Perimeter', value: `${formatNum(perim)} ${unit}` },
          { label: 'Diagonal', value: `${formatNum(diag)} ${unit}` },
        ],
        formulaUsed: 'Area = l × w,  Perimeter = 2(l + w)',
        steps: [
          { label: 'Area', detail: `${formatNum(l)} × ${formatNum(w)} = ${formatNum(area)} ${u2}` },
          { label: 'Perimeter', detail: `2 × (${formatNum(l)} + ${formatNum(w)}) = ${formatNum(perim)} ${unit}` },
        ],
        explanation: `A ${formatNum(l)} × ${formatNum(w)} ${unit} rectangle has area ${formatNum(area)} ${u2} and perimeter ${formatNum(perim)} ${unit}.`,
      };
    }
    case 'triangle-bh': {
      const [b, h] = inputs;
      const area = 0.5 * b * h;
      return {
        primaryLabel: 'Triangle Area',
        primaryValue: `Area = ${formatNum(area)} ${u2}`,
        secondaryMetrics: [{ label: 'Note', value: 'Use 3-Side mode for exact perimeter' }],
        formulaUsed: 'Area = ½ × base × height',
        steps: [
          { label: 'Multiply Base & Height', detail: `0.5 × ${formatNum(b)} × ${formatNum(h)} = ${formatNum(area)} ${u2}` },
        ],
        explanation: `A triangle with base ${formatNum(b)} ${unit} and perpendicular height ${formatNum(h)} ${unit} has area ${formatNum(area)} ${u2}.`,
      };
    }
    case 'triangle-sss': {
      const [a, b, c] = inputs;
      if (a + b <= c || a + c <= b || b + c <= a) {
        throw new Error('Invalid triangle: the sum of any two sides must be strictly greater than the third side.');
      }
      const perim = a + b + c;
      const s = perim / 2;
      const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
      return {
        primaryLabel: 'Triangle Area & Perimeter (Heron)',
        primaryValue: `Area = ${formatNum(area)} ${u2}`,
        secondaryMetrics: [
          { label: 'Perimeter', value: `${formatNum(perim)} ${unit}` },
          { label: 'Semi-Perimeter (s)', value: `${formatNum(s)} ${unit}` },
        ],
        formulaUsed: "Heron's Formula: Area = √(s(s − a)(s − b)(s − c))",
        steps: [
          { label: 'Semi-Perimeter', detail: `s = (${formatNum(a)} + ${formatNum(b)} + ${formatNum(c)}) ÷ 2 = ${formatNum(s)} ${unit}` },
          { label: 'Apply Heron Formula', detail: `√(${formatNum(s)} × ${formatNum(s - a)} × ${formatNum(s - b)} × ${formatNum(s - c)}) = ${formatNum(area)} ${u2}` },
        ],
        explanation: `Using Heron's formula, a triangle with sides ${formatNum(a)}, ${formatNum(b)}, ${formatNum(c)} ${unit} has area ${formatNum(area)} ${u2} and perimeter ${formatNum(perim)} ${unit}.`,
      };
    }
    case 'circle': {
      const [r] = inputs;
      const area = Math.PI * r * r;
      const circ = 2 * Math.PI * r;
      return {
        primaryLabel: 'Circle Area & Circumference',
        primaryValue: `Area = ${formatNum(area)} ${u2}`,
        secondaryMetrics: [
          { label: 'Circumference', value: `${formatNum(circ)} ${unit}` },
          { label: 'Diameter', value: `${formatNum(2 * r)} ${unit}` },
        ],
        formulaUsed: 'Area = πr²,  Circumference = 2πr',
        steps: [
          { label: 'Area', detail: `π × ${formatNum(r)}² = ${formatNum(area)} ${u2}` },
          { label: 'Circumference', detail: `2 × π × ${formatNum(r)} = ${formatNum(circ)} ${unit}` },
        ],
        explanation: `A circle of radius ${formatNum(r)} ${unit} encloses ${formatNum(area)} ${u2} with a circumference of ${formatNum(circ)} ${unit}.`,
      };
    }
    case 'parallelogram': {
      const [b, h, side] = inputs;
      const area = b * h;
      const perim = 2 * (b + side);
      return {
        primaryLabel: 'Parallelogram Area & Perimeter',
        primaryValue: `Area = ${formatNum(area)} ${u2}`,
        secondaryMetrics: [{ label: 'Perimeter', value: `${formatNum(perim)} ${unit}` }],
        formulaUsed: 'Area = base × height,  Perimeter = 2(base + side)',
        steps: [
          { label: 'Area', detail: `${formatNum(b)} × ${formatNum(h)} = ${formatNum(area)} ${u2}` },
          { label: 'Perimeter', detail: `2 × (${formatNum(b)} + ${formatNum(side)}) = ${formatNum(perim)} ${unit}` },
        ],
        explanation: `The parallelogram has an area of ${formatNum(area)} ${u2} and a perimeter of ${formatNum(perim)} ${unit}.`,
      };
    }
    case 'trapezoid': {
      const [a, b, h, c, d] = inputs;
      const area = ((a + b) / 2) * h;
      const perim = a + b + c + d;
      return {
        primaryLabel: 'Trapezoid Area & Perimeter',
        primaryValue: `Area = ${formatNum(area)} ${u2}`,
        secondaryMetrics: [{ label: 'Perimeter', value: `${formatNum(perim)} ${unit}` }],
        formulaUsed: 'Area = ((a + b) / 2) × h,  Perimeter = a + b + c + d',
        steps: [
          { label: 'Average Parallel Bases', detail: `(${formatNum(a)} + ${formatNum(b)}) ÷ 2 = ${formatNum((a + b) / 2)} ${unit}` },
          { label: 'Multiply by Height', detail: `${formatNum((a + b) / 2)} × ${formatNum(h)} = ${formatNum(area)} ${u2}` },
        ],
        explanation: `A trapezoid with parallel bases ${formatNum(a)} and ${formatNum(b)} ${unit} and height ${formatNum(h)} ${unit} has area ${formatNum(area)} ${u2}.`,
      };
    }
  }
}

export type Shape3D = 'cube' | 'cuboid' | 'cylinder' | 'cone' | 'sphere' | 'hemisphere';

export function calculateVolume3D(shape: Shape3D, inputs: number[], unit: string): StandardCalcOutput {
  if (inputs.some((x) => !Number.isFinite(x) || x <= 0)) {
    throw new Error('All 3D dimensions must be positive numbers greater than 0.');
  }
  const u3 = `${unit}³`;
  const u2 = `${unit}²`;

  switch (shape) {
    case 'cube': {
      const [a] = inputs;
      const vol = a * a * a;
      const tsa = 6 * a * a;
      return {
        primaryLabel: 'Cube Volume',
        primaryValue: `${formatNum(vol)} ${u3}`,
        secondaryMetrics: [
          { label: 'Total Surface Area', value: `${formatNum(tsa)} ${u2}` },
          { label: 'Space Diagonal', value: `${formatNum(a * Math.sqrt(3))} ${unit}` },
        ],
        formulaUsed: 'Volume = a³,  Total Surface Area = 6a²',
        steps: [
          { label: 'Volume', detail: `${formatNum(a)}³ = ${formatNum(vol)} ${u3}` },
          { label: 'Surface Area', detail: `6 × ${formatNum(a)}² = ${formatNum(tsa)} ${u2}` },
        ],
        explanation: `A cube with edge length ${formatNum(a)} ${unit} has volume ${formatNum(vol)} ${u3} and surface area ${formatNum(tsa)} ${u2}.`,
      };
    }
    case 'cuboid': {
      const [l, w, h] = inputs;
      const vol = l * w * h;
      const tsa = 2 * (l * w + w * h + l * h);
      return {
        primaryLabel: 'Cuboid Volume',
        primaryValue: `${formatNum(vol)} ${u3}`,
        secondaryMetrics: [
          { label: 'Total Surface Area', value: `${formatNum(tsa)} ${u2}` },
          { label: 'Space Diagonal', value: `${formatNum(Math.hypot(l, w, h))} ${unit}` },
        ],
        formulaUsed: 'Volume = l × w × h,  TSA = 2(lw + wh + lh)',
        steps: [
          { label: 'Multiply Dimensions', detail: `${formatNum(l)} × ${formatNum(w)} × ${formatNum(h)} = ${formatNum(vol)} ${u3}` },
          { label: 'Surface Area', detail: `2(${formatNum(l * w)} + ${formatNum(w * h)} + ${formatNum(l * h)}) = ${formatNum(tsa)} ${u2}` },
        ],
        explanation: `A rectangular cuboid of size ${formatNum(l)} × ${formatNum(w)} × ${formatNum(h)} ${unit} has volume ${formatNum(vol)} ${u3}.`,
      };
    }
    case 'cylinder': {
      const [r, h] = inputs;
      const vol = Math.PI * r * r * h;
      const csa = 2 * Math.PI * r * h;
      const tsa = csa + 2 * Math.PI * r * r;
      return {
        primaryLabel: 'Cylinder Volume',
        primaryValue: `${formatNum(vol)} ${u3}`,
        secondaryMetrics: [
          { label: 'Curved Surface Area', value: `${formatNum(csa)} ${u2}` },
          { label: 'Total Surface Area', value: `${formatNum(tsa)} ${u2}` },
        ],
        formulaUsed: 'Volume = πr²h,  TSA = 2πr(r + h)',
        steps: [
          { label: 'Base Area', detail: `π × ${formatNum(r)}² = ${formatNum(Math.PI * r * r)} ${u2}` },
          { label: 'Multiply by Height', detail: `${formatNum(Math.PI * r * r)} × ${formatNum(h)} = ${formatNum(vol)} ${u3}` },
        ],
        explanation: `A right circular cylinder with radius ${formatNum(r)} ${unit} and height ${formatNum(h)} ${unit} holds ${formatNum(vol)} ${u3}.`,
      };
    }
    case 'cone': {
      const [r, h] = inputs;
      const vol = (1 / 3) * Math.PI * r * r * h;
      const slant = Math.hypot(r, h);
      const tsa = Math.PI * r * (r + slant);
      return {
        primaryLabel: 'Cone Volume',
        primaryValue: `${formatNum(vol)} ${u3}`,
        secondaryMetrics: [
          { label: 'Slant Height (l)', value: `${formatNum(slant)} ${unit}` },
          { label: 'Total Surface Area', value: `${formatNum(tsa)} ${u2}` },
        ],
        formulaUsed: 'Volume = (1/3)πr²h,  l = √(r² + h²)',
        steps: [
          { label: 'Slant Height', detail: `l = √(${formatNum(r)}² + ${formatNum(h)}²) = ${formatNum(slant)} ${unit}` },
          { label: 'Compute Volume', detail: `(1/3) × π × ${formatNum(r)}² × ${formatNum(h)} = ${formatNum(vol)} ${u3}` },
        ],
        explanation: `A cone of radius ${formatNum(r)} ${unit} and height ${formatNum(h)} ${unit} has volume ${formatNum(vol)} ${u3}.`,
      };
    }
    case 'sphere': {
      const [r] = inputs;
      const vol = (4 / 3) * Math.PI * r * r * r;
      const sa = 4 * Math.PI * r * r;
      return {
        primaryLabel: 'Sphere Volume',
        primaryValue: `${formatNum(vol)} ${u3}`,
        secondaryMetrics: [
          { label: 'Surface Area', value: `${formatNum(sa)} ${u2}` },
          { label: 'Diameter', value: `${formatNum(2 * r)} ${unit}` },
        ],
        formulaUsed: 'Volume = (4/3)πr³,  Surface Area = 4πr²',
        steps: [
          { label: 'Cube the Radius', detail: `${formatNum(r)}³ = ${formatNum(r * r * r)}` },
          { label: 'Multiply by (4/3)π', detail: `(4/3) × π × ${formatNum(r * r * r)} = ${formatNum(vol)} ${u3}` },
        ],
        explanation: `A sphere with radius ${formatNum(r)} ${unit} has volume ${formatNum(vol)} ${u3} and surface area ${formatNum(sa)} ${u2}.`,
      };
    }
    case 'hemisphere': {
      const [r] = inputs;
      const vol = (2 / 3) * Math.PI * r * r * r;
      const tsa = 3 * Math.PI * r * r;
      return {
        primaryLabel: 'Hemisphere Volume',
        primaryValue: `${formatNum(vol)} ${u3}`,
        secondaryMetrics: [
          { label: 'Total Surface Area', value: `${formatNum(tsa)} ${u2}` },
          { label: 'Curved Surface Area', value: `${formatNum(2 * Math.PI * r * r)} ${u2}` },
        ],
        formulaUsed: 'Volume = (2/3)πr³,  TSA = 3πr²',
        steps: [
          { label: 'Compute Half-Sphere Volume', detail: `(2/3) × π × ${formatNum(r)}³ = ${formatNum(vol)} ${u3}` },
        ],
        explanation: `A solid hemisphere with radius ${formatNum(r)} ${unit} has volume ${formatNum(vol)} ${u3} and total surface area ${formatNum(tsa)} ${u2}.`,
      };
    }
  }
}

export type GeometryMode =
  | 'pythagoras'
  | 'circle-sector'
  | 'regular-polygon'
  | 'coordinate-2d'
  | 'triangle-angles';

export function calculateGeometry(mode: GeometryMode, vals: number[], unit: string): StandardCalcOutput {
  if (mode === 'pythagoras') {
    const [a, b] = vals;
    if (a <= 0 || b <= 0) throw new Error('Both legs a and b must be positive numbers.');
    const c = Math.hypot(a, b);
    const angleA = (Math.atan2(a, b) * 180) / Math.PI;
    const angleB = 90 - angleA;
    const area = 0.5 * a * b;
    return {
      primaryLabel: 'Hypotenuse (c)',
      primaryValue: `${formatNum(c)} ${unit}`,
      secondaryMetrics: [
        { label: 'Triangle Area', value: `${formatNum(area)} ${unit}²` },
        { label: 'Perimeter', value: `${formatNum(a + b + c)} ${unit}` },
        { label: 'Acute Angles', value: `${formatNum(angleA, 2)}° & ${formatNum(angleB, 2)}°` },
      ],
      formulaUsed: 'c = √(a² + b²)',
      steps: [
        { label: 'Square Both Legs', detail: `${formatNum(a)}² + ${formatNum(b)}² = ${formatNum(a * a)} + ${formatNum(b * b)} = ${formatNum(a * a + b * b)}` },
        { label: 'Take Square Root', detail: `c = √${formatNum(a * a + b * b)} = ${formatNum(c)} ${unit}` },
      ],
      explanation: `By the Pythagorean Theorem, legs ${formatNum(a)} and ${formatNum(b)} ${unit} form a hypotenuse of ${formatNum(c)} ${unit}.`,
    };
  }

  if (mode === 'circle-sector') {
    const [r, theta] = vals;
    if (r <= 0) throw new Error('Radius must be positive.');
    if (theta <= 0 || theta > 360) throw new Error('Central angle θ must be between 0° and 360°.');
    const arc = (theta / 360) * 2 * Math.PI * r;
    const sectorArea = (theta / 360) * Math.PI * r * r;
    const chord = 2 * r * Math.sin(((theta / 2) * Math.PI) / 180);
    return {
      primaryLabel: 'Sector Area & Arc Length',
      primaryValue: `${formatNum(sectorArea)} ${unit}²`,
      secondaryMetrics: [
        { label: 'Arc Length', value: `${formatNum(arc)} ${unit}` },
        { label: 'Chord Length', value: `${formatNum(chord)} ${unit}` },
        { label: 'Fraction of Circle', value: `${formatNum((theta / 360) * 100, 2)}%` },
      ],
      formulaUsed: 'Sector Area = (θ/360)πr²,  Arc = (θ/360)2πr',
      steps: [
        { label: 'Angle Ratio', detail: `${formatNum(theta)}° ÷ 360° = ${formatNum(theta / 360, 4)}` },
        { label: 'Sector Area', detail: `${formatNum(theta / 360, 4)} × π × ${formatNum(r)}² = ${formatNum(sectorArea)} ${unit}²` },
        { label: 'Arc Length', detail: `${formatNum(theta / 360, 4)} × 2π × ${formatNum(r)} = ${formatNum(arc)} ${unit}` },
      ],
      explanation: `A ${formatNum(theta)}° sector of a circle with radius ${formatNum(r)} ${unit} has an arc length of ${formatNum(arc)} ${unit} and area ${formatNum(sectorArea)} ${unit}².`,
    };
  }

  if (mode === 'regular-polygon') {
    const [n, s] = vals;
    if (!Number.isInteger(n) || n < 3) throw new Error('Number of sides (n) must be an integer ≥ 3.');
    if (s <= 0) throw new Error('Side length must be positive.');
    const sumAngles = (n - 2) * 180;
    const interior = sumAngles / n;
    const exterior = 360 / n;
    const area = (n * s * s) / (4 * Math.tan(Math.PI / n));
    return {
      primaryLabel: `Regular ${n}-gon Interior Angle & Area`,
      primaryValue: `${formatNum(interior, 2)}° | ${formatNum(area)} ${unit}²`,
      secondaryMetrics: [
        { label: 'Sum of Interior Angles', value: `${formatNum(sumAngles)}°` },
        { label: 'Each Exterior Angle', value: `${formatNum(exterior, 2)}°` },
        { label: 'Perimeter', value: `${formatNum(n * s)} ${unit}` },
      ],
      formulaUsed: 'Interior Angle = (n − 2)×180° / n,  Area = ns² / (4 tan(π/n))',
      steps: [
        { label: 'Sum of Interior Angles', detail: `(${n} − 2) × 180° = ${sumAngles}°` },
        { label: 'Single Interior Angle', detail: `${sumAngles}° ÷ ${n} = ${formatNum(interior, 2)}°` },
        { label: 'Polygon Area', detail: `${formatNum(area)} ${unit}²` },
      ],
      explanation: `A regular ${n}-sided polygon with side length ${formatNum(s)} ${unit} has interior angles of ${formatNum(interior, 2)}° and an area of ${formatNum(area)} ${u2Str(unit)}.`,
    };
  }

  if (mode === 'coordinate-2d') {
    const [x1, y1, x2, y2] = vals;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    const slope = Math.abs(dx) < 1e-12 ? 'Undefined (Vertical)' : formatNum(dy / dx, 4);
    return {
      primaryLabel: 'Euclidean Distance',
      primaryValue: `${formatNum(dist)} ${unit}`,
      secondaryMetrics: [
        { label: 'Midpoint (M)', value: `(${formatNum(midX)}, ${formatNum(midY)})` },
        { label: 'Slope (m)', value: slope },
        { label: 'Δx, Δy', value: `${formatNum(dx)}, ${formatNum(dy)}` },
      ],
      formulaUsed: 'd = √((x₂ − x₁)² + (y₂ − y₁)²)',
      steps: [
        { label: 'Coordinate Differences', detail: `Δx = ${formatNum(x2)} − ${formatNum(x1)} = ${formatNum(dx)}, Δy = ${formatNum(y2)} − ${formatNum(y1)} = ${formatNum(dy)}` },
        { label: 'Compute Distance', detail: `√(${formatNum(dx)}² + ${formatNum(dy)}²) = ${formatNum(dist)}` },
      ],
      explanation: `The distance between (${formatNum(x1)}, ${formatNum(y1)}) and (${formatNum(x2)}, ${formatNum(y2)}) is ${formatNum(dist)} ${unit}, with midpoint (${formatNum(midX)}, ${formatNum(midY)}).`,
    };
  }

  // triangle-angles
  const [a1, a2] = vals;
  if (a1 <= 0 || a2 <= 0 || a1 + a2 >= 180) {
    throw new Error('Two interior angles of a triangle must be positive and sum to strictly less than 180°.');
  }
  const a3 = 180 - (a1 + a2);
  const angles = [a1, a2, a3];
  const type = angles.some((x) => Math.abs(x - 90) < 1e-9)
    ? 'Right Triangle'
    : angles.some((x) => x > 90)
      ? 'Obtuse Triangle'
      : 'Acute Triangle';

  return {
    primaryLabel: 'Missing Third Angle',
    primaryValue: `${formatNum(a3, 4)}°`,
    secondaryMetrics: [
      { label: 'Triangle Classification', value: type },
      { label: 'Angle Sum Check', value: `${formatNum(a1)}° + ${formatNum(a2)}° + ${formatNum(a3)}° = 180°` },
    ],
    formulaUsed: '∠A + ∠B + ∠C = 180°',
    steps: [
      { label: 'Sum Known Angles', detail: `${formatNum(a1)}° + ${formatNum(a2)}° = ${formatNum(a1 + a2)}°` },
      { label: 'Subtract from 180°', detail: `180° − ${formatNum(a1 + a2)}° = ${formatNum(a3, 4)}°` },
    ],
    explanation: `Since the interior angles of a triangle always sum to 180°, the third angle is ${formatNum(a3, 4)}° (${type}).`,
  };
}

function u2Str(unit: string): string {
  return `${unit}²`;
}

import React, { useState } from 'react';
import { RotateCcw, Play, Sparkles, Delete } from 'lucide-react';
import {
  PercentageMode,
  calculateAverageStats,
  calculateFractions,
  calculatePercentage,
  evaluateScientificExpression,
} from '../../utils/mathEngine';
import { StandardCalcOutput } from '../../types/math';
import { ResultPanel } from './ResultPanel';

// 1. PERCENTAGE CALCULATOR
export const PercentageCalculatorWidget: React.FC = () => {
  const [mode, setMode] = useState<PercentageMode>('percent-of');
  const [valA, setValA] = useState('15');
  const [valB, setValB] = useState('240');
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    calculatePercentage('percent-of', '15', '240')
  );
  const [error, setError] = useState<string | null>(null);

  const labels: Record<PercentageMode, { a: string; b: string; title: string }> = {
    'percent-of': { a: 'Percentage (%)', b: 'Base Value', title: 'What is P% of Value?' },
    'what-percent': { a: 'Part Value (X)', b: 'Whole Value (Y)', title: 'X is what % of Y?' },
    'percent-increase': { a: 'Original Value', b: 'Increase Rate (%)', title: 'Increase Value by P%' },
    'percent-decrease': { a: 'Original Value', b: 'Decrease Rate (%)', title: 'Decrease Value by P%' },
    'percent-difference': { a: 'First Value (A)', b: 'Second Value (B)', title: '% Difference between A & B' },
  };

  const runCalc = (m = mode, a = valA, b = valB) => {
    try {
      setError(null);
      setResult(calculatePercentage(m, a, b));
    } catch (e) {
      setResult(null);
      setError((e as Error).message);
    }
  };

  const handleReset = () => {
    setValA('');
    setValB('');
    setResult(null);
    setError(null);
  };

  const handleExample = () => {
    const samples: Record<PercentageMode, [string, string]> = {
      'percent-of': ['18', '450'],
      'what-percent': ['45', '60'],
      'percent-increase': ['1200', '15'],
      'percent-decrease': ['800', '25'],
      'percent-difference': ['120', '150'],
    };
    const [a, b] = samples[mode];
    setValA(a);
    setValB(b);
    runCalc(mode, a, b);
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-1.5 rounded-xl bg-[#F5F7FF] p-1.5 dark:bg-[#0B1020]">
        {(
          [
            ['percent-of', 'P% of X'],
            ['what-percent', 'X is ?% of Y'],
            ['percent-increase', '% Increase'],
            ['percent-decrease', '% Decrease'],
            ['percent-difference', '% Difference'],
          ] as [PercentageMode, string][]
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setError(null);
              if (valA && valB) runCalc(m, valA, valB);
            }}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              mode === m
                ? 'bg-[#312E81] text-white shadow-sm dark:bg-[#2563EB]'
                : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <p className="mb-4 text-sm font-medium text-[#18213B] dark:text-slate-200">{labels[mode].title}</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCalc();
        }}
        className="space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
              {labels[mode].a}
            </label>
            <input
              type="text"
              inputMode="decimal"
              value={valA}
              onChange={(e) => setValA(e.target.value)}
              placeholder="e.g., 15"
              className="rmb-input w-full px-4 py-2.5 font-mono text-base"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
              {labels[mode].b}
            </label>
            <input
              type="text"
              inputMode="decimal"
              value={valB}
              onChange={(e) => setValB(e.target.value)}
              placeholder="e.g., 240"
              className="rmb-input w-full px-4 py-2.5 font-mono text-base"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#312E81] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
          >
            <Play className="h-4 w-4" />
            <span>Calculate</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFE5F2] bg-white px-4 py-2.5 text-sm font-medium text-[#18213B] transition-colors hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleExample}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5B82E]/50 bg-[#F5B82E]/10 px-4 py-2.5 text-sm font-medium text-amber-800 transition-colors hover:bg-[#F5B82E]/20 dark:text-amber-300"
          >
            <Sparkles className="h-4 w-4 text-[#F5B82E]" />
            <span>Load Example</span>
          </button>
        </div>
      </form>

      <ResultPanel result={result} error={error} />
    </div>
  );
};

// 2. FRACTION CALCULATOR
export const FractionCalculatorWidget: React.FC = () => {
  type FMode = 'add' | 'sub' | 'mul' | 'div' | 'simplify' | 'mixed';
  const [mode, setMode] = useState<FMode>('add');
  const [aWhole, setAWhole] = useState('');
  const [aNum, setANum] = useState('3');
  const [aDen, setADen] = useState('4');
  const [bWhole, setBWhole] = useState('');
  const [bNum, setBNum] = useState('5');
  const [bDen, setBDen] = useState('6');
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    calculateFractions('add', '', '3', '4', '', '5', '6')
  );
  const [error, setError] = useState<string | null>(null);

  const singleFractionMode = mode === 'simplify' || mode === 'mixed';

  const runCalc = (
    m = mode,
    aw = aWhole,
    an = aNum,
    ad = aDen,
    bw = bWhole,
    bn = bNum,
    bd = bDen
  ) => {
    try {
      setError(null);
      setResult(calculateFractions(m, aw, an, ad, bw, bn, bd));
    } catch (e) {
      setResult(null);
      setError((e as Error).message);
    }
  };

  const handleReset = () => {
    setAWhole('');
    setANum('');
    setADen('');
    setBWhole('');
    setBNum('');
    setBDen('');
    setResult(null);
    setError(null);
  };

  const handleExample = () => {
    if (mode === 'simplify') {
      setAWhole('');
      setANum('48');
      setADen('64');
      runCalc('simplify', '', '48', '64', '', '1', '1');
    } else if (mode === 'mixed') {
      setAWhole('');
      setANum('27');
      setADen('4');
      runCalc('mixed', '', '27', '4', '', '1', '1');
    } else {
      setAWhole('1');
      setANum('2');
      setADen('3');
      setBWhole('');
      setBNum('3');
      setBDen('4');
      runCalc(mode, '1', '2', '3', '', '3', '4');
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-1.5 rounded-xl bg-[#F5F7FF] p-1.5 dark:bg-[#0B1020]">
        {(
          [
            ['add', 'Add (+)'],
            ['sub', 'Subtract (−)'],
            ['mul', 'Multiply (×)'],
            ['div', 'Divide (÷)'],
            ['simplify', 'Simplify'],
            ['mixed', 'Mixed Convert'],
          ] as [FMode, string][]
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setError(null);
            }}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              mode === m
                ? 'bg-[#312E81] text-white shadow-sm dark:bg-[#2563EB]'
                : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCalc();
        }}
        className="space-y-5"
      >
        <div className={`grid grid-cols-1 gap-5 ${singleFractionMode ? '' : 'lg:grid-cols-2'}`}>
          {/* Fraction 1 */}
          <div className="rounded-xl border border-[#DFE5F2] bg-[#F5F7FF]/60 p-4 dark:border-slate-800 dark:bg-[#0B1020]/50">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#312E81] dark:text-indigo-300">
              {singleFractionMode ? 'Input Fraction' : 'First Fraction'}
            </p>
            <div className="flex items-center gap-3">
              <div className="w-20">
                <label className="mb-1 block text-[11px] text-[#64708A] dark:text-slate-400">Whole (opt)</label>
                <input
                  type="text"
                  value={aWhole}
                  onChange={(e) => setAWhole(e.target.value)}
                  placeholder="0"
                  className="rmb-input w-full px-3 py-2 text-center font-mono text-sm"
                />
              </div>
              <div className="flex-1 space-y-2">
                <div>
                  <label className="mb-1 block text-[11px] text-[#64708A] dark:text-slate-400">Numerator</label>
                  <input
                    type="text"
                    value={aNum}
                    onChange={(e) => setANum(e.target.value)}
                    placeholder="3"
                    className="rmb-input w-full px-3 py-2 text-center font-mono text-sm"
                  />
                </div>
                <div className="border-t-2 border-[#312E81]/40 dark:border-indigo-400/40" />
                <div>
                  <label className="mb-1 block text-[11px] text-[#64708A] dark:text-slate-400">Denominator</label>
                  <input
                    type="text"
                    value={aDen}
                    onChange={(e) => setADen(e.target.value)}
                    placeholder="4"
                    className="rmb-input w-full px-3 py-2 text-center font-mono text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Fraction 2 */}
          {!singleFractionMode && (
            <div className="rounded-xl border border-[#DFE5F2] bg-[#F5F7FF]/60 p-4 dark:border-slate-800 dark:bg-[#0B1020]/50">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                Second Fraction
              </p>
              <div className="flex items-center gap-3">
                <div className="w-20">
                  <label className="mb-1 block text-[11px] text-[#64708A] dark:text-slate-400">Whole (opt)</label>
                  <input
                    type="text"
                    value={bWhole}
                    onChange={(e) => setBWhole(e.target.value)}
                    placeholder="0"
                    className="rmb-input w-full px-3 py-2 text-center font-mono text-sm"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <div>
                    <label className="mb-1 block text-[11px] text-[#64708A] dark:text-slate-400">Numerator</label>
                    <input
                      type="text"
                      value={bNum}
                      onChange={(e) => setBNum(e.target.value)}
                      placeholder="5"
                      className="rmb-input w-full px-3 py-2 text-center font-mono text-sm"
                    />
                  </div>
                  <div className="border-t-2 border-[#2563EB]/40 dark:border-blue-400/40" />
                  <div>
                    <label className="mb-1 block text-[11px] text-[#64708A] dark:text-slate-400">Denominator</label>
                    <input
                      type="text"
                      value={bDen}
                      onChange={(e) => setBDen(e.target.value)}
                      placeholder="6"
                      className="rmb-input w-full px-3 py-2 text-center font-mono text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#312E81] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
          >
            <Play className="h-4 w-4" />
            <span>Calculate</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFE5F2] bg-white px-4 py-2.5 text-sm font-medium text-[#18213B] transition-colors hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleExample}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5B82E]/50 bg-[#F5B82E]/10 px-4 py-2.5 text-sm font-medium text-amber-800 transition-colors hover:bg-[#F5B82E]/20 dark:text-amber-300"
          >
            <Sparkles className="h-4 w-4 text-[#F5B82E]" />
            <span>Load Example</span>
          </button>
        </div>
      </form>

      <ResultPanel result={result} error={error} />
    </div>
  );
};

// 3. SCIENTIFIC CALCULATOR
export const ScientificCalculatorWidget: React.FC = () => {
  const [expr, setExpr] = useState('2 * sin(30) + sqrt(16)^2');
  const [angleMode, setAngleMode] = useState<'DEG' | 'RAD'>('DEG');
  const [history, setHistory] = useState<{ expr: string; ans: string; mode: 'DEG' | 'RAD' }[]>([]);
  const [result, setResult] = useState<StandardCalcOutput | null>(() => {
    const res = evaluateScientificExpression('2 * sin(30) + sqrt(16)^2', 'DEG');
    return {
      primaryLabel: 'Evaluated Result (DEG)',
      primaryValue: res.formatted,
      secondaryMetrics: [
        { label: 'Expression', value: '2 * sin(30) + sqrt(16)^2' },
        { label: 'Angle Unit', value: 'Degrees (°)' },
      ],
      formulaUsed: 'Standard Order of Operations (Parentheses → Exponents → Multiply/Divide → Add/Subtract)',
      steps: res.steps,
      explanation: `Evaluating "2 * sin(30) + sqrt(16)^2" in DEG mode gives ${res.formatted}.`,
    };
  });
  const [error, setError] = useState<string | null>(null);

  const evaluate = (inputExpr = expr, mode = angleMode) => {
    try {
      setError(null);
      const res = evaluateScientificExpression(inputExpr, mode);
      setResult({
        primaryLabel: `Evaluated Result (${mode})`,
        primaryValue: res.formatted,
        secondaryMetrics: [
          { label: 'Expression', value: inputExpr },
          { label: 'Angle Unit', value: mode === 'DEG' ? 'Degrees (°)' : 'Radians (rad)' },
        ],
        formulaUsed: 'Standard Order of Operations (Parentheses → Exponents → Multiply/Divide → Add/Subtract)',
        steps: res.steps,
        explanation: `Evaluating "${inputExpr}" in ${mode} mode produces ${res.formatted}.`,
      });
      setHistory((prev) => [{ expr: inputExpr, ans: res.formatted, mode }, ...prev.slice(0, 7)]);
    } catch (e) {
      setResult(null);
      setError((e as Error).message);
    }
  };

  const appendToken = (tok: string) => {
    setExpr((prev) => prev + tok);
  };

  const sciButtons: { label: string; insert: string; kind?: 'fn' | 'op' | 'num' | 'const' }[] = [
    { label: 'sin', insert: 'sin(', kind: 'fn' },
    { label: 'cos', insert: 'cos(', kind: 'fn' },
    { label: 'tan', insert: 'tan(', kind: 'fn' },
    { label: 'π', insert: 'pi', kind: 'const' },
    { label: 'e', insert: 'e', kind: 'const' },

    { label: 'asin', insert: 'asin(', kind: 'fn' },
    { label: 'acos', insert: 'acos(', kind: 'fn' },
    { label: 'atan', insert: 'atan(', kind: 'fn' },
    { label: 'log', insert: 'log(', kind: 'fn' },
    { label: 'ln', insert: 'ln(', kind: 'fn' },

    { label: '√', insert: 'sqrt(', kind: 'fn' },
    { label: 'x²', insert: '^2', kind: 'op' },
    { label: 'xʸ', insert: '^', kind: 'op' },
    { label: '(', insert: '(', kind: 'op' },
    { label: ')', insert: ')', kind: 'op' },

    { label: '7', insert: '7', kind: 'num' },
    { label: '8', insert: '8', kind: 'num' },
    { label: '9', insert: '9', kind: 'num' },
    { label: '÷', insert: '/', kind: 'op' },
    { label: 'n!', insert: '!', kind: 'op' },

    { label: '4', insert: '4', kind: 'num' },
    { label: '5', insert: '5', kind: 'num' },
    { label: '6', insert: '6', kind: 'num' },
    { label: '×', insert: '*', kind: 'op' },
    { label: '%', insert: '%', kind: 'op' },

    { label: '1', insert: '1', kind: 'num' },
    { label: '2', insert: '2', kind: 'num' },
    { label: '3', insert: '3', kind: 'num' },
    { label: '−', insert: '-', kind: 'op' },
    { label: 'abs', insert: 'abs(', kind: 'fn' },

    { label: '0', insert: '0', kind: 'num' },
    { label: '.', insert: '.', kind: 'num' },
    { label: 'exp', insert: 'exp(', kind: 'fn' },
    { label: '+', insert: '+', kind: 'op' },
    { label: 'cbrt', insert: 'cbrt(', kind: 'fn' },
  ];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 rounded-xl bg-[#F5F7FF] p-1 dark:bg-[#0B1020]">
          {(['DEG', 'RAD'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setAngleMode(m);
                if (expr.trim()) evaluate(expr, m);
              }}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                angleMode === m
                  ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
                  : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {m === 'DEG' ? 'DEG (Degrees)' : 'RAD (Radians)'}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            const sample = 'ln(e^3) + cos(pi/3) * 10';
            setAngleMode('RAD');
            setExpr(sample);
            evaluate(sample, 'RAD');
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5B82E]/50 bg-[#F5B82E]/10 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-[#F5B82E]/20 dark:text-amber-300"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#F5B82E]" />
          <span>Load RAD Example</span>
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          evaluate();
        }}
        className="space-y-4"
      >
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            placeholder="Type expression e.g. sin(45) + log(100) * 2^3"
            aria-label="Scientific expression"
            className="rmb-input flex-1 px-4 py-3 font-mono text-base"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setExpr((p) => p.slice(0, -1))}
              title="Backspace"
              className="inline-flex items-center justify-center rounded-xl border border-[#DFE5F2] bg-white px-3.5 py-2.5 text-[#18213B] hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Delete className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setExpr('');
                setResult(null);
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFE5F2] bg-white px-4 py-2.5 text-sm font-medium text-[#18213B] hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Clear</span>
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#312E81] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
            >
              <span>=</span>
              <span>Calculate</span>
            </button>
          </div>
        </div>

        {/* Scientific Keypad */}
        <div className="grid grid-cols-5 gap-2 rounded-xl border border-[#DFE5F2] bg-[#F5F7FF]/70 p-3 dark:border-slate-800 dark:bg-[#0B1020]/60">
          {sciButtons.map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={() => appendToken(btn.insert)}
              className={`rounded-lg py-2.5 font-mono text-sm font-semibold transition-colors ${
                btn.kind === 'num'
                  ? 'border border-[#DFE5F2] bg-white text-[#18213B] hover:border-[#2563EB] dark:border-slate-700 dark:bg-[#131A2F] dark:text-white'
                  : btn.kind === 'fn'
                    ? 'bg-[#312E81]/10 text-[#312E81] hover:bg-[#312E81]/20 dark:bg-indigo-500/20 dark:text-indigo-300'
                    : btn.kind === 'const'
                      ? 'bg-[#F5B82E]/20 text-amber-800 hover:bg-[#F5B82E]/30 dark:text-amber-300'
                      : 'bg-[#2563EB]/10 text-[#2563EB] hover:bg-[#2563EB]/20 dark:bg-blue-500/20 dark:text-blue-300'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </form>

      <ResultPanel result={result} error={error} />

      {history.length > 0 && (
        <div className="mt-5 rounded-xl border border-[#DFE5F2] bg-[#F5F7FF]/50 p-4 dark:border-slate-800 dark:bg-[#0B1020]/40">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
            Recent Calculations
          </p>
          <div className="space-y-1.5">
            {history.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setExpr(item.expr);
                  setAngleMode(item.mode);
                  evaluate(item.expr, item.mode);
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left font-mono text-xs transition-colors hover:bg-white dark:hover:bg-slate-800"
              >
                <span className="truncate text-[#64708A] dark:text-slate-400">
                  [{item.mode}] {item.expr}
                </span>
                <span className="ml-3 shrink-0 font-semibold text-[#312E81] tabular-nums dark:text-indigo-300">
                  = {item.ans}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// 4. AVERAGE CALCULATOR
export const AverageCalculatorWidget: React.FC = () => {
  const [input, setInput] = useState('12, 18, 25, 30, 15, 20');
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    calculateAverageStats('12, 18, 25, 30, 15, 20')
  );
  const [error, setError] = useState<string | null>(null);

  const runCalc = (raw = input) => {
    try {
      setError(null);
      setResult(calculateAverageStats(raw));
    } catch (e) {
      setResult(null);
      setError((e as Error).message);
    }
  };

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCalc();
        }}
        className="space-y-4"
      >
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
            Enter Numbers (separated by commas, spaces, or new lines)
          </label>
          <textarea
            rows={3}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., 10, 20, 35.5, -5, 42"
            className="rmb-input w-full px-4 py-3 font-mono text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#312E81] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
          >
            <Play className="h-4 w-4" />
            <span>Calculate</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('');
              setResult(null);
              setError(null);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFE5F2] bg-white px-4 py-2.5 text-sm font-medium text-[#18213B] hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={() => {
              const ex = '84.5, 92, 78, 92, 88.5, 95, 72';
              setInput(ex);
              runCalc(ex);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5B82E]/50 bg-[#F5B82E]/10 px-4 py-2.5 text-sm font-medium text-amber-800 hover:bg-[#F5B82E]/20 dark:text-amber-300"
          >
            <Sparkles className="h-4 w-4 text-[#F5B82E]" />
            <span>Load Example</span>
          </button>
        </div>
      </form>

      <ResultPanel result={result} error={error} />
    </div>
  );
};

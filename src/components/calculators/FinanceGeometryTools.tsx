import React, { useState } from 'react';
import { Play, RotateCcw, Sparkles } from 'lucide-react';
import {
  GeometryMode,
  Shape2D,
  Shape3D,
  calculateAreaAndPerimeter,
  calculateGeometry,
  calculateInterest,
  calculateProfitAndLoss,
  calculateRatioAndProportion,
  calculateVolume3D,
  parseStrictNumber,
} from '../../utils/mathEngine';
import { StandardCalcOutput } from '../../types/math';
import { ResultPanel } from './ResultPanel';

// 13. RATIO AND PROPORTION CALCULATOR
export const RatioProportionWidget: React.FC = () => {
  const [mode, setMode] = useState<'simplify' | 'proportion'>('simplify');
  const [a, setA] = useState('24');
  const [b, setB] = useState('36');
  const [c, setC] = useState('15');
  const [d, setD] = useState('');
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    calculateRatioAndProportion('simplify', '24', '36', '', '')
  );
  const [error, setError] = useState<string | null>(null);

  const runCalc = (m = mode, va = a, vb = b, vc = c, vd = d) => {
    try {
      setError(null);
      setResult(calculateRatioAndProportion(m, va, vb, vc, vd));
    } catch (e) {
      setResult(null);
      setError((e as Error).message);
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-1.5 rounded-xl bg-[#F5F7FF] p-1.5 dark:bg-[#0B1020]">
        <button
          type="button"
          onClick={() => {
            setMode('simplify');
            setA('24');
            setB('36');
            runCalc('simplify', '24', '36', '', '');
          }}
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
            mode === 'simplify'
              ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
              : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400'
          }`}
        >
          Simplify Ratio (A : B)
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('proportion');
            setA('3');
            setB('8');
            setC('15');
            setD('');
            runCalc('proportion', '3', '8', '15', '');
          }}
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
            mode === 'proportion'
              ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
              : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400'
          }`}
        >
          Solve Proportion (A : B = C : D)
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCalc();
        }}
        className="space-y-4"
      >
        {mode === 'simplify' ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
                First Term (A)
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={a}
                onChange={(e) => setA(e.target.value)}
                className="rmb-input w-full px-4 py-2.5 font-mono text-base"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
                Second Term (B)
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={b}
                onChange={(e) => setB(e.target.value)}
                className="rmb-input w-full px-4 py-2.5 font-mono text-base"
              />
            </div>
          </div>
        ) : (
          <div>
            <p className="mb-3 text-xs text-[#64708A] dark:text-slate-400">
              Enter any three values and leave the unknown term blank to solve A : B = C : D.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(
                [
                  ['A', a, setA],
                  ['B', b, setB],
                  ['C', c, setC],
                  ['D', d, setD],
                ] as [string, string, React.Dispatch<React.SetStateAction<string>>][]
              ).map(([label, val, setter]) => (
                <div key={label}>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
                    Term {label}
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={val}
                    onChange={(e) => setter(e.target.value)}
                    placeholder="?"
                    className="rmb-input w-full px-3.5 py-2.5 font-mono text-base"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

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
              setA('');
              setB('');
              setC('');
              setD('');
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
              if (mode === 'simplify') {
                setA('1.5');
                setB('4.5');
                runCalc('simplify', '1.5', '4.5', '', '');
              } else {
                setA('5');
                setB('12');
                setC('');
                setD('60');
                runCalc('proportion', '5', '12', '', '60');
              }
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

// 14. PROFIT AND LOSS CALCULATOR
const ALLOWED_CURRENCIES = ['$', '₹', '€', '£', '¥', 'AED '];
export const ProfitLossWidget: React.FC<{ defaultCurrency?: string }> = ({ defaultCurrency = '$' }) => {
  const initialCurrency = ALLOWED_CURRENCIES.includes(defaultCurrency) ? defaultCurrency : '$';
  const [mode, setMode] = useState<'cp-sp' | 'find-sp' | 'find-cp'>('cp-sp');
  const [currency, setCurrency] = useState(initialCurrency);
  const [direction, setDirection] = useState<'profit' | 'loss'>('profit');
  const [val1, setVal1] = useState('800');
  const [val2, setVal2] = useState('960');
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    calculateProfitAndLoss('cp-sp', '800', '960', 'profit', initialCurrency)
  );
  const [error, setError] = useState<string | null>(null);

  const runCalc = (m = mode, v1 = val1, v2 = val2, dir = direction, cur = currency) => {
    try {
      setError(null);
      setResult(calculateProfitAndLoss(m, v1, v2, dir, cur));
    } catch (e) {
      setResult(null);
      setError((e as Error).message);
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#F5F7FF] p-1.5 dark:bg-[#0B1020]">
          {(
            [
              ['cp-sp', 'Find Profit / Loss'],
              ['find-sp', 'Find Selling Price'],
              ['find-cp', 'Find Cost Price'],
            ] as ['cp-sp' | 'find-sp' | 'find-cp', string][]
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                const d1 = m === 'cp-sp' ? '800' : m === 'find-sp' ? '500' : '600';
                const d2 = m === 'cp-sp' ? '960' : '20';
                setVal1(d1);
                setVal2(d2);
                runCalc(m, d1, d2, direction, currency);
              }}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                mode === m
                  ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
                  : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <select
          value={currency}
          onChange={(e) => {
            setCurrency(e.target.value);
            if (val1 && val2) runCalc(mode, val1, val2, direction, e.target.value);
          }}
          aria-label="Currency Unit"
          className="rmb-input px-3 py-2 text-xs font-semibold"
        >
          <option value="$">USD / Dollar ($)</option>
          <option value="₹">INR (₹)</option>
          <option value="€">EUR (€)</option>
          <option value="£">GBP (£)</option>
          <option value="¥">JPY (¥)</option>
          <option value="AED ">AED</option>
        </select>
      </div>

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
              {mode === 'find-cp' ? `Selling Price (${currency})` : `Cost Price (${currency})`}
            </label>
            <input
              type="text"
              inputMode="decimal"
              value={val1}
              onChange={(e) => setVal1(e.target.value)}
              className="rmb-input w-full px-4 py-2.5 font-mono text-base"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
              {mode === 'cp-sp' ? `Selling Price (${currency})` : `${direction === 'profit' ? 'Profit' : 'Loss'} Percentage (%)`}
            </label>
            <input
              type="text"
              inputMode="decimal"
              value={val2}
              onChange={(e) => setVal2(e.target.value)}
              className="rmb-input w-full px-4 py-2.5 font-mono text-base"
            />
          </div>
        </div>

        {mode !== 'cp-sp' && (
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
              Type:
            </span>
            {(['profit', 'loss'] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDirection(d);
                  if (val1 && val2) runCalc(mode, val1, val2, d, currency);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                  direction === d
                    ? 'bg-[#2563EB] text-white'
                    : 'border border-[#DFE5F2] text-[#64708A] dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        )}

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
              setVal1('');
              setVal2('');
              setResult(null);
              setError(null);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFE5F2] bg-white px-4 py-2.5 text-sm font-medium text-[#18213B] hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
        </div>
      </form>

      <ResultPanel result={result} error={error} />
    </div>
  );
};

// 15. SIMPLE AND COMPOUND INTEREST CALCULATOR
export const InterestWidget: React.FC<{ defaultCurrency?: string }> = ({ defaultCurrency = '$' }) => {
  const initialCurrency = ALLOWED_CURRENCIES.includes(defaultCurrency) ? defaultCurrency : '$';
  const [type, setType] = useState<'simple' | 'compound'>('compound');
  const [currency, setCurrency] = useState(initialCurrency);
  const [principal, setPrincipal] = useState('10000');
  const [rate, setRate] = useState('8');
  const [time, setTime] = useState('3');
  const [timeUnit, setTimeUnit] = useState<'years' | 'months' | 'days'>('years');
  const [freq, setFreq] = useState(4);
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    calculateInterest('compound', '10000', '8', '3', 'years', 4, initialCurrency)
  );
  const [error, setError] = useState<string | null>(null);

  const runCalc = (
    t = type,
    p = principal,
    r = rate,
    tm = time,
    tu = timeUnit,
    f = freq,
    cur = currency
  ) => {
    try {
      setError(null);
      setResult(calculateInterest(t, p, r, tm, tu, f, cur));
    } catch (e) {
      setResult(null);
      setError((e as Error).message);
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5 rounded-xl bg-[#F5F7FF] p-1.5 dark:bg-[#0B1020]">
          {(['simple', 'compound'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setType(t);
                if (principal && rate && time) runCalc(t, principal, rate, time, timeUnit, freq, currency);
              }}
              className={`rounded-lg px-4 py-2 text-xs font-semibold capitalize transition-colors ${
                type === t
                  ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
                  : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400'
              }`}
            >
              {t} Interest
            </button>
          ))}
        </div>

        <select
          value={currency}
          onChange={(e) => {
            setCurrency(e.target.value);
            if (principal && rate && time) runCalc(type, principal, rate, time, timeUnit, freq, e.target.value);
          }}
          aria-label="Currency Unit"
          className="rmb-input px-3 py-2 text-xs font-semibold"
        >
          <option value="$">USD / Dollar ($)</option>
          <option value="₹">INR (₹)</option>
          <option value="€">EUR (€)</option>
          <option value="£">GBP (£)</option>
          <option value="¥">JPY (¥)</option>
          <option value="AED ">AED</option>
        </select>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCalc();
        }}
        className="space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
              Principal ({currency})
            </label>
            <input
              type="text"
              inputMode="decimal"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              className="rmb-input w-full px-4 py-2.5 font-mono text-base"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
              Annual Rate (%)
            </label>
            <input
              type="text"
              inputMode="decimal"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="rmb-input w-full px-4 py-2.5 font-mono text-base"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
              Time Period
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                inputMode="decimal"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="rmb-input w-full px-3 py-2.5 font-mono text-base"
              />
              <select
                value={timeUnit}
                onChange={(e) => setTimeUnit(e.target.value as 'years' | 'months' | 'days')}
                className="rmb-input px-2.5 py-2 text-xs font-semibold"
              >
                <option value="years">Yrs</option>
                <option value="months">Mos</option>
                <option value="days">Days</option>
              </select>
            </div>
          </div>
          {type === 'compound' && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
                Compounding
              </label>
              <select
                value={freq}
                onChange={(e) => setFreq(Number(e.target.value))}
                className="rmb-input w-full px-3 py-2.5 text-sm font-medium"
              >
                <option value={1}>Annually (1/yr)</option>
                <option value={2}>Semi-Annually (2/yr)</option>
                <option value={4}>Quarterly (4/yr)</option>
                <option value={12}>Monthly (12/yr)</option>
                <option value={365}>Daily (365/yr)</option>
              </select>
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
            onClick={() => {
              setPrincipal('');
              setRate('');
              setTime('');
              setResult(null);
              setError(null);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFE5F2] bg-white px-4 py-2.5 text-sm font-medium text-[#18213B] hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
        </div>
      </form>

      <ResultPanel result={result} error={error} />
    </div>
  );
};

// 16. AREA AND PERIMETER CALCULATOR
const SHAPE_2D_CONFIG: Record<Shape2D, { label: string; fields: string[]; defaults: string[] }> = {
  rectangle: { label: 'Rectangle', fields: ['Length (l)', 'Width (w)'], defaults: ['12', '8'] },
  square: { label: 'Square', fields: ['Side (s)'], defaults: ['9'] },
  'triangle-bh': { label: 'Triangle (Base & Height)', fields: ['Base (b)', 'Height (h)'], defaults: ['10', '6'] },
  'triangle-sss': { label: 'Triangle (3 Sides)', fields: ['Side a', 'Side b', 'Side c'], defaults: ['5', '12', '13'] },
  circle: { label: 'Circle', fields: ['Radius (r)'], defaults: ['7'] },
  parallelogram: { label: 'Parallelogram', fields: ['Base (b)', 'Height (h)', 'Slant Side'], defaults: ['10', '6', '7'] },
  trapezoid: { label: 'Trapezoid', fields: ['Base a', 'Base b', 'Height (h)', 'Side c', 'Side d'], defaults: ['8', '14', '5', '6', '6'] },
};

const ALLOWED_LENGTH_UNITS = ['cm', 'm', 'km', 'in', 'ft'];
export const AreaPerimeterWidget: React.FC<{ defaultUnit?: string }> = ({ defaultUnit = 'cm' }) => {
  const initialUnit = ALLOWED_LENGTH_UNITS.includes(defaultUnit) ? defaultUnit : 'cm';
  const [shape, setShape] = useState<Shape2D>('rectangle');
  const [unit, setUnit] = useState(initialUnit);
  const [vals, setVals] = useState<string[]>(SHAPE_2D_CONFIG.rectangle.defaults);
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    calculateAreaAndPerimeter('rectangle', [12, 8], initialUnit)
  );
  const [error, setError] = useState<string | null>(null);

  const runCalc = (sh = shape, arr = vals, u = unit) => {
    try {
      setError(null);
      const parsed = arr.map((s) => {
        const n = parseStrictNumber(s);
        if (n === null) throw new Error('Please fill in all dimension fields with valid numbers.');
        return n;
      });
      setResult(calculateAreaAndPerimeter(sh, parsed, u));
    } catch (e) {
      setResult(null);
      setError((e as Error).message);
    }
  };

  const cfg = SHAPE_2D_CONFIG[shape];

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#F5F7FF] p-1.5 dark:bg-[#0B1020]">
          {(Object.keys(SHAPE_2D_CONFIG) as Shape2D[]).map((sh) => (
            <button
              key={sh}
              type="button"
              onClick={() => {
                setShape(sh);
                const defs = SHAPE_2D_CONFIG[sh].defaults;
                setVals(defs);
                runCalc(sh, defs, unit);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                shape === sh
                  ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
                  : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400'
              }`}
            >
              {SHAPE_2D_CONFIG[sh].label}
            </button>
          ))}
        </div>

        <select
          value={unit}
          onChange={(e) => {
            setUnit(e.target.value);
            runCalc(shape, vals, e.target.value);
          }}
          aria-label="Measurement Unit"
          className="rmb-input px-3 py-2 text-xs font-semibold"
        >
          <option value="cm">cm</option>
          <option value="m">m</option>
          <option value="km">km</option>
          <option value="in">in</option>
          <option value="ft">ft</option>
        </select>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCalc();
        }}
        className="space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {cfg.fields.map((label, idx) => (
            <div key={label}>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
                {label} ({unit})
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={vals[idx] ?? ''}
                onChange={(e) => {
                  const next = [...vals];
                  next[idx] = e.target.value;
                  setVals(next);
                }}
                className="rmb-input w-full px-4 py-2.5 font-mono text-base"
              />
            </div>
          ))}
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
              setVals(cfg.fields.map(() => ''));
              setResult(null);
              setError(null);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFE5F2] bg-white px-4 py-2.5 text-sm font-medium text-[#18213B] hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
        </div>
      </form>

      <ResultPanel result={result} error={error} />
    </div>
  );
};

// 17. VOLUME CALCULATOR
const SHAPE_3D_CONFIG: Record<Shape3D, { label: string; fields: string[]; defaults: string[] }> = {
  cylinder: { label: 'Cylinder', fields: ['Radius (r)', 'Height (h)'], defaults: ['4', '10'] },
  cube: { label: 'Cube', fields: ['Edge Length (a)'], defaults: ['5'] },
  cuboid: { label: 'Cuboid', fields: ['Length (l)', 'Width (w)', 'Height (h)'], defaults: ['8', '5', '4'] },
  cone: { label: 'Cone', fields: ['Radius (r)', 'Height (h)'], defaults: ['3', '7'] },
  sphere: { label: 'Sphere', fields: ['Radius (r)'], defaults: ['6'] },
  hemisphere: { label: 'Hemisphere', fields: ['Radius (r)'], defaults: ['6'] },
};

export const VolumeWidget: React.FC<{ defaultUnit?: string }> = ({ defaultUnit = 'cm' }) => {
  const initialUnit = ['cm', 'm', 'in', 'ft'].includes(defaultUnit) ? defaultUnit : 'cm';
  const [shape, setShape] = useState<Shape3D>('cylinder');
  const [unit, setUnit] = useState(initialUnit);
  const [vals, setVals] = useState<string[]>(SHAPE_3D_CONFIG.cylinder.defaults);
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    calculateVolume3D('cylinder', [4, 10], initialUnit)
  );
  const [error, setError] = useState<string | null>(null);

  const runCalc = (sh = shape, arr = vals, u = unit) => {
    try {
      setError(null);
      const parsed = arr.map((s) => {
        const n = parseStrictNumber(s);
        if (n === null) throw new Error('Please enter valid numbers for all dimensions.');
        return n;
      });
      setResult(calculateVolume3D(sh, parsed, u));
    } catch (e) {
      setResult(null);
      setError((e as Error).message);
    }
  };

  const cfg = SHAPE_3D_CONFIG[shape];

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#F5F7FF] p-1.5 dark:bg-[#0B1020]">
          {(Object.keys(SHAPE_3D_CONFIG) as Shape3D[]).map((sh) => (
            <button
              key={sh}
              type="button"
              onClick={() => {
                setShape(sh);
                const defs = SHAPE_3D_CONFIG[sh].defaults;
                setVals(defs);
                runCalc(sh, defs, unit);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                shape === sh
                  ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
                  : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400'
              }`}
            >
              {SHAPE_3D_CONFIG[sh].label}
            </button>
          ))}
        </div>

        <select
          value={unit}
          onChange={(e) => {
            setUnit(e.target.value);
            runCalc(shape, vals, e.target.value);
          }}
          aria-label="Measurement Unit"
          className="rmb-input px-3 py-2 text-xs font-semibold"
        >
          <option value="cm">cm</option>
          <option value="m">m</option>
          <option value="in">in</option>
          <option value="ft">ft</option>
        </select>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCalc();
        }}
        className="space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {cfg.fields.map((label, idx) => (
            <div key={label}>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
                {label} ({unit})
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={vals[idx] ?? ''}
                onChange={(e) => {
                  const next = [...vals];
                  next[idx] = e.target.value;
                  setVals(next);
                }}
                className="rmb-input w-full px-4 py-2.5 font-mono text-base"
              />
            </div>
          ))}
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
              setVals(cfg.fields.map(() => ''));
              setResult(null);
              setError(null);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFE5F2] bg-white px-4 py-2.5 text-sm font-medium text-[#18213B] hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
        </div>
      </form>

      <ResultPanel result={result} error={error} />
    </div>
  );
};

// 18. GEOMETRY CALCULATOR
const GEOMETRY_MODES: Record<GeometryMode, { label: string; fields: string[]; defaults: string[] }> = {
  pythagoras: { label: 'Right Triangle (Pythagoras)', fields: ['Leg a', 'Leg b'], defaults: ['3', '4'] },
  'circle-sector': { label: 'Circle Sector & Arc', fields: ['Radius (r)', 'Central Angle θ (°)'], defaults: ['10', '60'] },
  'regular-polygon': { label: 'Regular Polygon', fields: ['Number of Sides (n)', 'Side Length (s)'], defaults: ['6', '8'] },
  'coordinate-2d': { label: '2D Distance & Midpoint', fields: ['x₁', 'y₁', 'x₂', 'y₂'], defaults: ['2', '3', '8', '11'] },
  'triangle-angles': { label: 'Triangle Missing Angle', fields: ['Angle A (°)', 'Angle B (°)'], defaults: ['55', '65'] },
};

export const GeometryWidget: React.FC<{ defaultUnit?: string }> = ({ defaultUnit = 'cm' }) => {
  const initialUnit = ['cm', 'm', 'units'].includes(defaultUnit) ? defaultUnit : 'cm';
  const [mode, setMode] = useState<GeometryMode>('pythagoras');
  const [unit, setUnit] = useState(initialUnit);
  const [vals, setVals] = useState<string[]>(GEOMETRY_MODES.pythagoras.defaults);
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    calculateGeometry('pythagoras', [3, 4], initialUnit)
  );
  const [error, setError] = useState<string | null>(null);

  const runCalc = (m = mode, arr = vals, u = unit) => {
    try {
      setError(null);
      const parsed = arr.map((s) => {
        const n = parseStrictNumber(s);
        if (n === null) throw new Error('Please fill in all fields with valid numeric values.');
        return n;
      });
      setResult(calculateGeometry(m, parsed, u));
    } catch (e) {
      setResult(null);
      setError((e as Error).message);
    }
  };

  const cfg = GEOMETRY_MODES[mode];

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#F5F7FF] p-1.5 dark:bg-[#0B1020]">
          {(Object.keys(GEOMETRY_MODES) as GeometryMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                const defs = GEOMETRY_MODES[m].defaults;
                setVals(defs);
                runCalc(m, defs, unit);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === m
                  ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
                  : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400'
              }`}
            >
              {GEOMETRY_MODES[m].label}
            </button>
          ))}
        </div>

        <select
          value={unit}
          onChange={(e) => {
            setUnit(e.target.value);
            runCalc(mode, vals, e.target.value);
          }}
          aria-label="Unit"
          className="rmb-input px-3 py-2 text-xs font-semibold"
        >
          <option value="cm">cm</option>
          <option value="m">m</option>
          <option value="units">units</option>
        </select>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCalc();
        }}
        className="space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cfg.fields.map((label, idx) => (
            <div key={label}>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
                {label}
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={vals[idx] ?? ''}
                onChange={(e) => {
                  const next = [...vals];
                  next[idx] = e.target.value;
                  setVals(next);
                }}
                className="rmb-input w-full px-4 py-2.5 font-mono text-base"
              />
            </div>
          ))}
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
              setVals(cfg.fields.map(() => ''));
              setResult(null);
              setError(null);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFE5F2] bg-white px-4 py-2.5 text-sm font-medium text-[#18213B] hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
        </div>
      </form>

      <ResultPanel result={result} error={error} />
    </div>
  );
};

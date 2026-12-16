import React, { useState } from 'react';
import { Play, RotateCcw, Sparkles } from 'lucide-react';
import {
  calculateHCF,
  calculateLCM,
  checkPrimeNumber,
  factorizeInteger,
  parseStrictNumber,
  simplifyAlgebraExpression,
  solveLinearEquation,
  solveQuadraticEquation,
} from '../../utils/mathEngine';
import { StandardCalcOutput } from '../../types/math';
import { ResultPanel } from './ResultPanel';

// 5 & 7. ALGEBRA CALCULATOR & SIMPLIFYING EXPRESSIONS CALCULATOR
export const AlgebraSimplifierWidget: React.FC<{
  allowEval?: boolean;
  defaultExpr?: string;
}> = ({ allowEval = true, defaultExpr = '3(2x + 4) - 2(x - 5)' }) => {
  const [expr, setExpr] = useState(defaultExpr);
  const [xVal, setXVal] = useState('');
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    simplifyAlgebraExpression(defaultExpr)
  );
  const [error, setError] = useState<string | null>(null);

  const runCalc = (eRaw = expr, xRaw = xVal) => {
    try {
      setError(null);
      let evalVars: Record<string, number> | undefined;
      if (allowEval && xRaw.trim() !== '') {
        const parsed = parseStrictNumber(xRaw);
        if (parsed === null) throw new Error('Optional value for x must be a valid number.');
        evalVars = { x: parsed };
      }
      setResult(simplifyAlgebraExpression(eRaw, evalVars));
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
            Algebraic Expression
          </label>
          <input
            type="text"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            placeholder="e.g., 3(2x + 4) - 2(x - 5) or (x + 3)^2 - 9"
            className="rmb-input w-full px-4 py-2.5 font-mono text-base"
          />
          <p className="mt-1.5 text-xs text-[#64708A] dark:text-slate-400">
            Supports variables (x, y, z), powers (x^2), parentheses, and constant division.
          </p>
        </div>

        {allowEval && (
          <div className="max-w-xs">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
              Evaluate at x = (Optional)
            </label>
            <input
              type="text"
              inputMode="decimal"
              value={xVal}
              onChange={(e) => setXVal(e.target.value)}
              placeholder="Leave blank to simplify only"
              className="rmb-input w-full px-4 py-2 font-mono text-sm"
            />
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
              setExpr('');
              setXVal('');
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
              const ex = allowEval ? '2(x^2 + 3x) - (x^2 - 4x + 7)' : '4(2x + 3y) - 3(x - y) + 5';
              setExpr(ex);
              setXVal(allowEval ? '2' : '');
              runCalc(ex, allowEval ? '2' : '');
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

// 6. LINEAR EQUATION SOLVER
export const EquationSolverWidget: React.FC = () => {
  const [eq, setEq] = useState('2(x + 3) - 4 = 5x - 10');
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    solveLinearEquation('2(x + 3) - 4 = 5x - 10')
  );
  const [error, setError] = useState<string | null>(null);

  const runCalc = (raw = eq) => {
    try {
      setError(null);
      setResult(solveLinearEquation(raw));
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
            Linear Equation (Include =)
          </label>
          <input
            type="text"
            value={eq}
            onChange={(e) => setEq(e.target.value)}
            placeholder="e.g., 3x + 7 = 22 or 4(t - 2) = 2t + 6"
            className="rmb-input w-full px-4 py-2.5 font-mono text-base"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#312E81] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
          >
            <Play className="h-4 w-4" />
            <span>Solve Equation</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setEq('');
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
              const ex = '5(x - 2) + 3 = 2x + 11';
              setEq(ex);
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

// 7. QUADRATIC EQUATION SOLVER
export const QuadraticSolverWidget: React.FC = () => {
  const [a, setA] = useState('1');
  const [b, setB] = useState('-5');
  const [c, setC] = useState('6');
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    solveQuadraticEquation('1', '-5', '6')
  );
  const [error, setError] = useState<string | null>(null);

  const runCalc = (va = a, vb = b, vc = c) => {
    try {
      setError(null);
      setResult(solveQuadraticEquation(va, vb, vc));
    } catch (e) {
      setResult(null);
      setError((e as Error).message);
    }
  };

  return (
    <div>
      <div className="mb-4 rounded-xl bg-[#F5F7FF] px-4 py-3 font-mono text-sm font-semibold text-[#312E81] dark:bg-[#0B1020] dark:text-indigo-300">
        Standard Form: ({a || 'a'})x² + ({b || 'b'})x + ({c || 'c'}) = 0
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCalc();
        }}
        className="space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
              Coefficient a (x²)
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
              Coefficient b (x)
            </label>
            <input
              type="text"
              inputMode="decimal"
              value={b}
              onChange={(e) => setB(e.target.value)}
              className="rmb-input w-full px-4 py-2.5 font-mono text-base"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
              Constant c
            </label>
            <input
              type="text"
              inputMode="decimal"
              value={c}
              onChange={(e) => setC(e.target.value)}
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
            <span>Solve Quadratic</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setA('');
              setB('');
              setC('');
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
              setA('1');
              setB('2');
              setC('5');
              runCalc('1', '2', '5');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5B82E]/50 bg-[#F5B82E]/10 px-4 py-2.5 text-sm font-medium text-amber-800 hover:bg-[#F5B82E]/20 dark:text-amber-300"
          >
            <Sparkles className="h-4 w-4 text-[#F5B82E]" />
            <span>Complex Roots Example</span>
          </button>
        </div>
      </form>

      <ResultPanel result={result} error={error} />
    </div>
  );
};

// 8 & 9. LCM & HCF/GCD WIDGETS
export const LcmHcfWidget: React.FC<{ mode: 'lcm' | 'hcf' }> = ({ mode }) => {
  const defaultVal = mode === 'lcm' ? '12, 18, 30' : '48, 180';
  const [input, setInput] = useState(defaultVal);
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    mode === 'lcm' ? calculateLCM(defaultVal) : calculateHCF(defaultVal)
  );
  const [error, setError] = useState<string | null>(null);

  const runCalc = (raw = input) => {
    try {
      setError(null);
      setResult(mode === 'lcm' ? calculateLCM(raw) : calculateHCF(raw));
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
            Enter Two or More Integers (comma or space separated)
          </label>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., 24, 36, 60"
            className="rmb-input w-full px-4 py-2.5 font-mono text-base"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#312E81] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
          >
            <Play className="h-4 w-4" />
            <span>Calculate {mode === 'lcm' ? 'LCM' : 'HCF / GCD'}</span>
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
              const ex = mode === 'lcm' ? '15, 20, 45' : '84, 126, 210';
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

// 10 & 11. PRIME CHECKER & FACTORIZATION WIDGETS
export const PrimeOrFactorWidget: React.FC<{ mode: 'prime' | 'factor' }> = ({ mode }) => {
  const defaultVal = mode === 'prime' ? '197' : '360';
  const [input, setInput] = useState(defaultVal);
  const [result, setResult] = useState<StandardCalcOutput | null>(() =>
    mode === 'prime' ? checkPrimeNumber(defaultVal) : factorizeInteger(defaultVal)
  );
  const [error, setError] = useState<string | null>(null);

  const runCalc = (raw = input) => {
    try {
      setError(null);
      setResult(mode === 'prime' ? checkPrimeNumber(raw) : factorizeInteger(raw));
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
        <div className="max-w-md">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
            {mode === 'prime' ? 'Integer to Test' : 'Positive Integer (≥ 2)'}
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === 'prime' ? 'e.g., 197' : 'e.g., 360'}
            className="rmb-input w-full px-4 py-2.5 font-mono text-base"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#312E81] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
          >
            <Play className="h-4 w-4" />
            <span>{mode === 'prime' ? 'Check Primality' : 'Factorize'}</span>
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
              const ex = mode === 'prime' ? '997' : '2520';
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

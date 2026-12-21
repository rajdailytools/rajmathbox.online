import React from 'react';
import {
  AverageCalculatorWidget,
  FractionCalculatorWidget,
  PercentageCalculatorWidget,
  ScientificCalculatorWidget,
} from './ArithmeticTools';
import {
  AlgebraSimplifierWidget,
  EquationSolverWidget,
  LcmHcfWidget,
  PrimeOrFactorWidget,
  QuadraticSolverWidget,
} from './AlgebraNumberTools';
import {
  AreaPerimeterWidget,
  GeometryWidget,
  InterestWidget,
  ProfitLossWidget,
  RatioProportionWidget,
  VolumeWidget,
} from './FinanceGeometryTools';

interface CalculatorRendererProps {
  slug: string;
  defaultCurrency?: string;
  defaultUnit?: string;
}

export const CalculatorRenderer: React.FC<CalculatorRendererProps> = ({
  slug,
  defaultCurrency,
  defaultUnit,
}) => {
  switch (slug) {
    case 'percentage-calculator':
      return <PercentageCalculatorWidget />;
    case 'fraction-calculator':
      return <FractionCalculatorWidget />;
    case 'scientific-calculator':
      return <ScientificCalculatorWidget />;
    case 'average-calculator':
      return <AverageCalculatorWidget />;
    case 'algebra-calculator':
      return <AlgebraSimplifierWidget allowEval={true} defaultExpr="3(2x + 4) - 2(x - 5)" />;
    case 'equation-solver':
      return <EquationSolverWidget />;
    case 'quadratic-equation-solver':
      return <QuadraticSolverWidget />;
    case 'simplifying-expressions-calculator':
      return <AlgebraSimplifierWidget allowEval={false} defaultExpr="(x + 3)^2 - (x^2 - 4)" />;
    case 'lcm-calculator':
      return <LcmHcfWidget mode="lcm" />;
    case 'hcf-gcd-calculator':
      return <LcmHcfWidget mode="hcf" />;
    case 'prime-number-checker':
      return <PrimeOrFactorWidget mode="prime" />;
    case 'factorization-calculator':
      return <PrimeOrFactorWidget mode="factor" />;
    case 'ratio-and-proportion-calculator':
      return <RatioProportionWidget />;
    case 'profit-and-loss-calculator':
      return <ProfitLossWidget defaultCurrency={defaultCurrency} />;
    case 'simple-and-compound-interest-calculator':
      return <InterestWidget defaultCurrency={defaultCurrency} />;
    case 'area-and-perimeter-calculator':
      return <AreaPerimeterWidget defaultUnit={defaultUnit} />;
    case 'volume-calculator':
      return <VolumeWidget defaultUnit={defaultUnit} />;
    case 'geometry-calculator':
      return <GeometryWidget defaultUnit={defaultUnit} />;
    default:
      return null;
  }
};

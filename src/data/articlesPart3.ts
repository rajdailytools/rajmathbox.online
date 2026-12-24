import { MathArticle } from '../types/math';

export const ARTICLES_PART_3: MathArticle[] = [
  {
    slug: 'exponents-and-powers-explained',
    title: 'Exponents and Powers Explained',
    category: 'Algebra',
    readTime: '6 min read',
    seoTitle: 'Exponents and Powers Explained – Laws, Rules & Examples | RajMathBox',
    seoDescription: 'Learn exponents and powers with clear laws of indices, negative and zero exponents, fractional powers, and worked mathematical examples.',
    excerpt: 'Understand base, exponent, negative powers, and the fundamental laws of exponents with solved examples.',
    intro: 'An exponent tells you how many times a base number is multiplied by itself. Powers simplify repeated multiplication across algebra, scientific notation, physics, and compound interest formulas.',
    sections: [
      {
        heading: 'Core Laws of Exponents',
        paragraphs: [
          'For any non-zero real numbers a and b and real exponents m and n, exponent laws allow rapid simplification without expanding long products.',
        ],
        formulas: [
          'Product Rule: aᵐ × aⁿ = aᵐ⁺ⁿ',
          'Quotient Rule: aᵐ ÷ aⁿ = aᵐ⁻ⁿ',
          'Power of a Power: (aᵐ)ⁿ = aᵐⁿ',
          'Zero Exponent: a⁰ = 1 (for a ≠ 0)',
          'Negative Exponent: a⁻ⁿ = 1 / aⁿ',
          'Fractional Exponent: a^(m/n) = ⁿ√(aᵐ)',
        ],
        example: {
          title: 'Simplifying Combined Powers',
          steps: [
            'Simplify (2³ × 2⁴) ÷ 2⁵.',
            'Apply the product rule: 2³⁺⁴ = 2⁷.',
            'Apply the quotient rule: 2⁷⁻⁵ = 2² = 4.',
          ],
          answer: '4',
        },
      },
    ],
    faqs: [
      {
        question: 'Why does any non-zero number raised to the power 0 equal 1?',
        answer: 'By the quotient rule, aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰. Since any non-zero value divided by itself equals 1, a⁰ = 1.',
      },
      {
        question: 'What is the difference between (−3)² and −3²?',
        answer: '(−3)² = (−3)(−3) = 9, whereas −3² = −(3×3) = −9 because exponents take precedence over the unary minus sign.',
      },
    ],
    relatedToolSlugs: ['scientific-calculator', 'algebra-calculator', 'simplifying-expressions-calculator'],
    relatedArticleSlugs: ['logarithms-explained', 'important-algebra-formulas'],
  },
  {
    slug: 'logarithms-explained',
    title: 'Logarithms Explained',
    category: 'Algebra',
    readTime: '7 min read',
    seoTitle: 'Logarithms Explained – Rules, Natural Log & Examples | RajMathBox',
    seoDescription: 'Master logarithms, common log (base 10), natural log (ln), change-of-base formula, and logarithm laws with step-by-step examples.',
    excerpt: 'Learn how logarithms invert exponents, including log₁₀, natural log (ln), and change-of-base calculations.',
    intro: 'A logarithm answers the question: to what power must a base b be raised to produce a positive number x? If bʸ = x, then log_b(x) = y (where b > 0, b ≠ 1, and x > 0).',
    sections: [
      {
        heading: 'Essential Logarithm Laws',
        paragraphs: [
          'Logarithms convert multiplication into addition, division into subtraction, and exponents into scalar multipliers—making them indispensable in science, finance, and calculus.',
        ],
        formulas: [
          'Product Rule: log_b(MN) = log_b(M) + log_b(N)',
          'Quotient Rule: log_b(M/N) = log_b(M) − log_b(N)',
          'Power Rule: log_b(Mᵏ) = k · log_b(M)',
          'Change of Base: log_b(x) = ln(x) / ln(b) = log₁₀(x) / log₁₀(b)',
          'Identity Values: log_b(1) = 0 and log_b(b) = 1',
        ],
        example: {
          title: 'Evaluating a Logarithm Using Change of Base',
          steps: [
            'Find log₂(32).',
            'Since 2⁵ = 32, directly log₂(32) = 5.',
            'Check via change of base: log₁₀(32) ÷ log₁₀(2) ≈ 1.50515 ÷ 0.30103 = 5.',
          ],
          answer: '5',
        },
      },
    ],
    faqs: [
      {
        question: 'Can you take the logarithm of zero or a negative number in real math?',
        answer: 'No. Because a positive base raised to any real power is strictly positive, log_b(x) is defined only for x > 0 in real numbers.',
      },
      {
        question: 'What is the difference between log and ln?',
        answer: 'In standard calculators, log means base-10 logarithm (log₁₀) while ln means natural logarithm with base e ≈ 2.71828.',
      },
    ],
    relatedToolSlugs: ['scientific-calculator', 'simple-and-compound-interest-calculator'],
    relatedArticleSlugs: ['exponents-and-powers-explained', 'differentiation-basics'],
  },
  {
    slug: 'simultaneous-equations-guide',
    title: 'Simultaneous Equations',
    category: 'Algebra',
    readTime: '6 min read',
    seoTitle: 'Simultaneous Equations – Substitution & Elimination Methods | RajMathBox',
    seoDescription: 'Solve systems of two linear equations with clear substitution and elimination methods, geometric interpretation, and worked examples.',
    excerpt: 'Learn how to solve pairs of linear equations in two variables using substitution and elimination.',
    intro: 'Simultaneous equations (systems of equations) share the same unknown variables that must be satisfied at the same time. For two linear equations in x and y, the solution represents the intersection point of two lines.',
    sections: [
      {
        heading: 'Substitution and Elimination Methods',
        paragraphs: [
          'Substitution isolates one variable in terms of the other and plugs it into the second equation. Elimination adds or subtracts scaled equations so one variable cancels immediately.',
        ],
        formulas: [
          'a₁x + b₁y = c₁',
          'a₂x + b₂y = c₂',
          'Unique solution exists when a₁b₂ − a₂b₁ ≠ 0',
        ],
        example: {
          title: 'Solving by Elimination',
          steps: [
            'System: 2x + y = 11 and x − y = 4.',
            'Add both equations: (2x + y) + (x − y) = 11 + 4 ⇒ 3x = 15 ⇒ x = 5.',
            'Substitute x = 5 into x − y = 4 ⇒ 5 − y = 4 ⇒ y = 1.',
            'Verify in first equation: 2(5) + 1 = 11 ✓.',
          ],
          answer: '(x, y) = (5, 1)',
        },
      },
    ],
    faqs: [
      {
        question: 'When does a pair of linear equations have no solution?',
        answer: 'When the two lines are parallel (same slope, different y-intercept), meaning a₁/a₂ = b₁/b₂ ≠ c₁/c₂.',
      },
    ],
    relatedToolSlugs: ['equation-solver', 'algebra-calculator'],
    relatedArticleSlugs: ['how-to-solve-linear-equations', 'matrices-and-determinants-guide'],
  },
  {
    slug: 'sequences-and-series-guide',
    title: 'Sequences and Series',
    category: 'Algebra',
    readTime: '7 min read',
    seoTitle: 'Sequences and Series – Arithmetic (AP) & Geometric (GP) Formulas | RajMathBox',
    seoDescription: 'Understand arithmetic progressions (AP) and geometric progressions (GP), nth term formulas, finite sums, and infinite GP sums.',
    excerpt: 'Master arithmetic and geometric progressions with nth-term and sum formulas plus worked examples.',
    intro: 'A sequence is an ordered list of numbers following a defined pattern, while a series is the sum of those terms. Arithmetic and geometric progressions form the foundation of discrete modeling and financial math.',
    sections: [
      {
        heading: 'Arithmetic & Geometric Progressions',
        paragraphs: [
          'In an Arithmetic Progression (AP), consecutive terms differ by a constant d. In a Geometric Progression (GP), consecutive terms share a constant ratio r.',
        ],
        formulas: [
          'AP nth term: aₙ = a₁ + (n − 1)d',
          'AP sum: Sₙ = (n / 2) × (2a₁ + (n − 1)d)',
          'GP nth term: aₙ = a₁ · rⁿ⁻¹',
          'GP sum (r ≠ 1): Sₙ = a₁(1 − rⁿ) / (1 − r)',
          'Infinite GP (|r| < 1): S∞ = a₁ / (1 − r)',
        ],
        example: {
          title: 'Sum of First 10 Odd Numbers',
          steps: [
            'Sequence: 1, 3, 5, ... has a₁ = 1, d = 2, n = 10.',
            'S₁₀ = (10 / 2) × (2(1) + 9(2)) = 5 × 20 = 100.',
          ],
          answer: '100',
        },
      },
    ],
    faqs: [
      {
        question: 'When does an infinite geometric series converge?',
        answer: 'It converges to a finite sum a₁ / (1 − r) strictly when the absolute value of the common ratio satisfies |r| < 1.',
      },
    ],
    relatedToolSlugs: ['scientific-calculator', 'simple-and-compound-interest-calculator'],
    relatedArticleSlugs: ['important-algebra-formulas', 'introduction-to-calculus'],
  },
  {
    slug: 'trigonometric-identities-and-ratios',
    title: 'Trigonometric Identities & Ratios',
    category: 'Trigonometry',
    readTime: '7 min read',
    seoTitle: 'Trigonometric Identities & Ratios – Complete Formula Guide | RajMathBox',
    seoDescription: 'Learn sine, cosine, tangent, reciprocal ratios, Pythagorean identities, and angle-sum identities with clear worked examples.',
    excerpt: 'Review fundamental trig ratios, reciprocal relations, Pythagorean identities, and double-angle formulas.',
    intro: 'Trigonometric identities are equations involving trigonometric functions that remain true for every valid angle. They let you simplify complex expressions and solve right- and oblique-triangle problems accurately.',
    sections: [
      {
        heading: 'Core Ratios & Identities',
        paragraphs: [
          'For a right triangle with angle θ, opposite side O, adjacent side A, and hypotenuse H, every trig function derives from simple side ratios.',
        ],
        formulas: [
          'sin θ = O/H | cos θ = A/H | tan θ = O/A = sin θ / cos θ',
          'Pythagorean: sin²θ + cos²θ = 1',
          '1 + tan²θ = sec²θ | 1 + cot²θ = csc²θ',
          'Double Angle: sin(2θ) = 2 sin θ cos θ | cos(2θ) = cos²θ − sin²θ',
        ],
        example: {
          title: 'Finding cos θ from sin θ',
          steps: [
            'Given acute angle θ with sin θ = 3/5.',
            'Using sin²θ + cos²θ = 1: cos²θ = 1 − (3/5)² = 1 − 9/25 = 16/25.',
            'Since θ is acute (cos θ > 0), cos θ = 4/5 = 0.8.',
          ],
          answer: 'cos θ = 4/5 (0.8)',
        },
      },
    ],
    faqs: [
      {
        question: 'What is the value of sin(30°) and cos(60°)?',
        answer: 'Both sin(30°) and cos(60°) equal exactly 0.5 (1/2) because 30° and 60° are complementary angles.',
      },
    ],
    relatedToolSlugs: ['scientific-calculator', 'geometry-calculator'],
    relatedArticleSlugs: ['trigonometry-basics-and-formulas', 'heights-and-distances-trigonometry'],
  },
  {
    slug: 'heights-and-distances-trigonometry',
    title: 'Heights and Distances',
    category: 'Trigonometry',
    readTime: '6 min read',
    seoTitle: 'Heights and Distances – Angle of Elevation & Depression Guide | RajMathBox',
    seoDescription: 'Solve real-world height and distance problems using angles of elevation, angles of depression, and tangent/sine ratios.',
    excerpt: 'Use angles of elevation and depression with trigonometric ratios to measure tall objects and distances.',
    intro: 'Heights and distances apply right-triangle trigonometry directly to surveying, architecture, navigation, and engineering whenever direct measurement is impractical.',
    sections: [
      {
        heading: 'Angles of Elevation and Depression',
        paragraphs: [
          'The angle of elevation measures upward from the horizontal line of sight to an elevated object. The angle of depression measures downward from the horizontal to an object below.',
        ],
        formulas: [
          'tan(θ) = Opposite Height / Horizontal Distance',
          'Height h = d × tan(θ)',
        ],
        example: {
          title: 'Height of a Vertical Tower',
          steps: [
            'An observer stands 40 m from a tower base and sees the top at an elevation angle of 45°.',
            'h = 40 × tan(45°) = 40 × 1 = 40 m.',
          ],
          answer: '40 meters',
        },
      },
    ],
    faqs: [
      {
        question: 'Does observer eye height affect the result?',
        answer: 'Yes. Add the observer’s eye height above the ground to the computed triangle height if the line of sight does not start at ground level.',
      },
    ],
    relatedToolSlugs: ['scientific-calculator', 'geometry-calculator'],
    relatedArticleSlugs: ['trigonometric-identities-and-ratios', 'geometry-basic-concepts-and-formulas'],
  },
  {
    slug: 'introduction-to-calculus',
    title: 'Introduction to Calculus: Limits & Continuity',
    category: 'Calculus',
    readTime: '8 min read',
    seoTitle: 'Introduction to Calculus – Limits & Continuity Explained | RajMathBox',
    seoDescription: 'Understand the foundations of calculus: what a limit means, how continuity works, and how they connect to derivatives and integrals.',
    excerpt: 'Explore limits, continuity, and the two core branches of calculus: differential and integral.',
    intro: 'Calculus is the mathematics of continuous change. Rather than studying static values, calculus investigates instantaneous rates of change (derivatives) and accumulated totals (integrals), both built on the idea of a limit.',
    sections: [
      {
        heading: 'Limits and Continuity',
        paragraphs: [
          'A limit lim(x→a) f(x) = L describes the value f(x) approaches as x gets arbitrarily close to a, even if f(a) itself is undefined. A function is continuous at x = a when the limit exists, f(a) is defined, and they are equal.',
        ],
        formulas: [
          'lim(x→a) f(x) = L (when left-hand limit = right-hand limit = L)',
          'Continuity at a: lim(x→a) f(x) = f(a)',
        ],
        example: {
          title: 'Evaluating a Removable Limit',
          steps: [
            'Find lim(x→2) (x² − 4) / (x − 2).',
            'Factor the numerator: ((x − 2)(x + 2)) / (x − 2) = x + 2 for x ≠ 2.',
            'Substitute x = 2: 2 + 2 = 4.',
          ],
          answer: '4',
        },
      },
    ],
    faqs: [
      {
        question: 'Must a function be defined at x = a for its limit at a to exist?',
        answer: 'No. Limits depend only on values near a, not on f(a) itself.',
      },
    ],
    relatedToolSlugs: ['scientific-calculator', 'quadratic-equation-solver', 'algebra-calculator'],
    relatedArticleSlugs: ['differentiation-basics', 'integration-basics'],
  },
  {
    slug: 'differentiation-basics',
    title: 'Differentiation Basics',
    category: 'Calculus',
    readTime: '7 min read',
    seoTitle: 'Differentiation Basics – Derivative Rules & Examples | RajMathBox',
    seoDescription: 'Learn derivatives from first principles, power rule, product rule, quotient rule, chain rule, and practical slope/rate-of-change examples.',
    excerpt: 'Master the power, product, quotient, and chain rules for finding derivatives and instantaneous slopes.',
    intro: 'The derivative f′(x) measures the instantaneous rate of change of a function—geometrically, the slope of the tangent line to the curve at point x.',
    sections: [
      {
        heading: 'Core Derivative Rules',
        paragraphs: [
          'Once the limit definition is established, symbolic differentiation rules let you compute derivatives of polynomials, trig functions, and exponentials rapidly.',
        ],
        formulas: [
          'Power Rule: d/dx (xⁿ) = n · xⁿ⁻¹',
          'Constant Rule: d/dx (c) = 0',
          'Product Rule: (uv)′ = u′v + uv′',
          'Quotient Rule: (u/v)′ = (u′v − uv′) / v²',
          'Chain Rule: d/dx [f(g(x))] = f′(g(x)) · g′(x)',
        ],
        example: {
          title: 'Finding the Slope of a Parabola',
          steps: [
            'Given f(x) = 3x² − 4x + 7, differentiate term by term.',
            'f′(x) = 6x − 4.',
            'At x = 2, slope = 6(2) − 4 = 8.',
          ],
          answer: 'f′(2) = 8',
        },
      },
    ],
    faqs: [
      {
        question: 'What does a derivative equal to zero mean?',
        answer: 'Points where f′(x) = 0 are stationary (critical) points—candidates for local maxima, local minima, or horizontal inflection points.',
      },
    ],
    relatedToolSlugs: ['quadratic-equation-solver', 'scientific-calculator'],
    relatedArticleSlugs: ['introduction-to-calculus', 'integration-basics'],
  },
  {
    slug: 'integration-basics',
    title: 'Integration Basics',
    category: 'Calculus',
    readTime: '7 min read',
    seoTitle: 'Integration Basics – Definite & Indefinite Integrals | RajMathBox',
    seoDescription: 'Understand antiderivatives, indefinite integrals with constant C, definite integrals, and area under a curve using the Fundamental Theorem of Calculus.',
    excerpt: 'Learn indefinite and definite integrals, the reverse power rule, and how integration finds area.',
    intro: 'Integration reverses differentiation (antiderivatives) and measures accumulated quantities such as area under a curve, total distance from velocity, and solid volume.',
    sections: [
      {
        heading: 'Indefinite and Definite Integrals',
        paragraphs: [
          'An indefinite integral represents a family of antiderivatives differing by a constant C. A definite integral evaluates the signed area between bounds a and b.',
        ],
        formulas: [
          'Power Rule (n ≠ −1): ∫ xⁿ dx = xⁿ⁺¹ / (n + 1) + C',
          'Natural Log Case: ∫ (1/x) dx = ln|x| + C',
          'Fundamental Theorem: ∫[a to b] f(x) dx = F(b) − F(a)',
        ],
        example: {
          title: 'Area Under y = x² from 0 to 3',
          steps: [
            'Antiderivative: F(x) = x³ / 3.',
            'Evaluate F(3) − F(0) = 27/3 − 0 = 9.',
          ],
          answer: '9 square units',
        },
      },
    ],
    faqs: [
      {
        question: 'Why must we add + C to indefinite integrals?',
        answer: 'Because the derivative of any constant is 0, multiple functions share the same derivative and differ by an arbitrary constant C.',
      },
    ],
    relatedToolSlugs: ['scientific-calculator', 'area-and-perimeter-calculator'],
    relatedArticleSlugs: ['differentiation-basics', 'introduction-to-calculus'],
  },
  {
    slug: 'range-variance-and-standard-deviation',
    title: 'Range, Variance and Standard Deviation',
    category: 'Statistics and Probability',
    readTime: '7 min read',
    seoTitle: 'Range, Variance & Standard Deviation Explained | RajMathBox',
    seoDescription: 'Learn how to measure data spread using range, population variance, sample variance, and standard deviation with step-by-step worked examples.',
    excerpt: 'Measure how tightly or widely numbers spread around the mean using range, variance, and standard deviation.',
    intro: 'Two datasets can share the exact same average yet behave completely differently. Measures of dispersion—range, variance, and standard deviation—quantify how spread out values are around the mean.',
    sections: [
      {
        heading: 'Formulas for Spread',
        paragraphs: [
          'Population variance divides by N, while sample variance divides by n − 1 (Bessel’s correction) for an unbiased estimate.',
        ],
        formulas: [
          'Range = Maximum − Minimum',
          'Population Variance: σ² = Σ(xᵢ − μ)² / N',
          'Sample Variance: s² = Σ(xᵢ − x̄)² / (n − 1)',
          'Standard Deviation: σ = √σ² | s = √s²',
        ],
        example: {
          title: 'Population Variance of {2, 4, 6, 8}',
          steps: [
            'Mean μ = (2 + 4 + 6 + 8) / 4 = 5.',
            'Squared deviations: (2−5)²=9, (4−5)²=1, (6−5)²=1, (8−5)²=9.',
            'σ² = (9 + 1 + 1 + 9) / 4 = 20 / 4 = 5.',
            'σ = √5 ≈ 2.2361.',
          ],
          answer: 'Range = 6, σ² = 5, σ ≈ 2.2361',
        },
      },
    ],
    faqs: [
      {
        question: 'Why is standard deviation often preferred over variance?',
        answer: 'Variance is expressed in squared units, while standard deviation returns to the exact same units as the original data.',
      },
    ],
    relatedToolSlugs: ['average-calculator', 'scientific-calculator'],
    relatedArticleSlugs: ['statistics-mean-median-and-mode', 'probability-basic-concepts-and-examples'],
  },
  {
    slug: 'permutations-and-combinations',
    title: 'Permutations and Combinations',
    category: 'Statistics and Probability',
    readTime: '6 min read',
    seoTitle: 'Permutations (nPr) and Combinations (nCr) Explained | RajMathBox',
    seoDescription: 'Understand the difference between permutations (order matters) and combinations (order does not matter) with factorial formulas and examples.',
    excerpt: 'Count ordered arrangements (nPr) and unordered selections (nCr) accurately using factorial formulas.',
    intro: 'Combinatorics helps calculate the number of possible outcomes in probability, scheduling, cryptography, and discrete mathematics without listing every case manually.',
    sections: [
      {
        heading: 'Order Matters vs. Order Does Not Matter',
        paragraphs: [
          'Use permutations when arrangement order changes the outcome (such as race rankings or PIN codes). Use combinations when selecting a group where order does not matter (such as choosing committee members).',
        ],
        formulas: [
          'Permutation: nPr = n! / (n − r)!',
          'Combination: nCr = n! / [r!(n − r)!]',
          'Relationship: nCr = nPr / r!',
        ],
        example: {
          title: 'Choosing 3 Students from 7',
          steps: [
            'Order does not matter, so use 7C3.',
            '7C3 = 7! / (3! × 4!) = (7 × 6 × 5) / (3 × 2 × 1) = 35.',
          ],
          answer: '35 combinations',
        },
      },
    ],
    faqs: [
      {
        question: 'What is 0! (zero factorial)?',
        answer: 'By mathematical definition, 0! = 1, ensuring combination and permutation formulas work consistently when r = n or r = 0.',
      },
    ],
    relatedToolSlugs: ['scientific-calculator', 'fraction-calculator'],
    relatedArticleSlugs: ['probability-basic-concepts-and-examples', 'range-variance-and-standard-deviation'],
  },
  {
    slug: 'matrices-and-determinants-guide',
    title: 'Matrices and Determinants',
    category: 'Advanced Mathematics',
    readTime: '7 min read',
    seoTitle: 'Matrices and Determinants – Operations & 2×2 Inverse | RajMathBox',
    seoDescription: 'Learn matrix addition, multiplication, 2×2 determinants, and inverse matrices with clear notation and step-by-step examples.',
    excerpt: 'Understand matrix dimensions, multiplication rules, determinants, and solving linear systems.',
    intro: 'A matrix is a rectangular array of numbers arranged in rows and columns. Matrices power computer graphics, physics transformations, machine learning, and systems of linear equations.',
    sections: [
      {
        heading: '2×2 Determinant and Inverse',
        paragraphs: [
          'For matrix multiplication A(m×n) · B(n×p), inner dimensions must match. For a square 2×2 matrix, the determinant reveals whether the matrix is invertible.',
        ],
        formulas: [
          'If A = [[a, b], [c, d]], then det(A) = ad − bc',
          'Inverse (when det(A) ≠ 0): A⁻¹ = (1 / det(A)) · [[d, −b], [−c, a]]',
        ],
        example: {
          title: 'Determinant of a 2×2 Matrix',
          steps: [
            'Let A = [[4, 3], [2, 5]].',
            'det(A) = (4 × 5) − (3 × 2) = 20 − 6 = 14.',
            'Since 14 ≠ 0, A is invertible.',
          ],
          answer: 'det(A) = 14',
        },
      },
    ],
    faqs: [
      {
        question: 'Is matrix multiplication commutative (AB = BA)?',
        answer: 'No. In general, AB ≠ BA even when both products are defined.',
      },
    ],
    relatedToolSlugs: ['equation-solver', 'scientific-calculator'],
    relatedArticleSlugs: ['simultaneous-equations-guide', 'complex-numbers-explained'],
  },
  {
    slug: 'complex-numbers-explained',
    title: 'Complex Numbers Explained',
    category: 'Advanced Mathematics',
    readTime: '6 min read',
    seoTitle: 'Complex Numbers Explained – Imaginary Unit i, Modulus & Roots | RajMathBox',
    seoDescription: 'Learn complex numbers a + bi, operations with the imaginary unit i = √(-1), conjugates, modulus, and links to quadratic roots.',
    excerpt: 'Understand the imaginary unit i, complex arithmetic, conjugates, modulus, and negative discriminants.',
    intro: 'Complex numbers extend the real number line into a two-dimensional plane by introducing the imaginary unit i, defined by i² = −1. Every quadratic equation has exactly two roots in the complex numbers.',
    sections: [
      {
        heading: 'Arithmetic & Modulus',
        paragraphs: [
          'A complex number has the form z = a + bi, where a is the real part and b is the imaginary part.',
        ],
        formulas: [
          'i² = −1 | Conjugate: z̄ = a − bi',
          'Modulus: |z| = √(a² + b²)',
          'Multiplication: (a + bi)(c + di) = (ac − bd) + (ad + bc)i',
        ],
        example: {
          title: 'Modulus of z = 3 + 4i',
          steps: [
            'Identify a = 3, b = 4.',
            '|z| = √(3² + 4²) = √(9 + 16) = √25 = 5.',
          ],
          answer: '5',
        },
      },
    ],
    faqs: [
      {
        question: 'When does a quadratic equation produce complex roots?',
        answer: 'When the discriminant Δ = b² − 4ac is strictly negative (Δ < 0), yielding a complex conjugate pair.',
      },
    ],
    relatedToolSlugs: ['quadratic-equation-solver', 'scientific-calculator'],
    relatedArticleSlugs: ['quadratic-equations-explained', 'matrices-and-determinants-guide'],
  },
  {
    slug: 'set-theory-and-functions',
    title: 'Set Theory, Functions and Relations',
    category: 'Advanced Mathematics',
    readTime: '7 min read',
    seoTitle: 'Set Theory, Functions and Relations Explained | RajMathBox',
    seoDescription: 'Learn unions, intersections, complements, domain, range, and injective/surjective functions with clear examples.',
    excerpt: 'Master set operations (∪, ∩, ′) alongside domain, codomain, range, and function types.',
    intro: 'Set theory provides the universal language of modern mathematics. Functions build directly on sets by assigning every input in a domain to exactly one output in a codomain.',
    sections: [
      {
        heading: 'Key Set Operations',
        paragraphs: [
          'Using union, intersection, difference, and complement, you can model overlapping groups, probability events, and logical conditions.',
        ],
        formulas: [
          'Union: A ∪ B = {x : x ∈ A or x ∈ B}',
          'Intersection: A ∩ B = {x : x ∈ A and x ∈ B}',
          'Inclusion–Exclusion: n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
        ],
        example: {
          title: 'Counting Union Size',
          steps: [
            'If n(A) = 20, n(B) = 15, and n(A ∩ B) = 6:',
            'n(A ∪ B) = 20 + 15 − 6 = 29.',
          ],
          answer: '29 elements',
        },
      },
    ],
    faqs: [
      {
        question: 'Can a function map two different inputs to the same output?',
        answer: 'Yes (for example, f(x) = x² maps both −2 and 2 to 4). What is forbidden is mapping one single input to two different outputs.',
      },
    ],
    relatedToolSlugs: ['algebra-calculator', 'quadratic-equation-solver'],
    relatedArticleSlugs: ['introduction-to-calculus', 'probability-basic-concepts-and-examples'],
  },
  {
    slug: 'unit-conversion-guide',
    title: 'Unit Conversion Guide',
    category: 'Practical Mathematics',
    readTime: '6 min read',
    seoTitle: 'Unit Conversion Guide – Metric & Imperial Factors | RajMathBox',
    seoDescription: 'Reference exact metric and imperial conversion factors for length, area, volume, and time with step-by-step dimensional analysis.',
    excerpt: 'Convert accurately between metric (mm, cm, m, km) and imperial (in, ft, yd, mi) units for length, area, and volume.',
    intro: 'Accurate unit conversion prevents costly mistakes in science, construction, cooking, and engineering. Always remember that area scales by the square of the length factor, and volume scales by the cube.',
    sections: [
      {
        heading: 'Standard Conversion Factors',
        paragraphs: [
          'Dimensional analysis multiplies your starting quantity by a unit fraction equal to 1 so unwanted units cancel cleanly.',
        ],
        formulas: [
          '1 in = 2.54 cm (exact) | 1 ft = 12 in = 30.48 cm',
          '1 m = 100 cm = 1000 mm | 1 km = 1000 m',
          '1 m² = 10,000 cm² | 1 m³ = 1,000,000 cm³ = 1,000 L',
        ],
        example: {
          title: 'Converting Square Meters to Square Centimeters',
          steps: [
            'Convert 2.5 m² to cm².',
            'Since 1 m = 100 cm, 1 m² = 100² = 10,000 cm².',
            '2.5 × 10,000 = 25,000 cm².',
          ],
          answer: '25,000 cm²',
        },
      },
    ],
    faqs: [
      {
        question: 'Why does 1 m² equal 10,000 cm² instead of 100 cm²?',
        answer: 'Because area has two length dimensions (length × width), you square the conversion factor: 100 × 100 = 10,000.',
      },
    ],
    relatedToolSlugs: ['area-and-perimeter-calculator', 'volume-calculator', 'ratio-and-proportion-calculator'],
    relatedArticleSlugs: ['area-and-perimeter-formulas', 'volume-formulas-for-3d-shapes'],
  },
  {
    slug: 'speed-distance-and-time',
    title: 'Speed, Distance and Time',
    category: 'Practical Mathematics',
    readTime: '6 min read',
    seoTitle: 'Speed, Distance and Time – Formulas & Unit Conversion | RajMathBox',
    seoDescription: 'Master speed = distance / time, average speed formulas, km/h to m/s conversions, and practical travel word problems.',
    excerpt: 'Calculate speed, distance, travel time, and convert cleanly between km/h and m/s.',
    intro: 'Speed connects distance traveled to elapsed time. Always verify that units match (for example, kilometers with hours, or meters with seconds) before plugging into formulas.',
    sections: [
      {
        heading: 'Core Equations & Conversions',
        paragraphs: [
          'Average speed across a multi-leg journey equals total distance divided by total time—never the simple arithmetic average of two speeds unless travel times are equal.',
        ],
        formulas: [
          'Speed = Distance / Time | Distance = Speed × Time | Time = Distance / Speed',
          'Convert km/h → m/s: multiply by 5/18',
          'Convert m/s → km/h: multiply by 18/5',
        ],
        example: {
          title: 'Converting 72 km/h to m/s',
          steps: [
            'Multiply 72 by 5/18.',
            '72 ÷ 18 = 4; 4 × 5 = 20.',
          ],
          answer: '20 m/s',
        },
      },
    ],
    faqs: [
      {
        question: 'If you drive 60 km/h going and 40 km/h returning the same distance, is average speed 50 km/h?',
        answer: 'No. Use harmonic mean 2ab/(a+b) = (2×60×40)/(60+40) = 48 km/h because you spend more time driving at the slower speed.',
      },
    ],
    relatedToolSlugs: ['ratio-and-proportion-calculator', 'average-calculator'],
    relatedArticleSlugs: ['unit-conversion-guide', 'work-and-time-problems'],
  },
  {
    slug: 'work-and-time-problems',
    title: 'Work and Time Problems',
    category: 'Practical Mathematics',
    readTime: '6 min read',
    seoTitle: 'Work and Time Problems – Combined Rate Formula & Examples | RajMathBox',
    seoDescription: 'Solve combined work, pipes, and task-rate word problems accurately using fraction addition and the LCM method.',
    excerpt: 'Use daily work rates and exact fractions to calculate combined completion time accurately.',
    intro: 'If a worker finishes a job in A days, their work rate is 1/A of the job per day. Combining independent rates lets you solve teamwork and pipe-filling problems quickly.',
    sections: [
      {
        heading: 'Combined Work Rate Formula',
        paragraphs: [
          'When two contributors work independently without interfering, add their individual rates together and take the reciprocal.',
        ],
        formulas: [
          'Combined Rate = (1 / A) + (1 / B)',
          'Combined Time = (A × B) / (A + B)',
        ],
        example: {
          title: 'Two Workers Completing One Task',
          steps: [
            'Worker A finishes in 6 days (rate 1/6/day), Worker B in 12 days (rate 1/12/day).',
            'Combined rate = 1/6 + 1/12 = 3/12 = 1/4 job/day.',
            'Total time = 4 days.',
          ],
          answer: '4 days',
        },
      },
    ],
    faqs: [
      {
        question: 'Can I use the LCM of times to avoid fractions?',
        answer: 'Yes. Set total work equal to LCM(A, B) units, find each worker’s integer units per day, and divide total work by combined units per day.',
      },
    ],
    relatedToolSlugs: ['fraction-calculator', 'lcm-calculator'],
    relatedArticleSlugs: ['how-to-calculate-fractions', 'hcf-and-lcm-complete-guide'],
  },
  {
    slug: 'discount-calculations-guide',
    title: 'Discount Calculations Guide',
    category: 'Practical Mathematics',
    readTime: '5 min read',
    seoTitle: 'Discount Calculations – Sale Price & Successive Discounts | RajMathBox',
    seoDescription: 'Calculate sale prices, discount amounts, original marked prices, and successive percentage discounts without errors.',
    excerpt: 'Find final sale price, discount percentage, and true combined value of successive discounts.',
    intro: 'Discounts are always applied to the Marked Price (MP) unless explicitly stated otherwise. Understanding successive discounts prevents a classic math mistake: two consecutive discounts never simply add together.',
    sections: [
      {
        heading: 'Single & Successive Discounts',
        paragraphs: [
          'A 20% discount followed by another 10% discount takes 10% off the already reduced price, giving a smaller combined discount than 30%.',
        ],
        formulas: [
          'Sale Price = MP × (1 − d/100)',
          'Equivalent Single Discount (d₁ then d₂) = d₁ + d₂ − (d₁ × d₂) / 100',
        ],
        example: {
          title: 'Successive 20% + 10% Discount on 1,000',
          steps: [
            'First 20% off: 1,000 × 0.80 = 800.',
            'Next 10% off: 800 × 0.90 = 720.',
            'Total discount = 280 out of 1,000 = 28% (not 30%).',
          ],
          answer: 'Sale Price = 720 (28% effective discount)',
        },
      },
    ],
    faqs: [
      {
        question: 'Does the order of successive discounts change the final price?',
        answer: 'No. Because multiplication is commutative (0.8 × 0.9 = 0.9 × 0.8 = 0.72), applying 20% then 10% gives the exact same price as 10% then 20%.',
      },
    ],
    relatedToolSlugs: ['percentage-calculator', 'profit-and-loss-calculator'],
    relatedArticleSlugs: ['percentage-meaning-and-calculation', 'profit-and-loss-mathematics'],
  },
];

import { MathArticle } from '../types/math';

export const ARTICLES_PART_2: MathArticle[] = [
  {
    slug: 'profit-and-loss-mathematics',
    title: 'Profit and Loss Mathematics',
    category: 'Ratios & Finance',
    readTime: '6 min read',
    seoTitle: 'Profit and Loss Mathematics – CP, SP, Formulas & Examples | RajMathBox',
    seoDescription: 'Master profit and loss formulas including Cost Price, Selling Price, Profit %, Loss %, and reverse calculations with solved examples.',
    excerpt: 'Calculate profit, loss, cost price, and selling price percentages accurately for commerce and exams.',
    intro: 'Profit and loss mathematics evaluates financial transactions using two baseline figures: Cost Price (CP), the amount paid to acquire an item, and Selling Price (SP), the amount received when selling it.',
    sections: [
      {
        heading: 'Core Profit and Loss Equations',
        paragraphs: [
          'When SP > CP, the transaction yields a profit. When CP > SP, it results in a loss. In standard arithmetic, both profit percentage and loss percentage are measured relative to Cost Price.',
        ],
        formulas: [
          'Profit = SP − CP  |  Profit % = (Profit / CP) × 100',
          'Loss = CP − SP  |  Loss % = (Loss / CP) × 100',
          'SP = CP × (1 + Profit%/100)  or  CP × (1 − Loss%/100)',
          'CP = SP / (1 + Profit%/100)  or  SP / (1 − Loss%/100)',
        ],
        example: {
          title: 'Finding Cost Price from Selling Price and Profit %',
          steps: [
            'An item sells for $660 at a 10% profit.',
            'CP = $660 ÷ (1 + 0.10) = $660 ÷ 1.10 = $600.',
            'Profit amount = $660 − $600 = $60.',
          ],
          answer: 'Cost Price = $600',
        },
      },
    ],
    faqs: [
      {
        question: 'Can I sell two items at the same price—one at 10% profit and one at 10% loss—and break even?',
        answer: 'No. When selling prices are equal and percentages match (say p%), the net result is always a loss of (p/10)% squared—here a 1% net loss.',
      },
    ],
    relatedToolSlugs: ['profit-and-loss-calculator', 'percentage-calculator', 'simple-and-compound-interest-calculator'],
    relatedArticleSlugs: ['percentage-meaning-and-calculation', 'simple-interest-vs-compound-interest', 'ratio-and-proportion-explained'],
  },
  {
    slug: 'simple-interest-vs-compound-interest',
    title: 'Simple Interest vs Compound Interest',
    category: 'Ratios & Finance',
    readTime: '6 min read',
    seoTitle: 'Simple Interest vs Compound Interest – Formulas & Comparison | RajMathBox',
    seoDescription: 'Compare simple interest and compound interest formulas, compounding frequencies, and long-term exponential growth with worked examples.',
    excerpt: 'See how linear simple interest differs from exponential compound interest over time.',
    intro: 'Interest represents the cost of borrowing money or the return earned on invested capital. Understanding the structural difference between simple and compound interest is essential for personal finance and quantitative exams.',
    sections: [
      {
        heading: 'Linear Growth vs. Exponential Compounding',
        paragraphs: [
          'Simple interest calculates interest strictly on the original Principal (P) every year, growing linearly. Compound interest adds earned interest back into the principal each compounding period, causing subsequent interest to earn interest itself.',
        ],
        formulas: [
          'Simple Interest: SI = (P × R × T) / 100,  Total = P + SI',
          'Compound Amount: A = P × (1 + r / n)^(n × t)',
          'Compound Interest: CI = A − P',
        ],
        example: {
          title: 'Comparing $10,000 at 8% for 3 Years (Annual Compounding)',
          steps: [
            'Simple Interest = (10,000 × 8 × 3) / 100 = $2,400 (Total = $12,400).',
            'Compound Amount = 10,000 × (1.08)³ = $12,597.12.',
            'Extra earned by compounding = $197.12.',
          ],
          answer: 'SI = $2,400 vs CI = $2,597.12',
        },
      },
    ],
    faqs: [
      {
        question: 'For 1 year with annual compounding, do SI and CI give the same amount?',
        answer: 'Yes. With annual compounding over exactly 1 year, Simple Interest and Compound Interest yield the exact same return.',
      },
    ],
    relatedToolSlugs: ['simple-and-compound-interest-calculator', 'percentage-calculator', 'profit-and-loss-calculator'],
    relatedArticleSlugs: ['percentage-meaning-and-calculation', 'profit-and-loss-mathematics', 'basic-mathematics-formulas'],
  },
  {
    slug: 'geometry-basic-concepts-and-formulas',
    title: 'Geometry: Basic Concepts and Formulas',
    category: 'Geometry',
    readTime: '7 min read',
    seoTitle: 'Geometry Basic Concepts and Formulas – Angles, Triangles & Circles | RajMathBox',
    seoDescription: 'Learn core geometry concepts: points, lines, angles, triangle theorems, Pythagorean theorem, regular polygons, and circle properties.',
    excerpt: 'Foundational Euclidean geometry laws covering angles, triangles, polygons, and coordinate distance.',
    intro: 'Geometry investigates the size, shape, position, and properties of figures in 2D and 3D space. From Euclid’s postulates to modern coordinate geometry, a handful of core theorems solve thousands of practical problems.',
    sections: [
      {
        heading: 'Angles, Triangles, and the Pythagorean Theorem',
        paragraphs: [
          'Complementary angles sum to 90°, supplementary angles sum to 180°, and the three interior angles of every Euclidean triangle always sum to 180°.',
          'In any right-angled triangle with legs a, b and hypotenuse c, the Pythagorean Theorem states a² + b² = c².',
        ],
        formulas: [
          'Triangle Interior Angle Sum: ∠A + ∠B + ∠C = 180°',
          'Pythagorean Theorem: c = √(a² + b²)',
          'Regular n-gon Interior Angle = ((n − 2) × 180°) / n',
          '2D Distance: d = √((x₂ − x₁)² + (y₂ − y₁)²)',
        ],
        example: {
          title: 'Interior Angle of a Regular Octagon (8 Sides)',
          steps: [
            'Sum of interior angles = (8 − 2) × 180° = 6 × 180° = 1080°.',
            'Divide by 8 equal angles: 1080° ÷ 8 = 135°.',
          ],
          answer: '135° per interior angle',
        },
      },
    ],
    faqs: [
      {
        question: 'What is the exterior angle sum of any convex polygon?',
        answer: 'Regardless of the number of sides, the exterior angles of any convex polygon always sum to 360°.',
      },
    ],
    relatedToolSlugs: ['geometry-calculator', 'area-and-perimeter-calculator', 'volume-calculator'],
    relatedArticleSlugs: ['area-and-perimeter-formulas', 'volume-formulas-for-3d-shapes', 'trigonometry-basics-and-formulas'],
  },
  {
    slug: 'area-and-perimeter-formulas',
    title: 'Area and Perimeter Formulas',
    category: 'Geometry',
    readTime: '6 min read',
    seoTitle: 'Area and Perimeter Formulas for All 2D Shapes | RajMathBox',
    seoDescription: 'Complete guide to area and perimeter formulas for squares, rectangles, triangles (including Heron’s formula), circles, parallelograms, and trapezoids.',
    excerpt: 'Every essential 2D area and perimeter formula with Heron’s triangle calculation.',
    intro: 'Perimeter measures the total outer boundary length of a 2D figure (in linear units such as cm or m), whereas area measures the enclosed flat surface (in square units such as cm² or m²).',
    sections: [
      {
        heading: 'Standard 2D Shape Formulas',
        paragraphs: [
          'Keep linear units consistent before substituting dimensions into any area or perimeter formula.',
        ],
        formulas: [
          'Square: Area = s²,  Perimeter = 4s',
          'Rectangle: Area = l × w,  Perimeter = 2(l + w)',
          'Triangle: Area = ½ × b × h  |  Heron: √(s(s−a)(s−b)(s−c))',
          'Circle: Area = πr²,  Circumference = 2πr',
          'Trapezoid: Area = ((a + b) / 2) × h',
        ],
        example: {
          title: 'Finding Triangle Area Using Heron’s Formula (Sides 5, 12, 13)',
          steps: [
            'Semi-perimeter s = (5 + 12 + 13) ÷ 2 = 15.',
            'Area = √(15 × (15−5) × (15−12) × (15−13)) = √(15 × 10 × 3 × 2).',
            'Area = √900 = 30 square units.',
          ],
          answer: 'Area = 30 sq units, Perimeter = 30 units',
        },
      },
    ],
    faqs: [
      {
        question: 'Why does changing radius double circumference but quadruple circle area?',
        answer: 'Circumference is proportional to r (linear), while area is proportional to r² (quadratic), so doubling r multiplies area by 2² = 4.',
      },
    ],
    relatedToolSlugs: ['area-and-perimeter-calculator', 'geometry-calculator', 'volume-calculator'],
    relatedArticleSlugs: ['volume-formulas-for-3d-shapes', 'mensuration-formulas-for-exams', 'geometry-basic-concepts-and-formulas'],
  },
  {
    slug: 'volume-formulas-for-3d-shapes',
    title: 'Volume Formulas for 3D Shapes',
    category: 'Geometry',
    readTime: '6 min read',
    seoTitle: 'Volume Formulas for 3D Shapes – Cube, Cylinder, Cone & Sphere | RajMathBox',
    seoDescription: 'Master 3D volume and surface area formulas for cubes, cuboids, cylinders, cones, spheres, and hemispheres with solved examples.',
    excerpt: 'Calculate 3D space capacity and surface areas for prisms, cones, cylinders, and spheres.',
    intro: 'Volume quantifies the three-dimensional space occupied by a solid object in cubic units (cm³, m³). Most uniform solids follow the prism principle: Base Area × Height, while pointed solids like cones take one-third of that capacity.',
    sections: [
      {
        heading: 'Key 3D Solid Volume & Surface Area Formulas',
        paragraphs: [
          'Always distinguish between perpendicular height (h) and slant height (l = √(r² + h²)) when working with cones.',
        ],
        formulas: [
          'Cube: V = a³,  TSA = 6a²',
          'Cuboid: V = lwh,  TSA = 2(lw + wh + lh)',
          'Cylinder: V = πr²h,  TSA = 2πr(r + h)',
          'Cone: V = (1/3)πr²h,  TSA = πr(r + √(r² + h²))',
          'Sphere: V = (4/3)πr³,  SA = 4πr²',
        ],
        example: {
          title: 'Volume of a Cone with Radius 3 cm and Height 7 cm',
          steps: [
            'Apply V = (1/3) × π × r² × h.',
            'Substitute r = 3, h = 7: V = (1/3) × π × 9 × 7 = 21π.',
            'Using π ≈ 3.14159, V ≈ 65.97 cm³.',
          ],
          answer: '21π ≈ 65.97 cm³',
        },
      },
    ],
    faqs: [
      {
        question: 'How many liters are in 1 cubic meter (1 m³)?',
        answer: '1 cubic meter equals exactly 1,000 liters (and 1,000 cm³ equals 1 liter).',
      },
    ],
    relatedToolSlugs: ['volume-calculator', 'area-and-perimeter-calculator', 'geometry-calculator'],
    relatedArticleSlugs: ['area-and-perimeter-formulas', 'mensuration-formulas-for-exams', 'geometry-basic-concepts-and-formulas'],
  },
  {
    slug: 'mensuration-formulas-for-exams',
    title: 'Mensuration Formulas for Exams',
    category: 'Geometry',
    readTime: '7 min read',
    seoTitle: 'Mensuration Formulas for Competitive Exams – 2D & 3D Cheat Sheet | RajMathBox',
    seoDescription: 'High-yield 2D and 3D mensuration formulas, curved vs total surface area rules, and exam problem shortcuts with worked examples.',
    excerpt: 'A high-yield mensuration guide combining 2D shapes, 3D solids, and unit conversion shortcuts.',
    intro: 'Mensuration combines geometry and measurement to solve practical problems involving fields, tanks, pipes, spheres, and melting/recasting solids—topics tested heavily in competitive exams.',
    sections: [
      {
        heading: 'Recasting Solids & Conservation of Volume',
        paragraphs: [
          'Whenever one metallic solid (such as a sphere) is melted and recast into smaller spheres or a cylinder, total volume remains conserved (Volume before = Volume after).',
          'Another frequent exam shortcut: if every linear dimension of a 2D figure scales by k, area scales by k². In 3D solids, surface area scales by k² and volume scales by k³.',
        ],
        example: {
          title: 'Recasting a Sphere of Radius 6 cm into Spheres of Radius 2 cm',
          steps: [
            'Number of small spheres = Volume(large) ÷ Volume(small).',
            'Since (4/3)π cancels out, count = R³ ÷ r³ = 6³ ÷ 2³.',
            'Compute: 216 ÷ 8 = 27 small spheres.',
          ],
          answer: '27 small spheres',
        },
      },
    ],
    faqs: [
      {
        question: 'When should I use 22/7 vs 3.14159 for π in exams?',
        answer: 'Use 22/7 when radii or heights are multiples of 7 (unless the exam specifically instructs 3.14). Otherwise use high-precision π.',
      },
    ],
    relatedToolSlugs: ['volume-calculator', 'area-and-perimeter-calculator', 'geometry-calculator'],
    relatedArticleSlugs: ['volume-formulas-for-3d-shapes', 'area-and-perimeter-formulas', 'mathematics-preparation-tips-for-competitive-exams'],
  },
  {
    slug: 'number-system-complete-guide',
    title: 'Number System: Complete Guide',
    category: 'Number Theory',
    readTime: '7 min read',
    seoTitle: 'Number System Complete Guide – Natural, Whole, Integers, Rational & Real | RajMathBox',
    seoDescription: 'Understand the classification of numbers: natural, whole, integers, rational, irrational, real, and complex numbers with clear examples.',
    excerpt: 'Explore every number set from natural counting numbers to irrational and complex numbers.',
    intro: 'Every calculation sits inside a structured hierarchy of number sets. Knowing whether a value is natural, integer, rational, irrational, or complex helps clarify domain rules and equation solutions.',
    sections: [
      {
        heading: 'Hierarchy of Real & Complex Numbers',
        paragraphs: [
          'Each number set expands the previous one to allow new operations—subtraction led to negative integers, division led to rationals, and square roots of non-squares or negative values led to irrationals and complex numbers.',
        ],
        subSections: [
          {
            heading: 'Standard Number Sets',
            paragraphs: ['From innermost to broadest:'],
            bullets: [
              'Natural Numbers (ℕ): {1, 2, 3, ...}',
              'Whole Numbers (W): {0, 1, 2, 3, ...}',
              'Integers (ℤ): {..., -2, -1, 0, 1, 2, ...}',
              'Rational Numbers (ℚ): Fractions p/q where p, q ∈ ℤ and q ≠ 0 (terminating or repeating decimals)',
              'Irrational Numbers: Non-terminating, non-repeating decimals like √2, π, and e',
              'Complex Numbers (ℂ): Numbers of the form a + bi where i = √(−1)',
            ],
          },
        ],
        example: {
          title: 'Classifying √16 vs √18',
          steps: [
            '√16 = 4, which is Natural, Whole, Integer, Rational, and Real.',
            '√18 = 3√2 ≈ 4.24264..., which is Irrational and Real.',
          ],
          answer: '√16 is Rational (4); √18 is Irrational',
        },
      },
    ],
    faqs: [
      {
        question: 'Is 0 a rational number?',
        answer: 'Yes. 0 can be written as 0/1 (integer numerator, non-zero integer denominator), so 0 is rational.',
      },
    ],
    relatedToolSlugs: ['prime-number-checker', 'fraction-calculator', 'quadratic-equation-solver'],
    relatedArticleSlugs: ['what-are-prime-numbers', 'fractions-vs-decimals', 'divisibility-rules-from-2-to-11'],
  },
  {
    slug: 'divisibility-rules-from-2-to-11',
    title: 'Divisibility Rules from 2 to 11',
    category: 'Number Theory',
    readTime: '6 min read',
    seoTitle: 'Divisibility Rules from 2 to 11 with Easy Examples | RajMathBox',
    seoDescription: 'Quick divisibility tests for numbers 2, 3, 4, 5, 6, 7, 8, 9, 10, and 11 to speed up mental math, factoring, and fraction reduction.',
    excerpt: 'Test divisibility instantly without long division using rules for 2 through 11.',
    intro: 'Divisibility rules let you determine immediately whether a large integer divides evenly by 2, 3, 4, 5, 6, 7, 8, 9, 10, or 11—invaluable for simplifying fractions and factoring integers.',
    sections: [
      {
        heading: 'Complete Divisibility Checklist (2 to 11)',
        paragraphs: [
          'Combine prime divisibility rules to check composite divisors such as 6 (must pass both 2 and 3) or 12 (must pass both 3 and 4).',
        ],
        subSections: [
          {
            heading: 'Rules by Divisor',
            paragraphs: ['Apply these mental checks:'],
            bullets: [
              'By 2: Last digit is even (0, 2, 4, 6, 8).',
              'By 3: Sum of all digits is divisible by 3.',
              'By 4: Last two digits form a number divisible by 4.',
              'By 5: Last digit is 0 or 5.',
              'By 6: Divisible by both 2 and 3.',
              'By 7: Double the last digit and subtract from the rest; result is divisible by 7.',
              'By 8: Last three digits form a number divisible by 8.',
              'By 9: Sum of all digits is divisible by 9.',
              'By 10: Last digit is 0.',
              'By 11: Difference between sum of odd-placed digits and even-placed digits is 0 or a multiple of 11.',
            ],
          },
        ],
        example: {
          title: 'Testing 2,728 for Divisibility by 11',
          steps: [
            'Odd positions (1st & 3rd): 2 + 2 = 4.',
            'Even positions (2nd & 4th): 7 + 8 = 15.',
            'Difference: |4 − 15| = 11, which is divisible by 11.',
          ],
          answer: '2,728 is divisible by 11 (2,728 = 11 × 248)',
        },
      },
    ],
    faqs: [
      {
        question: 'If a number is divisible by 3, is it always divisible by 9?',
        answer: 'No. For example, 12 is divisible by 3 (digit sum = 3) but not by 9. However, every multiple of 9 is always divisible by 3.',
      },
    ],
    relatedToolSlugs: ['factorization-calculator', 'hcf-gcd-calculator', 'prime-number-checker'],
    relatedArticleSlugs: ['factors-and-multiples-explained', 'what-are-prime-numbers', 'hcf-and-lcm-complete-guide'],
  },
  {
    slug: 'squares-and-square-roots',
    title: 'Squares and Square Roots',
    category: 'Arithmetic',
    readTime: '6 min read',
    seoTitle: 'Squares and Square Roots – Properties, Estimation & Examples | RajMathBox',
    seoDescription: 'Learn perfect squares, square root properties, unit-digit rules, and how to simplify or estimate square roots accurately.',
    excerpt: 'Master squaring numbers, identifying perfect squares, and simplifying radical expressions.',
    intro: 'Squaring a number multiplies it by itself (n² = n × n), while the principal square root (√n) finds the non-negative value whose square equals n.',
    sections: [
      {
        heading: 'Properties of Perfect Squares',
        paragraphs: [
          'A quick diagnostic test: no integer ending in 2, 3, 7, or 8 (or ending in an odd number of zeros) can ever be a perfect square.',
          'Also, √(a × b) = √a × √b for non-negative numbers, whereas √(a + b) does NOT equal √a + √b.',
        ],
        formulas: ['(a × b)² = a² × b²', '√(a × b) = √a × √b  (a, b ≥ 0)', '√(a / b) = √a / √b  (a ≥ 0, b > 0)'],
        example: {
          title: 'Simplifying √72 Without a Calculator',
          steps: [
            'Factor out the largest perfect square dividing 72: 72 = 36 × 2.',
            'Apply √(36 × 2) = √36 × √2.',
            'Result: 6√2 ≈ 8.485.',
          ],
          answer: '6√2',
        },
      },
    ],
    faqs: [
      {
        question: 'Why does √(−16) produce an error in real-number calculators?',
        answer: 'Because squaring any real number yields a non-negative value, the square root of a negative number is imaginary (4i) rather than real.',
      },
    ],
    relatedToolSlugs: ['scientific-calculator', 'quadratic-equation-solver', 'geometry-calculator'],
    relatedArticleSlugs: ['cubes-and-cube-roots', 'quadratic-equations-explained', 'basic-mathematics-formulas'],
  },
  {
    slug: 'cubes-and-cube-roots',
    title: 'Cubes and Cube Roots',
    category: 'Arithmetic',
    readTime: '5 min read',
    seoTitle: 'Cubes and Cube Roots – Formulas, Negative Roots & Examples | RajMathBox',
    seoDescription: 'Understand perfect cubes, cube root properties, why negative numbers have real cube roots, and how to simplify cube roots.',
    excerpt: 'Learn how cubing scales numbers and volumes, and why cube roots work on negative inputs.',
    intro: 'Cubing a number raises it to the third power (n³ = n × n × n). Unlike square roots, the cube root (∛n) is defined across all real numbers—including negative numbers.',
    sections: [
      {
        heading: 'Cube Properties and Negative Real Cube Roots',
        paragraphs: [
          'Because (−a)³ = −(a³), every negative real number has a unique real cube root. For instance, ∛(−64) = −4 because (−4) × (−4) × (−4) = −64.',
          'In prime factorization, a positive integer is a perfect cube if and only if every prime exponent is a multiple of 3.',
        ],
        formulas: ['∛(a³) = a for all real a', '∛(−a) = −∛a'],
        example: {
          title: 'Finding ∛1728 Using Prime Factorization',
          steps: [
            'Factor 1728 = 2⁶ × 3³.',
            'Divide each prime exponent by 3: 2^(6/3) × 3^(3/3) = 2² × 3¹.',
            'Multiply: 4 × 3 = 12.',
          ],
          answer: '12',
        },
      },
    ],
    faqs: [
      {
        question: 'What are the cubes of 1 through 10?',
        answer: '1, 8, 27, 64, 125, 216, 343, 512, 729, and 1000.',
      },
    ],
    relatedToolSlugs: ['scientific-calculator', 'volume-calculator', 'factorization-calculator'],
    relatedArticleSlugs: ['squares-and-square-roots', 'volume-formulas-for-3d-shapes', 'factors-and-multiples-explained'],
  },
  {
    slug: 'bodmas-rule-explained',
    title: 'BODMAS Rule Explained',
    category: 'Foundations',
    readTime: '5 min read',
    seoTitle: 'BODMAS Rule Explained – Order of Operations with Examples | RajMathBox',
    seoDescription: 'Master the BODMAS / PEMDAS order of operations rule—Brackets, Orders, Division, Multiplication, Addition, Subtraction—with common pitfalls.',
    excerpt: 'Avoid ambiguous math errors by mastering exact left-to-right BODMAS operator precedence.',
    intro: 'When an expression contains multiple operations, evaluating them from left to right without precedence gives the wrong result. BODMAS (also known as PEMDAS) establishes the universal order of operations.',
    sections: [
      {
        heading: 'Step-by-Step BODMAS Precedence',
        paragraphs: [
          'Importantly, Division and Multiplication share equal precedence and are evaluated left-to-right; similarly, Addition and Subtraction share equal precedence and run left-to-right.',
        ],
        subSections: [
          {
            heading: 'What Each Letter Stands For',
            paragraphs: ['Evaluate in this hierarchy:'],
            bullets: [
              'B — Brackets / Parentheses: ( ), [ ], { } from innermost outward',
              'O — Orders: Exponents, powers, and roots (e.g., 3², √16)',
              'DM — Division & Multiplication: Equal priority, left to right',
              'AS — Addition & Subtraction: Equal priority, left to right',
            ],
          },
        ],
        example: {
          title: 'Evaluating 24 ÷ 4 × 3 + (5 − 2)²',
          steps: [
            'Brackets first: (5 − 2) = 3 → 24 ÷ 4 × 3 + 3².',
            'Orders (exponents): 3² = 9 → 24 ÷ 4 × 3 + 9.',
            'Division & Multiplication left-to-right: 24 ÷ 4 = 6, then 6 × 3 = 18.',
            'Addition: 18 + 9 = 27.',
          ],
          answer: '27',
        },
      },
    ],
    faqs: [
      {
        question: 'Does Multiplication always come before Division in BODMAS?',
        answer: 'No. Division and Multiplication have equal priority and must be evaluated strictly from left to right.',
      },
    ],
    relatedToolSlugs: ['scientific-calculator', 'algebra-calculator', 'simplifying-expressions-calculator'],
    relatedArticleSlugs: ['basic-mathematics-formulas', 'important-algebra-formulas', 'algebraic-expressions-and-identities'],
  },
  {
    slug: 'trigonometry-basics-and-formulas',
    title: 'Trigonometry Basics and Formulas',
    category: 'Geometry',
    readTime: '7 min read',
    seoTitle: 'Trigonometry Basics and Formulas – sin, cos, tan & Identities | RajMathBox',
    seoDescription: 'Learn right-triangle trigonometry ratios (SOHCAHTOA), standard angle values, radian conversion, and Pythagorean trigonometric identities.',
    excerpt: 'Understand sine, cosine, tangent, standard angles (0°–90°), and core trig identities.',
    intro: 'Trigonometry studies the relationship between side lengths and angles in triangles. Its six functions—sine, cosine, tangent, and their reciprocals—underpin physics, engineering, navigation, and wave mechanics.',
    sections: [
      {
        heading: 'SOHCAHTOA and Core Trigonometric Identities',
        paragraphs: [
          'In a right triangle relative to an acute angle θ, sine is Opposite/Hypotenuse, cosine is Adjacent/Hypotenuse, and tangent is Opposite/Adjacent.',
        ],
        formulas: [
          'sin(θ) = Opposite / Hypotenuse,  cos(θ) = Adjacent / Hypotenuse',
          'tan(θ) = sin(θ) / cos(θ) = Opposite / Adjacent',
          'Pythagorean Identity: sin²(θ) + cos²(θ) = 1',
          'Degrees to Radians: rad = deg × (π / 180)',
        ],
        example: {
          title: 'Finding Height Using Tangent',
          steps: [
            'Standing 20 m from a tree, the angle of elevation to the top is 30°.',
            'tan(30°) = Height ÷ 20 ⇒ Height = 20 × tan(30°).',
            'Since tan(30°) = 1/√3 ≈ 0.5774, Height ≈ 11.55 m.',
          ],
          answer: '≈ 11.55 meters',
        },
      },
    ],
    faqs: [
      {
        question: 'Why is tan(90°) undefined?',
        answer: 'Because tan(θ) = sin(θ)/cos(θ) and cos(90°) = 0, evaluating tan(90°) would require division by zero.',
      },
    ],
    relatedToolSlugs: ['scientific-calculator', 'geometry-calculator', 'area-and-perimeter-calculator'],
    relatedArticleSlugs: ['geometry-basic-concepts-and-formulas', 'squares-and-square-roots', 'basic-mathematics-formulas'],
  },
  {
    slug: 'statistics-mean-median-and-mode',
    title: 'Statistics: Mean, Median and Mode',
    category: 'Statistics',
    readTime: '6 min read',
    seoTitle: 'Statistics: Mean, Median and Mode Explained with Examples | RajMathBox',
    seoDescription: 'Learn how to calculate mean, median, mode, and range, and understand which measure of central tendency best fits skewed datasets.',
    excerpt: 'Compare the three central tendency measures and calculate them step-by-step on real datasets.',
    intro: 'Descriptive statistics condenses raw data into meaningful summaries. Mean, median, and mode are the three primary measures of central tendency—each revealing a different aspect of a distribution.',
    sections: [
      {
        heading: 'Calculating Mean, Median, and Mode',
        paragraphs: [
          'The mean sums all values and divides by count. The median is the middle value after sorting in ascending order (or the average of the two middle values for an even count). The mode is the most frequently occurring value.',
        ],
        example: {
          title: 'Analyzing the Dataset: 4, 7, 2, 7, 9, 13',
          steps: [
            'Sort ascending: 2, 4, 7, 7, 9, 13 (n = 6).',
            'Mean = (2 + 4 + 7 + 7 + 9 + 13) ÷ 6 = 42 ÷ 6 = 7.',
            'Median = average of 3rd and 4th terms = (7 + 7) ÷ 2 = 7.',
            'Mode = 7 (appears twice, more than any other value).',
          ],
          answer: 'Mean = 7, Median = 7, Mode = 7',
        },
      },
    ],
    faqs: [
      {
        question: 'Can a dataset have no mode or multiple modes?',
        answer: 'Yes. If every value appears once, there is no mode. If two values tie for highest frequency, the dataset is bimodal.',
      },
    ],
    relatedToolSlugs: ['average-calculator', 'percentage-calculator', 'scientific-calculator'],
    relatedArticleSlugs: ['average-formula-and-examples', 'probability-basic-concepts-and-examples', 'basic-mathematics-formulas'],
  },
  {
    slug: 'probability-basic-concepts-and-examples',
    title: 'Probability: Basic Concepts and Examples',
    category: 'Statistics',
    readTime: '6 min read',
    seoTitle: 'Probability Basic Concepts and Solved Examples | RajMathBox',
    seoDescription: 'Learn probability formulas, sample spaces, complementary events, and independent vs mutually exclusive events with dice and card examples.',
    excerpt: 'Quantify uncertainty between 0 and 1 using sample spaces, complements, and multiplication rules.',
    intro: 'Probability measures how likely an event is to occur on a scale from 0 (impossible) to 1 (certain), often expressed as a fraction, decimal, or percentage.',
    sections: [
      {
        heading: 'Classical Probability & Complement Rule',
        paragraphs: [
          'When all outcomes in a sample space are equally likely, the probability of event E equals the number of favorable outcomes divided by the total number of possible outcomes.',
        ],
        formulas: [
          'P(E) = Favorable Outcomes / Total Possible Outcomes',
          'Complement Rule: P(not E) = 1 − P(E)',
          'Independent Events: P(A and B) = P(A) × P(B)',
        ],
        example: {
          title: 'Probability of Rolling a Sum of 7 with Two Fair Dice',
          steps: [
            'Total equally likely outcomes = 6 × 6 = 36.',
            'Pairs summing to 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 outcomes.',
            'P(sum = 7) = 6 / 36 = 1/6 ≈ 16.67%.',
          ],
          answer: '1/6 (≈ 16.67%)',
        },
      },
    ],
    faqs: [
      {
        question: 'Can a probability ever be negative or greater than 1?',
        answer: 'No. Every valid probability satisfies 0 ≤ P(E) ≤ 1 (or 0% to 100%).',
      },
    ],
    relatedToolSlugs: ['fraction-calculator', 'percentage-calculator', 'average-calculator'],
    relatedArticleSlugs: ['statistics-mean-median-and-mode', 'how-to-calculate-fractions', 'percentage-meaning-and-calculation'],
  },
  {
    slug: 'mathematics-preparation-tips-for-competitive-exams',
    title: 'Mathematics Preparation Tips for Competitive Exams',
    category: 'Study Guide',
    readTime: '7 min read',
    seoTitle: 'Mathematics Preparation Tips for Competitive Exams | RajMathBox',
    seoDescription: 'Practical strategies to boost speed, accuracy, mental math, and conceptual clarity in quantitative aptitude and competitive mathematics exams.',
    excerpt: 'Build speed and accuracy for quantitative exams with structured topic mastery and error logs.',
    intro: 'Success in competitive mathematics exams depends equally on conceptual clarity and disciplined time management. Rather than memorizing hundreds of isolated tricks, focusing on foundational principles lets you solve unfamiliar variations under pressure.',
    sections: [
      {
        heading: 'Five High-Impact Study Habits',
        paragraphs: [
          'Strong performers combine rapid arithmetic fluency with systematic error analysis.',
        ],
        subSections: [
          {
            heading: 'Actionable Preparation Framework',
            paragraphs: ['Integrate these habits into your weekly practice:'],
            bullets: [
              '1. Master core arithmetic first: percentages, fraction-to-percentage equivalents, ratios, and divisibility rules.',
              '2. Memorize squares up to 30, cubes up to 15, and prime numbers up to 100 for instant recognition.',
              '3. Always estimate magnitude first—elimination catches calculation slips before you submit.',
              '4. Maintain a mistake notebook categorizing conceptual gaps vs. silly arithmetic errors.',
              '5. Practice timed mixed-topic sets and verify step-by-step derivations afterward.',
            ],
          },
        ],
        example: {
          title: 'Using Fraction Equivalents for Instant Percentage Math',
          steps: [
            'Problem: Find 12.5% of 640 + 33.33% of 270.',
            'Recognize 12.5% = 1/8 and 33.33% ≈ 1/3.',
            'Compute: (640 ÷ 8) + (270 ÷ 3) = 80 + 90 = 170.',
          ],
          answer: '170',
        },
      },
    ],
    faqs: [
      {
        question: 'How should I use calculators during exam preparation?',
        answer: 'Solve problems manually under timed conditions first, then use step-by-step calculators like RajMathBox to verify where an algebraic or arithmetic step went wrong.',
      },
    ],
    relatedToolSlugs: ['percentage-calculator', 'equation-solver', 'lcm-calculator'],
    relatedArticleSlugs: ['basic-mathematics-formulas', 'mensuration-formulas-for-exams', 'divisibility-rules-from-2-to-11'],
  },
];

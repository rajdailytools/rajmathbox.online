import { MathArticle } from '../types/math';

export const ARTICLES_PART_1: MathArticle[] = [
  {
    slug: 'what-is-mathematics-complete-introduction',
    title: 'What Is Mathematics? Complete Introduction',
    category: 'Foundations',
    readTime: '6 min read',
    seoTitle: 'What Is Mathematics? Complete Introduction & Core Branches | RajMathBox',
    seoDescription: 'Explore what mathematics is, why it underpins science and everyday reasoning, its core branches, real-world applications, and key foundational concepts.',
    excerpt: 'Understand the nature of mathematics as the study of numbers, patterns, structure, space, and logical change.',
    intro: 'Mathematics is the systematic study of quantity, structure, space, and change. Far more than rote arithmetic, it provides a universal language of logical deduction that allows engineers, scientists, economists, and students to model the real world with precision.',
    sections: [
      {
        heading: 'Core Pillars of Mathematical Thought',
        paragraphs: [
          'At its heart, mathematics transforms real-world observations into abstract representations—numbers, variables, geometric figures, and functions—and applies rigorous rules to derive guaranteed conclusions.',
          'Every mathematical discipline rests on axioms (self-evident starting truths), definitions, and logical proofs that build reliable tools anyone can verify.',
        ],
        subSections: [
          {
            heading: 'Pure vs. Applied Mathematics',
            paragraphs: [
              'Pure mathematics investigates abstract patterns and structures for their own internal beauty—such as number theory and abstract algebra—while applied mathematics adapts those discoveries to physics, finance, computer science, and engineering.',
            ],
          },
        ],
      },
      {
        heading: 'How Numbers and Operations Work Together',
        paragraphs: [
          'Modern mathematics connects arithmetic operations with algebraic generalizations. For instance, the commutative and distributive properties hold true whether you add small integers or manipulate complex polynomial expressions.',
        ],
        formulas: ['a + b = b + a (Commutative Law)', 'a(b + c) = ab + ac (Distributive Law)'],
        example: {
          title: 'Using the Distributive Law for Mental Math',
          steps: [
            'Rewrite 7 × 98 as 7 × (100 − 2)',
            'Apply distribution: (7 × 100) − (7 × 2)',
            'Subtract: 700 − 14 = 686',
          ],
          answer: '686',
        },
      },
    ],
    faqs: [
      {
        question: 'Why is mathematics called the universal language?',
        answer: 'Mathematical statements such as a² + b² = c² remain true regardless of spoken language, culture, or location.',
      },
      {
        question: 'What is the best way to start mastering mathematics?',
        answer: 'Focus on understanding why formulas work rather than memorizing them blindly, and practice step-by-step problems across arithmetic, fractions, and basic algebra.',
      },
    ],
    relatedToolSlugs: ['scientific-calculator', 'percentage-calculator', 'algebra-calculator'],
    relatedArticleSlugs: ['types-of-mathematics-explained', 'basic-mathematics-formulas', 'number-system-complete-guide'],
  },
  {
    slug: 'types-of-mathematics-explained',
    title: 'Types of Mathematics Explained',
    category: 'Foundations',
    readTime: '6 min read',
    seoTitle: 'Types of Mathematics Explained – Arithmetic, Algebra, Geometry & More | RajMathBox',
    seoDescription: 'Learn the major branches of mathematics including arithmetic, algebra, geometry, trigonometry, calculus, statistics, and number theory with clear examples.',
    excerpt: 'A clear map of the major branches of mathematics from elementary arithmetic and algebra to geometry, statistics, and calculus.',
    intro: 'Mathematics spans numerous interconnected branches, each designed to answer specific types of questions about numbers, shapes, uncertainty, and continuous motion.',
    sections: [
      {
        heading: 'Foundational Branches',
        paragraphs: [
          'Students encounter mathematics in a natural progression: Arithmetic builds calculation fluency, Algebra generalizes patterns with variables, and Geometry studies shapes and spatial relationships.',
        ],
        subSections: [
          {
            heading: 'Arithmetic & Number Theory',
            paragraphs: [
              'Arithmetic covers addition, subtraction, multiplication, division, fractions, and percentages. Number theory extends deeper into prime numbers, divisibility, HCF, and LCM.',
            ],
          },
          {
            heading: 'Algebra & Equations',
            paragraphs: [
              'Algebra uses letters such as x and y to represent unknown quantities, enabling us to solve linear equations, quadratic polynomials, and systems of formulas.',
            ],
          },
          {
            heading: 'Geometry & Mensuration',
            paragraphs: [
              'Geometry explores points, lines, angles, polygons, circles, and 3D solids, computing perimeters, areas, surface areas, and volumes.',
            ],
          },
        ],
      },
      {
        heading: 'Advanced Analytical Branches',
        paragraphs: [
          'Trigonometry links triangle angles to ratios (sine, cosine, tangent), Statistics and Probability quantify data and chance, and Calculus models instantaneous rates of change and accumulated areas.',
        ],
        formulas: ['Pythagoras: a² + b² = c²', 'Quadratic Formula: x = (−b ± √(b² − 4ac)) / 2a'],
        example: {
          title: 'Connecting Algebra and Geometry',
          steps: [
            'A rectangle has length x + 4 and width x.',
            'Area equation: x(x + 4) = 45 ⇒ x² + 4x − 45 = 0.',
            'Factoring gives (x + 9)(x − 5) = 0, so positive width x = 5.',
          ],
          answer: 'Width = 5, Length = 9',
        },
      },
    ],
    faqs: [
      {
        question: 'Which branch of mathematics is most important for competitive exams?',
        answer: 'Arithmetic (percentages, ratios, profit & loss), Algebra, Mensuration, and Number System fundamentals form the core of most aptitude and competitive exams.',
      },
    ],
    relatedToolSlugs: ['algebra-calculator', 'geometry-calculator', 'prime-number-checker'],
    relatedArticleSlugs: ['what-is-mathematics-complete-introduction', 'basic-mathematics-formulas', 'trigonometry-basics-and-formulas'],
  },
  {
    slug: 'basic-mathematics-formulas',
    title: 'Basic Mathematics Formulas',
    category: 'Reference',
    readTime: '7 min read',
    seoTitle: 'Basic Mathematics Formulas – Complete Cheat Sheet & Examples | RajMathBox',
    seoDescription: 'Essential basic mathematics formulas for percentages, averages, ratios, profit and loss, interest, algebra, and geometry with solved examples.',
    excerpt: 'A curated reference of everyday mathematical formulas covering arithmetic, algebra, finance, and geometry.',
    intro: 'Having core formulas organized by topic saves time and reduces calculation errors. Below are the essential equations used across school coursework, financial planning, and technical exams.',
    sections: [
      {
        heading: 'Arithmetic, Percentage & Finance Formulas',
        paragraphs: [
          'Percentages and averages convert raw counts into comparable rates, while profit, loss, and interest formulas govern everyday financial math.',
        ],
        formulas: [
          'Percentage = (Part / Whole) × 100',
          'Average (Mean) = Sum of Observations / Total Count',
          'Simple Interest (SI) = (P × R × T) / 100',
          'Compound Amount (A) = P(1 + r/n)^(nt)',
        ],
      },
      {
        heading: 'Essential Geometry & Algebra Identities',
        paragraphs: [
          'Algebraic identities accelerate expansion and factoring, whereas perimeter, area, and volume formulas measure 2D and 3D space.',
        ],
        formulas: [
          '(a + b)² = a² + 2ab + b²',
          'a² − b² = (a − b)(a + b)',
          'Circle Area = πr²,  Circumference = 2πr',
          'Cylinder Volume = πr²h',
        ],
        example: {
          title: 'Combined Average & Percentage Problem',
          steps: [
            'Four test scores are 76, 84, 90, and 70.',
            'Sum = 76 + 84 + 90 + 70 = 320.',
            'Average = 320 ÷ 4 = 80.',
          ],
          answer: 'Average Score = 80',
        },
      },
    ],
    faqs: [
      {
        question: 'How can I verify my formula calculations quickly?',
        answer: 'Use RajMathBox calculators—each tool displays the exact formula used alongside step-by-step substitutions.',
      },
    ],
    relatedToolSlugs: ['percentage-calculator', 'average-calculator', 'simple-and-compound-interest-calculator'],
    relatedArticleSlugs: ['important-algebra-formulas', 'area-and-perimeter-formulas', 'mensuration-formulas-for-exams'],
  },
  {
    slug: 'important-algebra-formulas',
    title: 'Important Algebra Formulas',
    category: 'Algebra',
    readTime: '7 min read',
    seoTitle: 'Important Algebra Formulas & Identities with Examples | RajMathBox',
    seoDescription: 'Master essential algebra formulas including binomial expansions, difference of squares, exponent laws, and quadratic solutions with worked examples.',
    excerpt: 'Key algebraic identities, laws of exponents, and factoring rules every student should master.',
    intro: 'Algebraic identities hold true for every real or complex value of their variables. Recognizing these patterns lets you simplify complicated expressions and solve equations in seconds.',
    sections: [
      {
        heading: 'Standard Binomial & Trinomial Identities',
        paragraphs: [
          'Squares and cubes of binomials appear repeatedly in polynomial expansion, factoring, and calculus.',
        ],
        formulas: [
          '(a + b)² = a² + 2ab + b²',
          '(a − b)² = a² − 2ab + b²',
          'a² − b² = (a + b)(a − b)',
          '(a + b)³ = a³ + 3a²b + 3ab² + b³',
          'a³ − b³ = (a − b)(a² + ab + b²)',
        ],
      },
      {
        heading: 'Laws of Exponents',
        paragraphs: [
          'Exponents follow consistent rules whenever bases are positive or non-zero.',
        ],
        formulas: [
          'xᵐ × xⁿ = xᵐ⁺ⁿ',
          'xᵐ ÷ xⁿ = xᵐ⁻ⁿ (x ≠ 0)',
          '(xᵐ)ⁿ = xᵐⁿ',
          'x⁰ = 1 (x ≠ 0),  x⁻ⁿ = 1 / xⁿ',
        ],
        example: {
          title: 'Fast Numerical Calculation Using a² − b²',
          steps: [
            'Evaluate 103² − 97² without squaring large numbers.',
            'Apply (a + b)(a − b): (103 + 97)(103 − 97)',
            'Compute: 200 × 6 = 1200',
          ],
          answer: '1,200',
        },
      },
    ],
    faqs: [
      {
        question: 'Why is (a + b)² not equal to a² + b²?',
        answer: 'Because multiplying (a + b)(a + b) produces cross terms ab + ba = 2ab in addition to a² + b².',
      },
    ],
    relatedToolSlugs: ['algebra-calculator', 'simplifying-expressions-calculator', 'quadratic-equation-solver'],
    relatedArticleSlugs: ['algebraic-expressions-and-identities', 'quadratic-equations-explained', 'how-to-solve-linear-equations'],
  },
  {
    slug: 'percentage-meaning-and-calculation',
    title: 'Percentage: Meaning and Calculation',
    category: 'Arithmetic',
    readTime: '6 min read',
    seoTitle: 'Percentage: Meaning, Formulas & Step-by-Step Calculations | RajMathBox',
    seoDescription: 'Learn what percentage means, how to find P% of a number, convert fractions and decimals to percentages, and compute percentage increase or decrease.',
    excerpt: 'Everything you need to understand percentages, percent change, and everyday discount/tax math.',
    intro: 'The word percent comes from the Latin "per centum", meaning "out of one hundred". Expressing ratios on a base of 100 makes comparing proportions, discounts, exam scores, and growth rates intuitive.',
    sections: [
      {
        heading: 'Core Percentage Formulas',
        paragraphs: [
          'To convert a fraction or decimal into a percentage, multiply by 100. Conversely, divide a percentage by 100 to obtain its decimal multiplier.',
        ],
        formulas: [
          'P% of Value = (P / 100) × Value',
          'Percentage = (Part / Whole) × 100',
          '% Increase = ((New − Original) / Original) × 100',
          '% Decrease = ((Original − New) / Original) × 100',
        ],
      },
      {
        heading: 'Successive Percentage Changes',
        paragraphs: [
          'A common trap is assuming a 20% increase followed by a 20% decrease returns to the original value. Because the second change applies to the new base, the net result is actually a 4% decrease.',
        ],
        example: {
          title: '20% Increase Followed by 20% Decrease on 100',
          steps: [
            'Start with 100. Increase by 20%: 100 × 1.20 = 120.',
            'Now decrease 120 by 20%: 120 × 0.80 = 96.',
            'Net change: 96 − 100 = −4 (a 4% net decrease).',
          ],
          answer: '96 (4% net decrease)',
        },
      },
    ],
    faqs: [
      {
        question: 'How do I calculate percentage difference?',
        answer: 'Divide the absolute difference |A − B| by the average (|A| + |B|)/2 and multiply by 100.',
      },
    ],
    relatedToolSlugs: ['percentage-calculator', 'profit-and-loss-calculator', 'fraction-calculator'],
    relatedArticleSlugs: ['fractions-vs-decimals', 'profit-and-loss-mathematics', 'simple-interest-vs-compound-interest'],
  },
  {
    slug: 'how-to-calculate-fractions',
    title: 'How to Calculate Fractions',
    category: 'Arithmetic',
    readTime: '6 min read',
    seoTitle: 'How to Calculate Fractions – Add, Subtract, Multiply & Divide | RajMathBox',
    seoDescription: 'Step-by-step guide to adding, subtracting, multiplying, dividing, and simplifying fractions and mixed numbers accurately.',
    excerpt: 'Master fraction arithmetic including finding the Least Common Denominator (LCD) and reciprocal division.',
    intro: 'A fraction represents equal parts of a whole in the form a/b, where a is the numerator and b (non-zero) is the denominator. Understanding exact fraction operations eliminates rounding errors.',
    sections: [
      {
        heading: 'Addition and Subtraction of Fractions',
        paragraphs: [
          'Fractions can only be added or subtracted directly when they share the same denominator. If denominators differ, find their Least Common Multiple (LCD) and scale each numerator accordingly.',
        ],
        formulas: ['a/b + c/d = (ad + bc) / bd', 'a/b − c/d = (ad − bc) / bd'],
      },
      {
        heading: 'Multiplication, Division, and Simplification',
        paragraphs: [
          'Multiplication multiplies straight across (numerators together, denominators together). Division multiplies the first fraction by the reciprocal of the second ("Keep, Change, Flip"). Always reduce the final fraction by dividing top and bottom by their GCD.',
        ],
        formulas: ['(a/b) × (c/d) = (ac) / (bd)', '(a/b) ÷ (c/d) = (a/b) × (d/c) = (ad) / (bc)'],
        example: {
          title: 'Adding and Reducing Fractions',
          steps: [
            'Compute 2/3 + 5/6.',
            'LCD of 3 and 6 is 6. Rewrite 2/3 as 4/6.',
            'Add numerators: 4/6 + 5/6 = 9/6.',
            'Divide numerator and denominator by GCD(9, 6) = 3: 3/2 (or 1 1/2).',
          ],
          answer: '3/2 (1 1/2)',
        },
      },
    ],
    faqs: [
      {
        question: 'How do I convert a mixed number to an improper fraction?',
        answer: 'Multiply the whole number by the denominator, add the numerator, and place the result over the original denominator.',
      },
    ],
    relatedToolSlugs: ['fraction-calculator', 'lcm-calculator', 'hcf-gcd-calculator'],
    relatedArticleSlugs: ['fractions-vs-decimals', 'hcf-and-lcm-complete-guide', 'percentage-meaning-and-calculation'],
  },
  {
    slug: 'fractions-vs-decimals',
    title: 'Fractions vs Decimals',
    category: 'Arithmetic',
    readTime: '5 min read',
    seoTitle: 'Fractions vs Decimals – Differences, Conversions & Precision | RajMathBox',
    seoDescription: 'Compare fractions and decimals, learn when exact fractions beat repeating decimals, and convert between fractions, decimals, and percentages.',
    excerpt: 'Why 1/3 is exact as a fraction while 0.333... repeats forever, plus quick conversion techniques.',
    intro: 'Fractions and decimals are two notations for rational numbers. Choosing the right representation determines whether a calculation remains exact or introduces rounding drift.',
    sections: [
      {
        heading: 'Exactness vs. Ease of Comparison',
        paragraphs: [
          'Fractions preserve exact ratios—for example, 1/3 or 2/7 cannot be written as terminating decimals in base 10. Decimals, on the other hand, make comparing sizes and reading currency or measurements effortless.',
        ],
        subSections: [
          {
            heading: 'When Does a Fraction Terminate as a Decimal?',
            paragraphs: [
              'A simplified fraction a/b produces a terminating decimal if and only if the prime factors of its denominator b consist exclusively of 2s and 5s (the prime factors of 10). Otherwise, it repeats periodically.',
            ],
          },
        ],
      },
      {
        heading: 'Converting Between Forms',
        paragraphs: [
          'Divide numerator by denominator to convert a fraction to a decimal. To turn a terminating decimal into a fraction, place the digits over 10ⁿ and simplify by the GCD.',
        ],
        example: {
          title: 'Converting 0.375 to Lowest Fraction Terms',
          steps: [
            'Write 0.375 as 375 / 1000.',
            'Find GCD(375, 1000) = 125.',
            'Divide top and bottom by 125: 3/8.',
          ],
          answer: '3/8',
        },
      },
    ],
    faqs: [
      {
        question: 'Why do computers sometimes show 0.1 + 0.2 = 0.30000000000000004?',
        answer: 'Standard binary floating-point arithmetic cannot represent 1/10 or 1/5 exactly in base 2, whereas rational fraction arithmetic stays 100% exact.',
      },
    ],
    relatedToolSlugs: ['fraction-calculator', 'percentage-calculator', 'ratio-and-proportion-calculator'],
    relatedArticleSlugs: ['how-to-calculate-fractions', 'percentage-meaning-and-calculation', 'number-system-complete-guide'],
  },
  {
    slug: 'what-are-prime-numbers',
    title: 'What Are Prime Numbers?',
    category: 'Number Theory',
    readTime: '6 min read',
    seoTitle: 'What Are Prime Numbers? Definition, Properties & Examples | RajMathBox',
    seoDescription: 'Discover what prime numbers are, why 2 is the only even prime, why 1 is not prime, and how to test primality up to √n.',
    excerpt: 'Explore the building blocks of all whole numbers, from 2 and 3 to the √n primality test.',
    intro: 'A prime number is an integer greater than 1 that has exactly two positive divisors: 1 and itself. Integers greater than 1 with more than two positive divisors are called composite numbers.',
    sections: [
      {
        heading: 'Key Properties of Prime Numbers',
        paragraphs: [
          'The number 2 is the smallest prime and the only even prime, because every larger even number is divisible by 2. Meanwhile, 1 is neither prime nor composite because it has only one positive divisor.',
          'Euclid proved over two millennia ago that there are infinitely many prime numbers.',
        ],
      },
      {
        heading: 'How to Test Whether a Number Is Prime',
        paragraphs: [
          'To test if an integer n is prime, you only need to check prime divisors p ≤ √n. If n = a × b is composite, at least one factor cannot exceed √n.',
        ],
        example: {
          title: 'Testing Primality of 101',
          steps: [
            'Compute √101 ≈ 10.05, so test primes ≤ 10: 2, 3, 5, 7.',
            '101 is odd (not ÷ 2), digit sum is 2 (not ÷ 3), ends in 1 (not ÷ 5), and 101 = 7×14 + 3 (not ÷ 7).',
            'Since no prime ≤ 10 divides 101, 101 is prime.',
          ],
          answer: '101 is Prime',
        },
      },
    ],
    faqs: [
      {
        question: 'How many prime numbers exist between 1 and 100?',
        answer: 'There are exactly 25 prime numbers between 1 and 100: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, and 97.',
      },
    ],
    relatedToolSlugs: ['prime-number-checker', 'factorization-calculator', 'hcf-gcd-calculator'],
    relatedArticleSlugs: ['factors-and-multiples-explained', 'divisibility-rules-from-2-to-11', 'number-system-complete-guide'],
  },
  {
    slug: 'factors-and-multiples-explained',
    title: 'Factors and Multiples Explained',
    category: 'Number Theory',
    readTime: '5 min read',
    seoTitle: 'Factors and Multiples Explained – Definitions & Prime Factorization | RajMathBox',
    seoDescription: 'Understand the clear difference between factors and multiples, learn prime factorization, and count total divisors of any positive integer.',
    excerpt: 'Learn how factors divide a number cleanly while multiples scale it upward, plus divisor counting.',
    intro: 'Factors and multiples describe two sides of integer divisibility. If a × b = c for whole numbers, then a and b are factors (divisors) of c, while c is a multiple of both a and b.',
    sections: [
      {
        heading: 'Comparing Factors vs. Multiples',
        paragraphs: [
          'Every positive integer has a finite number of factors (at most equal to the number itself) and infinitely many positive multiples.',
          'For example, the factors of 12 are 1, 2, 3, 4, 6, and 12; its positive multiples are 12, 24, 36, 48, and so on.',
        ],
      },
      {
        heading: 'Prime Factorization and Counting Divisors',
        paragraphs: [
          'By the Fundamental Theorem of Arithmetic, every integer n ≥ 2 decomposes uniquely into prime powers: n = p₁^e₁ × p₂^e₂ × ... × pₖ^eₖ. The total number of positive divisors equals (e₁ + 1)(e₂ + 1)...(eₖ + 1).',
        ],
        example: {
          title: 'Finding All Factors of 36 via Prime Factorization',
          steps: [
            'Factor 36 = 2² × 3².',
            'Count divisors: (2 + 1)(2 + 1) = 3 × 3 = 9 divisors.',
            'List them: 1, 2, 3, 4, 6, 9, 12, 18, 36.',
          ],
          answer: '9 positive factors',
        },
      },
    ],
    faqs: [
      {
        question: 'Is 1 a factor of every integer?',
        answer: 'Yes, 1 divides every integer without leaving a remainder.',
      },
    ],
    relatedToolSlugs: ['factorization-calculator', 'lcm-calculator', 'hcf-gcd-calculator'],
    relatedArticleSlugs: ['hcf-and-lcm-complete-guide', 'what-are-prime-numbers', 'divisibility-rules-from-2-to-11'],
  },
  {
    slug: 'hcf-and-lcm-complete-guide',
    title: 'HCF and LCM: Complete Guide',
    category: 'Number Theory',
    readTime: '6 min read',
    seoTitle: 'HCF and LCM Complete Guide – Methods, Formulas & Word Problems | RajMathBox',
    seoDescription: 'Learn how to calculate HCF (GCD) and LCM using prime factorization and the Euclidean algorithm, including key exam identities.',
    excerpt: 'Master Highest Common Factor and Least Common Multiple with Euclidean steps and the product identity.',
    intro: 'The Highest Common Factor (HCF, also called GCD) is the largest integer dividing two or more numbers evenly, while the Least Common Multiple (LCM) is the smallest positive integer divisible by all of them.',
    sections: [
      {
        heading: 'Prime Factorization & Euclidean Methods',
        paragraphs: [
          'In prime factorization, HCF takes the lowest exponent of common primes, whereas LCM takes the highest exponent of every prime appearing in any number.',
          'For large integers, Euclid’s division algorithm computes GCD(a, b) = GCD(b, a mod b) in just a few steps without needing to factor large primes.',
        ],
        formulas: ['HCF(a, b) × LCM(a, b) = |a × b| (for two integers)', 'LCM of Fractions = LCM(Numerators) / HCF(Denominators)'],
        example: {
          title: 'Finding HCF and LCM of 24 and 36',
          steps: [
            '24 = 2³ × 3¹ and 36 = 2² × 3².',
            'HCF takes minimum powers: 2² × 3¹ = 12.',
            'LCM takes maximum powers: 2³ × 3² = 72.',
            'Verify product: 12 × 72 = 864 = 24 × 36.',
          ],
          answer: 'HCF = 12, LCM = 72',
        },
      },
    ],
    faqs: [
      {
        question: 'Does HCF × LCM = Product work for three numbers?',
        answer: 'No, the simple identity a × b = HCF(a, b) × LCM(a, b) only holds strictly for two numbers.',
      },
    ],
    relatedToolSlugs: ['lcm-calculator', 'hcf-gcd-calculator', 'factorization-calculator'],
    relatedArticleSlugs: ['factors-and-multiples-explained', 'how-to-calculate-fractions', 'what-are-prime-numbers'],
  },
  {
    slug: 'how-to-solve-linear-equations',
    title: 'How to Solve Linear Equations',
    category: 'Algebra',
    readTime: '6 min read',
    seoTitle: 'How to Solve Linear Equations – Step-by-Step Guide | RajMathBox',
    seoDescription: 'Learn how to solve one-variable linear equations with brackets, fractions, and variables on both sides, plus identity and no-solution cases.',
    excerpt: 'A clear method for isolating the unknown variable in any first-degree linear equation.',
    intro: 'A linear equation in one variable has the standard form ax + b = 0 (with degree 1). Solving it means finding every value of x that keeps the left-hand side and right-hand side balanced.',
    sections: [
      {
        heading: 'Four-Step Strategy for Linear Equations',
        paragraphs: [
          'Whatever operation you apply to one side of the equals sign, apply identically to the other side to preserve equality.',
        ],
        subSections: [
          {
            heading: 'Standard Solving Sequence',
            paragraphs: [
              'Follow this reliable order on every problem:',
            ],
            bullets: [
              '1. Expand all parentheses using the distributive law.',
              '2. Combine like terms on each side independently.',
              '3. Move variable terms to one side and constants to the other.',
              '4. Divide by the variable coefficient to isolate x.',
            ],
          },
        ],
        example: {
          title: 'Solving 3(x − 2) + 4 = 2x + 7',
          steps: [
            'Expand parentheses: 3x − 6 + 4 = 2x + 7',
            'Combine constants on left: 3x − 2 = 2x + 7',
            'Subtract 2x from both sides: x − 2 = 7',
            'Add 2 to both sides: x = 9',
          ],
          answer: 'x = 9',
        },
      },
    ],
    faqs: [
      {
        question: 'What if both sides end up with 0x = 5?',
        answer: 'That indicates an inconsistent equation with no solution, because 0 can never equal 5.',
      },
    ],
    relatedToolSlugs: ['equation-solver', 'algebra-calculator', 'quadratic-equation-solver'],
    relatedArticleSlugs: ['quadratic-equations-explained', 'important-algebra-formulas', 'algebraic-expressions-and-identities'],
  },
  {
    slug: 'quadratic-equations-explained',
    title: 'Quadratic Equations Explained',
    category: 'Algebra',
    readTime: '7 min read',
    seoTitle: 'Quadratic Equations Explained – Formula, Discriminant & Roots | RajMathBox',
    seoDescription: 'Understand quadratic equations ax² + bx + c = 0, how the discriminant determines real or complex roots, and how to use the quadratic formula.',
    excerpt: 'Explore parabolas, the discriminant Δ = b² − 4ac, real roots, and complex conjugate solutions.',
    intro: 'A quadratic equation is a second-degree polynomial equation written in standard form as ax² + bx + c = 0 where a ≠ 0. Its graph forms a U-shaped parabola whose x-intercepts correspond to its real roots.',
    sections: [
      {
        heading: 'The Quadratic Formula and Discriminant',
        paragraphs: [
          'While simple quadratics can be factored by inspection, the quadratic formula solves every quadratic equation—including those with irrational or complex roots.',
          'The expression inside the square root, Δ = b² − 4ac, is called the discriminant and classifies the roots immediately.',
        ],
        formulas: [
          'x = (−b ± √(b² − 4ac)) / (2a)',
          'Δ > 0 ⇒ 2 distinct real roots',
          'Δ = 0 ⇒ 1 repeated real root',
          'Δ < 0 ⇒ 2 complex conjugate roots',
        ],
        example: {
          title: 'Solving 2x² − 7x + 3 = 0',
          steps: [
            'Identify a = 2, b = −7, c = 3.',
            'Discriminant Δ = (−7)² − 4(2)(3) = 49 − 24 = 25.',
            'x = (7 ± √25) / 4 = (7 ± 5) / 4.',
            'Roots: x₁ = 12/4 = 3 and x₂ = 2/4 = 0.5.',
          ],
          answer: 'x = 3 and x = 0.5',
        },
      },
    ],
    faqs: [
      {
        question: 'How do you find the vertex of a parabola y = ax² + bx + c?',
        answer: 'The x-coordinate of the vertex is h = −b / (2a), and the y-coordinate is k = a·h² + b·h + c.',
      },
    ],
    relatedToolSlugs: ['quadratic-equation-solver', 'equation-solver', 'algebra-calculator'],
    relatedArticleSlugs: ['important-algebra-formulas', 'how-to-solve-linear-equations', 'algebraic-expressions-and-identities'],
  },
  {
    slug: 'algebraic-expressions-and-identities',
    title: 'Algebraic Expressions and Identities',
    category: 'Algebra',
    readTime: '6 min read',
    seoTitle: 'Algebraic Expressions and Identities – Simplifying Terms | RajMathBox',
    seoDescription: 'Learn the building blocks of algebraic expressions—terms, coefficients, like terms—and master standard algebraic identities with worked examples.',
    excerpt: 'Distinguish terms, coefficients, and expressions from equations, and combine like terms cleanly.',
    intro: 'An algebraic expression combines constants, variables, and arithmetic operations without an equals sign. Simplifying expressions reduces clutter while keeping their mathematical value identical for every variable input.',
    sections: [
      {
        heading: 'Terms, Coefficients, and Like Terms',
        paragraphs: [
          'In 5x² − 3xy + 7, the terms are 5x², −3xy, and 7. Like terms share the exact same variables raised to the exact same exponents (for example, 4x² and −9x² are like terms, whereas 4x² and 4x are not).',
        ],
        example: {
          title: 'Simplifying (2x + 3y) + 4(x − y)',
          steps: [
            'Distribute 4: 2x + 3y + 4x − 4y.',
            'Group x terms: (2 + 4)x = 6x.',
            'Group y terms: (3 − 4)y = −y.',
          ],
          answer: '6x − y',
        },
      },
    ],
    faqs: [
      {
        question: 'What is the difference between an expression and an identity?',
        answer: 'An expression has no equals sign (e.g., 2x + 4), whereas an identity is an equation true for all variable values (e.g., (x + 1)² = x² + 2x + 1).',
      },
    ],
    relatedToolSlugs: ['simplifying-expressions-calculator', 'algebra-calculator', 'equation-solver'],
    relatedArticleSlugs: ['important-algebra-formulas', 'how-to-solve-linear-equations', 'bodmas-rule-explained'],
  },
  {
    slug: 'ratio-and-proportion-explained',
    title: 'Ratio and Proportion Explained',
    category: 'Ratios & Finance',
    readTime: '6 min read',
    seoTitle: 'Ratio and Proportion Explained – Simplifying & Cross Multiplication | RajMathBox',
    seoDescription: 'Understand ratios, equivalent ratios, direct and inverse proportion, and cross-multiplication with practical solved examples.',
    excerpt: 'Compare quantities cleanly using ratios and solve proportion problems with cross-multiplication.',
    intro: 'A ratio (A : B) compares two quantities of the same unit by division, while a proportion (A : B = C : D) states that two ratios are equal.',
    sections: [
      {
        heading: 'Simplifying Ratios and Solving Proportions',
        paragraphs: [
          'To simplify a ratio of integers, divide both terms by their Greatest Common Divisor (GCD). When a proportion has one unknown term, cross-multiplication converts A/B = C/D into A × D = B × C.',
        ],
        formulas: ['A : B = C : D  ⇔  A × D = B × C', 'If a quantity is split in ratio m : n, first share = m / (m + n)'],
        example: {
          title: 'Dividing $450 in the Ratio 2 : 3',
          steps: [
            'Total ratio parts = 2 + 3 = 5.',
            'Value of 1 part = $450 ÷ 5 = $90.',
            'First share = 2 × $90 = $180; Second share = 3 × $90 = $270.',
          ],
          answer: '$180 and $270',
        },
      },
    ],
    faqs: [
      {
        question: 'Must both quantities in a ratio have the same unit?',
        answer: 'Yes. Before forming a ratio between 50 cm and 2 m, convert 2 m to 200 cm so the ratio is 50 : 200 = 1 : 4.',
      },
    ],
    relatedToolSlugs: ['ratio-and-proportion-calculator', 'fraction-calculator', 'percentage-calculator'],
    relatedArticleSlugs: ['percentage-meaning-and-calculation', 'how-to-calculate-fractions', 'profit-and-loss-mathematics'],
  },
  {
    slug: 'average-formula-and-examples',
    title: 'Average: Formula and Examples',
    category: 'Statistics',
    readTime: '5 min read',
    seoTitle: 'Average Formula and Solved Examples – Arithmetic Mean Guide | RajMathBox',
    seoDescription: 'Learn the arithmetic average formula, weighted averages, and how to find missing values from a known mean with clear solved examples.',
    excerpt: 'Calculate arithmetic means, handle missing observations, and understand when outliers affect averages.',
    intro: 'In mathematics, the average (arithmetic mean) summarizes a collection of numbers by dividing their total sum by the count of values. It represents the central balance point of a dataset.',
    sections: [
      {
        heading: 'Arithmetic Mean Formula & Properties',
        paragraphs: [
          'If every value in a list increases by a constant k, the mean also increases by k. Knowing the average and count immediately reveals the total sum via Sum = Average × Count.',
        ],
        formulas: ['Average = (x₁ + x₂ + ... + xₙ) / n', 'Sum = Average × n'],
        example: {
          title: 'Finding a Missing Score from a Target Average',
          steps: [
            'A student scores 78, 85, and 91 on three tests and wants an average of 86 across four tests.',
            'Required total for 4 tests = 86 × 4 = 344.',
            'Current total = 78 + 85 + 91 = 254.',
            'Needed fourth score = 344 − 254 = 90.',
          ],
          answer: '90',
        },
      },
    ],
    faqs: [
      {
        question: 'When should I check median alongside average?',
        answer: 'When a dataset contains extreme outliers (such as one very large salary), the median stays robust while the mean shifts toward the outlier.',
      },
    ],
    relatedToolSlugs: ['average-calculator', 'percentage-calculator', 'scientific-calculator'],
    relatedArticleSlugs: ['statistics-mean-median-and-mode', 'basic-mathematics-formulas', 'ratio-and-proportion-explained'],
  },
];

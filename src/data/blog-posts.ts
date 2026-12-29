// ---------------------------------------------------------------------------
// Blog posts (English). Publishing cadence: Tuesdays and Thursdays, 2/week.
// To add a new post: add an entry below with a unique slug, then commit + push.
// ---------------------------------------------------------------------------

export interface BlogSection {
  heading: string;
  level: 'h2' | 'h3';
  body: string[]; // paragraphs
}

export interface BlogPost {
  slug: string;
  title: string; // rendered as H1
  metaDescription: string;
  publishDate: string; // ISO date, e.g. '2026-07-21'
  category: string;
  image: { src: string; alt: string };
  intro: string;
  sections: BlogSection[];
  relatedCalculators: { label: string; href: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-much-house-can-you-afford',
    title: 'How Much House Can You Actually Afford? A Realistic Framework Beyond the 28/36 Rule',
    metaDescription:
      'The 28/36 rule tells lenders what they will approve — not what you should actually spend. Here is a more realistic framework for deciding how much house to buy.',
    publishDate: '2026-07-21',
    category: 'Real Estate',
    image: { src: '/blog/how-much-house-can-you-afford.svg', alt: 'How much house can you actually afford — SimplifyCalculator guide on the 28/36 rule and home affordability' },
    intro:
      "Ask ten mortgage lenders how much house you can afford and most will point you to the same shorthand: the 28/36 rule. It's a useful starting point, but it answers a different question than the one you're actually asking. Lenders use it to estimate the maximum they're willing to risk on you — not to estimate what you'll actually be comfortable paying every month for the next 15-30 years.",
    sections: [
      {
        heading: 'What the 28/36 rule actually measures',
        level: 'h2',
        body: [
          "The rule has two parts. The front-end ratio caps your housing costs (principal, interest, taxes, and insurance — often abbreviated PITI) at 28% of your gross monthly income. The back-end ratio caps all of your monthly debt payments, housing included, at 36% of gross income.",
          "Notice the word gross. Lenders calculate these ratios against your income before taxes, health insurance premiums, retirement contributions, and everything else that never actually reaches your bank account. That's the first gap between what a lender will approve and what your real budget can absorb.",
        ],
      },
      {
        heading: "Why the maximum approved amount isn't the right target",
        level: 'h2',
        body: [
          "A lender's approval is a ceiling based on default risk, not a recommendation based on your quality of life. Two households with identical gross incomes can have very different real financial pictures — one might have significant student loan debt paid off, generous employer health coverage, and no children, while the other is supporting a larger family with higher childcare and insurance costs. The 28/36 rule treats both households identically, because it's built to protect the lender, not to optimize your life.",
          "This is why so many new homeowners feel 'house poor' — cash-strapped every month despite technically qualifying for their mortgage — even though they borrowed exactly what a bank said they could handle.",
        ],
      },
      {
        heading: 'A more realistic framework: work backward from your actual budget',
        level: 'h2',
        body: [
          "Instead of starting with what a lender will approve, start with your real monthly budget. Use a tool like our Monthly Budget Calculator to see exactly what you spend today across housing, transportation, food, and savings — before you've added a mortgage payment to the mix.",
        ],
      },
      {
        heading: 'Step 1: Decide your true housing budget',
        level: 'h3',
        body: [
          "Take your net (after-tax, after-deductions) monthly income, not gross. Many financial planners suggest capping total housing costs at 25% of net income rather than 28% of gross — the two percentages sound close, but net income is typically 20-30% lower than gross, so 25% of net is a meaningfully more conservative number.",
        ],
      },
      {
        heading: 'Step 2: Build in a real maintenance and repair buffer',
        level: 'h3',
        body: [
          "Homeownership carries costs that renting doesn't: a broken water heater, a roof repair, appliance replacement. A commonly cited rule of thumb is 1% of the home's value per year in maintenance — on a $350,000 home, that's roughly $290/month that a mortgage calculator won't show you but your bank account will absolutely feel.",
        ],
      },
      {
        heading: 'Step 3: Stress-test against a single-income scenario',
        level: 'h3',
        body: [
          "If your household has two incomes, ask: could we still make this payment comfortably on one income for six months? Job loss, parental leave, or a health issue are not rare edge cases — they're common enough that your housing decision should survive at least one of them without forcing a sale.",
        ],
      },
      {
        heading: 'Putting it together',
        level: 'h2',
        body: [
          "Run your numbers through our Home Affordability Calculator to see the lender's maximum, then compare that against your own budget-based target from the steps above. In most cases, the budget-based number comes in meaningfully lower than the bank's maximum — and that gap is exactly the cushion that keeps a home purchase from turning into a financial strain. Before signing anything, also run the full monthly payment (including your realistic property tax and insurance estimate) through our Mortgage Calculator so there are no surprises at closing.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Home Affordability Calculator', href: '/calculators/home-affordability-calculator' },
      { label: 'Mortgage Calculator', href: '/calculators/mortgage-calculator' },
      { label: 'Monthly Budget Calculator', href: '/calculators/budget-calculator' },
    ],
  },
  {
    slug: 'true-cost-of-minimum-payments',
    title: 'The True Cost of Minimum Payments: Why Credit Card Debt Traps So Many People',
    metaDescription:
      'Credit card minimum payments are designed to keep you paying interest for years. See the real math behind minimum payments and how to escape the trap faster.',
    publishDate: '2026-07-23',
    category: 'Debt',
    image: { src: '/blog/true-cost-of-minimum-payments.svg', alt: 'The true cost of credit card minimum payments — SimplifyCalculator guide to escaping revolving debt faster' },
    intro:
      "Credit card statements are required by law to show your minimum payment prominently — and it's usually a small, unthreatening-looking number. That's not an accident. Minimum payments are calculated specifically to extend your balance over as many months as possible while you pay the maximum amount of interest along the way.",
    sections: [
      {
        heading: 'How minimum payments are actually calculated',
        level: 'h2',
        body: [
          "Most issuers calculate the minimum as a small percentage of your balance — typically 1-3% — plus that month's accrued interest, with a low dollar floor (often $25-35). Because the minimum is a percentage of a shrinking balance, the dollar amount you're asked to pay actually decreases every month as your balance goes down, which sounds convenient but is precisely what stretches payoff time from months into years.",
        ],
      },
      {
        heading: 'A real example',
        level: 'h2',
        body: [
          "Take a $5,000 balance at a fairly typical 22% APR, paying only the minimum (assume 2% of balance or $35, whichever is greater). Because the minimum shrinks as the balance shrinks, it takes about 767 months (more than 60 years) to pay off, and the total interest comes to roughly $38,800, almost eight times the original balance. That is the worst case: issuers that set the minimum at 1% of the balance plus that month's interest would get you out in about 16 years (197 months), still with roughly $7,700 in interest. Our Credit Card Payoff Calculator lets you plug in your own balance, rate, and a fixed payment amount to see this play out with your real numbers instead of a generic example.",
        ],
      },
      {
        heading: "Why 'just the minimum' feels safe but rarely is",
        level: 'h2',
        body: [
          "Paying the minimum keeps your account in good standing and avoids late fees, which is real and valuable. But it creates an illusion of progress — the balance moves so slowly that many people don't register how much total interest is quietly accumulating in the background, especially if they continue using the card for new purchases at the same time.",
        ],
      },
      {
        heading: 'What actually accelerates payoff',
        level: 'h2',
        body: [
          "The good news is that escaping the minimum-payment trap doesn't require a windfall — it requires changing how you pay, not necessarily how much you earn. Three levers make the biggest difference, and you can combine all three at once.",
        ],
      },
      {
        heading: 'Even a modest fixed increase changes the math dramatically',
        level: 'h3',
        body: [
          "Switching from a shrinking minimum payment to a fixed dollar amount — even one that's only $50-100 higher than this month's minimum — usually cuts payoff time by more than half and can reduce total interest paid by thousands of dollars on a mid-size balance. The key is fixing the payment amount rather than letting it shrink alongside the balance.",
        ],
      },
      {
        heading: 'Attack the highest-rate balance first if you carry more than one card',
        level: 'h3',
        body: [
          "If you have multiple cards, paying minimums on all but the highest-APR card, and directing every extra dollar there, is mathematically the fastest way out (a strategy known as the debt avalanche). Our Debt Payoff Calculator can model any single balance-rate-payment combination so you can compare cards side by side before deciding where to focus.",
        ],
      },
      {
        heading: 'Consider a lower-rate consolidation option',
        level: 'h3',
        body: [
          "A 0% APR balance transfer card or a fixed-rate personal loan used specifically to pay off higher-rate card debt can meaningfully cut the total interest cost — but only if you stop adding new charges to the original card. Consolidation without a change in spending habits just relocates the same problem.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Credit Card Payoff Calculator', href: '/calculators/credit-card-payoff-calculator' },
      { label: 'Debt Payoff Calculator', href: '/calculators/debt-payoff-calculator' },
      { label: 'Debt-to-Income Ratio Calculator', href: '/calculators/debt-to-income-ratio-calculator' },
    ],
  },
  {
    slug: 'cost-of-waiting-to-save-for-retirement',
    title: 'The Cost of Waiting: What a 10-Year Delay Really Does to Your Retirement Savings',
    metaDescription:
      'Starting retirement savings 10 years late costs far more than the missed contributions. See the real math on lost compounding and what to do if you are already behind.',
    publishDate: '2026-07-21',
    category: 'Retirement',
    image: { src: '/blog/cost-of-waiting-to-save-for-retirement.svg', alt: 'The cost of waiting to save for retirement — SimplifyCalculator guide comparing starting at 25 versus 35 with compound growth charts' },
    intro:
      "\"I'll start saving seriously once I'm earning more\" is one of the most expensive sentences in personal finance. It sounds reasonable — and a 10-year delay feels small next to a 40-year career — but the math behind compound growth treats time completely differently than it treats money. Waiting doesn't just cost you the contributions you skipped; it costs you decades of growth on top of them.",
    sections: [
      {
        heading: "It's not the missed contributions — it's the missed compounding",
        level: 'h2',
        body: [
          "Compare two savers, both investing $300 a month at a 7% average annual return (a common long-term assumption for a diversified stock portfolio) until age 65. Investor A starts at 25 and contributes for 40 years. Investor B starts at 35 and contributes for 30 years.",
          "Investor A ends up with roughly $787,000. Investor B ends up with roughly $366,000 — less than half. The gap is over $421,000. But Investor B only contributed $36,000 less out of pocket than Investor A (10 fewer years at $300/month). The other $385,000 of the gap is pure lost compounding: growth that never had time to happen, and growth on that growth, which never had time to happen either.",
        ],
      },
      {
        heading: 'Why the first 10 years matter more than the last 10',
        level: 'h2',
        body: [
          "Under the Rule of 72, money growing at 7% roughly doubles every 10.3 years. A dollar invested at 25 gets close to four full doubling periods before 65. A dollar invested at 35 only gets three. Losing that first doubling period doesn't just remove one-quarter of the growth — it removes the base that every later doubling would have compounded on top of. This is why financial advisors consistently say the earliest years of saving matter more than any other stretch of your working life, even though they usually involve the smallest paychecks.",
          "You can see this effect on your own numbers with our Compound Interest Calculator — try running the same monthly contribution starting 10 years apart and watch how much of the final gap comes from growth rather than principal.",
        ],
      },
      {
        heading: "Why 'catching up later' rarely works the way people expect",
        level: 'h2',
        body: [
          "The instinctive fix for a late start is to save more once income rises. It helps, but the amount required is usually larger than people expect.",
        ],
      },
      {
        heading: 'The catch-up contribution has to be dramatically bigger, not just a bit bigger',
        level: 'h3',
        body: [
          "To match Investor A's $787,000 outcome in only 30 years instead of 40, Investor B would need to contribute about $645 a month — more than double the original $300, not a modest bump. That's the practical cost of the lost decade: not a little extra saved later, but more than double the contribution rate for the rest of a career just to arrive at the same place.",
        ],
      },
      {
        heading: "You can't out-invest a time shortfall with better returns",
        level: 'h3',
        body: [
          "A common instinct is to chase higher returns to make up lost time — shifting into riskier investments hoping for 10-12% instead of 7%. This usually backfires: higher expected returns come with higher volatility, and a market downturn in the final years before retirement can do more damage to a concentrated, catch-up-mode portfolio than a decade of modest, steady 7% growth ever would have cost you. Time and rate of return work together, but time is the variable you can never buy back.",
        ],
      },
      {
        heading: "If you're already behind, here's what actually moves the needle",
        level: 'h2',
        body: [
          "A late start isn't a reason to give up on retirement savings — it's a reason to be more deliberate about the levers that are still fully within your control.",
        ],
      },
      {
        heading: 'Raise your contribution rate before your lifestyle absorbs the raise',
        level: 'h3',
        body: [
          "Every time you get a raise or bonus, redirect a fixed percentage of it into retirement savings before it becomes part of your regular spending. This avoids the common trap where income grows but the savings rate stays flat because expenses quietly grow to match it.",
        ],
      },
      {
        heading: 'Capture 100% of any employer match and use catch-up contribution limits',
        level: 'h3',
        body: [
          "An employer 401(k) match is an immediate, guaranteed return that no market investment can reliably beat — leaving it unclaimed is the single most avoidable mistake in retirement saving. If you're 50 or older, the IRS also allows higher annual catch-up contribution limits specifically designed for savers who started late.",
        ],
      },
      {
        heading: 'Be honest about your target retirement age',
        level: 'h3',
        body: [
          "Working three to five years longer than originally planned does two things at once: it adds more years of contributions and growth, and it shortens the number of years your savings need to cover. Even a modest delay in retirement age can close a surprisingly large gap, and it's often a more realistic lever than trying to dramatically outsave a decade of lost time in half the years.",
        ],
      },
      {
        heading: 'Run your own numbers before you decide anything',
        level: 'h2',
        body: [
          "Generic examples are useful for illustrating the shape of the problem, but your actual gap — and the contribution rate that closes it — depends on your current age, balance, and target retirement date. Use our Retirement Savings Calculator to model your specific timeline, and the Rule of 72 Calculator to get a quick, intuitive sense of how many doubling periods your money realistically has left before you plan to retire.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Retirement Savings Calculator', href: '/calculators/retirement-savings-calculator' },
      { label: 'Compound Interest Calculator', href: '/calculators/compound-interest-calculator' },
      { label: 'Rule of 72 Calculator', href: '/calculators/rule-of-72-calculator' },
    ],
  },
  {
    slug: 'why-freelance-rate-higher-than-salary',
    title: 'Why Your Freelance Rate Needs to Be 30-50% Higher Than an Equivalent Salary',
    metaDescription:
      'A $75,000 salary does not translate to a $36/hour freelance rate. See the real math behind self-employment tax, benefits, and unbillable time that closes the gap.',
    publishDate: '2026-07-23',
    category: 'Freelance',
    image: {
      src: '/blog/why-freelance-rate-higher-than-salary.svg',
      alt: 'Why freelance hourly rates must be 30 to 50 percent higher than an equivalent salary — SimplifyCalculator breakdown of self-employment tax, benefits, and unbillable hours',
    },
    intro:
      "New freelancers make the same pricing mistake almost universally: they take their old salary, divide it by 2,080 hours, and quote that number to clients. It feels fair, and it is also a fast way to end up earning less than the job they just left while working more hours to get there. The math behind freelance pricing isn't the same math behind a paycheck, and the gap between the two is bigger than most people expect.",
    sections: [
      {
        heading: 'The naive conversion, and why it undercharges',
        level: 'h2',
        body: [
          "Take someone leaving a $75,000 salaried job. The naive approach divides by a standard work-year (40 hours × 52 weeks = 2,080 hours) and arrives at $36.06/hour, which is exactly what our Hourly to Salary Calculator would show for that salary. That number is mathematically correct for one thing only: what a salary works out to per hour if every hour were billable and every dollar were treated the same as W-2 pay. Freelance income fails both of those assumptions at once.",
          "The result is predictable. A freelancer who quotes $36/hour, works a full 40-hour week, and bills for all of it will take home noticeably less than $75,000 by the end of the year — not because they did anything wrong, but because the conversion they used was built for a different kind of income.",
        ],
      },
      {
        heading: 'Where the gap actually comes from',
        level: 'h2',
        body: [
          "Three separate factors eat into freelance income that never touch a salaried paycheck, and they compound rather than simply add together.",
        ],
      },
      {
        heading: 'Self-employment tax doubles your payroll tax burden',
        level: 'h3',
        body: [
          "A W-2 employee pays 7.65% of wages toward Social Security and Medicare, and the employer quietly pays the other 7.65% on their behalf — most employees never see that second half or think about it. A self-employed freelancer is both employer and employee, and owes the full 15.3% (on net self-employment income up to the Social Security wage base, and 2.9% above it) directly. That alone is roughly an 8-point tax gap that a salary-to-hourly conversion never accounts for.",
        ],
      },
      {
        heading: 'Benefits you no longer get for free have a real dollar value',
        level: 'h3',
        body: [
          "A salaried job typically bundles employer-subsidized health insurance, paid vacation and sick days, and often a 401(k) match — none of which show up as a separate line on a pay stub, which is exactly why they're so easy to forget when pricing freelance work. Health coverage alone commonly runs $400-$700+/month for an individual buying their own plan, and two to three weeks of paid time off is, in effect, 4-6% of a salaried employee's annual compensation that a freelancer has to either self-fund or simply go without.",
        ],
      },
      {
        heading: "Not every hour you work is an hour you bill",
        level: 'h3',
        body: [
          "This is the factor freelancers underestimate most. Client communication, proposals, invoicing, bookkeeping, marketing, and slow weeks between projects are all real working time that produces zero revenue. Freelancers who track this rigorously often find that only 60-75% of their working hours are actually billable — meaning the effective hourly rate on billable work has to absorb the cost of the other 25-40% just to reach the same total annual income.",
        ],
      },
      {
        heading: 'Running the real numbers',
        level: 'h2',
        body: [
          "Go back to the $75,000-target freelancer. Add $6,000/year in health insurance and other lost benefits to the target, apply a combined self-employment and income tax rate of roughly 30% on top of that, and assume 30 billable hours per week for 48 working weeks (1,440 billable hours/year) rather than a full 2,080. Working backward — gross revenue needed divided by billable hours — lands the required rate close to $80-85/hour, more than double the naive $36/hour conversion.",
          "This isn't a rounding error or a pessimistic edge case; it's the structural difference between employee compensation and self-employment income. Our Freelance Rate Calculator runs this exact backward calculation for your own numbers — desired take-home, expenses, tax rate, and realistic billable hours — so you're not guessing at the multiplier.",
        ],
      },
      {
        heading: 'How to use this without pricing yourself out of the market',
        level: 'h2',
        body: [
          "Knowing the real math matters, but so does applying it without sticker-shocking every client. A few practical adjustments make the higher number defensible and sustainable rather than just a bigger sticker price.",
        ],
      },
      {
        heading: 'Anchor the number to your actual billable-hours ratio, not a guess',
        level: 'h3',
        body: [
          "Track your calendar for a month before you set a permanent rate. Most new freelancers assume they'll bill 35+ hours a week and discover the real number is closer to 20-25 once admin, sales, and slow periods are counted honestly. Your rate should be built on the ratio you actually observe, not the one you hope for.",
        ],
      },
      {
        heading: "Compare against take-home, not gross, when a client pushes back",
        level: 'h3',
        body: [
          "If a client benchmarks your rate against what 'an employee would cost,' point them to the full picture: an employer also pays payroll taxes, benefits, office overhead, and equipment on top of a salary — commonly estimated at 1.25-1.4x base salary in total employer cost. Run your target salary through our Paycheck Calculator to show the gap between gross salary and real take-home pay, which makes the comparison concrete rather than abstract.",
        ],
      },
      {
        heading: 'Revisit the rate at least once a year',
        level: 'h3',
        body: [
          "Health insurance premiums rise, tax brackets shift, and your billable-hours ratio changes as your business matures (often improving as you get faster and win better-fit clients). A rate set correctly two years ago is quietly wrong today if it hasn't been revisited — treat the calculation as a yearly checkup, not a one-time decision.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Freelance Rate Calculator', href: '/calculators/freelance-rate-calculator' },
      { label: 'Hourly to Salary Calculator', href: '/calculators/hourly-to-salary-calculator' },
      { label: 'Paycheck Calculator', href: '/calculators/paycheck-calculator' },
    ],
  },
  {
    slug: 'long-car-loan-terms-real-cost',
    title: 'The 84-Month Car Loan Trap: Why a Lower Payment Can Cost You Thousands More',
    metaDescription:
      "Stretching an auto loan to 72 or 84 months lowers the monthly payment, but the interest cost and years of negative equity can quietly cost thousands more.",
    publishDate: '2026-08-10',
    category: 'Loans',
    image: {
      src: '/blog/long-car-loan-terms-real-cost.svg',
      alt: 'The 84-month car loan trap — SimplifyCalculator comparison of monthly payment versus total interest cost across 36, 60, and 84 month auto loan terms',
    },
    intro:
      "Auto lenders love to sell you on the monthly payment, and a longer loan term is the easiest lever they have to make that number small. Stretch a loan from 60 months to 84 and the payment drops by nearly half — which is exactly why the average new-car loan term in the U.S. has crept past 68 months and keeps climbing. But the payment is only one side of the deal, and the other side, total interest cost, moves in the opposite direction far faster than most buyers expect.",
    sections: [
      {
        heading: 'Same car, same rate, three very different outcomes',
        level: 'h2',
        body: [
          "Take a realistic example: a $35,000 car loan at 7% APR, a common enough rate for a buyer with decent but not top-tier credit. Run that loan over 36, 60, and 84 months and the monthly payment falls from about $1,081 to $694 to $528 — a real, tangible difference for a monthly budget.",
          "But total interest paid tells the opposite story. Over 36 months you'd pay about $3,900 in interest. Over 60 months, about $6,600. Over 84 months, about $9,400. The payment dropped by roughly half between the 36-month and 84-month options, but the interest cost more than doubled. You can run your own numbers, rate, and term length through our Car Loan Calculator to see this trade-off with your exact figures instead of a generic example.",
        ],
      },
      {
        heading: "Why the payment doesn't fall as much as you'd expect",
        level: 'h3',
        body: [
          "It's tempting to assume that doubling the loan term roughly halves the payment, since you're spreading the same principal over twice as many months. In practice the payment falls by less than that, because a longer term means the lender is owed interest for longer, and that extra interest gets baked into every remaining payment. The longer the term, the smaller the share of each payment that actually reduces what you owe versus what you're paying just to borrow the money in the first place.",
        ],
      },
      {
        heading: 'The hidden risk: being underwater for years, not months',
        level: 'h2',
        body: [
          "Interest cost is the visible problem with long car loans. The less visible one is negative equity — owing more on the loan than the car is worth — and it's arguably the bigger financial risk.",
        ],
      },
      {
        heading: 'Depreciation moves faster than a long loan pays down principal',
        level: 'h3',
        body: [
          "New cars commonly lose around 20% of their value in the first year alone, then continue depreciating 10-15% a year after that. A loan balance, by contrast, pays down slowly at first because early payments are weighted toward interest rather than principal — the same front-loaded structure that shows up in any amortizing loan. Stack those two curves on top of each other and there's a stretch, often a year or more, where the depreciation line sits below the loan balance line.",
          "On that same $35,000 example, a buyer on the 84-month loan could easily still owe around $31,000 after a year of payments, while the car itself might be worth closer to $28,000 — roughly $3,000 underwater already, with 72 months of payments still left to go. A buyer on the 60-month loan is in a noticeably better spot at that same point, close to break-even, because more of each payment is going toward principal from the start.",
        ],
      },
      {
        heading: 'Why negative equity actually matters',
        level: 'h3',
        body: [
          "Being underwater is only a paper problem until you need to sell, trade in, or the car is totaled. Trade in an upside-down car and the shortfall typically gets rolled into the loan on your next vehicle, quietly compounding the same problem into your next purchase. If the car is totaled, a standard auto insurance payout covers its market value, not your loan balance — the gap between the two comes straight out of pocket unless you specifically carry gap insurance, which is a cost the long-loan buyer effectively needs but the short-loan buyer usually doesn't.",
        ],
      },
      {
        heading: 'When a longer term actually makes sense',
        level: 'h2',
        body: [
          "None of this means a 72- or 84-month loan is always the wrong call. If a shorter term would push the payment past what your budget can comfortably absorb, a longer term that keeps you from being stretched thin every month is a legitimate trade-off, provided you go in aware of the total interest cost and plan to keep the car well past the loan's payoff date rather than trading it in early. The mistake isn't choosing a longer term; it's choosing one purely because the payment looked smaller, without ever seeing what it cost on the other side of the ledger.",
        ],
      },
      {
        heading: 'How to structure a car loan that doesn\'t trap you',
        level: 'h2',
        body: [
          "A few adjustments capture most of the benefit of a longer term without most of the downside.",
        ],
      },
      {
        heading: 'Put down more, borrow less',
        level: 'h3',
        body: [
          "A larger down payment shrinks the loan itself, which lowers both the monthly payment and the total interest — without needing to extend the term at all. It also starts you closer to break-even on equity from day one, since you're not financing the chunk of value that depreciates fastest in year one.",
        ],
      },
      {
        heading: "Shop for the shortest term your budget can actually sustain",
        level: 'h3',
        body: [
          "Rather than starting from 'what payment feels comfortable' and picking whatever term produces it, start from 'what's the shortest term I can afford' and work down from there. Check the result against your other monthly obligations with our Debt-to-Income Ratio Calculator — a car payment that pushes your total debt load too high is a signal to buy less car, not to extend the loan further.",
        ],
      },
      {
        heading: 'Look at the full amortization schedule before you sign',
        level: 'h3',
        body: [
          "Every loan offer reduces to the same two numbers that actually matter: total interest paid and how fast the balance falls relative to the car's likely value. Our Amortization Schedule Calculator lets you see exactly how much of each payment goes to interest versus principal, month by month, for any term and rate combination — turning a vague sense that the payment feels fine into an informed decision instead of a guess.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Car Loan Calculator', href: '/calculators/car-loan-calculator' },
      { label: 'Amortization Schedule Calculator', href: '/calculators/amortization-schedule-calculator' },
      { label: 'Debt-to-Income Ratio Calculator', href: '/calculators/debt-to-income-ratio-calculator' },
    ],
  },
  {
    slug: 'dividend-yield-trap-high-yield-stocks',
    title: 'The Dividend Yield Trap: Why a 9% Yield Is Often a Warning Sign, Not a Bargain',
    metaDescription:
      'A sky-high dividend yield can look like a bargain, but it often signals a falling stock and a payout on the verge of being cut. Here is how to tell the difference.',
    publishDate: '2026-08-11',
    category: 'Investing',
    image: {
      src: '/blog/dividend-yield-trap-high-yield-stocks.svg',
      alt: 'The dividend yield trap — SimplifyCalculator guide explaining why an unusually high dividend yield often signals a falling stock price and a payout at risk of being cut',
    },
    intro:
      "Scan any stock screener for the highest dividend yields on the market and you'll find a list that looks like a shopping cart of bargains — some yields running two or three times the market average. It's tempting to read that number as free money. More often, it's the market quietly pricing in a dividend cut that hasn't happened yet, and the yield only looks generous because the share price has already fallen out from under it.",
    sections: [
      {
        heading: 'What dividend yield actually measures',
        level: 'h2',
        body: [
          "Dividend yield is a simple ratio: annual dividend per share divided by the current share price. A stock paying $2/share a year at a $50 share price yields 4%. Our Dividend Yield Calculator does exactly this calculation, and it's a genuinely useful number for comparing income-producing investments — but only if you remember it has two moving parts, and only one of them is good news.",
          "A yield can rise for two completely different reasons: the company raised its dividend, or the stock price fell. A screener showing you a 9% yield doesn't tell you which one happened, and the two scenarios lead to opposite conclusions about whether the stock is actually a bargain.",
        ],
      },
      {
        heading: 'Why a falling price is the more common story behind a high yield',
        level: 'h2',
        body: [
          "Companies rarely raise a dividend so aggressively that yield jumps from 3% to 9% in a short stretch — that would require tripling the payout, which most boards are far too conservative to do. What happens far more often is the reverse: the market loses confidence in the business, the share price drops 40-60% on declining earnings or a debt problem, and the dividend — set months or years earlier when the business looked healthier — hasn't been cut yet. The yield spikes not because the company got more generous, but because the stock got cheaper for a reason.",
        ],
      },
      {
        heading: 'The self-defeating logic of chasing yield',
        level: 'h3',
        body: [
          "This is what makes the trap so effective: the worse the underlying business gets, the more attractive the yield looks on a screener, right up until the dividend is finally cut or eliminated — at which point the yield collapses back to normal and the investor is left holding a stock that already fell hard and now offers a much smaller income stream than the one that lured them in.",
        ],
      },
      {
        heading: 'How to tell a real trap from a real bargain',
        level: 'h2',
        body: [
          "A high yield isn't automatically a red flag — some sectors (utilities, REITs, tobacco) sustainably run higher yields than the broader market. The question is whether the payout is actually supported by the business, and a few checks answer that fairly reliably.",
        ],
      },
      {
        heading: 'Check the payout ratio, not just the yield',
        level: 'h3',
        body: [
          "The payout ratio is the dividend paid divided by net earnings (or, more conservatively, free cash flow). A company paying out 40-60% of earnings has real room to sustain or grow the dividend even through a rough patch. A company paying out 100%, or more than it earns, is funding the dividend from debt or cash reserves — a pace that by definition cannot continue indefinitely, no matter how stable the yield number looks today.",
        ],
      },
      {
        heading: 'Look at the trend in the share price, not just the current level',
        level: 'h3',
        body: [
          "A stock that fell 50% in the past year and now yields 8% is telling a very different story than a stock that's climbed steadily and yields 4.5% because the dividend has grown alongside a healthy business. Our Stock Return Calculator can show you the actual price return over a given period, separate from dividends — pull that number before assuming a high current yield reflects a stable, ongoing situation rather than a recent collapse.",
        ],
      },
      {
        heading: "Read the dividend history for a pattern of cuts",
        level: 'h3',
        body: [
          "A company with 20+ consecutive years of dividend increases (sometimes called a Dividend Aristocrat) has a demonstrated culture of protecting the payout, even during recessions. A company that cut its dividend once in the last five to ten years is statistically more likely to do it again than a company with a clean, decades-long track record — past behavior here is a genuinely useful signal, not just a comforting story.",
        ],
      },
      {
        heading: 'Why total return matters more than yield alone',
        level: 'h2',
        body: [
          "The deeper issue with yield-chasing is that it optimizes for the wrong number. An investor's actual outcome is total return — price appreciation plus dividends reinvested — not the yield percentage printed on a screener. A stable 3% yielder that also grows its share price 6% a year comfortably outperforms a flashy 9% yielder whose share price is quietly eroding 15% a year, even though the second one looks far more generous on paper every single month.",
          "Diversified dividend index funds solve most of this problem structurally: they hold dozens or hundreds of dividend-paying companies at once, so a single cut or collapse barely dents the fund's overall yield or price. For most investors, that diversification is a more reliable path to steady income than hand-picking the highest yields on a screener and hoping the payout survives. Run any specific holding, high-yield or not, through our ROI Calculator over your intended holding period to see how price change and reinvested dividends combine into an actual total return — the number that determines what you actually walk away with.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Dividend Yield Calculator', href: '/calculators/dividend-yield-calculator' },
      { label: 'Stock Return Calculator', href: '/calculators/stock-return-calculator' },
      { label: 'ROI Calculator', href: '/calculators/roi-calculator' },
    ],
  },
  {
    slug: 'how-amortization-front-loads-interest',
    title: 'Why Your First Mortgage Payment Is Almost All Interest (And How to Flip the Math)',
    metaDescription:
      'Amortization quietly frontloads interest on every mortgage payment. See the real math behind it, what it costs over 30 years, and how to flip it in your favor.',
    publishDate: '2026-08-27',
    category: 'Loans',
    image: {
      src: '/blog/how-amortization-front-loads-interest.svg',
      alt: 'How amortization frontloads interest on a mortgage — SimplifyCalculator guide showing why early loan payments are mostly interest and how extra principal payments flip the balance',
    },
    intro:
      "Look at your mortgage statement in month one and month 300, and you'll notice something that never gets explained at closing: the payment amount is identical both times, but almost nothing else is. Early on, the vast majority of that fixed payment disappears into interest, with only a sliver chipping away at what you actually owe. Understanding why — and what you can do about it — is one of the highest-leverage things a homeowner can learn about their own loan.",
    sections: [
      {
        heading: 'The payment that looks the same every month — but isn’t',
        level: 'h2',
        body: [
          "A fixed-rate loan is designed so the total payment never changes over the life of the loan. That consistency is genuinely useful for budgeting, but it hides a moving split happening underneath: every single payment is divided between interest (what you owe the lender for borrowing the money) and principal (what actually reduces your balance). That split shifts a little more toward principal with every payment you make, following a predictable curve called amortization.",
          "Most borrowers never see this curve, because a loan estimate only shows the payment amount, not how it's divided. That's exactly why it feels like a surprise years later when someone realizes they've paid tens of thousands of dollars and their balance has barely moved.",
        ],
      },
      {
        heading: 'How amortization actually works',
        level: 'h2',
        body: [
          "The mechanism is simpler than it looks, and it isn't a trick — it's just how compound interest works in reverse.",
        ],
      },
      {
        heading: 'Interest is always calculated first, on whatever you still owe',
        level: 'h3',
        body: [
          "Each month, the lender calculates interest on your current balance, not on the original loan amount. Early in the loan, your balance is at its highest, so the interest charge is at its highest too — and that interest gets paid before anything touches principal. Whatever is left of your fixed payment after covering that month's interest is what actually reduces your balance. As the balance slowly shrinks, the interest portion shrinks with it, which frees up more of each fixed payment for principal — a slow-building snowball that only really picks up speed in the second half of the loan.",
        ],
      },
      {
        heading: 'A real example: a $350,000, 30-year mortgage at 6.5%',
        level: 'h3',
        body: [
          "On a loan like this, the fixed monthly payment (principal and interest only) works out to about $2,212. In month one, roughly $1,896 of that goes to interest and only about $316 reduces the balance — meaning over 85% of your first payment is interest. That ratio doesn't flip in your favor until nearly 19-20 years into a 30-year term, which means for close to two-thirds of the loan's life, more than half of every payment is still interest.",
          "Run over the full term, that loan generates roughly $446,000 in total interest on a $350,000 principal — meaning the total cost of the home financing is more than double what was originally borrowed. None of this is disclosed prominently on a typical rate quote, which tends to advertise the monthly payment and the interest rate, not the lifetime interest total.",
        ],
      },
      {
        heading: 'Why this structure exists (it’s not a conspiracy)',
        level: 'h2',
        body: [
          "It's tempting to read a front-loaded interest schedule as a bank trick, but the math is neutral — it's a direct consequence of charging interest on the outstanding balance and keeping the payment fixed. If a lender charged a flat percentage of the original loan amount every month instead, early payments would need to be far larger and later payments far smaller, which would make budgeting unpredictable in the opposite direction. Amortization is the structure that makes a fixed, predictable payment possible in the first place — the trade-off is that the composition inside that fixed number shifts dramatically over time, and almost no one explains that trade-off up front.",
        ],
      },
      {
        heading: 'Three ways to break the curve in your favor',
        level: 'h2',
        body: [
          "Because interest is calculated on your current balance, anything that reduces the balance faster than the schedule requires reduces every future interest calculation too — and the earlier you do it, the bigger the compounding effect, because you're cutting balance during the years when interest charges are largest.",
        ],
      },
      {
        heading: '1. Extra principal payments',
        level: 'h3',
        body: [
          "Adding as little as $200/month in extra principal to the example above cuts the total interest from roughly $446,000 to about $338,000 — a savings of over $108,000 — and shortens the loan by more than six years. The extra money isn't split between interest and principal like a regular payment; when labeled correctly as an extra principal payment, 100% of it reduces the balance directly, which is what makes even modest extra payments disproportionately powerful early in the loan.",
        ],
      },
      {
        heading: '2. Biweekly payments',
        level: 'h3',
        body: [
          "Paying half your monthly payment every two weeks instead of the full payment once a month results in 26 half-payments a year — the equivalent of 13 full monthly payments instead of 12. That one extra payment a year, applied consistently, produces savings in the same range as the extra-principal example above, without requiring you to consciously come up with additional cash each month; it just requires setting up the biweekly schedule with your loan servicer (and confirming they apply it correctly, rather than holding it until a full payment accumulates).",
        ],
      },
      {
        heading: '3. Refinancing to a shorter term',
        level: 'h3',
        body: [
          "Moving from a 30-year to a 15-year term (often at a lower rate, since shorter terms typically carry less risk for the lender) forces a much larger share of every payment toward principal from month one. The monthly payment rises, sometimes substantially, but the total interest paid over the life of the loan usually falls dramatically because both the rate and the timeline are working in the same direction. This only makes sense if the higher payment comfortably fits your budget — refinancing into a payment you can't sustain defeats the purpose entirely.",
        ],
      },
      {
        heading: 'How to check your own amortization schedule',
        level: 'h2',
        body: [
          "None of these strategies require guesswork. Run your actual loan amount, rate, and term through our Amortization Schedule Calculator to see, month by month, exactly how much of each payment goes to interest versus principal — and how that split changes if you add extra payments. If you're still shopping for a loan rather than paying one off, compare total interest across different terms and rates with our Loan Payment Calculator and Mortgage Calculator before you sign anything. The monthly payment is the number lenders lead with, but the total interest over the life of the loan is the number that actually determines what the loan costs you.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Amortization Schedule Calculator', href: '/calculators/amortization-schedule-calculator' },
      { label: 'Mortgage Calculator', href: '/calculators/mortgage-calculator' },
      { label: 'Loan Payment Calculator', href: '/calculators/loan-payment-calculator' },
    ],
  },
  {
    slug: 'debt-snowball-vs-avalanche-method',
    title: 'Debt Snowball vs. Debt Avalanche: The Math, the Psychology, and When Each One Actually Wins',
    metaDescription:
      "The avalanche method saves the most interest on paper. The snowball gets more people out of debt — here's how to tell which one actually fits you.",
    publishDate: '2026-08-27',
    category: 'Debt',
    image: {
      src: '/blog/debt-snowball-vs-avalanche-method.svg',
      alt: 'Debt snowball versus debt avalanche comparison — SimplifyCalculator guide showing how the order you pay off debts changes total interest paid and time to debt freedom',
    },
    intro:
      "Once you've freed up some extra money each month to attack your debt, you face a surprisingly divisive question: which debt do you hit first? Two popular strategies give opposite answers. The debt avalanche says target the highest interest rate; the debt snowball says target the smallest balance. Both can work, both cost you the same amount each month, and picking the wrong one for your temperament is a real way to stall out before the finish line.",
    sections: [
      {
        heading: 'Both plans start from the same two numbers',
        level: 'h2',
        body: [
          "Every structured payoff plan rests on the same foundation: you keep making the minimum payment on every debt, and you throw every spare dollar at one target debt until it's gone. When that debt is paid off, its old minimum payment rolls into the amount you send the next target, which then clears faster, which frees up an even bigger payment for the one after that. That rolling, growing payment is where both methods get their momentum — the only thing that changes between them is the order you line the targets up in.",
          "The avalanche orders your debts by interest rate, highest first, regardless of balance. The snowball orders them by balance, smallest first, regardless of rate. If your smallest debt also happens to carry your highest rate, the two plans are identical. They only diverge when a large balance carries a high rate, or a tiny balance carries a low one.",
        ],
      },
      {
        heading: 'The avalanche method: the mathematically optimal path',
        level: 'h2',
        body: [
          "If your only goal is to pay as little as possible and be done as soon as possible, the avalanche is the answer, and it is not close.",
        ],
      },
      {
        heading: 'Why it minimizes interest',
        level: 'h3',
        body: [
          "Interest accrues as a percentage of what you currently owe, so an extra dollar of payment does the most work when it lands on the debt charging the highest percentage. Clearing a 26%-APR store card before you touch an 11% personal loan stops your fastest-growing balance from compounding against you first. Carried through to completion, the avalanche always produces the lowest total interest and the earliest debt-free date of any possible ordering. That is not a matter of opinion — it is arithmetic, and no behavioral argument changes the underlying numbers.",
        ],
      },
      {
        heading: 'Where it gets hard',
        level: 'h3',
        body: [
          "The catch is that your highest-rate debt is often not your smallest. If that 26% card carries a $6,000 balance, you might spend eight or ten months hammering it before a single debt disappears from your list. For some people that delayed gratification is no problem. For others, ten months with no visible win is exactly how a plan quietly dies somewhere around month four — and a plan you abandon saves you nothing, no matter how efficient it looked on the spreadsheet.",
        ],
      },
      {
        heading: 'The snowball method: built around how people actually behave',
        level: 'h2',
        body: [
          "The snowball deliberately accepts a slightly higher interest cost in exchange for a faster first victory, on the theory that finishing the plan matters more than optimizing it.",
        ],
      },
      {
        heading: 'Why quick wins matter more than they should',
        level: 'h3',
        body: [
          "Knocking out a $600 medical bill in the first six weeks gives you a completed goal, one fewer due date to track, and hard proof that the system works. That evidence compounds in its own way: people who see progress early are far more likely to keep going. Research that followed real participants in a debt-reduction program found that concentrating on the account with the smallest balance first was one of the strongest predictors of eliminating debt altogether — not because the math favored it, but because closing an account kept people engaged. Motivation, it turns out, is a resource you have to budget for just like cash.",
        ],
      },
      {
        heading: 'The cost of the momentum',
        level: 'h3',
        body: [
          "That motivation is not free. Every month you spend on a small, low-rate balance instead of a large, high-rate one, the expensive debt keeps accruing at its full rate. In most household-sized situations the total penalty runs from roughly a hundred dollars to a few hundred over the life of the plan. But when you have a large balance sitting at a high rate and you divert money away from it for a year or more, that gap can widen to a thousand dollars or more — so the size of the compromise depends entirely on your specific mix of balances and rates.",
        ],
      },
      {
        heading: 'The real dollar difference is usually smaller than the internet suggests',
        level: 'h2',
        body: [
          "Online debt-payoff arguments tend to feature extreme examples where one method saves many thousands of dollars. Those cases are real, but they require a particular setup: a large balance parked at a high rate while you feed small debts for a year or more. For someone with three or four mid-sized debts whose rates are clustered within ten percentage points of each other, the difference between the two methods is often a couple hundred dollars and one or two months — meaningful, but rarely the line between success and failure.",
          "This is the part that gets lost in the debate. The biggest variable by far is not which order you pick; it is whether you stick with any order at all. A snowball you actually finish beats an avalanche you abandon every single time, so the honest first question is not 'which is optimal?' but 'which one will I still be running twelve months from now?'",
        ],
      },
      {
        heading: 'When the avalanche is the clear choice',
        level: 'h2',
        body: [
          "Choose the avalanche if you have a track record of following through on long financial goals, if one debt carries a rate far above the rest (a payday loan, a cash-advance balance, a store card in the high 20s), or if your total debt is large enough that a few percentage points translate into serious money. It is also the better pick when your debts are all roughly the same size: you capture the full interest savings without giving up much psychological payoff, because the first debt falls at about the same time under either plan.",
        ],
      },
      {
        heading: 'When the snowball is the clear choice',
        level: 'h2',
        body: [
          "Choose the snowball if past budgeting attempts have fizzled out, if you are carrying several small balances that clutter both your mental bandwidth and your credit report, or if you simply know from experience that visible progress is what keeps you moving. The modest extra interest is a fair price for a plan you will still be running a year from now. The snowball is especially strong when you have one or two debts small enough to wipe out in the first month or two — those early closes buy a lot of momentum for very little money.",
        ],
      },
      {
        heading: 'A hybrid that captures most of both',
        level: 'h2',
        body: [
          "You do not have to pick a side for the whole journey. A common compromise: first clear any debt small enough to eliminate in a month or two — take the quick wins that are genuinely within reach — then switch to strict avalanche order for everything left. You get the cheap early momentum, then hand the long middle stretch over to the math, where the real interest savings live.",
          "Another variation is to run a pure avalanche but set your milestone rewards at fixed balance thresholds rather than at debt payoffs. That way you still get a hit of visible progress every few thousand dollars, even while you are grinding down one large, high-rate balance that will not disappear for the better part of a year.",
        ],
      },
      {
        heading: 'Run your own numbers before you commit',
        level: 'h2',
        body: [
          "The only way to know what the choice actually costs you is to model both. Enter your real balances, interest rates, and minimum payments into our Debt Payoff Calculator and compare the two payoff orders side by side — you will see the exact interest difference and the exact number of months between them for your situation, not a generic example. If credit cards make up the bulk of your debt, our Credit Card Payoff Calculator shows how a fixed monthly payment plays out against a revolving balance, and our Debt-to-Income Ratio Calculator helps you see how far each payoff milestone moves you toward qualifying for better rates down the road.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Debt Payoff Calculator', href: '/calculators/debt-payoff-calculator' },
      { label: 'Credit Card Payoff Calculator', href: '/calculators/credit-card-payoff-calculator' },
      { label: 'Debt-to-Income Ratio Calculator', href: '/calculators/debt-to-income-ratio-calculator' },
    ],
  },
  {
    slug: 'rent-vs-buy-unrecoverable-costs',
    title: "Renting Isn't Throwing Money Away: How to Compare Rent to the True Cost of Owning",
    metaDescription:
      "Renting isn't throwing money away. Learn how to compare rent to the unrecoverable costs of owning (interest, taxes, upkeep) and see when buying really wins.",
    publishDate: '2026-10-28',
    category: 'Real Estate',
    image: {
      src: '/blog/rent-vs-buy-unrecoverable-costs.svg',
      alt: 'Rent vs. buy comparison banner from SimplifyCalculator explaining how to weigh monthly rent against the unrecoverable costs of homeownership such as mortgage interest, property tax, and maintenance',
    },
    intro:
      "\"Why pay your landlord's mortgage when you could pay your own?\" It's the most repeated line in personal finance, and it rests on a bad comparison: rent versus the full mortgage payment. Part of a mortgage payment is money you get back as equity, but owners also pay a stack of costs they never see again. The fair comparison is rent against those unrecoverable costs, and once you set it up that way, the answer to rent-or-buy often surprises people in both directions.",
    sections: [
      {
        heading: 'Rent is a cost. So is most of owning.',
        level: 'h2',
        body: [
          "Every dollar of rent is gone once it's paid, and that part of the old line is true. What the line skips is that a homeowner also pays a lot of money that builds nothing. Mortgage interest, property tax, homeowners insurance, maintenance, and the investment return your down payment could have earned somewhere else are all spent for good. The principal portion of your payment is the only part that turns into wealth, and early in a 30-year loan it's a small slice.",
          "So the useful question isn't \"rent or mortgage payment?\" It's \"is my rent higher or lower than what owning the same home would cost me in money I never recover?\" If rent is lower, a renter who invests the difference can come out ahead. If it's higher, buying has the edge, as long as you stay put long enough.",
        ],
      },
      {
        heading: 'Adding up the unrecoverable costs of owning',
        level: 'h2',
        body: [
          "Take a $400,000 home bought with 20% down ($80,000) and a $320,000, 30-year mortgage at 6.5%. The monthly principal and interest payment is about $2,023. Here's what the first year really costs in money you won't get back.",
        ],
      },
      {
        heading: 'Interest, taxes, insurance, and upkeep',
        level: 'h3',
        body: [
          "Of the roughly $24,270 in mortgage payments in year one, about $20,700 is interest. Only around $3,600 goes to principal. Add property tax at a typical 1.1% of value ($4,400), homeowners insurance (about $2,000), and maintenance. A common budgeting rule is 1% of the home's value per year, or $4,000, though older homes and harsh climates can run well above that. Those four line items alone come to about $31,100.",
        ],
      },
      {
        heading: 'The cost people forget: your down payment',
        level: 'h3',
        body: [
          "The $80,000 you put down isn't free money just because no bank charges you for it. Invested in a diversified portfolio instead, it might reasonably earn around 7% a year before inflation, or about $5,600. Giving that up is a real cost of owning, even though it never shows up on a bill. That pushes the total to roughly $36,700.",
        ],
      },
      {
        heading: 'Then subtract appreciation',
        level: 'h3',
        body: [
          "Owners do get something back that renters don't: the home's value tends to rise. If it appreciates 3.5% a year, close to long-run national averages, that's about $14,000 in year one. Subtracting it leaves net unrecoverable costs of about $22,700 a year, or roughly $1,890 a month, which works out to about 5.7% of the home's price. In other words, if you can rent a comparable home for well under $1,890, renting and investing the difference is a serious contender. If comparable rent is $2,300, buying looks better.",
        ],
      },
      {
        heading: 'A quick rule of thumb, and its limits',
        level: 'h2',
        body: [
          "Some planners boil this down to a single shortcut: multiply the home's price by about 5%, divide by 12, and compare that to rent. Our worked example lands a little higher because today's mortgage rates make borrowed money expensive. That's the main lesson. The breakeven percentage moves with interest rates, local tax rates, and the age of the house, so treat any fixed rule as a starting point, not a verdict.",
          "Appreciation is the assumption that moves the result most. Drop it from 3.5% to 2% in the example above and the appreciation offset falls from $14,000 to $8,000, pushing the monthly cost of owning to about $2,390. Markets that boomed recently can go flat for a decade, so it's worth running a pessimistic scenario before you commit.",
        ],
      },
      {
        heading: 'Transaction costs decide how long you need to stay',
        level: 'h2',
        body: [
          "The annual math leaves out the one-time hit of buying and selling. Closing costs often run 2% to 5% of the price, and selling usually costs another 6% to 8% once you count agent commissions, transfer taxes, and getting the place ready to list. On a $400,000 home that's a round trip of roughly $32,000 to $52,000 that a renter never pays.",
          "Spread across three years, that's more than $10,000 a year of extra cost, enough to erase almost any monthly advantage of owning. Spread across ten years, it shrinks to roughly $3,000 to $5,000 a year. This is why \"how long will I live here?\" is often the most important question in the whole decision. If the honest answer is under about five years, renting usually wins unless local rents are unusually high compared to prices.",
        ],
      },
      {
        heading: 'What the spreadsheet does not capture',
        level: 'h2',
        body: [
          "The comparison only works if the renter actually invests the difference. A renter who spends the gap ends up with nothing to show for it, while an owner's principal payments build equity whether they think about it or not. That forced savings is a real behavioral advantage of buying. Owning also locks in your principal and interest for 30 years while rents tend to rise with inflation, which matters more the longer you stay.",
          "On the other side, renting buys flexibility: you can move for a better job without selling, and a surprise $12,000 roof replacement is your landlord's problem. And don't count on the mortgage interest deduction to tip the scales. Most households take the standard deduction, so many owners get little or no tax benefit from their interest.",
        ],
      },
      {
        heading: 'Run the comparison with your own numbers',
        level: 'h2',
        body: [
          "Your local rents, prices, tax rates, and timeline will change every number above, so plug in your own. Our Rent vs. Buy Calculator compares the total cost of each path over the years you expect to stay. The Mortgage Calculator shows how much of each payment goes to interest versus principal, and the Home Affordability Calculator checks whether the house you're considering fits your income before you get attached to it.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Rent vs. Buy Calculator', href: '/calculators/rent-vs-buy-calculator' },
      { label: 'Mortgage Calculator', href: '/calculators/mortgage-calculator' },
      { label: 'Home Affordability Calculator', href: '/calculators/home-affordability-calculator' },
    ],
  },
  {
    slug: 'real-return-savings-after-inflation-and-taxes',
    title: 'Your 4.5% Savings Account May Be Earning Almost Nothing: How to Calculate Your Real Return',
    metaDescription:
      'A 4.5% APY can shrink to near 0% once taxes and inflation take their cut. Learn the real-return formula, the break-even rate, and where your cash belongs.',
    publishDate: '2026-11-05',
    category: 'Investing',
    image: {
      src: '/blog/real-return-savings-after-inflation-and-taxes.svg',
      alt: 'SimplifyCalculator banner showing how a high-yield savings account rate shrinks after income tax and inflation, illustrating the real after-tax return on cash savings',
    },
    intro:
      "A high-yield savings account paying 4.5% feels like a win, and compared to the 0.4% at a typical big bank, it is. But the rate on the screen isn't what you actually keep. Interest is taxed as ordinary income, and inflation quietly lowers what every dollar can buy. Run both through the math and a 4.5% account can end up growing your purchasing power by less than 0.3% a year. Knowing that number changes how you think about where your cash should sit.",
    sections: [
      {
        heading: 'Nominal vs. real: the number on the screen is not the number you keep',
        level: 'h2',
        body: [
          "The rate your bank advertises is the nominal return: how many more dollars you'll have a year from now. What you actually care about is the real return: how much more you'll be able to buy. If your balance grows 4% but prices rise 3%, you're only about 1% richer in practical terms.",
          "The exact formula is real return = (1 + nominal rate) ÷ (1 + inflation rate) − 1. For everyday use, nominal minus inflation is close enough when both numbers are small. The bigger problem is that most people skip a step before inflation even enters the picture: taxes.",
        ],
      },
      {
        heading: 'Step one: take out the tax',
        level: 'h2',
        body: [
          "Savings account and CD interest is taxed at your ordinary income rate, the same as your paycheck. Your bank sends a 1099-INT, and the interest is added to your taxable income whether you withdraw it or not. To find your after-tax rate, multiply the nominal rate by (1 − your combined marginal tax rate).",
          "Say you keep $20,000 in an account paying 4.5% APY. That's $900 of interest in a year. If you're in the 22% federal bracket and pay 5% state income tax, 27% of that interest goes to taxes, or $243. You keep $657, an after-tax yield of about 3.29%.",
        ],
      },
      {
        heading: 'Step two: subtract inflation',
        level: 'h3',
        body: [
          "Now assume inflation runs at 3%. Plugging 3.29% into the formula gives (1.0329 ÷ 1.03) − 1, or about 0.28%. Your $20,000 grew by $657 in dollars, but only by about $55 in purchasing power. That's still positive, which is the point of a high-yield account. It just isn't the 4.5% you thought you were earning.",
          "Run the same numbers on a traditional account paying 0.4% and the picture flips. After tax you keep about 0.29%, and after 3% inflation your real return is roughly −2.6%. You lose about $525 of purchasing power on that $20,000 every year. Over ten years, the balance would buy what about $15,300 buys today, even though the statement shows more dollars than you started with.",
        ],
      },
      {
        heading: 'Your break-even rate: the minimum just to stand still',
        level: 'h2',
        body: [
          "Turn the math around and you get a useful benchmark: the nominal rate you need just to keep pace with inflation after taxes. The formula is inflation ÷ (1 − tax rate). With 3% inflation and a 27% combined tax rate, that's 3% ÷ 0.73, or about 4.1%.",
          "Anything below your break-even rate is losing ground, no matter how good it looks next to a 0.01% checking account. Anything above it is genuinely growing. A higher tax bracket raises the bar: at a 40% combined rate, you need 5% just to break even with 3% inflation. That's why high earners often find that cash is a weaker store of value than it looks.",
        ],
      },
      {
        heading: 'Ways to keep more of what your cash earns',
        level: 'h2',
        body: [
          "You can't control inflation, but you can control where your cash sits and how it's taxed. A few options are worth comparing on an after-tax basis rather than by headline rate.",
        ],
      },
      {
        heading: 'Treasury bills and state taxes',
        level: 'h3',
        body: [
          "Interest on U.S. Treasury bills is taxed federally but exempt from state and local income tax. That matters if you live in a high-tax state. A T-bill yielding 4.3% with only the 22% federal tax applied leaves about 3.35% after tax, slightly more than the 3.29% from the 4.5% savings account above. The lower headline rate wins once you account for taxes. In a state with no income tax, the savings account would come out ahead, so the answer depends on where you live.",
        ],
      },
      {
        heading: 'Tax-advantaged accounts and inflation-protected bonds',
        level: 'h3',
        body: [
          "Interest earned inside an IRA or 401(k) isn't taxed each year, so the tax step disappears while the money stays in the account. That makes those accounts a natural home for bonds and CDs in a long-term portfolio. Series I bonds and TIPS go a step further by adjusting for inflation directly, though I bonds limit purchases to $10,000 per person per year, must be held at least a year, and cost three months of interest if redeemed within five years.",
        ],
      },
      {
        heading: 'Cash still has a job; just give it the right one',
        level: 'h2',
        body: [
          "None of this means cash is a bad idea. An emergency fund isn't supposed to beat inflation. Its job is to be there, at full value, the week your car breaks down or your job disappears. A slightly negative or near-zero real return is a fair price for that kind of safety, and a high-yield account keeps the cost as low as possible.",
          "The trouble starts when cash piles up beyond what you need for emergencies and near-term goals. Money you won't touch for ten or more years sitting at a negative real return is a slow leak. Historically, a diversified stock portfolio has returned roughly 6% to 7% a year above inflation over long periods, with plenty of bad years along the way. That volatility is why stocks are a poor fit for an emergency fund and a good fit for long-term goals.",
        ],
      },
      {
        heading: 'Check your own numbers',
        level: 'h2',
        body: [
          "Start with your current APY, your federal and state marginal tax rates, and a reasonable inflation assumption, then work through the two steps above. Our Savings Interest Calculator shows how much interest your balance will earn in dollars, and the Inflation Calculator shows what that future balance will actually buy. The Emergency Fund Calculator helps you decide how much cash you really need on hand, so you can make a deliberate choice about the rest instead of letting it sit by default.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Savings Interest Calculator', href: '/calculators/savings-interest-calculator' },
      { label: 'Inflation Calculator', href: '/calculators/inflation-calculator' },
      { label: 'Emergency Fund Calculator', href: '/calculators/emergency-fund-calculator' },
    ],
  },
  {
    slug: 'how-to-size-your-emergency-fund',
    title: '"Three to Six Months" Is the Wrong Question: How to Size an Emergency Fund to Your Actual Risk',
    metaDescription:
      'The 3-6 month rule ignores what actually drives risk. Size your emergency fund from essential costs, realistic job-search time, and one-time shocks instead.',
    publishDate: '2026-11-10',
    category: 'Budgeting',
    image: {
      src: '/blog/how-to-size-your-emergency-fund.svg',
      alt: 'SimplifyCalculator banner comparing a $8,100 emergency fund target for a dual-income renter with a $39,100 target for a self-employed homeowner, illustrating how to size an emergency fund to personal risk',
    },
    intro:
      "Almost every personal finance guide gives the same advice: keep three to six months of expenses in an emergency fund. The trouble is that the range is so wide it barely counts as an answer. For someone spending $4,000 a month, it means anywhere from $12,000 to $24,000, and the rule says nothing about which end you belong on, or whether you belong outside the range entirely. A better approach is to build the number from the specific risks you face. It takes about fifteen minutes and usually produces a target that is either noticeably smaller or noticeably larger than the default.",
    sections: [
      {
        heading: 'Start with essential expenses, not income or total spending',
        level: 'h2',
        body: [
          "An emergency fund exists to cover the months when your income stops or a large bill arrives. In those months you wouldn't spend the way you do now. You'd pause restaurant meals, travel, and retirement contributions. So the base number is your essential monthly cost: housing, utilities, groceries, insurance, transportation, minimum debt payments, and anything else you would keep paying even in a crisis.",
          "For many households that figure lands somewhere between 60% and 75% of current take-home pay. A household bringing home $5,200 a month might find its essentials come to $3,400: $1,700 rent, $250 utilities, $600 groceries, $300 insurance, $400 for a car payment and gas, and $150 in minimum debt payments.",
          "Then adjust for what changes if you lose your job. Commuting costs may fall, but health insurance usually rises. Keeping employer coverage through COBRA means paying the full premium plus a 2% fee, which commonly runs $600 to $800 a month for single coverage. If you'd need it, add it to the essential number now rather than discovering it later.",
        ],
      },
      {
        heading: 'Estimate how long a disruption would realistically last',
        level: 'h2',
        body: [
          "The months part of the rule is really a guess about how long it would take you to replace your income. Government labor statistics regularly show a median unemployment spell of roughly two months, but an average closer to five, because a minority of long searches pull the average up. Plan for the average, not the median: the median is the experience of a typical job seeker in a normal market, and emergencies rarely arrive in normal markets.",
          "Next, subtract any income that would keep flowing. State unemployment benefits typically last up to 26 weeks, but weekly maximums are capped, often at a few hundred dollars, so they replace a much smaller share of a high salary than a modest one. A partner's paycheck matters far more. What you are really calculating is the monthly gap: essential costs minus whatever income would still arrive.",
        ],
      },
      {
        heading: 'Factors that push you toward more months',
        level: 'h3',
        body: [
          "You're the only earner in the household. Your income is commission-based, seasonal, or freelance. You're self-employed, which usually means no unemployment benefits at all. You hold a senior or specialized role with fewer openings, which tends to stretch searches out. Your industry is cyclical, so layoffs hit many of your peers at once. Each of these reasonably adds one to three months to your target, and someone with several of them can justify nine to twelve months.",
        ],
      },
      {
        heading: 'Factors that justify fewer months',
        level: 'h3',
        body: [
          "Two incomes from employers in unrelated industries are the strongest risk reducer, because one job loss leaves the other paycheck in place. Skills that are in steady demand, a stable public-sector or healthcare employer, and low fixed costs relative to income all shorten the realistic gap. Someone with all of those may be well protected with three months of the gap, not three months of total spending.",
        ],
      },
      {
        heading: 'Add a separate buffer for one-time shocks',
        level: 'h2',
        body: [
          "Job loss isn't the only emergency, and it's often not the most likely one. Many withdrawals come from big single bills: an insurance deductible, a car repair, an emergency flight home. These deserve their own line in the calculation instead of being absorbed into the months estimate.",
          "A practical approach is to add your largest insurance deductible or health plan out-of-pocket maximum, plus the most expensive repair you could plausibly face. Homeowners should account for the common guideline of setting aside 1% to 2% of the home's value each year for maintenance, because a failed water heater or roof leak won't wait for a convenient month.",
        ],
      },
      {
        heading: 'Two households, two very different numbers',
        level: 'h2',
        body: [
          "Put it together with a simple formula: target = (monthly gap × months of coverage) + one-time shock buffer.",
          "Household A rents and has two earners, one at a hospital and one in software. Essentials are $3,400 a month, and the partner's take-home pay would cover $2,000 of that, leaving a $1,400 gap. Four months of the gap is $5,600. Add a $1,000 car deductible and a $1,500 health out-of-pocket cost and the target is about $8,100, well below the $10,200 to $20,400 the three-to-six-month rule would suggest.",
          "Household B is a single freelancer who owns a $350,000 home. Essentials are $4,200 a month including self-paid health insurance, there's no partner income and no unemployment benefit, and client work can dry up for long stretches, so eight months is reasonable: $33,600. Add $3,500 for home repairs and a $2,000 deductible, and the target is $39,100, more than nine months of essentials. The generic rule would have left this person underprotected.",
        ],
      },
      {
        heading: 'Building it without stalling your other goals',
        level: 'h2',
        body: [
          "A large target can feel paralyzing, so build it in stages. Start with a starter fund of $1,000 to $2,000 to absorb small surprises without reaching for a credit card. If you carry card balances at 20% or more, direct extra money to that debt next, since paying it down earns a guaranteed return far above any savings rate. Then work toward one month of the gap, and finally the full target.",
          "Keep the money in a federally insured high-yield savings account, separate from your checking account so it isn't spent by accident. Revisit the number whenever something structural changes, such as a new job, a move, a baby, or a home purchase. Our Emergency Fund Calculator lets you test different month counts against your expenses, the Budget Calculator helps separate essential costs from discretionary ones, and the Savings Goal Calculator shows how long reaching your target will take at your current monthly contribution.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Emergency Fund Calculator', href: '/calculators/emergency-fund-calculator' },
      { label: 'Budget Calculator', href: '/calculators/budget-calculator' },
      { label: 'Savings Goal Calculator', href: '/calculators/savings-goal-calculator' },
    ],
  },
  {
    slug: 'how-lenders-calculate-debt-to-income-ratio',
    title: 'Your Debt-to-Income Ratio Is Probably Higher Than You Think: How Lenders Actually Calculate It',
    metaDescription:
      'Lenders count debts you forget and ignore income you rely on. Learn how DTI is really calculated and which payoffs raise your borrowing power the most.',
    publishDate: '2026-11-12',
    category: 'Loans',
    image: {
      src: '/blog/how-lenders-calculate-debt-to-income-ratio.svg',
      alt: 'SimplifyCalculator banner explaining how mortgage lenders calculate debt-to-income ratio, showing a borrower whose DTI jumps from 12% to 48% once a proposed house payment is added',
    },
    intro:
      "Most people estimate their debt-to-income ratio by adding up the bills they think of as debt and dividing by what lands in their checking account. Lenders do neither. They divide by gross income, but only the income they can document and expect to continue, and they count payments you might not consider debt at all, like the minimum on a credit card you pay off every month. The gap between your mental math and the lender's math is where pre-approvals shrink and loan officers deliver bad news. Here's how the number is really built, and how to move it in your favor.",
    sections: [
      {
        heading: 'The formula is simple. The inputs are not.',
        level: 'h2',
        body: [
          "Debt-to-income ratio is total monthly debt payments divided by gross monthly income. Lenders usually look at two versions. The front-end ratio covers only the proposed housing payment: principal, interest, property taxes, homeowners insurance, mortgage insurance, and any HOA dues. The back-end ratio adds every other recurring debt on top. The back-end number is the one that usually decides approval.",
          "The old rule of thumb is 28% front-end and 36% back-end. In practice, conventional loans run through automated underwriting are frequently approved up to 45% or even 50% back-end for borrowers with strong credit and reserves, and FHA loans can stretch further with compensating factors. Those ceilings are what a lender will tolerate, not what is comfortable, a distinction we'll come back to.",
        ],
      },
      {
        heading: 'What lenders count that you might not',
        level: 'h2',
        body: [
          "The lender's debt list comes mostly from your credit report, not your budget. That creates a few common surprises.",
        ],
      },
      {
        heading: 'Credit cards you pay in full',
        level: 'h3',
        body: [
          "If your statement shows a $3,000 balance with a $90 minimum payment, the $90 counts, even if you pay the full $3,000 every month and never pay interest. The credit bureaus see a balance and a required payment, and so does the underwriter. Paying cards down right before the statement closes, a month or two before you apply, can shrink or eliminate those phantom payments.",
        ],
      },
      {
        heading: 'Student loans, co-signed loans, and leases',
        level: 'h3',
        body: [
          "Student loans on an income-driven plan, in deferment, or showing a $0 payment are not automatically ignored. Depending on the loan program, the lender may use the documented income-driven payment, or a calculated figure such as 0.5% to 1% of the outstanding balance. On $60,000 of deferred loans, a 0.5% rule adds $300 a month to your debts, a payment you aren't actually making.",
          "A car loan you co-signed for a relative counts as yours unless you can show roughly a year of on-time payments made by the other borrower. Car leases always count, even with only a few months left. Installment loans are the exception: many conventional guidelines let lenders exclude a loan with ten or fewer payments remaining, which is a useful lever we'll come back to. Child support and alimony obligations count too.",
          "What doesn't count: utilities, groceries, phone bills, car insurance, subscriptions, income taxes, and retirement contributions. That omission is exactly why a DTI that looks fine on paper can still feel tight in real life.",
        ],
      },
      {
        heading: 'Why your income may be smaller on paper',
        level: 'h2',
        body: [
          "Salaried W-2 income is straightforward: annual salary divided by twelve. Everything else needs history. Overtime, bonuses, and commissions generally require a two-year track record and are averaged over that period. If they declined from one year to the next, the lender will often use the lower year or exclude them entirely. A bonus you received once, however large, typically counts for nothing.",
          "Self-employed borrowers get the biggest shock. Lenders don't use what clients paid you; they use net profit from your tax returns, averaged over two years, with a few non-cash deductions like depreciation added back. A freelancer who invoiced $120,000 but reported $82,000 of Schedule C profit after deducting a home office, equipment, and travel qualifies on roughly $6,800 a month, not $10,000. The write-offs that saved you taxes now cost you borrowing power.",
        ],
      },
      {
        heading: 'A worked example',
        level: 'h2',
        body: [
          "Take a borrower earning $90,000 a year, or $7,500 a month gross. Current debts: a $520 car payment, a $310 student loan payment, and a $95 credit card minimum on a card paid in full monthly. That's $925, a back-end DTI of about 12%. It feels like plenty of room.",
          "Now add the proposed mortgage. A $330,000 loan at 6.5% costs about $2,086 in principal and interest; with $350 in property taxes, $120 in insurance, and $110 of private mortgage insurance, the housing payment is roughly $2,666. Front-end DTI: 35.5%. Back-end: $3,591 divided by $7,500, or 47.9%. That is above the 45% many lenders prefer and uncomfortably close to the 50% hard ceiling for most conventional loans. The 12% the borrower had in mind had nothing to do with the number the underwriter sees.",
        ],
      },
      {
        heading: 'Which debts to pay off first to raise your borrowing power',
        level: 'h2',
        body: [
          "When the goal is a better DTI, the usual debt-payoff logic flips. Interest rate doesn't matter here; the monthly payment you eliminate per dollar spent does. At a 6.5% mortgage rate, every $100 of monthly debt you remove lets you carry roughly $15,800 more in mortgage principal at the same DTI.",
          "Compare a few ways to spend $5,000 of savings. Paying a $5,000 chunk off a $14,000 car loan doesn't change the $520 monthly payment at all, because installment payments are fixed, so your DTI stays the same. Paying off a $4,700 car loan with nine payments left eliminates the $520 payment entirely, though under many guidelines that loan could have been excluded anyway because it has ten or fewer payments left. Paying a $3,000 card balance to zero frees $95. The best targets are debts with a high payment relative to their balance: small loans near the end of their term, and revolving balances whose minimums disappear once paid off. Always ask your loan officer to recalculate before you write the check.",
        ],
      },
      {
        heading: "Approval isn't the same as affordability",
        level: 'h3',
        body: [
          "Because DTI uses gross income, a 45% ratio can consume 60% or more of take-home pay once taxes, retirement contributions, and health premiums are withheld, before groceries, utilities, or childcare. Run your numbers through our Debt-to-Income Ratio Calculator to see where you stand today, use the Home Affordability Calculator to test different price points against both ratios, and check the Paycheck Calculator to see what the resulting housing payment looks like as a share of the money you actually take home.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Debt-to-Income Ratio Calculator', href: '/calculators/debt-to-income-ratio-calculator' },
      { label: 'Home Affordability Calculator', href: '/calculators/home-affordability-calculator' },
      { label: 'Paycheck Calculator', href: '/calculators/paycheck-calculator' },
    ],
  },
  {
    slug: 'rule-of-72-investment-fees-doubling-time',
    title: 'A 1% Fee Sounds Small. The Rule of 72 Shows How Much of Your Retirement It Really Takes',
    metaDescription:
      'Use the Rule of 72 to see how a 1% investment fee stretches your doubling time, can cost a third of your final balance, and why the same math applies to debt.',
    publishDate: '2026-11-17',
    category: 'Investing',
    image: {
      src: '/blog/rule-of-72-investment-fees-doubling-time.svg',
      alt: 'SimplifyCalculator banner on the Rule of 72 and investment fees, comparing a 10.3-year doubling time at a 7% return with a 12-year doubling time after a 1% annual fee',
    },
    intro:
      "A 1% annual fee looks harmless on a statement. It's one penny per dollar, and the market moves more than that on a quiet afternoon. But fees don't come out of one year's return; they come out of every year's return, and compounding turns that small leak into a large one. The quickest way to see it doesn't require a spreadsheet. It takes one number, 72, and a little division. Here's how the Rule of 72 works, where it's accurate, and what it reveals about fees, debt, and the investment promises you should walk away from.",
    sections: [
      {
        heading: 'How the Rule of 72 works, and where it bends',
        level: 'h2',
        body: [
          "Divide 72 by an annual compound rate of return and you get the approximate number of years it takes money to double. At 8%, money doubles in about 9 years. At 6%, about 12. At 4%, about 18. The rule works because the exact doubling time, the natural log of 2 divided by the log of one plus the rate, happens to land very close to 72 divided by the rate across the range of returns most people care about.",
          "It's most accurate around 8%, where the estimate of 9 years is off by less than a week. It drifts at the edges: at 2% the rule says 36 years when the true answer is 35, and at 24% it says 3 years when the truth is about 3.2. For low rates, dividing 70 into the rate is slightly better; for high rates, 76 or so. For everyday planning, 72 is close enough, and it has a bonus: it divides evenly by 2, 3, 4, 6, 8, 9, and 12, so you can do it in your head. The same trick extends further: 114 divided by the rate approximates tripling time, and 144 approximates quadrupling.",
        ],
      },
      {
        heading: 'Think in doublings, not percentages',
        level: 'h2',
        body: [
          "Percentages are hard to feel. Doublings aren't. If you invest for 40 years at a 7% return, your money doubles roughly every 10.3 years, so you get just under four doublings: $10,000 becomes about $150,000. Every doubling you gain or lose changes the outcome by a factor of two, which is why small differences in rate, or in time, matter so much more than intuition suggests.",
        ],
      },
      {
        heading: 'The last doubling is worth as much as all the others combined',
        level: 'h3',
        body: [
          "Here's the uncomfortable part of exponential growth. The final doubling period produces as much money as everything that came before it, your contributions included. If a portfolio grows from $375,000 to $750,000 in its last decade, that one decade added more dollars than the previous three combined. Anything that pushes your doubling time out, a late start, an early withdrawal, or a fee, doesn't shave a little off the end. It cuts off part of that most valuable final stretch.",
        ],
      },
      {
        heading: 'What a 1% fee does to your doubling time',
        level: 'h2',
        body: [
          "Suppose a diversified portfolio earns 7% a year before costs. With a near-zero-cost index fund, it doubles about every 10.3 years. Pay a 1% advisory fee and your net return is 6%, so your money doubles every 12 years instead. That's 1.7 extra years per doubling, and the delay repeats every time.",
          "Run $100,000 forward 30 years. At 7%, it grows to about $761,000. At 6%, it reaches about $574,000. The fee cost roughly $187,000, or a quarter of the ending balance, even though it never took more than one-seventh of any single year's return. Stretch the horizon to 40 years and the gap widens: the 6% portfolio ends about 31% smaller than the 7% one. The longer you invest, the larger the share of your wealth a fixed percentage fee consumes, because it keeps eating into the doublings that matter most.",
        ],
      },
      {
        heading: 'Stacked fees add up faster than you think',
        level: 'h3',
        body: [
          "Fees rarely arrive alone. A 1% advisory fee on top of actively managed funds charging 0.5% brings the total to 1.5%, turning a 7% gross return into 5.5% and a 10.3-year doubling time into roughly 13. On $100,000 over 30 years, that's about $498,000 instead of $751,000 in a fund charging 0.05%, a difference of more than $250,000. None of this means advice is never worth paying for; a good advisor who keeps you from panic-selling in a crash can earn the fee. But you should know the price in doublings, not just in basis points, and decide whether the service is worth it.",
        ],
      },
      {
        heading: 'The same math, pointed at your debt',
        level: 'h2',
        body: [
          "The Rule of 72 doesn't care which side of the ledger you're on. A credit card charging 22% APR, compounded monthly, doubles an unpaid balance in a little over three years. That's why carrying a balance while investing for 7% rarely makes sense: your debt is doubling roughly three times as fast as your investments. Paying the card off is the equivalent of earning a guaranteed 22% return, with no fees and no market risk.",
          "It also works on inflation. At 3% annual inflation, prices double in about 24 years, so a retiree who stops working at 65 should expect a fixed income to buy roughly half as much by 89. That's the reason fixed pensions and annuities without cost-of-living adjustments deserve a closer look than their headline payout suggests.",
        ],
      },
      {
        heading: 'Running the rule backwards to spot bad promises',
        level: 'h2',
        body: [
          "Flip the formula and 72 divided by a number of years gives the annual return needed to double in that time. Want to turn $50,000 into $100,000 in six years? You need about 12% a year, more than the long-run average of the stock market, so either the timeline or the plan needs adjusting. Someone promising to double your money in two years is claiming roughly 36% a year, consistently, which is a strong signal of either extreme risk or fraud.",
        ],
      },
      {
        heading: 'Put the numbers to work',
        level: 'h3',
        body: [
          "Pull up your account statements, add every layer of cost, the expense ratio, any advisory fee, and any wrap or platform fee, and subtract the total from the return you expect. Then plug both rates into our Rule of 72 Calculator to compare doubling times side by side. Use the Compound Interest Calculator to see the dollar gap over your actual timeline, and run the Retirement Savings Calculator with your net-of-fee return to see whether your plan still reaches its target once costs are counted.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Rule of 72 Calculator', href: '/calculators/rule-of-72-calculator' },
      { label: 'Compound Interest Calculator', href: '/calculators/compound-interest-calculator' },
      { label: 'Retirement Savings Calculator', href: '/calculators/retirement-savings-calculator' },
    ],
  },
  {
    slug: 'mortgage-points-break-even-math',
    title: 'Should You Buy Mortgage Points? The Break-Even Math Your Lender Gets Wrong',
    metaDescription:
      'Buying mortgage points can pay off, but the usual "cost divided by savings" break-even misleads. See the full math, the refinance risk, and when to skip points.',
    publishDate: '2026-11-26',
    category: 'Mortgages',
    image: {
      src: '/blog/mortgage-points-break-even-math.svg',
      alt: 'SimplifyCalculator banner about mortgage discount points, comparing the simple 60-month break-even lenders quote with the true 48-month break-even once faster principal paydown is counted',
    },
    intro:
      "At closing, your lender will probably offer you a deal: pay a few thousand dollars now and get a lower interest rate for the life of the loan. Those are discount points, and the standard advice is to divide their cost by the monthly savings to find a break-even date. That shortcut is simple, and it's wrong in two directions at once. It ignores a benefit that makes points look better than it shows, and it ignores a risk that can make them a complete loss. Here's how to run the real numbers before you sign.",
    sections: [
      {
        heading: 'What a mortgage point actually buys',
        level: 'h2',
        body: [
          "One discount point costs 1% of the loan amount, so on a $400,000 mortgage a point is $4,000. In exchange, the lender lowers your interest rate. How much it drops is set by the lender's pricing that day, not by a fixed rule; a quarter of a percentage point per point is a common figure, but it can be less or more. Your Loan Estimate lists points in Section A, under origination charges, so you can compare offers line by line.",
          "It helps to think of points as prepaid interest. You hand the lender money up front, and in return you pay less interest every month afterward. Whether that's a good trade depends entirely on how long you keep that exact loan, which is the part most people never stop to estimate.",
        ],
      },
      {
        heading: 'The break-even your lender shows you',
        level: 'h2',
        body: [
          "Take a $400,000, 30-year fixed loan at 6.75%. The monthly principal and interest payment is about $2,594. Pay one point, $4,000, to drop the rate to 6.50%, and the payment falls to about $2,528, a saving of roughly $66 a month. Divide $4,000 by $66 and you get about 60 months. Keep the loan five years and the points have paid for themselves; that's the number you'll usually hear.",
          "Two points for 6.25% gives almost the same answer: $8,000 buys about $132 a month in savings, also about 60 months to break even. Doubling the bet doesn't change the timeline, only the size of the win or loss.",
        ],
      },
      {
        heading: 'Why the real break-even comes sooner',
        level: 'h3',
        body: [
          "The simple formula only counts the lower payment. But at a lower rate, a larger share of every payment goes to principal, so your balance falls faster. If you sell or refinance, that extra equity comes back to you. In the example above, the 6.50% loan has about $1,000 less owed than the 6.75% loan after five years, on top of the payment savings.",
          "Count both and the one-point purchase breaks even after about 48 months, not 60. At five years you're about $1,000 ahead; at ten years, about $6,000; if you keep the loan for its full 30 years, the $4,000 returns close to $24,000 in interest saved. For anyone confident they'll stay put, points are more attractive than the quick math suggests.",
        ],
      },
      {
        heading: "Why it can also come later, or never",
        level: 'h3',
        body: [
          "The $4,000 has a cost of its own: it could sit in a high-yield savings account or be invested. If that money would otherwise earn 4.5% a year, the true break-even moves out to roughly 54 months. That's still reasonable, but it's another reminder that the money spent on points isn't free.",
          "The bigger risk is refinancing. Points only pay off if you keep this specific loan. If rates fall a full percentage point in year three and you refinance, the remaining value of your points disappears. At 36 months in our example, you'd have saved about $2,400 in payments against a $4,000 cost, about a $1,000 loss. Points are a bet that rates won't drop enough to make refinancing worthwhile, and that bet looks worst exactly when current rates are high.",
        ],
      },
      {
        heading: 'Points versus a bigger down payment',
        level: 'h2',
        body: [
          "If you have $4,000 to spare at closing, points aren't your only option. Putting it toward the down payment shrinks the loan to $396,000, saving about $26 a month at 6.75%. That sounds worse than the $66 a point buys, but the down payment adds to your equity from day one instead of needing years to earn back. In our example, the extra down payment comes out ahead for the first five years or so, and points only pull in front after about 65 months.",
          "The down payment also matters more if it moves you past a threshold. Getting to 20% down on a conventional loan generally removes private mortgage insurance, and a lower loan-to-value ratio can earn a better rate on its own. Price both options with your lender before assuming points are the better use of the cash.",
        ],
      },
      {
        heading: 'The reverse trade: lender credits',
        level: 'h3',
        body: [
          "Points work in the other direction too. Many lenders will give you a credit toward closing costs in exchange for a higher rate. Taking a $4,000 credit at 7.00% instead of 6.75% raises the payment by about $67 a month. If you expect to sell or refinance within roughly four years, that trade puts money in your pocket. In our example you'd be about $1,000 ahead at three years and about $1,000 behind at five. If cash is tight at closing or you expect rates to fall, a credit can be the smarter choice.",
        ],
      },
      {
        heading: 'A quick checklist before you decide',
        level: 'h2',
        body: [
          "Be honest about how long you'll keep the loan. A job that might relocate you, a growing family that could outgrow the house, or a strong chance of refinancing all shorten the timeline. Points tend to make sense when you expect to hold the loan well past the break-even, have cash left over after your emergency fund and down payment, and don't expect rates to fall much. They're a poor fit when you're stretching to close, expect to move within five years, or are buying when rates are well above their recent range.",
          "Taxes can tip the math slightly. Points paid on the purchase of a main home may be deductible in the year you pay them if you itemize and meet IRS conditions, while points on a refinance are generally deducted over the life of the loan. Check IRS Publication 936 or ask a tax professional, and don't count on the deduction if you take the standard deduction.",
          "To run your own numbers, price your loan with and without points in the Mortgage Calculator and divide the cost of the points by the difference in payment. Then check the Amortization Schedule Calculator to see how much faster the lower rate pays down your balance in the years you actually expect to keep the loan, and use the Home Affordability Calculator to make sure paying for points doesn't leave you short on the down payment or cash reserves.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Mortgage Calculator', href: '/calculators/mortgage-calculator' },
      { label: 'Amortization Schedule Calculator', href: '/calculators/amortization-schedule-calculator' },
      { label: 'Home Affordability Calculator', href: '/calculators/home-affordability-calculator' },
    ],
  },
  {
    slug: 'annualized-return-vs-total-return',
    title: 'An 80% Gain Can Mean Just 7.6% a Year: How to Calculate Your Real Investment Return',
    metaDescription:
      'A big total gain can hide a mediocre yearly return. Learn to annualize returns, avoid the average-return trap, and count dividends and deposits correctly.',
    publishDate: '2026-12-01',
    category: 'Investing',
    image: {
      src: '/blog/annualized-return-vs-total-return.svg',
      alt: 'SimplifyCalculator banner on annualized return vs total return, showing an 80% total stock gain over 8 years shrinking to a 7.6% compound annual growth rate (CAGR)',
    },
    intro:
      "\"I'm up 80% on that stock\" sounds like a win, and it might be. But it might also be worse than a plain index fund, depending on one detail the number leaves out: how long it took. Total return tells you how much your money grew. It doesn't tell you how fast, and speed is what you need to compare one investment with another, with a savings account, or with your own goals. Here's how to turn any gain into a return you can actually compare, and the three common mistakes that make investors think they're doing better than they are.",
    sections: [
      {
        heading: 'Total return vs. annualized return',
        level: 'h2',
        body: [
          "Total return is the simple one: what you have now, minus what you put in, divided by what you put in. Buy $10,000 of a stock, sell it later for $18,000, and your total return is 80%. It's accurate, but it has no time attached. An 80% gain in two years is outstanding. An 80% gain in fifteen years is weak.",
          "Annualized return, also called the compound annual growth rate or CAGR, answers a different question: what steady yearly rate would have turned your starting amount into your ending amount over the same period? That's the number that lets you put a stock you held for eight years next to a bond fund you held for three and compare them fairly.",
        ],
      },
      {
        heading: 'The formula, with a worked example',
        level: 'h3',
        body: [
          "The formula is: annualized return = (ending value ÷ starting value)^(1 ÷ years) − 1. For the $10,000 that became $18,000 over eight years, that's 1.8 raised to the power of 1/8, minus 1, which comes to about 7.6% a year.",
          "Now compare it. A broad stock index that compounded at 10% a year over the same eight years would have grown $10,000 to about $21,400, a 114% total return. Your 80% gain, which felt like a big win, actually trailed the market by more than $3,000. It still beat a 4.5% savings account handily, but the total-return figure alone would never have told you either of those things.",
        ],
      },
      {
        heading: 'Mistake 1: averaging yearly returns',
        level: 'h2',
        body: [
          "The most common error is adding up yearly returns and dividing by the number of years. Suppose an investment gains 50% one year and loses 50% the next. The average is 0%, which sounds like breaking even. In reality, $10,000 became $15,000 and then $7,500. You lost 25% of your money. A gain of 25% followed by a loss of 20% averages 2.5% a year, yet leaves you exactly where you started.",
          "The gap between the simple average and the real compound return is sometimes called volatility drag, and it grows with how much an investment swings. Take five years of returns: +20%, −10%, +15%, −5%, and +10%. The simple average is 6%. The actual annualized return is about 5.4%, because each loss is taken from a larger or smaller base than the gain before it. When a fund advertises an \"average annual return,\" check whether it means the arithmetic average or the compound one. Only the second describes what happened to real money.",
        ],
      },
      {
        heading: 'Mistake 2: forgetting dividends (or counting them wrong)',
        level: 'h2',
        body: [
          "Price charts show price return, not total return. If you bought a stock at $50, it now trades at $65 four years later, and it paid $2 a share in dividends each year, the price return is 30%, about 6.8% a year. Add the $8 of dividends you collected and the total return is 46%, about 9.9% a year. For dividend-heavy stocks and funds, ignoring payouts can understate performance by several points a year.",
          "The opposite mistake happens too. If your dividends were reinvested automatically, they're already inside your ending balance. Adding them again counts the same dollars twice. Decide whether you're measuring a position with reinvestment or without, and count each dollar exactly once.",
        ],
      },
      {
        heading: 'Mistake 3: counting your own deposits as growth',
        level: 'h2',
        body: [
          "A 401(k) or brokerage account that went from $20,000 to $35,000 in three years didn't necessarily earn 75%. If you contributed $10,000 along the way, only $5,000 of that increase is investment growth. The rest is just your own money moving from your checking account into the investment account.",
          "When money goes in at different times, the precise answer requires a money-weighted calculation (the internal rate of return), which most brokerages show on their performance pages. For a quick estimate, divide the true gain by the average amount you had invested. If your balance averaged about $25,000, a $5,000 gain is roughly 20% over three years, or about 6.3% a year. That's a respectable result, and a far more honest one than 75%.",
        ],
      },
      {
        heading: "Don't annualize short periods",
        level: 'h3',
        body: [
          "Annualizing works in both directions, and it can mislead over short windows. A 5% gain in two months, annualized, becomes about 34% a year, because the formula assumes you'd repeat that two-month result six times in a row. You almost certainly won't. As a rule of thumb, don't annualize anything held for less than a year; report the actual return for the actual period instead.",
        ],
      },
      {
        heading: 'Make the comparison honest',
        level: 'h2',
        body: [
          "Once you have an annualized number, compare it with something meaningful: the index fund you could have bought instead, the rate on a high-yield savings account, or the return your retirement plan assumes. Then subtract inflation. A 7.6% annualized return during years of 3% inflation is about a 4.5% real return, which is what actually increased your purchasing power. Fees and taxes come out of that as well.",
          "To run your own numbers, enter your purchase price, sale price, and dividends per share in the Stock Return Calculator to get your true total return, including income. Then put your starting value, ending value, and years held into the ROI Calculator to convert it into an annualized figure you can compare with any other investment, and use the Compound Interest Calculator to see what your annualized rate would grow to if you kept earning it for another ten or twenty years.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Stock Return Calculator', href: '/calculators/stock-return-calculator' },
      { label: 'ROI Calculator', href: '/calculators/roi-calculator' },
      { label: 'Compound Interest Calculator', href: '/calculators/compound-interest-calculator' },
    ],
  },
  {
    slug: 'how-much-of-a-raise-you-actually-take-home',
    title: 'Your $5,000 Raise Is Really About $117 a Paycheck: How to Calculate What a Raise Actually Adds',
    metaDescription:
      'A $5,000 raise rarely means $5,000 more to spend. See how taxes, FICA, 401(k) and inflation shrink a raise, and how to calculate your real take-home gain.',
    publishDate: '2026-12-03',
    category: 'Income',
    image: {
      src: '/blog/how-much-of-a-raise-you-actually-take-home.svg',
      alt: 'Banner showing a $5,000 gross salary raise shrinking to about $117 more per biweekly paycheck after federal tax, FICA, state tax and 401(k) deductions',
    },
    intro:
      "A raise is quoted in gross annual dollars, but you live on net biweekly dollars. That gap is why so many people get a $5,000 raise, look at their next paycheck, and wonder where the money went. The raise is real, but by the time federal tax, payroll tax, state tax, retirement contributions, and inflation take their share, the amount that changes your day-to-day budget is often closer to half. Knowing that number before you plan around a raise, or before you accept one, keeps you from spending money you will never actually see.",
    sections: [
      {
        heading: 'Why gross and net raises are different numbers',
        level: 'h2',
        body: [
          "Your base salary is already covered by the lowest tax brackets, the standard deduction, and whatever else reduces your taxable income. A raise sits on top of all that, so every extra dollar is taxed at your marginal rate, the rate on your highest slice of income, not your average rate. If your overall tax bill works out to 12% of your salary, the raise might still be taxed at 22% federally, plus payroll and state taxes.",
          "That is the core mistake people make: they apply their average take-home percentage to the raise. If you normally keep 75% of your gross pay, it is tempting to assume you will keep 75% of the raise too. In practice the raise is taxed more heavily than the rest of your income, so the share you keep is lower.",
        ],
      },
      {
        heading: 'A worked example: $80,000 to $85,000',
        level: 'h2',
        body: [
          "Take a single filer earning $80,000 who gets a $5,000 raise, contributes 6% to a 401(k), lives in a state with a 5% flat income tax, and is paid every two weeks. After the standard deduction and the 401(k) contribution, this person's taxable income sits in the 22% federal bracket both before and after the raise, so the whole raise is taxed at 22% federally.",
          "Here is where the $5,000 goes. The 401(k) takes 6%, or $300, which is still your money but no longer in your paycheck. That leaves $4,700 of taxable income. Federal income tax at 22% takes $1,034. FICA, which is 6.2% Social Security plus 1.45% Medicare, applies to the full $5,000 because 401(k) contributions do not reduce it, so that is $382.50. State tax at 5% of $4,700 is another $235. What remains is about $3,049 a year.",
          "Divided across 26 paychecks, that is roughly $117 more per check. In other words, about 61% of the raise shows up as spendable cash, another 6% goes into retirement savings, and the remaining third goes to taxes. Your own split will differ with your bracket, state, and deductions, but the pattern holds for most salaried workers.",
        ],
      },
      {
        heading: 'Then subtract inflation',
        level: 'h3',
        body: [
          "A raise also has to cover the rising cost of what you already buy. With 3% inflation, someone earning $80,000 needs about $2,400 more just to keep the same purchasing power. Only the part of the raise above that is a real improvement in your standard of living: about $2,600 before tax, or roughly $1,600 a year after tax at the same 61% keep rate, which is about $61 per paycheck.",
          "This is why a 3% cost-of-living adjustment in a 3% inflation year is not a raise at all in real terms; it just stops you from falling behind. When you evaluate a raise, compare the percentage with recent inflation first. A 6.25% raise in a 3% inflation year is a real gain of a little over 3%, not 6%.",
        ],
      },
      {
        heading: "The bracket myth: a raise can't shrink your paycheck",
        level: 'h2',
        body: [
          "Some people worry that a raise will push them into a higher bracket and leave them with less money. Under US federal income tax brackets that cannot happen. Only the dollars above each threshold are taxed at the higher rate; your existing income is taxed exactly as before. Crossing from the 12% to the 22% bracket means the dollars past the line are taxed at 22%, and every one of those dollars still leaves you with 78 cents before other taxes.",
          "There is a real exception, though, and it is not the brackets. Some benefits phase out or stop entirely at certain income levels, such as health insurance premium subsidies, the Earned Income Tax Credit, childcare assistance, or Medicaid eligibility. If you are near one of those limits, a small raise can cost you more in lost benefits than it adds in pay. That is worth checking before you accept a modest raise or extra hours, but it is a benefit cliff, not a tax bracket problem.",
        ],
      },
      {
        heading: 'Other things that change what reaches your paycheck',
        level: 'h2',
        body: [
          "Percentage-based deductions grow with your pay. Retirement contributions set as a percentage, some disability insurance premiums, and certain union dues rise automatically with a raise. That is often good, since more money goes into your 401(k), but it means your paycheck grows less than a simple tax estimate suggests.",
          "Benefit costs can quietly offset a raise. Raises often take effect at the start of the year, the same time employers reset health insurance premiums. If your premium rises by $60 a month, that cancels about $28 of every biweekly paycheck, nearly a quarter of the $117 gain in the example above. Compare your first paycheck after the change with your last one before it, line by line, so you know which effect you are seeing.",
        ],
      },
      {
        heading: 'Hourly workers: convert first, then net it out',
        level: 'h3',
        body: [
          "For hourly workers, the easiest mistake is underestimating a raise. A $1 per hour increase at 40 hours a week is $2,080 a year before tax, and a $2.50 raise is $5,200, more than the salaried example above. Convert the hourly change into an annual figure first, then run it through the same tax math. If your hours vary, use your average over the past few months rather than a full-time 40-hour week, or you will overestimate the gain.",
        ],
      },
      {
        heading: 'How to use the number once you have it',
        level: 'h2',
        body: [
          "Plan your budget around the net per-paycheck figure, not the headline raise. If the raise adds $117 per paycheck, decide where that $117 goes before it arrives; otherwise it tends to disappear into everyday spending within a few months. One common approach is to send part of it straight to savings or debt payoff, for example by increasing your 401(k) contribution by a percentage point, which costs you less than a point of take-home pay because it is pre-tax.",
          "When negotiating, ask in gross terms, because that is how employers set pay, but judge the offer in net terms. A $3,000 raise with a cheaper health plan can be worth more than a $4,000 raise with higher premiums. Run both versions through the Paycheck Calculator to see the per-check difference, use the Hourly to Salary Calculator if your raise is quoted per hour, and check the Inflation Calculator to see how much of the increase simply keeps you even.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Paycheck Calculator', href: '/calculators/paycheck-calculator' },
      { label: 'Hourly to Salary Calculator', href: '/calculators/hourly-to-salary-calculator' },
      { label: 'Inflation Calculator', href: '/calculators/inflation-calculator' },
    ],
  },
  {
    slug: 'simple-interest-word-problems-find-rate-time-principal',
    title: 'Simple Interest Word Problems: How to Find the Interest, Rate, Time or Principal',
    metaDescription:
      'Every simple interest word problem uses I = P × r × t. Learn how to rearrange it to find the interest, rate, time or principal, with worked examples and the common traps.',
    publishDate: '2026-12-07',
    category: 'Interest',
    image: {
      src: '/blog/simple-interest-word-problems-find-rate-time-principal.svg',
      alt: 'The simple interest formula I = P × r × t rearranged four ways to solve for interest, rate, time or principal',
    },
    intro:
      "Simple interest word problems look different on the surface, a bond, a savings account, a loan from a relative, but almost all of them are the same equation with one piece missing. Once you can spot which of the four values the question is asking for, the rest is one line of algebra. This guide walks through each case with its own worked example, then covers the traps that cause most wrong answers.",
    sections: [
      {
        heading: 'The one formula behind every problem',
        level: 'h2',
        body: [
          "Simple interest is I = P × r × t. I is the interest earned or owed in dollars. P is the principal, the amount invested or borrowed. r is the annual interest rate written as a decimal, so 5% becomes 0.05. t is the time in years.",
          "A word problem gives you three of these and asks for the fourth. Start every problem by writing down the four letters and filling in what you know. Whatever is left blank is what you solve for, and the four rearrangements below cover every case.",
        ],
      },
      {
        heading: 'Finding the interest: I = P × r × t',
        level: 'h2',
        body: [
          "Example: you deposit $8,000 in an account paying 4.5% simple interest for 3 years. How much interest do you earn, and what is the total?",
          "Write the rate as a decimal, 0.045, and multiply: I = $8,000 × 0.045 × 3 = $1,080. The total at the end is principal plus interest, $8,000 + $1,080 = $9,080. If the question asks for the amount or balance rather than the interest, it wants the $9,080.",
        ],
      },
      {
        heading: 'Finding the rate: r = I ÷ (P × t)',
        level: 'h2',
        body: [
          "Example: a $3,200 loan to a family member is repaid after 2 years with $288 of interest. What annual rate was charged?",
          "First multiply principal by time: $3,200 × 2 = $6,400. Then divide the interest by that: r = $288 ÷ $6,400 = 0.045. Multiply by 100 to turn the decimal into a percent: 4.5% per year. Forgetting that last step is the most common error in rate problems; an answer of 0.045% would mean you earned less than three dollars.",
        ],
      },
      {
        heading: 'Finding the time: t = I ÷ (P × r)',
        level: 'h2',
        body: [
          "Example: you invest $4,000 at 3% simple interest. How long until you have earned $480?",
          "P × r is the interest earned in one year: $4,000 × 0.03 = $120. Divide the target interest by that: t = $480 ÷ $120 = 4 years. Thinking of P × r as 'interest per year' makes time problems almost mental math.",
          "When the answer is not a whole number, convert the fraction of a year to months. Example: $1,500 at 6% earns $90 a year, so $45 of interest takes $45 ÷ $90 = 0.5 years, which is 0.5 × 12 = 6 months.",
        ],
      },
      {
        heading: 'Finding the principal: P = I ÷ (r × t)',
        level: 'h2',
        body: [
          "Example: how much would you need to invest at 5% simple interest to earn $900 in 3 years?",
          "Multiply rate by time first: 0.05 × 3 = 0.15. That means each dollar invested earns 15 cents over the whole period. Divide the interest you want by that: P = $900 ÷ 0.15 = $6,000. Check it by plugging back in: $6,000 × 0.05 × 3 = $900.",
        ],
      },
      {
        heading: 'When the problem gives the total, not the interest',
        level: 'h3',
        body: [
          "Some problems give the final balance instead of the interest: 'an account grew to $5,750 after 3 years at 5% simple interest; what was the original deposit?' Here the total is A = P × (1 + r × t), so P = A ÷ (1 + r × t).",
          "Work it out: 1 + 0.05 × 3 = 1.15, and $5,750 ÷ 1.15 = $5,000. The interest was the difference, $750. If you plug $5,750 straight into P = I ÷ (r × t), you get $38,333, which is clearly wrong, so always ask whether a dollar figure in the question is the interest or the total.",
        ],
      },
      {
        heading: 'The traps that cause most wrong answers',
        level: 'h2',
        body: [
          "Time not in years. The formula uses years because the rate is annual. Convert months by dividing by 12, so 18 months is 1.5 years and 9 months is 0.75 years. For days, divide by 365; some banks and textbooks use 360, so follow whatever the problem states.",
          "Percent not converted. 6% is 0.06 in the formula, not 6. When solving for the rate, convert the decimal back to a percent at the end.",
          "Mixing up simple and compound interest. Simple interest is only ever calculated on the original principal, so the interest is the same every year. If a problem mentions interest compounding monthly or annually, or interest earning interest, it is a compound interest problem and I = P × r × t will undercount it.",
        ],
      },
      {
        heading: 'Check your answer with the calculator',
        level: 'h2',
        body: [
          "The [Simple Interest Calculator](/calculators/simple-interest-calculator/) can solve for any of the four values. Pick what you are solving for, enter the other three, and it shows each step of the work with your own numbers, so you can compare it line by line with your solution. For problems where interest compounds, use the [Compound Interest Calculator](/calculators/compound-interest-calculator/) instead.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Simple Interest Calculator', href: '/calculators/simple-interest-calculator' },
      { label: 'Compound Interest Calculator', href: '/calculators/compound-interest-calculator' },
      { label: 'Savings Account Interest Calculator', href: '/calculators/savings-interest-calculator' },
    ],
  },
  {
    slug: 'budget-word-problems-fractions-percents-of-income',
    title: 'Budget Word Problems: How to Work With Fractions and Percents of Income',
    metaDescription:
      'How to solve budget word problems where expenses are fractions (3/5) or percents (30%) of income: how much is left, the fraction-of-the-remainder trap, and working backwards.',
    publishDate: '2026-12-07',
    category: 'Budgeting',
    image: {
      src: '/blog/budget-word-problems-fractions-percents-of-income.svg',
      alt: 'A monthly income split into fractions and percents for rent, groceries and savings, with the amount left over',
    },
    intro:
      "Budget problems mix three kinds of numbers: plain dollar amounts, fractions of income like 2/5, and percents like 30%. The arithmetic is not hard, but the wording hides small traps, especially 'of the remainder', that turn a correct method into a wrong answer. Here is a dependable way to solve them, with a worked example for each type.",
    sections: [
      {
        heading: 'Step one: turn every expense into dollars',
        level: 'h2',
        body: [
          "Before adding anything, convert each expense to dollars. A fraction of income is income × fraction: 2/5 of $4,500 is $4,500 × 2 ÷ 5 = $1,800. A percent of income is income × percent ÷ 100: 30% of $3,600 is $1,080. Dollar amounts stay as they are.",
          "Then add the expenses and subtract the total from income. Converting first means you never have to add a fraction to a percent to a dollar amount, which is where mixed problems usually go wrong.",
        ],
      },
      {
        heading: 'Fractions of income',
        level: 'h2',
        body: [
          "Example: Marcus takes home $4,500 a month. He budgets 2/5 of his income for rent and 1/6 for groceries. How much is left for everything else?",
          "Rent is 2/5 × $4,500 = $1,800. Groceries are 1/6 × $4,500 = $750. Together that is $2,550, so $4,500 − $2,550 = $1,950 is left.",
          "You can also add the fractions first. With a common denominator of 30, 2/5 is 12/30 and 1/6 is 5/30, so 17/30 of income is spent and 13/30 is left. 13/30 × $4,500 = $1,950, the same answer. This route is faster when a problem asks what fraction of income is left rather than how many dollars.",
        ],
      },
      {
        heading: 'Percents of income',
        level: 'h2',
        body: [
          "Example: Priya's take-home pay is $3,600. She sets aside 30% for housing, 15% for transportation and 10% for savings. How much does she have for other expenses?",
          "Housing is $1,080, transportation is $540 and savings is $360, a total of $1,980. That leaves $1,620. As a check, the three percents add up to 55%, so 45% is left, and 45% of $3,600 is $1,620.",
          "Notice that savings counts as an expense in a budget problem. Money set aside is not available for other spending, even though you still own it.",
        ],
      },
      {
        heading: "The trap: 'of the remainder'",
        level: 'h2',
        body: [
          "Compare these two sentences. 'Dana spends 1/4 of her $4,200 income on rent and 1/3 of her income on food.' And: 'Dana spends 1/4 of her $4,200 income on rent and 1/3 of the remainder on food.' They look almost identical, but the answers differ by $350.",
          "In the first, food is 1/3 × $4,200 = $1,400, so rent of $1,050 plus food leaves $1,750. In the second, you first take out rent: $4,200 − $1,050 = $3,150 remains. Food is 1/3 of that, $1,050, and $3,150 − $1,050 = $2,100 is left. Whenever you see 'remainder', 'what is left' or 'the rest', the fraction applies to the smaller amount, not to the full income.",
        ],
      },
      {
        heading: 'Mixed dollars, fractions and percents',
        level: 'h3',
        body: [
          "Example: Leo earns $2,800 a month. Rent is $950, groceries are 1/5 of his income and utilities are 12%. How much is left?",
          "Convert each one: rent $950, groceries $2,800 ÷ 5 = $560, utilities 12% of $2,800 = $336. The total is $1,846, leaving $954. Converting everything to dollars first is what keeps this kind of problem simple.",
        ],
      },
      {
        heading: 'Working backwards to find income',
        level: 'h2',
        body: [
          "Some problems give an expense and its share, and ask for the income. 'Rent is $1,200, which is 30% of Ana's monthly income. What is her income?' Divide the dollars by the share: $1,200 ÷ 0.30 = $4,000.",
          "The same works with fractions. If groceries of $600 are 1/6 of income, income is $600 ÷ (1/6) = $600 × 6 = $3,600. Check by multiplying back: 1/6 of $3,600 is $600.",
        ],
      },
      {
        heading: 'From word problem to your own budget',
        level: 'h2',
        body: [
          "Real budgets use the same math. The 50/30/20 guideline splits take-home pay into 50% needs, 30% wants and 20% savings; on $5,000 a month that is $2,500, $1,500 and $1,000. A common housing guideline is to keep rent near 30% of income, which is exactly the working-backwards calculation above: on $4,000 a month, that is $1,200.",
          "The [Monthly Budget Calculator](/calculators/budget-calculator/) accepts all three formats in each field. Type 1400, 30% or 3/5 and it converts each to dollars, adds them up and shows the work step by step, so you can use it to check a homework answer or to plan your own month.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Monthly Budget Calculator', href: '/calculators/budget-calculator' },
      { label: 'Paycheck Calculator', href: '/calculators/paycheck-calculator' },
      { label: 'Savings Goal Calculator', href: '/calculators/savings-goal-calculator' },
    ],
  },
  {
    slug: 'how-much-to-save-each-month-for-a-goal',
    title: 'How Much Should You Save Each Month to Reach a Goal? The Formula, With Examples',
    metaDescription:
      'Divide the gap by the months left, or use the savings formula when your money earns interest. Worked examples for goals with and without interest and existing savings.',
    publishDate: '2026-12-07',
    category: 'Saving',
    image: {
      src: '/blog/how-much-to-save-each-month-for-a-goal.svg',
      alt: 'A savings goal of $20,000 in 3 years broken into a required monthly deposit of about $524 at 4% interest',
    },
    intro:
      "Whether it is a down payment, a car or a trip, every savings goal comes down to one number: how much to put away each month. Without interest, that is a single division. With interest, there is a standard formula that lowers the monthly amount because your deposits earn money while they wait. Here are both methods, with worked examples you can adapt to your own goal.",
    sections: [
      {
        heading: 'Without interest: divide the gap by the months',
        level: 'h2',
        body: [
          "Monthly savings = (goal − what you already have) ÷ months until the deadline.",
          "Example: you want $9,000 for a used car in 18 months and have saved nothing yet. $9,000 ÷ 18 = $500 a month. If you already have $1,800 set aside, the gap is $7,200, and $7,200 ÷ 18 = $400 a month.",
          "If the deadline is given in years, convert to months first. $12,000 in 2 years is $12,000 ÷ 24 = $500 a month. Dividing by 2 instead of 24 is the most common mistake in these problems.",
        ],
      },
      {
        heading: 'With interest: the savings formula',
        level: 'h2',
        body: [
          "When your savings earn interest, you need a little less each month, because earlier deposits grow. The monthly deposit is PMT = (G − S × (1 + r)^n) × r ÷ ((1 + r)^n − 1), where G is the goal, S is what you have now, r is the monthly rate (annual rate ÷ 12, as a decimal) and n is the number of months.",
          "It looks heavy, but it is three steps: find the monthly rate, find the growth factor (1 + r)^n, then plug in.",
        ],
      },
      {
        heading: 'Worked example: $20,000 in 3 years at 4%',
        level: 'h3',
        body: [
          "Monthly rate: 4% ÷ 12 = 0.04 ÷ 12 ≈ 0.003333. Number of months: 36. Growth factor: (1.003333)^36 ≈ 1.1273.",
          "With nothing saved yet: PMT = $20,000 × 0.003333 ÷ (1.1273 − 1) ≈ $523.81 a month. Compare that with $20,000 ÷ 36 = $555.56 without interest. Over 36 months you deposit about $18,857 and interest supplies the other $1,143.",
          "With $5,000 already saved: that $5,000 grows to $5,000 × 1.1273 ≈ $5,636 by the deadline, so the deposits only need to cover $20,000 − $5,636 = $14,364. PMT ≈ $14,364 × 0.003333 ÷ 0.1273 ≈ $376.19 a month.",
        ],
      },
      {
        heading: 'How much difference interest really makes',
        level: 'h2',
        body: [
          "For short goals, not much. In the example above, 4% interest cuts the monthly deposit by about $32, under 6%. For a goal 1 or 2 years away, the plain division is close enough for planning, and it builds in a small cushion.",
          "Interest matters more as the timeline stretches. Over 5 years at 4%, a $30,000 goal with $4,000 already saved needs about $378.83 a month, and interest contributes around $3,270 of the total. The longer the goal, the more it is worth keeping the money in a high-yield savings account rather than checking.",
        ],
      },
      {
        heading: 'Weekly, biweekly and working backwards',
        level: 'h2',
        body: [
          "To save per paycheck, use the matching period. $500 a month is about $115 a week ($500 × 12 ÷ 52) or about $231 every two weeks ($500 × 12 ÷ 26). Dividing the monthly amount by 4 or 2 slightly overstates it, because a year has 52 weeks, not 48.",
          "To find how long a goal will take, flip the division: months = gap ÷ monthly deposit. Saving $300 a month toward $7,200 takes $7,200 ÷ $300 = 24 months. To find what a fixed deposit will reach, multiply: $250 a month for 30 months is $7,500 before interest.",
        ],
      },
      {
        heading: 'Make the number realistic',
        level: 'h2',
        body: [
          "For goals more than a few years out, raise the target for inflation. A $30,000 car today will likely cost more in five years; adding 2 to 3% a year to the price keeps the plan honest. The [Inflation Calculator](/calculators/inflation-calculator/) shows the adjusted figure.",
          "Then compare the required deposit with your budget. If it does not fit, the three levers are a later deadline, a smaller goal or a higher savings rate elsewhere in your budget. The [Savings Goal Calculator](/calculators/savings-goal-calculator/) takes the deadline in months or years, handles existing savings and interest, and shows every step of the formula with your numbers.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Savings Goal Calculator', href: '/calculators/savings-goal-calculator' },
      { label: 'Savings Account Interest Calculator', href: '/calculators/savings-interest-calculator' },
      { label: 'Emergency Fund Calculator', href: '/calculators/emergency-fund-calculator' },
    ],
  },
  {
    slug: 'how-to-calculate-net-worth-assets-minus-liabilities',
    title: 'How to Calculate Net Worth: Assets Minus Liabilities, With Worked Examples',
    metaDescription:
      'Net worth is what you own minus what you owe. See what counts as an asset or a liability, worked examples including a negative net worth, and the mistakes that distort it.',
    publishDate: '2026-12-07',
    category: 'Net Worth',
    image: {
      src: '/blog/how-to-calculate-net-worth-assets-minus-liabilities.svg',
      alt: 'Net worth shown as total assets of $435,500 minus total liabilities of $280,500, equal to $155,000',
    },
    intro:
      "Net worth is the single number that sums up your finances: everything you own minus everything you owe. Income tells you how much flows in, but net worth tells you how much you have kept. The formula is simple subtraction; the skill is in deciding what to count and at what value. Here is how to do it, with full worked examples.",
    sections: [
      {
        heading: 'The formula',
        level: 'h2',
        body: [
          "Net worth = total assets − total liabilities. Assets are things you own that have a cash value. Liabilities are debts you owe. If assets are larger, net worth is positive; if debts are larger, it is negative.",
          "A quick example: a family with total assets of $240,000 and total liabilities of $180,000 has a net worth of $240,000 − $180,000 = $60,000. Most problems are this subtraction, preceded by adding up each side.",
        ],
      },
      {
        heading: 'What counts as an asset',
        level: 'h2',
        body: [
          "Cash and accounts: checking, savings, money market and certificates of deposit. Investments: brokerage accounts, retirement accounts such as a 401(k) or IRA, and any bonds or stocks you hold. Property: your home and any other real estate, at what it would sell for today. Vehicles, at current resale value, not what you paid.",
          "Leave out things you cannot easily sell for a meaningful amount, such as furniture and clothing, unless they have real resale value like jewelry or collectibles. Also leave out your income: a salary is money you will earn, not something you own today.",
        ],
      },
      {
        heading: 'What counts as a liability',
        level: 'h2',
        body: [
          "The remaining balance on every debt: mortgage, home equity loan, car loan, student loans, personal loans, medical debt and credit card balances. Use the payoff balance, not the monthly payment and not the original loan amount.",
          "Monthly bills like rent, utilities and subscriptions are not liabilities for net worth purposes. They are expenses that come out of income; a liability is a balance you already owe.",
        ],
      },
      {
        heading: 'Worked example: a household with a mortgage',
        level: 'h2',
        body: [
          "Assets: a home worth $320,000, retirement accounts of $85,000, a car worth $18,000 and $12,500 in checking and savings. Total assets: $320,000 + $85,000 + $18,000 + $12,500 = $435,500.",
          "Liabilities: a mortgage balance of $245,000, student loans of $22,400, a car loan of $11,200 and a credit card balance of $1,900. Total liabilities: $245,000 + $22,400 + $11,200 + $1,900 = $280,500.",
          "Net worth: $435,500 − $280,500 = $155,000. Notice that the home contributes $75,000 of it, the difference between its value and the mortgage. That difference is your home equity, and it is the part of the house that actually counts toward net worth.",
        ],
      },
      {
        heading: 'Worked example: a negative net worth',
        level: 'h3',
        body: [
          "A recent graduate has $3,200 in savings and a car worth $6,500, so assets total $9,700. They owe $38,000 in student loans and $1,100 on a credit card, so liabilities total $39,100. Net worth: $9,700 − $39,100 = −$29,400.",
          "That is common early in a career and is not a sign of failure. What matters is the direction: paying $500 a month off the loans while adding $200 a month to savings improves net worth by roughly $700 a month, before interest, regardless of the starting point.",
        ],
      },
      {
        heading: 'Mistakes that distort the number',
        level: 'h2',
        body: [
          "Using purchase prices. A car bought for $30,000 three years ago may be worth $19,000 today. Use what you could sell it for now. The same goes for a home: use a realistic market value, and remember that selling usually costs 6 to 10% in fees and commissions.",
          "Forgetting taxes on retirement accounts. A $100,000 traditional 401(k) will be taxed when withdrawn, so it is worth less to you than $100,000 in a Roth account or a savings account. Many people list it at full value but keep that in mind when comparing.",
          "Counting only some debts. Small balances on store cards, buy now pay later plans and money owed to family all count. Leaving them out makes net worth look better than it is.",
        ],
      },
      {
        heading: 'Track it over time',
        level: 'h2',
        body: [
          "A single net worth figure is a snapshot; the trend is what tells you whether your plan works. Recalculate on the same date each quarter or year using the same valuation rules. Net worth rises when you save, when investments grow and when you pay down debt, and falls when assets lose value or you borrow to spend.",
          "The [Net Worth Calculator](/calculators/net-worth-calculator/) lists the common assets and liabilities so nothing gets missed and does the totals for you. To speed up the debt side, the [Debt Payoff Calculator](/calculators/debt-payoff-calculator/) shows how extra payments shorten each balance.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Net Worth Calculator', href: '/calculators/net-worth-calculator' },
      { label: 'Debt Payoff Calculator', href: '/calculators/debt-payoff-calculator' },
      { label: 'Debt-to-Income Ratio Calculator', href: '/calculators/debt-to-income-ratio-calculator' },
    ],
  },
  {
    slug: 'break-even-point-small-business-how-many-sales',
    title: 'How Many Sales Before Your Side Business Earns a Dollar? Break-Even Math With Real Numbers',
    metaDescription:
      'Learn to calculate the break-even point for a small business or side hustle: contribution margin, hidden fees, paying yourself, and why discounts cost more.',
    publishDate: '2026-12-10',
    category: 'Business',
    image: {
      src: '/blog/break-even-point-small-business-how-many-sales.svg',
      alt: 'Break-even analysis banner for a small online candle shop showing $760 in monthly fixed costs, a $14.07 contribution margin per sale, and a break-even point of 55 sales a month',
    },
    intro:
      "Most side businesses do not fail because nobody buys. They fail because the owner never worked out how many sales it takes to cover the bills, so a month with 40 orders feels like success while the business is quietly losing money. The break-even point answers that question with one division, but only if you feed it honest numbers: every per-order fee, every monthly subscription, and the pay you expect for your own time. Here is how to do it properly, using a small online candle shop as the worked example.",
    sections: [
      {
        heading: 'The formula, and the number that actually matters',
        level: 'h2',
        body: [
          "Break-even units = fixed costs ÷ (price − variable cost per unit). The part in parentheses is the contribution margin: what each sale leaves behind after paying for itself, available to cover your fixed costs. Once fixed costs are covered, every additional sale contributes its full margin to profit.",
          "The formula is trivial. The hard part is sorting costs into the right bucket. A variable cost rises with every unit you sell: materials, packaging, shipping you absorb, payment processing, and marketplace commissions. A fixed cost is paid whether you sell zero units or five hundred: platform subscriptions, insurance, studio rent, software, and a set monthly advertising budget. Anything you misclassify, or simply forget, moves the answer.",
        ],
      },
      {
        heading: 'Worked example: a $28 candle',
        level: 'h2',
        body: [
          "Say you sell hand-poured candles online for $28. Materials (wax, jar, wick, fragrance) cost $7.50, packaging and labels $1.50, and you offer free shipping that costs you about $2.00 per order on average. Payment processing takes 2.9% plus $0.30, which is $1.11, and the marketplace takes a 6.5% commission, another $1.82. Total variable cost: $13.93. Contribution margin: $14.07 per candle, or about 50% of the price.",
          "Monthly fixed costs: $39 for the shop platform, $45 for product liability insurance, $350 for a shared studio space, $26 for design and bookkeeping software, and a $300 ad budget. That is $760 a month. Break-even = $760 ÷ $14.07 = just over 54, so you need 55 candles a month, about $1,540 in sales, just to reach zero.",
          "Notice that the two percentage fees add up to almost $3 per candle. Many sellers budget for materials and shipping but forget fees, which in this example would understate variable cost by about 21% and make break-even look like 45 candles instead of 55.",
        ],
      },
      {
        heading: 'Break-even is not the goal: add your own pay',
        level: 'h2',
        body: [
          "Covering costs while working unpaid is not a business; it is an expensive hobby. The fix is to treat the pay you want as a fixed cost. If you want $1,500 a month for your time, your target becomes ($760 + $1,500) ÷ $14.07 = 160.6, or 161 candles a month.",
          "Then check the hours. If each candle takes 20 minutes to pour, cure, label, and pack, 161 candles is about 54 hours of production. $1,500 for 54 hours is roughly $28 an hour, before counting the time spent photographing products, answering messages, and doing the books. If that hourly figure is below what you could earn elsewhere, the business needs a higher price or a faster process, not more sales.",
        ],
      },
      {
        heading: 'Why a 10% discount costs far more than 10%',
        level: 'h3',
        body: [
          "Run a 10% off sale and the price drops to $25.20. Your materials, packaging, and shipping cost exactly the same, and the percentage fees shrink only slightly, so variable cost falls to about $13.67. The margin drops from $14.07 to $11.53, an 18% cut. Break-even rises from 55 to 66 candles, and the target that pays you $1,500 jumps from 161 to 196 candles. A 10% discount means you need about 20% more sales just to stand still.",
          "The same leverage works in your favor. Raise the price 10% to $30.80 and the margin grows to about $16.61. Break-even falls to 46 candles, and the $1,500 target needs 137 instead of 161. You could lose 15% of your customers to the price increase and still earn the same. That asymmetry is why small sellers are usually better off testing a higher price than running frequent sales.",
        ],
      },
      {
        heading: 'Margin of safety: how close to the edge are you?',
        level: 'h2',
        body: [
          "Once you know break-even, compare it with what you actually sell. The margin of safety is (current sales − break-even sales) ÷ current sales. If the shop sells 80 candles in a typical month, the margin of safety is (80 − 55) ÷ 80, about 31%: sales could fall by almost a third before the business starts losing money, even if you are still well short of paying yourself.",
          "Seasonal businesses should run this month by month rather than on an annual average. A candle shop might sell 200 units in November and 30 in July. The year can be profitable overall while the slow months lose money, and you need cash set aside to carry the fixed costs through them.",
        ],
      },
      {
        heading: 'Startup costs and payback period',
        level: 'h3',
        body: [
          "One-time costs such as equipment, initial inventory, and a logo do not belong in monthly fixed costs, but they still need to be earned back. Divide them by monthly profit to get a payback period. At 80 candles a month, the shop earns 80 × $14.07 − $760, about $366 a month before paying the owner. If startup costs were $1,800, it takes roughly five months of typical sales to recover them.",
        ],
      },
      {
        heading: 'Costs that do not stay fixed',
        level: 'h2',
        body: [
          "Fixed costs are only fixed within a range. If demand doubles, you may need a larger studio, a second pair of hands, or a paid tier of your shop software. These step costs mean break-even should be recalculated whenever you plan to grow, not just once at launch. The same goes for supplier price increases: a $1 rise in material costs cuts the margin by 7% and pushes break-even from 55 to 59 candles.",
          "Keep the inputs in one place and rerun the numbers each quarter. Use the Break-Even Calculator for the unit target, the Freelance Rate Calculator to sanity-check what your hours are worth, and the ROI Calculator to judge whether a larger investment, such as new equipment, earns back its cost.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Break-Even Calculator', href: '/calculators/break-even-calculator' },
      { label: 'Freelance Rate Calculator', href: '/calculators/freelance-rate-calculator' },
      { label: 'ROI Calculator', href: '/calculators/roi-calculator' },
    ],
  },
  {
    slug: 'hourly-pay-vs-salary-how-to-compare-job-offers',
    title: "$30 an Hour Isn't $62,400 a Year: How to Compare Hourly Pay and Salary Honestly",
    metaDescription:
      'Convert hourly pay to salary the honest way: unpaid time off, benefits, overtime and real hours worked, with a worked comparison of two job offers.',
    publishDate: '2026-12-16',
    category: 'Income',
    image: {
      src: '/blog/hourly-pay-vs-salary-how-to-compare-job-offers.svg',
      alt: 'Hourly pay vs salary comparison banner showing a $30-an-hour offer adjusted from a $62,400 headline to $52,200 after unpaid time off and health premiums, next to a $60,000 salary worth $62,400 with a 401(k) match',
    },
    intro:
      "Multiply by 2,080 and every hourly wage turns neatly into a salary: $30 an hour becomes $62,400 a year, which looks better than a $60,000 salaried offer. The trouble is that 2,080 assumes you are paid for every hour of every week of the year, including holidays, vacation and sick days, and that both jobs come with the same benefits and the same hours. They rarely do. Here is how to convert pay in both directions so two offers can be compared on equal terms, with a worked example where the job that looks $2,400 richer turns out to be worth about $10,000 less.",
    sections: [
      {
        heading: 'Where 2,080 comes from, and what it quietly assumes',
        level: 'h2',
        body: [
          "The standard conversion is hourly rate × 40 hours × 52 weeks, or hourly rate × 2,080. It is correct for a salaried employee, because a salary keeps arriving during paid holidays and vacation. For an hourly worker it is only correct if every day off is paid. If your holidays and vacation are unpaid, those hours simply never show up on a paycheck.",
          "A popular shortcut, doubling the hourly rate and reading it in thousands ($30 an hour ≈ $60,000), uses 2,000 hours instead. That builds in two unpaid weeks, which is closer to reality for many hourly jobs but still too generous if you also lose holidays and sick days. The honest approach is to count the hours you will actually be paid for, then put a dollar value on everything else that differs between the jobs.",
        ],
      },
      {
        heading: 'Worked example: two offers that look almost identical',
        level: 'h2',
        body: [
          "Offer A pays $30 an hour for a 40-hour week. Time off is unpaid, the health plan costs you $350 a month more than the other employer's plan, and there is no retirement match. Offer B is a $60,000 salary with 15 vacation days, 10 paid holidays and paid sick leave, plus a 401(k) match of 4% of salary. On the 2,080-hour headline, A pays $62,400 and B pays $60,000.",
        ],
      },
      {
        heading: 'Step 1: subtract the hours you will not be paid for',
        level: 'h3',
        body: [
          "Assume you would take the same time off in either job: 10 holidays, 10 vacation days and 5 sick days, 25 days in all, or 200 hours. At Offer A those hours are unpaid, so you are paid for 2,080 − 200 = 1,880 hours. 1,880 × $30 = $56,400. The $2,400 head start has already become a $3,600 deficit before benefits enter the picture.",
        ],
      },
      {
        heading: 'Step 2: put a price on the benefits',
        level: 'h3',
        body: [
          "The extra $350 a month in health premiums comes to $4,200 a year, which lowers Offer A to $52,200 in comparable terms. Offer B's 4% match adds $2,400 of retirement money you would not otherwise get, so B is worth $62,400. The job that looked $2,400 better on paper is roughly $10,200 a year worse.",
          "Only count benefits that differ, and value them at what they would cost you to replace. A match is worth its full amount only if you contribute enough to collect it, and a health plan is worth comparing on premiums plus the deductible you realistically expect to hit, not on premiums alone.",
        ],
      },
      {
        heading: 'Where hourly pay wins: overtime',
        level: 'h2',
        body: [
          "Most hourly employees are non-exempt under U.S. federal law, which means hours beyond 40 in a week are paid at 1.5 times the regular rate. Many salaried roles are exempt, so a 45- or 50-hour week pays exactly the same as a 40-hour one. That changes the comparison whenever the job reliably runs long.",
          "Suppose both jobs actually require 45 hours a week. Over 47 working weeks, Offer A pays 235 overtime hours at $45, or $10,575 extra, bringing its comparable value to $62,775. Offer B still pays $62,400 for the same 2,115 hours. With steady overtime the hourly job edges ahead; without it, the salaried job wins by five figures. The right question at the interview is not just the rate but how many hours people in the role really work.",
        ],
      },
      {
        heading: 'Turning a salary into a real hourly rate',
        level: 'h2',
        body: [
          "The reverse conversion, salary ÷ 2,080, gives $28.85 for a $60,000 salary. That figure counts paid time off as working hours. Divide instead by the hours you actually work: with five weeks off and 40-hour weeks, that is 1,880 hours and $31.91 an hour. At 45 hours a week it falls to $28.37, and at 50 hours to $25.53.",
          "This is the number to use when weighing a side job, a freelance project or a promotion that comes with longer hours. A raise from $60,000 to $66,000 sounds like 10%, but if it moves you from 40 to 50 hours a week, your pay per hour worked falls from $31.91 to $28.09.",
        ],
      },
      {
        heading: 'Part-time and variable schedules',
        level: 'h3',
        body: [
          "If your hours change from week to week, do not annualize your best week. Average the last three months of paychecks, or the hours you can reasonably count on, and multiply that by the number of weeks you expect to work. Someone earning $22 an hour for an average of 25 hours over 50 weeks makes $27,500, not the $45,760 that a full-time conversion would suggest. Budget from the low end of your range so a slow month does not become a shortfall.",
        ],
      },
      {
        heading: 'A checklist before you compare offers',
        level: 'h2',
        body: [
          "For each job, write down the hours you will actually be paid for, the hours you will actually work, and the annual value of every benefit that differs: health premiums, retirement match, paid leave, bonuses and any commuting costs. Compare total value per year and value per hour worked, because a job can win on one and lose on the other.",
          "Use the Hourly to Salary Calculator for the basic conversion in either direction, then the Paycheck Calculator to see what each offer leaves after taxes, and the Budget Calculator to check that the lower of the two still covers your fixed costs.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Hourly to Salary Calculator', href: '/calculators/hourly-to-salary-calculator' },
      { label: 'Paycheck Calculator', href: '/calculators/paycheck-calculator' },
      { label: 'Budget Calculator', href: '/calculators/budget-calculator' },
    ],
  },
  {
    slug: 'how-much-to-save-for-college-one-third-rule',
    title: "You Don't Need to Save $215,000 for College: The One-Third Rule, With the Math",
    metaDescription:
      'Project future college costs, see what saving one-third really takes per month at birth vs. age 8, and why the target matters less than when you start.',
    publishDate: '2026-12-17',
    category: 'Saving',
    image: {
      src: '/blog/how-much-to-save-for-college-one-third-rule.svg',
      alt: 'College savings banner comparing a $215,000 projected four-year cost with a one-third savings goal of about $71,700, reached with $185 a month from birth versus $437 a month starting at age 8',
    },
    intro:
      "Run today's college prices forward 18 years and the number is enough to make new parents close the tab: a four-year degree that costs $100,000 now projects to roughly $215,000 by the time a newborn enrolls. Saving all of it would take about $555 a month from the day they are born. Most families do not need to, and trying to can quietly wreck their retirement. A more workable target is to save about one-third of the projected cost, cover another third from income during the college years, and leave the last third to scholarships, aid and modest borrowing. Here is how to calculate each piece, and why starting early matters far more than hitting a perfect number.",
    sections: [
      {
        heading: 'Step 1: project what college will cost when your child enrolls',
        level: 'h2',
        body: [
          "Start from a realistic all-in yearly cost today, including tuition, fees, housing and food, not the sticker price of the most expensive school you can name. For the example here, assume $25,000 a year, which is in the range of an in-state public university once room and board are included. Four years at today's prices is $100,000.",
          "College costs have historically risen faster than general inflation, so this example grows them at 4% a year. After 18 years, the first year of school costs about $50,600, and because prices keep rising while your child is enrolled, the four years cost about $50,600, $52,700, $54,800 and $57,000. That totals roughly $215,000. Change the assumption to 3% and the total drops to about $178,000; at 5% it climbs to nearly $260,000. The exact figure is uncertain, which is one more reason not to treat it as a bill you must prepay in full.",
        ],
      },
      {
        heading: 'Step 2: split the bill into thirds',
        level: 'h2',
        body: [
          "The one-third rule is a planning shortcut, not a law. The idea is that families rarely pay for college from savings alone. A typical mix looks like this: savings built up before enrollment, cash flow from parents' income while the student is in school (money that used to go to childcare, activities and groceries for a teenager), and grants, scholarships, student work and loans.",
          "On a $215,000 projection, each third is about $71,700. Covering the income third means setting aside around $17,900 a year, or roughly $1,500 a month, during the four years of school. If that is unrealistic for your budget, the savings third needs to be larger, not smaller. If it is easy, you can save less up front.",
        ],
      },
      {
        heading: 'Why the loan share should stay modest',
        level: 'h3',
        body: [
          "Federal Direct Loans for a dependent undergraduate are capped at $31,000 in total, which is well under a third of this projection. Anything beyond that usually means parent or private loans, which carry higher rates and fewer protections. A sensible rule is to keep total student borrowing below what the student can expect to earn in their first year after graduating, so treat grants and scholarships as the bigger part of the final third and loans as the remainder.",
        ],
      },
      {
        heading: 'Step 3: what saving one-third takes per month',
        level: 'h2',
        body: [
          "Assume the savings earn 6% a year, compounded monthly, which is a reasonable long-run figure for a diversified, age-based 529 portfolio that shifts toward bonds as enrollment approaches. To reach $71,700 by age 18, you need to save about $185 a month starting at birth. Your total contributions would be $39,960; investment growth supplies the other $31,700 or so.",
          "Start when the child turns 8 and the same goal requires about $437 a month for 10 years, or $52,440 of your own money. Wait until age 13 and it is roughly $1,030 a month for five years, about $61,600 in contributions. The goal did not change; the cost of waiting comes entirely from losing years of compounding. If you happen to have a lump sum, about $24,400 invested at birth would grow to the same $71,700 with no further deposits.",
        ],
      },
      {
        heading: 'Use a tax-advantaged account, but know its rules',
        level: 'h2',
        body: [
          "In the U.S., a 529 plan lets the money grow without federal tax, and withdrawals are tax-free when spent on qualified education expenses. Many states also give a deduction or credit for contributions to their own plan. Withdrawals used for something else pay income tax plus a 10% penalty on the earnings, not on what you contributed.",
          "The main worry, saving too much for a child who skips college or wins a scholarship, is smaller than it used to be. You can change the beneficiary to a sibling or another relative, withdraw up to the amount of a scholarship without the penalty, and under current law roll up to $35,000 over the beneficiary's lifetime into their Roth IRA, provided the account has been open at least 15 years and the yearly Roth contribution limit is respected. That is another argument for opening the account early, even with small deposits.",
        ],
      },
      {
        heading: 'Retirement comes first',
        level: 'h3',
        body: [
          "Students can borrow for college; nobody lends you money to retire. If saving $185 a month for college would mean skipping a 401(k) match or leaving you without an emergency fund, fix those first and accept a smaller college target. A child who graduates with a manageable loan is in a better position than one who later has to support parents who ran short in retirement.",
        ],
      },
      {
        heading: 'How to set your own number',
        level: 'h2',
        body: [
          "Pick a realistic yearly cost for the kind of school you expect, project it forward with an inflation rate between 3% and 5%, and decide what share you plan to save: one-third if you can contribute from income during college, more if you cannot. Then work out the monthly amount for the years you have left, and revisit it every year or two as prices, your income and your child's plans change.",
          "The College Savings Calculator projects the future cost and the monthly deposit in one step. The Savings Goal Calculator lets you test different return assumptions for a fixed target, and the Inflation Calculator shows how quickly today's prices grow over 10 or 18 years.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'College Savings Calculator', href: '/calculators/college-savings-calculator' },
      { label: 'Savings Goal Calculator', href: '/calculators/savings-goal-calculator' },
      { label: 'Inflation Calculator', href: '/calculators/inflation-calculator' },
    ],
  },
  {
    slug: 'is-a-balance-transfer-worth-the-fee',
    title: 'Is a 0% Balance Transfer Worth the Fee? The Math on a $6,000 Credit Card Balance',
    metaDescription:
      'A 3% balance transfer fee can pay for itself in two months, or be wasted. See the math on a $6,000 balance, the payment you need and the traps to avoid.',
    publishDate: '2026-12-22',
    category: 'Debt',
    image: {
      src: '/blog/is-a-balance-transfer-worth-the-fee.svg',
      alt: 'Balance transfer fee banner comparing the cost of paying off a $6,000 credit card balance at $412 a month: $1,044 in interest at 22% APR versus a $180 fee with a 3% transfer to a 0% card',
    },
    intro:
      "A 0% balance transfer offer asks you to pay a fee today to avoid interest later. On a $6,000 balance, a 3% fee is $180, and that is real money added to a debt you are trying to shrink. It is also less than two months of interest at 22% APR. Whether the transfer is a bargain or a detour depends on three numbers: the fee, the length of the 0% period and the payment you can actually make every month. Here is how to run them before you apply.",
    sections: [
      {
        heading: 'The fee is interest paid up front, so compare it in months',
        level: 'h2',
        body: [
          "Balance transfer fees commonly run from 3% to 5% of the amount moved, and the fee is usually added to the new balance. To see what it really costs, divide it by your current monthly interest rate. A card at 22% APR charges about 1.83% a month, so a 3% fee equals roughly 1.6 months of interest and a 5% fee about 2.7 months.",
          "That gives you a quick first test. If you would clear the balance within two or three months anyway, the transfer saves little or nothing. Someone who owes $1,500 and can pay $500 a month would pay about $57 in interest by staying put, against a fee of $45 at 3% or $75 at 5%. Opening a new account to save $12, or to lose $18, is not worth the effort.",
        ],
      },
      {
        heading: 'Worked example: $6,000 at 22% APR',
        level: 'h2',
        body: [
          "Now take a balance that needs more than a year to pay off. You move $6,000 to a card with a 3% fee and 0% for 15 months, so you start at $6,180. Dividing by 15 gives the payment that clears it exactly on time: $412 a month. Total cost of the debt: the $180 fee.",
          "Pay the same $412 a month on the original card and it takes 18 months and about $1,044 in interest. The transfer saves around $864 and finishes three months sooner, with no change to your monthly budget.",
        ],
      },
      {
        heading: 'What if you cannot pay it off in time?',
        level: 'h3',
        body: [
          "Missing the deadline is less of a disaster than it is often made out to be. Suppose you can only manage $200 a month and the rate jumps to 24% after month 15. You would still owe $3,180 at that point, and finishing the job would take 35 months in total and cost about $866, including the fee. Staying on the 22% card at $200 a month takes 44 months and costs about $2,791.",
          "This works because a true 0% credit card offer charges interest only on what is left when the promotion ends. Many store financing plans work differently: they advertise no interest if paid in full, and if any balance remains at the deadline they charge interest going back to the purchase date. That is deferred interest, and it is worth confirming in writing which kind of offer you have.",
        ],
      },
      {
        heading: 'Lower fee or longer 0% period?',
        level: 'h2',
        body: [
          "Offers often force a choice between a cheaper fee and more time. Compare a 3% fee with 15 months at 0% against a 5% fee with 21 months, again on $6,000 and assuming 24% afterward. If you can pay $412 a month, the shorter offer wins: $180 against $300. At $300 a month the two are practically tied at about $300 each, because the short offer leaves $1,680 exposed to interest.",
          "At $250 a month the longer offer pulls ahead, costing about $358 instead of $479. So choose the payment first and the card second. Divide the balance plus the fee by the number of 0% months, and if the result fits your budget without heroics, take the lower fee. If it does not, the extra months are worth paying for.",
        ],
      },
      {
        heading: 'Four ways a good transfer goes wrong',
        level: 'h2',
        body: [
          "The arithmetic above assumes nothing else changes. In practice, these are the details that eat the savings.",
        ],
      },
      {
        heading: 'Spending on either card',
        level: 'h3',
        body: [
          "The old card now shows a zero balance, which can feel like new money. Putting $150 a month on it without paying it off adds $2,250 of fresh debt over 15 months, before interest, more than twice what the transfer saved. New purchases on the transfer card are a problem too: unless the 0% rate also covers purchases, carrying a transferred balance usually means losing the grace period, so interest starts the day you buy. Keep the transfer card for the transfer only.",
        ],
      },
      {
        heading: 'Late payments, limits and deadlines',
        level: 'h3',
        body: [
          "In the U.S., an issuer can end a promotional rate early if you fall more than 60 days behind, and a late fee can arrive much sooner than that. Set up autopay for your target payment, not just the minimum, on the day the account opens.",
          "Your credit limit also has to hold both the balance and the fee. With a $4,000 limit and a 3% fee, the most you can move is about $3,880, and the rest stays at the old rate. Most issuers will not accept transfers from their own cards, and many require the transfer within the first few months to qualify for the promotion. Keep paying the old card until you see the transfer post.",
        ],
      },
      {
        heading: 'When a fixed-rate loan is the better tool',
        level: 'h2',
        body: [
          "A 0% card needs good credit and self-discipline, since the required minimum is far below the payment that clears the debt. A personal loan removes that temptation. Borrowing $6,000 at 12% for 24 months with no origination fee costs $282 a month and about $779 in interest. That is more than a well-run transfer, but the end date is fixed and the payment is not optional. Check for an origination fee: borrowing enough to net $6,000 after a 5% fee raises the total cost to about $1,135.",
        ],
      },
      {
        heading: 'Run your own numbers in five minutes',
        level: 'h2',
        body: [
          "First, enter your balance, APR and realistic payment in the Credit Card Payoff Calculator and note the total interest. Second, add the transfer fee to your balance and divide by the 0% months to get your target payment. Third, compare the fee, plus interest on anything left over, with the first figure. A gap of several hundred dollars justifies a transfer; a gap of $20 does not.",
          "If the target payment looks tight, use the Budget Calculator to find the difference before you apply rather than after. The Debt Payoff Calculator can then show what happens to any balance that outlives the promotion.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Credit Card Payoff Calculator', href: '/calculators/credit-card-payoff-calculator' },
      { label: 'Debt Payoff Calculator', href: '/calculators/debt-payoff-calculator' },
      { label: 'Budget Calculator', href: '/calculators/budget-calculator' },
    ],
  },
  {
    slug: 'how-to-get-rid-of-pmi-early',
    title: 'How to Get Rid of PMI Early: The 80%, 78% and 75% Rules on a $400,000 Home',
    metaDescription:
      'PMI on a 5% down loan can last 11 years if you wait for it to end by itself. See the 80%, 78% and 75% rules, a worked example and when to ask your servicer.',
    publishDate: '2026-12-28',
    category: 'Mortgages',
    image: {
      src: '/blog/how-to-get-rid-of-pmi-early.svg',
      alt: 'PMI removal banner for a $400,000 home bought with 5% down, comparing $25,650 in private mortgage insurance when waiting for automatic removal with $10,450 when requesting cancellation at 75% of current value',
    },
    intro:
      "Private mortgage insurance protects your lender, not you, and it does not leave as soon as it could. On a $400,000 home bought with 5% down, waiting for PMI to end by itself can take more than 11 years and cost about $25,650. The same homeowner might be able to cancel it in under five years by asking at the right moment. The catch is that there are three different thresholds, and they do not all measure the same thing. Here is how each one works on a conventional U.S. loan, and how to find your own date.",
    sections: [
      {
        heading: 'The loan we will use as an example',
        level: 'h2',
        body: [
          "You buy at $400,000, put $20,000 down and borrow $380,000 for 30 years at 6.5%. Principal and interest come to about $2,402 a month. PMI prices vary with your credit score and down payment; this example assumes 0.6% of the loan per year, or $190 a month.",
          "Your loan-to-value ratio, or LTV, is the balance divided by the home's value. You start at 95%. Every PMI rule is a question about when that ratio falls far enough, and about which value goes on the bottom of the fraction.",
        ],
      },
      {
        heading: 'Rules 1 and 2: 78% happens by itself, 80% only if you ask',
        level: 'h2',
        body: [
          "Under the federal Homeowners Protection Act, the servicer must end PMI on most conventional loans when the balance is scheduled to reach 78% of the original value, as long as you are current. Original value generally means the purchase price or the appraisal at closing, whichever was lower. In our example that is a balance of $312,000, which the schedule reaches in month 135, after $25,650 in premiums.",
          "You can request cancellation earlier, at 80% of original value. That is a $320,000 balance, reached in month 124. A written request on that date saves 11 payments, or $2,090. The servicer can require a good payment history and evidence that the home has not lost value.",
        ],
      },
      {
        heading: 'Extra payments move the 80% date, not the 78% date',
        level: 'h3',
        body: [
          "Add $200 a month to principal from the start and the balance reaches $320,000 in month 87 instead of month 124. That removes 37 months of PMI, worth $7,030, on top of the mortgage interest saved.",
          "But automatic termination follows the original payment schedule, not your actual balance. If you prepay and never ask, the insurance can keep running until month 135 anyway. People who pay extra are the ones who most need to send the letter.",
        ],
      },
      {
        heading: "Rule 3: 75% of today's value, if your home has gained",
        level: 'h2',
        body: [
          "The first two rules ignore appreciation. Investor rules may not. For a one-unit primary residence, Fannie Mae's servicing guide allows cancellation based on current value when the LTV is 75% or less and the loan is between two and five years old, or 80% or less once it is more than five years old. Other investors and lenders can set different terms, so ask your servicer which ones apply to your loan.",
          "Suppose the home gains 4% a year. After 55 months it is worth about $478,800 and you owe about $358,100, an LTV of 74.8%. Cancelling then means you paid $10,450 in PMI instead of $25,650, a difference of $15,200 without a single extra payment.",
          "Slower growth still helps. At 3% a year you would be at about 76.7% after five years: too high for the 75% test, but comfortably inside the 80% limit that applies just after the five-year mark. In that situation, asking a few months too early gets you a refusal, and possibly a valuation fee, for nothing.",
        ],
      },
      {
        heading: 'What about renovations?',
        level: 'h3',
        body: [
          "Under the same Fannie Mae guide, the two-year wait can be waived if improvements you made raised the home's value, with an 80% LTV limit. Think of a renovated kitchen or added square footage, not a new water heater or routine repairs. Keep invoices and photos, because you will have to describe the work.",
        ],
      },
      {
        heading: 'Should you pay a lump sum to reach the threshold?',
        level: 'h2',
        body: [
          "Count the months of PMI you would actually skip. With 4% growth, after 48 months you would owe about $361,200 on a home worth $467,900, and it would take roughly $10,300 to get to 75%. That ends a $190 charge, but waiting only seven more months would do the same for free. The payment buys about $1,330 of avoided PMI, plus the interest saved on the principal.",
          "That can still be a decent use of spare cash. It is a poor use of your emergency fund, since money sent to the mortgage is hard to get back. The case is stronger when your home's value is flat and the wait would be measured in years.",
        ],
      },
      {
        heading: 'When asking will not work',
        level: 'h2',
        body: [
          "FHA loans follow separate rules. With less than 10% down, the annual premium on most FHA loans made since mid-2013 lasts for the life of the loan, so the usual exit is refinancing into a conventional mortgage. Lender-paid mortgage insurance cannot be cancelled either, because its cost is built into your interest rate.",
          "Refinancing only to drop PMI needs its own break-even test. If closing costs are $8,000 and the only saving is $190 a month, it takes 42 months to recover them, and a higher rate on the new loan can erase the benefit completely.",
        ],
      },
      {
        heading: 'How to make the request',
        level: 'h2',
        body: [
          "First, find your current balance, original value and PMI charge on your mortgage statement and closing documents. Second, call the servicer and ask three things: which LTV limit applies to your loan, whether it uses original or current value, and what valuation it accepts. Do not order your own appraisal first, since the servicer usually has to arrange it. Third, put the request in writing.",
          "Payment history matters. Fannie Mae's standard is no payment 30 or more days late in the past 12 months and none 60 or more days late in the past 24. If you are close to clearing an old late payment, wait until it drops out of that window.",
          "To find your dates, multiply your original value by 0.80 and 0.78, then use the Amortization Schedule Calculator to see in which year the balance gets there. The Mortgage Calculator gives your principal and interest payment; add PMI separately. If you have not bought yet, the Home Affordability Calculator can help you compare a smaller down payment now with waiting to reach 20%.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Amortization Schedule Calculator', href: '/calculators/amortization-schedule-calculator' },
      { label: 'Mortgage Calculator', href: '/calculators/mortgage-calculator' },
      { label: 'Home Affordability Calculator', href: '/calculators/home-affordability-calculator' },
    ],
  },
  {
    slug: 'pay-off-mortgage-early-or-invest',
    title: 'Pay Off Your Mortgage Early or Invest? The Math on an Extra $500 a Month',
    metaDescription:
      'Should an extra $500 a month go to your mortgage or into investments? See both paths on a $300,000 loan at 6.5% and at 3%, plus the break-even return.',
    publishDate: '2026-12-29',
    category: 'Mortgages',
    image: {
      src: '/blog/pay-off-mortgage-early-or-invest.svg',
      alt: 'Pay off mortgage early or invest banner showing the 25-year result of an extra $500 a month on a $300,000 mortgage at 6.5%: $383,778 when prepaying first versus $405,036 when investing at a 7% return',
    },
    intro:
      "You have $500 a month left over and a mortgage with 25 years to go. Send it to the lender and you save $125,588 in interest. Invest it at 7% and you end up with $405,036. The second number looks like an easy win, but the two are not measuring the same thing. Compared fairly, the gap shrinks to about $21,000 over 25 years, and it can reverse with a slightly lower return. Here is how to make the comparison properly, and what should decide it when the numbers are close.",
    sections: [
      {
        heading: 'The comparison most people get wrong',
        level: 'h2',
        body: [
          "Take a $300,000 balance at 6.5% with 25 years left. Principal and interest come to $2,026 a month. Adding $500 to every payment clears the loan in 191 months instead of 300, just over nine years early, and cuts total interest from $307,686 to $182,098.",
          "The mistake is to set that $125,588 of saved interest against a $405,036 portfolio. Someone who prepays has no mortgage after month 191, so they can invest the full $2,526 a month for the nine years that remain. To be fair, both paths must cost the same every month and end on the same date.",
        ],
      },
      {
        heading: 'Both paths over the same 25 years',
        level: 'h2',
        body: [
          "On path A, you prepay until the loan is gone, then invest $2,526 a month. On path B, you invest $500 a month from day one and pay the mortgage on schedule. Both leave you with a paid-off house after 25 years, so only the portfolios differ.",
          "If investments return 5% a year, path A finishes with $348,016 and path B with $297,755, so prepaying wins by about $50,000. At 6.5% they tie at $374,418. At 7%, investing wins by $21,258, and at 8% by $72,119.",
        ],
      },
      {
        heading: 'Your mortgage rate is the break-even return',
        level: 'h3',
        body: [
          "The tie at 6.5% is not a coincidence. Each extra dollar of principal stops costing you 6.5% a year, so prepaying behaves like an investment that earns exactly your mortgage rate. Investing has to beat that rate after taxes and fees, not before them.",
          "The mortgage return is also certain, while a 7% stock return is only an assumption. Half a point of expected advantage is thin pay for 25 years of market risk. A larger expected gap makes a stronger case.",
        ],
      },
      {
        heading: 'The same $500 on a 3% mortgage',
        level: 'h2',
        body: [
          "Now give the same $300,000 balance a 3% rate. Prepaying $500 a month still ends the loan early, in 199 months, but saves only $46,061. At a 5% return, investing comes out $54,080 ahead after 25 years. At 7% the lead is $138,183.",
          "With a rate this low, even cautious savings can compete. An account paying 4.5%, taxed at 22%, leaves you about 3.5% after tax. That beats a 3% mortgage and loses badly to a 6.5% one. This is why advice from a friend who bought in 2021 may be right for them and wrong for you.",
        ],
      },
      {
        heading: 'Does the mortgage interest deduction change the answer?',
        level: 'h3',
        body: [
          "For many households, no. First-year interest on the 6.5% loan is about $19,350. The federal standard deduction for a married couple filing jointly is $33,200 for 2027, so they would need roughly $13,850 in other deductions, such as state taxes and charitable gifts, before itemizing helped at all. If you do itemize, part of your interest is effectively cheaper, and your break-even return drops a little.",
        ],
      },
      {
        heading: 'What the 25-year totals hide: access to your money',
        level: 'h2',
        body: [
          "Look at year five instead of year 25. On the 6.5% loan, the investor has about $35,800 in an account if returns average 7%. The prepayer owes about $35,300 less on the house. On paper they are almost level.",
          "Then one of them loses a job. The investor's account could cover more than 17 mortgage payments, provided the market has not just fallen. The prepayer still owes $2,026 next month, because extra principal shortens the loan but does not normally lower or pause the required payment. Getting that money back means selling, or borrowing against the house at a time when income is hardest to prove.",
          "So prepaying is safe in one sense and risky in another. It removes market risk and adds cash-flow risk until the day the loan is actually gone.",
        ],
      },
      {
        heading: 'What to fund before either option',
        level: 'h2',
        body: [
          "Some uses of $500 beat both paths. If your employer matches 50% of retirement contributions, putting in $2,400 a year brings $1,200 immediately. The same $2,400 of principal saves about $156 in interest over the following year at 6.5%. Take the full match first.",
          "Next, clear credit cards, since a 22% APR costs more than three times a 6.5% mortgage. Then build an emergency fund of several months' expenses. Only money left after those three steps belongs in this debate.",
        ],
      },
      {
        heading: 'A simple rule, and the case for splitting',
        level: 'h2',
        body: [
          "Compare your mortgage rate with the after-tax return you can realistically expect. If the mortgage rate is at least as high, prepay. If your expected return is two or more points higher and you will not touch the money for a decade or longer, investing has the better odds. In between, let your circumstances decide: retiring within ten years or losing sleep over debt favors the mortgage, while unstable income or unused tax-advantaged retirement space favors investing.",
          "Splitting is a reasonable answer too. On the 6.5% loan, $250 a month in extra principal ends it in 232 months and saves $80,245. That is 64% of the full savings for half the money, because the first extra dollars do the most work. The other $250, invested at 7%, grows to about $202,500 over the 25 years.",
        ],
      },
      {
        heading: 'Test it with your own loan',
        level: 'h2',
        body: [
          "Enter your balance, rate and current principal-and-interest payment in the [Debt Payoff Calculator](/calculators/debt-payoff-calculator/), then run it again with the extra amount added. Leave out taxes and insurance, which do not reduce the balance. The difference in total interest is what prepaying saves.",
          "Then put the extra amount into the [Compound Interest Calculator](/calculators/compound-interest-calculator/) as a monthly contribution over your remaining term. Try a return two points below the one you hope for. If investing only wins with the optimistic figure, you have learned something useful. If you choose to prepay, check for a prepayment penalty and tell your servicer in writing to apply the extra to principal, not to future payments.",
          "These examples assume steady returns and ignore investment taxes and fees. They illustrate the trade-off and are not personal financial advice.",
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Debt Payoff Calculator', href: '/calculators/debt-payoff-calculator' },
      { label: 'Compound Interest Calculator', href: '/calculators/compound-interest-calculator' },
      { label: 'Mortgage Calculator', href: '/calculators/mortgage-calculator' },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

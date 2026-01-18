export type Calculator = {
  id: string;
  name: string;
  description: string;
  href: string;
  content?: string; // HTML string for SEO content
};

export type Category = {
  id: string;
  name: string;
  description: string;
  calculators: Calculator[];
};

export const CATEGORIES: Category[] = [
  {
    id: "fire-suite",
    name: "The F.I.R.E. Suite",
    description:
      "Financial Independence, Retire Early tools for Millennials & Gen Z.",
    calculators: [
      {
        id: "coast-fire",
        name: "Coast FIRE Simulator",
        description:
          "Calculate the age you can stop saving because compound interest will carry you to retirement.",
        href: "/fire-suite/coast-fire",
      },
      {
        id: "barista-flamingo-fire",
        name: "Barista & Flamingo FIRE Estimator",
        description:
          "Calculate the nest egg needed to switch to a part-time, low-stress job.",
        href: "/fire-suite/barista-flamingo-fire",
      },
    ],
  },
  {
    id: "real-estate",
    name: "Real Estate Investing",
    description:
      "Analyze rental properties, flips, and BRRRR strategies like a pro.",
    calculators: [
      {
        id: "cap-rate",
        name: "Cap Rate Calculator",
        description:
          "Determine the potential return on an investment property.",
        href: "/real-estate/cap-rate",
      },
      {
        id: "cash-on-cash",
        name: "Cash on Cash Return",
        description:
          "Calculate the annual return on the cash you actually invested.",
        href: "/real-estate/cash-on-cash",
      },
      {
        id: "brrrr-strategy",
        name: "BRRRR Strategy Calculator",
        description:
          "Buy, Rehab, Rent, Refinance, Repeat. Analyze the perfect deal.",
        href: "/real-estate/brrrr-strategy",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The Infinite Return: A Masterclass in the BRRRR Method</h2>
              <p>The **BRRRR Strategy** (Buy, Rehab, Rent, Refinance, Repeat) has revolutionized the way individual investors build real estate wealth. Historically, real estate was a "slow and steady" game: save up a 20% down payment, buy a house, wait 5-10 years for equity to build, and repeat. BRRRR flips this model on its head by using **forced appreciation** to compress decades of equity building into a few months.</p>
              <p>When executed perfectly, the BRRRR method allows you to own a cash-flowing asset with <strong>none of your own money</strong> left in the deal. This is the "Holy Grail" of investing: an Infinite Return on Investment. Because your denominator (initial capital remaining) is zero, your ROI is technically mathematically infinite. This calculator is designed to help you find that perfect equilibrium.</p>
            </section>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800 shadow-sm">
                    <h3 class="text-2xl font-serif font-bold text-emerald-900 dark:text-emerald-100 mb-4">The 5 Pillars of BRRRR</h3>
                    <div class="space-y-6">
                        <div>
                            <h4 class="font-bold text-emerald-800 dark:text-emerald-300">1. Buy (The Most Critical Step)</h4>
                            <p class="text-sm text-slate-700 dark:text-slate-300 mt-1">You make your money when you buy. In BRRRR, you must find distressed properties—foreclosures, short sales, or "hoarder houses"—that can be purchased for 60-70% of their potential value. If you pay full market price, the strategy fails immediately.</p>
                        </div>
                        <div>
                            <h4 class="font-bold text-emerald-800 dark:text-emerald-300">2. Rehab (Forced Appreciation)</h4>
                            <p class="text-sm text-slate-700 dark:text-slate-300 mt-1">This isn't just about "fixing" things; it's about strategic value-add. Upgrading kitchens, adding a bedroom, or finishing a basement provides the highest "appraisal lift" per dollar spent. Avoid over-improving for the neighborhood.</p>
                        </div>
                        <div>
                            <h4 class="font-bold text-emerald-800 dark:text-emerald-300">3. Rent (Stabilizing the Asset)</h4>
                            <p class="text-sm text-slate-700 dark:text-slate-300 mt-1">Banks are hesitant to refinance vacant buildings. By placing a high-quality tenant first, you prove to the lender that the property is an income-generating business, which justifies a higher loan amount and better interest rates.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-center">
                    <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Golden "75% Rule"</h3>
                    <p class="text-slate-700 dark:text-slate-300 mb-6">To achieve a "Perfect BRRRR" where you get all your money back, your total project cost must stay under the bank's maximum Loan-to-Value (LTV) ratio, which is typically 75%.</p>
                    <div class="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4">
                        <div class="flex justify-between items-center text-sm">
                            <span class="text-slate-500">After Repair Value (ARV)</span>
                            <span class="font-bold">$200,000</span>
                        </div>
                        <div class="flex justify-between items-center text-sm">
                            <span class="text-slate-500">Max Loan (75% LTV)</span>
                            <span class="font-bold text-emerald-600">$150,000</span>
                        </div>
                        <div class="h-px bg-slate-100 dark:bg-slate-800"></div>
                        <p class="text-xs text-slate-500 italic">Conclusion: If your Purchase + Rehab + Closing costs are $150,000 or less, you own the property for $0 out of pocket after the refinance.</p>
                    </div>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Refinance Phase: Navigating Seasoning Periods</h3>
              <p>One of the most common "gotchas" for new BRRRR investors is the <strong>Seasoning Period</strong>. Most conventional lenders (like Fannie Mae/Freddie Mac) require you to own the property for at least 12 months before they will let you refinance based on the *new* appraised value. If you try to refinance before that, they will only lend based on the *purchase price* plus the cost of improvements.</p>
              <p>To bypass this, veteran investors often use <strong>Commercial Portfolio Lenders</strong> or <strong>DSCR (Debt Service Coverage Ratio)</strong> loans. These lenders often have seasoning periods as short as 3-6 months, or even no seasoning at all if you can prove the value increase. However, these loans often come with slightly higher interest rates and shorter terms.</p>
            </section>

            <section class="bg-slate-900 text-white p-10 rounded-3xl border border-slate-800 relative overflow-hidden shadow-2xl">
              <div class="absolute top-0 right-0 p-8 opacity-10">
                <Repeat class="w-32 h-32" />
              </div>
              <h3 class="text-2xl font-serif font-bold text-white mb-6">The "Repeat" Step: Velocity of Money</h3>
              <p class="text-slate-300 mb-6 leading-relaxed">The true power of BRRRR is the <strong>Velocity of Money</strong>. If you have $50,000 in savings, you could buy one house the traditional way and be "stuck" until you save another $50,000. That might take 3 years.</p>
              <p class="text-slate-300 mb-6 leading-relaxed">With BRRRR, you use that $50,000 to buy and rehab House #1. After 6 months, you refinance, get your $50,000 back, and immediately buy House #2. You can theoretically acquire 2-3 houses per year using the exact same $50,000 over and over again. Your portfolio grows exponentially while your capital remains liquid.</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div class="p-4 bg-white/5 rounded-xl border border-white/10">
                      <h4 class="font-bold text-emerald-400 mb-2">Traditional Path</h4>
                      <p class="text-xs text-slate-400">1 House every 3 years. After 9 years: 3 Houses. Portfolio Equity: $150k.</p>
                  </div>
                  <div class="p-4 bg-white/5 rounded-xl border border-white/10">
                      <h4 class="font-bold text-emerald-400 mb-2">BRRRR Path</h4>
                      <p class="text-xs text-slate-400">1 House every 6 months. After 9 years: 18 Houses. Portfolio Equity: $900k+.</p>
                  </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Risk Management: How BRRRR Goes Wrong</h3>
              <p>While the math is beautiful, BRRRR is high-risk. There are three primary points of failure:</p>
              <div class="space-y-6 mt-6">
                  <div class="border-l-4 border-red-500 pl-6">
                      <h4 class="font-bold text-slate-900 dark:text-white text-lg">1. The Appraisal Gap</h4>
                      <p class="text-slate-600 dark:text-slate-400 mt-1">If you think the house is worth $200k (ARV) but the appraiser says $170k, your cash is trapped. You might be forced to leave $20,000 in the deal, which stops your "Repeat" engine. Always be conservative with your ARV estimates.</p>
                  </div>
                  <div class="border-l-4 border-red-500 pl-6">
                      <h4 class="font-bold text-slate-900 dark:text-white text-lg">2. Rehab Overruns</h4>
                      <p class="text-slate-600 dark:text-slate-400 mt-1">Construction always takes longer and costs more than expected. A $30k budget that balloons to $50k can turn a perfect BRRRR into a break-even deal. Always include a 15% contingency in your calculations.</p>
                  </div>
                  <div class="border-l-4 border-red-500 pl-6">
                      <h4 class="font-bold text-slate-900 dark:text-white text-lg">3. The Interest Rate Trap</h4>
                      <p class="text-slate-600 dark:text-slate-400 mt-1">BRRRR depends on the refinance. If interest rates spike between the "Buy" and "Refinance" steps, your monthly mortgage might go up so much that the property no longer cash flows. This is why "stress-testing" your cash flow with higher rates is essential.</p>
                  </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Hard Money vs. Cash</h3>
              <p>Because you are buying properties that are often "un-mortgageable," you usually can't use a standard bank loan for the initial purchase. You have two main options:</p>
              <ul class="list-disc pl-6 space-y-3 mt-4 text-slate-700 dark:text-slate-300">
                  <li><strong>Cash:</strong> The cleanest way. No interest payments during rehab, no points, and you can close in 7 days. This gives you massive negotiating power with distressed sellers.</li>
                  <li><strong>Hard Money Loans:</strong> Short-term loans (6-12 months) with high interest (10-12%) and upfront fees (2-3 points). These lenders lend based on the asset's potential (ARV) rather than your personal income. They are the engine that allows investors without huge cash reserves to use the BRRRR method.</li>
              </ul>
            </section>

            <section class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The "Cash Flow" vs "Equity" Debate</h3>
              <p>Critics of BRRRR argue that by leveraging a property to 75% or 80% LTV, you end up with a high mortgage payment and very little monthly cash flow. They aren't wrong. A property with a 50% mortgage will always "cash flow" better than a 75% mortgage.</p>
              <p>However, the BRRRR investor views cash flow as a **safety metric**, while equity growth and portfolio size are the **wealth metrics**. As long as the property pays for itself and leaves a small buffer ($200-$300/mo), the investor is happy to trade cash flow today for 10 times more houses (and 10 times more appreciation) tomorrow.</p>
            </section>
          </div>
        `
      },
    ],
  },
  {
    id: "gig-economy",
    name: "Gig Economy & Freelance",
    description:
      "Profitability intelligence for drivers, freelancers, and contractors.",
    calculators: [
      {
        id: "true-hourly-wage",
        name: "True Hourly Wage (Gig Edition)",
        description:
          "Reveal your actual profit per hour after gas, depreciation, and taxes.",
        href: "/gig-economy/true-hourly-wage",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The Gig Economy Trap: Why Your Gross Earnings are a Lie</h2>
              <p>Driving for apps like Uber, Lyft, DoorDash, or Amazon Flex can feel like a money machine. You turn on the app, drive for a few hours, and see $100 in your account. It feels like you made $25/hour. But in the world of business, a core principle holds true: <strong>Revenue is Vanity, Profit is Sanity.</strong></p>
              <p>As an independent contractor, you are a small business owner. The money the app pays you is your **Gross Revenue**. From that revenue, you must subtract the cost of goods sold (gas), overhead (insurance, maintenance), depreciation (the loss of your car's value), and taxes. Only what remains is your **True Wage**, and it's often shockingly low.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-red-50 dark:bg-red-900/10 p-8 rounded-2xl border border-red-100 dark:border-red-800">
                    <h3 class="text-xl font-bold text-red-900 dark:text-red-100 mb-3">The Silent Killer: Depreciation</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        Most drivers only count gas as an expense. This is a fatal financial mistake. Every mile you drive lowers the resale value of your car. 
                        <br/><br/>
                        According to AAA, the average cost to own and operate a new vehicle in 2024 is nearly **$0.72 per mile** when factoring in depreciation, finance charges, and repairs. Even with an older, fuel-efficient car, your real cost is likely **$0.30 - $0.40 per mile**. Ignoring this means you are effectively "selling your car for parts" bit by bit to pay your bills today. You are liquidating your most expensive asset for cash flow.
                    </p>
                </div>
                <div class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                    <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">The Tyranny of "Deadhead Miles"</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        "Deadhead" miles are the miles you drive *without* a passenger or package in the car. This includes:
                        <ul class="list-disc pl-4 mt-2 space-y-1">
                            <li>Driving back from a drop-off in the suburbs to a busy downtown area.</li>
                            <li>Cruising around waiting for a new ride request.</li>
                            <li>Driving to the restaurant to pick up a food order.</li>
                        </ul>
                        <br/>
                        You are not paid for these miles, but they cost you just as much in gas and wear-and-tear. An efficient driver's primary goal is to minimize deadhead miles to boost their net hourly rate. This is the difference between a pro and an amateur.
                    </p>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Tax Strategy: Standard Mileage vs. Actual Expenses</h3>
              <p>The IRS offers a powerful tax deduction for gig workers: the **Standard Mileage Rate**. For 2024, you can deduct **67 cents** for every business mile driven from your taxable income. Alternatively, you can track all your actual vehicle expenses (gas, maintenance, insurance, depreciation) and deduct those. Which is better?</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                <div class="p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                    <h4 class="font-bold text-slate-900 dark:text-white">Standard Mileage Deduction</h4>
                    <p class="text-sm text-slate-600 dark:text-slate-400 mt-2"><strong>Simplicity is key.</strong> Just track your business miles. For most drivers with standard, fuel-efficient cars (like a Toyota Prius), this deduction will be far greater than your actual expenses, significantly lowering your tax bill. It's designed to be a generous average.</p>
                </div>
                <div class="p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                    <h4 class="font-bold text-slate-900 dark:text-white">Actual Expense Method</h4>
                    <p class="text-sm text-slate-600 dark:text-slate-400 mt-2">Requires meticulous record-keeping of every receipt. This method is usually better for drivers with large, inefficient vehicles (like a big SUV for Uber XL) or those who had a major repair in a given year. If your real cost per mile exceeds 67 cents, this method will save you more.</p>
                </div>
              </div>
              <div class="mt-4 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 rounded-xl">
                  <p class="text-emerald-800 dark:text-emerald-300 text-sm font-bold">
                      ⚠️ Critical: You MUST keep a mileage log (date, miles, purpose) to survive an IRS audit. Apps like Stride, MileIQ, or even a simple notebook are essential.
                  </p>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Advanced Strategy: Multi-Apping & Cherry Picking</h3>
              <p>Top-tier drivers do not pledge loyalty to a single app. They run multiple apps (e.g., Uber and Lyft) simultaneously and "cherry-pick" the most profitable rides. This strategy is about maximizing your revenue per mile and per minute.</p>
              <ul class="list-disc pl-6 space-y-3 mt-4 text-slate-700 dark:text-slate-300">
                <li><strong>Decline Unprofitable Rides:</strong> Savvy drivers decline any ride that pays less than $1 per mile (including the trip to the pickup). A 10-mile trip that pays $7 is a losing proposition after expenses.</li>
                <li><strong>Look for Surge/Prime Time:</strong> Never drive during low-demand hours unless there is a surge pricing multiplier active. Your goal is to work smarter, not harder.</li>
                <li><strong>Avoid Long Pickups:</strong> A ride request 15 minutes away is 15 minutes of unpaid driving. Decline it unless the payout is exceptionally high.</li>
              </ul>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The "Active Time" Illusion</h3>
              <p>Gig apps love to show you earnings per "Active Hour" (time spent on a trip). This is a vanity metric. If you spend 20 minutes waiting for a ride request in a parking lot, that is work time. You are away from your family, unable to do other things, and your car is your office.</p>
              <p>This calculator asks for "Hours Active" effectively meaning "Hours Online." If you are online for 10 hours but only "active" on trips for 5, and you make $100, your wage is $10/hr, not the $20/hr the app claims. Valuing your waiting time is the first step to deciding if this work is truly worth your life energy.</p>
            </section>

            <section class="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">When to Quit: The Minimum Wage Test</h3>
              <p class="text-slate-300 mb-4">If your Net Hourly Wage, calculated here, falls below your state's minimum wage (e.g., $7.25 federal, but often $15+ in major cities), you are essentially subsidizing a multi-billion dollar tech company with the equity of your personal vehicle.</p>
              <p class="text-slate-300 mb-0">In these cases, a W-2 job at a warehouse, fast food chain, or retail store is often mathematically superior. You get a guaranteed wage, no vehicle costs, workers' compensation protection, and the employer pays half of your payroll taxes. The "freedom" of the gig economy isn't free if it costs you your financial future.
              </p>
            </section>
          </div>
        `
      },
      {
        id: "freelance-rate",
        name: "Freelance Rate Reverse-Engineer",
        description: "Calculate the hourly rate you must charge to match your desired net salary.",
        href: "/gig-economy/freelance-rate",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">Mastering the Freelance Economy: Why Your Hourly Rate is Lying to You</h2>
              <p>One of the most common mistakes new freelancers make is equating their "billable rate" with their "salary." If you earned $50/hour at your corporate job, charging $50/hour as a freelancer is effectively taking a massive pay cut—likely 40% or more. This is known as the "Freelance Trap," where workers trade the security of a 9-to-5 for the stress of a gig, only to realize they are earning less than minimum wage after expenses.</p>
              <p>Why? Because as an employee, your employer pays half your payroll taxes, provides health insurance, contributes to your 401(k), covers your equipment costs, and pays you for vacations and holidays. As a freelancer, you are the CEO, the HR department, and the IT specialist all rolled into one. You must pay for all of that yourself, plus the overhead of running a business.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-red-50 dark:bg-red-900/10 p-8 rounded-2xl border border-red-100 dark:border-red-800">
                    <h3 class="text-xl font-bold text-red-900 dark:text-red-100 mb-3">The Self-Employment Tax Hit</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        When you work for a company, you pay 7.65% of your income to Social Security and Medicare (FICA taxes), and your employer pays the other 7.65%.
                        <br/><br/>
                        <strong>As a freelancer, you are both the employee and the employer.</strong> You must pay the full <strong>15.3%</strong> Self-Employment Tax on top of your federal and state income taxes. This typically comes as a shock to many new gig workers during their first tax season. Without proper planning, you might find yourself with a tax bill that wipes out your entire savings.
                    </p>
                </div>
                <div class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                    <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">The "Unbillable" Trap</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        You cannot bill 40 hours a week. A significant portion of your time—often 25% to 40%—will be spent on unbillable tasks: marketing, invoicing, answering emails, updating your website, networking, and learning new skills. 
                        <br/><br/>
                        If you need to earn a full-time salary, you must earn it in roughly <strong>20 to 30 billable hours</strong> per week. Your rate must be high enough to subsidize this admin time. If you bill $100/hr for 20 hours, your effective rate for a 40-hour work week is only $50/hr.
                    </p>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Pricing Models: Hourly vs. Fixed vs. Value</h3>
              <p>While this calculator helps you determine your minimum hourly baseline, trading time for money is often the least profitable way to freelance long-term. As you grow, you should transition toward more sophisticated pricing models.</p>
              <div class="space-y-4 mt-6">
                  <div class="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <h4 class="font-bold text-emerald-700 dark:text-emerald-400">1. Hourly Rate (The Beginner Level)</h4>
                      <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">Good for consulting or tasks with undefined scopes. The downside is you are penalized for being fast. As you get better and faster, you earn less for the same output. It also creates a conflict of interest: the client wants you to work fast, but you get paid more to work slow.</p>
                  </div>
                  <div class="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <h4 class="font-bold text-emerald-700 dark:text-emerald-400">2. Fixed / Project Rate (The Intermediate Level)</h4>
                      <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">Charging a flat fee (e.g., "$5,000 for a website") decouples your income from your time. If you can finish the project in 10 hours instead of 50, your effective hourly rate skyrockets. This incentivizes efficiency and results over mere activity.</p>
                  </div>
                  <div class="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <h4 class="font-bold text-emerald-700 dark:text-emerald-400">3. Value-Based Pricing (The Expert Level)</h4>
                      <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">The holy grail of freelancing. You charge based on the value you provide to the client, not the work you do. If your sales copy is expected to generate $1M in revenue for the client, charging $50,000 is a bargain, even if it took you one hour to write. This requires deep expertise and trust.</p>
                  </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Hidden Business Overhead</h3>
              <p>Freelancing isn't just about your skill; it's about running a small enterprise. Many freelancers fail to account for the "Death by a Thousand Cuts" subscriptions and costs:</p>
              <ul class="list-disc pl-6 space-y-2 mt-4 text-slate-700 dark:text-slate-300">
                  <li><strong>Software & Tools:</strong> Adobe Creative Cloud, Figma, Zoom Pro, Accounting software (QuickBooks/FreshBooks), CRM tools, and AI subscriptions. These can easily exceed $300/mo.</li>
                  <li><strong>Equipment:</strong> Your laptop will break. You need high-speed internet, a proper desk setup, and cloud storage backups. You should set aside $100-$200/mo for a "tech replacement fund."</li>
                  <li><strong>Professional Services:</strong> You need an accountant to handle your complex taxes and potentially a lawyer to review contracts. A single legal mistake can cost more than a year of earnings.</li>
                  <li><strong>Insurance:</strong> Business liability insurance, E&O (Errors and Omissions) insurance, and potentially disability insurance.</li>
              </ul>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Building Your Buffer: The "Peace of Mind" Fund</h3>
              <p>Feast or famine is the reality of the gig economy. Some months you'll have more work than you can handle; other months, the pipeline will go bone-dry. You should aim to build a "Business Emergency Fund" of 3-6 months of expenses (both business and personal).</p>
              <p>This fund is your leverage. It allows you to say "no" to toxic clients who demand too much for too little. It allows you to weather dry spells without taking a low-paying job out of desperation. Without this buffer, you are not a business owner—you are just an employee with a lot of different bosses.</p>
              <p><strong>Tip:</strong> Open a separate business bank account. Never commingle personal and business funds. This simplifies your accounting and protects your "corporate veil" (liability protection) if you decide to form an LLC.</p>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Retirement Planning for the Self-Employed</h3>
              <p>Without a corporate 401(k) match, you are solely responsible for your future. Fortunately, freelancers have access to powerful retirement accounts that often have <em>higher</em> contribution limits than traditional jobs:</p>
              <ul class="list-disc pl-6 space-y-3 mt-4 text-slate-700 dark:text-slate-300">
                  <li><strong>SEP-IRA (Simplified Employee Pension):</strong> Allows you to contribute up to 25% of your net earnings (up to $69,000 in 2024). It is incredibly easy to set up and very flexible—you can contribute $0 during slow years and the max during boom years.</li>
                  <li><strong>Solo 401(k):</strong> The gold standard for high earners. Allows you to contribute as both employee ($23,000) and employer (up to 25% of profits), maximizing your tax-advantaged savings. It requires more paperwork but offers the highest limits and loan options.</li>
                  <li><strong>Roth IRA:</strong> While it has lower limits ($7,000), it allows for tax-free growth and tax-free withdrawals in retirement. This is an essential component of a diversified tax strategy.</li>
              </ul>
            </section>

            <section class="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">The Psychology of Rates</h3>
              <p class="text-slate-300 mb-4">Lowering your rate to get more clients is often a race to the bottom. Low-paying clients are statistically more demanding, more likely to ghost payments, and less respectful of your time. By raising your rate, you signal higher quality and attract better clients who value expertise over cost.</p>
              <p class="text-emerald-400 font-bold mb-0">Action Item: Use this calculator to find your "Floor"—the absolute minimum you need to survive. Then, add a 20% "Growth Margin" on top of that to find your "Target Rate." Never negotiate below your floor.</p>
            </section>
          </div>
        `
      },
    ],
  },
  {
    id: "b2b-marketing",
    name: "High-Ticket B2B & Marketing",
    description:
      "ROI and planning tools for business owners and marketing managers.",
    calculators: [
      {
        id: "saas-roi",
        name: "SaaS ROI & CLV Calculator",
        description: "Decide if a software subscription is worth the investment.",
        href: "/b2b-marketing/saas-roi",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The SaaS Investment Framework: Mastering the Economics of Software</h2>
              <p>In the modern B2B landscape, software is not just an expense; it is labor leverage. Whether you are automating invoicing, managing leads, or analyzing data, the goal of any SaaS (Software as a Service) purchase is to buy back time or generate revenue. A $500/month tool that saves a $100/hour employee 20 hours a month is not an expense—it is a profit center generating $1,500 in net value.</p>
              <p>However, "Subscription Fatigue" is real. Companies often bleed thousands of dollars monthly on tools that are underutilized, redundant, or simply shelfware. This calculator forces you to quantify the qualitative: <strong>Is this tool actually saving us money, or is it just another line item on the P&L?</strong></p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                    <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">The "Build vs. Buy" Dilemma</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                        Before purchasing a tool, every CTO and founder asks: "Could we just build this internally?" This is the classic engineering trap. Building internal tools often seems cheaper upfront (just developer hours!) but ignores the massive long-term maintenance burden.
                    </p>
                    <ul class="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300 marker:text-emerald-500">
                        <li><strong>Buy (SaaS):</strong> Fast implementation, predictable ongoing cost, vendor lock-in risk. Best for non-core competencies (e.g., CRM, Payroll, Email Marketing).</li>
                        <li><strong>Build (Internal):</strong> Slow to start, high maintenance cost, total control. Best for core IP and unique competitive advantages that define your business model.</li>
                    </ul>
                </div>
                <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                    <h3 class="text-xl font-bold text-emerald-900 dark:text-emerald-100 mb-3">Hard ROI vs. Soft ROI</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                        <strong>Hard ROI</strong> is measurable in dollars and cents: "This tool replaced an agency that cost $5,000/mo" or "This tool reduced server costs by 30%." It is easy to defend in a budget meeting.
                    </p>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        <strong>Soft ROI</strong> is harder to quantify but often tips the scale: "Employee morale improved because they stopped doing manual data entry," or "Data accuracy increased, leading to fewer bad decisions." This calculator focuses on Hard ROI (Labor Savings), but seasoned executives know that Soft ROI drives retention and culture.
                    </p>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Hidden Costs of SaaS Ownership (TCO)</h3>
              <p>The sticker price on the pricing page is rarely the total cost of ownership (TCO). When evaluating a new tool, you must account for the "Iceberg Effect"—the costs below the surface.</p>
              <div class="space-y-6 mt-6">
                  <div class="border-l-4 border-slate-300 pl-6">
                      <h4 class="font-bold text-slate-900 dark:text-white text-lg">1. Implementation & Onboarding</h4>
                      <p class="text-slate-600 dark:text-slate-400 mt-1">It might take 3 months to get the team fully onboarded to a complex ERP like NetSuite or Salesforce. During this "Valley of Despair," you are paying for the tool AND paying your employees to learn it, while getting zero value. This implementation dip must be factored into your payback period.</p>
                  </div>
                  <div class="border-l-4 border-slate-300 pl-6">
                      <h4 class="font-bold text-slate-900 dark:text-white text-lg">2. Integration & Middleware</h4>
                      <p class="text-slate-600 dark:text-slate-400 mt-1">Does the tool connect natively to your existing stack (e.g., Slack, HubSpot, QuickBooks)? Or will you need to pay a developer to build a custom API integration? Often, you'll need a "glue" subscription like Zapier or Make ($50-$500/mo) just to make the data flow properly.</p>
                  </div>
                  <div class="border-l-4 border-slate-300 pl-6">
                      <h4 class="font-bold text-slate-900 dark:text-white text-lg">3. The "Seat Expansion" Trap</h4>
                      <p class="text-slate-600 dark:text-slate-400 mt-1">SaaS pricing models are designed to scale. A $20/user tool seems cheap when you are a team of 5. But as you grow to 50 people, that cost balloons to $1,000/mo. Watch out for "Viewer" vs. "Editor" roles—some tools charge full price just to let a manager view a dashboard.</p>
                  </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The SaaS Death Spiral: Shelfware & Redundancy</h3>
              <p>One of the most dangerous phenomena in corporate finance is the accumulation of "Shelfware"—software that was purchased with good intentions but sits unused on the shelf. This happens for two reasons:</p>
              <ol class="list-decimal pl-6 space-y-3 mt-4 text-slate-700 dark:text-slate-300">
                  <li><strong>Feature Overlap:</strong> Marketing buys a project management tool (Asana). Product buys a different one (Jira). Sales buys a third (Trello). You are now paying for three tools that do the same thing, creating data silos and tripling your cost.</li>
                  <li><strong>Champion Churn:</strong> The manager who advocated for the tool leaves the company. The new manager prefers a different tool but forgets to cancel the old one. The old subscription runs on auto-pilot for years, charging the corporate card $299/mo for zero users.</li>
              </ol>
              <p class="mt-4 text-emerald-600 font-bold">The Fix: Conduct a quarterly "SaaS Audit." Export your credit card statement and identify every recurring software charge. Ask: "Who owns this? When did they last log in? Is there a free alternative?"</p>
            </section>

            <section class="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Metrics for SaaS Vendors: CLV & CAC</h3>
              <p class="text-slate-600 dark:text-slate-400 mb-6">If you are on the <em>selling</em> side of SaaS (or building an internal tool), your ROI equation looks different. You care about the relationship between the value of a customer and the cost to get them.</p>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                      <h4 class="font-bold text-slate-900 dark:text-white">Customer Lifetime Value (CLV)</h4>
                      <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">How much revenue do you capture before they churn? <br/><code>Formula: (Monthly Revenue * Gross Margin %) / Monthly Churn Rate</code></p>
                  </div>
                  <div>
                      <h4 class="font-bold text-slate-900 dark:text-white">Customer Acquisition Cost (CAC)</h4>
                      <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">Total Sales & Marketing Spend / New Customers Acquired. If you spend $10,000 on ads to get 10 customers, your CAC is $1,000.</p>
                  </div>
              </div>
              
              <div class="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                  <h4 class="font-bold text-emerald-700 dark:text-emerald-400 mb-2">The Magic Number: Net Revenue Retention (NRR)</h4>
                  <p class="text-sm text-slate-600 dark:text-slate-400">
                      The gold standard for SaaS health. Are your existing customers upgrading (expansion revenue) faster than they are churning? An NRR > 100% means your business can grow revenue even if you stop acquiring new customers tomorrow. This is why tools like Slack and Zoom are so valuable—they spread virally inside organizations.
                  </p>
              </div>
            </section>

            <section class="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">The "Cost of Doing Nothing"</h3>
              <p class="text-slate-300 mb-4">Often, the biggest competitor to a SaaS tool isn't another tool—it's an Excel spreadsheet. But sticking with manual processes has a massive <strong>Opportunity Cost</strong>.</p>
              <p class="text-slate-300 mb-0">If your sales team spends 10 hours a week manually updating leads in a spreadsheet instead of calling prospects, you aren't saving $50/mo on CRM software—you are losing thousands in potential closed deals. This calculator helps you put a dollar figure on that inertia.</p>
            </section>
          </div>
        `
      },
      {
        id: "marketing-roas",
        name: "Marketing Budget & ROAS Forecaster",
        description: "Plan your ad spend and target Return on Ad Spend.",
        href: "/b2b-marketing/marketing-roas",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The Holy Grail of Marketing: Mastering ROAS</h2>
              <p>Return on Ad Spend (ROAS) is the single most important metric for any paid media campaign. It answers the fundamental question: <strong>"For every $1 I put into the machine, how many dollars come back out?"</strong></p>
              <p>Unlike ROI (Return on Investment), which accounts for all expenses (COGS, software, salaries), ROAS focuses strictly on the efficiency of your ad dollars. This makes it the perfect metric for optimizing campaigns day-to-day. However, relying on it blindly can bankrupt your business if you don't understand the underlying mechanics of profit margins and customer lifetime value.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                    <h3 class="text-xl font-bold text-emerald-900 dark:text-emerald-100 mb-3">What is a "Good" ROAS?</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        A "good" ROAS depends entirely on your profit margins. There is no universal number.
                        <br/><br/>
                        <strong>4.0x ROAS:</strong> Generally considered excellent. You earn $4 in revenue for every $1 spent.
                        <br/>
                        <strong>2.0x ROAS:</strong> Often the break-even point for ecommerce brands with 50% margins.
                        <br/>
                        <strong>1.0x ROAS:</strong> You are losing money on every sale (unless you have 100% margins), but you might be acquiring customers for free (Break-Even Acquisition).
                    </p>
                </div>
                <div class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                    <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">Calculating Break-Even ROAS</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        Before you launch a campaign, you must know your "Zero Line."
                        <br/><br/>
                        <strong>Formula:</strong> 1 / (Profit Margin %)
                        <br/><br/>
                        <em>Example:</em> If your margin is 40% (0.40), your Break-Even ROAS is 1 / 0.40 = <strong>2.5x</strong>. Any campaign delivering less than 2.5x ROAS is actively burning cash, even if it "looks" profitable in the ad dashboard.
                    </p>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The "Attribution Problem" in 2026</h3>
              <p>In a post-cookie world (iOS 14+, GDPR, Chrome Privacy Sandbox), knowing exactly which ad drove a sale is harder than ever. Ad platforms (Facebook/Google) often over-report their own success ("Self-Attribution Bias").</p>
              <div class="space-y-4 mt-6">
                  <div class="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <h4 class="font-bold text-emerald-700 dark:text-emerald-400">1. Last-Click Attribution</h4>
                      <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">Gives 100% credit to the very last link clicked. Favors "Bottom of Funnel" ads (Search/Retargeting) and ignores the "Top of Funnel" ads (TikTok/YouTube) that actually introduced the customer to your brand.</p>
                  </div>
                  <div class="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <h4 class="font-bold text-emerald-700 dark:text-emerald-400">2. Marketing Efficiency Ratio (MER)</h4>
                      <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">The "North Star" metric for modern CFOs. Total Revenue / Total Ad Spend across all channels. If your MER is healthy (e.g., 3.0x), it matters less if Facebook claims a 2.0x and Google claims a 4.0x.</p>
                  </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">CPA vs. ROAS: The Scaling Paradox</h3>
              <p>While ROAS measures revenue efficiency, <strong>Cost Per Acquisition (CPA)</strong> measures volume efficiency. Sometimes, maximizing ROAS creates a "small" business. You might have a 10x ROAS but only 5 sales a month because you are only targeting the absolute easiest customers.</p>
              <p>Scaling a business follows the <strong>Law of Diminishing Returns</strong>. As you spend more, your ROAS will naturally drop because you are reaching colder and colder audiences. A savvy marketer knows when to accept a lower ROAS (e.g., dropping from 4x to 2.5x) in exchange for doubling the total revenue volume.</p>
            </section>

            <section class="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">The Golden Ratio: LTV to CAC</h3>
              <p class="text-slate-300 mb-4">This calculator focuses on "First Order" ROAS. However, savvy investors look at the relationship between Customer Lifetime Value (LTV) and Customer Acquisition Cost (CAC).</p>
              <ul class="list-disc pl-6 space-y-2 text-slate-300">
                  <li><strong class="text-white">3:1 Ratio:</strong> The industry standard. If a customer is worth $300 over their life, you should spend no more than $100 to acquire them.</li>
                  <li><strong class="text-white">1:1 Ratio:</strong> You are growing fast but burning cash. Sustainable only for venture-backed startups in "land grab" mode.</li>
                  <li><strong class="text-white">5:1 Ratio:</strong> You are too conservative. You are leaving market share on the table and should spend more to grow faster.</li>
              </ul>
              <p class="text-emerald-400 font-bold mt-4 mb-0">Pro Tip: Calculate your "LTV ROAS" by looking at revenue over 6 or 12 months, not just day 1. A break-even Day 1 campaign can be wildly profitable by Month 3.</p>
            </section>
          </div>
        `
      },
      {
        id: "ai-subscription",
        name: "AI Subscription Cost Calculator",
        description: "Audit your tech stack and track total monthly AI tool spending.",
        href: "/b2b-marketing/ai-subscription",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The Hidden Cost of the "AI Boom": Managing Subscription Sprawl</h2>
              <p>In 2026, the average small business is subscribed to 7.3 different AI tools. From writing assistants (ChatGPT, Jasper) to image generators (Midjourney) to coding copilots, the "stack" is growing faster than most budgets can keep up with. While these tools promise massive productivity gains, they also introduce a new form of financial leakage: <strong>Subscription Creep</strong>.</p>
              <p>$20 here and $30 there quickly adds up to thousands per year. More importantly, if these tools aren't being used effectively, they become "shelfware"—software that sits on the shelf, costing money but generating zero value. This calculator helps you audit your stack to ensure every dollar spent is generating a positive Return on Investment (ROI).</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                    <h3 class="text-xl font-bold text-emerald-900 dark:text-emerald-100 mb-3">The Productivity Multiplier</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        The true value of AI isn't the tool itself, but the <strong>time it buys back</strong>. If a $20/month subscription saves you 2 hours of work, and your hourly rate is $50, that tool just generated $80 of net value.
                        <br/><br/>
                        <strong>Key Metric:</strong> "Cost per Hour Saved." If you are paying more than your hourly rate to save an hour of time, the tool is a bad investment. Ideally, this number should be close to zero.
                    </p>
                </div>
                <div class="bg-red-50 dark:bg-red-900/10 p-8 rounded-2xl border border-red-100 dark:border-red-800">
                    <h3 class="text-xl font-bold text-red-900 dark:text-red-100 mb-3">The "Zombie Sub" Danger</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        Many AI tools have overlapping features. You might be paying for Jasper ($49/mo) for writing, while also paying for ChatGPT Plus ($20/mo) which can now do the same thing.
                        <br/><br/>
                        <strong>Audit Tip:</strong> Check your credit card statement for "Zombie Subs"—tools you haven't logged into for 30 days but are still paying for. Cancel them immediately.
                    </p>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Rise of "Shadow IT"</h3>
              <p>One of the biggest risks for businesses isn't just the cost of authorized software, but the cost (and risk) of unauthorized software. This is known as "Shadow IT."</p>
              <p>Employees often sign up for new AI tools on their personal or corporate credit cards without IT approval to get their jobs done faster. While the initiative is commendable, this creates silos of data and recurring costs that finance teams can't see.</p>
              <ul class="list-disc pl-6 space-y-3 mt-4 text-slate-700 dark:text-slate-300">
                  <li><strong>Data Privacy Risk:</strong> If an employee uploads sensitive company data to a non-enterprise AI tool (like a free PDF summarizer), that data might be used to train the model, potentially leaking trade secrets.</li>
                  <li><strong>Duplicate Spending:</strong> Different departments (Marketing vs. Sales) might buy licenses for the exact same tool without knowing it, missing out on volume discounts.</li>
                  <li><strong>Security Compliance:</strong> Using unvetted AI tools can violate GDPR, SOC2, or HIPAA compliance, leading to massive fines.</li>
              </ul>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">How to Calculate Your "AI ROI"</h3>
              <p>To truly understand if a tool is worth it, you need to quantify the qualitative. Use this 3-step framework:</p>
              <div class="space-y-6 mt-6">
                  <div class="border-l-4 border-slate-300 pl-6">
                      <h4 class="font-bold text-slate-900 dark:text-white text-lg">Step 1: Determine Your Hourly Rate</h4>
                      <p class="text-slate-600 dark:text-slate-400 mt-1">If you are a freelancer, this is your billable rate. If you are an employee, divide your annual salary by 2,000 (roughly 40 hours/week * 50 weeks). If you are a business owner, use your "opportunity cost" rate—what revenue could you generate if you weren't doing this task?</p>
                  </div>
                  <div class="border-l-4 border-slate-300 pl-6">
                      <h4 class="font-bold text-slate-900 dark:text-white text-lg">Step 2: Estimate Net Time Saved</h4>
                      <p class="text-slate-600 dark:text-slate-400 mt-1">Be conservative. Does that image generator really save you 5 hours a month? Or do you spend 4 hours tweaking prompts ("prompt engineering")? Look at the <em>net</em> time saved. Sometimes, doing it manually is actually faster than debugging AI hallucinations.</p>
                  </div>
                  <div class="border-l-4 border-emerald-500 pl-6">
                      <h4 class="font-bold text-emerald-800 dark:text-emerald-400 text-lg">Step 3: The "10x Rule"</h4>
                      <p class="text-slate-600 dark:text-slate-400 mt-1">A good rule of thumb for B2B software is that it should generate 10x more value than it costs. If a tool costs $30/mo, it should save you at least $300 worth of time (or generate $300 in revenue) to be a "no-brainer." If it only saves you $40 worth of time, it's a luxury, not a utility.</p>
                  </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Consolidation Strategy: The "All-in-One" Shift</h3>
              <p>The trend for 2026 is <strong>consolidation</strong>. The era of "point solutions" (one tool for writing, one for code, one for images, one for video) is ending. Major platforms are bundling these features.</p>
              <p>Instead of buying 5 niche tools at $20/month each ($100 total), look for enterprise licenses that bundle these features. For example, Microsoft 365 Copilot and Google Workspace Gemini now integrate writing, data analysis, and image generation directly into the apps you already use (Word, Excel, PowerPoint).</p>
              <p><strong>Check your existing stack:</strong> Many CRMs (Salesforce, HubSpot) and project management tools (Notion, Asana) have added AI features for free or for a small add-on fee. These often perform 80% as well as the specialized tools but cost 0% extra because you're already paying for the platform.</p>
            </section>

            <section class="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">The "Switching Cost"</h3>
              <p class="text-slate-300 mb-4">Before cancelling a tool, consider the switching cost. If your team has spent months building custom workflows, templates, or fine-tuned models in a specific tool, the cost of moving to a cheaper alternative might outweigh the savings.</p>
              <p class="text-white font-bold mb-0">Rule of Thumb: Only switch tools if the new one is 10x better or 50% cheaper with feature parity.</p>
            </section>
          </div>
        `
      },
    ],
  },
  {
    id: "debt-management",
    name: "Debt Destruction",
    description:
      "Strategic tools to eliminate credit card and student loan debt faster.",
    calculators: [
      {
        id: "snowball-vs-avalanche",
        name: "Snowball vs. Avalanche",
        description:
          "Compare paying off smallest balances first vs. highest interest rates.",
        href: "/debt-management/snowball-vs-avalanche",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The Definitive Guide to Debt Freedom: Snowball vs. Avalanche</h2>
              <p>When you are staring down a mountain of debt—credit cards, student loans, car payments, medical bills—the path forward can seem paralyzed by fog. The most common question financial advisors hear isn't "how much should I pay?" (the answer is always "as much as possible"), but rather "which debt should I pay <em>first</em>?"</p>
              <p>There are two primary schools of thought on this issue. One is rooted in cold, hard mathematics. The other is rooted in human psychology and behavioral economics. This calculator allows you to simulate both strategies with your specific numbers to see exactly what the trade-off is.</p>
            </section>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                    <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Strategy 1: The Debt Snowball</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                        Popularized by personal finance personality Dave Ramsey, the Debt Snowball method ignores interest rates entirely. Instead, it focuses on the emotional weight of the debt.
                    </p>
                    <h4 class="font-bold text-slate-900 dark:text-white mt-4 mb-2">The Process:</h4>
                    <ol class="list-decimal pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300 marker:text-slate-900">
                        <li>List your debts from <strong>smallest balance</strong> to <strong>largest balance</strong>.</li>
                        <li>Make minimum payments on everything except the smallest debt.</li>
                        <li>Attack the smallest debt with every spare dollar you have.</li>
                        <li>Once the small debt is gone, take the money you were paying on it (plus the minimum payment) and roll it into the next smallest debt.</li>
                        <li>Repeat until debt-free.</li>
                    </ol>
                    <div class="mt-6 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h5 class="text-sm font-bold text-emerald-700 dark:text-emerald-400 mb-1">Why It Works (Psychology)</h5>
                        <p class="text-xs text-slate-600 dark:text-slate-400">
                            Humans are not spreadsheets. We are emotional creatures driven by feedback loops. Paying off a $500 medical bill in month one gives you a "quick win" and a dopamine hit. This builds momentum (the snowball) that keeps you motivated to tackle the larger debts later.
                        </p>
                    </div>
                </div>

                <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                    <h3 class="text-2xl font-serif font-bold text-emerald-900 dark:text-emerald-100 mb-4">Strategy 2: The Debt Avalanche</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                        Favored by mathematicians, economists, and efficiency optimizers, the Debt Avalanche method focuses strictly on the cost of borrowing.
                    </p>
                    <h4 class="font-bold text-emerald-900 dark:text-emerald-100 mt-4 mb-2">The Process:</h4>
                    <ol class="list-decimal pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300 marker:text-emerald-500">
                        <li>List your debts from <strong>highest interest rate</strong> to <strong>lowest interest rate</strong>.</li>
                        <li>Ignore the balances completely.</li>
                        <li>Make minimum payments on everything except the debt with the highest APR.</li>
                        <li>Attack the highest interest debt with every spare dollar.</li>
                        <li>Once it's gone, move to the next highest rate.</li>
                    </ol>
                    <div class="mt-6 p-4 bg-white dark:bg-slate-900 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
                        <h5 class="text-sm font-bold text-emerald-700 dark:text-emerald-400 mb-1">Why It Works (Math)</h5>
                        <p class="text-xs text-slate-600 dark:text-slate-400">
                            Every day you hold debt, it accrues interest. A $10,000 debt at 25% APR costs you ~$6.80 per day. A $10,000 debt at 5% APR costs only ~$1.37 per day. By eliminating the "expensive" debt first, you reduce the total amount of interest you pay over the life of the loan, which mathematically gets you out of debt faster.
                        </p>
                    </div>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">Behavioral Economics: The "Liquidity Constraint" Factor</h3>
              <p>Recent studies in behavioral economics have added nuance to this debate. While the Avalanche is mathematically superior, the Snowball has a hidden advantage: <strong>Liquidity Management</strong>.</p>
              <p>When you pay off a small debt completely, you eliminate a monthly minimum payment. This frees up cash flow (liquidity). If you have 5 debts with $50 minimum payments each, your mandatory monthly nut is $250. If you use the Snowball to knock out two small debts quickly, your mandatory obligation drops to $150.</p>
              <p>This flexibility is crucial if you have an irregular income (freelancer, gig worker) or face a sudden emergency. The Avalanche method might leave you with high minimum payments for years while you chip away at a massive high-interest balance, leaving you vulnerable to cash flow shocks.</p>
            </section>

            <section class="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Advanced Strategy: The Hybrid "Snow-Avalanche"</h3>
              <p class="text-slate-600 dark:text-slate-400 mb-4">You don't have to choose a side. Many sophisticated borrowers use a hybrid approach to maximize motivation <em>and</em> efficiency.</p>
              
              <div class="space-y-4">
                  <div class="flex gap-4">
                      <div class="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 font-bold text-sm">1</div>
                      <div>
                          <h4 class="font-bold text-slate-900 dark:text-white">Clear the Annoyances</h4>
                          <p class="text-sm text-slate-600 dark:text-slate-400">Target any debts under $500 or $1,000 first, regardless of interest rate. Getting these "gnats" off your balance sheet cleans up your mental bandwidth and simplifies your monthly bill paying.</p>
                      </div>
                  </div>
                  <div class="flex gap-4">
                      <div class="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 font-bold text-sm">2</div>
                      <div>
                          <h4 class="font-bold text-slate-900 dark:text-white">Target the Toxic Debt</h4>
                          <p class="text-sm text-slate-600 dark:text-slate-400">Once the small stuff is gone, switch to Avalanche mode for any "Toxic Debt"—anything with an interest rate above 15-20% (credit cards, payday loans). This debt is a financial emergency.</p>
                      </div>
                  </div>
                  <div class="flex gap-4">
                      <div class="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 font-bold text-sm">3</div>
                      <div>
                          <h4 class="font-bold text-slate-900 dark:text-white">Coast the Rest</h4>
                          <p class="text-sm text-slate-600 dark:text-slate-400">Once toxic debt is gone and you are left with "moderate" debt (student loans at 5-7%, car loans at 4%), you can switch back to Snowball if you need motivation, or stay with Avalanche to save money.</p>
                      </div>
                  </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Impact on Credit Score</h3>
              <p>Many people worry that closing accounts will hurt their credit score. While "Average Age of Accounts" is a factor, the impact of debt payoff is overwhelmingly positive.</p>
              <ul class="list-disc pl-6 space-y-3 mt-4 text-slate-700 dark:text-slate-300">
                  <li><strong>Credit Utilization (30% of Score):</strong> This is the ratio of your balance to your limit. Both strategies lower this ratio, boosting your score. The Avalanche method might lower it slightly faster (dollar for dollar) because high-interest cards often have high utilization.</li>
                  <li><strong>Payment History (35% of Score):</strong> As long as you make minimum payments on <em>all</em> cards (which both strategies require), your payment history remains perfect.</li>
                  <li><strong>Pro Tip:</strong> When you pay off a credit card, <strong>do not close the account</strong> unless it has an annual fee. Keeping it open with a $0 balance keeps your "Total Available Credit" high and your "Utilization" low, which is excellent for your score.</li>
              </ul>
            </section>

            <section class="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">The "emotional Interest Rate"</h3>
              <p class="text-slate-300 mb-4">Sometimes, the debt with the highest financial interest rate isn't the one costing you the most. Consider the "Emotional Interest Rate"—the stress, shame, or anxiety attached to a specific debt.</p>
              <p class="text-slate-300 mb-0">For example, a personal loan from a family member might have 0% financial interest, but the strain it puts on the relationship gives it a massive "emotional interest rate." In these cases, it is perfectly rational to prioritize that debt first, regardless of what the math says.</p>
            </section>
          </div>
        `,
      },
      {
        id: "credit-card-payoff",
        name: "Credit Card Payoff Date",
        description:
          "See exactly when you'll be debt-free based on your monthly payment.",
        href: "/debt-management/credit-card-payoff",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The Mathematics of Debt Freedom: Escaping the Trap</h2>
              <p>Credit card debt is designed to be sticky. With interest rates averaging over 20% (and penalty APRs reaching 29.99%), minimum payments often barely cover the interest accruing each month. This means your principal balance stays the same, or shrinks so slowly that you could be in debt for decades.</p>
              <p>This calculator uses the standard amortization formula to show you the hard truth: paying the minimum is a financial trap. But it also shows you the power of acceleration. Adding even $50 to your monthly payment can cut years off your debt sentence and save you thousands in interest.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                    <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">The "Minimum Payment" Trap</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        Credit card issuers typically set the minimum payment at 1% to 3% of your balance. This is calculated to be just enough to be profitable for them, but not enough to get you out of debt quickly.
                        <br/><br/>
                        <strong>Example:</strong> On a $5,000 balance at 20% APR, a minimum payment might be $100. Of that $100, roughly $83 goes to interest and only $17 pays down the debt. At that rate, you're renting money, not paying it back.
                    </p>
                </div>
                <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                    <h3 class="text-xl font-bold text-emerald-900 dark:text-emerald-100 mb-3">The Power of Extra Payments</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        Because interest is calculated daily based on your outstanding balance, every extra dollar you pay reduces the principal immediately. This means fewer dollars accrue interest tomorrow.
                        <br/><br/>
                        This creates a snowball effect (in a good way). A 20% increase in your monthly payment can often reduce your total interest paid by 40% or more.
                    </p>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Debt Payoff Strategies: Avalanche vs. Snowball</h3>
              <p>Once you know <em>when</em> you'll be debt-free on this card, consider your strategy for multiple cards. There are two main schools of thought, and the "best" one depends on your psychology.</p>
              
              <div class="space-y-6 mt-6">
                  <div class="border-l-4 border-emerald-500 pl-6">
                      <h4 class="font-bold text-emerald-800 dark:text-emerald-300 text-lg">1. The Debt Avalanche (Mathematically Optimal)</h4>
                      <p class="text-slate-700 dark:text-slate-300 mt-2">
                          <strong>Method:</strong> List your debts from Highest Interest Rate to Lowest Interest Rate. Pay minimums on everything, and throw every extra dollar at the card with the highest APR (e.g., the 24% store card).
                          <br/>
                          <strong>Why:</strong> This saves you the most money over time because you eliminate the most expensive debt first.
                      </p>
                  </div>
                  <div class="border-l-4 border-slate-500 pl-6">
                      <h4 class="font-bold text-slate-800 dark:text-slate-300 text-lg">2. The Debt Snowball (Psychologically Powerful)</h4>
                      <p class="text-slate-700 dark:text-slate-300 mt-2">
                          <strong>Method:</strong> List debts by Balance (Smallest to Largest). Pay minimums on everything, and attack the smallest balance first (e.g., the $500 medical bill).
                          <br/>
                          <strong>Why:</strong> Clearing small debts quickly gives you "quick wins" and dopamine hits. This momentum keeps you motivated to stick with the plan long-term, which is often more important than pure math.
                      </p>
                  </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Advanced Tactics: Consolidation & Transfer</h3>
              <p>If your credit score is still decent (usually 670+), you have tools available to lower your interest rate immediately.</p>
              
              <h4 class="font-bold text-slate-900 dark:text-slate-100 mt-4 mb-2">0% Balance Transfer Cards</h4>
              <p>These cards allow you to move high-interest debt to a new card with 0% interest for a promotional period (usually 12-18 months). This stops the bleeding and allows 100% of your payment to go to principal.</p>
              <p class="text-sm bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800 mt-2">
                  <strong>Warning:</strong> Most charge a 3-5% transfer fee. Also, if you don't pay off the entire balance before the promo period ends, some cards charge deferred interest back to day one. Read the fine print carefully.
              </p>

              <h4 class="font-bold text-slate-900 dark:text-slate-100 mt-6 mb-2">Personal Loans</h4>
              <p>A debt consolidation loan allows you to pay off multiple credit cards with one fixed-rate installment loan. Rates are typically lower than credit cards (e.g., 8-12% vs 22%). This simplifies your life to one monthly payment and locks in your payoff date.</p>
            </section>

            <section class="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">The Credit Score Impact</h3>
              <p class="text-slate-300 mb-4">Paying off credit card debt is the single fastest way to improve your credit score. "Credit Utilization" accounts for 30% of your FICO score. As you pay down balances, your utilization ratio drops, and your score rises.</p>
              <p class="text-white font-bold mb-0">Pro Tip: Don't close the card once it's paid off! Keeping the account open increases your total available credit (lowering utilization) and maintains your "Average Age of Accounts," both of which boost your score.</p>
            </section>
          </div>
        `
      },
    ],
  },
  {
    id: "tax-compliance",
    name: "Specialized Tax & Compliance",
    description: "Navigating complex financial landscapes for 2025/2026.",
    calculators: [
      {
        id: "solar-lease-vs-buy",
        name: "Lease vs. Buy Solar Calculator",
        description:
          "Compare solar economics in a post-tax-credit world (2026 Update).",
        href: "/tax-compliance/solar-lease-vs-buy",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The Great Solar Debate: Lease vs. Buy in 2026</h2>
              <p>As residential electricity rates continue to climb across the United States—often outpacing general inflation—the financial case for going solar has never been stronger. However, the mechanism you choose to finance your solar energy system can determine whether you save $5,000 or $50,000 over the lifetime of the panels.</p>
              <p>With the extension of the Federal Investment Tax Credit (ITC) through the Inflation Reduction Act, buying a system outright (or via a loan) has distinct advantages. Yet, solar leasing companies continue to dominate the market with zero-down offers. This guide dissects the math behind the decision.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                    <h3 class="text-2xl font-serif font-bold text-emerald-900 dark:text-emerald-100 mb-4">Option 1: Buying Solar (Cash or Loan)</h3>
                    <p class="mb-4 text-sm text-slate-700 dark:text-slate-300">Buying your solar system, either with cash from savings or through a specific solar loan, is generally the most financially advantageous route for homeowners who pay federal income taxes. You become the owner of the asset, which unlocks specific benefits.</p>
                    
                    <h4 class="text-lg font-bold text-emerald-700 dark:text-emerald-400 mt-4 mb-2">The Federal Investment Tax Credit (ITC)</h4>
                    <p class="text-sm text-slate-700 dark:text-slate-300">The crown jewel of buying solar is the 30% tax credit (Section 25D). If you buy a system for $30,000, you are eligible for a $9,000 credit against your federal income tax liability. <strong>Crucially, if you lease, the leasing company gets this credit, not you.</strong></p>

                    <h4 class="text-lg font-bold text-emerald-700 dark:text-emerald-400 mt-4 mb-2">Home Value Appreciation</h4>
                    <p class="text-sm text-slate-700 dark:text-slate-300">Multiple studies, including those by Zillow and the Lawrence Berkeley National Laboratory, have shown that homes with owned solar panels sell for a premium—often around 4%. Conversely, homes with leased solar panels can sometimes be harder to sell, as the buyer must qualify to take over the lease agreement.</p>
                </div>

                <div class="bg-yellow-50 dark:bg-yellow-900/10 p-8 rounded-2xl border border-yellow-100 dark:border-yellow-800">
                  <h3 class="text-2xl font-serif font-bold text-yellow-900 dark:text-yellow-100 mb-4">Option 2: Solar Leasing (PPA)</h3>
                  <p class="mb-4 text-sm text-slate-700 dark:text-slate-300">In a Power Purchase Agreement (PPA) or Solar Lease, a third-party company installs panels on your roof for free. You simply agree to pay them for the electricity the panels produce, usually at a rate lower than your local utility.</p>
                  
                  <h4 class="font-bold text-yellow-800 dark:text-yellow-200 mb-2">The Hidden Cost: Annual Escalators</h4>
                  <p class="text-sm text-slate-700 dark:text-slate-300">
                    Most leases include an "escalator clause," typically 2.9% per year. This means your payment goes up every single year for 20 years.
                    <br/><br/>
                    <em>Example:</em> A $150 payment in Year 1 becomes ~$258 in Year 20. While this might still be cheaper than the utility company, it significantly erodes your savings compared to a fixed-rate loan where the payment never changes.
                  </p>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Net Metering 3.0 and Battery Storage</h3>
              <p>In states like California, recent changes to Net Energy Metering (NEM 3.0) have slashed the value of the solar energy you export back to the grid. This makes solar-only systems less profitable. To maximize ROI in 2026, homeowners increasingly need to pair solar with battery storage to store excess power for use during peak evening hours.</p>
              <p>When buying, you can finance the battery and apply the 30% tax credit to the storage unit as well. Leases often bundle batteries, but the monthly premium can be steep.</p>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Maintenance Myths</h3>
              <p>Lease proponents often argue that "maintenance is included" with a lease. While true, solar panels are remarkably durable solid-state technology with no moving parts. The most common failure point is the inverter, which usually needs replacement once every 12-15 years (costing ~$1,500 - $3,000). Modern micro-inverters often come with 25-year warranties, negating this risk entirely. Paying a premium for a lease just to cover maintenance is rarely mathematically sound.</p>
            </section>
          </div>
        `,
      },
      {
        id: "crypto-tax",
        name: "Crypto Tax & Profit/Loss Estimator",
        description:
          "Estimate short-term vs. long-term capital gains on crypto trades.",
        href: "/tax-compliance/crypto-tax",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">Crypto Taxes Explained: The Complete 2026 Guide</h2>
              <p>For many investors, the decentralized nature of cryptocurrency creates a false sense of security regarding taxes. However, in the eyes of the IRS and many global tax authorities, cryptocurrency is treated as <strong>property</strong>, not currency. This distinction has massive implications for your tax bill.</p>
              <p>Every time you sell crypto for fiat (USD), trade one coin for another (e.g., BTC for ETH), or use crypto to purchase goods or services, you trigger a taxable event. You must calculate your capital gain or loss on every single transaction.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                    <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">Short-Term Gains</h3>
                    <ul class="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300 marker:text-red-500">
                        <li><strong>Holding Period:</strong> Less than 1 year (365 days or fewer).</li>
                        <li><strong>Tax Rate:</strong> Taxed as Ordinary Income.</li>
                        <li><strong>Impact:</strong> These gains are added to your W-2 wages and taxed at your marginal bracket, which can be as high as 37% (plus state taxes).</li>
                    </ul>
                </div>
                <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                    <h3 class="text-xl font-bold text-emerald-900 dark:text-emerald-100 mb-3">Long-Term Gains</h3>
                    <ul class="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300 marker:text-emerald-500">
                        <li><strong>Holding Period:</strong> More than 1 year (366 days or more).</li>
                        <li><strong>Tax Rate:</strong> Preferential Capital Gains rates (0%, 15%, or 20%).</li>
                        <li><strong>Strategy:</strong> Holding your assets for just one extra day can cut your tax bill in half.</li>
                    </ul>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Accounting Methods: FIFO vs. LIFO vs. HIFO</h3>
              <p>When you have multiple purchases of Bitcoin at different prices, which "coin" are you selling? The IRS allows different accounting methods, but you must be consistent.</p>
              <ul class="list-disc pl-6 space-y-3 mt-4 text-slate-700 dark:text-slate-300">
                  <li><strong>FIFO (First-In, First-Out):</strong> Assumes you sell your oldest coins first. In a bull market, your oldest coins often have the lowest cost basis, leading to the <em>highest</em> tax bill, but they are also most likely to qualify for long-term rates.</li>
                  <li><strong>LIFO (Last-In, First-Out):</strong> Assumes you sell your most recently acquired coins first. This often results in a lower tax bill if you bought high recently, but these are usually short-term gains.</li>
                  <li><strong>HIFO (Highest-In, First-Out):</strong> Specifically sells the coins with the highest cost basis to minimize gains (or maximize losses). This is the most tax-efficient method but requires detailed record-keeping.</li>
              </ul>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Income Events vs. Capital Gains</h3>
              <p>Not all crypto activity is a capital gain. Some activities are treated as <strong>Ordinary Income</strong> based on the fair market value of the coin at the time of receipt:</p>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                  <div class="p-4 rounded-lg bg-slate-100 dark:bg-slate-800">
                      <strong class="block text-emerald-600 mb-1">Mining</strong>
                      <span class="text-sm">Income at fair market value when mined.</span>
                  </div>
                  <div class="p-4 rounded-lg bg-slate-100 dark:bg-slate-800">
                      <strong class="block text-emerald-600 mb-1">Staking</strong>
                      <span class="text-sm">Rewards are taxed as income when received.</span>
                  </div>
                  <div class="p-4 rounded-lg bg-slate-100 dark:bg-slate-800">
                      <strong class="block text-emerald-600 mb-1">Airdrops</strong>
                      <span class="text-sm">Taxed as income based on value at receipt.</span>
                  </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Tax Loss Harvesting</h3>
              <p>If you have coins that are down in value, you can sell them to realize a capital loss. This loss can be used to offset your capital gains from other winning trades, lowering your overall tax bill. If your losses exceed your gains, you can deduct up to <strong>$3,000</strong> against your ordinary income per year, carrying forward any remaining losses to future years.</p>
            </section>

            <section class="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold mb-4 text-white">The "Wash Sale" Rule Warning</h3>
              <p class="text-slate-300 mb-4">In stocks, the "Wash Sale" Rule prevents you from selling a security at a loss and immediately buying it back within 30 days to claim the tax deduction. Historically, crypto has been exempt from this rule, allowing investors to sell Bitcoin, claim the loss, and buy it back minutes later.</p>
              <p class="text-emerald-400 font-bold mb-0">However, legislative proposals aim to close this loophole. Always consult a CPA to check if the Wash Sale Rule applies to crypto for the 2026 tax year before attempting this strategy.</p>
            </section>
          </div>
        `,
      },
      {
        id: "student-loan-pslf",
        name: "Student Loan PSLF & Save Plan Adjuster",
        description:
          "Navigate forgiveness rules and adjust for recent policy changes.",
        href: "/tax-compliance/student-loan-pslf",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The SAVE Plan: A Revolution in Student Debt</h2>
              <p>The "Saving on A Valuable Education" (SAVE) Plan represents the most significant overhaul of the federal student loan repayment system in decades. Replacing the Revised Pay As You Earn (REPAYE) plan, SAVE was designed to prevent balances from ballooning due to runaway interest and to offer the lowest monthly payments of any Income-Driven Repayment (IDR) plan in history.</p>
              <p>For millions of borrowers, especially those pursuing Public Service Loan Forgiveness (PSLF), switching to SAVE is not just a good idea—it is a financial necessity. This guide breaks down the complex mechanics of the plan and how it interacts with forgiveness programs.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                    <h3 class="text-xl font-bold text-emerald-900 dark:text-emerald-100 mb-3">The Interest Subsidy: Ending Negative Amortization</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        Historically, the biggest trap of IDR plans was "negative amortization." A borrower might have a $50 monthly payment based on their low income, but their loan accrued $200 in interest every month. The remaining $150 was added to the principal, causing the loan balance to grow even while the borrower made on-time payments.
                        <br/><br/>
                        <strong>Under SAVE, this is eliminated.</strong> If your calculated payment is not enough to cover the accrued interest, the government pays 100% of the remaining interest. Your loan balance will never grow as long as you make your scheduled payments.
                    </p>
                </div>
                <div class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                    <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">The Poverty Exclusion: Keeping Cash in Your Pocket</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        SAVE increases the income exemption from 150% to <strong>225% of the federal poverty guideline</strong>. This effectively shields a larger portion of your income from being used to calculate your monthly payment.
                        <br/><br/>
                        For a single borrower in 2024/2025, if you earn roughly $32,800 or less, your monthly payment is <strong>$0</strong>. Crucially, these $0 "payments" still count toward the 120 payments needed for PSLF forgiveness.
                    </p>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Strategic Filing: Married Filing Separately (MFS)</h3>
              <p>One of the most powerful strategies for married borrowers under the SAVE plan involves tax filing status. Under the old REPAYE plan, your spouse's income was <em>always</em> counted toward your monthly payment, regardless of how you filed taxes.</p>
              <p><strong>Under SAVE, this has changed.</strong> If you file taxes as "Married Filing Separately" (MFS), the Department of Education will <strong>exclude your spouse's income</strong> from your payment calculation. This is a game-changer for households where one spouse has high income but no student loans, and the other spouse has significant debt and works in public service.</p>
              <div class="bg-slate-100 dark:bg-slate-800 p-6 rounded-xl mt-4">
                  <h4 class="font-bold text-slate-900 dark:text-white mb-2">Example Scenario:</h4>
                  <ul class="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      <li><strong>Spouse A (You):</strong> Earns $50,000, owes $100,000, works for non-profit (PSLF eligible).</li>
                      <li><strong>Spouse B:</strong> Earns $150,000, has no loans.</li>
                      <li><strong>Joint Filing:</strong> Payment based on $200,000 income -> High payment (~$1,000/mo).</li>
                      <li><strong>Separate Filing:</strong> Payment based on $50,000 income -> Low payment (~$143/mo).</li>
                  </ul>
                  <p class="text-xs text-slate-500 mt-4 italic">Note: Filing separately often results in a higher total tax bill (loss of certain deductions). You must calculate if the student loan savings outweigh the increased tax liability.</p>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Public Service Loan Forgiveness (PSLF): The Holy Grail</h3>
              <p>PSLF is designed to encourage individuals to enter and continue to work full-time in public service jobs. After making 120 qualifying payments (10 years), the remaining balance on your Direct Loans is forgiven tax-free.</p>
              
              <h4 class="text-lg font-bold text-emerald-700 dark:text-emerald-400 mt-6 mb-2">Who Qualifies?</h4>
              <p>It's not about <em>what</em> you do, but <em>who</em> you work for. Qualifying employers include:</p>
              <ul class="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300">
                  <li><strong>Government organizations:</strong> Federal, state, local, or tribal levels. This includes military service and public schools.</li>
                  <li><strong>501(c)(3) Non-profits:</strong> Most charitable non-profits qualify.</li>
                  <li><strong>Other Non-profits:</strong> Some non-501(c)(3) organizations qualify if they provide qualifying public services (e.g., emergency management, public safety, public health).</li>
              </ul>
              
              <h4 class="text-lg font-bold text-emerald-700 dark:text-emerald-400 mt-6 mb-2">Common Pitfalls to Avoid</h4>
              <ul class="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300">
                  <li><strong>Wrong Loan Type:</strong> Only Direct Loans qualify. FFEL and Perkins loans do not, unless consolidated into a Direct Consolidation Loan.</li>
                  <li><strong>Wrong Repayment Plan:</strong> You generally must be on an IDR plan (SAVE, PAYE, IBR, or ICR). The Standard 10-Year plan counts, but paying on it means you'll pay off the loan fully in 10 years, leaving nothing to forgive.</li>
                  <li><strong>Missing Employment Certification:</strong> You should submit the PSLF Employment Certification Form (ECF) annually to ensure your payments are being counted correctly.</li>
              </ul>
            </section>

            <section class="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">Recertification: The Annual Ritual</h3>
              <p class="text-slate-300 mb-4">Income-Driven Repayment plans are not "set it and forget it." You must recertify your income and family size every single year. The Department of Education usually notifies you when it's time.</p>
              <p class="text-slate-300 mb-0"><strong class="text-emerald-400">Pro Tip:</strong> You can use your tax return from up to two years ago if you haven't filed the most recent one yet. If your income has dropped significantly since your last tax return (e.g., job loss), you can submit "Alternative Documentation of Income" (like pay stubs) to lower your payment immediately.</p>
            </section>
          </div>
        `,
      },
    ],
  },
  {
    id: "lifestyle",
    name: "Lifestyle Finance",
    description:
      "Smart spending decisions based on financial rules, not just math.",
    calculators: [
      {
        id: "car-affordability",
        name: "Can I Afford This Car? (20/4/10 Rule)",
        description:
          "Determine affordability using the 20% down, 4-year term, 10% income rule.",
        href: "/lifestyle/car-affordability",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">Mastering Car Affordability: The 20/4/10 Rule</h2>
              <p>For most Americans, a vehicle is the second most expensive purchase they will ever make, trailing only their home. Unlike a home, however, a car is a depreciating asset—it loses value every single day. Despite this, the average car loan term has crept up to nearly 72 months (6 years), with many buyers opting for 84 or even 96-month loans to lower their monthly payments.</p>
              <p>This trend is financially dangerous. Long loans keep you "underwater" (owing more than the car is worth) for years and drastically increase the total interest paid. To combat this, financial experts recommend the <strong>20/4/10 Rule</strong>.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">1. 20% Down Payment</h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400">
                        <strong>The Goal:</strong> Put at least 20% of the car's price down in cash (or trade-in equity).
                    </p>
                    <p class="text-sm text-slate-600 dark:text-slate-400 mt-2">
                        <strong>The Why:</strong> New cars lose ~20% of their value in the first year alone. If you put 0% down, you immediately have negative equity. If you total the car, insurance might not cover the full loan balance unless you have GAP insurance. 20% down protects you from being underwater.
                    </p>
                </div>
                <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">2. 4-Year Term Limit</h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400">
                        <strong>The Goal:</strong> Finance the car for no more than 4 years (48 months).
                    </p>
                    <p class="text-sm text-slate-600 dark:text-slate-400 mt-2">
                        <strong>The Why:</strong> Car loans are not like mortgages. The asset is depreciating rapidly. Stretching a loan to 6 or 7 years means you are paying interest on an asset that might be worthless by the time you own it. It also prevents you from saving for your next car.
                    </p>
                </div>
                <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">3. 10% of Income</h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400">
                        <strong>The Goal:</strong> Total monthly transportation costs should stay under 10% of gross income.
                    </p>
                    <p class="text-sm text-slate-600 dark:text-slate-400 mt-2">
                        <strong>The Why:</strong> This includes the loan payment, insurance, gas, and maintenance. Many people only look at the loan payment, forgetting that insurance for a new car can be $200+ per month. Keeping this under 10% ensures you have room for housing, savings, and life.
                    </p>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Total Cost of Ownership (TCO)</h3>
              <p>When analyzing car affordability, you must look beyond the sticker price. The "True Cost to Own" includes fuel, insurance, maintenance, repairs, and depreciation. Luxury brands (BMW, Mercedes) often have steep depreciation curves and expensive maintenance schedules compared to brands like Toyota or Honda.</p>
              <p>Before buying, call your insurance agent to get a quote for the specific VIN or model. A "manageable" $500 car payment becomes a burden when paired with a $250 insurance premium and $300 in gas.</p>
            </section>

            <section class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Used vs. New: The "Sweet Spot"</h3>
              <p>Financial optimization suggests buying a used car that is <strong>2 to 3 years old</strong>. By this point, the original owner has absorbed the steepest part of the depreciation curve (often 30-40% of the value), but the car is still modern, safe, and often under factory warranty.</p>
              <p>However, in certain market conditions (like the 2021-2022 chip shortage), used car prices can inflate to match new car prices. Always check the current market spread. If a 2-year-old Honda Civic is only $1,000 cheaper than a brand new one, the financing incentives on the new car (e.g., 0.9% APR) might actually make it the smarter financial choice.</p>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Opportunity Cost of Car Payments</h3>
              <p>Consider the "Opportunity Cost." If you buy a $50,000 car instead of a $25,000 car, that extra $25,000 (plus interest) is money that cannot be invested.</p>
              <p>If you invested that difference ($400/month) into an S&P 500 index fund earning 8% annually, over 10 years you would have nearly <strong>$73,000</strong>. Over 30 years, that single car decision could cost you over <strong>$550,000</strong> in retirement wealth. Drive a modest car, and let your investments drive a luxury life later.</p>
            </section>
          </div>
        `,
      },
      {
        id: "inflation-impact",
        name: "Inflation & Purchasing Power",
        description:
          "Calculate how much your money will be worth in 10, 20, or 30 years.",
        href: "/lifestyle/inflation-impact",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">Understanding Inflation: The Silent Tax on Wealth</h2>
              <p>Inflation is often described as the rate at which the general level of prices for goods and services is rising. But a more practical definition for your wallet is: <strong>Inflation is the rate at which your money loses value.</strong></p>
              <p>It is often called the "Silent Tax" because unlike income tax or sales tax, you don't see it leaving your bank account. You still have $100, but that $100 simply buys less milk, gas, and housing than it did a year ago. Over long periods, even "low" inflation of 2-3% can devastate the purchasing power of cash savings.</p>
            </section>
            
            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Rule of 72 and Inflation</h3>
              <p>The "Rule of 72" is a mental math shortcut usually used to calculate investment doubling time, but it works for inflation too. By dividing 72 by the inflation rate, you can estimate how many years it will take for your money to lose <strong>half</strong> its value.</p>
              <ul class="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300">
                <li>At <strong>3% inflation</strong>: Your money loses half its value in 24 years (72 / 3).</li>
                <li>At <strong>6% inflation</strong>: Your money loses half its value in just 12 years.</li>
                <li>At <strong>9% inflation</strong>: Purchasing power is halved in only 8 years.</li>
              </ul>
            </section>
            
            <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                <h3 class="text-2xl font-serif font-bold text-emerald-900 dark:text-emerald-100 mb-4">Strategies to Hedge Against Inflation</h3>
                <div class="space-y-6">
                    <div>
                        <h4 class="font-bold text-emerald-800 dark:text-emerald-300">1. Invest in Equities (Stocks)</h4>
                        <p class="text-sm text-emerald-900/80 dark:text-emerald-100/80">Historically, the stock market returns 7-10% annually after inflation. Companies can raise prices to match inflation, protecting their profit margins and your investment.</p>
                    </div>
                    <div>
                        <h4 class="font-bold text-emerald-800 dark:text-emerald-300">2. Real Estate</h4>
                        <p class="text-sm text-emerald-900/80 dark:text-emerald-100/80">Real estate is a tangible asset that tends to appreciate with inflation. Furthermore, if you own rental property, you can raise rents over time to match rising costs, creating an inflation-indexed income stream.</p>
                    </div>
                    <div>
                        <h4 class="font-bold text-emerald-800 dark:text-emerald-300">3. Series I Savings Bonds</h4>
                        <p class="text-sm text-emerald-900/80 dark:text-emerald-100/80">Issued by the US Treasury, "I Bonds" have an interest rate that is combined with a fixed rate and an inflation rate (CPI). They are designed specifically to never lose value in real terms.</p>
                    </div>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Nominal vs. Real Returns</h3>
              <p>When evaluating any investment, you must distinguish between "Nominal" and "Real" returns.</p>
              <p><strong>Nominal Return:</strong> The number you see on the screen. (e.g., "My savings account pays 4% interest!")</p>
              <p><strong>Real Return:</strong> Nominal Return minus Inflation. (e.g., If inflation is 5%, your 4% savings account actually has a <strong>-1% Real Return</strong>).</p>
              <p>Wealth is only built when you achieve a positive Real Return. Keeping cash in a 0.01% checking account during 3% inflation guarantees you become 3% poorer every year.</p>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Hyperinflation vs. Deflation</h3>
              <p>While inflation is the norm, extremes exist. <strong>Hyperinflation</strong> (like Zimbabwe or Venezuela) occurs when confidence in a currency collapses, and prices double in days. <strong>Deflation</strong> is the opposite—prices fall. While cheaper goods sound nice, deflation can be economically catastrophic, causing businesses to close and unemployment to spike because consumers delay purchases waiting for lower prices.</p>
              <p>Central banks (like the Federal Reserve) typically target a "Goldilocks" inflation rate of <strong>2%</strong>—enough to encourage spending and investment, but low enough to be predictable.</p>
            </section>
          </div>
        `,
      },
    ],
  },
];

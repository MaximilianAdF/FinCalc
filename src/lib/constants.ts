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
    id: "investing",
    name: "Investing & Wealth",
    description: "Grow your net worth with compound interest and smart allocation.",
    calculators: [
        {
            id: "compound-interest",
            name: "Compound Interest Explorer",
            description: "Visualize how your money grows over time with the power of compounding.",
            href: "/investing/compound-interest",
            content: `
              <div class="space-y-12">
                <section>
                  <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The Eighth Wonder of the World: A Deep Dive into Compound Interest</h2>
                  <p>Albert Einstein famously called compound interest the "eighth wonder of the world," stating that "he who understands it, earns it; he who doesn't, pays it." While this quote is often repeated on finance blogs and Instagram captions, the profound mathematical truth behind it is frequently glossed over. Understanding compound interest isn't just about knowing a definition; it's about internalizing a force that is arguably the most powerful wealth-building tool available to the average person.</p>
                  <p>At its core, compound interest is the cycle of earning "interest on your interest." It sounds simple, but the implications are staggering. In a simple interest environment, if you invest $100 at 10%, you earn $10 every year forever. Your money grows linearly: $110, $120, $130. In a compound interest environment, that growth is exponential. In the first year, you earn $10 (total $110). In the second year, you earn 10% on $110, which is $11 (total $121). In the third year, you earn $12.10. By year 30, that same 10% rate is generating massive annual returns on a principal base that has grown largely on its own momentum.</p>
                </section>

                <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                    <h3 class="text-2xl font-serif font-bold text-emerald-900 dark:text-emerald-100 mb-4">The "Penny Doubled" Analogy</h3>
                    <p class="text-slate-700 dark:text-slate-300 mb-4">To truly grasp the explosive nature of geometric progression, consider this classic riddle: Would you rather have $1 million cash right now, or a single penny that doubles in value every day for 30 days?</p>
                    <p class="text-slate-700 dark:text-slate-300 mb-4">Most people's intuition screams for the million dollars. A penny is worthless, right? Let's watch the math play out:</p>
                    <ul class="list-disc pl-5 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
                        <li><strong>Day 1:</strong> $0.01</li>
                        <li><strong>Day 5:</strong> $0.16 (Still unimpressive)</li>
                        <li><strong>Day 10:</strong> $5.12 (You are regretting your choice)</li>
                        <li><strong>Day 20:</strong> $5,242.88 (Getting better, but still far from a million)</li>
                        <li><strong>Day 29:</strong> $2,684,354.56</li>
                        <li><strong>Day 30:</strong> $5,368,709.12</li>
                    </ul>
                    <p class="text-slate-700 dark:text-slate-300 font-medium">By choosing the penny, you end up with over $5.3 million—five times more than the lump sum. The lesson? The magic happens at the <em>end</em>. This is why patience is the most difficult but necessary skill in investing. The first 10 years often feel like a grind, but the last 10 years are where generational wealth is created.</p>
                </div>

                <section>
                    <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Three Levers of Wealth</h3>
                    <p>When you strip away the noise of stock tickers, crypto charts, and economic forecasts, there are mathematically only three variables you can control in the wealth equation:</p>
                    
                    <div class="space-y-6 mt-6">
                        <div class="border-l-4 border-slate-300 pl-6">
                            <h4 class="font-bold text-slate-900 dark:text-white text-lg">1. Time (N)</h4>
                            <p class="text-slate-600 dark:text-slate-400 mt-1">This is the most powerful lever. Due to the exponential nature of compounding, a dollar invested at age 20 is worth significantly more than a dollar invested at age 40. This is why "start early" is the most common piece of financial advice. It is not a cliché; it is a mathematical imperative. Even if you can only save $50 a month, starting 5 years earlier can result in tens of thousands of dollars more in retirement.</p>
                        </div>
                        <div class="border-l-4 border-slate-300 pl-6">
                            <h4 class="font-bold text-slate-900 dark:text-white text-lg">2. Contributions (PMT)</h4>
                            <p class="text-slate-600 dark:text-slate-400 mt-1">This is your savings rate. How much of your monthly income do you keep? While you cannot force the stock market to give you 10% returns every year, you <em>can</em> control your spending and saving habits. In the early stages of wealth building (the first $100k), your savings rate matters far more than your investment returns. Increasing your savings rate from 10% to 20% cuts your working career by years.</p>
                        </div>
                        <div class="border-l-4 border-slate-300 pl-6">
                            <h4 class="font-bold text-slate-900 dark:text-white text-lg">3. Rate of Return (R)</h4>
                            <p class="text-slate-600 dark:text-slate-400 mt-1">This is the "velocity" of your money. While you can't control the market, your asset allocation determines your long-term average. Keeping money in a savings account earning 0.5% guarantees you will lose wealth to inflation. Investing in a diversified portfolio of equities has historically returned ~10% nominally (7% inflation-adjusted). Managing fees is also critical here; a 2% fee on a mutual fund can erode 40% of your total wealth over a lifetime.</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Tale of Saver Sam vs. Late Larry</h3>
                    <p>To illustrate the cost of waiting, let's look at two hypothetical investors.</p>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 mb-6">
                        <div class="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-xl border border-blue-100 dark:border-blue-800">
                            <h4 class="font-bold text-blue-900 dark:text-blue-100 mb-2">Saver Sam</h4>
                            <ul class="text-sm text-slate-700 dark:text-slate-300 space-y-1">
                                <li>Starts investing at <strong>Age 25</strong>.</li>
                                <li>Invests $500/month for <strong>10 years</strong>.</li>
                                <li><strong>Stops</strong> contributing completely at Age 35.</li>
                                <li>Total Invested: <strong>$60,000</strong>.</li>
                            </ul>
                        </div>
                        <div class="bg-red-50 dark:bg-red-900/10 p-6 rounded-xl border border-red-100 dark:border-red-800">
                            <h4 class="font-bold text-red-900 dark:text-red-100 mb-2">Late Larry</h4>
                            <ul class="text-sm text-slate-700 dark:text-slate-300 space-y-1">
                                <li>Starts investing at <strong>Age 35</strong>.</li>
                                <li>Invests $500/month for <strong>30 years</strong> until age 65.</li>
                                <li>Never stops contributing.</li>
                                <li>Total Invested: <strong>$180,000</strong>.</li>
                            </ul>
                        </div>
                    </div>
                    <p><strong>The Result at Age 65 (assuming 8% return):</strong></p>
                    <p>Despite investing <em>three times more money</em> ($180k vs $60k), Late Larry ends up with <strong>less money</strong> than Saver Sam. Sam's money had 10 extra years to compound, and that head start was insurmountable. This is the "Cost of Waiting." Every year you delay investing requires you to save exponentially more later to catch up.</p>
                </section>

                <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
                    <h3 class="text-2xl font-serif font-bold text-white mb-4">The Rule of 72: Mental Math for Investors</h3>
                    <p class="text-slate-300 mb-4">You don't need a complex calculator to estimate your growth. The "Rule of 72" is a simple shortcut to determine how long it takes for an investment to double at a fixed annual rate of interest.</p>
                    <div class="p-4 bg-white/10 rounded-lg border border-white/20 mb-6">
                        <code class="text-xl font-mono text-emerald-300">72 / Interest Rate = Years to Double</code>
                    </div>
                    <ul class="list-disc pl-6 space-y-3 text-slate-300">
                        <li>At <strong>1%</strong> (High-Yield Savings), your money doubles in <strong>72 years</strong>. (You'll likely be dead).</li>
                        <li>At <strong>7%</strong> (Stock Market Inflation-Adjusted Avg), your money doubles every <strong>10.2 years</strong>.</li>
                        <li>At <strong>10%</strong> (S&P 500 Nominal Avg), your money doubles every <strong>7.2 years</strong>.</li>
                        <li>At <strong>20%</strong> (Great Investor / Risky Assets), your money doubles every <strong>3.6 years</strong>.</li>
                    </ul>
                    <p class="mt-4 text-sm text-slate-400"><em>Note: This rule applies to debt too! Credit card debt at 24% doubles what you owe in just 3 years if left unchecked.</em></p>
                </section>

                <section>
                    <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Invisible Enemies: Inflation and Taxes</h3>
                    <p>While compound interest is the engine of wealth, there are two headwinds constantly pushing against you: Inflation and Taxes.</p>
                    
                    <h4 class="font-bold text-slate-900 dark:text-slate-100 mt-4 mb-2">1. Inflation: The Purchasing Power Erosion</h4>
                    <p>A million dollars in 30 years will not buy what a million dollars buys today. Assuming 3% average inflation, $1,000,000 in 30 years will have the purchasing power of roughly $411,000 today. When using this calculator, it is often wise to subtract inflation from your expected return rate (e.g., use 7% instead of 10%) to see your growth in "today's dollars."</p>

                    <h4 class="font-bold text-slate-900 dark:text-slate-100 mt-4 mb-2">2. Taxes: The Drag on Compounding</h4>
                    <p>If you invest in a standard brokerage account, you pay taxes on dividends and interest every year, even if you reinvest them. This "tax drag" reduces your effective compounding rate. This is why vehicles like 401(k)s, IRAs, and HSAs are vital. They provide a tax shelter that allows your money to compound friction-free. Over 30 years, the difference between a tax-free account and a taxable account can be hundreds of thousands of dollars.</p>
                </section>
              </div>
            `
        }
    ]
  },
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
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The "Front-Loaded" Retirement: Understanding Coast FIRE</h2>
              <p>Most people save for retirement linearly: they save 10% of their paycheck every month from age 22 to age 65. <strong>Coast FIRE</strong> turns this model on its head. It is based on the mathematical power of <em>front-loading</em> your investments.</p>
              <p>The concept is simple: There exists a specific net worth number (your "Coast Number") where your portfolio has enough momentum to grow into your full retirement goal <em>without you adding another penny</em>. Once you hit this number, you have "coasted." You don't need to retire yet, but you no longer need to save for retirement. This effectively gives you a 20-50% raise for the rest of your working life.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-blue-50 dark:bg-blue-900/10 p-8 rounded-2xl border border-blue-100 dark:border-blue-800">
                    <h3 class="text-2xl font-serif font-bold text-blue-900 dark:text-blue-100 mb-4">The Power of Time</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                        Compound interest favors the early bird. A dollar invested at age 20 is worth roughly <strong>10x</strong> more at age 60 than a dollar invested at age 50.
                    </p>
                    <div class="bg-white dark:bg-blue-900/30 p-4 rounded-xl border border-blue-100 dark:border-blue-800">
                        <h4 class="font-bold text-blue-800 dark:text-blue-300 text-sm mb-2">Example</h4>
                        <p class="text-xs text-slate-600 dark:text-slate-400">
                            If you invest <strong>$100,000</strong> at age 30 and never save again, at a 7% return, it will grow to <strong>$761,000</strong> by age 60.
                            <br/><br/>
                            If you wait until age 50 to start, you would need to save <strong>$5,000/month</strong> for 10 years to reach that same number.
                        </p>
                    </div>
                </div>

                <div class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Coast vs. Traditional FIRE</h3>
                  <p class="mb-4 text-sm text-slate-700 dark:text-slate-300">
                    Traditional FIRE is about racing to the finish line as fast as possible to quit working entirely. Coast FIRE is about <strong>slowing down</strong> once you've built a safety net.
                  </p>
                  <ul class="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li><strong>Traditional FIRE:</strong> High Savings Rate (50%+) until net worth = 25x expenses.</li>
                    <li><strong>Coast FIRE:</strong> High Savings Rate only until net worth = Coast Number. Then, Savings Rate drops to 0%.</li>
                  </ul>
                  <p class="text-sm text-slate-700 dark:text-slate-300 mt-4 font-medium">
                    Coast FIRE allows you to spend 100% of your paycheck on life <em>today</em>—travel, hobbies, or working a lower-paying "passion job."
                  </p>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The "Coast FIRE" Lifestyle</h3>
              <p>Reaching Coast FIRE doesn't mean you stop working; it means you stop <em>working for the future</em>. This shift changes your relationship with your career.</p>
              
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                  <div class="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
                      <div class="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mb-4 text-emerald-600">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.66 2.65.66 3.82 0l.879-.659m-2.275 4.286c.094.045.196.082.302.112.57.166 1.157.2 1.738.1 1.562-.26 2.778-1.467 3.327-2.906.19-.49.338-.996.44-1.516.175-.865.247-1.75.215-2.637-.06-1.57-.635-3.055-1.626-4.218C14.757 5.12 13.433 4 12 4s-2.757 1.12-3.879 2.378c-.991 1.163-1.566 2.648-1.626 4.218-.032.887.04 1.772.215 2.637.102.52.25 1.026.44 1.516.549 1.439 1.765 2.646 3.327 2.906.106-.03.208-.067.302-.112z" /></svg>
                      </div>
                      <h4 class="font-bold text-slate-900 dark:text-white mb-2">Career Risk Taking</h4>
                      <p class="text-xs text-slate-600 dark:text-slate-400">
                        Since you don't need to save, you can take a pay cut to join a startup, start your own business, or switch to a non-profit. The pressure to maximize income disappears.
                      </p>
                  </div>
                  <div class="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
                      <div class="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mb-4 text-purple-600">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>
                      </div>
                      <h4 class="font-bold text-slate-900 dark:text-white mb-2">Lifestyle Inflation</h4>
                      <p class="text-xs text-slate-600 dark:text-slate-400">
                        Usually "lifestyle creep" is bad. In Coast FIRE, it's allowed. You can upgrade your car or take nicer vacations using the money that <em>used</em> to go into your 401(k).
                      </p>
                  </div>
                  <div class="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
                      <div class="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mb-4 text-amber-600">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      </div>
                      <h4 class="font-bold text-slate-900 dark:text-white mb-2">Sabbaticals</h4>
                      <p class="text-xs text-slate-600 dark:text-slate-400">
                        Because your retirement is secure, you can afford to take 6-12 months off work. While you aren't contributing during that time, your nest egg keeps growing in the background.
                      </p>
                  </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Danger of "Drifting"</h3>
              <p>The math of Coast FIRE relies heavily on <strong>assumptions</strong>. You are assuming a certain rate of return (e.g., 7% real) for 20-30 years. If the market underperforms (e.g., returns only 4%), your Coast Number won't grow enough to cover your retirement.</p>
              <p><strong>The Fix:</strong> Coast FIRE is not a "set it and forget it" strategy. You must re-evaluate annually. If the market has a bad decade, you may need to resume contributing or delay retirement by a few years. However, having a large base invested early gives you more flexibility to adjust than someone starting from zero.</p>
            </section>

            <div class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800 relative overflow-hidden">
              <div class="relative z-10">
                  <h3 class="text-2xl font-serif font-bold text-white mb-4">The "Rule of 72" Shortcut</h3>
                  <p class="text-slate-300 mb-4">Want to do the math in your head? The Rule of 72 states that you divide 72 by your interest rate to see how many years it takes for your money to double.</p>
                  <ul class="list-disc pl-5 space-y-2 text-slate-300 mb-4">
                    <li>At <strong>7%</strong> return, money doubles every ~10 years.</li>
                    <li>At <strong>10%</strong> return, money doubles every ~7 years.</li>
                  </ul>
                  <p class="text-slate-300 mb-0">If you are 30 and want to retire at 60 (30 years), your money has time to double <strong>3 times</strong> (at 7%). That means $100k becomes $200k, then $400k, then $800k. If you need $800k to retire, your Coast Number at age 30 is just $100k.</p>
              </div>
            </div>
          </div>
        `
      },
      {
        id: "barista-flamingo-fire",
        name: "Barista & Flamingo FIRE Estimator",
        description:
          "Calculate the nest egg needed to switch to a part-time, low-stress job.",
        href: "/fire-suite/barista-flamingo-fire",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">Escaping the Binary: Why Retirement Isn't All or Nothing</h2>
              <p>For decades, retirement was viewed as a binary switch: You are either working 40+ hours a week, or you are completely retired playing golf. The FIRE (Financial Independence, Retire Early) movement initially accelerated this, pushing people to save aggressively so they could flip that switch at age 35 or 40.</p>
              <p>But a new wave of thinking has emerged. <strong>Barista FIRE</strong> and <strong>Flamingo FIRE</strong> challenge the idea that you need to hate your life for 10 years to buy freedom. Instead, they offer a "Middle Way"—a strategy to downshift into a life you enjoy <em>now</em>, rather than delaying gratification for a future that isn't guaranteed.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-amber-50 dark:bg-amber-900/10 p-8 rounded-2xl border border-amber-100 dark:border-amber-800">
                    <h3 class="text-2xl font-serif font-bold text-amber-900 dark:text-amber-100 mb-4">What is Barista FIRE?</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                        Barista FIRE is the act of saving enough money so that your portfolio returns can subsidize your living expenses, allowing you to leave your high-stress career for a lower-paying, lower-stress job (like being a barista).
                    </p>
                    <div class="bg-white dark:bg-amber-900/30 p-4 rounded-xl border border-amber-100 dark:border-amber-800">
                        <h4 class="font-bold text-amber-800 dark:text-amber-300 text-sm mb-2">The Math</h4>
                        <p class="text-xs text-slate-600 dark:text-slate-400">
                            If you spend <strong>$60,000/yr</strong> and your "fun job" pays <strong>$30,000/yr</strong>, your portfolio only needs to cover the remaining $30,000.
                            <br/><br/>
                            Instead of needing $1.5M (Traditional FIRE), you only need <strong>$750k</strong> (Barista FIRE). This cuts your working career in half.
                        </p>
                    </div>
                </div>

                <div class="bg-pink-50 dark:bg-pink-900/10 p-8 rounded-2xl border border-pink-100 dark:border-pink-800">
                  <h3 class="text-2xl font-serif font-bold text-pink-900 dark:text-pink-100 mb-4">What is Flamingo FIRE?</h3>
                  <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                    Flamingo FIRE is a specific variation of Coast FIRE. The goal is to save <strong>half</strong> of your traditional FIRE number (Accumulation Phase), and then "semi-retire" while that money doubles in the background (Coast Phase).
                  </p>
                  <div class="bg-white dark:bg-pink-900/30 p-4 rounded-xl border border-pink-100 dark:border-pink-800">
                        <h4 class="font-bold text-pink-800 dark:text-pink-300 text-sm mb-2">The Math</h4>
                        <p class="text-xs text-slate-600 dark:text-slate-400">
                            If your goal is $1.5M, you sprint until you reach <strong>$750,000</strong>.
                            <br/><br/>
                            Then, you stop saving entirely. You work just enough to cover your bills. Assuming a 7% return, your $750k will double to $1.5M in roughly <strong>10 years</strong> without you adding another penny.
                        </p>
                    </div>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The "Boring Middle" Problem</h3>
              <p>The journey to Financial Independence is often described as a U-curve of excitement. The beginning is exciting (discovering FIRE, cutting expenses). The end is exciting (quitting your job). But the middle—years 5 through 12 of accumulation—is a grind. This is where most people quit.</p>
              <p>Flamingo and Barista FIRE solve this psychological hurdle. By setting a closer, more attainable finish line (50% of the goal), you maintain motivation. Once you hit that number, you get an immediate reward: <strong>Time</strong>. You don't have to wait until you are 50 to start living; you can start working part-time at 35.</p>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">Strategy Comparison: Which One Fits You?</h3>
              <div class="overflow-x-auto">
                  <table class="w-full text-sm text-left border-collapse">
                      <thead class="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800">
                          <tr>
                              <th class="px-6 py-3 border-b dark:border-slate-700">Strategy</th>
                              <th class="px-6 py-3 border-b dark:border-slate-700">Portfolio Goal</th>
                              <th class="px-6 py-3 border-b dark:border-slate-700">Work Requirement</th>
                              <th class="px-6 py-3 border-b dark:border-slate-700">Risk Profile</th>
                          </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                          <tr class="bg-white dark:bg-slate-900">
                              <td class="px-6 py-4 font-bold text-slate-900 dark:text-white">Traditional FIRE</td>
                              <td class="px-6 py-4">25x Annual Expenses</td>
                              <td class="px-6 py-4">Zero (Optional)</td>
                              <td class="px-6 py-4 text-emerald-600 font-bold">Lowest</td>
                          </tr>
                          <tr class="bg-amber-50 dark:bg-amber-900/10">
                              <td class="px-6 py-4 font-bold text-amber-900 dark:text-amber-100">Barista FIRE</td>
                              <td class="px-6 py-4">12x - 15x Expenses</td>
                              <td class="px-6 py-4">Part-Time (Forever)</td>
                              <td class="px-6 py-4 text-amber-600 font-bold">Moderate</td>
                          </tr>
                          <tr class="bg-pink-50 dark:bg-pink-900/10">
                              <td class="px-6 py-4 font-bold text-pink-900 dark:text-pink-100">Flamingo FIRE</td>
                              <td class="px-6 py-4">12.5x Expenses</td>
                              <td class="px-6 py-4">Part-Time (10-15 Years)</td>
                              <td class="px-6 py-4 text-pink-600 font-bold">Low/Moderate</td>
                          </tr>
                      </tbody>
                  </table>
              </div>
            </section>

            <section class="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800 relative overflow-hidden">
              <div class="relative z-10">
                  <h3 class="text-2xl font-serif font-bold text-white mb-4">The "Health Insurance" Factor</h3>
                  <p class="text-slate-300 mb-4">In the United States, one of the biggest expenses for early retirees is private health insurance, which can cost a family $20,000+ per year. This is where the "Barista" in Barista FIRE originated.</p>
                  <p class="text-slate-300 mb-0">Large corporations like Starbucks, Costco, and Lowe's are famous for offering health insurance benefits to part-time employees (often working as few as 20 hours/week). By taking one of these jobs, you don't just earn a paycheck—you effectively "earn" an extra $20k in benefits, drastically lowering your FIRE number.</p>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Sequence of Returns Risk (SORR)</h3>
              <p>Retiring early is risky because of <strong>Sequence of Returns Risk</strong>: the danger that the stock market crashes right after you quit your job. If you have to sell stocks while they are down to pay for groceries, you deplete your portfolio permanently.</p>
              <p>Barista and Flamingo FIRE are powerful hedges against SORR. Because you are still earning active income to cover your bills, you aren't forced to sell stocks during a downturn. You can leave your portfolio untouched, allowing it to recover. This flexibility makes a 50% FI number safer than a 100% FI number in many volatility scenarios.</p>
            </section>

            <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                <h3 class="text-2xl font-serif font-bold text-emerald-900 dark:text-emerald-100 mb-4">How to Execute This Strategy</h3>
                <div class="space-y-6">
                    <div>
                        <h4 class="font-bold text-emerald-800 dark:text-emerald-300">Step 1: The Sprint</h4>
                        <p class="text-sm text-slate-700 dark:text-slate-300 mt-1">Optimize your life for maximum savings. Cut expenses, earn more, and invest aggressively. This is the "hard" part, but it only lasts 5-8 years instead of 20.</p>
                    </div>
                    <div>
                        <h4 class="font-bold text-emerald-800 dark:text-emerald-300">Step 2: The Transition</h4>
                        <p class="text-sm text-slate-700 dark:text-slate-300 mt-1">Once you hit your Flamingo number (12.5x expenses), negotiate a part-time arrangement with your current employer, freelance, or switch careers entirely to something you enjoy.</p>
                    </div>
                    <div>
                        <h4 class="font-bold text-emerald-800 dark:text-emerald-300">Step 3: The Coast</h4>
                        <p class="text-sm text-slate-700 dark:text-slate-300 mt-1">Enjoy your life. Work 20-30 hours a week. Let compound interest do the heavy lifting. In a decade, you will likely wake up to realize you are fully Financially Independent.</p>
                    </div>
                </div>
            </div>
          </div>
        `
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
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The Price Tag of Real Estate: Understanding Cap Rate</h2>
              <p>In the residential world, we value homes by comparing them to their neighbors ("The house next door sold for $500k, so mine is worth $500k"). In the commercial and investment world, this method fails. A 10-unit apartment building isn't worth what the building next door is worth—it is worth what it <strong>produces</strong>.</p>
              <p>The <strong>Capitalization Rate (Cap Rate)</strong> is the universal metric used to price income-producing real estate. It represents the unleveraged (all-cash) return an investment property will generate in one year. Think of it as the "interest rate" you would get if you treated the building like a savings account.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-blue-50 dark:bg-blue-900/10 p-8 rounded-2xl border border-blue-100 dark:border-blue-800">
                    <h3 class="text-2xl font-serif font-bold text-blue-900 dark:text-blue-100 mb-4">The Formula</h3>
                    <div className="bg-white dark:bg-blue-900/30 p-4 rounded-xl border border-blue-100 dark:border-blue-800 text-center mb-4">
                        <code className="text-lg font-bold text-blue-800 dark:text-blue-300">Net Operating Income (NOI) / Current Market Value</code>
                    </div>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        <strong>NOI is King.</strong> Net Operating Income is the revenue left over after all operating expenses (taxes, insurance, maintenance) are paid, but <em>before</em> debt service (mortgage).
                        <br/><br/>
                        If a building generates <strong>$100,000</strong> in NOI and costs <strong>$1,000,000</strong> to buy, the Cap Rate is <strong>10%</strong>.
                    </p>
                </div>

                <div class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Cap Rate vs. Yield</h3>
                  <p class="mb-4 text-sm text-slate-700 dark:text-slate-300">
                    Many investors confuse Cap Rate with Cash-on-Cash Return. They are fundamentally different tools for different jobs.
                  </p>
                  <ul class="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li><strong>Cap Rate:</strong> Measures the quality of the <em>asset</em>. It ignores your specific loan terms. It is the "pure" return.</li>
                    <li><strong>Cash-on-Cash:</strong> Measures the quality of your <em>investment</em>. It heavily relies on your loan terms (leverage).</li>
                  </ul>
                  <p class="text-sm text-slate-700 dark:text-slate-300 mt-4 font-medium">
                    Use Cap Rate to decide <em>what</em> to buy. Use Cash-on-Cash to decide <em>how</em> to buy it.
                  </p>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Cap Rate as a Thermometer for Risk</h3>
              <p>Cap Rates are not just return metrics; they are risk metrics. In finance, higher risk must be compensated with higher reward. Therefore, a high Cap Rate usually implies high risk.</p>
              
              <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                  <div class="p-6 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800 rounded-xl">
                      <h4 class="font-bold text-emerald-800 dark:text-emerald-300 mb-2">3% - 5% (Low Cap)</h4>
                      <p class="text-xs text-slate-600 dark:text-slate-400">
                        <strong>The "Trophy Asset."</strong> A brand new Class A building in downtown Manhattan or Los Angeles. The tenant is Starbucks or McDonald's.
                        <br/><br/>
                        <strong>Risk:</strong> Extremely Low.
                        <br/>
                        <strong>Growth:</strong> High appreciation potential.
                      </p>
                  </div>
                  <div class="p-6 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800 rounded-xl">
                      <h4 class="font-bold text-blue-800 dark:text-blue-300 mb-2">6% - 8% (Mid Cap)</h4>
                      <p class="text-xs text-slate-600 dark:text-slate-400">
                        <strong>The "Workhorse."</strong> A stabilized apartment complex in a growing suburb like Austin or Nashville. Class B property.
                        <br/><br/>
                        <strong>Risk:</strong> Moderate.
                        <br/>
                        <strong>Growth:</strong> Balanced cash flow and appreciation.
                      </p>
                  </div>
                  <div class="p-6 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800 rounded-xl">
                      <h4 class="font-bold text-amber-800 dark:text-amber-300 mb-2">9% - 12%+ (High Cap)</h4>
                      <p class="text-xs text-slate-600 dark:text-slate-400">
                        <strong>The "Cash Cow" (or Value Trap).</strong> An older building in a declining Rust Belt city, or a property with high vacancy issues.
                        <br/><br/>
                        <strong>Risk:</strong> High. Tenant turnover, major repairs.
                        <br/>
                        <strong>Growth:</strong> Low/None. Pure cash flow play.
                      </p>
                  </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Magic Trick: Valuation</h3>
              <p>The most powerful application of Cap Rate is determining value. Because Commercial Real Estate is valued based on income, you can force the value of a property up simply by increasing the income (or decreasing expenses). This is called "Forced Appreciation."</p>
              
              <div class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800 mt-6 relative overflow-hidden">
                <div class="relative z-10">
                    <h4 class="text-xl font-bold text-white mb-4">Example: The $200 Rent Bump</h4>
                    <p class="text-slate-300 mb-4">Imagine you own a 10-unit apartment building. The market Cap Rate in your area is <strong>6%</strong>.</p>
                    <p class="text-slate-300 mb-4">You renovate the units and raise the rent by just <strong>$200/month</strong> per unit. That is $2,000/month total, or <strong>$24,000/year</strong> in extra NOI.</p>
                    <div class="p-4 bg-white/10 rounded-lg border border-white/20">
                        <p class="text-sm font-mono text-emerald-300">Value Increase = Extra NOI / Cap Rate</p>
                        <p class="text-xl font-bold font-mono text-white mt-1">$24,000 / 0.06 = $400,000</p>
                    </div>
                    <p class="text-slate-300 mt-4">
                        By increasing the income, you didn't just make an extra $24k a year; you instantly created <strong>$400,000</strong> in equity wealth. This is why investors chase NOI relentlessly.
                    </p>
                </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The "Expense Stop" Trap</h3>
              <p>A common mistake when calculating Cap Rate is underestimating expenses. Sellers often present a "Pro Forma" Cap Rate that looks attractive (e.g., 8%) because they conveniently forgot to include:</p>
              <ul class="list-disc pl-6 space-y-3 mt-4 text-slate-700 dark:text-slate-300">
                  <li><strong>Vacancy:</strong> Even if it's full now, it won't be forever. Always underwrite 5-8% vacancy.</li>
                  <li><strong>Management Fees:</strong> "I manage it myself!" says the seller. That's fine for them, but you should always budget 8-10% for professional management. If you manage it yourself, you should pay yourself that fee.</li>
                  <li><strong>CapEx Reserves:</strong> Roofs leak. HVACs die. Parking lots crack. You must set aside 5-10% of revenue for these "Capital Expenditures," or your true Cap Rate will be much lower than expected.</li>
              </ul>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Interest Rates vs. Cap Rates</h3>
              <p>There is a strong correlation between Federal Reserve interest rates and Cap Rates. They typically move together, though with a lag.</p>
              <p>If you can borrow money from the bank at 7% interest, you would be foolish to buy a building at a 5% Cap Rate (Negative Leverage). You would lose money on every dollar you borrowed. As mortgage rates rise, prices <em>must</em> come down (pushing Cap Rates up) to make the deal make sense for investors.</p>
              <p>This "Spread" between the interest rate and the Cap Rate is a key indicator of market health. Investors typically want a <strong>150-200 basis point spread</strong> (e.g., if Interest Rates are 6%, they want an 8% Cap Rate) to cushion against risk.</p>
            </section>
          </div>
        `
      },
      {
        id: "cash-on-cash",
        name: "Cash on Cash Return",
        description:
          "Calculate the annual return on the cash you actually invested.",
        href: "/real-estate/cash-on-cash",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The Real Estate Investor's Speedometer: Cash on Cash Return</h2>
              <p>In the world of real estate investing, there are dozens of acronyms: ROI, IRR, NOI, GRM, Cap Rate. But if you care about <strong>passive income</strong> and replacing your 9-to-5 salary, there is only one metric that truly matters: <strong>Cash on Cash Return (CoC)</strong>.</p>
              <p>Cash on Cash Return answers a simple, fundamental question: <em>"For every dollar I pull out of my pocket and put into this deal, how many dollars will end up back in my pocket at the end of the year?"</em> Unlike other metrics that look at total profit or property value, CoC focuses strictly on the <strong>velocity of your cash</strong>.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                    <h3 class="text-2xl font-serif font-bold text-emerald-900 dark:text-emerald-100 mb-4">The Formula</h3>
                    <div className="bg-white dark:bg-emerald-900/30 p-4 rounded-xl border border-emerald-100 dark:border-emerald-800 text-center mb-4">
                        <code className="text-lg font-bold text-emerald-800 dark:text-emerald-300">Annual Pre-Tax Cash Flow / Total Cash Invested</code>
                    </div>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        The beauty of this metric is its simplicity. It ignores hypothetical appreciation. It ignores tax benefits (initially). It ignores principal paydown. It looks strictly at the cash in your bank account.
                        <br/><br/>
                        If you put <strong>$100,000</strong> down on a property and it nets you <strong>$10,000</strong> in spendable cash flow per year, your Cash on Cash Return is <strong>10%</strong>.
                    </p>
                </div>

                <div class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Why Not Just Use ROI?</h3>
                  <p class="mb-4 text-sm text-slate-700 dark:text-slate-300">
                    <strong>Return on Investment (ROI)</strong> is a broad term that often includes "paper gains" like appreciation and loan paydown. While these build net worth, you can't buy groceries with equity.
                  </p>
                  <p class="text-sm text-slate-700 dark:text-slate-300">
                    Cash on Cash is a measure of <strong>liquidity</strong>. It tells you how fast you are getting your original investment back. If you have a 20% CoC return, you will recoup your entire initial investment in 5 years purely through cash flow. After year 5, you effectively own an income stream for free (infinite return).
                  </p>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Cash on Cash vs. Cap Rate</h3>
              <p>Novice investors often confuse these two metrics. Here is the definitive difference:</p>
              <div class="space-y-6 mt-6">
                  <div class="border-l-4 border-slate-300 pl-6">
                      <h4 class="font-bold text-slate-900 dark:text-white text-lg">Cap Rate (Capitalization Rate)</h4>
                      <p class="text-slate-600 dark:text-slate-400 mt-1">Measures the profitability of the <strong>property itself</strong>, assuming you paid 100% cash. It ignores financing. It is used to compare the quality of two buildings.</p>
                  </div>
                  <div class="border-l-4 border-emerald-500 pl-6">
                      <h4 class="font-bold text-emerald-800 dark:text-emerald-400 text-lg">Cash on Cash Return</h4>
                      <p class="text-slate-600 dark:text-slate-400 mt-1">Measures the profitability of <strong>your investment</strong>. It heavily factors in financing (leverage). If you get a low-interest loan, your Cash on Cash return will skyrocket, even if the property's Cap Rate stays the same.</p>
                  </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Power of Leverage</h3>
              <p>Real estate is one of the few asset classes where you can safely use other people's money to amplify your returns. This is where Cash on Cash shines.</p>
              
              <div class="overflow-x-auto mt-6">
                  <table class="w-full text-sm text-left">
                      <thead class="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800">
                          <tr>
                              <th class="px-6 py-3">Scenario</th>
                              <th class="px-6 py-3">Cash Needed</th>
                              <th class="px-6 py-3">Net Income</th>
                              <th class="px-6 py-3">Cash on Cash %</th>
                          </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                          <tr class="bg-white dark:bg-slate-900">
                              <td class="px-6 py-4 font-medium text-slate-900 dark:text-white">All Cash Purchase ($100k)</td>
                              <td class="px-6 py-4">$100,000</td>
                              <td class="px-6 py-4">$8,000</td>
                              <td class="px-6 py-4 font-bold text-slate-500">8.0%</td>
                          </tr>
                          <tr class="bg-emerald-50 dark:bg-emerald-900/10">
                              <td class="px-6 py-4 font-medium text-emerald-900 dark:text-emerald-100">Leveraged (20% Down)</td>
                              <td class="px-6 py-4">$20,000</td>
                              <td class="px-6 py-4">$3,000*</td>
                              <td class="px-6 py-4 font-bold text-emerald-600">15.0%</td>
                          </tr>
                      </tbody>
                  </table>
                  <p class="text-xs text-slate-400 mt-2 italic">*Net income is lower in the leveraged scenario because you have to pay the mortgage, but the return on your specific cash ($20k) is nearly double.</p>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">What is a "Good" Cash on Cash Return?</h3>
              <p>This is subjective and depends on the risk profile of the asset, the location, and the economic environment. However, here are general benchmarks for 2026:</p>
              <ul class="list-disc pl-6 space-y-3 mt-4 text-slate-700 dark:text-slate-300">
                  <li><strong>Negative or 0-4%:</strong> Speculative play. You are banking entirely on appreciation. Common in high-cost cities like San Francisco or New York. High risk for cash flow investors.</li>
                  <li><strong>5-7%:</strong> The "Safe Zone." Comparable to stock market returns but with tax benefits. Common in stabilized, Class A/B neighborhoods.</li>
                  <li><strong>8-12%:</strong> The "Target Zone." This is what most serious cash flow investors aim for. Usually found in Class B/C neighborhoods or smaller cities (The Midwest, South).</li>
                  <li><strong>15%+:</strong> The "Unicorn" or "Value-Add." Usually requires significant work (BRRRR strategy), is in a rough neighborhood (Class D), or is a specialized asset type (Short Term Rentals/Airbnb).</li>
              </ul>
            </section>

            <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">The "Cash Trap" Warning</h3>
              <p class="text-slate-300 mb-4">A high Cash on Cash return on paper can sometimes be a trap. If a property in a war zone offers a 25% return, ask yourself: <em>"Will I actually collect the rent?"</em></p>
              <p class="text-slate-300 mb-0">High theoretical returns often come with high vacancy, frequent evictions, and massive maintenance costs that the spreadsheet doesn't predict. Always adjust your vacancy and maintenance assumptions based on the neighborhood class.</p>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">How to Improve Your Cash on Cash Return</h3>
              <p>If the numbers aren't working, you have three levers to pull:</p>
              <ol class="list-decimal pl-6 space-y-3 mt-4 text-slate-700 dark:text-slate-300">
                  <li><strong>Lower the Price:</strong> Negotiate harder. Every dollar you knock off the purchase price lowers your loan and your down payment, boosting returns.</li>
                  <li><strong>Increase Income:</strong> Can you raise rents? Add a bedroom? Rent out storage space? Charge for parking?</li>
                  <li><strong>Decrease Expenses:</strong> Can you challenge the property tax assessment? Shop for cheaper insurance? Managing the property yourself saves 8-10% (the property management fee), which directly boosts your bottom line.</li>
              </ol>
            </section>
          </div>
        `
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

            <section class="not-prose bg-slate-900 text-white p-10 rounded-3xl border border-slate-800 relative overflow-hidden shadow-2xl">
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
      {
        id: "mortgage-calculator",
        name: "Mortgage Payment Calculator",
        description: "Calculate monthly payments including P&I, Taxes, Insurance, and HOA.",
        href: "/real-estate/mortgage-calculator",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">Demystifying the Mortgage: The Anatomy of a Monthly Payment</h2>
              <p>Buying a home is the largest financial transaction most people will ever make. However, the "sticker price" of the home ($400,000, for example) tells you very little about your actual monthly obligation. Many first-time buyers are shocked to discover that their monthly check to the bank is 30% to 50% higher than the number they saw on a simple "Principal and Interest" calculator.</p>
              <p>To accurately budget for a home, you must understand the four distinct components that make up a mortgage payment, collectively known by the acronym <strong>PITI</strong>: Principal, Interest, Taxes, and Insurance. Additionally, modern homeowners often face two other significant costs: PMI and HOA fees.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                    <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">The PITI Breakdown</h3>
                    <ul class="space-y-4 text-sm text-slate-700 dark:text-slate-300">
                        <li>
                            <strong>Principal:</strong> The portion of your payment that actually pays down the loan balance. In the early years of a 30-year mortgage, this amount is depressingly small. It is not uncommon for only $200 of a $2,000 payment to go toward principal in Year 1.
                        </li>
                        <li>
                            <strong>Interest:</strong> The profit the bank makes for lending you the money. Because interest is calculated based on the outstanding balance, you pay the most interest at the start of the loan. This is "front-loaded" profit for the bank.
                        </li>
                        <li>
                            <strong>Taxes:</strong> Property taxes are levied by your local municipality to fund schools, roads, and services. These vary wildly by location (e.g., 0.28% in Hawaii vs. 2.49% in New Jersey) and can add hundreds or thousands of dollars to your monthly bill.
                        </li>
                        <li>
                            <strong>Insurance:</strong> Homeowners insurance protects the asset against fire, theft, and disasters. Lenders require this to protect their collateral. Like taxes, this is often bundled into your payment via an escrow account.
                        </li>
                    </ul>
                </div>
                <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                    <h3 class="text-xl font-bold text-emerald-900 dark:text-emerald-100 mb-3">The "Hidden" Costs: PMI & HOA</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                        If PITI wasn't enough, two other acronyms can wreck your budget:
                    </p>
                    <div class="space-y-4">
                        <div>
                            <h4 class="font-bold text-emerald-800 dark:text-emerald-300 text-sm">PMI (Private Mortgage Insurance)</h4>
                            <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">If you put down less than 20% of the home's value, lenders consider you "risky." They charge PMI—an insurance policy that protects <em>them</em> if you default. It costs <em>you</em> money (0.5% - 1.5% of the loan amount annually) but gives you zero benefit. Once you reach 20% equity, you can request to have this removed.</p>
                        </div>
                        <div>
                            <h4 class="font-bold text-emerald-800 dark:text-emerald-300 text-sm">HOA (Homeowners Association) Fees</h4>
                            <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">If you buy a condo, townhouse, or home in a planned community, you will pay mandatory HOA dues. These range from $50/mo to over $1,000/mo in luxury buildings. Unlike taxes and insurance, HOA fees are almost never included in the mortgage payment; you pay them separately directly to the association.</p>
                        </div>
                    </div>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Great Debate: 30-Year vs. 15-Year Mortgage</h3>
              <p>Choosing your loan term is a strategic decision that balances monthly cash flow against total interest paid. Let's compare a <strong>$400,000 loan at 6.5% interest</strong>.</p>
              
              <div class="overflow-x-auto mt-6 mb-6">
                  <table class="w-full text-sm text-left border-collapse">
                      <thead class="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800">
                          <tr>
                              <th class="px-6 py-3 border-b dark:border-slate-700">Loan Term</th>
                              <th class="px-6 py-3 border-b dark:border-slate-700">Monthly P&I</th>
                              <th class="px-6 py-3 border-b dark:border-slate-700">Total Interest Paid</th>
                              <th class="px-6 py-3 border-b dark:border-slate-700">Total Cost</th>
                          </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                          <tr class="bg-white dark:bg-slate-900">
                              <td class="px-6 py-4 font-bold text-slate-900 dark:text-white">30-Year Fixed</td>
                              <td class="px-6 py-4">$2,528</td>
                              <td class="px-6 py-4 text-red-600 font-bold">$510,192</td>
                              <td class="px-6 py-4">$910,192</td>
                          </tr>
                          <tr class="bg-emerald-50 dark:bg-emerald-900/10">
                              <td class="px-6 py-4 font-bold text-emerald-900 dark:text-emerald-100">15-Year Fixed</td>
                              <td class="px-6 py-4">$3,484</td>
                              <td class="px-6 py-4 text-emerald-600 font-bold">$227,156</td>
                              <td class="px-6 py-4">$627,156</td>
                          </tr>
                      </tbody>
                  </table>
              </div>
              <p class="text-slate-700 dark:text-slate-300 text-sm">
                  <strong>The Trade-off:</strong> The 15-year mortgage saves you a staggering <strong>$283,000</strong> in interest. However, it requires a monthly payment that is roughly <strong>$956 higher</strong>.
                  <br/><br/>
                  Many financial advisors recommend taking the 30-year mortgage to lock in the lower mandatory payment (for safety/flexibility) and then voluntarily paying extra each month as if it were a 15-year loan. This gives you the interest savings of the 15-year term without the risk of foreclosure if you have a bad month.
              </p>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Understanding Amortization</h3>
              <p>Amortization is the process of spreading out a loan into a series of fixed payments. While your total payment ($2,528) stays the same for 30 years, the <em>composition</em> of that payment changes drastically.</p>
              <ul class="list-disc pl-5 space-y-2 text-slate-700 dark:text-slate-300 mt-4">
                  <li><strong>Year 1:</strong> You are mostly paying interest. You build very little equity.</li>
                  <li><strong>Year 15:</strong> The "tipping point." You start paying more principal than interest.</li>
                  <li><strong>Year 25-30:</strong> You are mostly paying principal. The interest portion is tiny.</li>
              </ul>
              <p class="mt-4 text-slate-700 dark:text-slate-300">This structure protects the bank. If you sell the house after 5 years (which is common), you have paid the bank tens of thousands in interest but have barely dented the loan balance.</p>
            </section>

            <section class="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The Magic of Extra Payments</h3>
              <p class="text-slate-600 dark:text-slate-400 mb-4">Because interest is calculated on the remaining balance, every extra dollar you pay toward <strong>principal</strong> reduces the interest you owe for <em>every subsequent month</em> of the loan.</p>
              
              <h4 class="font-bold text-emerald-700 dark:text-emerald-400 mb-2">Strategy: One Extra Payment Per Year</h4>
              <p class="text-sm text-slate-600 dark:text-slate-400">
                  By making just one extra mortgage payment per year (or dividing your monthly payment by 12 and adding that amount to every check), you can shave roughly <strong>4 to 5 years</strong> off a 30-year mortgage and save tens of thousands in interest.
              </p>
              <p class="text-sm text-slate-600 dark:text-slate-400 mt-4">
                  <strong>Warning:</strong> When making an extra payment, you must explicitly mark it as "Principal Only." Otherwise, some lenders will treat it as a "pre-payment" of next month's interest, which gives you zero financial benefit.
              </p>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Points, Closing Costs, and APR</h3>
              <p>When shopping for a mortgage, don't just look at the interest rate. Look at the <strong>APR (Annual Percentage Rate)</strong>.</p>
              <p>The APR includes the interest rate <em>plus</em> the fees and costs to get the loan (Closing Costs and Points).
              </p>
              <ul class="list-disc pl-6 space-y-3 mt-4 text-slate-700 dark:text-slate-300">
                  <li><strong>Discount Points:</strong> You can pay an upfront fee (usually 1% of the loan amount) to lower your interest rate by ~0.25%. This is called "buying down the rate." It makes sense if you plan to stay in the home for 7+ years. If you sell in 3 years, you wasted money upfront to save pennies monthly.</li>
                  <li><strong>Closing Costs:</strong> Appraisal fees, title insurance, origination fees, and recording fees. These typically run 2% to 5% of the purchase price. You need cash on hand for this <em>in addition</em> to your down payment.</li>
              </ul>
            </section>

            <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">How Much House Can You Afford?</h3>
              <p class="text-slate-300 mb-4">Lenders use the <strong>Debt-to-Income Ratio (DTI)</strong> to decide how much to lend you. They typically want your total debt payments (mortgage + car + student loans + credit cards) to be no more than <strong>43%</strong> of your gross monthly income.</p>
              <p class="text-slate-300 mb-0">However, just because a bank <em>will</em> lend you $500,000 doesn't mean you <em>should</em> borrow it. The bank doesn't care if you can afford daycare, vacations, or retirement savings. A safer rule of thumb is the <strong>28% Rule</strong>: Keep your mortgage payment (PITI) under 28% of your gross income to ensure you are not "house poor."</p>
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

            <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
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

            <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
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

            <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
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

            <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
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

            <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">The "Switching Cost"</h3>
              <p class="text-slate-300 mb-4">Before cancelling a tool, consider the switching cost. If your team has spent months building custom workflows, templates, or fine-tuned models in a specific tool, the cost of moving to a cheaper alternative might outweigh the savings.</p>
              <p class="text-white font-bold mb-0">Rule of Thumb: Only switch tools if the new one is 10x better or 50% cheaper with feature parity.</p>
            </section>
          </div>
        `
      },
      {
        id: "startup-runway",
        name: "Startup Runway & Burn Calculator",
        description: "Calculate your 'Death Date' and Ramen Profitability timeline.",
        href: "/b2b-marketing/startup-runway",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">Survival is the Only Metric: Mastering Burn Rate</h2>
              <p>In the high-stakes world of startups, "Cash is Oxygen." You can have the best product, the smartest team, and the biggest market, but if your bank account hits $0.00, the company dies. This "Death Date" (or Zero Cash Date) is the single most important deadline for any founder.</p>
              <p>This calculator is more than just a countdown timer; it is a tool for <strong>scenario planning</strong>. It helps you answer the existential questions: "Are we growing fast enough to raise our next round?" "Do we need to lay off staff to survive?" "Can we afford that new marketing campaign?" Understanding the mechanics of your Burn Rate is the difference between a successful exit and a post-mortem blog post.</p>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-red-50 dark:bg-red-900/10 p-8 rounded-2xl border border-red-100 dark:border-red-800">
                    <h3 class="text-xl font-bold text-red-900 dark:text-red-100 mb-3">Gross Burn vs. Net Burn</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                        Founders often confuse these two, leading to dangerous miscalculations.
                    </p>
                    <ul class="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                        <li><strong>Gross Burn:</strong> The total amount of cash leaving your bank account each month. Salaries, rent, server costs, ads, software. If you spend $50k/mo, your Gross Burn is $50k.</li>
                        <li><strong>Net Burn:</strong> Gross Burn <em>minus</em> Revenue. This is the cash you are actually losing. If you spend $50k but make $20k, your Net Burn is $30k.</li>
                    </ul>
                    <p class="text-sm text-red-800 dark:text-red-300 mt-4 font-bold">Your Runway is calculated using Net Burn: Cash in Bank / Net Burn.</p>
                </div>
                <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                    <h3 class="text-xl font-bold text-emerald-900 dark:text-emerald-100 mb-3">Default Alive vs. Default Dead</h3>
                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                        A critical concept popularized by Paul Graham of Y Combinator.
                    </p>
                    <ul class="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                        <li><strong>Default Dead:</strong> Assuming your expenses stay constant and your revenue growth follows its current trajectory, you will run out of money <em>before</em> you reach profitability. You are dependent on investors to save you.</li>
                        <li><strong>Default Alive:</strong> You will reach profitability with the cash currently in the bank. You control your own destiny. You can choose to raise money to grow faster, but you don't <em>have</em> to.</li>
                    </ul>
                </div>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The "Valley of Death"</h3>
              <p>The most dangerous period for a startup is the gap between the Seed Round and the Series A. In the Seed phase, you are selling a vision. Investors give you money based on your team and the "dream."</p>
              <p>By Series A, the dream is no longer enough. You need <strong>metrics</strong>. You need to prove "Product-Market Fit." If you burn through your Seed money before proving these metrics, you fall into the Valley of Death. No one will invest, and you have no revenue to sustain operations.</p>
              <div class="p-6 bg-slate-100 dark:bg-slate-800 rounded-xl mt-4">
                  <h4 class="font-bold text-slate-900 dark:text-white mb-2">Fundraising Milestones (General Rules of Thumb)</h4>
                  <ul class="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      <li><strong>Seed:</strong> Minimal revenue. Great team. Prototype built. Runway: 12-18 months.</li>
                      <li><strong>Series A:</strong> $1M - $3M Annual Recurring Revenue (ARR). Growing 2-3x year-over-year. Proven unit economics. Runway: 18-24 months.</li>
                      <li><strong>Series B:</strong> $5M+ ARR. Growing into new markets. Hiring executives.</li>
                  </ul>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The "Ramen Profitable" Milestone</h3>
              <p>For bootstrapped companies (those not taking VC money), this is the Holy Grail. "Ramen Profitable" means your startup generates just enough net profit to pay for the founders' basic living expenses—literally, rent and ramen noodles.</p>
              <p>Once you hit this milestone, your runway becomes <strong>infinite</strong>. You can no longer be killed by running out of cash. This shifts the leverage entirely to you. You can take your time to build the product right, without the artificial pressure of a VC clock ticking down.</p>
            </section>

            <section class="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Unit Economics: The Heartbeat of Sustainability</h3>
              <p class="text-slate-600 dark:text-slate-400 mb-4">You cannot fix a negative unit economic business with volume. As the saying goes, "We lose money on every sale, but we make it up in volume" is a joke, not a strategy.</p>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                      <h4 class="font-bold text-slate-900 dark:text-white">LTV (Lifetime Value)</h4>
                      <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">How much profit do you make from a single customer over their entire relationship with you? This must include Gross Margin (Revenue - Cost of Goods Sold).</p>
                  </div>
                  <div>
                      <h4 class="font-bold text-slate-900 dark:text-white">CAC (Customer Acquisition Cost)</h4>
                      <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">How much did you spend in sales and marketing to get that customer?</p>
                  </div>
              </div>
              <div class="mt-4 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 rounded-lg">
                  <p class="text-emerald-800 dark:text-emerald-300 text-sm font-bold">
                      The Rule: LTV must be > 3x CAC. If your LTV is $100 and your CAC is $50 (2x), you will burn too much cash growing. If LTV is $300 and CAC is $50 (6x), you are a money-printing machine.
                  </p>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Strategies to Extend Runway</h3>
              <p>If the calculator shows you have 4 months of cash left, you are in a "Code Red" emergency. You have three levers to pull:</p>
              <ol class="list-decimal pl-6 space-y-4 mt-4 text-slate-700 dark:text-slate-300">
                  <li><strong>Increase Revenue:</strong> Hard to do quickly. Usually involves closing outstanding deals, offering annual prepayment discounts (getting cash upfront), or raising prices on existing customers.</li>
                  <li><strong>Raise Capital:</strong> Takes 3-6 months. If you only have 4 months left, you are negotiating from a position of weakness. Investors smell desperation and will offer terrible terms (or pass entirely).</li>
                  <li><strong>Cut Costs:</strong> The only lever you control 100%. This is painful but necessary.</li>
              </ol>
              
              <div class="mt-6 border-l-4 border-slate-300 pl-6">
                  <h4 class="font-bold text-slate-900 dark:text-white text-lg">The "Zero-Based Budgeting" Exercise</h4>
                  <p class="text-slate-600 dark:text-slate-400 mt-1">Assume your budget is $0. Then, add back only the expenses that are absolutely vital to keeping the lights on and the product running.
                  <br/><br/>
                  Do you really need that $2,000/mo PR agency? The $500/mo SaaS tool no one logs into? The fancy office snacks? In survival mode, everything is on the chopping block.</p>
              </div>
            </section>

            <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">The Pivot Scenario</h3>
              <p class="text-slate-300 mb-4">Sometimes, you realize the current product isn't working. You need to "pivot" to a new idea. A pivot is essentially restarting the company.</p>
              <p class="text-slate-300 mb-0">To execute a successful pivot, you need at least <strong>6 to 9 months</strong> of runway. You need time to build the new MVP, launch it, and get feedback. If you wait until you have 2 months of cash left to pivot, you will run out of time before you can prove the new idea works.</p>
            </section>
          </div>
        `
      }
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

            <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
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

            <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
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

            <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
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

            <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">Recertification: The Annual Ritual</h3>
              <p class="text-slate-300 mb-4">Income-Driven Repayment plans are not "set it and forget it." You must recertify your income and family size every single year. The Department of Education usually notifies you when it's time.</p>
              <p class="text-slate-300 mb-0"><strong class="text-emerald-400">Pro Tip:</strong> You can use your tax return from up to two years ago if you haven't filed the most recent one yet. If your income has dropped significantly since your last tax return (e.g., job loss), you can submit "Alternative Documentation of Income" (like pay stubs) to lower your payment immediately.</p>
            </section>
          </div>
        `,
      },
      {
        id: "hsa-vs-traditional",
        name: "HSA vs. Traditional Health Plan",
        description: "Compare HDHP with HSA against PPO plans. Calculate the 'Triple Tax Advantage'.",
        href: "/tax-compliance/hsa-vs-traditional",
        content: `
          <div class="space-y-12">
            <section>
              <h2 class="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">The Triple Tax Advantage: Why Smart Money Loves the HSA</h2>
              <p>Every year during Open Enrollment, employees across the country face a confusing choice: Stick with the familiar, low-deductible Traditional PPO plan, or switch to the scary-sounding "High Deductible Health Plan" (HDHP) to unlock a Health Savings Account (HSA).</p>
              <p>For most people, the decision is driven by fear of medical bills. They see a $3,000 deductible and panic. However, financial optimizers know that the HSA is not just a savings account for doctor visits—it is arguably the most powerful investment vehicle in the entire United States tax code, surpassing even the 401(k) and Roth IRA.</p>
            </section>

            <div class="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                <h3 class="text-2xl font-serif font-bold text-emerald-900 dark:text-emerald-100 mb-4">The Triple Tax Threat</h3>
                <p class="text-slate-700 dark:text-slate-300 mb-4">No other account offers all three of these tax breaks simultaneously:</p>
                <ul class="list-decimal pl-5 space-y-3 text-slate-700 dark:text-slate-300">
                    <li><strong>Tax-Free Contributions:</strong> Money goes in pre-tax, lowering your taxable income today. This operates exactly like a Traditional 401(k). If you are in the 24% tax bracket, putting $1,000 in an HSA saves you $240 in taxes immediately.</li>
                    <li><strong>Tax-Free Growth:</strong> Once the money is in the account, you can <em>invest</em> it in mutual funds, ETFs, or stocks. The growth, dividends, and capital gains are never taxed. This operates exactly like a Roth IRA.</li>
                    <li><strong>Tax-Free Withdrawals:</strong> If you use the money for qualified medical expenses (doctor visits, prescriptions, dentist, contacts, LASIK), you pay zero tax on the withdrawal.</li>
                </ul>
                <p class="mt-4 font-bold text-emerald-800 dark:text-emerald-300 text-lg">In (Pre-Tax) -> Grow (No Tax) -> Out (No Tax).</p>
            </div>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The "Stealth IRA" Strategy</h3>
              <p>Most people treat the HSA as a "pass-through" account: put money in, get sick, take money out. This is a mistake. The secret strategy of the wealthy is to treat the HSA as a <strong>long-term retirement account</strong>.</p>
              
              <div class="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 mt-4">
                  <h4 class="font-bold text-slate-900 dark:text-white mb-2">How It Works:</h4>
                  <ol class="list-decimal pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      <li>Max out your HSA contribution every year (e.g., $4,150 for individuals in 2024).</li>
                      <li><strong>Do NOT touch the money</strong> for current medical bills. Pay for your flu shots and fillings out of pocket using your normal cash flow.</li>
                      <li>Invest the HSA balance in a low-cost S&P 500 index fund.</li>
                      <li>Let it compound for 20, 30, or 40 years.</li>
                  </ol>
                  <p class="text-sm text-slate-600 dark:text-slate-400 mt-4">
                      By age 65, that account could grow to hundreds of thousands of dollars tax-free. At age 65, the penalty for non-medical withdrawals disappears. You can withdraw the money for <em>any reason</em> just like a Traditional IRA (you pay income tax). But unlike an IRA, you still have the option to withdraw tax-free for medical costs (which will be your biggest expense in retirement).
                  </p>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">The "Shoebox Strategy"</h3>
              <p>There is a unique loophole in HSA rules: <strong>There is no time limit on reimbursement.</strong></p>
              <p>You can incur a medical expense in 2024, pay for it out of pocket, save the receipt, and then reimburse yourself from your HSA in the year 2054. The reimbursement is still tax-free.</p>
              <p>This allows your money to stay invested and growing for decades. When you eventually retire and need cash, you can "cash in" your stack of receipts from 30 years ago to pull money out of the HSA tax-free to buy a boat or travel the world. You are essentially reimbursing yourself for decades of past medical care.</p>
              <p class="text-xs text-slate-500 italic mt-2">Note: You must keep digital copies of all receipts to prove to the IRS that the expenses were qualified.</p>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">HSA vs. FSA: Know the Difference</h3>
              <p>Do not confuse the HSA with the FSA (Flexible Spending Account). They sound similar but are radically different.</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                  <div class="p-4 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-800">
                      <h4 class="font-bold text-red-900 dark:text-red-100">FSA (Flexible Spending)</h4>
                      <p class="text-sm text-slate-700 dark:text-slate-300 mt-2"><strong>"Use It or Lose It."</strong> If you don't spend the money by December 31st, the company keeps it. You cannot invest it. It is strictly a short-term spending tool.</p>
                  </div>
                  <div class="p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-xl border border-emerald-100 dark:border-emerald-800">
                      <h4 class="font-bold text-emerald-900 dark:text-emerald-100">HSA (Health Savings)</h4>
                      <p class="text-sm text-slate-700 dark:text-slate-300 mt-2"><strong>"Forever Asset."</strong> The money is yours forever. It rolls over year to year. It moves with you if you change jobs. It is inheritable by your spouse.</p>
                  </div>
              </div>
            </section>

            <section>
              <h3 class="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">When to Choose Traditional PPO?</h3>
              <p>Despite the HSA's brilliance, the HDHP isn't for everyone. The math favors the Traditional PPO in specific "High Utilization" scenarios.</p>
              <ul class="list-disc pl-6 space-y-3 mt-4 text-slate-700 dark:text-slate-300">
                  <li><strong>Chronic Conditions:</strong> If you have diabetes, autoimmune disorders, or other conditions requiring expensive monthly prescriptions and specialist visits, you will blow through the deductible immediately every year. The lower copays of a PPO often win here.</li>
                  <li><strong>Planned Major Events:</strong> If you are planning to have a baby or get knee surgery next year, compare the "Out of Pocket Maximum" of both plans. Sometimes the PPO limits your total risk better.</li>
                  <li><strong>Cash Flow Constraints:</strong> If you have $0 in savings, an HDHP is dangerous. If you break your leg and get a $3,000 bill, you might be forced into credit card debt. The PPO pays more upfront, smoothing out your cash flow.</li>
              </ul>
            </section>

            <section class="not-prose bg-slate-900 text-white p-8 rounded-2xl border border-slate-800">
              <h3 class="text-2xl font-serif font-bold text-white mb-4">Don't Forget the Employer Contribution</h3>
              <p class="text-slate-300 mb-4">Many employers will literally pay you to take the HDHP. Because HDHP premiums are cheaper for the company, they often share the savings by depositing <strong>$500 to $1,000</strong> directly into your HSA every year.</p>
              <p class="text-slate-300 mb-0">This is free money. When comparing premiums, always subtract this employer seed money from the annual cost of the HDHP. This often tilts the math in favor of the HSA even for moderate medical users.</p>
            </section>
          </div>
        `
      }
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
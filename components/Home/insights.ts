// Insight articles shown at /insights/[slug] and on the homepage.
// To add an article: copy one entry, give it a new slug, and add a card in markup.ts.

export type Insight = {
  slug: string;
  tag: string;
  date: string;
  title: string;
  summary: string;
  body: string; // HTML
};

export const insights: Insight[] = [
  {
    slug: 'self-assessment-deadline-2027',
    tag: 'Personal Tax',
    date: '8 December 2026',
    title: '31 January 2027: Your Self Assessment Checklist',
    summary:
      'The online deadline for 2025/26 tax returns, and for paying the tax due, is 31 January 2027. Here is what to gather and how to avoid penalties.',
    body: `
<p>If you are self-employed, a landlord, a company director, or have income that isn't taxed at source, your 2025/26 Self Assessment tax return must be filed online by <b>31 January 2027</b>.</p>

<h2>What is due on 31 January 2027</h2>
<ul>
  <li>Your online tax return for the 2025/26 tax year (6 April 2025 to 5 April 2026).</li>
  <li>Any balancing payment of tax still owed for 2025/26.</li>
  <li>Your first payment on account for 2026/27, if this applies to you. The second is due on 31 July 2027.</li>
</ul>

<h2>Your document checklist</h2>
<ul>
  <li>Your Unique Taxpayer Reference (UTR) and HMRC online account login.</li>
  <li>Employment documents: P60, P45 and P11D (benefits in kind).</li>
  <li>Self-employment income and expenses for the year.</li>
  <li>Rental income, letting costs and mortgage interest statements.</li>
  <li>Bank and building society interest, and dividend statements.</li>
  <li>Personal pension contributions and Gift Aid donations.</li>
  <li>Details of any shares, property or other assets you sold.</li>
  <li>Child Benefit received, if your income was over £60,000.</li>
</ul>

<h2>Avoiding penalties</h2>
<p>If your return is late, HMRC charges a £100 penalty straight away, even if you owe no tax. Further penalties are added the longer the return remains outstanding. Interest is charged on any tax paid late. Starting early gives you time to find missing paperwork and claim every relief you are entitled to.</p>

<h2>Can't pay in full?</h2>
<p>File on time anyway. If you can't pay your full bill, you may be able to set up a payment plan with HMRC. We can help you apply.</p>

<h2>Let us file it for you</h2>
<p>Send us your documents, and we will prepare your return, check it for reliefs and allowances, and file it with HMRC well before the deadline. Our Personal Tax plans cover everything from simple returns to complex affairs.</p>
`,
  },
  {
    slug: 'landlord-tax-guide-2026-27',
    tag: 'Property',
    date: '12 November 2026',
    title: 'Landlord Tax Guide: Reliefs, Expenses and the April 2027 Rate Rise',
    summary:
      'Property income will be taxed at new higher rates from April 2027. Here is what landlords can claim now and how to prepare.',
    body: `
<p>Landlords face three big changes in a short time. Making Tax Digital for Income Tax is arriving, the rates of tax on property income are going up, and allowances are frozen. Claiming every relief correctly has never mattered more.</p>

<h2>New property income tax rates from April 2027</h2>
<table>
  <thead><tr><th>Taxpayer</th><th>Rate today</th><th>From 6 April 2027</th></tr></thead>
  <tbody>
    <tr><td>Basic rate</td><td>20%</td><td>24%</td></tr>
    <tr><td>Higher rate</td><td>40%</td><td>44%</td></tr>
    <tr><td>Additional rate</td><td>45%</td><td>49%</td></tr>
  </tbody>
</table>
<p>These rates were confirmed at the Autumn Budget on 28 October 2026. Savings income will also be taxed at the same new rates from April 2027.</p>

<h2>Expenses you can claim</h2>
<ul>
  <li>Letting agent and management fees</li>
  <li>Repairs and maintenance (but not improvements)</li>
  <li>Buildings and landlord insurance</li>
  <li>Ground rent, service charges and council tax while the property is empty</li>
  <li>Utility bills you pay for the tenant</li>
  <li>Replacing furniture, appliances and furnishings in furnished lets (like-for-like)</li>
  <li>Accountancy fees, legal fees for lets of a year or less, and travel to the property</li>
</ul>

<h2>Mortgage interest</h2>
<p>For individual landlords, mortgage interest is not deducted as an expense. Instead, you get a tax credit worth 20% of the interest. Higher-rate landlords therefore get relief at only 20%. This is a major reason some landlords consider holding property in a limited company. Moving existing properties into a company can trigger Stamp Duty and Capital Gains Tax, though, so get advice first.</p>

<h2>Allowances for smaller landlords</h2>
<ul>
  <li><b>Property allowance:</b> the first £1,000 of gross property income is tax-free.</li>
  <li><b>Rent-a-room relief:</b> up to £7,500 a year tax-free for letting a furnished room in your own home.</li>
</ul>

<h2>Making Tax Digital</h2>
<p>If your combined gross income from property and self-employment was over £30,000 in 2025/26, you must keep digital records and send quarterly updates from 6 April 2027. See our <a href="/insights/making-tax-digital-april-2027">Making Tax Digital guide</a>.</p>

<h2>What to do now</h2>
<ul>
  <li>Bring forward repairs you were already planning, so they are relieved at today's rates.</li>
  <li>Review whether property should be held jointly with a lower-earning spouse.</li>
  <li>Model whether a limited company structure makes sense for future purchases.</li>
  <li>Set up MTD-compatible software before April 2027.</li>
</ul>
<p>We prepare landlord tax returns, set up MTD record-keeping and model ownership structures. Book a free consultation to review your portfolio.</p>
`,
  },
  {
    slug: 'autumn-budget-2026',
    tag: 'Budget',
    date: '28 October 2026',
    title: 'Autumn Budget 2026: What It Means for You and Your Business',
    summary:
      'The Chancellor kept the headline rates of income tax, National Insurance and VAT where they are, but made changes to property and savings income, business rates, online selling and reliefs for founders.',
    body: `
<p>Chancellor John Healey delivered his first Autumn Budget on 28 October 2026. The headline message was stability for most taxpayers. Underneath it are targeted changes that will matter to landlords, savers, retailers, online sellers and business owners planning an exit.</p>

<h2>The headline: no rise in the main rates</h2>
<p>There is no increase to the headline rates of income tax, National Insurance contributions or VAT. If most of your income comes from employment or self-employment, your tax rates are unchanged.</p>

<h2>Property and savings income</h2>
<p>From 6 April 2027, property income and savings income will be taxed at new higher rates: <b>24%</b> for basic-rate taxpayers, <b>44%</b> for higher-rate taxpayers and <b>49%</b> for additional-rate taxpayers. If you receive rental income or significant interest, review how your income is structured, and whether property is held personally or through a company, before the changes take effect. Our <a href="/insights/landlord-tax-guide-2026-27">landlord tax guide</a> explains the options, and we can model the impact for your circumstances.</p>
<p>The planned cut to the cash ISA allowance has been reversed, so ISAs remain one of the simplest ways to shelter savings from tax.</p>

<h2>For business owners</h2>
<ul>
  <li><b>Founders' Relief:</b> a new capital gains relief for company founders is proposed from 6 April 2027. If you are planning to sell or restructure in the next few years, timing could matter.</li>
  <li><b>Capital allowances</b> are being reformed. Check how this affects planned equipment and vehicle purchases.</li>
  <li><b>Business rates (England):</b> pubs, music venues and social clubs receive an extra 20% reduction, more small retail, hospitality and leisure businesses will pay no rates, and other rates in these sectors are frozen for two years.</li>
  <li><b>Online marketplaces</b> will be required to collect VAT on behalf of sellers with significant online sales. If you sell through marketplaces, expect changes to how VAT is handled on your sales.</li>
  <li><b>Mileage:</b> tax-free mileage rates for employees who use their own vehicle for work are being permanently increased.</li>
</ul>

<h2>Pensions and inheritance tax</h2>
<p>There were no major inheritance tax announcements. However, most unused pension funds come into the scope of inheritance tax from 6 April 2027. Now is the time to review pension nominations and estate plans.</p>

<h2>Further ahead</h2>
<ul>
  <li>Electric Vehicle Excise Duty starts in April 2028.</li>
  <li>Changes to Self Assessment payments on account from April 2029.</li>
  <li>A roadmap to introduce VAT e-invoicing from April 2029.</li>
</ul>

<h2>What to do now</h2>
<p>If you are a landlord, hold savings outside an ISA, run a retail or online business, or are thinking about selling your company, a short review now can save tax later. Book a free consultation and we will tell you which measures affect you.</p>
`,
  },
  {
    slug: 'making-tax-digital-april-2027',
    tag: 'Making Tax Digital',
    date: '16 September 2026',
    title: 'Making Tax Digital: Are You in the April 2027 Wave?',
    summary:
      'From 6 April 2027, sole traders and landlords with qualifying income over £30,000 must keep digital records and send HMRC quarterly updates. Here is how to check and get ready.',
    body: `
<p>Making Tax Digital (MTD) for Income Tax changes how sole traders and landlords report to HMRC. Instead of one annual tax return, you keep digital records in compatible software, send short quarterly updates, and finish the year with a final declaration. It started in April 2026 for the highest earners and widens in April 2027.</p>

<h2>When do you need to join?</h2>
<table>
  <thead><tr><th>Qualifying income</th><th>Measured in tax year</th><th>You must start</th></tr></thead>
  <tbody>
    <tr><td>Over £50,000</td><td>2024/25</td><td>6 April 2026</td></tr>
    <tr><td>Over £30,000</td><td>2025/26</td><td>6 April 2027</td></tr>
    <tr><td>Over £20,000</td><td>2026/27</td><td>6 April 2028</td></tr>
  </tbody>
</table>
<p><b>Qualifying income</b> is your total gross income from self-employment and property, before expenses. If you have both a business and a rental property, you add the two together.</p>
<p>Once your start date is set by the tax year it is based on, it applies even if your income falls below the threshold later.</p>

<h2>Who is not affected?</h2>
<p>Limited companies are not part of MTD for Income Tax, although VAT-registered businesses already use MTD for VAT. Employees whose only income is through PAYE are not affected.</p>

<h2>What changes in practice</h2>
<ul>
  <li>Keep records of income and expenses digitally, using HMRC-recognised software.</li>
  <li>Send a quarterly update to HMRC for each business and property income source.</li>
  <li>Submit a final declaration after the tax year ends, which replaces the old tax return.</li>
</ul>

<h2>Five steps to get ready</h2>
<ul>
  <li>Check your gross self-employment and property income on your 2025/26 return.</li>
  <li>Choose MTD-compatible software that suits how you work.</li>
  <li>Move your records out of spreadsheets or paper well before 6 April 2027.</li>
  <li>Sign up for MTD for Income Tax, or let us sign you up as your agent.</li>
  <li>Decide who will send your quarterly updates. We can handle them for you.</li>
</ul>

<h2>How we help</h2>
<p>We set up your software and connect your bank feeds. We then keep your records up to date and submit every quarterly update and final declaration on time. You stay compliant without having to learn a new system.</p>
`,
  },
  {
    slug: '100k-tax-trap',
    tag: 'Personal Tax',
    date: '19 August 2026',
    title: 'Earning Over £100,000? How to Avoid the 60% Tax Trap',
    summary:
      'Between £100,000 and £125,140 you lose your Personal Allowance and face an effective 60% tax rate. Here is how to reduce it legally.',
    body: `
<p>With thresholds frozen, more people every year are being pulled into one of the harshest parts of the UK tax system: the £100,000 Personal Allowance taper.</p>

<h2>How the trap works</h2>
<p>Your £12,570 Personal Allowance is reduced by £1 for every £2 of "adjusted net income" above £100,000. By £125,140 it has gone completely. Within that band, each extra £100 you earn costs you £40 in higher-rate tax, plus another £20 from the lost allowance. That is an <b>effective tax rate of 60%</b>, or more once National Insurance and student loan repayments are added.</p>
<p>Parents earning over £100,000 in England can also lose access to tax-free childcare and funded childcare hours, so the real cost can be much higher.</p>

<h2>Ways to reduce adjusted net income</h2>
<ul>
  <li><b>Personal pension contributions:</b> the gross amount of your contribution reduces adjusted net income, and can restore your Personal Allowance in full.</li>
  <li><b>Salary sacrifice:</b> if your employer offers it, sacrificing salary into a pension reduces your taxable pay directly.</li>
  <li><b>Gift Aid donations:</b> the grossed-up value of your donations also reduces adjusted net income.</li>
  <li><b>Timing bonuses and dividends:</b> business owners may be able to time income so it falls in a tax year with more headroom.</li>
  <li><b>Sharing income:</b> if you own investments or a business jointly with a spouse who pays less tax, income can sometimes be shared legitimately.</li>
</ul>

<h2>Worked example</h2>
<p>Sara earns £110,000. She has lost £5,000 of her Personal Allowance. By paying £8,000 into a personal pension, which becomes £10,000 with basic-rate relief added, her adjusted net income falls to £100,000. She keeps her full Personal Allowance. Including the higher-rate relief she claims, the £10,000 in her pension costs her about £4,000.</p>

<h2>Also watch: the Child Benefit charge</h2>
<p>If you or your partner earn over £60,000 and receive Child Benefit, the High Income Child Benefit Charge claws back 1% of the benefit for every £200 of income above £60,000. The benefit is fully withdrawn at £80,000. The same pension and Gift Aid strategies can reduce this charge too.</p>

<h2>Plan before the year ends</h2>
<p>Adjusted net income is measured over the whole tax year, so the time to act is before 5 April 2027. We can calculate your exact position and the best contribution to make. Book a free consultation.</p>
`,
  },
  {
    slug: 'ways-to-reduce-your-tax-bill-2026-27',
    tag: 'Saving Tax',
    date: '15 July 2026',
    title: '12 Legal Ways to Reduce Your Tax Bill in 2026/27',
    summary:
      'Allowances, reliefs and simple planning steps that individuals and business owners in the UK can use before the tax year ends on 5 April 2027.',
    body: `
<p>Most people pay more tax than they need to. That isn't because they avoid planning. It's because nobody told them which allowances and reliefs they are entitled to. The Personal Allowance stays frozen at £12,570 for 2026/27, so more income is pulled into tax each year. Using every legitimate relief matters more than ever.</p>

<h2>For everyone</h2>
<ul>
  <li><b>1. Pay into a pension.</b> Contributions get tax relief at your highest rate of income tax, within the £60,000 annual allowance. Our <a href="/insights/pension-tax-relief-guide">pension tax relief guide</a> explains how.</li>
  <li><b>2. Use your ISA allowance.</b> You can put up to £20,000 a year into ISAs. Interest, dividends and gains inside an ISA are tax-free. This matters more now that tax on savings income is rising from April 2027.</li>
  <li><b>3. Claim Marriage Allowance.</b> If one partner earns less than £12,570, they can transfer £1,260 of allowance to a basic-rate spouse or civil partner, saving up to £252 a year. Claims can be backdated up to four years.</li>
  <li><b>4. Use your Capital Gains Tax exemption.</b> The first £3,000 of gains each year is tax-free. Spreading disposals across tax years, or between spouses, can save tax.</li>
  <li><b>5. Give through Gift Aid.</b> Charities claim basic-rate relief on your donations. Higher and additional-rate taxpayers can claim the extra relief through their tax return.</li>
  <li><b>6. Check your tax code.</b> Wrong codes are common, especially after a job change or a change in benefits. A quick check can uncover a refund.</li>
</ul>

<h2>For the self-employed and landlords</h2>
<ul>
  <li><b>7. Claim every allowable expense.</b> Phone, software, mileage, a share of home costs, professional fees and insurance can all count if they are used for the business.</li>
  <li><b>8. Use the £1,000 trading and property allowances.</b> If side income is small, these allowances can make it tax-free, or replace expense claims when that gives a better result.</li>
  <li><b>9. Time big purchases.</b> Capital allowances can give tax relief on equipment and vans in the year you buy them, so timing a purchase before your year end can bring the relief forward.</li>
</ul>

<h2>For company directors</h2>
<ul>
  <li><b>10. Review your salary and dividend mix.</b> Dividend tax rates rose in April 2026, so the best mix has changed. See our <a href="/insights/director-salary-dividends-2026-27">director pay guide</a>.</li>
  <li><b>11. Make employer pension contributions.</b> Company pension contributions are usually a deductible business expense and avoid National Insurance.</li>
  <li><b>12. Use tax-free benefits.</b> These include trivial benefits up to £50 per gift, annual staff events within the limits, and electric company cars, which still have low benefit-in-kind rates.</li>
</ul>

<h2>Start before 5 April</h2>
<p>Most allowances are "use it or lose it": anything unused on 5 April 2027 is gone for good. A short planning review in January or February gives you time to act. Book a free consultation and we will build a simple tax-saving checklist for your situation.</p>
`,
  },
  {
    slug: 'pension-tax-relief-guide',
    tag: 'Pensions',
    date: '17 June 2026',
    title: 'Pension Tax Relief: The Most Powerful Tax Saving You Have',
    summary:
      'How pension tax relief works, how higher-rate taxpayers claim the extra relief, and the limits to watch in 2026/27.',
    body: `
<p>For most people, paying into a pension is the single most effective way to save tax. The government adds tax relief to your contributions, and the money grows free of income tax and capital gains tax.</p>

<h2>How the relief works</h2>
<table>
  <thead><tr><th>Your tax rate</th><th>Cost to you of £100 in your pension</th></tr></thead>
  <tbody>
    <tr><td>Basic rate (20%)</td><td>£80</td></tr>
    <tr><td>Higher rate (40%)</td><td>£60</td></tr>
    <tr><td>Additional rate (45%)</td><td>£55</td></tr>
  </tbody>
</table>
<p>With a personal pension, your provider claims the basic-rate relief automatically. <b>Higher and additional-rate taxpayers must claim the extra relief themselves</b>, usually through their Self Assessment tax return. Many people never do, and miss out on hundreds or thousands of pounds.</p>

<h2>The limits</h2>
<ul>
  <li><b>Annual allowance:</b> £60,000 a year in total contributions (yours, your employer's and the tax relief), or 100% of your earnings if lower.</li>
  <li><b>Carry forward:</b> if you were a member of a pension scheme in the last three tax years, you may be able to use unused allowance from those years.</li>
  <li><b>Tapered allowance:</b> very high earners can have a lower annual allowance. Check before making large contributions.</li>
  <li><b>Money purchase annual allowance:</b> if you have already started drawing taxable income from a pension, your limit for further contributions may be much lower.</li>
</ul>

<h2>Pensions and the £100,000 trap</h2>
<p>Pension contributions reduce your "adjusted net income". If your income is between £100,000 and £125,140, a contribution can restore your Personal Allowance and give an effective tax saving of up to 60%. Read more in our guide to <a href="/insights/100k-tax-trap">the £100,000 tax trap</a>.</p>

<h2>For company directors</h2>
<p>Employer contributions paid by your company are normally deductible for corporation tax and free of National Insurance. That often makes them more efficient than taking extra salary or dividends.</p>

<h2>Changes ahead</h2>
<ul>
  <li><b>Salary sacrifice:</b> from April 2029, National Insurance savings on pension contributions made through salary sacrifice will be capped at £2,000 a year.</li>
  <li><b>Inheritance tax:</b> from April 2027, most unused pension funds will count towards your estate for inheritance tax. If you were relying on your pension to pass on wealth, review your plans.</li>
</ul>

<h2>How we help</h2>
<p>We check you are claiming every penny of higher-rate relief and work out how much you can contribute, including carry forward. For directors, we also find the most tax-efficient route for your contributions. For pension investment choices, please speak to an FCA-authorised financial adviser.</p>
`,
  },
  {
    slug: 'tax-allowances-you-may-be-missing',
    tag: 'Personal Tax',
    date: '20 May 2026',
    title: 'Marriage Allowance and 6 Other Tax Allowances You May Be Missing',
    summary:
      'Simple allowances worth hundreds of pounds a year that many people never claim, and how to claim them.',
    body: `
<p>HMRC does not always apply allowances automatically. Here are seven that are often missed, with the 2026/27 figures.</p>

<h2>1. Marriage Allowance – up to £252 a year</h2>
<p>If you are married or in a civil partnership, and one of you earns less than the £12,570 Personal Allowance, that partner can transfer <b>£1,260</b> of their allowance to the other. This works when the other partner is a basic-rate taxpayer. It cuts the couple's tax bill by up to <b>£252</b> a year. You can backdate a claim for up to four previous tax years, and the lower earner makes the claim free on GOV.UK.</p>

<h2>2. Personal Savings Allowance</h2>
<p>Basic-rate taxpayers can earn <b>£1,000</b> of savings interest tax-free, and higher-rate taxpayers <b>£500</b>. Additional-rate taxpayers get no allowance. Interest above these amounts is taxed, and the rates rise from April 2027, so ISAs become even more valuable.</p>

<h2>3. Dividend Allowance – £500</h2>
<p>The first £500 of dividends each year is tax-free. Dividends held in an ISA or pension are tax-free whatever the amount.</p>

<h2>4. Trading Allowance – £1,000</h2>
<p>If you earn a small amount from side work, such as tutoring, crafts or online selling, the first £1,000 of gross income a year is tax-free. You may not need to register for Self Assessment if this is all your trading income.</p>

<h2>5. Property Allowance – £1,000</h2>
<p>The first £1,000 of gross property income, such as renting a driveway or occasional letting, is tax-free.</p>

<h2>6. Rent-a-Room Relief – £7,500</h2>
<p>If you let a furnished room in your own home to a lodger, you can receive up to <b>£7,500</b> a year tax-free. This limit is halved if the income is shared with someone else.</p>

<h2>7. Capital Gains Tax annual exempt amount – £3,000</h2>
<p>Each person can make £3,000 of gains a year tax-free. Married couples and civil partners can transfer assets between them without tax, so together they can use two exemptions.</p>

<h2>Claimed too little in past years?</h2>
<p>Many allowances and reliefs can be backdated up to four tax years. We can review your past returns and claim any refunds you are owed. Book a free consultation to find out.</p>
`,
  },
  {
    slug: 'director-salary-dividends-2026-27',
    tag: 'Business Tax',
    date: '22 April 2026',
    title: "Director's Pay in 2026/27: Getting the Salary and Dividend Mix Right",
    summary:
      'Dividend tax rates rose in April 2026. Here is how limited company directors can pay themselves tax-efficiently this year.',
    body: `
<p>Most owner-directors of limited companies take a small salary and the rest as dividends. That approach still works, but the numbers changed in April 2026, so your old plan may no longer be the best one.</p>

<h2>What changed</h2>
<table>
  <thead><tr><th>Dividend tax rate</th><th>2025/26</th><th>2026/27</th></tr></thead>
  <tbody>
    <tr><td>Basic rate</td><td>8.75%</td><td>10.75%</td></tr>
    <tr><td>Higher rate</td><td>33.75%</td><td>35.75%</td></tr>
    <tr><td>Additional rate</td><td>39.35%</td><td>39.35%</td></tr>
  </tbody>
</table>
<p>The first £500 of dividends remains tax-free. Remember that dividends are paid from profits that have already borne corporation tax: 19% on profits up to £50,000, 25% above £250,000, and a marginal rate in between.</p>

<h2>Setting your salary</h2>
<p>A salary up to the £12,570 Personal Allowance is free of income tax. It is also deductible for corporation tax and protects your State Pension record. Employer National Insurance is charged at 15% on salary above £5,000. Many companies can offset this with the Employment Allowance. However, companies whose only employee is a single director cannot claim it, and in that case a lower salary may work out better.</p>

<h2>Taking dividends</h2>
<ul>
  <li>Dividends can only be paid from retained profits. Check your figures before you declare one.</li>
  <li>Keep board minutes and dividend vouchers for every payment.</li>
  <li>Plan the timing: dividends can be spread across tax years to make full use of the basic-rate band.</li>
</ul>

<h2>Don't forget pensions</h2>
<p>Employer pension contributions are normally deductible for corporation tax and free of both income tax and National Insurance. For profits you don't need to spend now, they are often the most efficient way to take money out of the company.</p>

<h2>Other efficient extras</h2>
<ul>
  <li>Electric company cars, which have low benefit-in-kind rates</li>
  <li>Trivial benefits of up to £50 per gift, capped at £300 a year for directors</li>
  <li>Use of your home as an office, charged at a reasonable rate</li>
  <li>Business mileage at approved rates</li>
</ul>

<h2>Get your personal plan</h2>
<p>The right mix depends on your profits, other income, family situation and plans for the business. We model the options for you each year, so you know exactly what to pay yourself and when. Book a free consultation.</p>
`,
  },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);

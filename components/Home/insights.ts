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
<p>The government will raise the tax on property and savings income. If you receive rental income or significant interest, review how your income is structured, and whether property is held personally or through a company, before the changes take effect. We can model the impact for your circumstances.</p>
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
    date: 'December 2026',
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
    slug: 'self-assessment-deadline-2027',
    tag: 'Personal Tax',
    date: 'December 2026',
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
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);

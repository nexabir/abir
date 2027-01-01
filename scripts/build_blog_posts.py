"""Builds the career blog posts as JSON and SVG cover images.

Run from the project root:
    python scripts/build_blog_posts.py

Outputs:
    scripts/blog-posts.json        (posts to upload from the admin session)
    public/assets/blog/*.svg       (cover sources; render to PNG 1200x630 for the site)

Figures inside the posts are illustrative examples, not measured results.
"""
import json
import os
import datetime
import textwrap
from html import escape

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COVER_DIR = os.path.join(ROOT, 'public', 'assets', 'blog')

# Colours chosen to read well on both the light and dark themes.
BG = '#111827'
PANEL = '#1f2937'
GOLD = '#eab308'
INK = '#e5e7eb'
MUTED = '#9ca3af'


def svg_wrap(body, w=800, h=360):
    return (
        f'<svg viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg" role="img" '
        f'style="width:100%;height:auto;border-radius:12px" aria-label="Diagram">'
        f'<rect width="{w}" height="{h}" rx="12" fill="{BG}"/>{body}</svg>'
    )


def box(x, y, w, h, label, sub=''):
    s = (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{PANEL}" stroke="{GOLD}" stroke-width="1.5"/>'
         f'<text x="{x + w / 2}" y="{y + h / 2 - (6 if sub else 0)}" fill="{INK}" font-size="15" font-weight="700" '
         f'text-anchor="middle" font-family="Inter,Arial,sans-serif">{escape(label)}</text>')
    if sub:
        s += (f'<text x="{x + w / 2}" y="{y + h / 2 + 12}" fill="{MUTED}" font-size="12" text-anchor="middle" '
              f'font-family="Inter,Arial,sans-serif">{escape(sub)}</text>')
    return s


def arrow(x1, y1, x2, y2):
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{MUTED}" stroke-width="2" marker-end="url(#a)"/>')


ARROW_DEF = (f'<defs><marker id="a" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">'
             f'<path d="M0,0 L10,5 L0,10 z" fill="{MUTED}"/></marker></defs>')


def fig(caption, svg):
    return f'<figure>{svg}<figcaption>{escape(caption)}</figcaption></figure>'


# ---------- Figures ----------

FIG_CAREER = svg_wrap(ARROW_DEF + ''.join([
    box(10, 150, 130, 70, 'Public relations', '2020 to 2023'),
    arrow(142, 185, 158, 185),
    box(160, 150, 130, 70, 'Instructor', '2023 to 2025'),
    arrow(292, 185, 308, 185),
    box(310, 150, 130, 70, 'Business Analyst', 'Dec 2025 to Aug 2026'),
    arrow(442, 185, 458, 185),
    box(460, 150, 130, 70, 'Strategic Planner', 'Aug 2026 to now'),
    arrow(592, 185, 608, 185),
    box(610, 150, 130, 70, 'AI Agent Builder', 'Apps and assistants'),
]) + f'<text x="20" y="60" fill="{GOLD}" font-size="18" font-weight="700" font-family="Inter,Arial,sans-serif">Career path: from people work to analysis, planning and building</text>'
  + f'<text x="20" y="92" fill="{MUTED}" font-size="13" font-family="Inter,Arial,sans-serif">Each step kept the one before it: the analysis shapes what gets built.</text>')

FIG_AGENT = svg_wrap(ARROW_DEF + ''.join([
    box(20, 140, 150, 80, 'User request', 'in plain language'),
    arrow(172, 180, 200, 180),
    box(202, 120, 190, 120, 'Agent loop', 'plan, call tools, check'),
    arrow(394, 150, 420, 110),
    box(422, 70, 170, 70, 'Tools', 'database, API, email'),
    arrow(394, 200, 420, 240),
    box(422, 220, 170, 70, 'Memory', 'context and state'),
    arrow(594, 255, 620, 255),
    box(622, 200, 160, 100, 'Guardrails', 'limits, approvals, logs'),
]))

FIG_RAG = svg_wrap(ARROW_DEF + ''.join([
    box(20, 150, 140, 60, 'Question'),
    arrow(162, 180, 190, 180),
    box(192, 150, 160, 60, 'Retrieve', 'search the records'),
    arrow(354, 180, 382, 180),
    box(384, 150, 160, 60, 'Answer', 'only from the context'),
    arrow(546, 180, 574, 180),
    box(576, 150, 200, 60, 'Cited reply', 'or "not in the records"'),
    f'<text x="262" y="240" fill="{MUTED}" font-size="12" text-anchor="middle" font-family="Inter,Arial,sans-serif">'
    f'If nothing relevant is found, the assistant must say so instead of guessing.</text>',
]))

FIG_CASE = svg_wrap(''.join([
    f'<text x="20" y="34" fill="{GOLD}" font-size="16" font-weight="700" font-family="Inter,Arial,sans-serif">Illustrative monthly time saved (hours)</text>',
    f'<rect x="60" y="250" width="90" height="70" fill="{MUTED}" opacity="0.5"/>',
    f'<rect x="200" y="200" width="90" height="120" fill="{GOLD}"/>',
    f'<rect x="340" y="150" width="90" height="170" fill="{GOLD}"/>',
    f'<rect x="480" y="120" width="90" height="200" fill="{GOLD}"/>',
    f'<text x="105" y="340" fill="{MUTED}" font-size="13" text-anchor="middle" font-family="Inter,Arial,sans-serif">Manual</text>',
    f'<text x="245" y="340" fill="{MUTED}" font-size="13" text-anchor="middle" font-family="Inter,Arial,sans-serif">Month 1</text>',
    f'<text x="385" y="340" fill="{MUTED}" font-size="13" text-anchor="middle" font-family="Inter,Arial,sans-serif">Month 2</text>',
    f'<text x="525" y="340" fill="{MUTED}" font-size="13" text-anchor="middle" font-family="Inter,Arial,sans-serif">Month 3</text>',
    f'<text x="600" y="150" fill="{INK}" font-size="14" font-family="Inter,Arial,sans-serif">Payback when savings</text>',
    f'<text x="600" y="172" fill="{INK}" font-size="14" font-family="Inter,Arial,sans-serif">cover the build cost</text>',
]))

FIG_OKR = svg_wrap(ARROW_DEF + ''.join([
    box(300, 20, 200, 60, 'Objective', 'Grow recurring revenue'),
    arrow(400, 82, 200, 130), arrow(400, 82, 400, 130), arrow(400, 82, 600, 130),
    box(100, 132, 200, 60, 'Key result', 'Renewal rate 90%'),
    box(300, 132, 200, 60, 'Key result', 'Pipeline coverage 3x'),
    box(500, 132, 200, 60, 'Key result', 'Churn below 3%'),
    arrow(200, 194, 200, 240), arrow(400, 194, 400, 240), arrow(600, 194, 600, 240),
    box(100, 242, 200, 60, 'KPI', 'Monthly renewals'),
    box(300, 242, 200, 60, 'KPI', 'Open deals by stage'),
    box(500, 242, 200, 60, 'KPI', 'Cancellations'),
]))

FIG_STAR = svg_wrap(ARROW_DEF + ''.join([
    box(300, 140, 200, 80, 'Fact: Sales', 'amount, quantity, date key'),
    arrow(300, 180, 170, 90), arrow(500, 180, 630, 90),
    arrow(300, 200, 170, 290), arrow(500, 200, 630, 290),
    box(40, 50, 190, 70, 'Dim: Date', 'year, month, week'),
    box(570, 50, 190, 70, 'Dim: Product', 'category, brand'),
    box(40, 250, 190, 70, 'Dim: Region', 'district, channel'),
    box(570, 250, 190, 70, 'Dim: Customer', 'segment, first order'),
]))

FIG_PIPE = svg_wrap(ARROW_DEF + ''.join([
    box(20, 150, 150, 60, 'Source files', 'CSV, Excel, ERP'),
    arrow(172, 180, 200, 180),
    box(202, 150, 150, 60, 'Clean', 'types, duplicates'),
    arrow(354, 180, 382, 180),
    box(384, 150, 150, 60, 'Model', 'facts and dimensions'),
    arrow(536, 180, 564, 180),
    box(566, 150, 200, 60, 'Dashboard', 'refreshes on schedule'),
    f'<text x="400" y="260" fill="{MUTED}" font-size="13" text-anchor="middle" font-family="Inter,Arial,sans-serif">'
    f'Each step has one owner and one check, so the numbers can be trusted.</text>',
]))

FIG_RFM = svg_wrap(''.join(
    [f'<text x="20" y="30" fill="{GOLD}" font-size="16" font-weight="700" font-family="Inter,Arial,sans-serif">Recency (columns) by Frequency (rows), illustrative</text>']
    + [
        f'<rect x="{150 + c * 120}" y="{60 + r * 80}" width="112" height="72" rx="8" '
        f'fill="{["#4b3b0b", "#7a5f0c", "#eab308"][(c + r) // 2] if (c + r) < 4 else "#eab308"}" opacity="{0.35 + 0.1 * (c + r)}"/>'
        for r in range(3) for c in range(3)
    ]
    + [f'<text x="{206 + c * 120}" y="{104 + r * 80}" fill="{INK}" font-size="13" text-anchor="middle" font-family="Inter,Arial,sans-serif">{lab}</text>'
       for r, row in enumerate(['Low', 'Mid', 'High']) for c, lab in enumerate(['Old', 'Recent', 'Newest'])
       for lab in [f'{row} / {["Old", "Recent", "Newest"][c]}']]
))

FIG_RLS = svg_wrap(ARROW_DEF + ''.join([
    box(20, 140, 160, 80, 'Signed-in user', 'JWT with email'),
    arrow(182, 180, 210, 180),
    box(212, 140, 190, 80, 'Row policy', 'checks the user'),
    arrow(404, 180, 432, 180),
    box(434, 140, 160, 80, 'Allowed rows', 'only what they may see'),
    arrow(596, 180, 624, 180),
    box(626, 140, 150, 80, 'Database', 'enforces it'),
    f'<text x="400" y="270" fill="{MUTED}" font-size="13" text-anchor="middle" font-family="Inter,Arial,sans-serif">'
    f'The check runs in the database, so a client-side bug cannot expose other users rows.</text>',
]))

FIG_BEP = svg_wrap(''.join([
    f'<line x1="70" y1="300" x2="760" y2="300" stroke="{MUTED}"/>',
    f'<line x1="70" y1="40" x2="70" y2="300" stroke="{MUTED}"/>',
    f'<line x1="70" y1="300" x2="700" y2="70" stroke="{GOLD}" stroke-width="3"/>',
    f'<line x1="70" y1="120" x2="700" y2="120" stroke="{INK}" stroke-width="2" stroke-dasharray="6 6"/>',
    f'<line x1="70" y1="200" x2="700" y2="70" stroke="{MUTED}" stroke-width="2"/>',
    f'<circle cx="400" cy="160" r="6" fill="{GOLD}"/>',
    f'<text x="410" y="150" fill="{INK}" font-size="13" font-family="Inter,Arial,sans-serif">Break-even point</text>',
    f'<text x="700" y="60" fill="{GOLD}" font-size="13" font-family="Inter,Arial,sans-serif">Revenue</text>',
    f'<text x="700" y="112" fill="{INK}" font-size="13" font-family="Inter,Arial,sans-serif">Fixed cost</text>',
    f'<text x="700" y="225" fill="{MUTED}" font-size="13" font-family="Inter,Arial,sans-serif">Total cost</text>',
    f'<text x="20" y="30" fill="{GOLD}" font-size="16" font-weight="700" font-family="Inter,Arial,sans-serif">Units sold vs money (illustrative)</text>',
]))


# ---------- Posts ----------

POSTS = [
    {
        'slug': 'career-analyst-who-builds-with-ai',
        'category': 'Career',
        'title': 'From Business Analyst to AI Agent Builder: A Career Map',
        'snippet': 'How a business analyst can grow into a strategic planner who builds AI systems, and what each step teaches.',
        'cover_label': 'Career path',
        'body': f'''
<p>My career started in public relations and teaching, then moved into business analysis. In analysis work I collected requirements, cleaned data, built reports and tested the result with the people who used it. That work taught me one lesson that still guides my career: a tool is only useful when it answers a real business question.</p>
{fig('Career path from business analyst to AI agent builder', FIG_CAREER)}
<h2>Step 1: Learn the business before the software</h2>
<p>A good analyst starts with the decision the business has to make. Which product is losing margin? Which region needs more field staff? Which customers are about to leave? Every dashboard or app should be traced back to one of those decisions. If it cannot be, it is decoration.</p>
<h2>Step 2: Turn analysis into a plan</h2>
<p>Strategic planning connects the analysis to action. In practice this means three things: a clear objective, a small set of measures that show progress, and an owner for each measure. I use the same structure whether I am writing a marketing plan or scoping a new internal tool.</p>
<h2>Step 3: Build the thing that runs the plan</h2>
<p>This is where AI agents changed what I can build. An agent can write a first version of a database schema, the screens, the validation rules and the tests in a fraction of the usual time. The analyst does not disappear. The analyst becomes the person who writes the rules, checks each step and decides what ships.</p>
<h3>What the analysis skills give an AI builder</h3>
<ul>
<li><strong>Requirements:</strong> a written scope stops an agent from building features nobody asked for.</li>
<li><strong>Data sense:</strong> you can spot a wrong join or an impossible value before it reaches a chart.</li>
<li><strong>Stakeholder habit:</strong> you show a working version early and change it based on feedback.</li>
</ul>
<h2>What I would tell a new analyst</h2>
<p>Learn SQL and one BI tool well. Then learn to build a small working app with a database and a login. You do not need to become a full-time software engineer to use these skills. You need to be able to describe a system precisely, test it and explain what it does.</p>
''',
    },
    {
        'slug': 'anatomy-of-a-business-ai-agent',
        'category': 'AI Agents',
        'title': 'Anatomy of a Business AI Agent: Tools, Memory and Guardrails',
        'snippet': 'A plain-language guide to how an AI agent loop works, and the three controls every business agent needs.',
        'cover_label': 'Agent loop',
        'body': f'''
<p>An AI agent is a language model that can take actions. It reads a request, decides what to do, calls tools, checks the results and repeats until the task is done or it needs a person. Most business agents are built from four parts: the loop, the tools, the memory and the guardrails.</p>
{fig('How a business agent loop uses tools, memory and guardrails', FIG_AGENT)}
<h2>The loop</h2>
<p>The loop is simple. The model receives the request and the list of tools it may use. It returns either a final answer or a tool call. The application runs the tool and sends the result back. This continues until the answer is ready. Each pass should be logged so that a person can see what happened.</p>
<h2>Tools</h2>
<p>A tool is a function with a clear name, typed inputs and a short description. Good tools are narrow. A tool called <code>get_order_status(order_id)</code> is safer than one called <code>run_sql(query)</code>. Narrow tools make the agent easier to test and harder to misuse.</p>
<h2>Memory</h2>
<p>Memory has two kinds. Short-term memory is the conversation and the results of the current task. Long-term memory is stored facts, such as a customer's preferred currency or the date a report was last produced. Keep long-term memory small and auditable. Store only what the business needs to continue the work.</p>
<h2>Guardrails</h2>
<p>Guardrails are the controls that protect the business. In a working system they include:</p>
<ul>
<li><strong>Limits:</strong> a maximum number of steps and a timeout per task.</li>
<li><strong>Approvals:</strong> actions that change money, send messages or delete data need a person to confirm.</li>
<li><strong>Logs:</strong> every tool call, input and output is recorded with a time stamp.</li>
</ul>
<h2>A practical rule</h2>
<p>Start with read-only tools. Add write actions one at a time, each with its own approval step and a test. This is how I approach assistants inside the apps I build, and it keeps the first release small enough to trust.</p>
''',
    },
    {
        'slug': 'rag-for-business-records',
        'category': 'AI Agents',
        'title': 'RAG for Business Records: Answers Only From Your Own Data',
        'snippet': 'Retrieval-augmented generation explained for business teams, with the rule that stops an assistant from guessing.',
        'cover_label': 'Retrieval flow',
        'body': f'''
<p>Ask a general chatbot about your company's policy and it may give a confident answer that is simply wrong. Retrieval-augmented generation, or RAG, fixes this by making the model read your records before it answers. The result is an assistant that answers from your data and says so when the data does not contain the answer.</p>
{fig('Retrieval-augmented generation: search first, answer from the results', FIG_RAG)}
<h2>How it works</h2>
<ol>
<li><strong>Index:</strong> split your documents into short passages and store an embedding (a numeric vector) for each one.</li>
<li><strong>Retrieve:</strong> when a question arrives, embed the question and find the passages with the closest vectors.</li>
<li><strong>Answer:</strong> pass only those passages to the model with instructions to answer from them.</li>
<li><strong>Cite:</strong> show the source passage with the answer so a person can check it.</li>
</ol>
<h2>The rule that matters most</h2>
<p>If the retrieved passages do not contain the answer, the assistant must say that the records do not cover the question. This is the rule I follow in grounded assistants such as MisAIAgent, an assistant for academic and departmental questions. A confident wrong answer damages trust faster than an honest "not in the records".</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Chunks too large:</strong> a long passage hides the one sentence that matters. Try passages of a few hundred words.</li>
<li><strong>No metadata:</strong> store the document name, date and owner with each passage so answers can be filtered and audited.</li>
<li><strong>No evaluation:</strong> keep a list of twenty real questions with known answers and re-run it after each change.</li>
</ul>
<h2>When you do not need RAG</h2>
<p>If the answer is a number in a database, use a query, not a language model. Reserve RAG for questions that need reading: policies, contracts, meeting notes and guidelines.</p>
''',
    },
    {
        'slug': 'business-case-for-an-ai-agent',
        'category': 'Strategy & Planning',
        'title': 'How to Write a Business Case for an AI Agent, With Payback Maths',
        'snippet': 'A step-by-step method for estimating the cost, benefit and payback of an AI agent before anyone builds it.',
        'cover_label': 'Payback',
        'body': f'''
<p>Most AI projects fail to get approval for a simple reason: the proposal describes what the system does, not what it is worth. A business case turns the idea into numbers that a manager can challenge. The maths is not complicated. The discipline is in estimating honestly.</p>
{fig('Illustrative example: hours saved per month, growing as the agent is used', FIG_CASE)}
<h2>Step 1: Measure the current process</h2>
<p>Count how often the task happens, how long each run takes and who does it. For example: 40 reports a month, 45 minutes each, done by one analyst. That is 30 hours a month. Write the measurement down with its source.</p>
<h2>Step 2: Estimate the share the agent can do</h2>
<p>Be conservative. Most agents handle the routine part of a task and leave the judgement to a person. If the agent can prepare 70 per cent of each report, the saving is about 21 hours a month, not 30.</p>
<h2>Step 3: Add the build and running costs</h2>
<ul>
<li><strong>Build:</strong> the hours to design, test and deploy, multiplied by a realistic rate.</li>
<li><strong>Running:</strong> model usage, hosting, storage and a monthly review.</li>
<li><strong>Risk:</strong> a small provision for rework and for mistakes found in review.</li>
</ul>
<h2>Step 4: Calculate payback</h2>
<p>The simple formula is:</p>
<pre><code>payback (months) = build cost / (monthly hours saved x hourly cost - monthly running cost)</code></pre>
<p>Using the figures above, with an invented build cost of 400 hours of analyst time and a net monthly benefit of 21 hours saved, payback takes about 19 months before any other gains. That may not be worth it. If the same agent saves the time of three people, the payback is much shorter. The purpose of the calculation is to see which case holds up.</p>
<h2>Step 5: Write the decision in one paragraph</h2>
<p>State the problem, the measured cost, the expected saving, the risk and the payback. Then name the first small release that proves the assumption. Managers approve small, testable steps more readily than large programmes.</p>
''',
    },
    {
        'slug': 'from-strategy-to-dashboard-okrs',
        'category': 'Strategy & Planning',
        'title': 'From Strategy to Dashboard: Turning Objectives into KPIs',
        'snippet': 'How to connect a strategic objective to key results and the operational KPIs that a dashboard should show.',
        'cover_label': 'Objectives',
        'body': f'''
<p>A strategy that lives only in a presentation does not change behaviour. A dashboard that shows forty metrics with no link to a strategy does not either. The work of a strategic planner is to connect the two: each chart should answer a question that moves the business toward its objective.</p>
{fig('An objective broken into key results and the KPIs that track them', FIG_OKR)}
<h2>Start with one objective</h2>
<p>Pick a single objective for the quarter, such as growing recurring revenue. Write it in plain words. A good objective is specific enough to argue about and short enough to remember.</p>
<h2>Define three to five key results</h2>
<p>Key results are measurable outcomes. "Renewal rate reaches 90 per cent" is a key result. "Improve renewals" is not. Each key result needs a current value, a target, an owner and a date.</p>
<h2>Choose the KPIs that feed each key result</h2>
<p>KPIs are the operational measures that move the key result. For renewal rate, the KPIs might be the number of contracts due each month, the number contacted before renewal and the cancellations with reasons. Every KPI should have a definition written in one sentence, including the source table and the filter.</p>
<h2>Design the dashboard around the decision</h2>
<ul>
<li>One headline row: the objective and its key results, with a status colour.</li>
<li>One row of drivers: the KPIs, each with a trend over the last twelve periods.</li>
<li>One detail view: the records behind any number that looks wrong.</li>
</ul>
<h2>Review it on a fixed rhythm</h2>
<p>A weekly fifteen-minute review that asks "what changed and what will we do" does more than any new chart. Keep a short log of decisions taken from the dashboard. If a metric never changes a decision, remove it.</p>
''',
    },
    {
        'slug': 'power-bi-star-schema-for-sales',
        'category': 'Business Analytics',
        'title': 'Power BI Star Schema for Sales Analytics: A Practical Model',
        'snippet': 'Why a star schema makes Power BI reports faster and easier to trust, with a sales model you can copy.',
        'cover_label': 'Star schema',
        'body': f'''
<p>Many Power BI reports are slow and hard to change because the data was loaded as one wide table. A star schema splits the data into one fact table that records events and several dimension tables that describe them. The model is easier to understand, faster to filter and less likely to double count.</p>
{fig('A sales star schema: one fact table surrounded by four dimensions', FIG_STAR)}
<h2>The fact table</h2>
<p>The fact table holds one row per sales event: the date key, product key, customer key, region key, quantity and amount. It should contain numbers you can add up, and keys that link to the dimensions. Keep text out of it.</p>
<h2>The dimension tables</h2>
<ul>
<li><strong>Date:</strong> one row per day, with year, month, week and a fiscal period. Create it once and reuse it in every model.</li>
<li><strong>Product:</strong> category, brand and a unit cost.</li>
<li><strong>Region:</strong> district, channel and sales team.</li>
<li><strong>Customer:</strong> segment and first order date.</li>
</ul>
<h2>Relationships and measures</h2>
<p>Connect each dimension to the fact table with a one-to-many relationship that filters from the dimension. Write measures in DAX rather than calculated columns. A measure such as <code>Total Sales = SUM(Sales[Amount])</code> is recalculated for every filter, which is what a report needs.</p>
<h2>Checks before you publish</h2>
<ul>
<li>Every fact key matches a dimension row. Unmatched rows show up as a blank category and hide revenue.</li>
<li>The date table covers every date in the fact table.</li>
<li>One total is reconciled with the source system each month.</li>
</ul>
<p>A clean model takes longer to design than a flat table. It pays back the first time someone asks for a new cut of the data and the answer takes minutes instead of days.</p>
''',
    },
    {
        'slug': 'excel-to-live-dashboard',
        'category': 'Business Analytics',
        'title': 'Moving From Excel Reports to a Live Dashboard, Step by Step',
        'snippet': 'A practical migration path from a manual Excel report to a refreshing dashboard, without losing trust in the numbers.',
        'cover_label': 'Pipeline',
        'body': f'''
<p>Most businesses start their reporting in Excel, and that is a good place to start. The problem appears when the same report is rebuilt by hand every week, and nobody is sure which version is correct. A live dashboard removes the manual steps, but only if the numbers stay trustworthy during the change.</p>
{fig('A reporting pipeline with one owner and one check at each stage', FIG_PIPE)}
<h2>Step 1: Freeze the current report</h2>
<p>Take last month's Excel report and write down every number it shows, with its formula. This is your reference. Without it you cannot prove that the new dashboard is right.</p>
<h2>Step 2: Move the raw data into one place</h2>
<p>Load the source extracts into a single table or database. Give each column a clear name and a type. Remove duplicates and fix the obvious errors, such as text in number columns, and record each fix.</p>
<h2>Step 3: Rebuild the logic once</h2>
<p>Move each formula into the model, where it is written once and reused. In Power Query or SQL, a revenue calculation becomes one definition rather than a column repeated across six sheets.</p>
<h2>Step 4: Reconcile before you switch</h2>
<p>Run the old and new reports side by side for two cycles. Every total must match, or the difference must be explained. Keep the reconciliation in the project so the next person can repeat it.</p>
<h2>Step 5: Schedule the refresh and set the owner</h2>
<p>Schedule the data refresh and name one owner for the dashboard. The owner answers questions and approves changes. Retire the Excel file only after the owner has signed off the reconciliation.</p>
''',
    },
    {
        'slug': 'rfm-customer-segmentation',
        'category': 'Business Analytics',
        'title': 'RFM Customer Segmentation Explained, With a Scoring Grid',
        'snippet': 'How recency, frequency and monetary value split customers into groups you can act on, with the scoring logic behind it.',
        'cover_label': 'RFM grid',
        'body': f'''
<p>Not every customer deserves the same attention. RFM segmentation is a simple and widely used method that scores each customer on three behaviours: how recently they bought (recency), how often they buy (frequency) and how much they spend (monetary value). The result is a small set of groups that a marketing or sales team can act on.</p>
{fig('Recency and frequency grid used to label customer groups', FIG_RFM)}
<h2>Calculate the three values</h2>
<pre><code>import pandas as pd

snapshot = orders["order_date"].max() + pd.Timedelta(days=1)
rfm = orders.groupby("customer_id").agg(
    recency=("order_date", lambda d: (snapshot - d.max()).days),
    frequency=("order_id", "nunique"),
    monetary=("amount", "sum"),
)</code></pre>
<p>Use one snapshot date for the whole calculation so that every customer is measured at the same moment.</p>
<h2>Score each dimension</h2>
<p>Split each measure into quintiles or into three bands. For recency, a lower number of days is better, so the scores run the other way. Combine the scores into a short code, such as 5-4-4.</p>
<h2>Name the segments</h2>
<ul>
<li><strong>Champions:</strong> recent, frequent and high spend. Reward them and ask for referrals.</li>
<li><strong>Loyal:</strong> frequent but not recently active. Remind them of the range.</li>
<li><strong>At risk:</strong> good history, long gap since the last order. Contact them first.</li>
<li><strong>New:</strong> recent but only one order. Help them with a second purchase.</li>
</ul>
<h2>Check the result</h2>
<p>Look at the size of each segment and its revenue share. If one segment holds most of the revenue, that is a finding worth reporting. RFM is a starting point. Test whether each segment responds to a different message before you rely on it.</p>
''',
    },
    {
        'slug': 'row-level-security-for-business-apps',
        'category': 'Business Analytics',
        'title': 'Row-Level Security for Business Apps on Supabase',
        'snippet': 'Why database-level access rules protect business data better than checks in the browser, with a policy pattern to copy.',
        'cover_label': 'Access rules',
        'body': f'''
<p>A business app that hides a button is not secure. Anyone with the browser's developer tools can call the database directly. The real protection is a rule in the database that decides which rows each signed-in user may read or change. In Supabase this is called row-level security (RLS).</p>
{fig('Row-level security: the database checks each request against the signed-in user', FIG_RLS)}
<h2>Turn RLS on for every table</h2>
<p>Enable row-level security on each table that holds business data. Without it, the table is open to anyone with the public key. A table with no policies blocks everyone, so you must add a policy for each permitted action.</p>
<h2>Write a policy that matches your business rule</h2>
<pre><code>create policy "staff read own company" on public.orders
  for select to authenticated
  using (company_id = (auth.jwt() -&gt; 'company_id')::int);</code></pre>
<p>The policy reads a claim from the signed-in user's token and allows only the rows that match. The rule lives in one place and applies to every query, including ones written later.</p>
<h2>Separate read and write rules</h2>
<ul>
<li><strong>Read:</strong> wide access for the team that needs to see the data.</li>
<li><strong>Write:</strong> narrow access, such as only the owner of a record or one administrator account.</li>
</ul>
<h2>Test it as a user, not as an administrator</h2>
<p>Sign in as a normal user and try to read and change rows that belong to someone else. The test fails if the rows come back. Keep the test queries in the repository so they run again after every schema change.</p>
<h2>Do not treat the browser check as the control</h2>
<p>A check in the client protects the user interface, and it is useful for clarity. It is not a security control. The database policy is the control that matters.</p>
''',
    },
    {
        'slug': 'break-even-analysis-for-a-turnaround',
        'category': 'Strategy & Planning',
        'title': 'Break-Even Analysis for a Turnaround Plan, With a Worked Example',
        'snippet': 'How to find the break-even point, test the plan against it and show a board what has to change for the business to recover.',
        'cover_label': 'Break-even',
        'body': f'''
<p>When a business unit is losing money, the first question is not how to grow. It is how many units must be sold before the unit covers its costs. Break-even analysis answers that question, and it gives a turnaround plan a measurable target.</p>
{fig('Illustrative break-even chart: revenue crosses total cost at the break-even point', FIG_BEP)}
<h2>The formula</h2>
<pre><code>break-even units = fixed costs / (price per unit - variable cost per unit)</code></pre>
<p>Fixed costs are the costs that do not change with volume, such as rent, salaries and software. Variable costs rise with each unit, such as materials and delivery. The gap between price and variable cost is the contribution each unit makes toward fixed costs.</p>
<h2>A worked example with invented figures</h2>
<p>Suppose a unit has monthly fixed costs of 600,000, sells at 500 per unit and has a variable cost of 350 per unit. The contribution is 150 per unit. Break-even is 600,000 / 150, which is 4,000 units a month. If the unit sells 3,200 units, it is 800 units short each month.</p>
<h2>Test the levers</h2>
<ul>
<li><strong>Price:</strong> a 5 per cent price rise adds 25 to the contribution and lowers break-even to about 3,429 units.</li>
<li><strong>Variable cost:</strong> cutting 20 from the variable cost raises the contribution to 170 and lowers break-even to about 3,529 units.</li>
<li><strong>Fixed cost:</strong> removing 100,000 of fixed cost lowers break-even to about 3,333 units.</li>
</ul>
<p>Each lever is tested separately, and then in combination. The combined plan should show a target the board can follow each month.</p>
<h2>Report it honestly</h2>
<p>State the assumptions, the range of outcomes and the decision needed. A break-even chart that shows the gap, with the levers and their effect, is usually more persuasive than a long narrative. Numbers in this example are invented for illustration.</p>
''',
    },
]


def make_cover(slug, label, title):
    lines = textwrap.wrap(title, 26)[:3]
    text = ''.join(
        f'<text x="60" y="{230 + i * 64}" fill="{INK}" font-size="52" font-weight="700" '
        f'font-family="Inter,Arial,sans-serif">{escape(line)}</text>'
        for i, line in enumerate(lines)
    )
    svg = (
        '<svg viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escape(title) + '">'
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'
        f'<stop offset="0" stop-color="{BG}"/><stop offset="1" stop-color="#3f2f05"/></linearGradient></defs>'
        '<rect width="1200" height="630" fill="url(#g)"/>'
        f'<rect x="60" y="60" width="120" height="8" rx="4" fill="{GOLD}"/>'
        f'<text x="60" y="130" fill="{GOLD}" font-size="28" font-weight="700" font-family="Inter,Arial,sans-serif">{escape(label.upper())}</text>'
        f'{text}'
        '</svg>'
    )
    os.makedirs(COVER_DIR, exist_ok=True)
    path = os.path.join(COVER_DIR, f'{slug}.svg')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(svg)
    # Social platforms do not show SVG previews. Render the SVG to PNG (1200x630) with
    # headless Edge and use the PNG; the SVG is kept as the editable source.
    return f'/assets/blog/{slug}.png'


def main():
    base = datetime.datetime(2027, 1, 1, tzinfo=datetime.timezone.utc)
    out = []
    for i, post in enumerate(POSTS):
        day = base - datetime.timedelta(days=i * 3)
        ts = int(day.timestamp() * 1000)
        cover = make_cover(post['slug'], post['cover_label'], post['title'])
        out.append({
            'id': ts,
            'title': post['title'],
            'snippet': post['snippet'],
            'content': post['body'].strip(),
            'image': cover,
            'timestamp': ts,
            'category': post['category'],
            'slug': post['slug'],
        })
    path = os.path.join(ROOT, 'scripts', 'blog-posts.json')
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print(f'wrote {len(out)} posts to {path}')


if __name__ == '__main__':
    main()

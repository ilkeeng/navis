import { useState, useMemo } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// DATA LAYER — distilled from the NavisAI trajectory dataset (15 case studies:
// 8 founder paths, 7 corporate paths spanning Google, Meta, Amazon, Stripe,
// Microsoft Research, OpenAI, DeepMind). Biographies stripped; only shared,
// repeatable execution patterns retained. Skill Trees blend core academic CS
// curriculum (CSC110/111, MAT137/CSC165, CSC207, CSC236/263, CSC369, CSC343,
// CSC458, capstone-level system design) with practical execution strategy.
// ─────────────────────────────────────────────────────────────────────────────

const PLANS = {
  Corporate: {
    1: {
      mission: [
        "Apply to early-talent programs (Google STEP, Microsoft Explore, Meta University) in the first application window — even with an empty resume. In the dataset, first-cycle rejection followed by a written post-mortem of every fumbled question was the single most common Year 1 pattern among eventual Big Tech hires.",
        "Build ONE portfolio project in a deliberately complex domain (payments, expense tracking, real-time data) that is simple enough to finish properly in 6 weeks — this exact project becomes your talking point in every interview for the next 3 years.",
        "Build a structured STAR-format answer library covering 25 common behavioral questions. Dataset pattern: candidates passing OAs but failing phone screens traced the failure to behavioral performance, not code.",
      ],
      playbook: [
        "Join the competitive programming circuit (ICPC practice sessions) in week one — even as a non-team member. Use sessions as structured algorithm prep and to form a 4–5 person mock interview group that meets every other Sunday.",
        "Cold-email professors or senior engineers with a SPECIFIC technical question about a limitation in their published work — not a generic 'can I work with you.' Dataset response rate on specific questions: replies within 24–48 hours. Generic outreach: near zero.",
        "Treat your first rejection cycle as data collection: maintain a spreadsheet tracking conversion rates at every stage (application → OA → phone screen → onsite) per company. Diagnose your weakest stage and attack only that stage for the next cycle.",
        "Read one world-class company's entire public developer documentation (e.g., Stripe's API docs) and keep a running document of every design decision you find elegant and why. Then write a tutorial that explains one feature more clearly than the official docs — published explainers in the dataset generated unsolicited recruiter and developer-advocate contact.",
        "Attend every public research seminar or incubator open house available to you regardless of topic — top performers treated these as training in what excellent technical communication looks like, and got on a first-name basis with staff who later provided referrals.",
      ],
      skillTree: [
        "Programming fundamentals & software design (CSC110/111-level): functions, abstraction, recursion, testing discipline, and clean code style — enforced from day one with a linter/formatter on every commit, so every repo a recruiter opens reads like professional code.",
        "Mathematical proofs & discrete math (MAT137/CSC165-level): induction, logic, asymptotic notation — the literal language of every OA and algorithms interview. Applied habit: for every solution you write, argue correctness and state the edge cases (empty input, n=1, duplicates, overflow) before submitting.",
        "Algorithms foundation: graph traversal, dynamic programming, and string manipulation drilled through contest problems — target competence, not completion counts, and log every category you fumble.",
        "Probability & statistics supplement: dataset ML-track hires enrolled in an extra STAT course immediately after their first Kaggle competition exposed foundation gaps. Start a Kaggle account in semester one to run the same diagnostic.",
        "Full-stack baseline: ship the portfolio project with a real backend, a real database, and deployed hosting — the dataset standard was a working app, not a tutorial clone.",
        "Technical writing: one published explainer or tutorial this year. Dataset pattern: written artifacts (tutorials, post-mortems, blog posts) compounded into referrals more reliably than raw grades.",
      ],
    },
    2: {
      mission: [
        "Convert last year's rejection post-mortem into an offer: re-apply to the same early-talent programs after a full winter of drilling ONLY your documented weak categories (e.g., DP and graph traversal). This targeted re-application loop was the highest-conversion pattern in the dataset.",
        "Land a first internship/co-op with REAL production work — a mid-sized company with a high-traffic API beats a prestigious brand with no responsibility. Dataset hires credited unglamorous backend roles (database indexing, caching, ETL pipelines) as their fastest learning year.",
        "Produce one written technical artifact with external validation: a detailed incident post-mortem adopted by your team, a reproduction report of a published paper (including any bugs found), or a workshop paper submission.",
      ],
      playbook: [
        "TA or tutor the hardest course you've completed (algorithms is ideal). Dataset rationale: teaching under pressure is the fastest gap-finder in your own understanding — the pay is irrelevant.",
        "When production breaks during your internship, write the post-mortem nobody asked for. In the dataset, one intern's incident write-up became company onboarding material — incident documentation is a career asset, not homework.",
        "Upgrade any reading group you join from 'paper summaries' to 'adversarial critiques' — find the weakness in every paper or design doc. This format change built reputations that generated warm referrals for next-cycle applications.",
        "If research-track: apply for undergraduate research awards (NSERC USRA or equivalent) and expect first-attempt rejection — winning applications described what the student would CONTRIBUTE, not what they wanted to learn. Rewrite and resubmit.",
        "Keep a private log of every concept you don't understand at your internship or lab. Track the rate at which the log shrinks — it's the only honest progress metric in your first production environment.",
        "Run mock interviews on a fixed cadence with your study group (every other Sunday, in person). Dataset hires treated this as non-negotiable infrastructure, not optional practice.",
      ],
      skillTree: [
        "Software design & architecture (CSC207-level): interfaces, design patterns, SOLID principles, dependency injection — practiced by refactoring your Year 1 portfolio project into a modular, typed architecture; interviewers at every dataset company probed design reasoning, not just working code.",
        "Data structures & algorithmic efficiency (CSC236/263-level): complexity proofs, balanced trees, hashing, amortized analysis — applied to real systems: profile one slow endpoint or query at your internship, identify the O(n²) culprit, and document the before/after numbers for interviews.",
        "Databases in depth: indexing strategy, caching, transactions — the dataset's most-cited Year 2 internship skill. Pair coursework with your internship's real query problems.",
        "Computer Networks fundamentals: TCP/IP, HTTP, partitions and their failure modes — a recurring critical elective across both Canadian and US trajectories in the dataset.",
        "Production data work: build one real ETL or data pipeline end-to-end. Dataset insight from ML-track hires: data quality work compounds faster than model architecture work at production scale.",
        "Paper reproduction skill (research track): reproduce one published result exactly. One dataset trajectory found an unreported indexing bug doing this — and the polite bug report to the authors became a multi-year Microsoft Research mentorship.",
      ],
    },
    3: {
      mission: [
        "Secure the junior-year Big Tech internship (Google SWE, Meta, Amazon, Stripe, or a research lab like Mila/MSR) — every full-time offer in the dataset traced directly back to this internship and its return offer.",
        "Ship measurable, citable impact during the internship: a 35% p95 latency reduction, a feature touching 400K monthly developers, a project reaching code review unusually fast — get the NUMBER and the manager's words in writing before you leave.",
        "Reach 300+ cumulative practice problems by end of junior year AND close your named gap between intern-level and L4-level expectations: system design. Dataset hires prepped it specifically after manager warnings, including studying canonical sources like Amazon's Dynamo paper.",
      ],
      playbook: [
        "Build one public technical asset that replaces 'I did practice problems' as your interview talking point — a benchmarking tool, an open-source utility, or a deep-dive blog post (e.g., on idempotency in payment systems). Dataset artifacts at this stage: 180-star repos and 12,000-read posts that were referenced in every subsequent loop.",
        "During the internship, ask your host engineer in week 1 what separates intern output from new-grad output on this team — then close that exact gap. One dataset exit review named 'infrastructure thinking' as the growth area; the intern built his next 6 months around it.",
        "Warm referrals beat portals: dataset internships at Stripe and Mila came from a developer advocate who'd seen a tutorial and a researcher who'd been cited in the student's paper. Your published work IS your application channel — keep shipping it.",
        "TRAP (from dataset risk analyses): mid-tier startups will offer 'senior-adjacent' titles to high-performing juniors. The title is the hook. Run the comparison on learning rate and optionality at year five, not on the label — every dataset hire who faced this declined, with one writing: 'titles at an early-stage startup tell me nothing about what I'll know in three years.'",
        "TRAP: after your internship, peers will argue Big Tech is 'wasting prime years' versus startup equity. Write out your original reasoning before engaging; if it's still sound, stop engaging. Dataset quote: 'the most important thing I did was not change my mind because other people were loud.'",
      ],
      skillTree: [
        "Operating systems & low-level systems (CSC369-level): processes, threads, scheduling, virtual memory, synchronization — the foundation behind every 'how would you make this faster' interview question; write one genuinely multi-threaded program and debug a real race condition.",
        "Database management systems & indexing (CSC343-level): raw SQL fluency, EXPLAIN/ANALYZE query plans, composite indexes, normalization trade-offs — the dataset's Amazon hire landed a DynamoDB team in part on demonstrated database internals depth.",
        "Distributed systems: replication, partitions, idempotency, consensus — the single most common critical elective across the dataset's corporate trajectories (CS 454, CPSC 416, CSC469 equivalents).",
        "System design canon: design a distributed key-value store, a feed, a payments flow — anchored in real papers (Dynamo) and real post-mortems, not just interview-prep videos.",
        "ML specialization (if applicable): applied ML + computational inference coursework, plus one concrete production-style project — dataset pattern: a data augmentation pipeline moving a model from 61% → 79% accuracy taught more than any architecture course.",
        "Research output (research track): a first-author paper at a serious venue (ICML/ICLR/NeurIPS) — the dataset's OpenAI, DeepMind, and MSR hires were made primarily on publication record, with two follow-up emails arriving within 48 hours of a single widely shared technical post.",
      ],
    },
    4: {
      mission: [
        "Convert the return offer and sign at an elevated level — dataset outcomes: L4 at Google, E4 at Meta, SDE II at Amazon, L3 at Stripe. Returning interns with documented impact consistently entered above the standard new-grad band.",
        "Run 1–3 additional interview loops at peer companies purely as calibration and leverage — dataset negotiations using competing offers and public levels.fyi data closed 9–22% above the initial number.",
        "Graduate with your skills SHARPER than at offer time: maintain a weekly problem cadence and ship one final public artifact (one dataset hire published an arXiv preprint in the 3 weeks between convocation and day one, calling it 'a gift to my future manager').",
      ],
      playbook: [
        "Negotiation protocol from the dataset: never accept on the call; collect every public compensation data point for your exact role and location over a two-week prep window; disclose competing offers with specific numbers; negotiate over multiple rounds (one dataset hire ran three rounds for +22%).",
        "Choose your office strategically — dataset hires negotiated Vancouver over Seattle and Waterloo over Mountain View for family proximity and cost of living. Location is a negotiable term; treat it like one.",
        "TRAP (highest-frequency Year 4 failure mode in the dataset): prep atrophy after the offer. One hire let his practice lapse for 3 weeks post-offer and restarted only after a friend called it out — skill decay outpaces acquisition, and you don't want to arrive having coasted for 8 months.",
        "TRAP (research track): respected professors will make a sophisticated case that skipping the PhD caps your influence. The dataset counter-move: interview 6 working researchers at your specific target org — with and without PhDs — and ask what the credential would change for YOUR target role. In the dataset case, the publication record mattered more, and the student declined the PhD in writing.",
        "TRAP: inbound 'founding scientist / founding engineer' offers will spike after any public success. Test each against a written list of the problems you most want to work on over five years — in the dataset, none of the startup offers mapped to the list; the chosen role did. Decline with one polite template email and don't reopen.",
      ],
      skillTree: [
        "Computer networks & distributed systems (CSC458-level): TCP/HTTP internals, routing, load balancing, replication, fault tolerance — the exact substrate of L4/E4 system design rounds; be able to explain what actually happens between a browser request and your service's response.",
        "Capstone software engineering & system design: run a complete technical audit of one flagship project — security (OWASP Top 10, secrets handling, access control), test coverage, observability, and a written monolith-vs-microservices verdict — and present it as a one-page design doc, the dataset's most-cited new-grad differentiator.",
        "System design depth for loops that include it: consistency models, queues, sharding, rate limiting, idempotent retries — rehearsed as 35-minute structured deliveries.",
        "Behavioral depth: a story bank of 10 STAR stories from internships covering impact, conflict, ambiguity, and cross-team work — Year 4 loops in the dataset weighted these heavily.",
        "Specialization electives that interview well: grad-level distributed computing, ML efficiency, randomized algorithms — dataset hires audited grad courses to signal depth.",
        "Public technical writing as a career flywheel: the dataset shows tutorials, post-mortems, and deep-dives converting into referrals, mentorships, and onboarding-buddy coincidences years later. Keep the pipeline running into your first job.",
      ],
    },
  },
  Founder: {
    1: {
      mission: [
        "Ship one scrappy tool that solves YOUR own concrete problem and post it where its users live (Reddit, Hacker News, a campus Discord). Dataset Year 1 outcomes from this exact move: 800 installs in a weekend, 2,000 unique visitors, front-page traction — all from utility scripts, none from 'startup ideas.'",
        "Run 5+ real user research sessions with a community you have authentic access to — dataset founders used cultural associations, student clubs, and family-business networks, with one hosting 'informal research sessions disguised as social dinners.'",
        "Join your campus entrepreneurship ecosystem in WEEK ONE (club, incubator open houses, pitch events) and convert attendance into two named relationships: one mentor who replies to your emails, one peer who argues productively with you about ideas.",
      ],
      playbook: [
        "Cold-email every mentor on your entrepreneurship club's roster until one replies — the dataset's first advisor relationships came from exactly this volume play, not from warm networks.",
        "Attend incubator open houses as a NON-member purely to absorb pitch feedback. Dataset founders got on first-name terms with program staff a full two years before applying — those relationships later became fund introductions.",
        "Write 'talk to people first' on paper and tape it to your monitor. The dataset's most expensive failure pattern: 18 months of infrastructure nobody used because customer discovery came second.",
        "Self-fund your stack with a side income (freelancing, automation gigs) and reinvest into your own infrastructure budget — one dataset founder funded his entire university tech stack from a first-year side operation, and the operation itself taught him distributed systems.",
        "Launch fast, measure retention honestly, and kill without sentiment: one dataset founder hit #5 on Product Hunt with 1,100 signups, watched day-30 retention come in at 4%, and abandoned the product. That kill decision was a Year 1 win, not a failure.",
      ],
      skillTree: [
        "Programming fundamentals & software design (CSC110/111-level): master functions, abstraction, recursion, and testing discipline — then enforce it in your MVP: consistent naming, small composable functions, and a linter/formatter running on every commit, so the codebase stays legible the day a co-founder or first contractor opens it.",
        "Mathematical proofs & discrete math (MAT137/CSC165-level): induction, logic, and asymptotic reasoning — converted into edge-case discipline for production: prove to yourself what your code does on empty input, n=1, duplicate keys, and concurrent writes BEFORE a paying user finds out for you.",
        "Rapid shipping stack: a frontend framework + managed backend + one-push deploy, mastered as a single combo — the goal is weekend-scale MVPs, not architecture.",
        "Scraping & automation: requests, parsing, proxies, rate limits — three separate dataset founders began with scrapers (course data, bank exports, sneaker inventory), and the skill became their infrastructure education.",
        "User interview method: ask about past behavior, never 'would you use this?' — run the script until objections stop surprising you.",
        "Infrastructure cost literacy: know what happens when free tiers rate-limit you at 800 installs — because in the dataset, they did, twice.",
      ],
    },
    2: {
      mission: [
        "Get to FIRST REVENUE, however small: dataset benchmarks at this stage were 11 paying users at $19/month and 3 teams at $200/month — closed via a Loom video and a payment link, no pitch deck.",
        "Run 40–60 structured user interviews and segment by willingness to pay. Dataset finding that reoriented an entire company: agency owners showed 4x the willingness to pay of individual freelancers for the same product — your ICP is a discovery, not an assumption.",
        "Secure non-dilutive campus capital: entrepreneurship grants ($10K-scale in the dataset) and community hackathons. One dataset event had 35 attendees and zero press — and produced 12 signed letters of intent and a co-founder met in the lunch line.",
      ],
      playbook: [
        "Convert obligations into assets: one dataset founder negotiated out of a co-op placement by making the employer his first unpaid beta user. Look at every existing commitment and ask what it could become.",
        "Survive your first disaster in public: dataset founders lost client data in a botched migration mid-finals and watched servers lock up during a live demo. The recoveries — manual backups, personal apology emails, narrating a demo from memory — earned an advisor and customer renewals. Composure under failure is a fundable signal.",
        "Take grant-mandated mentorship seriously even when it feels tedious: one dataset founder's 'boring' required sessions introduced the compliance lawyer who prevented two potentially catastrophic regulatory mistakes.",
        "If you join someone else's founding team, get real equity and decision authority in writing — or leave fast. One dataset founder joined and exited two teams in a single semester after realizing she was free technical labor, and documented both exits; the notes later shaped her own co-founder agreements.",
        "B2B pivots beat B2C persistence for student founders: the dataset's group-buying collapse (a $1,800 unfulfilled supplier order, personally reimbursing 40 students) drove a pivot to B2B tooling sold to retailers the founder already knew. Sell to people whose problems you've personally witnessed.",
      ],
      skillTree: [
        "Software design & architecture (CSC207-level): interfaces, design patterns, dependency inversion, SOLID — refactor your production app from a weekend script into a modular, typed, object-oriented architecture so new features ship without regressions once paying users depend on uptime.",
        "Data structures & algorithmic efficiency (CSC236/263-level): complexity analysis, trees, hashing, amortized costs — applied directly to your live product: profile your slowest endpoint, eliminate N+1 queries, and take one real code path from O(n²) to O(n log n) with before/after p95 response times recorded.",
        "Payments in production: checkout, webhooks, failed payments, refunds — wired into a real product with real cards this year.",
        "Backups & migrations: automated backups, migration dry-runs, rollback plans — the dataset's data-loss incident is the curriculum; don't repeat it live.",
        "Launch mechanics: Show HN and Product Hunt anatomy — title, first comment, demo asset — studied from 20 past launches before your own.",
        "Analytics & retention: event tracking, day-30 retention, and one north-star metric per product — the numbers that told a dataset founder to kill a #5 Product Hunt launch.",
      ],
    },
    3: {
      mission: [
        "Cross the conviction threshold with paying customers in ONE niche: dataset benchmarks — 9 retailers at $75/month closed by phone from 60 cold calls, 3 DevOps teams at $200/month from cold DMs, a $2,500 flat-fee 3-month pilot, and $1,800 MRR by September from weekly posts in one community.",
        "Make the co-op/internship decision DELIBERATELY and in writing: dataset founders who skipped placement cycles absorbed intense family and advisor pressure but bought a full rebuild season — one rewrote his backend for multi-tenancy, another converted an open-source project into a billable SaaS. Defend the choice in a one-page memo.",
        "Apply to a serious accelerator or competition (CDL, Velocity Fund, Dobson Cup, StartX equivalents) and treat REJECTION as the deliverable: dataset founders mapped judge scorecards and rejection emails item-by-item into GitHub issues and spent the next term closing them.",
      ],
      playbook: [
        "Cold outreach with iteration discipline: 60 calls over six weeks, revising the script after every rejection, closed 9 customers in the dataset — before any sales infrastructure existed. Volume plus iteration beats polish.",
        "Document incidents publicly: a dataset pilot integration broke twice; both fixes shipped within four hours and were written up in a public changelog — which the client then cited as the reason for renewing. Transparency converts failures into trust.",
        "Treat regulatory pain as a product-market-fit test: one dataset founder spent four months on money-services registration and reframed it — 'if you're not willing to do the registration, you don't actually want to solve the problem.' Painful moats keep competitors out.",
        "When a funded competitor announces they're entering your market, do NOT pivot inside 48 hours. The dataset counter-move: map their actual roadmap from public job postings. In the case study, the 'threat' was a buried secondary feature that shipped 8 months late with poor UX — while the founder had already captured 300 of the exact target users.",
        "TRAP (the dataset's defining Year 3 moment): the salary offer. A $78K Big Four pre-placement, a $165K senior data role, an acqui-hire with benefits. Every founder who declined used a written device — a financial model of compounding startup progress taped to a monitor, a pre-committed revenue threshold ($2K MRR) below which they'd reconsider, a father's warning that 'titles are how companies keep talented people from threatening them,' or the question 'what outcome at 30 would you regret not trying for?' Build your device BEFORE the offer arrives.",
        "TRAP: a wealthy peer offering $150K for 51% solves every short-term problem and ends the company. The dataset founder mapped what losing majority control meant for every later round — and noticed the proposer wanted a project, not the mission. Control math first, gratitude second.",
      ],
      skillTree: [
        "Operating systems & low-level systems (CSC369-level): processes, threads, scheduling, memory management, synchronization — applied to your backend's resource budget: connection pools, worker queues, multi-threaded job processing, and keeping compute-heavy AI/batch workloads OFF the request path so user-facing latency survives growth.",
        "Database management systems & indexing (CSC343-level): raw SQL mastery, EXPLAIN/ANALYZE query plans, composite indexes, normalization vs deliberate denormalization — design your production schema for 100x current data volume and benchmark real queries before/after every index you add.",
        "Multi-tenant architecture: auth isolation, per-tenant data models, billing tiers — the dataset's standard junior-year rebuild, sometimes in a more performant language after honest bottleneck analysis.",
        "Sales as a learnable system: call scripts iterated per rejection, discovery questions, objection logs — phone-sales skills closed the dataset's first B2B revenue, not landing pages.",
        "Compliance literacy for your vertical: KYC flows, data handling, money-services rules if fintech — the dataset's two near-catastrophic mistakes were both regulatory, both prevented by one lawyer conversation.",
        "Pitch craft via game tape: one dataset founder bombed his first investor pitch (read slides, miscalculated churn mid-answer), recorded it, and used the recording as a training tape for four months. Record yourself. Watch it alone. Repeat.",
      ],
    },
    4: {
      mission: [
        "Close institutional validation: dataset Year 4 outcomes were $300K–$1.1M pre-seed rounds (SAFEs and convertible notes) from angels, syndicates, and niche funds — nearly all via warm intros earned in Years 1–3 (a competition judge, an accelerator advisor, an alumni event, a two-year-old Hacker News post the investor had quietly tracked).",
        "Prove growth WITHOUT new code: one dataset founder doubled MRR from $2,400 to $5,100 in a single semester through pricing restructure, onboarding fixes, and a referral program alone. Run that playbook before writing another feature.",
        "Stand up the real company: proper entity structure, founder vesting, converted SAFEs, first hires (a study-group classmate as engineer #1, a contractor found via cold DM) — dataset founders ran first sprints over voice calls while writing capstone reports. It's chaotic; structure it anyway.",
      ],
      playbook: [
        "Investors who said no are your warmest pipeline: a dataset lead investor declined, then re-engaged and led the round after watching MRR go $0 → $4,200 over three months. Send monthly traction updates to every pass.",
        "Rejection still compounds at the highest level: one dataset founder made YC final-round interviews, didn't get in — and a YC partner's intro produced a $600K pre-seed two months later. The application is the asset even when the answer is no.",
        "Choose accelerators for their NETWORK, not their brand: one dataset founder picked a regional program specifically for its community-college connections and used the cohort to run a structured pilot (8 instructors, 3 months, measurable outcome data) that anchored her $750K raise.",
        "Run structured pilots with named metrics before raising: enterprise seats at $800/month, transaction volume processed, instructor outcome data — every dataset term sheet followed evidence, and one arrived three days before a senior thesis defense. Both got submitted.",
        "Restructure go-to-market on feedback, not pride: a dataset founder used competition judge feedback to stop selling to individual instructors and start selling to department chairs — the GTM change, not the product, unlocked the round.",
        "Handle the unglamorous yourself once: one dataset founder relocated his business entity across provinces over three evenings with a $200 document service and forum threads. Knowing the boring machinery makes you harder to mislead later.",
      ],
      skillTree: [
        "Computer networks & distributed systems (CSC458-level): TCP/HTTP internals, routing, load balancing, replication, fault tolerance — implemented in your product as rate limiting on public APIs, retries with idempotency keys, health checks, and graceful degradation, BEFORE launch-week traffic tests them for you.",
        "Capstone software engineering & system design: run a complete technical audit of your MVP — security review (OWASP Top 10, secrets handling, access control), compliance posture, test coverage, observability, and a written monolith-vs-microservices verdict — before committing post-funding resources to scaling the wrong architecture.",
        "Fundraising mechanics: SAFEs vs convertible notes, dilution math, 12-slide narrative structure — modeled in a spreadsheet with YOUR numbers before the first meeting.",
        "Pricing & growth engineering: pricing-tier experiments, onboarding funnel fixes, referral mechanics — the dataset's highest-ROI 'engineering' in Year 4 involved no new code.",
        "Org fundamentals: vesting schedules, advisor agreements, contractor vs employee basics, sprint management over remote calls — learned on a 2-person team so it's instinct at 10.",
        "Narrative & GTM positioning: a 30-second answer to 'what do you do,' a positioning doc per segment, and the discipline to retarget buyers (department chairs, not end users) when evidence says so.",
      ],
    },
  },
};

const YEARS = [1, 2, 3, 4];
const TRACKS = ["Corporate", "Founder"];

const SECTION_META = [
  { key: "mission", icon: "🎯", title: "THE MISSION", subtitle: "Measurable KPIs from dataset trajectories" },
  { key: "playbook", icon: "⚡", title: "INSIDER PLAYBOOK", subtitle: "Strategic patterns & trap avoidance" },
  { key: "skillTree", icon: "🌳", title: "THE SKILL TREE & COURSES", subtitle: "Academic CS curriculum × execution strategy" },
];

export default function App() {
  const [year, setYear] = useState(1);
  const [track, setTrack] = useState("Corporate");
  const [generated, setGenerated] = useState(null);
  const [checked, setChecked] = useState({});

  const plan = generated ? PLANS[generated.track][generated.year] : null;

  const allKeys = useMemo(() => {
    if (!generated || !plan) return [];
    const prefix = `${generated.track}-${generated.year}`;
    return SECTION_META.flatMap((s) => plan[s.key].map((_, i) => `${prefix}-${s.key}-${i}`));
  }, [generated, plan]);

  const completed = allKeys.filter((k) => checked[k]).length;
  const total = allKeys.length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  const handleGenerate = () => {
    setGenerated({ year, track });
  };

  const toggle = (key) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-zinc-200 font-sans antialiased">
      <div className="max-w-3xl mx-auto px-5 py-10">
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-violet-500/15 border border-violet-400/30 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
              Navis<span className="text-violet-400">AI</span>
            </h1>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Tactical execution engine for Computer Science careers. Milestone patterns distilled from 15 verified
            trajectories into Google, Meta, Amazon, Stripe, Microsoft Research, OpenAI, DeepMind, and funded startups —
            now fused with the core academic CS curriculum.
          </p>
        </header>

        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 mb-8">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">Current Year</p>
            <div className="grid grid-cols-4 gap-2">
              {YEARS.map((y) => (
                <button
                  key={y}
                  onClick={() => setYear(y)}
                  className={`py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ${
                    year === y
                      ? "bg-violet-500/20 border-violet-400/50 text-violet-300"
                      : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300"
                  }`}
                >
                  Year {y}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">Target Track</p>
            <div className="grid grid-cols-2 gap-2">
              {TRACKS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTrack(t)}
                  className={`py-3 rounded-xl text-sm font-medium transition-all duration-200 border ${
                    track === t
                      ? "bg-violet-500/20 border-violet-400/50 text-violet-300"
                      : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300"
                  }`}
                >
                  {t === "Corporate" ? "🏢 Corporate" : "🚀 Founder"}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            className="w-full py-3.5 rounded-xl bg-violet-500 hover:bg-violet-400 active:scale-[0.99] transition-all duration-200 text-white font-semibold text-sm tracking-wide shadow-lg shadow-violet-500/20"
          >
            Generate Execution Plan
          </button>
        </section>

        {generated && plan && (
          <section key={`${generated.track}-${generated.year}`}>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-zinc-100 mb-1">
                Year {generated.year} ·{" "}
                <span className="text-violet-400">{generated.track} Track</span>
              </h2>
              <p className="text-sm text-zinc-500">
                {generated.track === "Corporate"
                  ? "Execution patterns from trajectories into Google, Meta, Amazon, Stripe, Microsoft Research, OpenAI, and DeepMind."
                  : "Execution patterns from founders who raised $300K–$1.1M pre-seed rounds or reached sustainable revenue before graduation."}
              </p>
            </div>

            <div className="rounded-2xl border border-violet-400/20 bg-violet-500/5 p-5 mb-8">
              <div className="flex items-baseline justify-between mb-3">
                <p className="text-sm font-semibold text-zinc-200">
                  Tasks Completed: <span className="text-violet-300">{completed} / {total}</span>
                </p>
                <p className="text-sm font-mono font-semibold text-violet-300">{pct}%</p>
              </div>
              <div className="h-2.5 rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-violet-400 transition-all duration-500 ease-out"
                  style={{ width: `${pct}%` }}
                />
              </div>
              {pct === 100 && (
                <p className="text-xs text-violet-300 mt-3 font-medium">
                  ✦ Year {generated.year} protocol complete. Advance to the next stage.
                </p>
              )}
            </div>

            <div className="space-y-6">
              {SECTION_META.map((section) => {
                const items = plan[section.key];
                const prefix = `${generated.track}-${generated.year}-${section.key}`;
                const sectionDone = items.filter((_, i) => checked[`${prefix}-${i}`]).length;
                return (
                  <div key={section.key} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 overflow-hidden">
                    <div className="px-5 py-4 border-b border-zinc-800/80 flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-bold tracking-widest text-violet-400">
                          {section.icon} {section.title}
                        </h3>
                        <p className="text-xs text-zinc-500 mt-0.5">{section.subtitle}</p>
                      </div>
                      <span className="text-xs font-mono text-zinc-500">
                        {sectionDone}/{items.length}
                      </span>
                    </div>
                    <ul className="divide-y divide-zinc-800/60">
                      {items.map((item, i) => {
                        const key = `${prefix}-${i}`;
                        const isChecked = !!checked[key];
                        return (
                          <li key={key}>
                            <label className="flex items-start gap-3.5 px-5 py-4 cursor-pointer hover:bg-zinc-800/30 transition-colors duration-150">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => toggle(key)}
                                className="mt-0.5 shrink-0 appearance-none rounded border border-zinc-600 bg-zinc-900 checked:bg-violet-500 checked:border-violet-400 transition-colors duration-150 relative checked:after:content-['✓'] checked:after:absolute checked:after:inset-0 checked:after:flex checked:after:items-center checked:after:justify-center checked:after:text-[10px] checked:after:text-white checked:after:font-bold"
                                style={{ width: 18, height: 18 }}
                              />
                              <span
                                className={`text-sm leading-relaxed transition-colors duration-150 ${
                                  isChecked ? "text-zinc-500 line-through decoration-zinc-600" : "text-zinc-200"
                                }`}
                              >
                                {item}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {!generated && (
          <div className="rounded-2xl border border-dashed border-zinc-800 p-10 text-center">
            <p className="text-zinc-500 text-sm">
              Select your year and track, then generate your execution plan.
            </p>
          </div>
        )}

        <footer className="mt-12 pt-6 border-t border-zinc-800/80">
          <p className="text-[11px] leading-relaxed text-zinc-600 text-center">
            Independent educational tool. Not affiliated with or endorsed by any university or employer named herein.
            All trajectories are illustrative case studies, not predictions or guarantees.
          </p>
        </footer>
      </div>
    </div>
  );
}

/**
 * NEWS PORTAL — Editorial News Dataset
 * Local structured dataset powering Home, News Listing, Article Details,
 * Breaking Ticker, Search, Category Filters, Sorting, and Related Stories.
 */

const NEWS_CATEGORIES = [
  "Politics",
  "World",
  "Technology",
  "Business",
  "Sports",
  "Entertainment",
  "Health"
];

const NEWS_ARTICLES = [
  {
    id: "geneva-climate-trade-accord",
    title: "Global Envoys Reach Landmark Framework on Clean-Tech Trade and Sovereign Debt Relief",
    subtitle: "After four days of marathon negotiations in Geneva, 48 nations endorse a binding customs corridor for grid-scale storage and renewable components.",
    category: "World",
    author: "Elena Rostova",
    authorRole: "Chief Diplomatic Correspondent",
    publishedAt: "December 4, 2026 • 08:15 GMT",
    dateISO: "2026-12-04T08:15:00Z",
    readTime: "5 min read",
    featured: true,
    trendingRank: 1,
    breaking: true,
    image: "images/featured-summit.jpg",
    imageAlt: "International delegates seated at curved tables during the Geneva diplomatic summit",
    caption: "Delegates gather for the final plenary session at the Palais des Nations in Geneva. Photo: News Portal Wire",
    summary: "Trade ministers and central bank governors unveiled a coordinated tariff reduction schedule designed to accelerate clean energy deployment across developing economies.",
    content: [
      "GENEVA — Negotiators from 48 countries concluded four days of closed-door talks early Thursday with an agreement that pairs phased tariff reductions on clean-energy hardware with debt-service relief for climate-vulnerable nations.",
      "Under the Geneva Clean-Tech Corridor Accord, participating customs unions will eliminate duties on grid-scale batteries, high-voltage transformers, and offshore wind turbines beginning in the second quarter of next year. In parallel, multilateral lenders agreed to expand climate-linked debt swaps by $18 billion over three years.",
      "Trade representatives described the compromise as a rare diplomatic breakthrough amid rising protectionism. Several delegations had initially resisted binding local-content waivers, arguing that domestic manufacturing subsidies required stronger safeguards.",
      "\"The choice before us was fragmented supply chains that raise energy costs for everyone, or predictable rules that let capital flow where grid capacity is needed most,\" said Ambassador Henrik Lindqvist, who chaired the final drafting committee.",
      "Economists tracking the talks noted that the accord also establishes a joint transparency registry to verify supply-chain labor and emissions standards—a measure demanded by European and North American lawmakers prior to ratification."
    ]
  },
  {
    id: "parliament-digital-infrastructure-bill",
    title: "Parliament Advances Bipartisan Digital Infrastructure and Public Data Resilience Act",
    subtitle: "Lawmakers vote 312–104 to mandate independent security audits for municipal utilities and regional transit networks.",
    category: "Politics",
    author: "Marcus Vance",
    authorRole: "Senior Parliamentary Editor",
    publishedAt: "December 4, 2026 • 06:40 GMT",
    dateISO: "2026-12-04T06:40:00Z",
    readTime: "4 min read",
    featured: false,
    trendingRank: 2,
    breaking: true,
    image: "images/politics-parliament.jpg",
    imageAlt: "Modern parliamentary legislative chamber with curved wooden benches",
    caption: "The lower house chamber ahead of Thursday's floor vote on infrastructure resilience.",
    summary: "The legislation establishes a national cyber-resilience fund for local governments while setting strict 24-hour incident disclosure timelines.",
    content: [
      "Lawmakers on Thursday overwhelmingly approved the Digital Infrastructure Resilience Act, clearing a major legislative hurdle after months of committee revisions.",
      "The bill requires water authorities, power distribution cooperatives, and regional rail operators to undergo annual penetration testing and maintain air-gapped recovery backups.",
      "Supporters across both major coalitions emphasized that smaller municipalities often lack the engineering budgets to defend against sophisticated ransomware campaigns.",
      "A companion amendment allocates $2.4 billion in matching grants over five fiscal years, prioritizing rural hospital networks and port logistics authorities."
    ]
  },
  {
    id: "semiconductor-photonics-breakthrough",
    title: "Next-Generation Silicon Photonics Fab Enters Pilot Production for Low-Power Data Centers",
    subtitle: "Optical interconnects promise a 38 percent reduction in cluster cooling demand as AI inference workloads scale.",
    category: "Technology",
    author: "Priya Nair",
    authorRole: "Technology & Semiconductors Reporter",
    publishedAt: "December 3, 2026 • 19:20 GMT",
    dateISO: "2026-12-03T19:20:00Z",
    readTime: "5 min read",
    featured: false,
    trendingRank: 3,
    breaking: true,
    image: "images/tech-semiconductor.jpg",
    imageAlt: "Engineer in a cleanroom inspecting an iridescent silicon semiconductor wafer",
    caption: "A cleanroom engineer inspects a 300mm silicon photonics wafer during pilot qualification.",
    summary: "Engineers have integrated laser waveguides directly onto standard 300mm CMOS wafers, cutting energy losses between server racks.",
    content: [
      "A consortium of semiconductor equipment makers and cloud infrastructure engineers announced Thursday that its first commercial silicon photonics pilot line has reached 92 percent wafer yield.",
      "By replacing copper electrical traces with microscopic optical waveguides etched directly into silicon, the architecture transfers terabits of data between accelerator nodes with a fraction of the thermal output.",
      "Independent benchmarks shared ahead of next week's IEEE symposium indicate that racks equipped with co-packaged optical engines consume 38 percent less power under sustained matrix-multiplication loads.",
      "Industry analysts expect volume shipments to begin in late 2027, offering relief to regional power grids strained by hyperscale data center expansion."
    ]
  },
  {
    id: "central-banks-hold-rates-steady",
    title: "Major Central Banks Signal Measured Pause as Services Inflation Cools Toward Target",
    subtitle: "Bond yields stabilized across London, Frankfurt, and Tokyo following coordinated guidance on liquidity normalization.",
    category: "Business",
    author: "Daniela Moretti",
    authorRole: "Global Markets Correspondent",
    publishedAt: "December 3, 2026 • 16:05 GMT",
    dateISO: "2026-12-03T16:05:00Z",
    readTime: "4 min read",
    featured: false,
    trendingRank: 4,
    breaking: false,
    image: "images/business-markets.jpg",
    imageAlt: "Illuminated global financial district skyline at dusk beside a river",
    caption: "Financial towers in the evening as sovereign bond markets digested central bank minutes.",
    summary: "Policymakers cited resilient labor participation and moderating freight costs while cautioning against premature rate cuts.",
    content: [
      "Benchmark government bond yields edged lower Thursday after policymakers in Europe and Asia reaffirmed a data-dependent pause in benchmark interest rates.",
      "Minutes published this week show monetary committees increasingly confident that supply-chain normalization has anchored goods prices, even as housing and healthcare services remain sticky.",
      "Equity indices closed modestly higher, led by industrial manufacturers and mid-cap exporters benefiting from steadier foreign-exchange volatility.",
      "\"Markets are adjusting to a plateau rather than a rapid pivot,\" noted chief economist Kenji Takahashi in a briefing note to institutional clients."
    ]
  },
  {
    id: "north-sea-offshore-wind-grid",
    title: "North Sea Interconnector Link Begins Commercial Power Transfers Across Three Grids",
    subtitle: "The 720-kilometer subsea cable balances offshore wind generation with peak winter demand across Northern Europe.",
    category: "World",
    author: "Soren Lindholm",
    authorRole: "Energy & Environment Editor",
    publishedAt: "December 3, 2026 • 11:30 GMT",
    dateISO: "2026-12-03T11:30:00Z",
    readTime: "4 min read",
    featured: false,
    trendingRank: null,
    breaking: false,
    image: "images/world-climate.jpg",
    imageAlt: "Offshore wind turbines off a misty coastline at dawn with cargo ships on the horizon",
    caption: "Offshore wind arrays connected to the new high-voltage direct-current interconnector.",
    summary: "Grid operators say the bidirectional link will prevent curtailment of surplus wind power and lower wholesale price spikes.",
    content: [
      "A 1.4-gigawatt subsea high-voltage direct-current cable linking offshore wind farms to three national transmission grids entered full commercial service this week.",
      "Previously, surplus electricity generated during overnight North Sea gales frequently had to be curtailed when local demand fell. The new interconnector routes that power to pumped-hydro storage basins hundreds of kilometers away.",
      "Energy regulators estimate the link will reduce annual fossil-fuel backup dispatch by 1.9 million metric tons of carbon dioxide equivalent."
    ]
  },
  {
    id: "champions-cup-semifinal-thriller",
    title: "Late Equalizer Seals Dramatic Champions Cup Semifinal Draw Under Floodlights",
    subtitle: "An 89th-minute header from captain Mateo Alvarez keeps the continental tie finely balanced ahead of next week's return leg.",
    category: "Sports",
    author: "Tariq Al-Mansoor",
    authorRole: "Chief Sports Writer",
    publishedAt: "December 2, 2026 • 22:45 GMT",
    dateISO: "2026-12-02T22:45:00Z",
    readTime: "3 min read",
    featured: false,
    trendingRank: 5,
    breaking: false,
    image: "images/sports-stadium.jpg",
    imageAlt: "Packed international stadium under floodlights during a night match",
    caption: "More than 68,000 supporters packed the national arena for the first-leg semifinal.",
    summary: "Tactical discipline and relentless pressing defined a gripping 2–2 draw that sets up a decisive second leg.",
    content: [
      "In front of 68,400 spectators, a breathless semifinal first leg ended 2–2 after Mateo Alvarez rose above two defenders to nod home a corner in the 89th minute.",
      "The visitors had seized control early in the second half through rapid counter-attacks down the left flank, forcing three fingertip saves before doubling their advantage.",
      "However, a bold double substitution in the 70th minute shifted midfield possession, laying the groundwork for a dramatic late surge that leaves the tie wide open."
    ]
  },
  {
    id: "biotech-phase3-rna-therapy",
    title: "Phase III Clinical Trial Reports Durable Remission in Targeted Metabolic Disorder Study",
    subtitle: "Peer-reviewed data across 14 academic hospitals demonstrate sustained biomarker stabilization with once-quarterly dosing.",
    category: "Health",
    author: "Dr. Hannah Park",
    authorRole: "Medical & Science Correspondent",
    publishedAt: "December 2, 2026 • 14:10 GMT",
    dateISO: "2026-12-02T14:10:00Z",
    readTime: "5 min read",
    featured: false,
    trendingRank: null,
    breaking: true,
    image: "images/health-research.jpg",
    imageAlt: "Biomedical researcher examining glass vials beside digital telemetry in a clinical lab",
    caption: "Researchers review longitudinal biomarker telemetry at one of the participating clinical centers.",
    summary: "Independent safety monitors reported mild adverse events in fewer than four percent of participants over 52 weeks.",
    content: [
      "Results from a multi-center Phase III clinical trial published Tuesday show that a targeted RNA-interference therapy achieved its primary endpoint in 78 percent of enrolled patients.",
      "Conducted across 14 university medical centers, the double-blind study tracked 640 adults over 52 weeks, measuring liver enzyme normalization and cardiovascular risk markers.",
      "Clinicians noted that quarterly subcutaneous administration could significantly improve long-term adherence compared with daily oral regimens.",
      "Regulatory submissions are expected in early 2027 following completion of the extended safety follow-up."
    ]
  },
  {
    id: "european-film-festival-retrospective",
    title: "International Film Festival Unveils Restoration Slate Celebrating Independent World Cinema",
    subtitle: "Forty-two newly digitized features from 1960s and 1970s regional archives will premiere alongside the main competition.",
    category: "Entertainment",
    author: "Claire Beaumont",
    authorRole: "Arts & Culture Critic",
    publishedAt: "December 1, 2026 • 18:00 GMT",
    dateISO: "2026-12-01T18:00:00Z",
    readTime: "4 min read",
    featured: false,
    trendingRank: null,
    breaking: false,
    image: "images/entertainment-cinema.jpg",
    imageAlt: "Neoclassical European film festival venue at dusk with marquee lights and press photographers",
    caption: "Press photographers gather outside the festival palace ahead of the opening gala.",
    summary: "Archivists used 4K photochemical scanning to rescue nitrate and acetate reels from decaying regional vaults.",
    content: [
      "Curators unveiled an ambitious restoration program Monday that brings 42 landmark works of independent cinema back to theatrical screens in 4K resolution.",
      "Working with national film archives across South Asia, Latin America, and Eastern Europe, technicians spent three years repairing warped celluloid and reconstructing original optical soundtracks.",
      "Festival directors said the retrospective underscores the importance of physical film preservation in an era dominated by ephemeral streaming catalogs."
    ]
  },
  {
    id: "maritime-supply-chain-automation",
    title: "Port Authorities Adopt Unified Digital Customs Manifests to Cut Container Dwell Times",
    subtitle: "Twelve major maritime hubs report an 18 percent improvement in berth turnaround after standardizing electronic bills of lading.",
    category: "Business",
    author: "Daniela Moretti",
    authorRole: "Global Markets Correspondent",
    publishedAt: "November 30, 2026 • 10:20 GMT",
    dateISO: "2026-11-30T10:20:00Z",
    readTime: "4 min read",
    featured: false,
    trendingRank: null,
    breaking: false,
    image: "images/business-markets.jpg",
    imageAlt: "Modern financial and trade district skyline at dusk",
    caption: "Trade finance institutions are backing standardized digital customs clearance across major ports.",
    summary: "Logistics operators estimate the paperless transition saves hundreds of millions in demurrage fees annually.",
    content: [
      "A coalition of twelve international port authorities has completed the rollout of interoperable electronic bills of lading, cutting average container dwell times by 18 percent.",
      "Paper-based customs documentation historically caused multi-day bottlenecks when couriers failed to arrive ahead of vessel docking.",
      "Maritime insurers welcomed the transition, noting that cryptographic document verification reduces trade-finance fraud and speeds up cargo release."
    ]
  },
  {
    id: "quantum-cryptography-banking-pilot",
    title: "Financial Clearinghouses Complete Cross-Border Post-Quantum Encryption Stress Test",
    subtitle: "Regulators urge banks to inventory legacy cryptographic keys ahead of 2028 migration milestones.",
    category: "Technology",
    author: "Priya Nair",
    authorRole: "Technology & Semiconductors Reporter",
    publishedAt: "November 29, 2026 • 13:45 GMT",
    dateISO: "2026-11-29T13:45:00Z",
    readTime: "4 min read",
    featured: false,
    trendingRank: null,
    breaking: false,
    image: "images/tech-semiconductor.jpg",
    imageAlt: "Precision semiconductor cleanroom engineering",
    caption: "Hardware security modules are being upgraded to support lattice-based cryptographic standards.",
    summary: "Interbank settlement networks tested lattice-based key exchange under peak transaction volume without latency spikes.",
    content: [
      "Three international clearinghouses reported successful completion of a live simulation migrating interbank messaging to post-quantum cryptographic algorithms.",
      "Engineers measured negligible latency increases across 40 million simulated settlement messages, easing concerns that larger key sizes would slow high-frequency clearing.",
      "Financial supervisors reiterated that institutions should prioritize cryptographic agility across hardware security modules over the next 18 months."
    ]
  },
  {
    id: "municipal-election-turnout-analysis",
    title: "Record Youth Turnout Reshapes Metropolitan Council Priorities on Transit and Housing",
    subtitle: "Voters aged 18 to 29 accounted for nearly a quarter of ballots cast in key urban districts.",
    category: "Politics",
    author: "Marcus Vance",
    authorRole: "Senior Parliamentary Editor",
    publishedAt: "November 28, 2026 • 09:00 GMT",
    dateISO: "2026-11-28T09:00:00Z",
    readTime: "5 min read",
    featured: false,
    trendingRank: null,
    breaking: false,
    image: "images/politics-parliament.jpg",
    imageAlt: "Legislative council chamber prepared for policy debate",
    caption: "Newly elected council coalitions are drafting multi-year transit expansion budgets.",
    summary: "Municipal leaders face immediate pressure to streamline zoning permits and expand commuter rail frequency.",
    content: [
      "Certified municipal election tallies released this weekend reveal the highest turnout among voters under 30 in two decades.",
      "Exit surveys indicate that transit reliability, rental affordability, and urban heat mitigation ranked ahead of national partisan debates for city residents.",
      "Incoming council committees have already scheduled hearings on transit-oriented zoning reforms for early January."
    ]
  },
  {
    id: "world-athletics-calendar-reform",
    title: "World Athletics Announces Condensed Diamond Series Calendar to Protect Athlete Recovery",
    subtitle: "New regional clustering reduces transcontinental flights by 30 percent between major championship meets.",
    category: "Sports",
    author: "Tariq Al-Mansoor",
    authorRole: "Chief Sports Writer",
    publishedAt: "November 27, 2026 • 15:30 GMT",
    dateISO: "2026-11-27T15:30:00Z",
    readTime: "3 min read",
    featured: false,
    trendingRank: null,
    breaking: false,
    image: "images/sports-stadium.jpg",
    imageAlt: "Track and football stadium illuminated at night",
    caption: "Athletes welcomed the restructured regional meet schedule for the upcoming season.",
    summary: "Track and field stars praised the scheduling overhaul, citing fewer jet-lag disruptions before world finals.",
    content: [
      "Track and field's governing body unveiled a restructured international calendar Friday that groups meets geographically to minimize long-haul travel.",
      "Under the revised format, European, East Asian, and North American legs will run in consecutive three-week blocks, giving sprinters and distance runners predictable recovery windows.",
      "Athlete representatives who consulted on the schedule said the changes should elevate performance quality heading into next summer's world championships."
    ]
  }
];


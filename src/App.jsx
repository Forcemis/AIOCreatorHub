import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CircleDollarSign,
  Flame,
  Globe2,
  LayoutDashboard,
  Megaphone,
  MessageSquareText,
  Rocket,
  ShieldCheck,
  Sparkles,
  Trophy,
  UploadCloud,
  UsersRound,
  Wallet,
} from 'lucide-react';

const campaigns = [
  {
    title: 'Arc Creator Sprint',
    brand: 'Arc Network',
    reward: '$1,250',
    status: 'Open',
    deadline: '7 days left',
    tasks: ['Post thread', 'Submit proof', 'Join builder call'],
  },
  {
    title: 'Stablecoin 101 Clips',
    brand: 'Creator Labs',
    reward: '$650',
    status: 'Reviewing',
    deadline: '3 days left',
    tasks: ['Short video', 'CTA post', 'Analytics proof'],
  },
  {
    title: 'Onchain Invoice Awareness',
    brand: 'ArcSettle',
    reward: '$900',
    status: 'Open',
    deadline: '12 days left',
    tasks: ['Problem story', 'Product feedback', 'Demo share'],
  },
];

const submissions = [
  { creator: 'FORCEMIS', type: 'X Thread', campaign: 'Arc Creator Sprint', score: 94, status: 'Approved' },
  { creator: 'Mira', type: 'Video', campaign: 'Stablecoin 101 Clips', score: 88, status: 'Pending' },
  { creator: 'KaitoLab', type: 'Long Post', campaign: 'Onchain Invoice Awareness', score: 91, status: 'Approved' },
  { creator: 'Nala', type: 'Meme Pack', campaign: 'Arc Creator Sprint', score: 76, status: 'Needs edit' },
];

const leaderboard = [
  { name: 'FORCEMIS', points: '12,840', role: 'Web3 Creator' },
  { name: 'Mira', points: '10,120', role: 'Video Creator' },
  { name: 'KaitoLab', points: '9,770', role: 'Research Writer' },
];

const stats = [
  { label: 'Active creators', value: '2,418', icon: UsersRound },
  { label: 'Live campaigns', value: '38', icon: Megaphone },
  { label: 'Proof submitted', value: '14.6K', icon: UploadCloud },
  { label: 'Creator rewards', value: '$284K', icon: CircleDollarSign },
];

function Badge({ children, tone = 'default' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

function StatCard({ label, value, icon: Icon }) {
  return (
    <article className="stat-card">
      <div className="icon-box">
        <Icon size={20} />
      </div>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
      </div>
    </article>
  );
}

function CampaignCard({ campaign }) {
  const tone = campaign.status === 'Open' ? 'success' : 'warning';

  return (
    <article className="campaign-card">
      <div className="campaign-header">
        <div>
          <p className="eyebrow">{campaign.brand}</p>
          <h3>{campaign.title}</h3>
        </div>
        <Badge tone={tone}>{campaign.status}</Badge>
      </div>

      <div className="reward-row">
        <div>
          <span>Reward pool</span>
          <strong>{campaign.reward}</strong>
        </div>
        <div>
          <span>Deadline</span>
          <strong>{campaign.deadline}</strong>
        </div>
      </div>

      <ul className="task-list">
        {campaign.tasks.map((task) => (
          <li key={task}>
            <CheckCircle2 size={16} />
            {task}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function App() {
  return (
    <main className="app-shell">
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-mark">CH</span>
          <span>Creator Hub</span>
        </a>
        <div className="nav-links">
          <a href="#campaigns">Campaigns</a>
          <a href="#submissions">Proof</a>
          <a href="#leaderboard">Leaderboard</a>
        </div>
        <a className="nav-cta" href="#campaigns">
          Launch campaign
        </a>
      </nav>

      <section id="home" className="hero-section">
        <div className="hero-copy">
          <Badge tone="spark">Creator Operating System</Badge>
          <h1>One clean hub for creator campaigns, proof, rewards, and analytics.</h1>
          <p>
            Creator Hub helps teams run campaigns without messy spreadsheets. Creators can find tasks,
            submit proof, track performance, and build public credibility from one dashboard.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#campaigns">
              Explore campaigns <ArrowRight size={18} />
            </a>
            <a className="secondary-btn" href="#submissions">
              View proof board
            </a>
          </div>
          <div className="trust-row">
            <span><ShieldCheck size={16} /> Verified proof flow</span>
            <span><Wallet size={16} /> Reward-ready design</span>
            <span><Globe2 size={16} /> Built for global creators</span>
          </div>
        </div>

        <div className="hero-panel">
          <div className="panel-topline">
            <div>
              <p>Campaign health</p>
              <h2>92%</h2>
            </div>
            <Badge tone="success">Live</Badge>
          </div>
          <div className="chart-card">
            <div className="bar bar-one" />
            <div className="bar bar-two" />
            <div className="bar bar-three" />
            <div className="bar bar-four" />
            <div className="bar bar-five" />
          </div>
          <div className="mini-grid">
            <div>
              <Flame size={18} />
              <strong>847</strong>
              <span>Daily actions</span>
            </div>
            <div>
              <MessageSquareText size={18} />
              <strong>4.8M</strong>
              <span>Reach tracked</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-grid" aria-label="Creator Hub stats">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section id="campaigns" className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Campaign marketplace</p>
            <h2>Find campaign work that fits your creator strength.</h2>
          </div>
          <a href="#" className="text-link">Create new campaign <ArrowRight size={16} /></a>
        </div>

        <div className="campaign-grid">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.title} campaign={campaign} />
          ))}
        </div>
      </section>

      <section id="submissions" className="dashboard-section">
        <div className="proof-board">
          <div className="section-heading compact">
            <div>
              <p className="eyebrow">Proof board</p>
              <h2>Submissions ready for review.</h2>
            </div>
            <LayoutDashboard size={24} />
          </div>

          <div className="submission-list">
            {submissions.map((submission) => (
              <div className="submission-row" key={`${submission.creator}-${submission.type}`}>
                <div>
                  <strong>{submission.creator}</strong>
                  <span>{submission.type} · {submission.campaign}</span>
                </div>
                <div className="score-pill">{submission.score}</div>
                <Badge tone={submission.status === 'Approved' ? 'success' : submission.status === 'Pending' ? 'warning' : 'danger'}>
                  {submission.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        <aside id="leaderboard" className="leaderboard-card">
          <div className="leaderboard-title">
            <Trophy size={24} />
            <div>
              <p className="eyebrow">Leaderboard</p>
              <h2>Top creators</h2>
            </div>
          </div>
          <div className="leaderboard-list">
            {leaderboard.map((creator, index) => (
              <div className="leaderboard-row" key={creator.name}>
                <span className="rank">#{index + 1}</span>
                <div>
                  <strong>{creator.name}</strong>
                  <small>{creator.role}</small>
                </div>
                <span>{creator.points}</span>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="cta-section">
        <div>
          <Badge tone="spark">Ready for Vercel</Badge>
          <h2>Start simple, then connect wallet login, database, and real campaign data later.</h2>
          <p>
            This version is a clean frontend prototype. Next step: connect Supabase for creator accounts,
            campaign database, proof upload, review status, and reward records.
          </p>
        </div>
        <a className="primary-btn" href="mailto:team@creatorhub.app">
          <Rocket size={18} /> Build next version
        </a>
      </section>

      <footer className="footer">
        <span>Creator Hub</span>
        <span>Built for creators, campaigns, and proof-based contribution.</span>
      </footer>
    </main>
  );
}

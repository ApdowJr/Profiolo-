import { useId, useRef, useState } from 'react';
import MidesyncMark from './ui/MidesyncMark';
import './FeaturedProject.css';

const TABS = [
  { id: 'inbox', label: 'Inbox' },
  { id: 'automations', label: 'Automations' },
  { id: 'analytics', label: 'Analytics' },
];

const CONVERSATIONS = [
  {
    initial: 'A',
    channel: 'WhatsApp',
    message: 'Can you confirm my order?',
    time: 'Now',
    tone: 'tone-green',
  },
  {
    initial: 'J',
    channel: 'Instagram',
    message: 'Do you ship internationally?',
    time: '4m',
    tone: 'tone-pink',
  },
  {
    initial: 'D',
    channel: 'Telegram',
    message: 'When will it be delivered?',
    time: '12m',
    tone: 'tone-blue',
  },
  {
    initial: 'M',
    channel: 'Messenger',
    message: 'Is the pro plan available?',
    time: '18m',
    tone: 'tone-indigo',
  },
];

const INITIAL_AUTOMATIONS = [
  {
    id: 'routing',
    title: 'Route WhatsApp to sales',
    detail: 'New messages skip the queue and land with the sales team.',
    on: true,
  },
  {
    id: 'tagging',
    title: 'Auto-tag pricing questions',
    detail: 'Price and plan questions get tagged for a faster follow-up.',
    on: true,
  },
  {
    id: 'after-hours',
    title: 'After-hours auto-reply',
    detail: 'Send a friendly holding reply when the team is offline.',
    on: false,
  },
];

const BARS = [38, 54, 46, 68, 60, 84, 72];
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const CHANNELS = [
  { label: 'WhatsApp', dot: 'dot-green' },
  { label: 'Instagram', dot: 'dot-pink' },
  { label: 'Messenger', dot: 'dot-indigo' },
  { label: 'Telegram', dot: 'dot-blue' },
];

function ArrowUpRight({ size = 16 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function Check({ size = 16 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path d="m5 12 4.2 4.2L19 6.5" />
    </svg>
  );
}

function Sparkles({ size = 16 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9 12 3.5Z" />
      <path d="M19 15.5v3M17.5 17h3" />
    </svg>
  );
}

function InboxIcon({ size = 18 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path d="M4 5.5h16v10.2a2 2 0 0 1-2 2H9l-4 3v-3H6a2 2 0 0 1-2-2V5.5Z" />
      <path d="M8.5 9.5h7M8.5 12.7h4" />
    </svg>
  );
}

function WorkflowIcon({ size = 16 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <rect x="3.5" y="4" width="6" height="6" rx="1.6" />
      <rect x="14.5" y="14" width="6" height="6" rx="1.6" />
      <path d="M9.5 7h2.1a3 3 0 0 1 3 3v1.2M14.5 17h-2.1a3 3 0 0 1-3-3v-1.2" />
    </svg>
  );
}

function ChartIcon({ size = 18 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path d="M4.5 19.5h15M7.5 16v-4M12 16V7M16.5 16v-6.5" />
    </svg>
  );
}

function InfoIcon({ size = 14 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  );
}

const FEATURE_ICONS = {
  inbox: InboxIcon,
  ai: Sparkles,
  chart: ChartIcon,
};

function PanelHead({ label, meta }) {
  return (
    <div className="fp-panel-head">
      <p className="fp-kicker">{label}</p>
      <span className="fp-pill">{meta}</span>
    </div>
  );
}

function InboxPanel({ draftUsed, onUseDraft }) {
  return (
    <div className="fp-inbox">
      <PanelHead label="Shared inbox" meta="4 channels" />

      <ul className="fp-conversations">
        {CONVERSATIONS.map((row, index) => (
          <li key={row.channel} className={index === 0 ? 'is-unread' : undefined}>
            <span className={`fp-avatar ${row.tone}`} aria-hidden="true">
              {row.initial}
            </span>
            <span className="fp-conversation-text">
              <span className="fp-conversation-top">
                <strong>{row.channel}</strong>
                <small>{row.time}</small>
              </span>
              <span className="fp-conversation-message">{row.message}</span>
            </span>
            {index === 0 ? <span className="fp-unread-dot" aria-hidden="true" /> : null}
          </li>
        ))}
      </ul>

      <div className="fp-draft">
        <p className="fp-ai-label">
          <Sparkles size={14} />
          AI-assisted reply
        </p>
        <p className="fp-draft-text">
          &ldquo;Thanks for reaching out — your order is confirmed and on its way. I&rsquo;ll send
          tracking as soon as it ships.&rdquo;
        </p>
        <div className="fp-draft-actions">
          <button
            type="button"
            className={`fp-use-draft${draftUsed ? ' is-used' : ''}`}
            onClick={onUseDraft}
          >
            {draftUsed ? <Check size={14} /> : <Sparkles size={14} />}
            {draftUsed ? 'Draft added to reply' : 'Use draft'}
          </button>
          <span>Editable before sending</span>
        </div>
      </div>
    </div>
  );
}

function AutomationsPanel({ automations, onToggle }) {
  const activeCount = automations.filter((item) => item.on).length;

  return (
    <div className="fp-automations">
      <PanelHead label="Workflow rules" meta={`${activeCount} active`} />

      <ul className="fp-rules">
        {automations.map((item) => (
          <li key={item.id}>
            <span className="fp-rule-icon" aria-hidden="true">
              <WorkflowIcon size={16} />
            </span>
            <span className="fp-rule-copy">
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={item.on}
              aria-label={`${item.on ? 'Disable' : 'Enable'} ${item.title}`}
              className={`fp-switch${item.on ? ' is-on' : ''}`}
              onClick={() => onToggle(item.id)}
            >
              <span className="fp-switch-knob" />
            </button>
          </li>
        ))}
      </ul>

      <p className="fp-footnote">
        <InfoIcon />
        Rules run inside Midesync — no extra tools required.
      </p>
    </div>
  );
}

function AnalyticsPanel() {
  return (
    <div className="fp-analytics">
      <PanelHead label="Conversation volume" meta="This week" />

      <div className="fp-chart-card">
        <div className="fp-bars" aria-hidden="true">
          {BARS.map((height, index) => (
            <span
              key={`${height}-${index}`}
              className={index === 5 ? 'is-peak' : undefined}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className="fp-days" aria-hidden="true">
          {DAYS.map((day, index) => (
            <span key={`${day}-${index}`} className={index === 5 ? 'is-peak' : undefined}>
              {day}
            </span>
          ))}
        </div>
      </div>

      <div className="fp-mix-card">
        <p className="fp-mix-title">Channel mix</p>
        <ul>
          {CHANNELS.map((channel) => (
            <li key={channel.label}>
              <span className={`fp-dot ${channel.dot}`} aria-hidden="true" />
              {channel.label}
            </li>
          ))}
        </ul>
      </div>

      <p className="fp-footnote">
        <InfoIcon />
        Illustrative weekly view — real data lives in the product.
      </p>
    </div>
  );
}

/**
 * Featured product — a wide Midesync panel above the filterable work grid.
 * The right-hand interface is an illustrative CSS preview with working tabs,
 * automation switches, and an AI-draft action; it is not a screenshot.
 */
export default function FeaturedProject({ project }) {
  const [tab, setTab] = useState('inbox');
  const [automations, setAutomations] = useState(INITIAL_AUTOMATIONS);
  const [draftUsed, setDraftUsed] = useState(false);
  const baseId = useId();
  const titleId = `${baseId}-featured-title`;
  const tabRefs = useRef([]);

  const onTabKeyDown = (event, index) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % TABS.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = TABS.length - 1;
    else return;

    event.preventDefault();
    setTab(TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const toggleAutomation = (id) => {
    setAutomations((current) =>
      current.map((item) => (item.id === id ? { ...item, on: !item.on } : item))
    );
  };

  return (
    <article className="featured-product" aria-labelledby={titleId}>
      <div className="featured-panel">
        <div className="featured-grid">
          <div className="featured-copy">
            <div className="featured-meta">
              <span className="featured-badge">
                <i aria-hidden="true" />
                Featured product
              </span>
              <span className="featured-role">{project.role}</span>
            </div>

            <h3 id={titleId} className="featured-title">
              <span>{project.headlineLead}</span> {project.headlineRest}
            </h3>

            <p className="featured-summary">{project.summary}</p>

            <ul className="featured-features">
              {project.features.map((item) => {
                const Icon = FEATURE_ICONS[item.icon] ?? InboxIcon;
                return (
                  <li key={item.title}>
                    <span className="featured-feature-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span>
                      <strong>{item.title}</strong>
                      <span>{item.detail}</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="featured-actions">
              <a
                className="button button-primary featured-cta"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.linkLabel}
                <ArrowUpRight size={16} />
              </a>
              <ul className="featured-stack" aria-label="Built with">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="featured-preview-col">
            <div className="fp-app">
              <div className="fp-app-head">
                <MidesyncMark className="fp-brand" />
                <span className="fp-app-title">
                  <strong>Midesync</strong>
                  <small>Shared omnichannel inbox</small>
                </span>
                <span className="fp-live">
                  <i aria-hidden="true" />
                  Live
                </span>
              </div>

              <div className="fp-tabs" role="tablist" aria-label="Midesync interface preview">
                {TABS.map((item, index) => {
                  const selected = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      ref={(element) => {
                        tabRefs.current[index] = element;
                      }}
                      type="button"
                      role="tab"
                      id={`${baseId}-tab-${item.id}`}
                      aria-selected={selected}
                      aria-controls={`${baseId}-panel-${item.id}`}
                      tabIndex={selected ? 0 : -1}
                      className={`fp-tab${selected ? ' is-active' : ''}`}
                      onClick={() => setTab(item.id)}
                      onKeyDown={(event) => onTabKeyDown(event, index)}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="fp-tab-panels">
                <div
                  role="tabpanel"
                  id={`${baseId}-panel-inbox`}
                  aria-labelledby={`${baseId}-tab-inbox`}
                  tabIndex={0}
                  hidden={tab !== 'inbox'}
                  className="fp-tabpanel"
                >
                  <InboxPanel draftUsed={draftUsed} onUseDraft={() => setDraftUsed(true)} />
                </div>
                <div
                  role="tabpanel"
                  id={`${baseId}-panel-automations`}
                  aria-labelledby={`${baseId}-tab-automations`}
                  tabIndex={0}
                  hidden={tab !== 'automations'}
                  className="fp-tabpanel"
                >
                  <AutomationsPanel automations={automations} onToggle={toggleAutomation} />
                </div>
                <div
                  role="tabpanel"
                  id={`${baseId}-panel-analytics`}
                  aria-labelledby={`${baseId}-tab-analytics`}
                  tabIndex={0}
                  hidden={tab !== 'analytics'}
                  className="fp-tabpanel"
                >
                  <AnalyticsPanel />
                </div>
              </div>
            </div>

            <p className="featured-caption">
              <InfoIcon size={12} />
              Interface illustration — not a screenshot.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

import MidesyncMark from './ui/MidesyncMark';

/**
 * Lightweight CSS product previews for each project card.
 * These are illustrative interface sketches built from the card copy —
 * not screenshots — and are hidden from assistive technology.
 */

function WindowBar({ url }) {
  return (
    <div className="pv-bar">
      <span className="pv-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="pv-url">{url}</span>
    </div>
  );
}

function MidesyncVisual() {
  const rows = [
    ['A', 'WhatsApp', 'Order confirmed, thank you!', 'is-open'],
    ['J', 'Instagram', 'Could I get the price list?', 'is-ai'],
    ['D', 'Telegram', 'When will this be delivered?', 'is-open'],
  ];
  return (
    <div className="pv pv-window">
      <WindowBar url="midesync.com" />
      <div className="pv-mide-body">
        <div className="pv-mide-side" aria-hidden="true">
          <MidesyncMark className="pv-mide-logo" />
          <i className="is-active" />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="pv-mide-main">
          <p className="pv-mide-title">Shared inbox</p>
          {rows.map(([initial, channel, message, tone]) => (
            <div className="pv-mide-row" key={channel}>
              <span className="pv-avatar">{initial}</span>
              <span className="pv-mide-text">
                <strong>{channel}</strong>
                <small>{message}</small>
              </span>
              <span className={`pv-chip ${tone}`}>{tone === 'is-ai' ? 'AI reply' : 'Open'}</span>
            </div>
          ))}
          <p className="pv-mide-ai">AI-assisted reply drafted ✦</p>
        </div>
      </div>
    </div>
  );
}

function MukeeVisual() {
  return (
    <div className="pv pv-window pv-mukee">
      <WindowBar url="mukee.app" />
      <div className="pv-mukee-body">
        <p className="pv-mukee-hello">Salaam!</p>
        <p className="pv-mukee-sub">Learn a language, one friendly screen at a time.</p>
        <div className="pv-mukee-langs">
          <span>English</span>
          <span className="is-active">Soomaali</span>
          <span>Français</span>
          <span>العربية</span>
        </div>
        <span className="pv-mukee-cta">Start learning →</span>
      </div>
    </div>
  );
}

function FlowtopVisual() {
  const columns = [
    ['To do', ['Design board view', 'Wire up filters']],
    ['Doing', ['Task drag & drop']],
    ['Done', ['Responsive layout']],
  ];
  return (
    <div className="pv pv-window">
      <WindowBar url="flowtop.app" />
      <div className="pv-flow-body">
        {columns.map(([title, tasks]) => (
          <div className="pv-flow-col" key={title}>
            <p>{title}</p>
            {tasks.map((task) => (
              <span className="pv-flow-card" key={task}>
                {task}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function XasuusVisual() {
  const notes = [
    ['Release notes', 'Idea captured just now'],
    ['Reading list', '3 links saved for later'],
    ['Week plan', 'Focus: ship, review, write'],
  ];
  return (
    <div className="pv pv-window pv-notes">
      <WindowBar url="xasuus.app" />
      <div className="pv-notes-body">
        <p className="pv-notes-title">Today&rsquo;s notes</p>
        {notes.map(([title, sub], index) => (
          <div className="pv-note" key={title}>
            <span className={`pv-note-check${index === 0 ? ' is-done' : ''}`} aria-hidden="true">
              {index === 0 ? '✓' : ''}
            </span>
            <span>
              <strong>{title}</strong>
              <small>{sub}</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BabelishVisual() {
  return (
    <div className="pv pv-window pv-babel">
      <WindowBar url="babelish.app" />
      <div className="pv-babel-body">
        <div className="pv-babel-pair">
          <span className="pv-babel-from">
            <small>English</small>
            <strong>Hello, how are you?</strong>
          </span>
          <span className="pv-babel-arrow" aria-hidden="true">
            ⇄
          </span>
          <span className="pv-babel-to">
            <small>Soomaali</small>
            <strong>Salaam, sidee tahay?</strong>
          </span>
        </div>
        <div className="pv-babel-words">
          <span>hello · salaam</span>
          <span>thank you · mahadsanid</span>
          <span>goodbye · nabadgelyo</span>
        </div>
      </div>
    </div>
  );
}

function TflashVisual() {
  return (
    <div className="pv pv-window pv-flash">
      <WindowBar url="tflash-pro.app" />
      <div className="pv-flash-body">
        <div className="pv-flash-card">
          <small>Flashcard · 12 of 48</small>
          <strong>What does &ldquo;momentum&rdquo; mean?</strong>
          <span>Tap to reveal</span>
        </div>
        <div className="pv-flash-progress" aria-hidden="true">
          <i style={{ width: '38%' }} />
        </div>
        <p className="pv-flash-due">25 cards due today — spaced repetition keeps them fresh.</p>
      </div>
    </div>
  );
}

const VISUALS = {
  midesync: MidesyncVisual,
  mukee: MukeeVisual,
  flowtop: FlowtopVisual,
  xasuus: XasuusVisual,
  babelish: BabelishVisual,
  tflash: TflashVisual,
};

export default function ProjectVisual({ visual }) {
  const Visual = VISUALS[visual] ?? MidesyncVisual;
  return (
    <div className="project-visual" aria-hidden="true">
      <Visual />
    </div>
  );
}

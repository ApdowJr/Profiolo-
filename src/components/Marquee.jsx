import { capabilities } from '../data/site';

function Group({ hidden = false }) {
  return (
    <ul className="marquee-group" aria-hidden={hidden ? 'true' : undefined}>
      {capabilities.map((item) => (
        <li key={item}>
          {item}
          <span aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * A full-bleed orange capabilities band. Purely decorative repetition, so
 * the moving track is hidden from assistive technology and the duplicated
 * group only exists to make the loop seamless.
 */
export default function Marquee() {
  return (
    <section className="marquee-section" aria-labelledby="capabilities-title">
      <h2 id="capabilities-title" className="sr-only">
        Capabilities
      </h2>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <Group />
          <Group hidden />
        </div>
      </div>
    </section>
  );
}

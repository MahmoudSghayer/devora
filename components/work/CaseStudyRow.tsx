import {useLocale, useTranslations} from 'next-intl';
import Container from '@/components/ui/Container';
import Reveal from '@/components/motion/Reveal';
import Parallax from '@/components/motion/Parallax';
import SiteImage from '@/components/ui/SiteImage';
import {Link} from '@/i18n/navigation';
import {CASES, hasRowParallax} from '@/lib/site';

// Alternating case-study row. `reverse` flips BOTH the column ratio
// (7fr/5fr ↔ 5fr/7fr) and the DOM order (image-first ↔ meta-first), exactly
// like the prototype. RTL mirroring is left to dir=rtl — no manual override.
export default function CaseStudyRow({
  index,
  reverse,
}: {
  index: number;
  reverse: boolean;
}) {
  const w = useTranslations('work');
  const locale = useLocale() === 'ar' ? 'ar' : 'en';
  const data = CASES[index];
  const copy = data[locale];
  const num = String(index + 1).padStart(2, '0');

  const siteImage = (
    <SiteImage
      src={data.image}
      alt={`${data.domain} — website`}
      label={data.domain}
    />
  );
  const image = hasRowParallax(data) ? (
    <Parallax speed={0.08} className="glass aspect-[4/3] rounded-card">
      {siteImage}
    </Parallax>
  ) : (
    <div className="glass relative aspect-[4/3] overflow-hidden rounded-card">
      {siteImage}
    </div>
  );

  const meta = (
    <div>
      <span className="num font-mono text-sm text-amber">{num}</span>
      <h2
        dir="ltr"
        className="mt-4 font-display text-case font-semibold tracking-[-0.02em]"
      >
        {data.domain}
      </h2>
      <p className="u-mono mt-3 font-mono text-xs text-faint">{copy.tags}</p>
      <p className="mt-5 max-w-[520px] text-base leading-[1.7] text-muted">
        {copy.summary}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={`/work/${data.slug}`}
          className="inline-flex items-center gap-2 rounded-pill bg-amber px-6 py-3 text-sm font-semibold text-on-amber transition-colors hover:bg-amber-hi"
        >
          {w('view_case')}
        </Link>
        <a
          href={data.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-pill border border-border-amber px-6 py-3 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-amber hover:text-amber"
        >
          {w('visit')} <span dir="ltr">↗</span>
        </a>
      </div>
    </div>
  );

  return (
    <Container className="border-b border-border py-section">
      <div
        className={`grid items-center gap-14 ${
          reverse ? 'nav:grid-cols-[5fr_7fr]' : 'nav:grid-cols-[7fr_5fr]'
        }`}
      >
        {reverse ? (
          <>
            <Reveal>{meta}</Reveal>
            <Reveal index={1}>{image}</Reveal>
          </>
        ) : (
          <>
            <Reveal>{image}</Reveal>
            <Reveal index={1}>{meta}</Reveal>
          </>
        )}
      </div>
    </Container>
  );
}

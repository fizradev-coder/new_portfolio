import { projects, projectsMeta } from '../../data/portfolio';
import { SplitWords, Reveal } from '../ui/Reveal';
import { ProjectFeature } from './ProjectFeature';
import { ProjectFolders } from './ProjectFolders';
import { MobileCarousel } from './MobileCarousel';

export function SelectedWork() {
  return (
    <section id="work" className="section work" tabIndex={-1} aria-labelledby="work-title">
      <header className="section__head">
        <Reveal><p className="eyebrow">{projectsMeta.eyebrow} <span>({String(projects.length).padStart(2, '0')})</span></p></Reveal>
        <h2 id="work-title" className="display"><SplitWords text={projectsMeta.title} /></h2>
        <Reveal delay={0.1}><p className="demo-note"><span className="pill pill--solid">Concept</span>{projectsMeta.disclaimer}</p></Reveal>
      </header>
      <ProjectFolders />
      <div className="work__list">
        {projects.filter((p) => p.device === 'desktop').map((p, i) => (
          <ProjectFeature key={p.slug} project={p} index={i} />
        ))}
        <MobileCarousel />
      </div>
    </section>
  );
}

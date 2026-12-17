import { useEffect, useState } from 'react';
import { EDITIONS } from './data/edition';
import Masthead from './components/Masthead';
import FrontPageHero from './components/FrontPageHero';
import FeaturedProjects from './components/FeaturedProjects';
import SkillsLedger from './components/SkillsLedger';
import CareerChronicle from './components/CareerChronicle';
import ClassifiedsContact from './components/ClassifiedsContact';
import ArticleModal from './components/ArticleModal';
import ResumeStudioModal from './components/ResumeStudioModal';
import GridInspectorOverlay from './components/GridInspectorOverlay';
import ReadingProgress from './components/ReadingProgress';
import ColophonFooter from './components/ColophonFooter';

function FleuronDivider() {
  return (
    <div className="fleuron-divider" aria-hidden="true">
      <span className="fleuron-glyph">◆ ❦ ◆</span>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState('vi');
  const [pressMode, setPressMode] = useState('morning');
  const [showGrid, setShowGrid] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [resumeStudio, setResumeStudio] = useState({ open: false, role: 'general' });

  const openResumeStudio = (role = 'general') => {
    setResumeStudio({ open: true, role });
  };

  const edition = EDITIONS[lang];
  const selectedProject =
    edition.projectsSection.items.find((item) => item.id === selectedProjectId) || null;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.press = pressMode;
  }, [pressMode]);

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal-press');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-in'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ReadingProgress topLabel={edition.footer.backToTop} />
      <div className="paper-grain" aria-hidden="true" />
      <GridInspectorOverlay visible={showGrid} />

      <div className="desk-stage">
        <main className="broadsheet-page">
          <span className="press-crop-mark is-tl no-print" aria-hidden="true" />
          <span className="press-crop-mark is-tr no-print" aria-hidden="true" />
          <span className="press-crop-mark is-bl no-print" aria-hidden="true" />
          <span className="press-crop-mark is-br no-print" aria-hidden="true" />
          <Masthead
            edition={edition}
            lang={lang}
            onToggleLang={() => setLang((prev) => (prev === 'vi' ? 'en' : 'vi'))}
            pressMode={pressMode}
            onTogglePressMode={() =>
              setPressMode((prev) => (prev === 'morning' ? 'evening' : 'morning'))
            }
            showGrid={showGrid}
            onToggleGrid={() => setShowGrid((prev) => !prev)}
            onOpenResume={openResumeStudio}
          />

          <FrontPageHero edition={edition} onOpenResume={openResumeStudio} />

          <div className="broadsheet-fold" aria-hidden="true" />

          <div className="reveal-press">
            <FeaturedProjects
              edition={edition}
              onSelectProject={(project) => setSelectedProjectId(project.id)}
            />
          </div>

          <FleuronDivider />

          <div className="reveal-press">
            <SkillsLedger edition={edition} />
          </div>

          <FleuronDivider />

          <div className="reveal-press">
            <CareerChronicle edition={edition} />
          </div>

          <FleuronDivider />

          <div className="reveal-press">
            <ClassifiedsContact edition={edition} onOpenResume={openResumeStudio} />
          </div>

          <ColophonFooter edition={edition} />
        </main>
      </div>

      <ArticleModal
        project={selectedProject}
        modalCopy={edition.modal}
        onClose={() => setSelectedProjectId(null)}
      />

      {resumeStudio.open && (
        <ResumeStudioModal
          key={`${resumeStudio.role}-${lang}`}
          initialLang={lang}
          initialRole={resumeStudio.role}
          onClose={() => setResumeStudio((prev) => ({ ...prev, open: false }))}
        />
      )}
    </>
  );
}

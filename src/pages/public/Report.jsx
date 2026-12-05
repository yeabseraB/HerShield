import ReportWizard from '../../components/survivor/ReportWizard';
import Reveal from '../../components/common/Reveal';
import { useLanguage } from '../../context/LanguageContext';

export default function Report() {
  const { t } = useLanguage();
  return (
    <div className="bg-cream py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow">{t('report.title')}</p>
          <h1 className="section-title mt-3">{t('report.title')}</h1>
          <p className="mt-4 text-ink/70">{t('report.subtitle')}</p>
        </Reveal>
        <ReportWizard />
      </div>
    </div>
  );
}

import ChatWindow from '../../components/survivor/ChatWindow';
import Reveal from '../../components/common/Reveal';
import { useLanguage } from '../../context/LanguageContext';

export default function AIAssistant() {
  const { t } = useLanguage();
  return (
    <div className="bg-cream py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal className="mb-10 text-center">
          <p className="eyebrow">{t('ai.eyebrow')}</p>
          <h1 className="section-title mt-3">{t('ai.chat.title')}</h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">{t('ai.chat.subtitle')}</p>
        </Reveal>
        <Reveal delay={100}>
          <ChatWindow />
        </Reveal>
      </div>
    </div>
  );
}

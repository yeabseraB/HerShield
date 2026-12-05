import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Trash2, Bot, User, AlertTriangle, ArrowRight } from 'lucide-react';
import { aiService } from '../../services/aiService';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSelector from '../common/LanguageSelector';

const SUGGESTED_KEYS = ['ai.q1', 'ai.q2', 'ai.q3', 'ai.q4'];

export default function ChatWindow({ compact = false }) {
  const { t } = useLanguage();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      textKey: 'ai.greeting',
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, typing]);

  const send = async (text) => {
    const content = (text ?? input).trim();
    if (!content || typing) return;
    const next = [...messages, { role: 'user', text: content }];
    setMessages(next);
    setInput('');
    setTyping(true);
    try {
      const reply = await aiService.chat(next);
      setMessages((m) => [...m, { role: 'assistant', text: reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: 'assistant', textKey: 'ai.errFallback' },
      ]);
    } finally {
      setTyping(false);
    }
  };

  const clear = () => setMessages(messages.slice(0, 1));

  return (
    <div className={`card flex flex-col overflow-hidden ${compact ? 'h-[420px]' : 'h-[560px]'}`}>
      <div className="flex items-center justify-between border-b border-line bg-ivory/60 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta text-soft">
            <Bot size={17} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold text-charcoal">TILA Assistant</p>
            <p className="text-[11px] text-ink/55">{t('ai.chat.subtitle')}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <button
            type="button"
            onClick={clear}
            aria-label={t('ai.chat.clear')}
            className="rounded-full p-2 text-ink/50 transition-colors hover:bg-ivory hover:text-burnt focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
          >
            <Trash2 size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4" role="log" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <span
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                m.role === 'user' ? 'bg-charcoal text-soft' : 'bg-copper/20 text-burnt'
              }`}
            >
              {m.role === 'user' ? <User size={13} aria-hidden="true" /> : <Bot size={13} aria-hidden="true" />}
            </span>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'rounded-tr-sm bg-terracotta text-soft'
                  : 'rounded-tl-sm border border-line bg-ivory/70 text-charcoal'
              }`}
            >
              {m.text || (m.textKey ? t(m.textKey) : '')}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex gap-3" aria-label={t('ai.chat.typing')}>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-copper/20 text-burnt">
              <Bot size={13} aria-hidden="true" />
            </span>
            <div className="rounded-2xl rounded-tl-sm border border-line bg-ivory/70 px-4 py-3">
              <span className="flex gap-1">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-burnt/60" style={{ animationDelay: `${d * 120}ms` }} />
                ))}
              </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-line px-5 py-3">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {SUGGESTED_KEYS.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => send(t(k))}
              disabled={typing}
              className="rounded-full border border-terracotta/30 bg-soft px-3 py-1.5 text-[11px] font-semibold text-burnt transition-colors hover:bg-terracotta/10 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              {t(k)}
            </button>
          ))}
        </div>
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <label htmlFor="chat-input" className="sr-only">{t('ai.chat.placeholder')}</label>
          <input
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('ai.chat.placeholder')}
            className="input flex-1"
            disabled={typing}
          />
          <button type="submit" disabled={typing || !input.trim()} className="btn-primary !px-4 !py-2.5" aria-label={t('ai.chat.send')}>
            <Send size={15} aria-hidden="true" />
          </button>
        </form>
        <div className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-ink/55">
          <AlertTriangle size={12} className="mt-0.5 shrink-0 text-copper" aria-hidden="true" />
          <span>
            {t('ai.chat.emergency')} {t('ai.chat.limitation')}{' '}
            <Link to="/report" className="font-semibold text-terracotta hover:underline inline-flex items-center gap-0.5">
              {t('report.title')} <ArrowRight size={10} aria-hidden="true" />
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}

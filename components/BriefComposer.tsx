'use client';

import { useMemo, useRef, useState } from 'react';
import { BUDGET_RANGES, PROJECT_TYPES, SITE } from '@/lib/site';

/**
 * Client-side brief composer. Nothing is sent to or stored on a server: the
 * answers are assembled into a WhatsApp message and opened in the visitor's
 * own WhatsApp (or copied to the clipboard).
 */
export default function BriefComposer() {
  const [type, setType] = useState<string>(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState<string>(BUDGET_RANGES[2]);
  const [brief, setBrief] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const briefRef = useRef<HTMLTextAreaElement>(null);

  const message = useMemo(() => {
    const lines = ['سلام! از سایت نکست‌وبیو پیام می‌دهم.'];
    lines.push(`نوع پروژه: ${type || 'هنوز مشخص نیست'}`);
    lines.push(`محدودهٔ بودجه: ${budget || 'هنوز دقیق نیست'}`);
    lines.push(`دربارهٔ پروژه: ${brief.trim() || '—'}`);
    if (name.trim()) lines.push(`نام و راه ارتباط: ${name.trim()}`);
    return lines.join('\n');
  }, [type, budget, brief, name]);

  const waUrl = `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (brief.trim().length < 8) {
      setError('کمی بیشتر دربارهٔ پروژه بنویسید؛ حداقل یک جملهٔ کوتاه.');
      briefRef.current?.focus();
      return;
    }
    setError('');
    setSent(true);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setError('');
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setError('کپی خودکار ممکن نشد؛ متن را از کادر پیام بردارید یا مستقیم در واتساپ بنویسید.');
    }
  };

  return (
    <form className="brief" onSubmit={handleSubmit} noValidate aria-labelledby="brief-title">
      <div className="brief__head">
        <span className="brief__kicker" dir="ltr">
          Quick Brief <i>✦</i>
        </span>
        <h3 id="brief-title">در سه قدم، پیام‌تان آماده است</h3>
        <p>
          گزینه‌ها را انتخاب کنید و پروژه را در یک جمله بنویسید؛ پیام آماده در واتساپ باز می‌شود و پیش از
          ارسال می‌توانید ویرایشش کنید.
        </p>
      </div>

      <fieldset className="brief__field">
        <legend>
          <b dir="ltr">۰۱</b>
          نوع پروژه
        </legend>
        <div className="chips">
          {PROJECT_TYPES.map((item) => (
            <button
              type="button"
              key={item}
              className={`chip ${type === item ? 'is-on' : ''}`}
              aria-pressed={type === item}
              onClick={() => setType(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="brief__field">
        <legend>
          <b dir="ltr">۰۲</b>
          محدودهٔ بودجه
        </legend>
        <div className="chips">
          {BUDGET_RANGES.map((item) => (
            <button
              type="button"
              key={item}
              className={`chip ${budget === item ? 'is-on' : ''}`}
              aria-pressed={budget === item}
              onClick={() => setBudget(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="brief__field">
        <label htmlFor="brief-text">
          <b dir="ltr">۰۳</b>
          دربارهٔ پروژه <em>(الزامی)</em>
        </label>
        <textarea
          id="brief-text"
          ref={briefRef}
          className="brief__textarea"
          rows={3}
          placeholder="مثلاً: یک فروشگاه آنلاین برای محصولات چرمی دست‌دوز با صفحهٔ داستان برند و اتصال به واتساپ."
          value={brief}
          onChange={(event) => {
            setBrief(event.target.value);
            if (error) setError('');
          }}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? 'brief-error' : undefined}
        />
        {error ? (
          <p className="brief__error" id="brief-error" role="alert">
            {error}
          </p>
        ) : null}
      </div>

      <div className="brief__field">
        <label htmlFor="brief-name">
          نام و راه ارتباط <em>(اختیاری)</em>
        </label>
        <input
          id="brief-name"
          className="brief__input"
          type="text"
          autoComplete="name"
          placeholder="نام شما، شماره تماس یا ایمیل"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div className="brief__actions">
        <button type="submit" className="btn btn--ink brief__submit">
          <span>ارسال بریف در واتساپ</span>
          <i aria-hidden="true">←</i>
        </button>
        <button type="button" className="btn btn--ghost-ink" onClick={handleCopy}>
          <span>{copied ? 'کپی شد ✓' : 'کپی متن پیام'}</span>
        </button>
      </div>

      {sent ? (
        <p className="brief__sent" role="status">
          واتساپ در پنجرهٔ جدید باز شد. اگر باز نشد،{' '}
          <a href={waUrl} target="_blank" rel="noopener noreferrer">
            این‌جا کلیک کنید
          </a>{' '}
          یا متن را کپی کرده و به شمارهٔ <bdi dir="ltr">{SITE.phoneDisplay}</bdi> بفرستید.
        </p>
      ) : null}

      <p className="brief__privacy">
        <i aria-hidden="true">✦</i>
        هیچ اطلاعاتی روی سرور ذخیره نمی‌شود؛ پیام مستقیم از واتساپ خودتان ارسال می‌شود.
      </p>
    </form>
  );
}

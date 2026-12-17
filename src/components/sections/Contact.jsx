import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { fadeUp, fieldError, viewportConfig } from '@/animations/variants';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { contactData } from '@/data/contact';
import { cn, isPlaceholderValue } from '@/utils/cn';
import { validateContactForm } from '@/utils/validators';

const INITIAL_VALUES = { name: '', email: '', subject: '', message: '' };
const FORM_FIELDS = [
  { name: 'name', type: 'text', labelKey: 'name' },
  { name: 'email', type: 'email', labelKey: 'email' },
  { name: 'subject', type: 'text', labelKey: 'subject' },
  { name: 'message', type: 'textarea', labelKey: 'message' },
];
const CHANNELS = [
  { key: 'email', value: contactData.email, Icon: Mail, prefix: 'mailto:' },
  { key: 'linkedin', value: contactData.linkedin, Icon: Linkedin, prefix: '' },
  { key: 'github', value: contactData.github, Icon: Github, prefix: '' },
];

export function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim();
    if (!endpoint) {
      setStatus('error');
      setStatusMessage(contactData.form.missingEndpointError);
      return;
    }
    setStatus('loading');
    setStatusMessage('');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error('Submission failed');
      setStatus('success');
      setStatusMessage(contactData.form.successMessage);
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setStatus('error');
      setStatusMessage(contactData.form.networkError);
    }
  };

  return (
    <section
      id="contact"
      className="bg-white py-20 transition-colors duration-300 dark:bg-[#09090d] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={contactData.eyebrow}
          title={contactData.title}
          subtitle={contactData.subtitle}
        />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <motion.aside
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="rounded-3xl border border-orange-200/70 bg-mesh-peach p-7 text-slate-950 shadow-glass dark:border-white/10 sm:p-8 lg:col-span-2"
          >
            <h3 className="font-heading text-xl font-bold text-slate-950">
              {contactData.detailsTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {contactData.detailsDescription}
            </p>
            <ul className="mt-6 space-y-4">
              {CHANNELS.map(({ key, value, Icon, prefix }) => {
                const href = isPlaceholderValue(value) ? undefined : `${prefix}${value}`;
                return (
                  <li key={key} className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                        {contactData.labels[key]}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          target={prefix ? undefined : '_blank'}
                          rel={prefix ? undefined : 'noopener noreferrer'}
                          className="block truncate text-sm font-medium text-slate-950 hover:underline"
                        >
                          {value}
                        </a>
                      ) : (
                        <span
                          title={contactData.labels.notConfigured}
                          className="block truncate text-sm font-medium text-slate-600"
                        >
                          {value}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.aside>

          <motion.form
            noValidate
            onSubmit={handleSubmit}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="space-y-5 rounded-3xl border border-slate-200/80 bg-[#f9f9fc] p-6 shadow-glass dark:border-white/10 dark:bg-[#101018] sm:p-8 lg:col-span-3"
          >
            {FORM_FIELDS.map(({ name, type, labelKey }) => {
              const err = errors[name];
              const inputId = `contact-${name}`;
              const cls = cn(
                'peer w-full rounded-2xl border bg-white px-4 pb-2.5 pt-6 text-sm text-slate-900 transition-colors focus:border-violet-500 focus:outline-none dark:bg-white/5 dark:text-white dark:focus:border-violet-400',
                err
                  ? 'border-rose-500 dark:border-rose-400'
                  : 'border-slate-200 dark:border-white/15'
              );
              const Tag = type === 'textarea' ? 'textarea' : 'input';
              return (
                <div key={name}>
                  <div className="relative">
                    <Tag
                      id={inputId}
                      name={name}
                      type={type === 'textarea' ? undefined : type}
                      rows={type === 'textarea' ? 4 : undefined}
                      placeholder=" "
                      value={values[name]}
                      onChange={handleChange}
                      aria-invalid={Boolean(err)}
                      className={cls}
                    />
                    <label
                      htmlFor={inputId}
                      className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-slate-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-violet-600 dark:text-slate-400 dark:peer-focus:text-violet-300"
                    >
                      {contactData.form.fields[labelKey]}
                    </label>
                  </div>
                  <AnimatePresence>
                    {err && (
                      <motion.p
                        variants={fieldError}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                      >
                        {err}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
            <AnimatePresence>
              {status !== 'idle' && statusMessage && (
                <motion.div
                  variants={fieldError}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  role="status"
                  className={cn(
                    'flex items-start gap-2.5 rounded-2xl border p-3.5 text-sm',
                    status === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                  )}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{statusMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={status === 'loading'}
              className="w-full sm:w-auto"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  {contactData.form.sendingLabel}
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {contactData.form.submitLabel}
                </>
              )}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

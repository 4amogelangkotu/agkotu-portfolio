// components/ContactForm.tsx
import { useState, type FormEvent } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faSpinner } from '@fortawesome/free-solid-svg-icons';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
const CONTACT_ENDPOINT = SUPABASE_URL ? `${SUPABASE_URL}/functions/v1/contact` : null;

type FieldName = 'name' | 'email' | 'message';
type Status = 'idle' | 'sending' | 'sent' | 'error';

const inputClass =
    'w-full bg-[#0d0e0e] border border-gray-700 rounded-md px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors duration-300';

export default function ContactForm({ fallbackEmail }: { fallbackEmail: string }) {
    const [status, setStatus] = useState<Status>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldName, string>>>({});

    // Without a configured backend the email link above is the only contact option.
    if (!CONTACT_ENDPOINT || !SUPABASE_PUBLISHABLE_KEY) return null;

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = Object.fromEntries(new FormData(form));

        setStatus('sending');
        setErrorMessage('');
        setFieldErrors({});

        try {
            const response = await fetch(CONTACT_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    apikey: SUPABASE_PUBLISHABLE_KEY,
                    Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
                },
                body: JSON.stringify(data),
            });
            const result = await response.json().catch(() => ({}));

            if (response.ok) {
                setStatus('sent');
                form.reset();
                return;
            }

            if (result.fields) setFieldErrors(result.fields);
            setErrorMessage(result.error && !result.fields ? result.error : 'Please check the fields above.');
            setStatus('error');
        } catch {
            setErrorMessage('Could not reach the server.');
            setStatus('error');
        }
    };

    const fieldError = (field: FieldName) =>
        fieldErrors[field] && (
            <p id={`contact-${field}-error`} className="text-red-400 text-sm mt-1">
                {fieldErrors[field]}
            </p>
        );

    return (
        <div className="mb-6">
            <div className="mb-2">
                <span className="text-green-400">$ send-message --to amogelang</span>
            </div>
            <form onSubmit={handleSubmit} noValidate className="relative space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="contact-name" className="block text-sm text-gray-400 mb-1">--name</label>
                        <input
                            id="contact-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            maxLength={100}
                            placeholder="Your name"
                            aria-invalid={!!fieldErrors.name}
                            aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                            className={inputClass}
                        />
                        {fieldError('name')}
                    </div>
                    <div>
                        <label htmlFor="contact-email" className="block text-sm text-gray-400 mb-1">--email</label>
                        <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            maxLength={254}
                            placeholder="you@example.com"
                            aria-invalid={!!fieldErrors.email}
                            aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                            className={inputClass}
                        />
                        {fieldError('email')}
                    </div>
                </div>

                <div>
                    <label htmlFor="contact-message" className="block text-sm text-gray-400 mb-1">--message</label>
                    <textarea
                        id="contact-message"
                        name="message"
                        required
                        minLength={10}
                        maxLength={5000}
                        rows={5}
                        placeholder="Hi Amogelang, ..."
                        aria-invalid={!!fieldErrors.message}
                        aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                        className={`${inputClass} resize-y`}
                    />
                    {fieldError('message')}
                </div>

                {/* Honeypot: hidden from people, but bots fill it in and get silently dropped */}
                <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                    <label htmlFor="contact-company">Company</label>
                    <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="flex flex-wrap items-center gap-4">
                    <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="inline-flex items-center bg-green-900 text-green-100 px-4 py-2 rounded-md border border-transparent transition-all duration-300 ease-in-out hover:border-green-400 hover:shadow-lg hover:shadow-green-500/25 hover:bg-green-800 disabled:opacity-60 disabled:cursor-wait"
                    >
                        <FontAwesomeIcon
                            icon={status === 'sending' ? faSpinner : faPaperPlane}
                            className={`w-4 h-4 mr-2 ${status === 'sending' ? 'animate-spin' : ''}`}
                        />
                        {status === 'sending' ? 'Sending...' : 'Send Message'}
                    </button>

                    <p aria-live="polite" className="text-sm">
                        {status === 'sent' && (
                            <span className="text-green-400">✓ Message sent. I'll get back to you soon.</span>
                        )}
                        {status === 'error' && (
                            <span className="text-red-400">
                                ✗ {errorMessage} You can also email{' '}
                                <a href={`mailto:${fallbackEmail}`} className="underline hover:text-red-300">
                                    {fallbackEmail}
                                </a>.
                            </span>
                        )}
                    </p>
                </div>
            </form>
        </div>
    );
}

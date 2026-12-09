// src/pages/AdminPage.tsx
// Private inbox for contact form messages. Reached via the hidden `sudo admin` palette command.
// Security comes from Supabase Auth plus the RLS policies on contact_messages, not from hiding the page.
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faArrowsRotate,
    faEnvelope,
    faEnvelopeOpen,
    faFileCsv,
    faPaperPlane,
    faReply,
    faRightFromBracket,
    faSpinner,
    faTrash,
} from '@fortawesome/free-solid-svg-icons';
import { supabase, type ContactMessage, type ContactReply } from '@/lib/supabase';
import TerminalCard from '@/components/TerminalCard';
import LetterGlitch from '@/components/LetterGlitch';

const buttonClass =
    'inline-flex items-center gap-2 bg-[#161921] border border-gray-700 text-gray-200 px-3 py-1.5 rounded-md text-sm transition-colors duration-300 hover:border-green-500 hover:text-green-400 disabled:opacity-50';

const inputClass =
    'w-full bg-black border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500';

const formatDate = (iso: string) =>
    new Date(iso).toLocaleString('en-ZA', { dateStyle: 'medium', timeStyle: 'short' });

function toCsv(messages: ContactMessage[]) {
    const escape = (value: string | null) => `"${(value ?? '').replace(/"/g, '""')}"`;
    const header = ['created_at', 'name', 'email', 'message', 'read_at'].join(',');
    const rows = messages.map((m) => [m.created_at, m.name, m.email, m.message, m.read_at].map(escape).join(','));
    return [header, ...rows].join('\r\n');
}

function LoginForm() {
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setBusy(true);
        setError('');
        const { error: signInError } = await supabase!.auth.signInWithPassword({
            email: String(data.get('email')),
            password: String(data.get('password')),
        });
        setBusy(false);
        if (signInError) setError('Sorry, try again.');
    };

    return (
        <TerminalCard command="sudo admin">
            <form onSubmit={handleSubmit} className="space-y-4">
                <p className="text-gray-400 text-sm">Authentication required.</p>
                <div>
                    <label htmlFor="admin-email" className="block text-sm text-gray-400 mb-1">login:</label>
                    <input id="admin-email" name="email" type="email" autoComplete="username" required className={inputClass} />
                </div>
                <div>
                    <label htmlFor="admin-password" className="block text-sm text-gray-400 mb-1">[sudo] password:</label>
                    <input id="admin-password" name="password" type="password" autoComplete="current-password" required className={inputClass} />
                </div>
                <button type="submit" disabled={busy} className={`${buttonClass} w-full justify-center`}>
                    {busy ? 'Authenticating...' : 'Log in'}
                </button>
                <p aria-live="polite" className="text-red-400 text-sm min-h-5">{error}</p>
            </form>
        </TerminalCard>
    );
}

function ReplyForm({ message, onSent, onCancel }: {
    message: ContactMessage;
    onSent: (reply: ContactReply | null, repliedAt: string) => void;
    onCancel: () => void;
}) {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setBusy(true);
        setError('');

        // supabase-js attaches the signed-in admin's session token to the request
        const { data: result, error: invokeError } = await supabase!.functions.invoke('reply', {
            body: { messageId: message.id, subject: data.get('subject'), body: data.get('body') },
        });
        setBusy(false);

        if (invokeError) {
            const detail = await (invokeError as { context?: Response }).context?.json?.().catch(() => null);
            setError(detail?.error ?? invokeError.message);
            return;
        }
        onSent(result.reply, result.repliedAt);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-3 border border-gray-800 rounded-md p-4 bg-black/40">
            <p className="text-sm text-gray-400">
                <span className="text-green-400">$ mail</span> {message.email}
            </p>
            <div>
                <label htmlFor={`reply-subject-${message.id}`} className="block text-xs text-gray-500 mb-1">--subject</label>
                <input
                    id={`reply-subject-${message.id}`}
                    name="subject"
                    required
                    maxLength={200}
                    defaultValue="Re: Your message on my portfolio"
                    className={inputClass}
                />
            </div>
            <div>
                <label htmlFor={`reply-body-${message.id}`} className="block text-xs text-gray-500 mb-1">--body</label>
                <textarea
                    id={`reply-body-${message.id}`}
                    name="body"
                    required
                    maxLength={10000}
                    rows={6}
                    defaultValue={`Hi ${message.name.split(' ')[0]},\n\n`}
                    className={`${inputClass} resize-y`}
                />
                <p className="text-xs text-gray-600 mt-1">Their original message is quoted below your reply automatically.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <button type="submit" disabled={busy} className={buttonClass}>
                    <FontAwesomeIcon icon={busy ? faSpinner : faPaperPlane} className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} />
                    {busy ? 'Sending...' : 'Send reply'}
                </button>
                <button type="button" onClick={onCancel} disabled={busy} className={buttonClass}>Cancel</button>
                <a
                    href={`mailto:${message.email}?subject=${encodeURIComponent('Re: Your message on my portfolio')}`}
                    className="text-xs text-gray-500 underline hover:text-gray-300 ml-auto"
                >
                    open in email app instead
                </a>
            </div>
            {error && <p aria-live="polite" className="text-red-400 text-sm">✗ {error}</p>}
        </form>
    );
}

function Inbox({ email }: { email: string }) {
    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [replyingId, setReplyingId] = useState<string | null>(null);
    const [notice, setNotice] = useState('');

    const load = useCallback(async () => {
        setLoading(true);
        const { data, error: loadError } = await supabase!
            .from('contact_messages')
            .select('id, created_at, name, email, message, read_at, replied_at, contact_replies(id, created_at, subject, body)')
            .order('created_at', { ascending: false })
            .order('created_at', { referencedTable: 'contact_replies', ascending: true });
        setLoading(false);
        if (loadError) {
            setError(loadError.message);
            return;
        }
        setError('');
        setMessages(data ?? []);
    }, []);

    useEffect(() => { load(); }, [load]);

    const stats = useMemo(() => {
        const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        return {
            total: messages.length,
            unread: messages.filter((m) => !m.read_at).length,
            thisWeek: messages.filter((m) => new Date(m.created_at).getTime() >= weekAgo).length,
        };
    }, [messages]);

    const setRead = async (message: ContactMessage, read: boolean) => {
        const read_at = read ? new Date().toISOString() : null;
        const { error: updateError } = await supabase!.from('contact_messages').update({ read_at }).eq('id', message.id);
        if (updateError) return setError(updateError.message);
        setMessages((all) => all.map((m) => (m.id === message.id ? { ...m, read_at } : m)));
    };

    const toggleExpanded = (message: ContactMessage) => {
        const opening = expandedId !== message.id;
        setExpandedId(opening ? message.id : null);
        setReplyingId(null);
        setNotice('');
        if (opening && !message.read_at) setRead(message, true);
    };

    const handleReplySent = (message: ContactMessage, reply: ContactReply | null, repliedAt: string) => {
        setMessages((all) => all.map((m) => (m.id === message.id
            ? { ...m, replied_at: repliedAt, contact_replies: reply ? [...m.contact_replies, reply] : m.contact_replies }
            : m)));
        setReplyingId(null);
        setNotice(`✓ Reply sent to ${message.email}`);
    };

    const remove = async (message: ContactMessage) => {
        if (!window.confirm(`Delete the message from ${message.name}? This cannot be undone.`)) return;
        const { error: deleteError } = await supabase!.from('contact_messages').delete().eq('id', message.id);
        if (deleteError) return setError(deleteError.message);
        setMessages((all) => all.filter((m) => m.id !== message.id));
    };

    const exportCsv = () => {
        const blob = new Blob([toCsv(messages)], { type: 'text/csv;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `contact-messages-${new Date().toISOString().slice(0, 10)}.csv`;
        link.click();
        URL.revokeObjectURL(link.href);
    };

    return (
        <div className="space-y-8">
            <TerminalCard command="whoami">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="text-gray-300">{email}</p>
                    <div className="flex flex-wrap gap-2">
                        <button type="button" onClick={load} disabled={loading} className={buttonClass}>
                            <FontAwesomeIcon icon={faArrowsRotate} className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                            Refresh
                        </button>
                        <button type="button" onClick={exportCsv} disabled={messages.length === 0} className={buttonClass}>
                            <FontAwesomeIcon icon={faFileCsv} className="w-3.5 h-3.5" />
                            Export CSV
                        </button>
                        <button type="button" onClick={() => supabase!.auth.signOut()} className={buttonClass}>
                            <FontAwesomeIcon icon={faRightFromBracket} className="w-3.5 h-3.5" />
                            Log out
                        </button>
                    </div>
                </div>
            </TerminalCard>

            <div className="grid grid-cols-3 gap-4">
                {[
                    { label: 'total', value: stats.total },
                    { label: 'unread', value: stats.unread },
                    { label: 'this week', value: stats.thisWeek },
                ].map((stat) => (
                    <div key={stat.label} className="bg-[#0d0e0e] border border-gray-700 rounded-lg p-4 md:p-6">
                        <p className="text-3xl font-bold text-green-400">{stat.value}</p>
                        <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            <TerminalCard command="ls ./inbox --sort=newest">
                {error && <p className="text-red-400 text-sm mb-4">✗ {error}</p>}
                {!loading && messages.length === 0 && <p className="text-gray-500">No messages yet.</p>}

                <ul className="divide-y divide-gray-800">
                    {messages.map((message) => {
                        const expanded = expandedId === message.id;
                        return (
                            <li key={message.id} className="py-3">
                                <button
                                    type="button"
                                    onClick={() => toggleExpanded(message)}
                                    aria-expanded={expanded}
                                    className="w-full text-left flex items-start gap-3"
                                >
                                    <span
                                        aria-label={message.read_at ? 'Read' : 'Unread'}
                                        className={`mt-2 w-2 h-2 rounded-full shrink-0 ${message.read_at ? 'bg-gray-700' : 'bg-green-400'}`}
                                    />
                                    <span className="flex-1 min-w-0">
                                        <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                                            <span className={message.read_at ? 'text-gray-300' : 'text-white font-semibold'}>
                                                {message.name} <span className="text-gray-500 font-normal text-sm">&lt;{message.email}&gt;</span>
                                                {message.replied_at && (
                                                    <span className="ml-2 text-xs font-normal text-green-400 border border-green-800 rounded px-1.5 py-0.5">replied</span>
                                                )}
                                            </span>
                                            <span className="text-xs text-gray-500">{formatDate(message.created_at)}</span>
                                        </span>
                                        {!expanded && <span className="block text-sm text-gray-500 truncate mt-1">{message.message}</span>}
                                    </span>
                                </button>

                                {expanded && (
                                    <div className="ml-5 mt-3 space-y-4">
                                        <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{message.message}</p>

                                        {message.contact_replies.map((reply) => (
                                            <div key={reply.id} className="border-l-2 border-green-800 pl-4">
                                                <p className="text-xs text-gray-500 mb-1">
                                                    <span className="text-green-400">↳ you replied</span> · {formatDate(reply.created_at)} · {reply.subject}
                                                </p>
                                                <p className="text-gray-400 text-sm whitespace-pre-wrap leading-relaxed">{reply.body}</p>
                                            </div>
                                        ))}

                                        {replyingId === message.id ? (
                                            <ReplyForm
                                                message={message}
                                                onSent={(reply, repliedAt) => handleReplySent(message, reply, repliedAt)}
                                                onCancel={() => setReplyingId(null)}
                                            />
                                        ) : notice && (
                                            <p aria-live="polite" className="text-green-400 text-sm">{notice}</p>
                                        )}

                                        <div className="flex flex-wrap gap-2">
                                            <button
                                                type="button"
                                                onClick={() => { setReplyingId(message.id); setNotice(''); }}
                                                disabled={replyingId === message.id}
                                                className={buttonClass}
                                            >
                                                <FontAwesomeIcon icon={faReply} className="w-3.5 h-3.5" />
                                                Reply
                                            </button>
                                            <button type="button" onClick={() => setRead(message, !message.read_at)} className={buttonClass}>
                                                <FontAwesomeIcon icon={message.read_at ? faEnvelope : faEnvelopeOpen} className="w-3.5 h-3.5" />
                                                Mark {message.read_at ? 'unread' : 'read'}
                                            </button>
                                            <button type="button" onClick={() => remove(message)} className={`${buttonClass} hover:border-red-500 hover:text-red-400`}>
                                                <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </TerminalCard>
        </div>
    );
}

export default function AdminPage() {
    const [session, setSession] = useState<Session | null>(null);
    const [checking, setChecking] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        if (!supabase) return;
        supabase.auth.getSession().then(({ data }) => setSession(data.session));
        const { data } = supabase.auth.onAuthStateChange((_event, newSession) => setSession(newSession));
        return () => data.subscription.unsubscribe();
    }, []);

    // Ask the database whether this account is an admin (the same check the RLS policies use)
    useEffect(() => {
        if (!supabase) return;
        if (!session) {
            setIsAdmin(false);
            setChecking(false);
            return;
        }
        setChecking(true);
        supabase.rpc('is_admin').then(({ data }) => {
            setIsAdmin(data === true);
            setChecking(false);
        });
    }, [session]);

    const meta = (
        <>
            <title>Admin | AG Kotu</title>
            <meta name="robots" content="noindex, nofollow" />
        </>
    );

    if (supabase && session && isAdmin && !checking) {
        return (
            <div className="min-h-screen text-white font-mono w-full bg-black px-6 pt-24 pb-16">
                {meta}
                <div className="max-w-5xl mx-auto">
                    <Inbox email={session.user.email ?? ''} />
                </div>
            </div>
        );
    }

    let content;
    if (!supabase) {
        content = (
            <TerminalCard command="sudo admin">
                <p className="text-red-400">Supabase is not configured for this build.</p>
            </TerminalCard>
        );
    } else if (checking) {
        content = <p className="text-gray-400 text-center">$ authenticating...</p>;
    } else if (!session) {
        content = <LoginForm />;
    } else {
        content = (
            <TerminalCard command="sudo admin">
                <p className="text-red-400 mb-4">{session.user.email} is not in the sudoers file. This incident will be reported.</p>
                <button type="button" onClick={() => supabase!.auth.signOut()} className={buttonClass}>
                    <FontAwesomeIcon icon={faRightFromBracket} className="w-3.5 h-3.5" />
                    Log out
                </button>
            </TerminalCard>
        );
    }

    // Login and access screens: centred card over the same glitch background as the homepage hero
    return (
        <section className="relative min-h-screen text-white font-mono w-full overflow-hidden">
            {meta}
            <div className="absolute inset-0 z-0">
                <LetterGlitch
                    glitchSpeed={50}
                    centerVignette={true}
                    outerVignette={true}
                    smooth={true}
                    glitchColors={['#2b4539', '#61dca3', '#61b3dc']}
                    characters={'SUDO!ADMIN@ROOT#$&*()-_+=/[]{};:<>.,0123456789'}
                />
            </div>
            <div className="relative z-10 min-h-screen flex items-center justify-center px-6 pt-16">
                <div className="w-full max-w-md shadow-2xl shadow-black">{content}</div>
            </div>
        </section>
    );
}

'use client'

import { useState } from "react"

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
    const [status, setStatus] = useState<Status>('idle');
    const [error, setError] = useState('');

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setStatus('sending');
        setError('');

        const form = event.currentTarget;
        const data = Object.fromEntries(new FormData(form));

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            const result = await response.json();
            if(!response.ok) throw new Error(result.error ?? 'Something went wrong.');
            setStatus('sent');
            form.reset();
        } catch(e) {
            setError(e instanceof Error ? e.message: 'Something went wrong.');
            setStatus('error');
        }
    }

    if (status === 'sent') {
        return (
            <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-green-800">
                <p className="text-lg font-semibold">Thanks, your message has been sent.</p>
                <p className="mt-2">We will get back to you soon.</p>
            </div>
        );
    }

    const inputClass = 
        'mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100';
    
    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <input id="name" name="name" required maxLength={100} className={inputClass} />
            </div>
             <div>
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input id="email" name="email" type="email" required className={inputClass} />
            </div>
             <div>
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea id="message" name="message" required minLength={10} maxLength={2000} rows={5} className={inputClass} />
            </div>

            {/* Honeypot: hidden from people, filled in by spam bots */}
            <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            {status === 'error' && <p className="text-sm text-red-600">{error}</p>}

            <button
                type="submit"
                disabled={status === 'sending'}
                className="rounded-lg bg-indigo-700 px-6 py-3 font-semibold text-white hover:bg-indigo-800 disabled:opacity-60"
            >
                {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
        </form>
    )
}
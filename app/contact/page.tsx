import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
    title: 'Contact | Lumen Digital Studio',
    description: 'Tell us about your project and we will get back to you.',
};

export default function ContactPage() {
    return (
        <main className="mx-auto w-full max-w-2xl px-6 py-20">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-700">Contact</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">Start a project</h1>
            <p className="mt-4 text-lg text-slate-600">
            Tell us what you are building and we will get back to you within one business day.
            </p>
            <div className="mt-10">
                <ContactForm />
            </div>
        </main>
    )
}
export default function SiteFooter() {
    return (
        <footer className="mt-auto border-t border-slate-200 bg-white">
            <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-slate-500">
                 © {new Date().getFullYear()} Lumen Digital Studio. All rights reserved.
            </div>
        </footer>
    );
}
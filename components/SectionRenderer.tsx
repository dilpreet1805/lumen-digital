import type { Section } from "@/lib/types";

export default function SectionRenderer( { section }: { section: Section }) {
    switch(section.__typename) {
        case 'HeroRecord': {
            const img = section.image?.responsiveImage;
            return (
                <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-slate-950">
                    {img && (
                        <img 
                            src={img.src}
                            srcSet={img.srcSet}
                            sizes="100vw"
                            width={img.width}
                            height={img.height}
                            alt={img.alt?? ''}
                            fetchPriority="high"
                            className="absolute inset-0 -z-10 h-full w-full object-cover"
                        />
                    )}
                    {/* Dark fade on the left so the text stays readable */}
                    <div 
                        className="absolute inset-0 -z-10"
                        style={{ background: 'linear-gradient(to right, rgb(2 6 23) 0%, rgb(2 6 23 / 0.7) 45%, transparent 100%)' }}
                    />
                    <div className="mx-auto w-full max-w-6xl px-6">
                        <div className="max-w-xl">
                        <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">{section.heading}</h1>
                        <p className="mt-6 text-lg leading-relaxed text-slate-300">{section.subheading}</p>
                        </div>
                    </div>
                </section>
            );
        }
        
        case 'FeatureGridRecord':
            return (
                <section className="mx-auto max-w-6xl px-6 py-20">
                    <h2 className="text-3xl font-bold tracking-tight">{section.title}</h2>
                    <div className="mt-10 grid gap-6 md:grid-cols-3">
                        {section.features.map((feature) => (
                            <div key={feature.id} className="rounded-2xl border border-slate-200 p-6 shadow-sm">
                                <h3 className="text-lg font-semibold text-indigo-700">{feature.title}</h3>
                                <p  className="mt-3 leading-relaxed text-slate-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            );

        case 'CtaRecord':
            return(
                <section className="mx-auto max-w-6xl px-6 pb-20">
                        <div className="rounded-3xl bg-indigo-700 px-8 py-14 text-center">
                        <p className="text-2xl font-semibold text-white md:text-3xl">{section.text}</p>
                        <a
                            href={section.buttonLink}
                            className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50"
                            >
                            {section.buttonLabel}
                        </a>
                        </div>
                </section>
            );
        default:
            return null;
    }
}
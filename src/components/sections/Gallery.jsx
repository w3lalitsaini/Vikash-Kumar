import { Camera, Monitor } from 'lucide-react';
import { galleryConfig } from '../../config/gallery';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

export function Gallery() {
  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Profile & Workspace"
          title="Behind the Screens."
          description={galleryConfig.note}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {galleryConfig.items.map((item, idx) => {
            const colSpan = item.featured
              ? 'md:col-span-6 lg:col-span-5'
              : idx === 1
                ? 'md:col-span-6 lg:col-span-4'
                : 'md:col-span-6 lg:col-span-3';

            if (item.type === 'image') {
              return (
                <Reveal key={item.id} delay={idx * 0.05} className={colSpan}>
                  <figure className="group h-full flex flex-col rounded-2xl overflow-hidden bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                    <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--bg-surface)]">
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--accent)]">
                          {item.tag}
                        </span>
                        <h3 className="mt-1 text-base font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                        {item.caption}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            }

            return (
              <Reveal key={item.id} delay={idx * 0.05} className="md:col-span-6 lg:col-span-3">
                <div className="h-full min-h-[260px] flex flex-col justify-between p-6 rounded-2xl bg-[var(--bg-primary)] border border-dashed border-[var(--border-strong)]">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent)] mb-4">
                      {idx === 2 ? (
                        <Monitor className="w-5 h-5" />
                      ) : (
                        <Camera className="w-5 h-5" />
                      )}
                    </div>
                    <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--text-secondary)]">
                      {item.tag}
                    </span>
                    <h3 className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-[11px] font-mono-tabular text-[var(--accent)]">
                    {item.specs}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

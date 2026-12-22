import { galleryConfig } from '../../config/gallery';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

export function Gallery() {
  return (
    <section
      id="gallery"
      className="py-18 sm:py-26 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Profile"
          title="Behind the Screens."
          description={galleryConfig.note}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl">
          {galleryConfig.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <figure className="group h-full flex flex-col rounded-2xl overflow-hidden bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--bg-surface)]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="p-4 sm:p-5">
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

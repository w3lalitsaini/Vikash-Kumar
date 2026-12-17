import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Expertise } from '../components/sections/Expertise';
import { Markets } from '../components/sections/Markets';
import { Platform } from '../components/sections/Platform';
import { Performance } from '../components/sections/Performance';
import { Insights } from '../components/sections/Insights';
import { Journey } from '../components/sections/Journey';
import { Gallery } from '../components/sections/Gallery';
import { Testimonials } from '../components/sections/Testimonials';
import { SocialLinks } from '../components/sections/SocialLinks';
import { Contact } from '../components/sections/Contact';

export function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Expertise />
      <Markets />
      <Platform />
      <Performance />
      <Insights />
      <Journey />
      <Gallery />
      <Testimonials />
      <SocialLinks />
      <Contact />
    </main>
  );
}

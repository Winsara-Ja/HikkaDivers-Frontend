import { useLayoutEffect, useRef } from 'react';
import { mountStage } from '../stage.js';
import { useLanguage } from './i18n.jsx';
import SocialLinks from './SocialLinks.jsx';
import Hero from './sections/Hero.jsx';
import Intro from './sections/Intro.jsx';
import Underwater from './sections/Underwater.jsx';
import DiveRoutes from './sections/DiveRoutes.jsx';
import DiveExperiences from './sections/DiveExperiences.jsx';
import FirstDive from './sections/FirstDive.jsx';
import FAQ from './sections/FAQ.jsx';
import LocalTeam from './sections/LocalTeam.jsx';
import FieldNotes from './sections/FieldNotes.jsx';
import HomeContact from './sections/HomeContact.jsx';

export default function Home() {
  const storyRef = useRef(null);
  const animation = useRef(null);
  const { language } = useLanguage();
  useLayoutEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
    animation.current = mountStage(storyRef.current);
    return () => animation.current.dispose();
  }, []);
  useLayoutEffect(() => animation.current.refresh(), [language]);

  return (
    <main id="story" ref={storyRef}>
      <div className="stage">
        <Hero />
        <Intro />
        <Underwater />
        <DiveRoutes />
        <DiveExperiences />
        <FirstDive />
        <FAQ />
        <LocalTeam />
        <FieldNotes />
        <HomeContact />
      </div>
      <SocialLinks floating />
    </main>
  );
}

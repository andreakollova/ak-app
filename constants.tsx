import React, { useState } from 'react';
import { SectionContent, Language } from './types.ts';

export const GAME_CONFIG = {
  speed: 4,
  segmentSize: 12,
  gridSize: 20,
  colorSnake: '#a8a29e',
  colorFood: '#78716c',
  colorBackground: '#fafaf9',
};

// Local image paths for the user's files
export const PORTRAIT_URL = "./andrea-kollova.jpg";
export const HOCKEY_URL = "./andrea-kollova-hokej.jpg";

export const TRANSLATIONS = {
  en: {
    heroTitle: "I’m Andrea",
    heroSubtitle: "Full-Stack Developer",
    heroDesktop: "MOVE THE SNAKE TO EXPLORE",
    heroMobile: "TAP TO EXPLORE",
    menu: {
      about: "About",
      skills: "Skills",
      work: "Selected Work",
      experience: "Experience",
      contact: "Contact"
    }
  },
  sk: {
    heroTitle: "Som Andrea",
    heroSubtitle: "Full-Stack Developer",
    heroDesktop: "POHYBOM HADÍKA PRESKÚMAJ WEB",
    heroMobile: "KLIKNI PRE PRIESKUM",
    menu: {
      about: "O mne",
      skills: "Zručnosti",
      work: "Vybrané práce",
      experience: "Skúsenosti",
      contact: "Kontakt"
    }
  }
};

const AboutContent = ({ isEn, onZoomImage }: { isEn: boolean; onZoomImage?: (url: string) => void }) => {
  const [showFunFact, setShowFunFact] = useState(false);

  return (
    <div className="space-y-12 max-w-5xl">
      <div className="space-y-8">
        <p className="text-2xl md:text-3xl font-light leading-snug text-stone-950 dark:text-stone-100 transition-colors duration-500">
          {isEn 
            ? "I’m Andrea Kollová, a full-stack developer focused on building modern, clear, and scalable digital experiences."
            : "Som Andrea Kollová, full-stack developerka zameraná na vývoj moderných webových aplikácií."}
        </p>
        <p className="text-base md:text-lg font-light leading-relaxed text-stone-800 dark:text-stone-300 max-w-3xl transition-colors duration-500">
          {isEn
            ? "My approach to development is rooted in the belief that clean code is just as important as clean design. I strive to make every digital interaction feel intentional and seamless."
            : "Zameriam sa na tvorbu prehľadného a udržateľného kódu s dôrazom na architektúru a dlhodobú rozšíriteľnosť. Pri návrhu zohľadňujem celý životný cyklus riešenia - od konceptu až po jeho ďalší rozvoj."}
        </p>
      </div>

      <div className="pt-2">
        <button 
          onClick={() => setShowFunFact(!showFunFact)}
          className="text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-white text-[10px] tracking-[0.3em] uppercase flex items-center gap-4 transition-all duration-300 group"
        >
          <div className={`w-6 h-6 rounded-full border border-stone-300 dark:border-stone-800 flex items-center justify-center transition-all duration-500 group-hover:border-stone-950 dark:group-hover:border-stone-400 ${showFunFact ? 'rotate-180 bg-stone-950 dark:bg-stone-100 border-stone-950 dark:border-stone-100' : ''}`}>
             <div className={`w-1 h-1 rounded-full transition-colors duration-500 ${showFunFact ? 'bg-stone-50 dark:bg-stone-900' : 'bg-stone-400 dark:bg-stone-600 group-hover:bg-stone-50 dark:group-hover:bg-stone-400'}`} />
          </div>
          {isEn ? "View a fun fact" : "Malá zaujímavosť"}
        </button>
        
        <div className={`mt-8 overflow-hidden transition-all duration-1000 ease-in-out ${showFunFact ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-row gap-5 md:gap-8 items-center bg-stone-100/50 dark:bg-white/5 p-5 md:p-8 rounded-2xl border border-stone-200/50 dark:border-stone-800/20">
            <img 
              src={HOCKEY_URL} 
              alt="Andrea Kollová - National Hockey Team representation" 
              onClick={() => onZoomImage?.(HOCKEY_URL)}
              className="w-20 h-20 md:w-32 md:h-32 object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700 shadow-sm flex-shrink-0 cursor-zoom-in"
            />
            <div className="space-y-1 md:space-y-2">
              <span className="text-[10px] tracking-widest text-stone-600 dark:text-stone-500 uppercase font-medium hidden md:block">
                {isEn ? "ATHLETE BACKGROUND" : "Športové pozadie"}
              </span>
              <p className="text-sm md:text-base font-light text-stone-800 dark:text-stone-300 italic leading-relaxed transition-colors duration-500">
                {isEn 
                  ? "Beyond coding, I have a strong competitive drive. I represented Slovakia as part of the national hockey team during my studies." 
                  : "Okrem kódovania mám silného súťaživého ducha. Počas štúdia som reprezentovala Slovensko v národnom hokejovom tíme."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const getPortfolioSections = (lang: Language, onZoomImage?: (url: string) => void): SectionContent[] => {
  const isEn = lang === 'en';

  return [
    {
      id: 'about',
      title: isEn ? 'About' : 'O mne',
      type: 'about',
      content: <AboutContent isEn={isEn} onZoomImage={onZoomImage} />,
    },
    {
      id: 'skills',
      title: isEn ? 'Skills' : 'Zručnosti',
      type: 'skills',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-light">
          <div>
            <h3 className="text-stone-600 dark:text-stone-500 uppercase tracking-widest text-[10px] mb-6 font-medium">Frontend</h3>
            <ul className="space-y-3 text-lg text-stone-900 dark:text-stone-200">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-600"></span> React & Next.js</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-600"></span> TypeScript / JS</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-600"></span> Tailwind CSS</li>
            </ul>
          </div>
          <div>
            <h3 className="text-stone-600 dark:text-stone-500 uppercase tracking-widest text-[10px] mb-6 font-medium">
              {isEn ? "Backend & Tools" : "Backend a nástroje"}
            </h3>
            <ul className="space-y-3 text-lg text-stone-900 dark:text-stone-200">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-600"></span> Node.js / Python</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-600"></span> PostgreSQL / SQL</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-600"></span> DBeaver & Git</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'work',
      title: isEn ? 'Selected Work' : 'Vybrané práce',
      type: 'work',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center justify-items-center grayscale opacity-60 dark:invert dark:opacity-85">
          <div className="p-4 hover:opacity-100 transition-opacity">
            <img src="https://antiksolar.sk/cdn/shop/files/4324234_310x.png?v=1762264841" alt="Antik Solar" className="h-14 object-contain" />
          </div>
          <div className="p-4 hover:opacity-100 transition-opacity">
            <img src="https://cdn.shopify.com/s/files/1/0804/4226/1839/files/54325342.png?v=1764569599" alt="Drixton Studio" className="h-10 object-contain" />
          </div>
          <div className="p-4 hover:opacity-100 transition-opacity">
            <img src="https://sportqo.com/assets/brand_logo-93a425fd.png" alt="Sportqo" className="h-8 object-contain" />
          </div>
        </div>
      ),
    },
    {
      id: 'experience',
      title: isEn ? 'Experience' : 'Skúsenosti',
      type: 'experience',
      content: (
        <div className="relative ml-2">
          <div className="absolute left-[4.5px] top-1.5 bottom-1.5 w-[1px] bg-stone-300 dark:bg-stone-800 transition-colors duration-500" />
          
          {[
            { date: '2022 — PRESENT', role: 'Full Stack Developer', company: 'ANTIK Telecom' },
            { date: '2019 — PRESENT', role: 'Full Stack Developer', company: 'DRIXTON Studio' },
            { date: '2017 — 2019', role: 'Junior Developer', company: 'Freelance' }
          ].map((item, i) => (
            <div key={i} className="relative pl-10 mb-14 last:mb-0 group">
              <div className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full bg-stone-50 dark:bg-darkBg transition-all duration-300 border-[1.5px] border-stone-300 dark:border-stone-800 group-hover:bg-stone-950 dark:group-hover:bg-white group-hover:border-stone-950 dark:group-hover:border-white ring-4 ring-stone-50 dark:ring-darkBg" />
              <div className="space-y-1">
                <span className="text-[10px] text-stone-600 dark:text-stone-500 tracking-[0.2em] font-medium uppercase">{item.date}</span>
                <h3 className="text-xl font-medium text-stone-950 dark:text-white leading-none transition-colors duration-500">{item.role}</h3>
                <p className="text-stone-700 dark:text-stone-400 font-light transition-colors duration-500">{item.company}</p>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'contact',
      title: isEn ? 'Contact' : 'Kontakt',
      type: 'contact',
      content: (
        <div className="space-y-10">
          <p className="text-3xl md:text-5xl font-light text-stone-950 dark:text-white tracking-tight leading-none transition-colors duration-500">
            {isEn ? "Let’s work together." : "Poďme spolupracovať."}
          </p>
          <div className="flex flex-col space-y-6 items-start">
            <a href="mailto:ahoj@andreakollova.sk" className="text-xl md:text-2xl text-stone-800 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white transition-all duration-300 border-b border-stone-300 dark:border-stone-800 hover:border-stone-950 dark:hover:border-white pb-2">
              ahoj@andreakollova.sk
            </a>
            <div className="flex items-center gap-3">
               <span className="relative flex h-2 w-2">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
               </span>
              <span className="text-stone-600 dark:text-stone-500 uppercase text-[10px] tracking-[0.2em] font-medium transition-colors duration-500">
                {isEn ? "Available for work" : "K dispozícii pre prácu"}
              </span>
            </div>
          </div>
        </div>
      ),
    }
  ];
};
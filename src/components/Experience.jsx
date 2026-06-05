import { useRef, useEffect } from 'react';
import { gsap } from '../utils/gsap';

const experiences = [
  {
    company: 'Future Desk',
    role: 'Software Developer',
    duration: 'Jan 2026 – Present',
    location: 'Agra, UP, India',
    isCurrent: true,
    color: 'purple',
    points: [
      'Developed and deployed Android & iOS applications using Flutter, managing the full app lifecycle from development to Play Store/App Store release.',
      'Integrated Firebase (Auth, Firestore, FCM) and REST APIs to build real-time, scalable features.',
      'Implemented clean architecture (MVC/BLoC), optimized performance, and handled bug fixing for production apps.',
    ],
  },
  {
    company: 'Techno Particles',
    role: 'Software Developer Intern',
    duration: 'July 2025 – December 2025',
    location: 'Agra, UP, India',
    isCurrent: false,
    color: 'cyan',
    points: [
      'Flutter Developer Intern with 6 months hands-on experience building responsive apps using Firebase, APIs, and BLoC/MVC architecture.',
      'Hands-on experience in authentication flows, real-time data sync, media uploads, and AdMob ad integration.',
    ],
  },
];

export default function Experience() {
  const secRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const trig = { trigger: secRef.current, start: 'top 70%' };

      /* Header */
      gsap.from(['.ex-label', '.ex-title'], {
        y: 35, opacity: 0, duration: 0.75, stagger: 0.15, ease: 'power3.out',
        immediateRender: false, scrollTrigger: trig,
      });

      /* Timeline line — scaleY draw */
      gsap.from('.ex-line', {
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 1.6,
        ease: 'power2.inOut',
        immediateRender: false, scrollTrigger: trig,
      });

      /* Timeline dots bounce in */
      gsap.from('.ex-dot', {
        scale: 0,
        duration: 0.5,
        stagger: 0.3,
        ease: 'back.out(2.5)',
        immediateRender: false, scrollTrigger: trig,
        delay: 0.3,
      });

      /* Cards slide from right */
      gsap.from('.ex-card', {
        x: 80,
        opacity: 0,
        duration: 0.75,
        stagger: 0.22,
        ease: 'power3.out',
        immediateRender: false, scrollTrigger: trig,
        delay: 0.2,
      });

      /* Bullet points stagger within each card */
      gsap.utils.toArray('.ex-card').forEach((card) => {
        gsap.from(card.querySelectorAll('.ex-bullet'), {
          x: 20, opacity: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out',
          immediateRender: false, scrollTrigger: { trigger: card, start: 'top 78%' },
        });
      });
    }, secRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={secRef} className="py-28 bg-[#0a0a0f] relative overflow-hidden">
      <div className="absolute right-0 top-1/2 w-72 h-72 bg-purple-700/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="ex-label inline-block text-purple-400 text-xs font-bold tracking-[0.2em] uppercase">Career</span>
          <h2 className="ex-title text-4xl sm:text-5xl font-extrabold text-white mt-3">
            Work{' '}
            <span className="bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated vertical line */}
          <div className="ex-line absolute left-6 top-6 bottom-6 w-px bg-linear-to-b from-purple-500 via-cyan-500/50 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <div key={i} className="flex gap-8 group">
                {/* Dot */}
                <div className="relative shrink-0 z-10">
                  <div
                    className={`ex-dot w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                      exp.color === 'purple'
                        ? 'border-purple-500 bg-purple-500/10'
                        : 'border-cyan-500 bg-cyan-500/10'
                    }`}
                  >
                    <svg
                      className={`w-5 h-5 ${exp.color === 'purple' ? 'text-purple-400' : 'text-cyan-400'}`}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  {exp.isCurrent && (
                    <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-400" />
                    </span>
                  )}
                </div>

                {/* Card */}
                <div
                  className={`ex-card flex-1 bg-[#0f0f1a] border rounded-2xl p-6 mb-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${
                    exp.color === 'purple'
                      ? 'border-purple-500/15 hover:border-purple-500/35 hover:shadow-purple-500/5'
                      : 'border-cyan-500/15 hover:border-cyan-500/35 hover:shadow-cyan-500/5'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                      <p className={`text-sm font-semibold mt-0.5 ${exp.color === 'purple' ? 'text-purple-400' : 'text-cyan-400'}`}>
                        {exp.role}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                        exp.isCurrent
                          ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                          : 'bg-gray-500/10 text-gray-400 border border-gray-500/20'
                      }`}>
                        {exp.isCurrent && <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />}
                        {exp.duration}
                      </span>
                      <p className="text-gray-600 text-xs mt-1.5">{exp.location}</p>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.points.map((point, j) => (
                      <li key={j} className="ex-bullet flex gap-3 text-sm text-gray-400 leading-relaxed">
                        <span className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${exp.color === 'purple' ? 'bg-purple-400' : 'bg-cyan-400'}`} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

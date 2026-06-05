import { useRef, useEffect } from 'react';
import { gsap } from '../utils/gsap';

const stats = [
  { num: 1,  suffix: '+', label: 'Years Experience', icon: '⚡' },
  { num: 5,  suffix: '+', label: 'Apps Deployed',    icon: '🚀' },
  { num: 2,  suffix: '',  label: 'Live Productions', icon: '🌐' },
  { num: 10, suffix: '+', label: 'Technologies',     icon: '🛠️' },
];

const tags = ['Flutter', 'Dart', 'Firebase', 'BLoC', 'MVC', 'REST APIs', 'GitHub Actions', 'Play Store', 'App Store'];

export default function About() {
  const secRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = { trigger: secRef.current, start: 'top 72%' };

      /* Section header */
      gsap.from(['.ab-label', '.ab-title'], {
        y: 35, opacity: 0, duration: 0.75, stagger: 0.15, ease: 'power3.out',
        immediateRender: false, scrollTrigger: st,
      });

      /* Image reveal — clip-path wipe from left */
      gsap.from('.ab-img', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 1.3,
        ease: 'power3.inOut',
        immediateRender: false, scrollTrigger: { trigger: '.ab-img', start: 'top 75%' },
      });
      gsap.from('.ab-img-tag', {
        y: 25, opacity: 0, scale: 0.85, duration: 0.6, ease: 'back.out(1.8)',
        immediateRender: false, scrollTrigger: { trigger: '.ab-img', start: 'top 65%' },
      });

      /* Text paragraphs */
      gsap.from('.ab-p', {
        y: 30, opacity: 0, duration: 0.65, stagger: 0.18, ease: 'power2.out',
        immediateRender: false, scrollTrigger: { trigger: '.ab-text', start: 'top 75%' },
      });

      /* Skill tags */
      gsap.from('.ab-tag', {
        scale: 0, opacity: 0, duration: 0.35, stagger: 0.045, ease: 'back.out(2)',
        immediateRender: false, scrollTrigger: { trigger: '.ab-tags', start: 'top 80%' },
      });

      /* Stat cards */
      gsap.from('.ab-stat', {
        y: 45, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.6)',
        immediateRender: false, scrollTrigger: { trigger: '.ab-stats', start: 'top 82%' },
      });

      /* Number counter — runs when each card enters view */
      gsap.utils.toArray('.ab-num').forEach((el) => {
        const end = parseInt(el.dataset.value, 10);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration: 2.2,
          ease: 'power2.out',
          onUpdate() { el.textContent = Math.round(obj.val); },
          immediateRender: false, scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });
    }, secRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={secRef} className="py-28 bg-[#0a0a0f] relative overflow-hidden">
      <div className="absolute right-0 top-0 w-80 h-80 bg-purple-600/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="ab-label inline-block text-purple-400 text-xs font-bold tracking-[0.2em] uppercase">About Me</span>
          <h2 className="ab-title text-4xl sm:text-5xl font-extrabold text-white mt-3">
            Passionate{' '}
            <span className="bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Flutter Developer
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative flex justify-center">
            <div className="relative w-72 h-80 sm:w-80 sm:h-96">
              <div className="absolute inset-0 bg-linear-to-br from-purple-600/25 to-cyan-500/15 rounded-3xl rotate-3 scale-105" />
              <img
                src="https://picsum.photos/seed/yatendra-about/500/600"
                alt="Yatendra at work"
                className="ab-img relative w-full h-full object-cover rounded-3xl border border-purple-500/20"
                style={{ clipPath: 'inset(0 0% 0 0)' }}
              />
              <div className="ab-img-tag absolute -bottom-4 -right-4 bg-[#111127] border border-purple-500/20 rounded-2xl px-4 py-3 shadow-2xl">
                <p className="text-purple-400 text-xs font-semibold">Currently at</p>
                <p className="text-white font-bold text-sm">Future Desk</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="ab-text">
            <p className="ab-p text-gray-400 leading-relaxed mb-5 text-[15px]">
              I'm a Flutter developer based in{' '}
              <span className="text-purple-400 font-medium">Agra, Uttar Pradesh</span>, passionate
              about building elegant, high-performance mobile applications. I currently work as a
              Software Developer at{' '}
              <span className="text-purple-400 font-medium">Future Desk</span>, managing the full
              lifecycle of Android &amp; iOS apps from development to store release.
            </p>
            <p className="ab-p text-gray-500 leading-relaxed mb-8 text-sm">
              My core strengths lie in clean architecture patterns like BLoC and MVC, Firebase ecosystem
              integration (Auth, Firestore, FCM), REST API development, and CI/CD automation with GitHub
              Actions. I'm a final-year BCA student combining academic knowledge with real-world production
              experience.
            </p>

            {/* Tags */}
            <div className="ab-tags flex flex-wrap gap-2 mb-10">
              {tags.map((t) => (
                <span key={t} className="ab-tag px-3 py-1.5 bg-purple-500/8 border border-purple-500/15 text-purple-300 text-xs font-medium rounded-full">
                  {t}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="ab-stats grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <div key={i} className="ab-stat bg-[#0f0f1a] border border-purple-500/10 hover:border-purple-500/25 rounded-2xl p-4 text-center transition-colors duration-300">
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <div className="text-3xl font-extrabold text-white mb-1 flex items-baseline justify-center gap-0.5">
                    <span className="ab-num" data-value={s.num}>0</span>
                    <span className="text-purple-400 text-2xl">{s.suffix}</span>
                  </div>
                  <div className="text-gray-500 text-xs">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

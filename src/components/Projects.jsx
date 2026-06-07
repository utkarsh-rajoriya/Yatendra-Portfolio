import { useRef, useEffect } from 'react';
import { gsap } from '../utils/gsap';

const projects = [
  {
    title: 'Find Ride',
    subtitle: 'Ride-Booking Android App',
    description:
      'A production Android application that lets users find nearby rides in real-time using Google Maps. Features AdMob monetization, CI/CD automated deployment, and BLoC-driven architecture.',
    image: '/assets/FindRide.png',
    tags: ['Flutter', 'BLoC', 'MVC', 'Google Maps API', 'Firebase', 'AdMob', 'GitHub Actions'],
    highlights: [
      'Real-time ride discovery within custom radius via Firestore snapshot listeners',
      'Google Maps API with latitude & longitude for precise location',
      'AdMob rewarded ads integration for in-app monetization',
      'CI/CD pipeline via GitHub Actions for automated Play Store deployments',
    ],
    liveLink: 'https://play.google.com/store/apps/details?id=com.user.bookyourride',
    liveLabel: 'Play Store',
    platform: 'Android',
    color: 'purple',
  },
  {
    title: 'Thanks Mam',
    subtitle: 'Beauty & Wellness Service Platform · Google Play',
    description:
      'Developed and deployed two Flutter apps (Customer & Provider) on Google Play. A full-service booking platform covering Nail Art, Tattoo, Skincare, Haircare, and Salon Services — with real-time notifications, location-based discovery, and secure OTP auth via Firebase.',
    image: '/assets/ThanksMam.png',
    tags: ['Flutter', 'Dart', 'Firebase FCM', 'Firebase Auth', 'Google Maps', 'Dio', 'BLoC', 'Cubit', 'MVC', 'GitHub Actions', 'REST APIs'],
    highlights: [
      'Customer App & Provider App both published on Google Play Store',
      'Firebase Auth OTP + FCM push notifications for real-time customer-provider communication',
      'Google Maps integration for service discovery and provider navigation',
      'BLoC/Cubit state management with MVC architecture and Dio REST API integration',
    ],
    liveLink: 'https://play.google.com/store/apps/details?id=com.userapp.thanksmam',
    liveLabel: 'Play Store',
    platform: 'Android',
    color: 'cyan',
  },
];

export default function Projects() {
  const secRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Header */
      gsap.from(['.pj-label', '.pj-title', '.pj-desc'], {
        y: 35, opacity: 0, duration: 0.75, stagger: 0.14, ease: 'power3.out',
        immediateRender: false, scrollTrigger: { trigger: secRef.current, start: 'top 72%' },
      });

      /* Card 1 — slide from left */
      gsap.from('.pj-card-0', {
        x: -90, opacity: 0, duration: 0.9, ease: 'power3.out',
        immediateRender: false, scrollTrigger: { trigger: '.pj-grid', start: 'top 75%' },
      });

      /* Card 2 — slide from right */
      gsap.from('.pj-card-1', {
        x: 90, opacity: 0, duration: 0.9, ease: 'power3.out',
        immediateRender: false, scrollTrigger: { trigger: '.pj-grid', start: 'top 75%' },
        delay: 0.1,
      });

      /* Highlights stagger per card */
      gsap.utils.toArray('.pj-card').forEach((card) => {
        gsap.from(card.querySelectorAll('.pj-hi'), {
          x: 18, opacity: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out',
          immediateRender: false, scrollTrigger: { trigger: card, start: 'top 72%' },
        });
        /* Tags scale in */
        gsap.from(card.querySelectorAll('.pj-tag'), {
          scale: 0, opacity: 0, duration: 0.3, stagger: 0.04, ease: 'back.out(2)',
          immediateRender: false, scrollTrigger: { trigger: card, start: 'top 68%' },
        });
      });

      /* Image zoom on card entrance */
      gsap.utils.toArray('.pj-img').forEach((img) => {
        gsap.from(img, {
          scale: 1.15, duration: 1.1, ease: 'power2.out',
          immediateRender: false, scrollTrigger: { trigger: img, start: 'top 80%' },
        });
      });
    }, secRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={secRef} className="py-20 bg-[#0d0d18] relative overflow-hidden">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-96 h-96 bg-violet-700/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="pj-label inline-block text-purple-400 text-xs font-bold tracking-[0.2em] uppercase">Portfolio</span>
          <h2 className="pj-title text-4xl sm:text-5xl font-extrabold text-white mt-3">
            Featured{' '}
            <span className="bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="pj-desc text-gray-500 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            Real-world applications built, deployed, and actively used in production.
          </p>
        </div>

        {/* Grid */}
        <div className="pj-grid grid grid-cols-1 xl:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <div
              key={i}
              className={`pj-card pj-card-${i} group bg-[#0f0f1a] border rounded-2xl overflow-hidden transition-all duration-400 hover:-translate-y-2 hover:shadow-2xl ${
                project.color === 'purple'
                  ? 'border-purple-500/15 hover:border-purple-500/40 hover:shadow-purple-500/8'
                  : 'border-cyan-500/15 hover:border-cyan-500/40 hover:shadow-cyan-500/8'
              }`}
            >
              {/* Screenshot */}
              <div className="relative overflow-hidden h-52">
                <img
                  src={project.image}
                  alt={project.title}
                  className="pj-img w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0f0f1a] via-[#0f0f1a]/20 to-transparent" />

                {/* Platform badge */}
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm ${
                  project.color === 'purple'
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                    : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                }`}>
                  {project.platform}
                </div>

                {/* Live badge */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-xs font-semibold text-green-300 backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  Live
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                  <p className={`text-sm font-semibold ${project.color === 'purple' ? 'text-purple-400' : 'text-cyan-400'}`}>
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-5">{project.description}</p>

                {/* Highlights */}
                <ul className="space-y-2 mb-5">
                  {project.highlights.map((h, j) => (
                    <li key={j} className="pj-hi flex gap-2.5 text-xs text-gray-400 leading-relaxed">
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${project.color === 'purple' ? 'bg-purple-400' : 'bg-cyan-400'}`} />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag, j) => (
                    <span key={j} className="pj-tag px-2.5 py-1 bg-white/4 text-gray-400 text-xs rounded-md border border-white/6 font-medium">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                    project.color === 'purple'
                      ? 'bg-purple-600 hover:bg-purple-500 text-white hover:shadow-purple-500/30'
                      : 'bg-cyan-600 hover:bg-cyan-500 text-white hover:shadow-cyan-500/30'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  {project.liveLabel}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

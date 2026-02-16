import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Briefcase, Users, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const baseUrl = import.meta.env.BASE_URL;
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [counters, setCounters] = useState({ years: 0, orgs: 0, skills: 0 });

  const stats = [
    { icon: Briefcase, value: 6, suffix: '+', label: 'Years Experience', key: 'years' },
    { icon: Users, value: 3, suffix: '', label: 'Organizations', key: 'orgs' },
    { icon: Code2, value: 40, suffix: '+', label: 'Core Technologies', key: 'skills' },
    { icon: Award, value: 100, suffix: '%', label: 'Ownership Mindset', key: 'success' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal animation
      gsap.fromTo(
        imageRef.current,
        { 
          opacity: 0, 
          x: -100,
          clipPath: 'circle(0% at 50% 50%)',
        },
        {
          opacity: 1,
          x: 0,
          clipPath: 'circle(100% at 50% 50%)',
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Content animation
      gsap.fromTo(
        contentRef.current?.children || [],
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Stats counter animation
      ScrollTrigger.create({
        trigger: statsRef.current,
        start: 'top 80%',
        onEnter: () => {
          const duration = 2000;
          const startTime = Date.now();
          
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            
            setCounters({
              years: Math.floor(6 * easeProgress),
              orgs: Math.floor(3 * easeProgress),
              skills: Math.floor(40 * easeProgress),
            });
            
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          animate();
        },
        once: true,
      });

      // Stats cards animation
      gsap.fromTo(
        statsRef.current?.children || [],
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Mouse tilt effect for image
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    gsap.to(imageRef.current, {
      rotateY: x * 10,
      rotateX: -y * 10,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!imageRef.current) return;
    gsap.to(imageRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  const counterValues: Record<string, number> = {
    years: counters.years,
    orgs: counters.orgs,
    skills: counters.skills,
    success: 100,
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            ref={imageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative group"
            style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
          >
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src={`${baseUrl}profile-professional.jpg`}
                alt="Varun Reddy"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/50 to-transparent" />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-[#d0ff59]/30 rounded-full" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#d0ff59]/10 rounded-full blur-2xl" />
            
            {/* Floating badge */}
            <div className="absolute bottom-6 right-6 glass rounded-2xl px-4 py-3 animate-float">
              <p className="text-[#d0ff59] font-bold text-lg">6+ Years</p>
              <p className="text-white/70 text-sm">Experience</p>
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef}>
            <p className="text-[#d0ff59] font-medium mb-4 tracking-wider uppercase text-sm">
              About Me
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Crafting Digital
              <span className="text-gradient"> Experiences</span>
            </h2>
            <div className="space-y-4 text-[#b0b0b0] text-lg leading-relaxed">
              <p>
                I'm a Software Engineer based in Atlanta, GA, with 6+ years of experience building
                scalable Java and Spring Boot systems in enterprise environments. I focus on backend
                architecture, API design, and full-stack delivery with Angular and React.
              </p>
              <p>
                At GE Vernova, I help modernize business-critical platforms by driving Java 8 to Java 17
                migrations, Spring Boot upgrades, and event-driven workflows using Kafka and AWS services.
                I work closely with architects, product teams, QA, and DevOps in Agile delivery cycles.
              </p>
              <p>
                I enjoy solving production-scale reliability and performance challenges, mentoring teammates,
                and applying clean architecture principles to build maintainable systems that ship faster.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:pvarunreddy19@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#d0ff59] text-black font-semibold rounded-full hover:bg-[#b8e650] transition-all duration-300 hover:scale-105"
              >
                Let's Talk
              </a>
              <a
                href="#experience"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-all duration-300"
              >
                View Experience
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-2xl p-6 text-center group hover:border-[#d0ff59]/30 transition-all duration-300"
            >
              <stat.icon className="w-8 h-8 text-[#d0ff59] mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-3xl sm:text-4xl font-bold text-white mb-1">
                {stat.key === 'success' ? stat.value : counterValues[stat.key]}
                {stat.suffix}
              </p>
              <p className="text-[#808080] text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

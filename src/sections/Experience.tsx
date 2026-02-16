import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const experiences = [
    {
      company: 'GE Vernova',
      role: 'Software Engineer',
      location: 'Atlanta, GA',
      period: 'Jan 2023 - Present',
      description: 'Designing and operating Java Spring Boot microservices for enterprise financial workflows, with a strong focus on modernization and reliability.',
      achievements: [
        'Migrated distributed services from Java 8 to Java 17 and upgraded Spring dependencies',
        'Implemented event-driven workflows with Kafka, SQS, and AWS S3 integrations',
        'Built low-latency service communication with REST and gRPC',
        'Integrated AI chatbot capabilities to accelerate data query workflows',
      ],
      technologies: ['Java 17', 'Spring Boot', 'Angular', 'AWS', 'Kafka', 'gRPC'],
      color: '#d0ff59',
    },
    {
      company: 'Northwest Missouri State University',
      role: 'Software Developer',
      location: 'Maryville, MO',
      period: 'May 2022 - Dec 2022',
      description: 'Built full-stack university applications and Spring Boot services for faculty operations and data workflows.',
      achievements: [
        'Developed Angular interfaces and reusable modules for department workflows',
        'Implemented Spring Boot REST APIs and service-oriented integrations',
        'Optimized SQL queries and schema usage for MySQL and Oracle',
        'Set up Jenkins CI/CD pipelines for frontend and backend releases',
      ],
      technologies: ['Angular', 'Spring Boot', 'Node.js', 'MySQL', 'Jenkins'],
      color: '#60a5fa',
    },
    {
      company: 'DXC Technology',
      role: 'Associate Application Developer',
      location: 'Hyderabad, India',
      period: 'Jul 2019 - Aug 2021',
      description: 'Delivered full-stack enterprise applications and migrated legacy systems toward modern Spring-based microservices.',
      achievements: [
        'Implemented Spring Framework and Hibernate-based backend services',
        'Built and deployed microservices with Docker and Kubernetes',
        'Added asynchronous processing with JMS and Kafka',
        'Contributed across SDLC phases including analysis, build, and deployment',
      ],
      technologies: ['Java', 'Spring Boot', 'AWS Lambda', 'Docker', 'React', 'JMS'],
      color: '#f472b6',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Horizontal scroll effect
      const cards = cardsRef.current;
      if (!cards) return;

      const totalWidth = cards.scrollWidth - window.innerWidth + 100;

      const horizontalAnimation = gsap.to(cards, {
        id: 'horizontal-scroll',
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Individual card animations
      const cardElements = cards.querySelectorAll('.experience-card');
      cardElements.forEach((card) => {
        gsap.fromTo(
          card,
          { 
            opacity: 0.5,
            scale: 0.9,
            rotateY: 15,
          },
          {
            opacity: 1,
            scale: 1,
            rotateY: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalAnimation,
              start: 'left 80%',
              end: 'left 20%',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative min-h-screen bg-[#0a0a0a] overflow-hidden"
    >
      {/* Section Header */}
      <div className="absolute top-8 left-8 z-10">
        <p className="text-[#d0ff59] font-medium mb-2 tracking-wider uppercase text-sm">
          Career Journey
        </p>
        <h2 className="text-4xl sm:text-5xl font-bold text-white">
          Work Experience
        </h2>
      </div>

      {/* Progress indicator */}
      <div className="absolute top-8 right-8 z-10 flex items-center gap-2">
        <span className="text-[#808080] text-sm">Scroll to explore</span>
        <ExternalLink className="w-4 h-4 text-[#d0ff59]" />
      </div>

      {/* Horizontal Scroll Container */}
      <div
        ref={containerRef}
        className="h-screen flex items-center"
      >
        <div
          ref={cardsRef}
          className="flex gap-8 pl-8 pt-24"
          style={{ width: 'fit-content' }}
        >
          {experiences.map((exp, index) => (
            <div
              key={exp.company}
              className="experience-card relative w-[85vw] sm:w-[70vw] lg:w-[50vw] flex-shrink-0"
              style={{ perspective: '1000px' }}
            >
              <div className="glass rounded-3xl p-8 lg:p-10 h-full border border-white/20 hover:border-[#d0ff59]/30 transition-all duration-500 group">
                {/* Card Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <div 
                      className="w-3 h-3 rounded-full mb-4"
                      style={{ backgroundColor: exp.color, boxShadow: `0 0 20px ${exp.color}` }}
                    />
                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 group-hover:text-[#d0ff59] transition-colors">
                      {exp.company}
                    </h3>
                    <p className="text-xl text-[#b0b0b0]">{exp.role}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-[#808080] text-sm mb-1">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-2 text-[#808080] text-sm">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-[#b0b0b0] text-lg leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Achievements */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Key Achievements</h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-3 text-[#b0b0b0]">
                        <span className="text-[#d0ff59] mt-1">→</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="bg-[#111] text-[#b0b0b0] border border-white/20 hover:border-[#d0ff59]/50 hover:text-[#d0ff59] transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Card Number */}
                <div className="absolute bottom-4 right-4 text-8xl font-bold text-white/5 select-none">
                  0{index + 1}
                </div>
              </div>
            </div>
          ))}

          {/* End Card */}
          <div className="experience-card w-[50vw] flex-shrink-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-[#d0ff59] text-lg mb-4">Ready for the next challenge?</p>
              <h3 className="text-4xl font-bold text-white mb-6">Let's Work Together</h3>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#d0ff59] text-black font-semibold rounded-full hover:bg-[#b8e650] transition-all duration-300 hover:scale-105"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Progress Bar */}
      <div className="absolute bottom-8 left-8 right-8 h-1 bg-white/10 rounded-full overflow-hidden">
        <div 
          className="h-full bg-[#d0ff59] rounded-full transition-all duration-100"
          style={{ width: '0%' }}
          id="scroll-progress"
        />
      </div>
    </section>
  );
};

export default Experience;

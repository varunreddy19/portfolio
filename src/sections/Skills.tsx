import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillCategories = [
    {
      name: 'Backend',
      skills: [
        { name: 'Java 17', level: 95 },
        { name: 'Spring Boot', level: 95 },
        { name: 'Microservices', level: 90 },
        { name: 'REST APIs', level: 95 },
        { name: 'gRPC', level: 80 },
        { name: 'GraphQL', level: 75 },
        { name: 'JPA/Hibernate', level: 90 },
        { name: 'Apache Kafka', level: 85 },
        { name: 'JMS', level: 80 },
      ],
    },
    {
      name: 'Frontend',
      skills: [
        { name: 'Angular', level: 90 },
        { name: 'React', level: 85 },
        { name: 'TypeScript', level: 90 },
        { name: 'JavaScript', level: 95 },
        { name: 'HTML5/CSS3', level: 95 },
        { name: 'Tailwind CSS', level: 85 },
      ],
    },
    {
      name: 'Cloud & DevOps',
      skills: [
        { name: 'AWS', level: 90 },
        { name: 'AWS Lambda', level: 85 },
        { name: 'Azure DevOps', level: 75 },
        { name: 'Docker', level: 85 },
        { name: 'Kubernetes', level: 80 },
        { name: 'Jenkins', level: 85 },
        { name: 'GitHub Actions', level: 80 },
        { name: 'Terraform', level: 75 },
      ],
    },
    {
      name: 'Databases',
      skills: [
        { name: 'PostgreSQL', level: 90 },
        { name: 'MySQL', level: 90 },
        { name: 'Oracle', level: 85 },
        { name: 'Cassandra', level: 80 },
        { name: 'Elasticsearch', level: 75 },
      ],
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Category cards animation
      const categories = sectionRef.current?.querySelectorAll('.skill-category');
      if (!categories) return;

      categories.forEach((category, index) => {
        gsap.fromTo(
          category,
          { 
            opacity: 0, 
            y: 50,
            scale: 0.95,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: category,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
            delay: index * 0.1,
          }
        );
      });

      // Skill tags stagger animation
      const skillTags = sectionRef.current?.querySelectorAll('.skill-tag');
      if (!skillTags) return;

      skillTags.forEach((tag, index) => {
        gsap.fromTo(
          tag,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: tag,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
            delay: index * 0.03,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Floating animation for skill cloud
  useEffect(() => {
    if (!cloudRef.current) return;

    const tags = cloudRef.current.querySelectorAll('.floating-tag');
    tags.forEach((tag, index) => {
      gsap.to(tag, {
        y: `+=${Math.sin(index) * 10}`,
        x: `+=${Math.cos(index) * 5}`,
        duration: 2 + Math.random() * 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });
  }, []);

  const allSkills = skillCategories.flatMap(cat => cat.skills.map(s => s.name));

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#d0ff59]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#d0ff59]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#d0ff59] font-medium mb-4 tracking-wider uppercase text-sm">
            Expertise
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-[#b0b0b0] text-lg max-w-2xl mx-auto">
            Enterprise-focused engineering toolkit built over 6+ years across backend,
            frontend, cloud, and DevOps.
          </p>
        </div>

        {/* Skills Cloud */}
        <div
          ref={cloudRef}
          className="flex flex-wrap justify-center gap-3 mb-20"
        >
          {allSkills.map((skill, index) => (
            <span
              key={skill}
              className={`floating-tag skill-tag px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-all duration-300 ${
                hoveredSkill === skill
                  ? 'bg-[#d0ff59] text-black scale-110'
                  : 'bg-[#111] text-[#b0b0b0] border border-white/20 hover:border-[#d0ff59]/50 hover:text-white'
              }`}
              onMouseEnter={() => setHoveredSkill(skill)}
              onMouseLeave={() => setHoveredSkill(null)}
              style={{
                animationDelay: `${index * 0.05}s`,
              }}
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.name}
              className="skill-category glass rounded-2xl p-6 border border-white/20 hover:border-[#d0ff59]/30 transition-all duration-500"
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#d0ff59] rounded-full" />
                {category.name}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[#b0b0b0] text-sm group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-[#808080] text-xs">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#d0ff59] to-[#a8cc47] rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 glass rounded-3xl p-8 lg:p-10 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Always Learning, Always Growing
          </h3>
          <p className="text-[#b0b0b0] max-w-2xl mx-auto mb-6">
            I continuously improve system design, delivery speed, and operational excellence
            by adopting practical tools that improve reliability at scale.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-[#d0ff59]/10 text-[#d0ff59] rounded-full text-sm">
              Currently exploring: GenAI for enterprise workflows
            </span>
            <span className="px-4 py-2 bg-[#d0ff59]/10 text-[#d0ff59] rounded-full text-sm">
              Next focus: Platform reliability engineering
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

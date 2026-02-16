import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const baseUrl = import.meta.env.BASE_URL;
  const sectionRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      title: 'Enterprise Settlement Platform Modernization',
      summary: 'Modernized financial settlement workflows with Spring Boot microservices and resilient AWS integrations.',
      problem: 'Legacy services and file-based integrations slowed delivery and incident recovery.',
      impact: 'Improved release velocity and operational resilience with event-driven processing and contract-first APIs.',
      image: `${baseUrl}project1.jpg`,
      technologies: ['Java 17', 'Spring Boot', 'Kafka', 'AWS S3', 'gRPC'],
      liveUrl: '#',
      githubUrl: 'https://github.com/varunreddy19',
      role: 'Lead Backend Engineer',
      featured: true,
    },
    {
      title: 'Adjunct Faculty Management System',
      summary: 'Built full-stack academic operations modules with Angular and Spring Boot.',
      problem: 'Manual workflows made workload tracking and reporting inconsistent across departments.',
      impact: 'Centralized faculty records and reporting through reusable APIs and dashboard components.',
      image: `${baseUrl}project2.jpg`,
      technologies: ['Angular', 'Spring Boot', 'Node.js', 'MySQL', 'Jenkins'],
      liveUrl: '#',
      githubUrl: 'https://github.com/varunreddy19',
      role: 'Full-Stack Developer',
      featured: false,
    },
    {
      title: 'Legacy Monolith to Microservices Migration',
      summary: 'Re-architected monolithic applications into distributed Spring microservices.',
      problem: 'Monolith architecture caused deployment bottlenecks and difficult scaling under peak load.',
      impact: 'Enabled independent deployments and better throughput using containerized microservices.',
      image: `${baseUrl}project1.jpg`,
      technologies: ['Java', 'Spring Boot', 'Docker', 'Kubernetes', 'REST API'],
      liveUrl: '#',
      githubUrl: 'https://github.com/varunreddy19',
      role: 'Application Developer',
      featured: false,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const projectCards = projectsRef.current?.querySelectorAll('.project-card');
      if (!projectCards) return;

      projectCards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { 
            opacity: 0, 
            y: 80,
            scale: 0.95,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
            delay: index * 0.1,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#d0ff59] font-medium mb-4 tracking-wider uppercase text-sm">
            Portfolio
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-[#b0b0b0] text-lg max-w-2xl mx-auto">
            Concise case studies that show what was built, why it mattered, and the outcome.
          </p>
        </div>

        {/* Projects Grid */}
        <div
          ref={projectsRef}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <div
              key={project.title}
              className={`project-card group relative ${
                project.featured ? 'md:col-span-2' : ''
              }`}
            >
              <div className="relative overflow-hidden rounded-3xl bg-[#111] border border-white/20 hover:border-[#d0ff59]/30 transition-all duration-500">
                {/* Image */}
                <div className={`relative overflow-hidden ${project.featured ? 'h-64 lg:h-80' : 'h-56'}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                  
                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-[#d0ff59] text-black text-sm font-semibold rounded-full">
                      Featured
                    </div>
                  )}

                  {/* Hover Actions */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    {project.githubUrl !== '#' && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full hover:bg-[#d0ff59] hover:text-black transition-all duration-300"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full hover:bg-[#d0ff59] hover:text-black transition-all duration-300"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="relative p-6 lg:p-8">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 className="text-xl lg:text-2xl font-bold text-white group-hover:text-[#d0ff59] transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-6 h-6 text-[#808080] group-hover:text-[#d0ff59] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>
                  
                  <p className="text-[#b0b0b0] mb-3 line-clamp-2">
                    {project.summary}
                  </p>

                  <div className="space-y-2 mb-6">
                    <p className="text-sm text-[#b0b0b0]">
                      <span className="font-semibold text-white">Role:</span> {project.role}
                    </p>
                    <p className="text-sm text-[#b0b0b0]">
                      <span className="font-semibold text-white">Problem:</span> {project.problem}
                    </p>
                    <p className="text-sm text-[#b0b0b0]">
                      <span className="font-semibold text-white">Impact:</span> {project.impact}
                    </p>
                  </div>

                  <div className="mb-6">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-[#0a0a0a] text-sm font-semibold text-white hover:bg-[#111111] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      View Code
                    </a>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-[#111] text-[#808080] border border-white/20 hover:border-[#d0ff59]/50 hover:text-[#d0ff59] transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#d0ff59]/5 to-transparent" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/varunreddy19"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white rounded-full hover:bg-white/10 transition-all duration-300 group"
          >
            <Github className="w-5 h-5" />
            View All Projects
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;

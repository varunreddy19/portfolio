import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, Linkedin, Github, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'pvarunreddy19@gmail.com', href: 'mailto:pvarunreddy19@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+1 660-528-5033', href: 'tel:+16605285033' },
    { icon: MapPin, label: 'Location', value: 'Atlanta, GA', href: '#' },
  ];

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/varun-reddy-78437616a/', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/varunreddy19', label: 'GitHub' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section animation
      gsap.fromTo(
        sectionRef.current?.querySelectorAll('.animate-in') || [],
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Reset after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-8"
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d0ff59]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in">
          <p className="text-[#d0ff59] font-medium mb-4 tracking-wider uppercase text-sm">
            Get In Touch
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Let's <span className="text-gradient">Work Together</span>
          </h2>
          <p className="text-[#b0b0b0] text-lg max-w-2xl mx-auto">
            Have a project in mind or want to discuss opportunities? 
            I'd love to hear from you. Let's create something amazing.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div className="animate-in">
            <h3 className="text-2xl font-bold text-white mb-8">
              Contact Information
            </h3>
            
            <div className="space-y-6 mb-10">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#111] flex items-center justify-center group-hover:bg-[#d0ff59]/10 transition-colors">
                    <item.icon className="w-5 h-5 text-[#d0ff59]" />
                  </div>
                  <div>
                    <p className="text-[#808080] text-sm">{item.label}</p>
                    <p className="text-white group-hover:text-[#d0ff59] transition-colors">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Follow Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-[#111] flex items-center justify-center hover:bg-[#d0ff59]/10 hover:scale-110 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-[#b0b0b0] hover:text-[#d0ff59]" />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Badge */}
            <div className="mt-10 glass rounded-2xl p-6 inline-flex items-center gap-4">
              <div className="relative">
                <div className="w-3 h-3 bg-[#d0ff59] rounded-full" />
                <div className="absolute inset-0 w-3 h-3 bg-[#d0ff59] rounded-full animate-ping" />
              </div>
              <div>
                <p className="text-white font-semibold">Available for work</p>
                <p className="text-[#808080] text-sm">Open to new opportunities</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-in">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass rounded-3xl p-8 lg:p-10"
            >
              <h3 className="text-2xl font-bold text-white mb-6">
                Send a Message
              </h3>

              <div className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-[#b0b0b0] mb-2 block">
                    Your Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-[#111] border-white/20 text-white placeholder:text-[#808080] focus:border-[#d0ff59] focus:ring-[#d0ff59]/20 rounded-xl h-12"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-[#b0b0b0] mb-2 block">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-[#111] border-white/20 text-white placeholder:text-[#808080] focus:border-[#d0ff59] focus:ring-[#d0ff59]/20 rounded-xl h-12"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-[#b0b0b0] mb-2 block">
                    Your Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="bg-[#111] border-white/20 text-white placeholder:text-[#808080] focus:border-[#d0ff59] focus:ring-[#d0ff59]/20 rounded-xl resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className={`w-full h-14 rounded-xl font-semibold text-lg transition-all duration-300 ${
                    isSubmitted
                      ? 'bg-green-500 hover:bg-green-500'
                      : 'bg-[#d0ff59] hover:bg-[#b8e650]'
                  } text-black`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : isSubmitted ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      Message Sent!
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      Send Message
                    </span>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

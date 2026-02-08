import { motion, useAnimation } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

interface TerminalLine {
  type: 'boot' | 'prompt' | 'output' | 'command';
  content: string;
  delay?: number;
}

const bootSequence: TerminalLine[] = [
  { type: 'boot', content: 'booting portfolio.os v2.0.26...', delay: 0 },
  { type: 'boot', content: 'loading mohamad salman credentials...', delay: 0.3 },
  { type: 'boot', content: 'mounting creative drive... [ok]', delay: 0.6 },
  { type: 'boot', content: 'initializing frontend frameworks... [ok]', delay: 0.9 },
  { type: 'boot', content: 'establishing coffee protocol... [ok]', delay: 1.2 },
  { type: 'boot', content: 'syncing github repositories... [ok]', delay: 1.5 },
  { type: 'boot', content: 'loading accomplishments database...', delay: 1.8 },
  { type: 'boot', content: 'system ready. welcome back, mohamad.', delay: 2.1 },
  { type: 'boot', content: '', delay: 2.4 },
];

interface Project {
  name: string;
  description: string;
  tech: string[];
  link?: string;
  details?: {
    overview: string;
    highlights: string[];
    github?: string;
    demo?: string;
  };
}

interface ContentData {
  introduction: string;
  introImages?: string[]; // Optional array of image paths
  experience: Array<{ role: string; company: string; period: string; }>;
  projects: Project[];
  stack: string[];
  connect: Array<{ platform: string; link: string; }>;
}

const content: ContentData = {
  introduction: "senior frontend engineer specializing in building exceptional digital experiences. passionate about crafting performant, accessible, and beautiful interfaces that users love.",
  introImages: [
    "/images/image2.jpg",
    "/images/image1.jpg",
    "/images/image3.jpg",
  ],
  experience: [
    { role: "senior frontend engineer", company: "tech startup", period: "2023-present" },
    { role: "fullstack developer", company: "digital agency", period: "2021-2023" },
    { role: "frontend developer", company: "saas company", period: "2019-2021" },
  ],
  projects: [
    {
      name: "realtime-collab",
      description: "collaborative workspace with live cursors and presence",
      tech: ["next.js", "websockets", "tailwind"],
      link: "#",
      details: {
        overview: "built a real-time collaborative workspace where multiple users can work together seamlessly. features include live cursor tracking, presence indicators, and instant synchronization.",
        highlights: [
          "implemented websocket connections for real-time updates",
          "designed custom cursor tracking system",
          "optimized for low latency (<50ms)",
          "supports 100+ concurrent users per room"
        ],
        github: "https://github.com",
        demo: "https://demo.example.com"
      }
    },
    {
      name: "design-system",
      description: "comprehensive component library with storybook",
      tech: ["react", "typescript", "radix-ui"],
      link: "#",
      details: {
        overview: "created a production-ready design system with 50+ accessible components. includes full documentation, interactive examples, and theming support.",
        highlights: [
          "built with accessibility (WCAG 2.1 AA) as priority",
          "full typescript support with type safety",
          "integrated storybook for component documentation",
          "used by 3 product teams across organization"
        ],
        github: "https://github.com"
      }
    },
    {
      name: "analytics-dashboard",
      description: "real-time data visualization platform",
      tech: ["react", "d3.js", "framer-motion"],
      link: "#",
      details: {
        overview: "designed and developed an analytics dashboard that processes and visualizes millions of data points in real-time with smooth animations and interactions.",
        highlights: [
          "custom d3.js charts with smooth transitions",
          "real-time data streaming and processing",
          "responsive design for all screen sizes",
          "performance optimized for large datasets"
        ],
        demo: "https://demo.example.com"
      }
    },
    {
      name: "ecommerce-platform",
      description: "headless commerce solution with stripe integration",
      tech: ["astro", "shopify", "tailwind"],
      link: "#",
      details: {
        overview: "built a modern headless ecommerce platform with seamless shopify integration. features server-side rendering for optimal performance and seo.",
        highlights: [
          "lightning-fast page loads with astro",
          "integrated stripe for secure payments",
          "custom shopify storefront api implementation",
          "achieved 98+ lighthouse performance score"
        ],
        github: "https://github.com",
        demo: "https://demo.example.com"
      }
    },
  ],
  stack: [
    "javascript", "typescript", "react", "next.js", "astro",
    "tailwind css", "framer motion", "node.js", "graphql", "postgresql"
  ],
  connect: [
    { platform: "github", link: "https://github.com" },
    { platform: "linkedin", link: "https://linkedin.com" },
    { platform: "twitter", link: "https://twitter.com" },
    { platform: "email", link: "mailto:hello@example.com" },
  ]
};

interface ExecutedCommand {
  id: string;
  command: string;
  section: string;
  timestamp: number;
  projectDetail?: string;
}

export default function Terminal() {
  const [bootComplete, setBootComplete] = useState(false);
  const [visibleLines, setVisibleLines] = useState<TerminalLine[]>([]);
  const [commandHistory, setCommandHistory] = useState<ExecutedCommand[]>([]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const latestCommandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timeoutIds: NodeJS.Timeout[] = [];
    
    bootSequence.forEach((line, index) => {
      const timeoutId = setTimeout(() => {
        setVisibleLines(prev => [...prev, line]);
        if (index === bootSequence.length - 1) {
          setTimeout(() => setBootComplete(true), 300);
        }
      }, (line.delay || 0) * 1000);
      timeoutIds.push(timeoutId);
    });

    return () => timeoutIds.forEach(id => clearTimeout(id));
  }, []);

  const executeCommand = (section: string, command: string, projectDetail?: string) => {
    const newCommand: ExecutedCommand = {
      id: Date.now().toString(),
      command,
      section,
      timestamp: Date.now(),
      projectDetail
    };
    
    setCommandHistory(prev => [...prev, newCommand]);
    
    // Auto-scroll to show the new content
    setTimeout(() => {
      if (latestCommandRef.current) {
        latestCommandRef.current.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start'
        });
      }
    }, 100);
  };

  const openProjectDetail = (projectName: string) => {
    executeCommand('project-detail', `cat projects/${projectName}/README.md`, projectName);
  };

  return (
    <div className="min-h-screen w-screen p-4 md:p-6">
      {/* Scanline Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent animate-scanline" />
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(255,255,255,0.01)_50%)] bg-[length:100%_4px]" />
      </div>

      {/* Terminal Window */}
      <div className="w-full h-full relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative bg-terminal-bg/80 backdrop-blur-3xl rounded-lg border border-white/10 shadow-2xl overflow-hidden h-[calc(100vh-2rem)] md:h-[calc(100vh-3rem)]"
        >
          {/* Window Controls */}
          <div className="flex items-center gap-2 px-6 py-4 bg-white/5 border-b border-white/10">
            <div className="w-3.5 h-3.5 rounded-full bg-apple-red" />
            <div className="w-3.5 h-3.5 rounded-full bg-apple-yellow" />
            <div className="w-3.5 h-3.5 rounded-full bg-apple-green" />
            <span className="ml-4 text-terminal-gray text-sm">terminal ? mohamad salman</span>
          </div>

          {/* Terminal Content */}
          <div ref={scrollContainerRef} className="h-[calc(100%-60px)] overflow-y-auto custom-scrollbar text-sm md:text-base">
            <div className="p-8 md:p-12 lg:p-16">
              {/* Boot Sequence */}
              <div className="space-y-2 mb-6">
                {visibleLines.map((line, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.1 }}
                    className="text-terminal-gray text-xs md:text-sm"
                  >
                    {line.content && `[${new Date().toLocaleTimeString()}] ${line.content}`}
                  </motion.div>
                ))}
              </div>

              {bootComplete && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {/* Prompt */}
                  <div className="mb-6">
                    <div className="text-terminal-text text-sm md:text-base flex items-center gap-2 mb-4">
                      <span className="text-apple-blue">mohamad</span>
                      <span className="text-terminal-gray">@portfolio</span>
                      <span className="text-terminal-gray">~</span>
                    </div>
                    <div className="text-terminal-text text-xs md:text-sm mb-4">
                      welcome. select a category or click below to explore:
                    </div>
                  </div>

                  {/* Command Buttons - Sticky */}
                  <div className="sticky top-0 bg-terminal-bg/95 backdrop-blur-md pb-6 mb-8 z-10 -mx-8 md:-mx-12 lg:-mx-16 px-8 md:px-12 lg:px-16 pt-4 border-b border-white/5">
                    <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => executeCommand('whoami', './whoami.sh')}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-terminal-text text-xs md:text-sm transition-colors duration-200"
                  >
                    about
                  </button>
                  <button
                    onClick={() => executeCommand('experience', 'ls experience/')}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-terminal-text text-xs md:text-sm transition-colors duration-200"
                  >
                    experience
                  </button>
                  <button
                    onClick={() => executeCommand('projects', 'ls projects/')}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-terminal-text text-xs md:text-sm transition-colors duration-200"
                  >
                    projects
                  </button>
                  <button
                    onClick={() => executeCommand('stack', 'cat stack.txt')}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-terminal-text text-xs md:text-sm transition-colors duration-200"
                  >
                    stack
                  </button>
                  <button
                    onClick={() => executeCommand('contact', 'cat contact.txt')}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-terminal-text text-xs md:text-sm transition-colors duration-200"
                  >
                    contact
                  </button>
                    </div>
                  </div>

                {/* Command History */}
                {commandHistory.map((cmd, cmdIndex) => (
                  <div 
                    key={cmd.id} 
                    className="space-y-8 mb-12"
                    ref={cmdIndex === commandHistory.length - 1 ? latestCommandRef : null}
                  >
                    {/* Command prompt */}
                    <div className="text-sm md:text-base">
                      <span className="text-apple-blue">mohamad</span>
                      <span className="text-terminal-gray">@portfolio</span>
                      <span className="text-terminal-gray"> ~ </span>
                      <span className="text-terminal-gray">% </span>
                      <span className="text-terminal-text">{cmd.command}</span>
                    </div>

                    {/* Command output */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {cmd.section === 'whoami' && (
                        <div className="space-y-6">
                          {/* Introduction Text */}
                          <div className="pl-4 border-l-2 border-apple-blue/30">
                            <p className="text-terminal-text text-sm md:text-base leading-relaxed">
                              {content.introduction}
                            </p>
                          </div>

                          {/* Images Gallery */}
                          {content.introImages && content.introImages.length > 0 && (
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                              {content.introImages.map((imagePath, index) => (
                                <motion.div
                                  key={index}
                                  initial={{ opacity: 0, scale: 0.95 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: index * 0.1 }}
                                  className="border border-white/20 rounded overflow-hidden group"
                                >
                                  {/* Terminal-style image header */}
                                  <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border-b border-white/10">
                                    <div className="w-2 h-2 rounded-full bg-apple-red" />
                                    <div className="w-2 h-2 rounded-full bg-apple-yellow" />
                                    <div className="w-2 h-2 rounded-full bg-apple-green" />
                                    <span className="text-terminal-gray text-xs ml-2">
                                      image_{index + 1}.jpg
                                    </span>
                                  </div>

                                  {/* Image with effects */}
                                  <div className="relative overflow-hidden bg-terminal-bg aspect-square">
                                    <img
                                      src={imagePath}
                                      alt={`Mohamad Salman ${index + 1}`}
                                      className={`w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ${index === 0 ? 'object-[center_35%]' : ''} ${index === 1 ? 'object-[center_90%]' : ''}`}
                                      onError={(e) => {
                                        // Fallback if image doesn't exist
                                        e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="600"%3E%3Crect fill="%231E1E1E" width="600" height="600"/%3E%3Ctext fill="%23A1A1A1" font-family="monospace" font-size="18" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3Eimage placeholder%3C/text%3E%3C/svg%3E';
                                      }}
                                    />
                                    {/* Scanline overlay */}
                                    <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(255,255,255,0.02)_50%)] bg-[length:100%_4px] pointer-events-none" />
                                    {/* CRT effect on hover */}
                                    <div className="absolute inset-0 bg-apple-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {cmd.section === 'experience' && (
                        <div className="pl-4 space-y-4">
                          {content.experience.map((exp, index) => (
                            <div key={index} className="text-terminal-text">
                              <div className="flex items-baseline gap-2">
                                <span className="text-apple-blue text-base md:text-lg">?</span>
                                <span className="font-medium text-sm md:text-base">{exp.role}</span>
                              </div>
                              <div className="ml-4 text-terminal-gray text-xs md:text-sm">
                                {exp.company} ? {exp.period}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {cmd.section === 'projects' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                          {content.projects.map((project, index) => (
                            <motion.div
                              key={index}
                              whileHover={{ scale: 1.02 }}
                              onClick={() => openProjectDetail(project.name)}
                              className="p-4 md:p-5 bg-white/5 border border-white/10 rounded hover:border-apple-blue/50 transition-colors duration-200 cursor-pointer"
                            >
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-apple-blue text-lg md:text-xl">??</span>
                                <span className="text-terminal-text text-sm md:text-base font-medium">
                                  {project.name}
                                </span>
                              </div>
                              <p className="text-terminal-gray text-xs md:text-sm mb-3">
                                {project.description}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {project.tech.map((tech, techIndex) => (
                                  <span
                                    key={techIndex}
                                    className="px-2 py-1 bg-white/5 text-terminal-gray text-xs rounded"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {cmd.section === 'project-detail' && cmd.projectDetail && (
                        <div className="pl-4 border-l-2 border-apple-blue/30 space-y-4">
                          {(() => {
                            const project = content.projects.find(p => p.name === cmd.projectDetail);
                            if (!project?.details) return null;
                            return (
                              <>
                                <div className="text-terminal-text text-sm md:text-base leading-relaxed">
                                  <span className="text-apple-blue">## overview</span>
                                  <p className="mt-2 text-xs md:text-sm">{project.details.overview}</p>
                                </div>

                                <div className="text-terminal-text">
                                  <span className="text-apple-blue text-sm md:text-base">## highlights</span>
                                  <ul className="mt-2 space-y-1.5">
                                    {project.details.highlights.map((highlight, idx) => (
                                      <li key={idx} className="flex items-start gap-2 text-xs md:text-sm">
                                        <span className="text-apple-blue mt-1">?</span>
                                        <span>{highlight}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {(project.details.github || project.details.demo) && (
                                  <div className="text-terminal-text">
                                    <span className="text-apple-blue text-sm md:text-base">## links</span>
                                    <div className="mt-2 space-y-1.5">
                                      {project.details.github && (
                                        <div className="text-xs md:text-sm">
                                          <a 
                                            href={project.details.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-apple-blue hover:underline"
                                          >
                                            github
                                          </a>
                                          <span className="text-terminal-gray ml-2">? {project.details.github}</span>
                                        </div>
                                      )}
                                      {project.details.demo && (
                                        <div className="text-xs md:text-sm">
                                          <a 
                                            href={project.details.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-apple-blue hover:underline"
                                          >
                                            live demo
                                          </a>
                                          <span className="text-terminal-gray ml-2">? {project.details.demo}</span>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </>
                            );
                          })()}
                        </div>
                      )}

                      {cmd.section === 'stack' && (
                        <div className="flex flex-wrap gap-2">
                          {content.stack.map((tech, index) => (
                            <span
                              key={index}
                              className="px-3 py-1.5 bg-white/5 border border-white/10 text-terminal-text text-xs md:text-sm rounded"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      {cmd.section === 'contact' && (
                        <div className="space-y-2">
                          {content.connect.map((link, index) => (
                            <div key={index} className="text-xs md:text-sm">
                              <a
                                href={link.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-apple-blue hover:underline"
                              >
                                {link.platform}
                              </a>
                              <span className="text-terminal-gray ml-2">? {link.link}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </div>
                ))}

                {/* Initial Cursor (before any command) */}
                {commandHistory.length === 0 && (
                  <div className="flex items-center text-sm md:text-base">
                    <span className="text-apple-blue">mohamad</span>
                    <span className="text-terminal-gray">@portfolio</span>
                    <span className="text-terminal-gray"> ~ </span>
                    <span className="text-terminal-gray">% </span>
                    <span className="inline-block w-2 h-4 md:w-2.5 md:h-5 bg-terminal-text animate-blink ml-1" />
                  </div>
                )}

                {/* Final Cursor */}
                {commandHistory.length > 0 && (
                  <div className="flex items-center text-sm md:text-base mt-6">
                    <span className="text-apple-blue">mohamad</span>
                    <span className="text-terminal-gray">@portfolio</span>
                    <span className="text-terminal-gray"> ~ </span>
                    <span className="text-terminal-gray">% </span>
                    <span className="inline-block w-2 h-4 md:w-2.5 md:h-5 bg-terminal-text animate-blink ml-1" />
                  </div>
                )}
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

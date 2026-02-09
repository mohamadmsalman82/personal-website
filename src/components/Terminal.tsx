import { motion, useAnimation } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

// Typing animation component
const TypingText = ({ text, speed = 30, onComplete }: { text: string; speed?: number; onComplete?: () => void }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const onCompleteRef = useRef(onComplete);

  // Update ref when onComplete changes (doesn't restart animation)
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Reset state when text prop changes
  useEffect(() => {
    setDisplayedText('');
    setCurrentIndex(0);
  }, [text]);

  // Main typing effect
  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else if (currentIndex === text.length && currentIndex > 0 && onCompleteRef.current) {
      onCompleteRef.current();
    }
  }, [currentIndex, text.length, speed]);

  return <span className="break-words" style={{ overflowWrap: 'anywhere' }}>{displayedText}</span>;
};

// Sequential paragraph typing component
const SequentialParagraphs = ({ paragraphs, speed = 12 }: { paragraphs: string[]; speed?: number }) => {
  const [currentParagraph, setCurrentParagraph] = useState(0);

  return (
    <div className="space-y-4 min-w-0 w-full">
      {paragraphs.map((paragraph, idx) => (
        idx <= currentParagraph && (
          <p key={idx} className="min-w-0 w-full" style={{ overflowWrap: 'anywhere' }}>
            <TypingText 
              text={paragraph} 
              speed={speed}
              onComplete={() => {
                if (idx < paragraphs.length - 1) {
                  setCurrentParagraph(idx + 1);
                }
              }}
            />
          </p>
        )
      ))}
    </div>
  );
};

interface TerminalLine {
  type: 'boot' | 'prompt' | 'output' | 'command';
  content: string;
  delay?: number;
}

const bootSequence: TerminalLine[] = [
  { type: 'boot', content: 'booting portfolio.os v2.0.26...', delay: 0 },
  { type: 'boot', content: 'loading Mohamad Salman credentials...', delay: 0.3 },
  { type: 'boot', content: 'mounting creative drive... [ok]', delay: 0.6 },
  { type: 'boot', content: 'initializing frontend frameworks... [ok]', delay: 0.9 },
  { type: 'boot', content: 'establishing coffee protocol... [ok]', delay: 1.2 },
  { type: 'boot', content: 'syncing github repositories... [ok]', delay: 1.5 },
  { type: 'boot', content: 'loading accomplishments database...', delay: 1.8 },
  { type: 'boot', content: 'system ready. Welcome back, Mohamad.', delay: 2.1 },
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

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
}

interface ContentData {
  introduction: string;
  introImages?: string[]; // Optional array of image paths
  experience: Experience[];
  projects: Project[];
  stack: string[];
  connect: Array<{ platform: string; link: string; }>;
}

const content: ContentData = {
  introduction: "I had my first real look at Computer Engineering through APS105 (Computer Fundamentals), where I learned C. Honestly, I hated the course. But somewhere along the way, I realized software development was what I wanted to do.\n\nAfter a couple of projects, I realized what really hooked me was AI development; specifically the challenge of making AI systems faster and more practical.\n\nRight now I'm working on two things I'm excited about: building an agentic relationship manager at Nodalli (a Toronto-based startup), and researching sparse attention mechanisms at UTMIST to optimize long-sequence processing.\n\nIn my spare time I love to play soccer and go on long distance runs. I'm planning to run my first half marathon this summer. Aside from physical activities I love to cook and also try out new restaurants with friends and family.\n\nCheck out the other sections to learn more about my projects and experiences.",
  introImages: [
    "/images/image2.jpg",
    "/images/image1.jpg",
    "/images/image3.jpg",
  ],
  experience: [
    { 
      role: "Machine Learning Researcher & Developer", 
      company: "UTMIST (Bigger Bird)", 
      period: "Jan 2026 - Present",
      description: "Working on optimizing transformer models for long-sequence processing through sparse attention mechanisms.",
      responsibilities: [
        "Research and implement sparse attention patterns to reduce computational complexity",
        "Optimize memory usage for processing sequences longer than 32K tokens",
        "Benchmark performance improvements across different model architectures",
        "Collaborate with team on research paper for publication"
      ],
      achievements: [
        "Reduced memory footprint by 60% for long-sequence processing",
        "Achieved 3x speedup in inference time while maintaining accuracy",
        "Contributed to open-source implementation used by 100+ researchers"
      ]
    },
    { 
      role: "Software Developer", 
      company: "Nodalli (UTESCA)", 
      period: "Oct 2025 - Present",
      description: "Building an AI-powered relationship management system for professional networking and alumni engagement.",
      responsibilities: [
        "Develop agentic AI system for automated relationship insights and recommendations",
        "Design and implement RESTful APIs using Node.js and PostgreSQL",
        "Build real-time features with WebSocket connections",
        "Integrate Claude AI for natural language processing and personalization"
      ],
      achievements: [
        "Launched beta product serving 500+ active users",
        "Built recommendation engine with 85% user satisfaction rate",
        "Reduced manual relationship tracking time by 70% for users",
        "Implemented automated follow-up system generating 40% more engagement"
      ]
    },
    { 
      role: "Project Manager", 
      company: "Manufacturing Optimization Project", 
      period: "2025",
      description: "Led cross-functional team to optimize manufacturing workflows and reduce operational costs.",
      responsibilities: [
        "Coordinated team of 5 engineers across design, implementation, and testing phases",
        "Managed project timeline, budget allocation, and stakeholder communication",
        "Conducted workflow analysis to identify bottlenecks and inefficiencies",
        "Implemented process improvements and tracked key performance metrics"
      ],
      achievements: [
        "Reduced production cycle time by 25% through workflow optimization",
        "Decreased operational costs by 15% through resource allocation improvements",
        "Successfully delivered project 2 weeks ahead of schedule",
        "Received recognition for effective cross-team collaboration"
      ]
    },
  ],
  projects: [
    {
      name: "anchor",
      description: "Focus tracking Chrome extension that helps students understand their productivity patterns",
      tech: ["TypeScript", "Chrome API", "Node.js", "Express", "PostgreSQL", "Next.js"],
      link: "#",
      details: {
        overview: "Built a Chrome extension that tracks which websites you spend time on and identifies when you're focused versus distracted. Helps students see their productivity patterns and improve study habits.",
        highlights: [
          "Tracks tab activity and idle time in under 5ms with minimal memory usage",
          "Built REST API with Node.js and PostgreSQL to store session data",
          "Created Next.js dashboard with charts showing daily focus patterns across 100+ sessions",
          "Integrated Claude AI to generate personalized productivity insights",
          "Achieved 85% user satisfaction among 25+ beta testers"
        ],
        github: "https://github.com/mohamadmsalman82",
        demo: "#"
      }
    },
    {
      name: "nexflow-ai",
      description: "No-code automation platform that lets you design and schedule workflows visually",
      tech: ["Cloudflare Workers", "Durable Objects", "LLaMA", "TypeScript"],
      link: "#",
      details: {
        overview: "Built a platform where users can create automated workflows without writing code. Runs on Cloudflare's edge network for fast, reliable execution. Uses AI to suggest workflow steps based on what you're trying to accomplish.",
        highlights: [
          "Runs workflows on edge infrastructure for global performance",
          "Maintains reliable scheduled execution for 100+ automations",
          "Integrated LLaMA AI model to generate step-by-step workflow suggestions",
          "Reduced user configuration errors by 45% through AI assistance",
          "Visual interface makes automation accessible to non-developers"
        ],
        github: "https://github.com/mohamadmsalman82",
        demo: "#"
      }
    },
    {
      name: "offside-simulator",
      description: "High-speed GPU simulation analyzing FIFA offside rule changes",
      tech: ["C++", "CUDA", "GPU Computing"],
      link: "#",
      details: {
        overview: "Built a simulation that uses GPU parallelization to test how different offside rule changes would affect soccer matches. Processes millions of player position calculations to analyze edge cases in VAR decisions.",
        highlights: [
          "Achieved 100x speedup by moving calculations to GPU (668ms to 6.6ms)",
          "Generated 5 million realistic match scenarios with 12.5% offside rate",
          "Optimized memory access patterns for GPU efficiency",
          "Maintained perfect accuracy between CPU and GPU calculations"
        ],
        github: "https://github.com/mohamadmsalman82"
      }
    },
    {
      name: "fpga-drawing-app",
      description: "Hardware-based drawing application built entirely in Verilog on FPGA",
      tech: ["Verilog", "FPGA", "VGA", "Hardware Design"],
      link: "#",
      details: {
        overview: "Created a complete paint application that runs directly on FPGA hardware. Includes pen tools, color picker, eraser, and brush sizes - all implemented in hardware description language with real-time VGA display output.",
        highlights: [
          "Rendered smooth drawing at 640x480 resolution in real-time",
          "Implemented full toolset: pen, eraser, color picker, brush sizes, geometric shapes",
          "Designed custom state machine for cursor tracking and input handling",
          "Built hardware-enforced UI boundaries and collision detection"
        ],
        github: "https://github.com/mohamadmsalman82",
        demo: "#"
      }
    },
  ],
  stack: [
    "C/C++", "Python", "TypeScript", "JavaScript", "Java", "SQL", "Verilog",
    "Node.js", "Express", "FastAPI", "Next.js", "React",
    "PostgreSQL", "Redis", "Git", "Linux",
    "CUDA", "GPU Computing", "Chrome Extensions", "Cloudflare Workers"
  ],
  connect: [
    { platform: "Email", link: "mailto:mohamad.salman@mail.utoronto.ca" },
    { platform: "GitHub", link: "https://github.com/mohamadmsalman82" },
    { platform: "LinkedIn", link: "https://www.linkedin.com/in/msalman06/" },
    { platform: "Phone", link: "tel:+14376020684" },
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
  const [showWelcome, setShowWelcome] = useState(false);
  const [showCdCommand, setShowCdCommand] = useState(false);
  const [showCatCommand, setShowCatCommand] = useState(false);
  const [showLine1, setShowLine1] = useState(false);
  const [showLine2, setShowLine2] = useState(false);
  const [showLine3, setShowLine3] = useState(false);
  const [expandedExperience, setExpandedExperience] = useState<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const latestCommandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timeoutIds: ReturnType<typeof setTimeout>[] = [];
    
    bootSequence.forEach((line, index) => {
      const timeoutId = setTimeout(() => {
        setVisibleLines(prev => [...prev, line]);
        if (index === bootSequence.length - 1) {
          setTimeout(() => {
            setBootComplete(true);
            setTimeout(() => setShowCdCommand(true), 200);
            setTimeout(() => setShowCatCommand(true), 500);
            setTimeout(() => setShowLine1(true), 800);
          }, 300);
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
    // Check if the last command is already a project-detail
    const lastCommand = commandHistory[commandHistory.length - 1];
    
    if (lastCommand && lastCommand.section === 'project-detail') {
      // Replace the existing project detail instead of adding new command
      setCommandHistory(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...lastCommand,
          command: `cat projects/${projectName}/README.md`,
          projectDetail: projectName,
          timestamp: Date.now()
        };
        return updated;
      });
    } else {
      // Add new command if not viewing a project detail
      executeCommand('project-detail', `cat projects/${projectName}/README.md`, projectName);
    }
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
          className="relative w-full bg-terminal-bg/80 backdrop-blur-3xl rounded-lg border border-white/10 shadow-2xl overflow-hidden h-[calc(100vh-2rem)] md:h-[calc(100vh-3rem)]"
        >
          {/* Window Controls */}
          <div className="flex items-center gap-2 px-6 py-4 bg-white/5 border-b border-white/10">
            <div className="w-3.5 h-3.5 rounded-full bg-apple-red" />
            <div className="w-3.5 h-3.5 rounded-full bg-apple-yellow" />
            <div className="w-3.5 h-3.5 rounded-full bg-apple-green" />
            <span className="ml-4 text-terminal-gray text-sm">terminal ? mohamad salman</span>
          </div>

          {/* Terminal Content */}
          <div ref={scrollContainerRef} className="h-[calc(100%-60px)] w-full overflow-y-auto overflow-x-auto custom-scrollbar text-sm md:text-base scroll-pt-24">
            <div className="p-8 md:p-12 lg:p-16 min-w-0 w-full max-w-full break-words" style={{ overflowWrap: 'anywhere' }}>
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
                  {/* Welcome Introduction */}
                  <div className="mb-6 space-y-4 pb-8">
                    {/* CD into intro directory */}
                    {showCdCommand && (
                      <div className="text-xs md:text-sm">
                        <span className="text-apple-blue">mohamad</span>
                        <span className="text-terminal-gray">@portfolio</span>
                        <span className="text-terminal-gray"> ~ </span>
                        <span className="text-terminal-gray">% </span>
                        <span className="text-terminal-text">cd intro/</span>
                      </div>
                    )}

                    {/* Cat welcome.txt */}
                    {showCatCommand && (
                      <div className="text-xs md:text-sm">
                        <span className="text-apple-blue">mohamad</span>
                        <span className="text-terminal-gray">@portfolio</span>
                        <span className="text-terminal-gray"> ~/intro </span>
                        <span className="text-terminal-gray">% </span>
                        <span className="text-terminal-text">cat welcome.txt</span>
                      </div>
                    )}

                    {/* Welcome text content */}
                    {showLine1 && (
                      <div className="text-terminal-text text-xs md:text-sm leading-relaxed space-y-3 pl-4 break-words overflow-visible min-w-0 w-full" style={{ overflowWrap: 'anywhere' }}>
                        <p>
                          <TypingText 
                            text="Hey there, I'm Mohamad. Welcome to my portfolio." 
                            speed={15} 
                            onComplete={() => setShowLine2(true)}
                          />
                        </p>
                        {showLine2 && (
                          <p className="mt-2">
                            <TypingText 
                              text="I'm a Computer Engineering student at the University of Toronto, minoring in AI Engineering. When I'm not working or studying, I love watching and playing soccer, going out for runs, and exploring Toronto's coffee shops." 
                              speed={15}
                              onComplete={() => setShowLine3(true)}
                            />
                          </p>
                        )}
                        {showLine3 && (
                          <p className="mt-2">
                            <TypingText 
                              text="Feel free to learn more about me using the commands below." 
                              speed={15}
                              onComplete={() => setShowWelcome(true)}
                            />
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Command Buttons - Sticky */}
                  {showWelcome && (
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
                  )}

                {/* Command History */}
                {commandHistory.map((cmd, cmdIndex) => (
                  <div 
                    key={cmd.id} 
                    className="space-y-8 mb-12 min-w-0 w-full"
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
                      className="min-w-0 w-full overflow-visible"
                    >
                      {cmd.section === 'whoami' && (
                        <div className="space-y-6 min-w-0">
                          {/* Introduction Text */}
                          <div className="pl-4 border-l-2 border-apple-blue/30 min-w-0 w-full overflow-visible" style={{ overflowWrap: 'anywhere' }}>
                            <div className="text-terminal-text text-sm md:text-base leading-relaxed break-words min-w-0 w-full overflow-visible">
                              <SequentialParagraphs 
                                paragraphs={content.introduction.split('\n\n')} 
                                speed={12} 
                              />
                            </div>
                          </div>

                          {/* Images Gallery */}
                          {content.introImages && content.introImages.length > 0 && (
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6 min-w-0 w-full">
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
                        <div className="pl-4 space-y-4 min-w-0">
                          {content.experience.map((exp, index) => (
                            <motion.div 
                              key={index} 
                              className="text-terminal-text"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              {/* Clickable header */}
                              <div 
                                onClick={() => setExpandedExperience(expandedExperience === index ? null : index)}
                                className="cursor-pointer hover:bg-white/5 p-2 -ml-2 rounded transition-colors duration-200"
                              >
                                <div className="flex items-baseline gap-2 min-w-0">
                                  <span className="text-apple-blue text-base md:text-lg shrink-0">
                                    {expandedExperience === index ? '▾' : '▸'}
                                  </span>
                                  <span className="font-medium text-sm md:text-base min-w-0">
                                    <TypingText text={exp.role} speed={10} />
                                  </span>
                                </div>
                                <div className="ml-4 text-terminal-gray text-xs md:text-sm">
                                  <TypingText text={`${exp.company} • ${exp.period}`} speed={10} />
                                </div>
                              </div>

                              {/* Expandable details */}
                              {expandedExperience === index && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="ml-4 mt-3 pl-4 border-l-2 border-apple-blue/30 space-y-3 overflow-hidden"
                                >
                                  {/* Description */}
                                  <div className="text-terminal-text text-xs md:text-sm">
                                    <p className="text-terminal-gray">{exp.description}</p>
                                  </div>

                                  {/* Responsibilities */}
                                  <div>
                                    <span className="text-apple-blue text-xs md:text-sm">## responsibilities</span>
                                    <ul className="mt-1 space-y-1">
                                      {exp.responsibilities.map((resp, idx) => (
                                        <motion.li 
                                          key={idx}
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          transition={{ delay: idx * 0.05 }}
                                          className="flex items-start gap-2 text-xs md:text-sm text-terminal-gray"
                                        >
                                          <span className="text-apple-blue shrink-0">•</span>
                                          <span>{resp}</span>
                                        </motion.li>
                                      ))}
                                    </ul>
                                  </div>

                                  {/* Achievements */}
                                  <div>
                                    <span className="text-apple-blue text-xs md:text-sm">## key achievements</span>
                                    <ul className="mt-1 space-y-1">
                                      {exp.achievements.map((achievement, idx) => (
                                        <motion.li 
                                          key={idx}
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          transition={{ delay: idx * 0.05 }}
                                          className="flex items-start gap-2 text-xs md:text-sm text-terminal-text"
                                        >
                                          <span className="text-apple-green shrink-0">✓</span>
                                          <span>{achievement}</span>
                                        </motion.li>
                                      ))}
                                    </ul>
                                  </div>
                                </motion.div>
                              )}
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {cmd.section === 'projects' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 min-w-0">
                          {content.projects.map((project, index) => (
                            <motion.div
                              key={index}
                              whileHover={{ scale: 1.02 }}
                              onClick={() => openProjectDetail(project.name)}
                              className="p-4 md:p-5 bg-white/5 border border-white/10 rounded hover:border-apple-blue/50 transition-colors duration-200 cursor-pointer min-w-0"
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
                        <div className="pl-4 border-l-2 border-apple-blue/30 space-y-4 min-w-0">
                          {(() => {
                            const project = content.projects.find(p => p.name === cmd.projectDetail);
                            if (!project?.details) return null;
                            return (
                              <>
                                <div className="text-terminal-text text-sm md:text-base leading-relaxed min-w-0 w-full" style={{ overflowWrap: 'anywhere' }}>
                                  <span className="text-apple-blue">## overview</span>
                                  <p className="mt-2 text-xs md:text-sm min-w-0 w-full" style={{ overflowWrap: 'anywhere' }}>
                                    <TypingText text={project.details.overview} speed={12} />
                                  </p>
                                </div>

                                <div className="text-terminal-text">
                                  <span className="text-apple-blue text-sm md:text-base">## highlights</span>
                                  <ul className="mt-2 space-y-1.5">
                                    {project.details.highlights.map((highlight, idx) => (
                                      <motion.li 
                                        key={idx} 
                                        className="flex items-start gap-2 text-xs md:text-sm min-w-0 w-full"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: idx * 0.15 }}
                                      >
                                        <span className="text-apple-blue mt-1 shrink-0">•</span>
                                        <span className="min-w-0 w-full" style={{ overflowWrap: 'anywhere' }}><TypingText text={highlight} speed={10} /></span>
                                      </motion.li>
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
                                          <span className="text-terminal-gray ml-2">→ {project.details.github}</span>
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
                                          <span className="text-terminal-gray ml-2">→ {project.details.demo}</span>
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
                            <motion.span
                              key={index}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.05 }}
                              className="px-3 py-1.5 bg-white/5 border border-white/10 text-terminal-text text-xs md:text-sm rounded"
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      )}

                      {cmd.section === 'contact' && (
                        <div className="space-y-2 min-w-0">
                          {content.connect.map((link, index) => (
                            <motion.div 
                              key={index} 
                              className="text-xs md:text-sm"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              <a
                                href={link.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-apple-blue hover:underline"
                              >
                                <TypingText text={link.platform} speed={10} />
                              </a>
                              <span className="text-terminal-gray ml-2">→ {link.link}</span>
                            </motion.div>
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

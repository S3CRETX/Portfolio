"use client"

import { useState, useEffect } from "react"
import {
  Moon,
  Sun,
  Database,
  Mail,
  Github,
  Linkedin,
  Download,
  ExternalLink,
  ChevronDown,
  Globe,
  Server,
  Smartphone,
  Sparkles,
  Zap,
  View,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import FloatingDots from "@/components/FloatingDots"

function seededRandom(seed: number) {
  return (Math.sin(seed) * 10000) % 1
}
export default function Portfolio() {
  const [particles, setParticles] = useState<
    { left: string; top: string; delay: string; duration: string }[]
  >([]);

  useEffect(() => {
    // Run only in client after hydration
    const newParticles = Array.from({ length: 25 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${(Math.random() * 10 - 5).toFixed(2)}s`, // random delay between -5s and 5s
      duration: `${(Math.random() * 5 + 5).toFixed(2)}s`, // random duration between 5s and 10s
    }));

    setParticles(newParticles);
  }, []);

  const [darkMode, setDarkMode] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    // Check for saved theme preference
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme === "dark") {
      setDarkMode(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    if (!darkMode) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  const skills = [
    { name: "Python", level: 88, category: "Programming" },
    { name: "Java", level: 85, category: "Programming" },
    { name: "JavaScript", level: 90, category: "Programming" },
    { name: "React", level: 87, category: "Frontend" },
    { name: "TypeScript", level: 82, category: "Frontend" },
    { name: "C#", level: 80, category: "Programming" },
    { name: "PHP", level: 78, category: "Backend" },
    { name: "SQL", level: 85, category: "Database" },
    { name: "HTML/CSS", level: 92, category: "Frontend" },
    { name: "Tailwind CSS", level: 88, category: "Frontend" },
  ]

  const devTools = [
    {
      name: "Python",
      description: "Versatile programming language for data science and web development",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      name: "Java",
      description: "Object-oriented programming language for enterprise applications",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    },
    {
      name: "JavaScript",
      description: "Dynamic programming language for web development",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
      name: "TypeScript",
      description: "Typed superset of JavaScript for scalable applications",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    },
    {
      name: "C#",
      description: "Modern object-oriented programming language by Microsoft",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
    },
    {
      name: "PHP",
      description: "Server-side scripting language for web development",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    },
    {
      name: "HTML5",
      description: "Markup language for structuring web content",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    {
      name: "CSS3",
      description: "Stylesheet language for designing web interfaces",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },
    {
      name: "React",
      description: "Modern JavaScript library for building user interfaces",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "Tailwind CSS",
      description: "Utility-first CSS framework for rapid UI development",
      logo: "https://img.icons8.com/?size=100&id=CIAZz2CYc6Kc&format=png&color=000000",
    },
    {
      name: "SQL",
      description: "Structured Query Language for database management",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    },
    {
      name: "Git",
      description: "Distributed version control system for tracking changes",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
    {
      name: "GitHub",
      description: "Web-based platform for version control and collaboration",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    },
    {
      name: "VS Code",
      description: "Lightweight but powerful source code editor",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
    },
    {
      name: "Notepad++",
      description: "Free source code editor and text editor",
      logo: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Notepad_plus_plus.png",
    },
    {
      name: "Figma",
      description: "Collaborative interface design and prototyping tool",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    },
    {
      name: "Google Colab",
      description: "Cloud-based Jupyter notebook environment for data science",
      logo: "https://colab.research.google.com/img/colab_favicon_256px.png",
    },
    {
      name: "Scene Builder",
      description: "Visual layout tool for JavaFX applications",
      logo: "https://gluonhq.com/wp-content/uploads/2015/02/SceneBuilderLogo.png",
    },
    {
      name: "Google Workspace",
      description: "Suite of cloud computing and collaboration tools",
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Google_Workspace_Logo.svg",
    },
    {
      name: "Microsoft Office",
      description: "Productivity software suite for business applications",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Microsoft_365_%282022%29.svg",
    },
  ]

  const forensicTools = [
    {
      name: "FTK",
      description: "Forensic Toolkit for digital investigation",
      logo: "https://img.informer.com/icons/png/128/3555/3555359.png",
    },
    {
      name: "Encase",
      description: "Digital forensics investigation platform",
      logo: "https://img.officer.com/files/base/cygnus/ofcr/image/2012/05/encaseappcentraljpg_10720510.png?auto=format,compress&fit=fill&fill=blur&q=45&w=950&width=950",
    },
    {
      name: "Autopsy",
      description: "Digital Forensic Media Analyzer",
      logo: "https://avatars.githubusercontent.com/u/866922?v=4",
    },
    {
      name: "DCode",
      description: "Digital Forensics Analysis Tool",
      logo: "https://img.icons8.com/?size=100&id=34&format=png&color=FAB005",
    },
    {
      name: "Scalpel",
      description: "File carving and data recovery tool",
      logo: "https://www.kali.org/tools/scalpel/images/scalpel-logo.svg",
    },
    {
      name: "Recuva",
      description: "File recovery and data restoration",
      logo: "https://scoreboard.pandorarecovery.com/wp-content/uploads/2022/01/recuva-icon.png",
    },
    {
      name: "Wireshark",
      description: "Network protocol analyzer",
      logo: "https://www.wireshark.org/_astro/wireshark-logo-big.CkRjSOaC_2eT4Ah.png",
    },
    {
      name: "Bintext",
      description: "Binary file text extraction tool",
      logo: "https://framerusercontent.com/images/Z5I78E5vpTbDtWPDjFqJC4a6ds.png",
    },
  ]

  const projects = [
    {
      title: "Apparel Ecommerce Platform with Stock Management System",
      description:
        "Led development of a comprehensive e-commerce platform with integrated inventory management, featuring responsive design and admin dashboards.",
      longDescription:
        "Contributed as Lead Developer for an Apparel Ecommerce Platform with Stock Management System. Designed and implemented a responsive online store with inventory management module, database integration, and admin dashboards. Oversaw end-to-end technical implementation including coding, designing, testing, and debugging.",
      technologies: ["PHP", "JavaScript", "Database Integration", "Admin Dashboard"],
      github: "#",
      demo: "#",
      image: "/eagles.png",
      period: "August 2024 - March 2025",
    },
    {
      title: "Online Assessment Platform",
      description:
        "Developed an AI-integrated assessment platform with data analysis capabilities, personalized feedback, and performance insights for students.",
      longDescription:
        "Collaborated on developing an online assessment platform that uses data analysis with AI integration to offer detailed insights into student performance. Provides personalized feedback highlighting individual strengths and weaknesses to improve overall student progress. Contributing to both front-end and back-end development.",
      technologies: ["React", "Tailwind","AI Integration", "Data Analysis", "Performance Analytics"],
      github: "#",
      demo: "#",
      image: "/tnd.png",
      period: "December 2024 - March 2024",
    },
    {
      title: "MSWDO Online Form System (Infanta, Quezon)",
      description:
        "Contributed to full-stack web system development with responsive forms, interactive modals, and database integration during internship.",
      longDescription:
        "During internship at Infoshare Management Systems, contributed to the development of a web-based system by designing and implementing front-end and back-end components, including responsive forms, interactive modals, and database integration, while ensuring usability, efficiency, and data accuracy through testing, debugging, and effective team collaboration.",
      technologies: ["Frontend", "Backend", "Database Integration", "Team Collaboration"],
      github: "#",
      demo: "#",
      image: "/intern.png",
      period: "April 2025 - June 2025",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
 {particles.map((p, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 rounded-full animate-float shadow-lg ${
              i % 4 === 0 ? "bg-secondary/40" : "bg-primary/20"
            }`}
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              animationDuration: p.duration,
              filter: "blur(0.5px)",
            }}

    />
  ))}
</div>

      <nav className="fixed top-0 w-full bg-background/90 backdrop-blur-md border-b border-border z-50 transition-all duration-300">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-sans text-2xl font-bold text-primary">
            <span className="glitch hover:animate-pulse-glow transition-all duration-300" data-text="JV">
              JV
            </span>
          </div>
          <div className="flex items-center space-x-6">
            {["about", "skills", "tools", "forensics", "projects", "contact"].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="hover:text-secondary transition-all duration-300 hover:scale-105 capitalize font-medium"
              >
                {section}
              </button>
            ))}
            <Button variant="ghost" size="sm" onClick={toggleDarkMode} className="p-2 hover:bg-secondary/10">
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </nav>

      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 gradient-animated opacity-30" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-20 h-20 bg-secondary/20 rounded-full blur-xl animate-float animate-pulse-glow" />
          <div
            className="absolute bottom-20 right-20 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-float"
            style={{ animationDelay: "2s" }}
          />
          <div
            className="absolute top-1/2 left-1/4 w-16 h-16 bg-secondary/30 rotate-45 blur-lg animate-float"
            style={{ animationDuration: "6s" }}
          />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className={`space-y-8 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
              <div className="space-y-6">
                <div className="inline-block px-4 py-2 bg-secondary/20 text-primary rounded-full text-sm font-medium animate-bounce-in border border-secondary/30">
                  <Sparkles className="inline w-4 h-4 mr-2" />
                  Hello, It’s great connecting with you.
                </div>
                <h1 className="font-sans text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-primary">
                  John Victor
                  <br />
                  <span className="font-sans text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-primary">G. Corpus</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                  Full-Stack Developer specializing in modern web technologies with knowledge in
                  <span className="text-secondary font-semibold"> digital forensics</span> and
                  <span className="text-secondary font-semibold"> data analysis</span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/John Victor Corpus Resume.pdf" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg group hover-lift animate-pulse-glow"
                >
                  <View className="mr-2 h-4 w-4 group-hover:animate-bounce" />
                  View Resume
                </Button>
                </a>
                <Button
                  size="lg"
                  variant="outline"
                  className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 bg-transparent border-primary hover-lift"
                  onClick={() => scrollToSection("projects")}
                >
                  <Zap className="mr-2 h-4 w-4" />
                  View Projects
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-center space-x-3 p-3 bg-card rounded-lg hover-lift border border-border">
                  <Mail className="w-5 h-5 text-secondary" />
                  <span className="text-sm text-card-foreground">corpusjv9@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-card rounded-lg hover-lift border border-border">
                  <Smartphone className="w-5 h-5 text-secondary" />
                  <span className="text-sm text-card-foreground">+63 995 740 8160</span>
                </div>
              </div>
            </div>

            <div className={`flex justify-center lg:justify-end ${isVisible ? "animate-slide-in-right" : "opacity-0"}`}>
              <div className="relative">
                <div className="w-117 h-156 bg-gradient-to-br from-card to-muted rounded-2xl overflow-hidden shadow-xl border border-border hover-lift animate-pulse-glow">
                  <img
                    src="/Corpus, John Victor Gapoy-NO CAP.jpg"
                    alt="John Victor G. Corpus Professional Portrait"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-secondary rounded-full animate-pulse" />
                <div
                  className="absolute -bottom-2 -left-2 w-3 h-3 bg-primary rounded-full animate-pulse"
                  style={{ animationDelay: "1s" }}
                />
              </div>
            </div>
          </div>

          <div className="text-center mt-16 animate-bounce">
            <ChevronDown className="w-6 h-6 mx-auto text-muted-foreground hover:text-secondary transition-colors" />
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-sans text-5xl font-bold text-primary mb-6 animate-fade-in-up">About Me</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full animate-gradient-shift"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6 text-justify animate-fade-in-up stagger-2">
              <p className="text-lg leading-relaxed">
                Hi, I'm <span className="text-secondary font-semibold">Jv</span>! 
                I'm 23 years old and currently based in Sampaloc, Manila. 
                I recently graduated with a{" "}
                <span className="text-secondary font-semibold">Bachelor’s degree in Computer Science</span> {" "}
                at <span className="text-secondary font-semibold">National University</span>, specializing in{" "}
                <span className="text-secondary font-semibold">Digital Forensics</span>. Along the way, I gained experience in{" "}
                <span className="text-secondary font-semibold">full-stack development</span>,{" "}
                <span className="text-secondary font-semibold">database management</span>,{" "}
                <span className="text-secondary font-semibold">data analysis</span>, and{" "}
                <span className="text-secondary font-semibold">UI/UX design</span>, with additional knowledge in{" "}
                <span className="text-secondary font-semibold">cybersecurity</span> and{" "}
                <span className="text-secondary font-semibold">digital forensic analysis</span>.
              </p>

              <p className="text-lg leading-relaxed">
                I bring <span className="text-secondary font-semibold">strong analytical and problem-solving skills</span>, 
                a <span className="text-secondary font-semibold">commitment to continuous learning</span>, and the ability to{" "}
                <span className="text-secondary font-semibold">work collaboratively</span> to deliver{" "}
                <span className="text-secondary font-semibold">innovative and impactful projects</span>.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="border-l-4 border-secondary pl-6 hover:bg-secondary/5 p-4 rounded-r-lg transition-all duration-300 hover-lift animate-fade-in-up stagger-3 flex items-start space-x-4">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/9/90/NU_shield.svg" 
                alt="National University Logo" 
                className="w-20 h-20 object-contain mt-1" 
              />
              <div>
                <h4 className="font-semibold text-secondary text-lg mb-2">Education</h4>
                <p className="text-muted-foreground">
                  Bachelor of Science in Computer Science with Specialization in Digital Forensics
                </p>
                <p className="text-sm text-muted-foreground">National University Manila (2020-2025)</p>
              </div>
              </div>
              <div className="border-l-4 border-secondary pl-6 hover:bg-secondary/5 p-4 rounded-r-lg transition-all duration-300 hover-lift animate-fade-in-up stagger-4 flex items-start space-x-4">
                <img 
                src="/Infoshare.png" 
                alt="Infoshare Logo" 
                className="w-20 h-20 object-contain mt-1" 
              />
                <div>
                <h4 className="font-semibold text-secondary text-lg mb-2">Experience</h4>
                <p className="text-muted-foreground">Data Science Associate Intern</p>
                <p className="text-sm text-muted-foreground">Infoshare Management Systems (April 2025 - June 2025)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-sans text-5xl font-bold text-primary mb-6">My Skills</h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              I have skills in front-end and back-end development for both web and mobile. I also have a background in database management, data analysis, and UI/UX design. In addition, my specialization in Digital Forensics has provided me with expertise in forensic analysis, evidence handling, and cybersecurity investigation for digital crime analysis.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Globe,
                title: "Front-End Web & Mobile Development",
                description:
                  "I can build responsive websites using HTML, CSS, JavaScript and React. Additionally, I have experience in TypeScript and Tailwind CSS to create user-friendly applications with modern design patterns.",
                color: "secondary",
              },
              {
                icon: Database,
                title: "Data Analysis & Back-End Development",
                description:
                  "I can develop back-end systems using Python, Java, C#, and PHP. I also have experience with SQL for database management and data analysis using tools like Google Colab for various data processing tasks.",
                color: "secondary",
              },
              {
                icon: Server,
                title: "Development Tools & Version Control",
                description:
                  "Through my development experience, I have gained proficiency in using Git for version control, VS Code for development, and GitHub for collaboration. I utilize modern development workflows and best practices.",
                color: "secondary",
              },
              {
                icon: Smartphone,
                title: "Digital Forensic",
                description:
                  "Through my specialization in Computer Science with Digital Forensics, I have gained expertise in forensic analysis tools, evidence handling, and cybersecurity investigation techniques for digital crime analysis.",
                color: "secondary",
              },
            ].map((skill, index) => (
              <Card
                key={skill.title}
                className={`group hover:shadow-xl transition-all duration-300 hover-lift border-b-4 border-b-${skill.color} animate-bounce-in stagger-${index + 1}`}
              >
                <CardContent className="p-8 text-center">
                  <div
                    className={`w-16 h-16 mx-auto mb-6 bg-${skill.color}/10 rounded-full flex items-center justify-center group-hover:bg-${skill.color}/20 transition-colors`}
                  >
                    <skill.icon className={`w-8 h-8 text-${skill.color}`} />
                  </div>
                  <h3 className={`font-sans text-xl font-bold text-${skill.color} mb-4`}>{skill.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{skill.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="tools" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-sans text-5xl font-bold text-primary mb-6">Tech Stack</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Modern technologies and frameworks I use to build amazing applications
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {devTools.map((tool, index) => (
              <div key={tool.name} className={`flip-card h-32 animate-bounce-in stagger-${(index % 8) + 1}`}>
                <div className="flip-card-inner">
                  <Card className="flip-card-front p-4 flex flex-col items-center justify-center text-center h-full hover-lift">
                    <CardContent className="p-0">
                      <div className="w-10 h-10 mb-2 mx-auto flex items-center justify-center">
                        <img
                          src={tool.logo || "/placeholder.svg"}
                          alt={`${tool.name} logo`}
                          className="w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-110"
                          onError={(e) => {
                            e.currentTarget.src =
                              "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'%3E%3Crect x='3' y='3' width='18' height='18' rx='2' ry='2'/%3E%3Cline x1='9' y1='9' x2='15' y2='15'/%3E%3Cline x1='15' y1='9' x2='9' y2='15'/%3E%3C/svg%3E"
                          }}
                        />
                      </div>
                      <h4 className="font-sans text-sm font-bold text-primary">{tool.name}</h4>
                    </CardContent>
                  </Card>
                  <Card className="flip-card-back p-3 flex flex-col items-center justify-center text-center h-full bg-gradient-to-br from-black to-secondary text-white">
                    <CardContent className="p-0">
                      <h4 className="font-sans text-sm font-bold mb-2">{tool.name}</h4>
                      <p className="text-xs leading-tight">{tool.description}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="forensics" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-sans text-5xl font-bold text-primary mb-6">Digital Forensic Tools</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Specialized forensic tools and technologies for digital investigation and cybersecurity analysis
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {forensicTools.map((tool, index) => (
              <Card
                key={tool.name}
                className={`group hover:shadow-xl transition-all duration-300 hover-lift border-l-4 border-l-secondary hover:border-l-secondary/80 animate-bounce-in stagger-${index + 1}`}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center group-hover:bg-secondary/20 transition-colors p-2 animate-pulse-glow">
                    <img
                      src={tool.logo || "/placeholder.svg"}
                      alt={`${tool.name} logo`}
                      className="w-12 h-12 object-contain group-hover:scale-110 transition-transform"
                      onError={(e) => {
                        e.currentTarget.src =
                          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='%23ffcc00' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'%3E%3Cpath d='M9 12l2 2 4-4'/%3E%3Cpath d='M21 12c.552 0 1-.448 1-1V5c0-.552-.448-1-1-1H3c-.552 0-1 .448-1 1v6c0 .552.448 1 1 1h9l4 4V12z'/%3E%3C/svg%3E"
                      }}
                    />
                  </div>
                  <h4 className="font-sans text-lg font-bold text-secondary mb-2">{tool.name}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tool.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-sans text-5xl font-bold text-primary mb-6">Featured Projects</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Showcasing practical applications of modern web development and software engineering
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className={`group hover:shadow-2xl transition-all duration-300 hover-lift animate-bounce-in stagger-${index + 1} border border-border hover:border-secondary/50`}
              >
                <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h4 className="font-sans text-xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-xs text-secondary font-medium mb-2">{project.period}</p>
                  <p className="text-muted-foreground mb-4 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 10).map((tech) => (
                      <span
                        key={tech}
                        className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium hover:bg-secondary/20 hover:text-secondary transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {/* <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 bg-transparent hover:bg-primary hover:text-primary-foreground"
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </Button>
                    <Button size="sm" className="flex-1 bg-secondary hover:bg-secondary/90">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo
                    </Button>
                  </div> */}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="py-20 bg-gradient-to-br from-black to-secondary text-white animate-gradient-shift"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-sans text-5xl font-bold mb-6">Let's Connect</h2>
          <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">
            Ready to collaborate on exciting projects or discuss development opportunities? Let's start building
            something amazing together!
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
            {[
              { icon: Mail, title: "Email", info: "corpusjv9@gmail.com", link: "https://mail.google.com/mail/?view=cm&fs=1&to=corpusjv9@gmail.com"  },
              { icon: Linkedin, title: "LinkedIn", info: "Connect with me", link: "https://www.linkedin.com/in/john-victor-corpus-b89b73310/" },
              { icon: Github, title: "GitHub", info: "View my projects", link: "https://github.com/S3CRETX" },
              { icon: Smartphone, title: "Phone", info: "+63 995 740 8160", link: "tel:+639957408160"  },
            ].map((contact, index) => (
              <a
                key={contact.title}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
              >
              <Card
                key={contact.title}
                className={`bg-white/10 backdrop-blur-sm border-white/20 text-white p-6 hover:bg-white/20 transition-all duration-300 hover-lift animate-bounce-in stagger-${index + 1}`}
              >
                <CardContent className="p-0 text-center">
                  <contact.icon className="w-8 h-8 mx-auto mb-4" />
                  <h3 className="font-sans text-lg font-bold mb-2">{contact.title}</h3>
                  <p className="opacity-90 text-sm">{contact.info}</p>
                </CardContent>
              </Card>
              </a>
            ))}
          </div>

          <a href="/John Victor Corpus Resume.pdf" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg group hover-lift animate-pulse-glow">
              <View className="mr-2 h-4 w-4" />
              View Resume
            </Button>
          </a>
        </div>
      </section>

      <footer className="py-8 bg-background border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground">
            © 2025 John Victor G. Corpus. Built with Next.js and modern web technologies.
          </p>
        </div>
      </footer>
    </div>
  )
}

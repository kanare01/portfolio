import React from 'react';
import { ArrowRight, Github, Linkedin, Download } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-20 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 -ml-20 -mb-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="text-center lg:text-left animate-fade-in-up">
            <span className="inline-block py-1 px-3 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold mb-6">
              Available for Hire
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400">Leon Kanari</span>
            </h1>
            <p className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Full Stack Web Developer crafting modern, responsive applications with <span className="text-primary-600 dark:text-primary-400 font-medium">Python</span>, <span className="text-primary-600 dark:text-primary-400 font-medium">Flask</span>, and <span className="text-primary-600 dark:text-primary-400 font-medium">React</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="#projects" 
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary-500/25"
              >
                View Work <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-all hover:scale-105"
              >
                Contact Me
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-slate-500 dark:text-slate-400">
               <a href="https://github.com/leonkanari" target="_blank" rel="noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <Github className="w-6 h-6" />
               </a>
               <a href="https://linkedin.com/in/leonkanari" target="_blank" rel="noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <Linkedin className="w-6 h-6" />
               </a>
               <a href="#" className="flex items-center gap-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <Download className="w-5 h-5" /> <span className="text-sm font-medium">Download Resume</span>
               </a>
            </div>
          </div>

          <div className="relative hidden lg:block">
            {/* Abstract visual representation of code/tech */}
            <div className="relative w-full aspect-square max-w-lg mx-auto">
               <div className="absolute inset-0 bg-gradient-to-tr from-primary-500 to-indigo-500 rounded-2xl rotate-3 opacity-20 dark:opacity-40 animate-pulse"></div>
               <div className="absolute inset-0 bg-slate-900 dark:bg-black rounded-2xl -rotate-3 border border-slate-800 overflow-hidden shadow-2xl flex items-center justify-center">
                  <div className="p-8 font-mono text-sm text-slate-300 w-full">
                    <p className="mb-2"><span className="text-purple-400">class</span> <span className="text-yellow-300">Developer</span>:</p>
                    <div className="pl-4">
                       <p className="mb-2"><span className="text-purple-400">def</span> <span className="text-blue-400">__init__</span>(self):</p>
                       <div className="pl-8 mb-2">
                          <p>self.name = <span className="text-green-400">"Leon Kanari"</span></p>
                          <p>self.role = <span className="text-green-400">"Full Stack Dev"</span></p>
                          <p>self.stack = [<span className="text-green-400">"Python"</span>, <span className="text-green-400">"React"</span>, <span className="text-green-400">"Flask"</span>]</p>
                       </div>
                       <p className="mb-2"><span className="text-purple-400">def</span> <span className="text-blue-400">build_future</span>(self):</p>
                       <div className="pl-8">
                          <p><span className="text-purple-400">return</span> <span className="text-green-400">"Innovation"</span></p>
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
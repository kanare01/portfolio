import React from 'react';
import { Award, BookOpen, Coffee } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              Hello! I'm <span className="font-bold text-primary-600 dark:text-primary-400">Leon Kanari</span>, a passionate software developer based in Nairobi. I recently graduated from <span className="font-semibold text-slate-900 dark:text-white">Moringa School</span>, where I honed my skills in full-stack web development.
            </p>
            <p>
              My journey into tech started with a curiosity for how things work on the internet, which quickly turned into a love for building them. I specialize in creating responsive, user-friendly applications using Python (Flask) for the backend and React for the frontend.
            </p>
            <p>
              When I'm not coding, you can find me exploring new tech trends, contributing to open-source projects, or optimizing algorithms for fun. I believe in continuous learning and building software that solves real-world problems.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg text-center border border-slate-100 dark:border-slate-700">
                <BookOpen className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-900 dark:text-white">Moringa School</h3>
                <p className="text-sm text-slate-500">Graduate</p>
              </div>
               <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg text-center border border-slate-100 dark:border-slate-700">
                <Award className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-900 dark:text-white">Experience</h3>
                <p className="text-sm text-slate-500">Full Stack Projects</p>
              </div>
               <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg text-center border border-slate-100 dark:border-slate-700">
                <Coffee className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-900 dark:text-white">Passion</h3>
                <p className="text-sm text-slate-500">Clean Code</p>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
                <div className="absolute inset-0 bg-primary-600 rounded-3xl rotate-6 opacity-20"></div>
                <div className="absolute inset-0 bg-indigo-600 rounded-3xl -rotate-6 opacity-20"></div>
                {/* Changed to a professional workspace/coding image from Unsplash */}
                <img 
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800" 
                    alt="Workspace" 
                    className="relative w-full h-full object-cover rounded-2xl shadow-xl border-4 border-white dark:border-slate-700 hover:scale-[1.02] transition-all duration-500"
                />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
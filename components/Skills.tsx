import React from 'react';
import { SKILLS_DATA } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full mb-8"></div>
          <p className="text-slate-600 dark:text-slate-300">
            The technologies and tools I use to bring ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {SKILLS_DATA.map((skill) => (
            <div 
              key={skill.name}
              className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-primary-500 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="p-4 bg-white dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300 mb-4 group-hover:text-primary-600 dark:group-hover:text-primary-400 group-hover:bg-primary-50 dark:group-hover:bg-slate-900 transition-colors">
                {skill.icon}
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white">{skill.name}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{skill.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
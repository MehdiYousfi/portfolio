import React from 'react';
import { User, Briefcase, Award, Coffee } from 'lucide-react';

const About = () => {
  const skills = [
    'React / Next.js',
    'Node.js / Express',
    'TypeScript',
    'Tailwind CSS',
    'MongoDB / PostgreSQL',
    'Git / GitHub',
    'Figma / Adobe XD',
    'APIs REST',
  ];

  const stats = [
    { icon: <Briefcase className="w-6 h-6" />, value: '50+', label: 'Projets réalisés' },
    { icon: <User className="w-6 h-6" />, value: '25+', label: 'Clients satisfaits' },
    { icon: <Award className="w-6 h-6" />, value: '3+', label: 'Ans d\'expérience' },
    { icon: <Coffee className="w-6 h-6" />, value: '∞', label: 'Cafés bus' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            À propos de moi
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-300 leading-relaxed">
                Passionné par le développement web depuis plus de 3 ans, je me spécialise dans la création 
                d'applications modernes et performantes. Mon parcours m'a mené de l'apprentissage autodidacte 
                à la collaboration avec des startups innovantes.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Je privilégie toujours l'expérience utilisateur, la performance et la maintenabilité du code. 
                Chaque projet est une opportunité de créer quelque chose d'unique et de valeur.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white mb-6">Compétences principales</h3>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="bg-gray-800 px-4 py-3 rounded-lg border border-gray-700 hover:border-blue-500 transition-all duration-300 group"
                >
                  <span className="text-gray-300 group-hover:text-blue-400 transition-colors duration-300">
                    {skill}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg border border-gray-700">
              <h4 className="text-lg font-semibold text-white mb-2">Ma philosophie</h4>
              <p className="text-gray-300 italic">
                "Le code parfait n'existe pas, mais nous pouvons toujours nous en rapprocher en apprenant continuellement et en privilégiant la simplicité."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
import React from 'react';

const About = () => {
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
          {/* Texte à gauche */}
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-gray-300 text-lg leading-relaxed">
                Passionné par le développement web depuis plus de 3 ans, je me spécialise dans la création
                d'applications modernes et performantes. Mon parcours m'a mené de l'apprentissage autodidacte
                à la collaboration avec des startups innovantes.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Je privilégie toujours l'expérience utilisateur, la performance et la maintenabilité du code.
                Chaque projet est une opportunité de créer quelque chose d'unique et de valeur.
              </p>
            </div>

            {/* Ma philosophie */}
            <div className="mt-8 p-6 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg border border-gray-700">
              <h4 className="text-xl font-semibold text-white mb-3">Ma philosophie</h4>
              <p className="text-gray-300 italic leading-relaxed">
                "Le code parfait n'existe pas, mais nous pouvons toujours nous en rapprocher en apprenant continuellement et en privilégiant la simplicité."
              </p>
            </div>
          </div>

          {/* Image à droite */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop"
                alt="Développement web"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
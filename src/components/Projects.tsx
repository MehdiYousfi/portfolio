import React from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Application e-commerce complète avec panier, paiement et gestion d\'inventaire.',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 2,
      title: 'Dashboard Analytics',
      description: 'Interface d\'administration avec graphiques interactifs et analyses en temps réel.',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Next.js', 'TypeScript', 'Chart.js', 'PostgreSQL'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 3,
      title: 'Cabinet Cognitivia',
      description: 'Site vitrine à la demande de la cliente pour son cabinet de neuropsychologie.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop',
      technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
      liveUrl: 'cabinet-cognitivia.fr',
      githubUrl: '#',
      featured: false,
    },
    {
      id: 4,
      title: 'Hakima Habab Psychologue',
      description: 'Site vitrine pour une psychologue clinicienne avec présentation des thérapies et contact.',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop',
      technologies: ['React', 'Socket.io', 'Express', 'MongoDB'],
      liveUrl: 'www.hakimahabhabpsychologue.com',
      githubUrl: '#',
      featured: false,
    },
    {
      id: 5,
      title: 'Crazee Burger',
      description: 'Site web pour un restaurant fastfood fictif avec menu interactif et commande en ligne.',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop',
      technologies: ['Node.js', 'Express', 'JWT', 'Redis'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false,
    },
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Mes projets
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Découvrez une sélection de mes réalisations récentes, alliant simplicité et performance technique.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-white mb-8">Mes réalisations</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-purple-500 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 flex space-x-1">
                    <a
                      href={project.liveUrl}
                      className="p-1.5 bg-black/60 backdrop-blur-sm rounded-md text-white hover:bg-blue-600 transition-colors duration-300"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="text-lg font-medium text-white mb-2 group-hover:text-purple-400 transition-colors duration-300">
                    {project.title}
                  </h4>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                    {project.description}
                  </p>
                  {/* <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded border border-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 text-gray-500 text-xs">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
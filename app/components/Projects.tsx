export default function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and real-time notifications.',
      tech: ['Next.js', 'Node.js', 'MongoDB', 'Stripe'],
      link: '#',
      github: '#',
    },
    {
      title: 'SaaS Dashboard',
      description: 'Analytics dashboard for tracking business metrics with real-time data visualization and reporting features.',
      tech: ['React', 'TypeScript', 'Firebase', 'Chart.js'],
      link: '#',
      github: '#',
    },
    {
      title: 'Mobile Fitness App',
      description: 'Cross-platform fitness tracking application with workout plans, nutrition guidance, and social features.',
      tech: ['React Native', 'Firebase', 'Python'],
      link: '#',
      github: '#',
    },
    {
      title: 'AI Content Generator',
      description: 'Intelligent content generation tool powered by OpenAI for creating blog posts, social media content, and more.',
      tech: ['Next.js', 'OpenAI API', 'Tailwind CSS'],
      link: '#',
      github: '#',
    },
    {
      title: 'Real Estate Portal',
      description: 'Property listing platform with advanced search filters, 3D tours, and virtual walkthroughs.',
      tech: ['Next.js', 'PostgreSQL', 'Three.js'],
      link: '#',
      github: '#',
    },
    {
      title: 'CRM System',
      description: 'Customer relationship management system with automation, analytics, and team collaboration tools.',
      tech: ['Laravel', 'Vue.js', 'MySQL'],
      link: '#',
      github: '#',
    },
  ];

  return (
    <section id="projects" className="section bg-gray-50">
      <div className="container mx-auto">
        <h2 className="section-title">Our Projects</h2>
        <p className="section-subtitle">Successful projects delivered for our clients</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-32"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-gray-900">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Technologies:</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <a href={project.link} className="text-blue-600 hover:text-blue-700 font-semibold">
                    Live →
                  </a>
                  <a href={project.github} className="text-blue-600 hover:text-blue-700 font-semibold">
                    GitHub →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

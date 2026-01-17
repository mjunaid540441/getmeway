export default function TechStack() {
  const technologies = [
    { category: 'Frontend', items: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Vue.js'] },
    { category: 'Backend', items: ['Node.js', 'Express.js', 'Laravel', 'Firebase', 'PostgreSQL'] },
    { category: 'Tools & Platforms', items: ['Git', 'Docker', 'Figma', 'AWS', 'Vercel', 'GitHub Actions'] },
    { category: 'AI & Data', items: ['Python', 'TensorFlow', 'OpenAI API', 'Machine Learning', 'Data Analytics'] },
  ];

  return (
    <section id="tech" className="section bg-white">
      <div className="container mx-auto">
        <h2 className="section-title">Technology Stack</h2>
        <p className="section-subtitle">We work with cutting-edge technologies</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg border-2 border-blue-200 hover:border-blue-400 transition-colors"
            >
              <h3 className="text-lg font-bold text-blue-600 mb-6">{tech.category}</h3>
              <div className="space-y-3">
                {tech.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

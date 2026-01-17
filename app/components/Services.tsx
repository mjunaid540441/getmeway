export default function Services() {
  const services = [
    {
      icon: '💻',
      title: 'Web Development',
      description: 'Modern, responsive web applications built with Next.js, React, and Tailwind CSS for optimal performance.',
    },
    {
      icon: '📱',
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications tailored to your business needs and user requirements.',
    },
    {
      icon: '⚙️',
      title: 'Custom Software Solutions',
      description: 'End-to-end custom software development designed specifically for your unique business challenges.',
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive designs that enhance user experience and drive engagement with your audience.',
    },
    {
      icon: '🤖',
      title: 'AI & Automation',
      description: 'Intelligent automation solutions powered by AI to streamline your business processes and workflows.',
    },
    {
      icon: '🔧',
      title: 'Technical Consultation',
      description: 'Expert guidance on architecture, technology selection, and best practices for your projects.',
    },
  ];

  return (
    <section id="services" className="section bg-gray-50">
      <div className="container mx-auto">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">Comprehensive solutions tailored to your needs</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

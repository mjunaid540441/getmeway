'use client';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="section pt-32 bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen flex items-center">
      <div className="container mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          GetMeWay
        </h2>
        <p className="text-2xl md:text-3xl text-blue-600 font-semibold mb-4">
          Building Smart Digital Solutions
        </p>
        <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
          We specialize in web development, mobile applications, and AI-powered solutions.
          From concept to deployment, we transform your ideas into powerful digital products.
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <button
            onClick={() => scrollToSection('contact')}
            className="btn btn-primary"
          >
            Get a Quote
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="btn btn-secondary"
          >
            View Projects
          </button>
        </div>
      </div>
    </section>
  );
}

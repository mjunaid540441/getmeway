'use client';

export default function Navigation() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="container flex items-center justify-between h-20">
        <h1 className="text-2xl font-bold text-blue-600">GetMeWay</h1>

        <div className="hidden md:flex gap-8">
          <button onClick={() => scrollToSection('hero')} className="hover:text-blue-600 transition">Home</button>
          <button onClick={() => scrollToSection('about')} className="hover:text-blue-600 transition">About</button>
          <button onClick={() => scrollToSection('services')} className="hover:text-blue-600 transition">Services</button>
          <button onClick={() => scrollToSection('tech')} className="hover:text-blue-600 transition">Tech Stack</button>
          <button onClick={() => scrollToSection('projects')} className="hover:text-blue-600 transition">Projects</button>
        </div>

        <button className="btn btn-primary md:hidden">Menu</button>
      </div>
    </nav>
  );
}

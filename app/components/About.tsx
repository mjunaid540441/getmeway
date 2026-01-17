export default function About() {
  return (
    <section id="about" className="section bg-white">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-title text-left mb-6">About GetMeWay</h2>
            <div className="space-y-6 text-gray-700">
              <p>
                GetMeWay is a leading software development company dedicated to delivering innovative digital solutions.
                With years of expertise, we partner with businesses to create scalable, modern applications.
              </p>
              <p>
                Our team of experienced developers and designers work collaboratively to understand your unique requirements
                and translate them into high-quality products that exceed expectations.
              </p>
              <div className="space-y-3 pt-6">
                <div className="flex items-start gap-3">
                  <span className="text-blue-600 text-2xl">✓</span>
                  <p><strong>Quality First:</strong> We prioritize code quality and best practices in every project.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-600 text-2xl">✓</span>
                  <p><strong>Scalability:</strong> Built with growth in mind, our solutions scale with your business.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-600 text-2xl">✓</span>
                  <p><strong>Modern Tech:</strong> We leverage the latest technologies and frameworks.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg p-12 h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🚀</div>
              <p className="text-gray-700 font-semibold">Innovating Digital Solutions Since Day One</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import usePageMeta from '../../hooks/usePageMeta';

const ServicesPage = () => {
  usePageMeta('Services', '/services-favicon.png');

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6 text-slate-800">Our Services</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: 'Web Development', desc: 'Crafting modern, responsive websites.' },
          { title: 'UI/UX Design', desc: 'Designing intuitive and beautiful user interfaces.' },
          { title: 'Consulting', desc: 'Expert advice to guide your digital strategy.' },
          { title: 'Mobile Apps', desc: 'Building cross-platform mobile applications.' },
          { title: 'SEO Optimization', desc: 'Improving your visibility on search engines.' },
          { title: 'Cloud Solutions', desc: 'Scalable and reliable cloud infrastructure.' },
        ].map((service, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <h2 className="text-2xl font-semibold mb-2 text-slate-700">{service.title}</h2>
            <p className="text-slate-600">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ServicesPage;
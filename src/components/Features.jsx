import React from 'react';

const Features = () => {
  const features = [
    {
      title: 'Intelligent AI-træner',
      description: 'Vores AI lærer dine svagheder at kende og tilpasser spørgsmålene, så du lærer hurtigere.',
      icon: '🤖',
    },
    {
      title: 'Officielt pensum',
      description: 'Vi dækker alt indhold fra det officielle læremateriale til indfødsretsprøven.',
      icon: '📚',
    },
    {
      title: 'Prøve-simulering',
      description: 'Tag realistiske prøver på tid, præcis som den rigtige indfødsretsprøve.',
      icon: '⏱️',
    },
    {
      title: 'Fremskridtsmåling',
      description: 'Se din statistik og følg din udvikling hen imod at blive klar til prøven.',
      icon: '📈',
    },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Hvorfor vælge vores platform?
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            Vi gør vejen til dansk statsborgerskab nemmere og mere overskuelig.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

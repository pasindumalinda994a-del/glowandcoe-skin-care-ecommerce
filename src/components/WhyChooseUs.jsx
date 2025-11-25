import React from 'react';
import SplitText from './SplitText';

const WhyChooseUs = () => {
  const features = [
    {
      id: 1,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      title: "Rose Damascena",
      description: "Powered by Rose Absolute for nourishment, hydration and renewal."
    },
    {
      id: 2,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: "Tailored Care",
      description: "Hydra, Anti Age, Purite and Nutri rituals tailored to every skin need."
    },
    {
      id: 3,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "French Expertise",
      description: "Crafted in France with high-quality natural ingredients."
    },
    {
      id: 4,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      ),
      title: "Glow & Coe AU",
      description: "Exclusive home of Valcena Paris in Australia."
    }
  ];

  return (
    <section className="w-full py-12 sm:py-16 px-4 bg-pearl-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature) => (
            <div key={feature.id} className="p-6 sm:p-8 text-center">
              <div className="flex justify-center mb-4 sm:mb-6">
                <div className="text-obsidian hover:text-rose-luxe transition-colors duration-300">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {feature.icon.props.children}
                  </svg>
                </div>
              </div>
              <SplitText
                text={feature.title}
                tag="h3"
                className="text-lg sm:text-xl font-subheading font-bold text-obsidian mb-3 sm:mb-4"
                delay={40}
                duration={0.6}
                splitType="chars"
              />
              <p className="text-sm sm:text-base text-platinum-grey leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
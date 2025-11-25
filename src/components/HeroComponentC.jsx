import React, { useState } from 'react'
import { Leaf, ShieldCheck, Heart } from 'lucide-react'
import news from '../assets/news3.webp' // Replace with your background image
import SplitText from './SplitText'

const HeroComponentC = () => {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle subscription logic here
    setEmail('')
  }

  const features = [
    {
      icon: <ShieldCheck className="w-5 h-5" />,
      text: "No Harsh Chemicals"
    },
    {
      icon: <Leaf className="w-5 h-5" />,
      text: "Plant-Based Goodness"
    },
    {
      icon: <Heart className="w-5 h-5" />,
      text: "Ethically Sourced"
    }
  ]

  return (
    <section className="w-full px-4 py-4 bg-pearl-white">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        {/* Responsive Aspect Ratio Container */}
        <div className="relative w-full min-h-[420px] sm:min-h-[380px] md:min-h-[440px] lg:min-h-[520px]">
          <div className="absolute inset-0 bg-gradient-to-br from-green-800/40 via-green-700/40 to-green-900/40 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(10,60,40,0.25)]">
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${news})` }}
            ></div>
            {/* Mobile contrast overlay for readability */}
            <div className="absolute inset-0 sm:hidden bg-black/35"></div>
            
            {/* Premium Glassy Overlay for Text Area */}
            <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-black/20 via-black/10 to-transparent"></div>
            
            {/* Botanical Elements */}
            <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-1/2 overflow-hidden">
              {/* Add your botanical elements here */}
            </div>

            {/* Content with Glassy Background */}
            <div className="relative z-10 flex items-center h-full justify-center sm:justify-start px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-6 sm:py-8">
              <div className="max-w-2xl relative mx-auto sm:mx-0 text-left">
                {/* Content */}
                <div className="relative z-20 p-4 sm:p-6">
                  <SplitText
                    text="Absolute Rose,"
                    tag="h2"
                    className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-7xl font-heading font-normal text-pearl-white mb-2 sm:mb-2 drop-shadow-lg"
                    delay={60}
                    duration={0.7}
                    splitType="chars"
                  />
                  <SplitText
                    text="Absolute Purity"
                    tag="h3"
                    className="text-3xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-subheading font-normal italic text-obsidian/75 mb-4 sm:mb-6 drop-shadow-lg"
                    delay={40}
                    duration={0.6}
                    splitType="chars"
                  />
                  
                  <SplitText
                    text="Every ingredient is straightforward and high-quality, featuring pure active essence like Rose Damascena, to provide effective and gentle well-being for your skin."
                    tag="p"
                    className="text-white/95 text-sm sm:text-base md:text-lg lg:text-xl mb-8 sm:mb-14 md:mb-16 lg:mb-16 xl:mb-20 leading-relaxed drop-shadow-md"
                    delay={20}
                    duration={0.6}
                    splitType="words"
                  />

                  {/* Feature List */}
                  <div className="flex flex-col sm:space-y-3 gap-2 sm:gap-0">
                    {features.map((feature, index) => (
                      <div key={index} className="inline-flex items-center justify-start gap-2 sm:gap-3 px-3 py-2 text-pearl-white ">
                        <span className="text-white">
                          {feature.icon}
                        </span>
                        <span className="text-xs sm:text-sm md:text-base font-medium">
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroComponentC
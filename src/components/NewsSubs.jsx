import React, { useState } from 'react'
import news from '../assets/rose2.webp' // Replace with your background image
import SplitText from './SplitText'

const NewsSubs = () => {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle subscription logic here
    setEmail('')
  }

  return (
    <section className="w-full px-4 py-4 bg-pearl-white">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 md:px-12 lg:px-16 xl:px-32">
        {/* Responsive height with 16:5 aspect ratio */}
        <div className="relative w-full min-h-[280px] sm:min-h-[340px]" style={{ aspectRatio: '16/5' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-obsidian to-obsidian/90 rounded-2xl sm:rounded-3xl overflow-hidden">
            
            {/* Right Side Image - Hidden on mobile, visible on larger screens */}
            <div className="absolute right-0 top-0 bottom-0 w-1/3 overflow-hidden hidden md:block">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${news})` }}
              ></div>
            </div>

            {/* Content */}
            <div className="relative z-10 flex items-center h-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-4 sm:py-6">
              <div className="max-w-lg">
                <SplitText
                  text="Indulge in Elegance,"
                  tag="h2"
                  className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-heading font-normal text-pearl-white mb-1 sm:mb-2"
                  delay={60}
                  duration={0.7}
                  splitType="chars"
                />
                <SplitText
                  text="Stay Updated"
                  tag="h3"
                  className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-subheading font-normal italic text-platinum-grey mb-3 sm:mb-4"
                  delay={40}
                  duration={0.6}
                  splitType="chars"
                />
                
                <SplitText
                  text="Be the first to discover our latest luxurious creations, special promotions, and skincare secrets from Paris."
                  tag="p"
                  className="text-pearl-white/80 text-xs sm:text-sm md:text-base lg:text-lg mb-8 sm:mb-16 md:mb-24 lg:mb-16 leading-relaxed"
                  delay={20}
                  duration={0.6}
                  splitType="words"
                />

                {/* Subscription Form */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <div className="flex-1">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your Email"
                      className="w-full px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 md:py-3 rounded-full text-gray-800 placeholder-gray-500 border-0 focus:outline-none focus:ring-2 focus:ring-green-300 text-xs sm:text-sm md:text-base"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    onClick={handleSubmit}
                    className="px-6 py-3 bg-obsidian hover:bg-rose-luxe text-pearl-white font-medium rounded-full transition-all duration-300 focus:outline-none text-sm"
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsSubs
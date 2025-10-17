import React, { useState, useEffect, useRef } from 'react'
import { FaBars } from 'react-icons/fa'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const lenisRef = useRef(null)

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const initLenis = async () => {
      try {
        const Lenis = (await import('lenis')).default
        const lenis = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          smoothTouch: true,
          touchMultiplier: 2,
        })

        lenisRef.current = lenis

        function raf(time) {
          lenis.raf(time)
          requestAnimationFrame(raf)
        }
        requestAnimationFrame(raf)

        return () => {
          if (lenis) {
            lenis.destroy()
          }
        }
      } catch (error) {
        console.error('Lenis initialization failed:', error)
      }
    }

    initLenis()
  }, [])

  // Initialize AOS
  useEffect(() => {
    const initAOS = async () => {
      try {
        const AOS = await import('aos')
        AOS.init({
          duration: 800,
          easing: 'ease-in-out',
          once: true,
          offset: 100,
          delay: 0,
        })
      } catch (error) {
        console.error('AOS initialization failed:', error)
      }
    }

    initAOS()
  }, [])

  // Active section detection
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'menu']
      const scrollY = window.scrollY

      sections.forEach(section => {
        const element = document.getElementById(section)
        if (element) {
          const elementTop = element.offsetTop - 100
          const elementBottom = elementTop + element.offsetHeight
          
          if (scrollY >= elementTop && scrollY < elementBottom) {
            setActiveSection(section)
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    // Initial check
    handleScroll()
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  // Common scroll function
  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId)
    if (target) {
      if (lenisRef.current) {
        // Use Lenis smooth scroll
        lenisRef.current.scrollTo(target, {
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        })
      } else {
        // Fallback to native smooth scroll
        target.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        })
      }
      setActiveSection(sectionId)
      closeMenu()
    }
  }

  // Handle navigation clicks
  const handleNavClick = (e, sectionId) => {
    e.preventDefault()
    e.stopPropagation()
    scrollToSection(sectionId)
  }

  // Handle logo click
  const handleLogoClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    scrollToSection('home')
  }

  // Handle direct anchor clicks (fallback)
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const href = e.currentTarget.getAttribute('href')
      if (href && href.startsWith('#')) {
        e.preventDefault()
        const sectionId = href.substring(1) // Remove the #
        scrollToSection(sectionId)
      }
    }

    // Add event listeners to all anchor links
    const anchors = document.querySelectorAll('a[href^="#"]')
    anchors.forEach(anchor => {
      anchor.addEventListener('click', handleAnchorClick)
    })

    return () => {
      anchors.forEach(anchor => {
        anchor.removeEventListener('click', handleAnchorClick)
      })
    }
  }, [])

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'menu', label: 'Menu' },
  ]

  return (
    <header 
      className="fixed top-0 left-0 z-50 w-full transition-colors duration-300 shadow-sm bg-white/95 backdrop-blur-sm dark:bg-gray-900/95"
      data-aos="fade-down"
      data-aos-duration="800"
    >
      <nav className="flex items-center justify-between h-16 max-w-6xl px-4 mx-auto md:h-20">
        {/* Logo - Clickable */}
        <div 
          className="flex-shrink-0 cursor-pointer" 
          data-aos="fade-right" 
          data-aos-delay="100"
          onClick={handleLogoClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              handleLogoClick(e)
            }
          }}
        >
          <img 
            src="https://i.pinimg.com/736x/9b/42/20/9b42206ca18e063df9d3a1ffd8ba95fc.jpg" 
            alt="SL Foods Restaurant" 
            className="object-cover w-10 h-10 transition-transform duration-300 border-2 rounded-full md:w-12 md:h-12 border-cream-200 dark:border-gray-600 hover:scale-105"
          />
        </div>

        {/* Desktop Menu - Centered */}
        <div className="items-center justify-center flex-1 hidden space-x-8 lg:space-x-12 md:flex">
          {navItems.map((item, index) => (
            <button
              key={item.id}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`relative font-medium transition-all duration-500 px-3 py-2 group ${
                activeSection === item.id 
                  ? 'text-green-600 dark:text-green-400' 
                  : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
              data-aos="fade-down"
              data-aos-delay={200 + (index * 100)}
            >
              {item.label}
              {/* Cream color underline on hover */}
              <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-cream-400 transition-all duration-300 group-hover:w-full ${
                activeSection === item.id ? 'w-full bg-orange-600 dark:bg-green-400' : ''
              }`}></span>
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="p-2 text-xl text-gray-700 transition-all duration-300 rounded-lg cursor-pointer md:hidden dark:text-gray-300 hover:bg-cream-100 dark:hover:bg-gray-800"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          data-aos="fade-left"
          data-aos-delay="100"
          aria-label="Toggle menu"
        >
          <FaBars />
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div 
            className="absolute left-0 w-full shadow-lg bg-white/95 backdrop-blur-sm top-16 dark:bg-gray-900/95 md:hidden"
            data-aos="fade-down"
            data-aos-duration="500"
          >
            <div className="flex flex-col p-6 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative font-medium transition-all duration-300 px-4 py-3 rounded-lg group text-center ${
                    activeSection === item.id 
                      ? 'text-green-600 dark:text-green-400 bg-cream-50 dark:bg-gray-800' 
                      : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {/* Cream color underline for mobile */}
                  <span className={`absolute bottom-2 left-4 right-4 h-0.5 bg-cream-400 transition-all duration-300 ${
                    activeSection === item.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}></span>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header
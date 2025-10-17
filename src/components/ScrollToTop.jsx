import React, { useState, useEffect } from 'react'
import { BiChevronUp } from 'react-icons/bi'

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 560) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <button
      onClick={scrollToTop}
      className={`fixed right-4 bottom-6 flex justify-center items-center p-2 bg-first-color/80 rounded-md z-tooltip transition-all duration-400 hover:bg-first-color-alt ${
        isVisible ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
    >
      <BiChevronUp className="text-white text-2xl" />
    </button>
  )
}

export default ScrollToTop
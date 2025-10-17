import React from 'react'
import { FaFacebookF, FaTwitter, FaPinterestP, FaLinkedinIn, FaInstagram } from 'react-icons/fa'

export default function CTAFooter() {
  return (
    <>
      {/* Pink CTA section - Reduced height and tighter spacing */}
      <section id="cta" className="bg-[#ffb6c1] relative overflow-hidden">
        <div className="max-w-6xl px-6 py-8 mx-auto text-center sm:py-10 md:py-12">
          <h2
            data-aos="fade-up"
            className="font-playfair text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-snug text-[#111] max-w-3xl mx-auto"
          >
            Effortlessly access relevant, high-quality content exactly when you need it
          </h2>

          <div data-aos="zoom-in" className="mt-4">
            <a
              href="#"
              className="inline-block bg-[#111] text-white px-5 py-2.5 uppercase text-xs tracking-widest rounded-sm shadow-sm hover:bg-black transition"
            >
              Get Started
            </a>
          </div>

          <p data-aos="fade-up" className="mt-2 text-xs text-[#222] opacity-90">
            The media plan is 100% free.
          </p>
        </div>

        {/* Decorative SVGs */}
        <svg className="absolute hidden md:block -left-10 top-2 w-28 opacity-70" viewBox="0 0 300 200" fill="none">
          <path
            d="M10 20 C80 10, 160 40, 220 30 C260 25, 270 55, 240 80 C210 105, 140 130, 70 110 C30 95, 5 60, 10 20 Z"
            stroke="#333" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"
          />
        </svg>

        <svg className="absolute bottom-0 hidden md:block -right-10 w-36 opacity-70" viewBox="0 0 300 200" fill="none">
          <path
            d="M280 150 C230 120, 200 100, 170 90 C140 80, 110 70, 80 80 C50 90, 15 115, 10 155 C8 170, 30 180, 50 175 C90 165, 150 170, 200 190 C240 205, 280 180, 280 150 Z"
            stroke="#333" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"
          />
        </svg>
      </section>

      {/* Dark Footer - Clear contrast and reduced padding */}
      <footer className="bg-[#111] text-[#eaeaea]">
        <div className="max-w-6xl px-6 py-6 mx-auto text-center">
          <div data-aos="fade-up">
            <div className="text-2xl text-white md:text-3xl font-greatvibes">Flaunter</div>

            <div className="flex justify-center gap-5 mt-2 text-[11px] uppercase tracking-wider text-[#d0d0d0]">
              <a href="#" className="transition hover:text-white">Brands</a>
              <a href="#" className="transition hover:text-white">Media</a>
              <a href="#" className="transition hover:text-white">PR Agencies</a>
            </div>
          </div>

          <div className="border-t border-[#2b2b2b] my-4"></div>

          <div className="flex flex-col items-center gap-3">
            <nav data-aos="fade-up" className="flex flex-wrap justify-center gap-3 sm:gap-4 text-[11px] uppercase tracking-wider text-[#bdbdbd]">
              <a href="#" className="transition hover:text-white">Brand Directory</a>
              <a href="#" className="transition hover:text-white">Case Studies</a>
              <a href="#" className="transition hover:text-white">Blog</a>
              <a href="#" className="transition hover:text-white">Pricing</a>
              <a href="#" className="transition hover:text-white">FAQ</a>
              <a href="#" className="transition hover:text-white">About</a>
              <a href="#" className="transition hover:text-white">Contact</a>
            </nav>

            <div data-aos="fade-up" className="flex items-center gap-2.5 mt-1">
              {[
                { icon: <FaFacebookF />, href: '#', label: 'facebook' },
                { icon: <FaTwitter />, href: '#', label: 'twitter' },
                { icon: <FaPinterestP />, href: '#', label: 'pinterest' },
                { icon: <FaLinkedinIn />, href: '#', label: 'linkedin' },
                { icon: <FaInstagram />, href: '#', label: 'instagram' },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  aria-label={s.label}
                  className="w-7 h-7 rounded-full border border-[#333] flex items-center justify-center text-[13px] text-[#ddd] hover:bg-white hover:text-[#111] transition"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#2b2b2b]">
          <div className="max-w-6xl mx-auto px-6 py-3 text-center text-[11px] text-[#9a9a9a]">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-center md:gap-4">
              <a href="#" className="transition hover:text-white">Terms &amp; Conditions</a>
              <a href="#" className="transition hover:text-white">Privacy Policy</a>
              <span className="text-[#7c7c7c]">© 2025 Flaunter, Ltd. All rights reserved.</span>
            </div>
          </div>
        </div>

        {/* Floating chat bubble */}
        <button
          aria-label="chat"
          className="fixed bottom-4 right-4 bg-[#dfd2d4] w-9 h-9 rounded-full shadow-lg border border-white flex items-center justify-center z-40 hover:scale-105 transition"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
              stroke="#222" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
        </button>
      </footer>
    </>
  )
}

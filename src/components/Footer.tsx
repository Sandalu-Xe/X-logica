import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Logo from './Logo';
import { faFacebook, faGithub, faInstagram, faLinkedin, faTiktok, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

const footerLinks = {
  Company: [
    { name: 'About Us', to: '/about' },
    { name: 'Careers', to: '/careers' },
    { name: 'Projects', to: '/projects' },
  ],
  Services: [
    { name: 'Premium Websites', to: '/solutions' },
    { name: 'Web Applications', to: '/solutions' },
    { name: 'Mobile Application Developments', to: '/solutions' },
    { name: 'Applied AI', to: '/solutions' },
    { name: 'Workflow Automation', to: '/solutions' },
  ],
  Support: [
    { name: 'Help Center', to: '/about' },
    { name: 'Contact Us', to: '/careers' },
    { name: 'Privacy Policy', to: '/' },
    { name: 'Terms of Service', to: '/' },
  ],
};

const socialLinks = [
  { brand: faTiktok, color: "#FFFFFF", href: "https://www.tiktok.com/@xlogica.tech", title: "TikTok" },
  { brand: faInstagram, color: "url(#footer-instagram)", href: "https://www.instagram.com/xlogica.tech", title: "Instagram" },
  { brand: faFacebook, color: "#1877F2", href: "https://www.facebook.com/share/1ChbmVignv/?mibextid=wwXIfr", title: "Facebook" },
  { brand: faLinkedin, color: "#0A66C2",  href: "https://www.linkedin.com/company/xlogica/",         title: "LinkedIn"    },
  { brand: faGithub, color: "#FFFFFF",    href: "https://github.com/Sandalu-Xe",                    title: "GitHub"      },
  { brand: faWhatsapp, color: "#25D366",  href: "https://wa.me/94770037291",                         title: "WhatsApp"    },
];

export default function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <footer className="bg-black text-white pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: false }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-0 md:gap-16 mb-20"
        >
          <div className="lg:col-span-2 mb-12 md:mb-0">
            <Link to="/" className="flex items-center gap-2 mb-8">
              <Logo light />
            </Link>
            <p className="text-gray-400 text-lg leading-relaxed max-w-sm mb-10">
              Helping businesses grow through software, AI and automation.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {socialLinks.map(({ brand, color, href, title }) => (
                <a
                  key={title}
                  href={href}
                  title={title}
                  aria-label={title}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all duration-300 text-gray-400 hover:text-white"
                >
                  <svg aria-hidden="true" className="h-6 w-6" viewBox={brand === faTiktok ? `-16 -12 ${brand.icon[0] + 32} ${brand.icon[1] + 24}` : `0 0 ${brand.icon[0]} ${brand.icon[1]}`} fill={color}>
                    {brand === faInstagram && (
                      <defs>
                        <linearGradient id="footer-instagram" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop stopColor="#FFDC80" />
                          <stop offset=".3" stopColor="#F77737" />
                          <stop offset=".6" stopColor="#E1306C" />
                          <stop offset="1" stopColor="#833AB4" />
                        </linearGradient>
                      </defs>
                    )}
                    {brand === faTiktok && typeof brand.icon[4] === 'string' && (
                      <g>
                        <path d={brand.icon[4]} fill="#25F4EE" transform="translate(-16 -12)" />
                        <path d={brand.icon[4]} fill="#FE2C55" transform="translate(16 12)" />
                      </g>
                    )}
                    {[brand.icon[4]].flat().map(path => <path key={path} d={path} />)}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="border-b border-white/10 md:border-none py-5 md:py-0">
              <div
                onClick={() => setOpenSection(openSection === title ? null : title)}
                className="flex items-center justify-between cursor-pointer md:cursor-default"
              >
                <h4 className="text-sm font-bold tracking-widest uppercase text-gray-400 mb-0 md:mb-8">{title}</h4>
                <ChevronDown
                  size={16}
                  className={`text-gray-400 md:hidden transition-transform duration-300 ${openSection === title ? 'rotate-180' : ''}`}
                />
              </div>
              <div className={`overflow-hidden transition-all duration-300 md:!max-h-none md:!opacity-100 md:!mt-0 ${openSection === title ? 'max-h-[400px] opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.to}
                        className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
                      >
                        {link.name}
                        <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: false }}
          className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <p className="text-gray-500 text-sm leading-relaxed">
            © {new Date().getFullYear()} Xlogica Software & AI Solutions. All rights reserved. <br className="md:hidden" />
            <span className="hidden md:inline">  </span>

          </p>
          <div className="flex flex-col items-center md:items-end gap-2">
            <div className="font-hand text-2xl text-gray-400 ">
              Websites design & developed by <a href="https://sandaluu.com" className="text-blue-500 hover:underline focus-visible:underline">Sandalu</a> for the digital world
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: '📘', label: 'Facebook', href: '#' },
    { icon: '📷', label: 'Instagram', href: '#' },
    { icon: '🐦', label: 'Twitter', href: '#' },
    { icon: '📺', label: 'YouTube', href: '#' },
  ];

  const footerLinks = [
    {
      title: 'Navigation',
      links: [
        { label: 'Accueil', href: '#accueil' },
        { label: 'Le Processus', href: '#processus' },
        { label: 'Notre Savoir-Faire', href: '#savoir-faire' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Informations',
      links: [
        { label: 'À Propos', href: '#' },
        { label: 'Notre Histoire', href: '#' },
        { label: 'Nos Bières', href: '#' },
        { label: 'Visites', href: '#' },
      ],
    },
    {
      title: 'Légal',
      links: [
        { label: 'Mentions Légales', href: '#' },
        { label: 'Politique de Confidentialité', href: '#' },
        { label: 'CGV', href: '#' },
        { label: 'Cookies', href: '#' },
      ],
    },
  ];

  return (
    <footer
      id="contact"
      className="bg-gradient-to-b from-amber-900 to-amber-950 text-white py-12"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl">🍺</span>
              <span className="text-xl font-bold">Brasserie Artisanale</span>
            </div>
            <p className="text-amber-200 leading-relaxed">
              Créateurs de bières artisanales d'exception, alliant tradition et
              innovation pour votre plus grand plaisir.
            </p>
          </motion.div>

          {footerLinks.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <h4 className="text-lg font-bold mb-4 text-amber-400">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5, color: '#FBBF24' }}
                      className="text-amber-200 hover:text-amber-400 transition-colors duration-300 block"
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-amber-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-amber-200 mb-4 md:mb-0"
            >
              © 2024 Brasserie Artisanale. Tous droits réservés.
            </motion.p>

            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-2xl hover:text-amber-400 transition-colors duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

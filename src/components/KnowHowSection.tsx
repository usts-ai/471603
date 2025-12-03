import React from 'react';
import { motion } from 'framer-motion';

const KnowHowSection: React.FC = () => {
  const features = [
    {
      icon: '🌾',
      title: 'Ingrédients de Qualité',
      description:
        'Sélection rigoureuse des meilleurs malts, houblons et levures pour garantir une qualité exceptionnelle.',
    },
    {
      icon: '⚗️',
      title: 'Recettes Uniques',
      description:
        'Des recettes élaborées avec passion, alliant tradition et créativité pour des saveurs inimitables.',
    },
    {
      icon: '🎯',
      title: 'Contrôle Qualité',
      description:
        'Suivi rigoureux à chaque étape pour assurer la cohérence et l\'excellence de chaque brassin.',
    },
    {
      icon: '👨‍🍳',
      title: 'Maîtrise Artisanale',
      description:
        'Savoir-faire transmis de génération en génération, avec une attention portée à chaque détail.',
    },
  ];

  return (
    <section
      id="savoir-faire"
      className="py-20 bg-gradient-to-b from-white via-amber-50 to-amber-100"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Notre Savoir-Faire
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Une expertise qui se transmet et s\'enrichit, pour créer des bières
            qui racontent une histoire.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
            >
              <div className="text-6xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-amber-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl"
        >
          <div
            className="h-96 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1920&q=80)',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-amber-900/90 to-amber-800/80 flex items-center">
              <div className="container mx-auto px-4 text-white">
                <motion.h3
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="text-3xl md:text-4xl font-bold mb-4"
                >
                  Une Passion qui se Déguste
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-lg md:text-xl max-w-2xl leading-relaxed"
                >
                  Chaque brassin est une œuvre d\'art, le fruit d\'un savoir-faire
                  qui allie précision technique et créativité. Découvrez nos
                  bières artisanales, nées de la passion et du respect des
                  traditions brassicoles.
                </motion.p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default KnowHowSection;

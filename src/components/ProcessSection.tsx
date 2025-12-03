import React from 'react';
import { motion } from 'framer-motion';
import StepCard from './StepCard';

const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: 1,
      title: 'Le Maltage',
      description:
        'Transformation de l\'orge en malt par germination contrôlée, développant les enzymes nécessaires à la fermentation.',
      image:
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80',
      details: [
        'Sélection rigoureuse des grains d\'orge',
        'Germination à température contrôlée',
        'Séchage et touraillage pour développer les arômes',
      ],
    },
    {
      number: 2,
      title: 'Le Concassage',
      description:
        'Broyage du malt pour libérer l\'amidon tout en préservant l\'enveloppe des grains, essentielle pour la filtration.',
      image:
        'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=800&q=80',
      details: [
        'Concassage précis pour optimiser l\'extraction',
        'Conservation de l\'enveloppe du grain',
        'Préparation à l\'empâtage',
      ],
    },
    {
      number: 3,
      title: 'L\'Empâtage',
      description:
        'Mélange du malt concassé avec de l\'eau chaude pour activer les enzymes et convertir l\'amidon en sucres fermentescibles.',
      image:
        'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&q=80',
      details: [
        'Température contrôlée entre 65-72°C',
        'Activation des enzymes amylases',
        'Conversion de l\'amidon en maltose',
      ],
    },
    {
      number: 4,
      title: 'Le Filtrage',
      description:
        'Séparation du moût sucré des résidus de céréales, obtenant un liquide clair et riche en sucres.',
      image:
        'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&q=80',
      details: [
        'Filtration à travers le lit de drêches',
        'Rinçage pour récupérer tous les sucres',
        'Obtention d\'un moût limpide',
      ],
    },
    {
      number: 5,
      title: 'L\'Ébullition et le Houblonnage',
      description:
        'Ébullition du moût avec ajout de houblon pour l\'amertume, l\'arôme et la stérilisation du liquide.',
      image:
        'https://images.unsplash.com/photo-1608270586621-1a0d527a32e9?w=800&q=80',
      details: [
        'Ébullition pendant 60-90 minutes',
        'Ajout de houblon pour l\'amertume',
        'Ajout tardif pour les arômes',
      ],
    },
    {
      number: 6,
      title: 'La Fermentation',
      description:
        'Transformation des sucres en alcool et en CO₂ par les levures, créant les saveurs caractéristiques de la bière.',
      image:
        'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80',
      details: [
        'Inoculation avec des levures sélectionnées',
        'Fermentation primaire à température contrôlée',
        'Développement des arômes et de la carbonatation',
      ],
    },
    {
      number: 7,
      title: 'La Maturation',
      description:
        'Repos de la bière pour affiner les saveurs, réduire les arômes indésirables et stabiliser le produit final.',
      image:
        'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80',
      details: [
        'Maturation à basse température',
        'Affinage des saveurs',
        'Clarification naturelle',
      ],
    },
    {
      number: 8,
      title: 'La Mise en Bouteille',
      description:
        'Conditionnement final avec ajout de sucre pour la refermentation en bouteille ou carbonatation directe.',
      image:
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80',
      details: [
        'Conditionnement soigneux',
        'Refermentation en bouteille pour certaines bières',
        'Étiquetage et stockage',
      ],
    },
  ];

  return (
    <section
      id="processus"
      className="py-20 bg-gradient-to-b from-amber-50 to-white"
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
            Le Processus de Fabrication
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Huit étapes essentielles pour créer une bière d'exception, alliant
            tradition et innovation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <StepCard key={step.number} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;

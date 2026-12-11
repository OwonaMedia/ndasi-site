/*
 * NDASI – Produktdaten für den Product Explorer (assets/product-explorer.js)
 * Quelle: Katalogseiten products.html / products-fr.html (Stand der Spiegelung 11.12.2026).
 * Alle Angaben (Namen, Preise, Specs) sind von den Live-Seiten übernommen.
 * Pflege: Produkt hier ändern -> ändert sich auf allen Seiten, die den Explorer einbinden.
 */
window.NDASI_PRODUCTS = {
  categories: {
    hollow: { en: "Hollow Blocks", fr: "Blocs Creux" },
    pavers: { en: "Interlocking Concrete Pavers", fr: "Pavés en Béton Auto-bloquants" },
    seb: { en: "Stabilised Earth Blocks (SEB)", fr: "Blocs de Terre Stabilisée (SEB)" }
  },
  strings: {
    en: {
      order: "Order in the shop",
      orderUrl: "https://ndasi.com/shop/en/",
      whatsapp: "Get a quote on WhatsApp",
      whatsappUrl: "https://wa.me/237651322591?text=Hello%21%20I%27m%20interested%20in%20your%20products%20and%20would%20like%20to%20get%20a%20quote.",
      deliveryNote: "Delivery included in Yaoundé. Outside Yaoundé: delivery fees calculated after the order.",
      specs: "Specifications",
      close: "Close",
      details: "Product details"
    },
    fr: {
      order: "Commander dans la boutique",
      orderUrl: "https://ndasi.com/shop/",
      whatsapp: "Demander un devis sur WhatsApp",
      whatsappUrl: "https://wa.me/237651322591?text=Bonjour%21%20Je%20suis%20int%C3%A9ress%C3%A9%20par%20vos%20mat%C3%A9riaux%20de%20construction.",
      deliveryNote: "Livraison incluse dans la ville de Yaoundé. Hors Yaoundé : frais de livraison calculés après commande.",
      specs: "Spécifications",
      close: "Fermer",
      details: "Détails du produit"
    }
  },
  products: [
    {
      id: "hb-400x120x200",
      category: "hollow",
      badge: null,
      image: "400x120x200.png",
      name: { en: "400×120×200 mm Hollow Block", fr: "400×120×200 mm Bloc Creux" },
      desc: {
        en: "Standard construction block with excellent dimensional accuracy.",
        fr: "Bloc de construction standard avec excellente précision dimensionnelle."
      },
      price: { en: "375 Fcfa / unit", fr: "375 Fcfa / unité" },
      specs: {
        en: [["Dimensions", "400×120×200mm"], ["Strength", "> 5MPa"], ["Applications", "Interior walls, partitions"]],
        fr: [["Dimensions", "400×120×200mm"], ["Résistance", "> 5MPa"], ["Applications", "Murs intérieurs, cloisons"]]
      }
    },
    {
      id: "hb-400x150x200",
      category: "hollow",
      badge: { en: "BESTSELLER", fr: "BESTSELLER" },
      image: "400x150x200.jpg",
      name: { en: "400×150×200 mm Hollow Block", fr: "400×150×200 mm Bloc Creux" },
      desc: {
        en: "Most popular size for residential and commercial construction.",
        fr: "Taille la plus populaire pour la construction résidentielle et commerciale."
      },
      price: { en: "375 Fcfa / unit", fr: "375 Fcfa / unité" },
      specs: {
        en: [["Dimensions", "400×150×200mm"], ["Strength", "> 5MPa"], ["Applications", "Load-bearing walls"]],
        fr: [["Dimensions", "400×150×200mm"], ["Résistance", "> 5MPa"], ["Applications", "Murs porteurs"]]
      }
    },
    {
      id: "hb-500x150x200",
      category: "hollow",
      badge: { en: "HEAVY DUTY", fr: "USAGE LOURD" },
      image: "500x150x200.png",
      name: { en: "500×150×200 mm Hollow Block", fr: "500×150×200 mm Bloc Creux" },
      desc: {
        en: "Extra-wide blocks for ceiling support and heavy structural applications.",
        fr: "Blocs extra-larges pour le support de plafond et applications structurelles lourdes."
      },
      price: { en: "550 Fcfa / unit", fr: "550 Fcfa / unité" },
      specs: {
        en: [["Dimensions", "500×150×200mm"], ["Strength", "> 5MPa"], ["Applications", "Ceilings, lintels, beams"]],
        fr: [["Dimensions", "500×150×200mm"], ["Résistance", "> 5MPa"], ["Applications", "Plafonds, linteaux, poutres"]]
      }
    },
    {
      id: "hb-foundation",
      category: "hollow",
      badge: { en: "FOUNDATION", fr: "FONDATION" },
      image: "400x150x200.jpg",
      name: { en: "Foundation blocks (Briques de fondation)", fr: "Briques de fondation (Foundation blocks)" },
      desc: {
        en: "Blocks for foundations, at the official NDASI tariff.",
        fr: "Briques destinées aux fondations, selon le tarif officiel NDASI."
      },
      price: { en: "450 Fcfa / unit", fr: "450 Fcfa / unité" },
      specs: {
        en: [["Applications", "Foundations"]],
        fr: [["Applications", "Fondations"]]
      }
    },
    {
      id: "pavers-range",
      category: "pavers",
      badge: { en: "PREMIUM", fr: "PREMIUM" },
      image: "pavers_all.jpg",
      name: { en: "Complete Paver Range", fr: "Gamme Complète de Pavés" },
      desc: {
        en: "Professional interlocking concrete pavers with various patterns and colors.",
        fr: "Pavés en béton auto-bloquants professionnels avec différents motifs et couleurs."
      },
      price: { en: "12,000 FCFA / m²", fr: "12 000 FCFA / m²" },
      specs: {
        en: [["Dimensions", "200×100×60mm"], ["Finish", "Exposed Aggregate"], ["Coverage", "42 units / m²"], ["Colors", "Grey, Terracotta, Charcoal"]],
        fr: [["Dimensions", "200×100×60mm"], ["Finition", "Agrégat exposé"], ["Couverture", "42 unités / m²"], ["Couleurs", "Gris, Terracotta, Charbon"]]
      }
    },
    {
      id: "pavers-detail",
      category: "pavers",
      badge: null,
      image: "IMG_3056.jpg",
      name: { en: "Premium Quality Detail", fr: "Détail Qualité Premium" },
      desc: {
        en: "High-resolution view showing the superior surface finish and precision manufacturing.",
        fr: "Vue haute résolution montrant la finition de surface supérieure et la fabrication de précision."
      },
      price: { en: "12,000 FCFA / m²", fr: "12 000 FCFA / m²" },
      specs: {
        en: [["Strength", "> 40MPa"], ["Abrasion", "High Resistance"], ["Applications", "Heavy traffic areas"]],
        fr: [["Résistance", "> 40MPa"], ["Abrasion", "Haute résistance"], ["Applications", "Zones à fort trafic"]]
      }
    },
    {
      id: "pavers-single",
      category: "pavers",
      badge: null,
      image: "paver.png",
      name: { en: "Individual Installation", fr: "Installation Individuelle" },
      desc: {
        en: "Perfect for custom landscaping projects and small installations.",
        fr: "Parfait pour les projets d'aménagement paysager personnalisés et petites installations."
      },
      price: { en: "12,000 FCFA / m²", fr: "12 000 FCFA / m²" },
      specs: {
        en: [["Interlocking", "Yes"], ["Installation", "Sand bedding"], ["Maintenance", "Low"]],
        fr: [["Auto-bloquant", "Oui"], ["Installation", "Lit de sable"], ["Entretien", "Faible"]]
      }
    },
    {
      id: "seb-interlocking",
      category: "seb",
      badge: { en: "CARBON NEGATIVE", fr: "NÉGATIF CARBONE" },
      image: "mud-interlocking-wall-bricks-500x500.webp",
      name: { en: "Interlocking Earth Bricks", fr: "Briques de Terre Auto-bloquantes" },
      desc: {
        en: "Compressed earth blocks made from 90% local soil and 10% cement stabilizer.",
        fr: "Blocs de terre compressée fabriqués à partir de 90% de terre locale et 10% de stabilisant ciment."
      },
      price: { en: "300 Fcfa / unit", fr: "300 Fcfa / unité" },
      specs: {
        en: [["Dimensions", "300×150×100mm"], ["Strength", "3.5 - 5MPa"], ["Thermal Mass", "High (natural cooling)"]],
        fr: [["Dimensions", "300×150×100mm"], ["Résistance", "3.5 - 5MPa"], ["Masse thermique", "Élevée (refroidissement naturel)"]]
      }
    },
    {
      id: "seb-manufacturing",
      category: "seb",
      badge: null,
      image: "Geobeton-Hr5-10-Interlocking-Clay-Rammed-Compressed-Earth-Mud-Earth-Block-Press-Machines.avif",
      name: { en: "Advanced Manufacturing", fr: "Fabrication Avancée" },
      desc: {
        en: "Precision hydraulic pressing ensures consistent quality and dimensional accuracy.",
        fr: "Presse hydraulique de précision assurant une qualité et une précision dimensionnelle constantes."
      },
      price: { en: "300 Fcfa / unit", fr: "300 Fcfa / unité" },
      specs: {
        en: [["Process", "Hydraulic Compression"], ["Capacity", "1000 blocks/day"], ["Quality", "ISO Certified"]],
        fr: [["Processus", "Compression hydraulique"], ["Capacité", "1000 blocs/jour"], ["Qualité", "Certifié ISO"]]
      }
    },
    {
      id: "seb-eco",
      category: "seb",
      badge: null,
      image: "product-jpeg-500x500.webp",
      name: { en: "Eco-Friendly Solutions", fr: "Solutions Éco-Friendly" },
      desc: {
        en: "Complete sustainable building system with carbon-negative environmental impact.",
        fr: "Système de construction durable complet avec impact environnemental négatif en carbone."
      },
      price: { en: "300 Fcfa / unit", fr: "300 Fcfa / unité" },
      specs: {
        en: [["CO2 Footprint", "Negative"], ["Thermal Insulation", "Superior"], ["Moisture Regulation", "Natural"]],
        fr: [["Empreinte CO2", "Négative"], ["Isolation thermique", "Supérieure"], ["Régulation de l'humidité", "Naturelle"]]
      }
    }
  ]
};

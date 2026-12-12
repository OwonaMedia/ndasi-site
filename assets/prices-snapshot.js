/* Snapshot of assets/prices.json — fallback if the live fetch fails (Phase 3, ch. 0.4). Regenerate on every price update. */
window.NDASI_PRICES_SNAPSHOT = {
 "meta": {
  "researchDate": "2026-12-12",
  "currency": "XAF",
  "version": 4,
  "note": "Derived from prices-multi-source.json (71 entries) + prices-draft.json sections (climate, labor, solar, generator, transport). Up to 3 comparable sources per material; calculators use the cheapest comparable price by default and show every source; estimates and non-comparable references are marked."
 },
 "regions": [
  "yaounde",
  "douala",
  "limbe",
  "buea",
  "kribi"
 ],
 "regionLabels": {
  "yaounde": "Yaoundé",
  "douala": "Douala",
  "limbe": "Limbe",
  "buea": "Buea",
  "kribi": "Kribi"
 },
 "materials": {
  "cement50kg_42_5": {
   "label": {
    "en": "Cement 42.5R, 50 kg bag",
    "fr": "Ciment 42.5R, sac de 50 kg"
   },
   "unit": "FCFA / 50 kg bag",
   "spec": "42.5R · 50 kg",
   "byRegion": {
    "yaounde": {
     "sources": [
      {
       "name": "Mincommerce-Homologation via F2 CAD Academy (Mira 42.5R)",
       "price": 5000,
       "class": "homologation",
       "date": "Homologation Ende 2023",
       "url": "https://www.f2cadacademy.com/2026/11/prix-ciment-cameroun.html",
       "spec": "Mira 42.5R"
      },
      {
       "name": "Sahara Wire / Cameroon Tribune (Händler Mvog-Mbi, Yaoundé)",
       "price": 5000,
       "class": "market",
       "date": "ca. Nov. 2026",
       "url": "https://saharawire.com/article/cameroon-s-construction-materials-prices-skyrocket",
       "spec": "Mira (dort 'Miraco') 42.5"
      },
      {
       "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Cimencam Robust 42.5R)",
       "price": 5200,
       "class": "homologation",
       "date": "Homologation Ende 2023; Seite aktualisiert 04.05.2026",
       "url": "https://infospratiques.cm/prix-ciment-cameroun/",
       "spec": "Cimencam Robust 42.5R"
      }
     ]
    },
    "douala": {
     "sources": [
      {
       "name": "Mincommerce-Homologation via F2 CAD Academy (Mira 42.5R)",
       "price": 4700,
       "class": "homologation",
       "date": "Homologation Ende 2023",
       "url": "https://www.f2cadacademy.com/2026/11/prix-ciment-cameroun.html",
       "spec": "Mira 42.5R"
      },
      {
       "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Cimencam Robust 42.5R)",
       "price": 4900,
       "class": "homologation",
       "date": "Homologation Ende 2023; Seite aktualisiert 04.05.2026",
       "url": "https://infospratiques.cm/prix-ciment-cameroun/",
       "spec": "Cimencam Robust 42.5R"
      },
      {
       "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Dangote 42.5R)",
       "price": 5000,
       "class": "homologation",
       "date": "Homologation Ende 2023",
       "url": "https://infospratiques.cm/prix-ciment-cameroun/",
       "spec": "Dangote 42.5R"
      }
     ]
    },
    "limbe": {
     "sources": [
      {
       "name": "TATA HARDWARE GROUP, Buea (Facebook-Werbung, Promo)",
       "price": 5000,
       "class": "market",
       "date": "23.10.2026",
       "url": "https://www.facebook.com/groups/802824817515037/permalink/1819756495821859/",
       "spec": "Dangote 42.5R, Promo"
      },
      {
       "name": "NNANG GROUP Company Ltd, Limbe/Buea (Fako)",
       "price": 5300,
       "class": "market",
       "date": "13.10.2026",
       "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid02Bz12GeWHCR8Anoc6DL7rbobDDoYW2rUR4GJQn8msELKE1RKf2hwyGj3gpnzWGwmol&id=61593570737522",
       "spec": "Dangote Robust 42.5"
      }
     ]
    },
    "buea": {
     "sources": [
      {
       "name": "TATA HARDWARE GROUP, Buea (Facebook-Werbung, Promo)",
       "price": 5000,
       "class": "market",
       "date": "23.10.2026",
       "url": "https://www.facebook.com/groups/802824817515037/permalink/1819756495821859/",
       "spec": "Dangote 42.5R, Promo"
      },
      {
       "name": "NNANG GROUP Company Ltd, Limbe/Buea (Fako)",
       "price": 5300,
       "class": "market",
       "date": "13.10.2026",
       "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid02Bz12GeWHCR8Anoc6DL7rbobDDoYW2rUR4GJQn8msELKE1RKf2hwyGj3gpnzWGwmol&id=61593570737522",
       "spec": "Dangote Robust 42.5"
      }
     ]
    },
    "kribi": {
     "sources": [
      {
       "name": "NDASI research estimate — no current dealer price found for Kribi (data gap)",
       "price": 5200,
       "class": "estimate",
       "date": "2026-12-12",
       "url": "",
       "note": "Estimate based on Yaoundé/South-West values — please check locally"
      }
     ]
    }
   }
  },
  "cement50kg_32_5": {
   "label": {
    "en": "Cement 32.5R, 50 kg bag",
    "fr": "Ciment 32.5R, sac de 50 kg"
   },
   "unit": "FCFA / 50 kg bag",
   "spec": "32.5R · 50 kg",
   "byRegion": {
    "yaounde": {
     "sources": [
      {
       "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Cimencam Multix 32.5R)",
       "price": 4600,
       "class": "homologation",
       "date": "Homologation Ende 2023; Seite aktualisiert 04.05.2026",
       "url": "https://infospratiques.cm/prix-ciment-cameroun/",
       "spec": "Cimencam Multix 32.5R"
      },
      {
       "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Dangote 32.5R)",
       "price": 4750,
       "class": "homologation",
       "date": "Homologation Ende 2023",
       "url": "https://infospratiques.cm/prix-ciment-cameroun/",
       "spec": "Dangote 32.5R"
      },
      {
       "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (CIMAF 32.5R)",
       "price": 4750,
       "class": "homologation",
       "date": "Homologation Ende 2023",
       "url": "https://infospratiques.cm/prix-ciment-cameroun/",
       "spec": "CIMAF 32.5R"
      }
     ]
    },
    "douala": {
     "sources": [
      {
       "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Cimencam Multix 32.5R)",
       "price": 4300,
       "class": "homologation",
       "date": "Homologation Ende 2023; Seite aktualisiert 04.05.2026",
       "url": "https://infospratiques.cm/prix-ciment-cameroun/",
       "spec": "Cimencam Multix 32.5R"
      },
      {
       "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Dangote Falcon 32.5R)",
       "price": 4450,
       "class": "homologation",
       "date": "Homologation Ende 2023 (Kommuniqués 27.11./08.12.2023)",
       "url": "https://infospratiques.cm/prix-ciment-cameroun/",
       "spec": "Dangote 32.5R (Falcon)"
      },
      {
       "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (CIMAF 32.5R)",
       "price": 4450,
       "class": "homologation",
       "date": "Homologation Ende 2023",
       "url": "https://infospratiques.cm/prix-ciment-cameroun/",
       "spec": "CIMAF 32.5R"
      }
     ]
    },
    "buea": {
     "sources": [
      {
       "name": "TATA HARDWARE GROUP, Buea (Facebook-Werbung, Promo)",
       "price": 4200,
       "class": "market",
       "date": "23.10.2026",
       "url": "https://www.facebook.com/groups/802824817515037/permalink/1819756495821859/",
       "spec": "Dangote 32.5R, Promo"
      }
     ]
    },
    "limbe": {
     "sources": [
      {
       "name": "NDASI research estimate — no separate Limbe record",
       "price": 4700,
       "class": "estimate",
       "date": "2026-12-12",
       "url": "",
       "note": "Estimate based on Yaoundé value"
      }
     ]
    },
    "kribi": {
     "sources": [
      {
       "name": "NDASI research estimate — no current dealer price found for Kribi (data gap)",
       "price": 4700,
       "class": "estimate",
       "date": "2026-12-12",
       "url": "",
       "note": "Estimate — please check locally"
      }
     ]
    }
   }
  },
  "sand": {
   "label": {
    "en": "Sand",
    "fr": "Sable"
   },
   "unit": "FCFA/m³",
   "spec": "per m³",
   "variants": {
    "delivered": {
     "label": {
      "en": "Sand, delivered to site",
      "fr": "Sable, livré sur chantier"
     },
     "sources": [
      {
       "name": "Devis Mur de Clôture, Kotto – Douala V (konkreter Devis)",
       "price": 15000,
       "class": "market",
       "date": "Sept. 2026",
       "url": "https://www.fichier-pdf.fr/2026/10/25/devismurcloture-alexandre-mvondo/devismurcloture-alexandre-mvondo.pdf",
       "spec": "Flusssand, gesiebt, geliefert"
      },
      {
       "name": "CAW & Partners (Fachblog)",
       "price": 15000,
       "class": "market",
       "date": "Abruf 12.12.2026",
       "url": "https://www.cawandpartners.com/sable-a-maconner-ou-en-trouver-de-qualite-au-cameroun",
       "spec": "Sand gesiebt, geliefert"
      },
      {
       "name": "CAW & Partners (Fachblog)",
       "price": 12000,
       "class": "market",
       "date": "Abruf 12.12.2026",
       "url": "https://www.cawandpartners.com/sable-a-maconner-ou-en-trouver-de-qualite-au-cameroun",
       "spec": "Sand geliefert"
      }
     ]
    },
    "depot": {
     "label": {
      "en": "Sand, at depot",
      "fr": "Sable, au dépôt"
     },
     "sources": [
      {
       "name": "F2 CAD Academy (nach infospratiques.cm)",
       "price": 6000,
       "class": "market",
       "date": "2026 (nach Infos Pratiques Apr./Mai 2026)",
       "url": "https://www.f2cadacademy.com/2026/11/cout-construction-maison-cameroun.html",
       "spec": "Sand allgemein, ab Depot"
      }
     ]
    }
   }
  },
  "gravel": {
   "label": {
    "en": "Gravel / crushed granite",
    "fr": "Gravier / granite concassé"
   },
   "unit": "FCFA/m³",
   "spec": "per m³",
   "variants": {
    "delivered": {
     "label": {
      "en": "Gravel, delivered to site",
      "fr": "Gravier, livré sur chantier"
     },
     "sources": [
      {
       "name": "Devis Mur de Clôture, Kotto – Douala V (konkreter Devis)",
       "price": 20000,
       "class": "market",
       "date": "Sept. 2026",
       "url": "https://www.fichier-pdf.fr/2026/10/25/devismurcloture-alexandre-mvondo/devismurcloture-alexandre-mvondo.pdf",
       "spec": "Kies geliefert"
      }
     ]
    },
    "depot": {
     "label": {
      "en": "Gravel, at depot",
      "fr": "Gravier, au dépôt"
     },
     "sources": [
      {
       "name": "F2 CAD Academy (nach infospratiques.cm)",
       "price": 8000,
       "class": "market",
       "date": "2026",
       "url": "https://www.f2cadacademy.com/2026/11/cout-construction-maison-cameroun.html",
       "spec": "Kies/Granit allgemein, ab Depot"
      },
      {
       "name": "TEGNO Building Entreprise, Douala-Logbessou (Facebook)",
       "price": 12000,
       "class": "market",
       "date": "30.10.2026",
       "url": "https://www.facebook.com/tegnovictorbuildingandbtp/posts/pfbid02QyLnRpjsZPpbK7Fen16DEURMLGUPhPnV4s9ZvnKDDQkMQNqcpwdNHi6kdqQ6zByKl",
       "spec": "Kies ab Logbessou"
      }
     ]
    }
   }
  },
  "steelBar12m": {
   "unit": "FCFA / 12 m bar",
   "byDiameter": {
    "6": {
     "sources": [
      {
       "name": "Mincommerce-Homologation 21.10.2023 via Cameroon Steel White Paper (EcoMatin)",
       "price": 1532,
       "class": "homologation",
       "date": "21.10.2023",
       "url": "https://www.cameroon-steel.com/fr/bibliotheque/market-outlook/prices/"
      },
      {
       "name": "Sahara Wire (Markt Yaoundé)",
       "price": 1600,
       "class": "market",
       "date": "ca. Nov. 2026",
       "url": "https://saharawire.com/article/cameroon-s-construction-materials-prices-skyrocket"
      },
      {
       "name": "China Shop CM (Online-Shop)",
       "price": 1690,
       "class": "vendor_online",
       "date": "Abruf 12.12.2026",
       "url": "https://www.chinashop.cm/products"
      }
     ]
    },
    "8": {
     "sources": [
      {
       "name": "Sahara Wire (Markt Yaoundé)",
       "price": 2950,
       "class": "market",
       "date": "ca. Nov. 2026",
       "url": "https://saharawire.com/article/cameroon-s-construction-materials-prices-skyrocket"
      },
      {
       "name": "Mincommerce-Homologation 21.10.2023 via Cameroon Steel White Paper (EcoMatin)",
       "price": 3070,
       "class": "homologation",
       "date": "21.10.2023",
       "url": "https://www.cameroon-steel.com/fr/bibliotheque/market-outlook/prices/"
      },
      {
       "name": "BCST Buildings (Preisliste 2024)",
       "price": 3300,
       "class": "market",
       "date": "2024",
       "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024"
      }
     ]
    },
    "10": {
     "sources": [
      {
       "name": "Sahara Wire (Markt Yaoundé)",
       "price": 4520,
       "class": "market",
       "date": "ca. Nov. 2026",
       "url": "https://saharawire.com/article/cameroon-s-construction-materials-prices-skyrocket"
      },
      {
       "name": "Mincommerce-Homologation 21.10.2023 via Cameroon Steel White Paper (EcoMatin)",
       "price": 4700,
       "class": "homologation",
       "date": "21.10.2023",
       "url": "https://www.cameroon-steel.com/fr/bibliotheque/market-outlook/prices/"
      },
      {
       "name": "BCST Buildings (Preisliste 2024)",
       "price": 5000,
       "class": "market",
       "date": "2024",
       "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024"
      }
     ]
    },
    "12": {
     "sources": [
      {
       "name": "Mincommerce-Homologation 21.10.2023 via Cameroon Steel White Paper (EcoMatin)",
       "price": 6400,
       "class": "homologation",
       "date": "21.10.2023",
       "url": "https://www.cameroon-steel.com/fr/bibliotheque/market-outlook/prices/"
      },
      {
       "name": "Sahara Wire (Markt Yaoundé)",
       "price": 6450,
       "class": "market",
       "date": "ca. Nov. 2026",
       "url": "https://saharawire.com/article/cameroon-s-construction-materials-prices-skyrocket"
      },
      {
       "name": "China Shop CM (Online-Shop)",
       "price": 6790,
       "class": "vendor_online",
       "date": "Abruf 12.12.2026",
       "url": "https://www.chinashop.cm/products"
      }
     ]
    },
    "14": {
     "sources": [
      {
       "name": "Infos Pratiques Cameroun (Marktspanne)",
       "price": 7500,
       "class": "market",
       "date": "Apr./Mai 2026",
       "url": "https://infospratiques.cm/prix-fer-beton-cameroun/"
      },
      {
       "name": "Devis Immeuble R+3 à Kribi (Scribd)",
       "price": 8500,
       "class": "market",
       "date": "undatiert (älterer Devis); Abruf 12.12.2026",
       "url": "https://fr.scribd.com/document/684028199/DEVIS-r-3-KRIBI"
      }
     ]
    },
    "16": {
     "sources": [
      {
       "name": "Infos Pratiques Cameroun (Marktspanne)",
       "price": 10000,
       "class": "market",
       "date": "Apr./Mai 2026",
       "url": "https://infospratiques.cm/prix-fer-beton-cameroun/"
      },
      {
       "name": "Nopalaba / Kribi BTP (Online-Listing)",
       "price": 11500,
       "class": "vendor_online",
       "date": "Abruf 12.12.2026",
       "url": "https://nopalaba.com/cm/fr/categories/bricolage-et-construction?page=6"
      },
      {
       "name": "BCST Buildings (Preisliste 2024)",
       "price": 12500,
       "class": "market",
       "date": "2024",
       "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024"
      }
     ]
    },
    "20": {
     "sources": [
      {
       "name": "Infos Pratiques Cameroun (Marktspanne)",
       "price": 15000,
       "class": "market",
       "date": "Apr./Mai 2026",
       "url": "https://infospratiques.cm/prix-fer-beton-cameroun/"
      },
      {
       "name": "BCST Buildings (Preisliste 2024)",
       "price": 18500,
       "class": "market",
       "date": "2024",
       "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024"
      }
     ]
    },
    "25": {
     "sources": [
      {
       "name": "Infos Pratiques Cameroun (Marktspanne)",
       "price": 24000,
       "class": "market",
       "date": "Apr./Mai 2026",
       "url": "https://infospratiques.cm/prix-fer-beton-cameroun/"
      }
     ]
    }
   },
   "note": "Cheapest comparable source per diameter is the default. Ø25 has only one researched source (Infos Pratiques range)."
  },
  "steelPerTonneBulk": {
   "default": 500000,
   "range": [
    450000,
    550000
   ],
   "class": "market",
   "sources": [
    {
     "name": "Infos Pratiques Cameroun (Großmenge)",
     "price": 450000,
     "class": "market",
     "date": "2025/2026",
     "url": "https://infospratiques.cm/prix-fer-beton-cameroun/"
    },
    {
     "name": "Mincommerce-Homologation 2023, implizit aus Stabpreisen abgeleitet (Cameroon Steel White Paper)",
     "price": 575000,
     "class": "homologation",
     "date": "21.10.2023",
     "url": "https://www.cameroon-steel.com/fr/bibliotheque/market-outlook/prices/"
    }
   ],
   "note": "Comparison only — NOT used for the bar calculation (sources are not comparable: bulk market rate vs. homologation-implied retail rate). Widerspruch dokumentiert: homologierte Stabpreise 2023 implizieren 575.000–648.000 FCFA/t (Detailhandel)."
  },
  "roofingOndulee": {
   "options": [
    {
     "id": "alu030_3m",
     "sheetLengthM": 3,
     "labelEn": "Corrugated aluminium ≈ 0.30 mm, 3 m sheet (Yaoundé/Douala)",
     "labelFr": "Tôle ondulée aluminium ≈ 0,30 mm, plaque de 3 m (Yaoundé/Douala)",
     "sources": [
      {
       "name": "Facebook-Angebot Yaoundé-Odza (Händler)",
       "price": 4500,
       "class": "market",
       "date": "27.10.2026",
       "url": "https://www.facebook.com/groups/1382202416574399/permalink/1690834082377896/"
      },
      {
       "name": "UTAC (Hersteller/Händler, Yaoundé/Douala/Bafoussam)",
       "price": 5400,
       "class": "vendor_online",
       "date": "Abruf 12.12.2026",
       "url": "https://www.utactole.com/"
      }
     ]
    },
    {
     "id": "alu035_3m",
     "sheetLengthM": 3,
     "labelEn": "Corrugated aluminium 0.35 mm, 3 m sheet (Yaoundé)",
     "labelFr": "Tôle ondulée aluminium 0,35 mm, plaque de 3 m (Yaoundé)",
     "sources": [
      {
       "name": "FindGlocal, Händler 'Vente des tôles gros et détails', Yaoundé-Mokolo",
       "price": 5800,
       "class": "market",
       "date": "Einträge 2024–2025, letzter 19.12.2025",
       "url": "https://www.findglocal.com/CM/Yaound%C3%A9/105202858825715/Vente-des-t%C3%B4le-gros-et-d%C3%A9tails"
      }
     ]
    },
    {
     "id": "sheet2m",
     "sheetLengthM": 2,
     "labelEn": "Corrugated sheet, 2 m (Douala)",
     "labelFr": "Tôle ondulée, plaque de 2 m (Douala)",
     "sources": [
      {
       "name": "Pilote Construction SARL, Douala (Facebook)",
       "price": 4500,
       "class": "market",
       "date": "17.01.2026",
       "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid037g2rMWmRGnNjfRRy6uvEoBKYjxw3vuduGyDVfG754nnUFYBz6GFVRKNmYS8J4tncl&id=61574914854098"
      }
     ]
    }
   ],
   "nonComparable": [
    {
     "name": "China Shop CM (Online-Shop)",
     "price": 5000,
     "class": "vendor_online",
     "date": "Abruf 12.12.2026",
     "url": "https://www.chinashop.cm/products"
    },
    {
     "name": "Tôles et Accessoires Constructions (Online-Shop)",
     "price": 3000,
     "class": "vendor_online",
     "date": "Abruf 12.12.2026",
     "url": "https://www.tole-accessoires.com/boutique/toles/ondulees/aluminium-laquee-importe-ondulees/toles-ondulees-laquees-importee-vert/?v=707354872d4e"
    }
   ],
   "note": "Non-comparable listings (specification unclear) are shown on the page for reference only and never used as a default."
  },
  "roofingBac": {
   "options": [
    {
     "id": "dla_nat035",
     "pricePerM": 3000,
     "labelEn": "Bac aluminium, natural 0.35 mm — Douala (per running metre)",
     "labelFr": "Bac aluminium naturel 0,35 mm — Douala (au mètre linéaire)",
     "sources": [
      {
       "name": "Pilote Construction SARL, Douala (Facebook)",
       "price": 3000,
       "class": "market",
       "date": "17.01.2026",
       "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid037g2rMWmRGnNjfRRy6uvEoBKYjxw3vuduGyDVfG754nnUFYBz6GFVRKNmYS8J4tncl&id=61574914854098"
      }
     ]
    },
    {
     "id": "dla_pre035",
     "pricePerM": 3500,
     "labelEn": "Bac aluminium, prepainted 0.35 mm — Douala (per running metre)",
     "labelFr": "Bac aluminium prélaqué 0,35 mm — Douala (au mètre linéaire)",
     "sources": [
      {
       "name": "Pilote Construction SARL, Douala (Facebook)",
       "price": 3500,
       "class": "market",
       "date": "17.01.2026",
       "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid037g2rMWmRGnNjfRRy6uvEoBKYjxw3vuduGyDVfG754nnUFYBz6GFVRKNmYS8J4tncl&id=61574914854098"
      }
     ]
    },
    {
     "id": "yao_nat050",
     "pricePerM": 4200,
     "labelEn": "Bac aluminium, natural 0.50 mm — Yaoundé (per running metre)",
     "labelFr": "Bac aluminium naturel 0,50 mm — Yaoundé (au mètre linéaire)",
     "sources": [
      {
       "name": "Facebook-Angebot Yaoundé-Odza (Händler)",
       "price": 4200,
       "class": "market",
       "date": "27.10.2026",
       "url": "https://www.facebook.com/groups/1382202416574399/permalink/1690834082377896/"
      }
     ]
    },
    {
     "id": "dla_nat050",
     "pricePerM": 4800,
     "labelEn": "Bac aluminium, natural 0.50 mm — Douala (per running metre)",
     "labelFr": "Bac aluminium naturel 0,50 mm — Douala (au mètre linéaire)",
     "sources": [
      {
       "name": "Pilote Construction SARL, Douala (Facebook)",
       "price": 4800,
       "class": "market",
       "date": "17.01.2026",
       "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid037g2rMWmRGnNjfRRy6uvEoBKYjxw3vuduGyDVfG754nnUFYBz6GFVRKNmYS8J4tncl&id=61574914854098"
      }
     ]
    }
   ],
   "nonComparable": [
    {
     "name": "UTAC (Yaoundé/Douala/Bafoussam)",
     "price": 2700,
     "class": "vendor_online",
     "date": "Abruf 12.12.2026",
     "url": "https://www.utactole.com/"
    },
    {
     "name": "Bojos Market (Online-Shop)",
     "price": 2700,
     "class": "vendor_online",
     "date": "Abruf 12.12.2026",
     "url": "https://www.bojosmarket.com/product/tole-bac-alu-socatral-couleur-verte-ep-035-mm/"
    },
    {
     "name": "China Shop CM (Online-Shop)",
     "price": 8500,
     "class": "vendor_online",
     "date": "Abruf 12.12.2026",
     "url": "https://www.chinashop.cm/products"
    }
   ],
   "note": "Bac prices are per running metre of sheet length. Listings with an unclear unit are reference only."
  },
  "paintPerLiter": {
   "sources": [
    {
     "name": "Estimate derived from pot prices (Multiflex interior 30 kg = 29,000 FCFA; Seigneurie Pantex 800 exterior 30 kg = 68,000 FCFA) — no verified per-litre market price found",
     "price": 1750,
     "class": "estimate",
     "date": "2026-12-12",
     "url": "https://hubafrica.co/blog/prix-peinture-seigneurie-cameroun/"
    }
   ],
   "nonComparable": [
    {
     "name": "CYPE / prix-construction.info Cameroun (Kalkulationsdatenbank)",
     "price": 15104,
     "class": "market",
     "date": "Abruf 12.12.2026",
     "url": "http://www.cameroun.prix-construction.info/renovation/_bc3/FPE010_0_0_3_0_0_0_1_0_0_0_1_0.bc3"
    },
    {
     "name": "Phase-2-Schätzung aus Topfpreisen abgeleitet",
     "price": 1750,
     "class": "estimate",
     "date": "Phase 2, 12.12.2026",
     "url": "https://hubafrica.co/blog/prix-peinture-seigneurie-cameroun/"
    }
   ],
   "note": "The per-litre default is a marked estimate. The CYPE costing-database value (15,104 FCFA) rests on a different basis and is shown for reference only."
  },
  "paintPot": {
   "interior30kg": {
    "sources": [
     {
      "name": "Multiflex Officiel (Hersteller, Facebook)",
      "price": 29000,
      "class": "market",
      "date": "11.10.2025",
      "url": "https://www.facebook.com/CimentColleMultiflex/posts/pfbid0BEYwcSQfXBrjuXu32widnxUbc8riVQnzj2KeHgeQmCpkxJhTjMVJzfgM9zYMWLGal"
     }
    ]
   },
   "exterior30kg": {
    "sources": [
     {
      "name": "Hub Africa (Sekundärquelle, Händler Siobati)",
      "price": 68000,
      "class": "market",
      "date": "Artikel ca. 2024; Abruf 12.12.2026",
      "url": "https://hubafrica.co/blog/prix-peinture-seigneurie-cameroun/"
     },
     {
      "name": "China Shop CM (Online-Shop)",
      "price": 99420,
      "class": "vendor_online",
      "date": "Abruf 12.12.2026",
      "url": "https://www.chinashop.cm/products"
     }
    ]
   }
  },
  "paversMaterial": {
   "sources": [
    {
     "name": "Facebook-Angebot 'Millionnaire Takam' (Yaoundé-Mimboman / Douala-Yassa)",
     "price": 4500,
     "class": "market",
     "date": "08.11.2026",
     "url": "https://www.facebook.com/millionnaire.takam.5/posts/pfbid04YrZDjTdyDGdodxtvUpzyZfoHH33zSMLNuewFf2uYp87E9tmtEyzHVqXjv1mqHjSl"
    },
    {
     "name": "EVA Services (Kommentar-Auskunft)",
     "price": 6500,
     "class": "market",
     "date": "01.03.2026",
     "url": "https://www.facebook.com/reel/1222050093344418/"
    }
   ],
   "note": "Researched for Yaoundé/Douala. MIPROMALO road pavers 8 cm (official list) cost 10,500 FCFA/m² — a different, heavier product, shown for reference only."
  },
  "paversInstalled": {
   "default": 10750,
   "range": [
    8500,
    13000
   ],
   "class": "market",
   "sources": [
    {
     "name": "EVA Services (Komplettpaket-Angebot)",
     "price": 8500,
     "class": "market",
     "date": "01.03.2026 (Promo 'eine Woche')",
     "url": "https://www.facebook.com/reel/1222050093344418/"
    },
    {
     "name": "Clovis Takop (Unternehmer-Video)",
     "price": 13000,
     "class": "market",
     "date": "31.03.2026",
     "url": "https://www.facebook.com/reel/2694912160888073/"
    }
   ],
   "note": "Comparison value only (market complete-offer average of the researched range 8,500–13,000 FCFA/m²)."
  },
  "tilesFloor": {
   "byFormat": {
    "30x30": {
     "labelEn": "Floor tiles 30 × 30 (Douala)",
     "labelFr": "Carrelage sol 30 × 30 (Douala)",
     "sources": [
      {
       "name": "Établissement Dodicom, Douala-Logbaba (FindGlocal, Destockage-Liste)",
       "price": 4500,
       "class": "market",
       "date": "Abruf 12.12.2026",
       "url": "https://www.findglocal.com/CM/Douala/103842989413752/%C3%89tablissement-Dodicom"
      }
     ]
    },
    "60x60": {
     "labelEn": "Floor tiles 60 × 60 (Douala)",
     "labelFr": "Carrelage sol 60 × 60 (Douala)",
     "sources": [
      {
       "name": "Maison de Gros, Douala Terminus Saint-Michel (Globuya)",
       "price": 7300,
       "class": "market",
       "date": "Einträge u. a. 20.03.2026; Abruf 12.12.2026",
       "url": "https://www.globuya.com/CM/Douala/297084456822940/Maison-de-Gros"
      },
      {
       "name": "Établissement Dodicom, Douala-Logbaba (FindGlocal, Destockage-Liste)",
       "price": 9500,
       "class": "market",
       "date": "Abruf 12.12.2026",
       "url": "https://www.findglocal.com/CM/Douala/103842989413752/%C3%89tablissement-Dodicom"
      }
     ]
    }
   }
  },
  "tilesWall": {
   "byFormat": {
    "20x30": {
     "labelEn": "Wall tiles 20 × 30 (Douala)",
     "labelFr": "Faïence 20 × 30 (Douala)",
     "sources": [
      {
       "name": "Maison de Gros, Douala Terminus Saint-Michel (Globuya)",
       "price": 3500,
       "class": "market",
       "date": "Einträge u. a. 20.03.2026; Abruf 12.12.2026",
       "url": "https://www.globuya.com/CM/Douala/297084456822940/Maison-de-Gros"
      },
      {
       "name": "Établissement Dodicom, Douala-Logbaba (FindGlocal, Destockage-Liste)",
       "price": 3800,
       "class": "market",
       "date": "Abruf 12.12.2026",
       "url": "https://www.findglocal.com/CM/Douala/103842989413752/%C3%89tablissement-Dodicom"
      }
     ]
    }
   }
  },
  "tileAdhesiveBag": {
   "sources": [
    {
     "name": "China Shop CM — DECOR-COLLE, 20 kg bag",
     "price": 4300,
     "class": "vendor_online",
     "date": "2026-12-12",
     "url": "https://www.chinashop.cm/products"
    },
    {
     "name": "China Shop CM — Ciment Colle, 25 kg bag",
     "price": 6900,
     "class": "vendor_online",
     "date": "2026-12-12",
     "url": "https://www.chinashop.cm/products"
    }
   ],
   "note": "Prices are per bag and differ by bag size — set the bag-size field to the product you actually buy."
  }
 },
 "ndasiProducts": {
  "csebBlock300x150x100": {
   "unit": "FCFA/pc",
   "perM2": 33.34,
   "sources": [
    {
     "name": "NDASI eigene Preisliste (Redesign-Master, P—05)",
     "price": 300,
     "class": "vendor_online",
     "date": "Stand Phase 1 (11.12.2026)",
     "url": null,
     "spec": "CSEB 300×150×100, 10 % Zementstabilisierung, Lieferung Yaoundé inklusive"
    }
   ]
  },
  "hollowBlock400x150x200": {
   "unit": "FCFA/pc",
   "perM2": 12.5,
   "sources": [
    {
     "name": "BCST Buildings (Preisliste 2024)",
     "price": 350,
     "class": "market",
     "date": "2024; Abruf 12.12.2026",
     "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024",
     "spec": "Parpaing creux vibré 15x20x40"
    },
    {
     "name": "NDASI eigene Preisliste (Redesign-Master)",
     "price": 375,
     "class": "vendor_online",
     "date": "Stand Phase 1 (11.12.2026)",
     "url": null,
     "spec": "Hohlblock 400×150×200 (≙ 15×20×40), Lieferung Yaoundé inklusive"
    }
   ]
  },
  "hollowBlock400x120x200": {
   "unit": "FCFA/pc",
   "perM2": 12.5,
   "sources": [
    {
     "name": "NDASI price list (ndasi.com)",
     "price": 375,
     "class": "vendor_online",
     "date": "2026-12-12",
     "url": "https://ndasi.com/products.html",
     "note": "NDASI's own list price"
    }
   ]
  },
  "foundationBlock": {
   "unit": "FCFA/pc",
   "perM2": 12.5,
   "sources": [
    {
     "name": "NDASI price list (ndasi.com)",
     "price": 450,
     "class": "vendor_online",
     "date": "2026-12-12",
     "url": "https://ndasi.com/products.html",
     "note": "NDASI's own list price"
    }
   ]
  },
  "deckingBlock500x150x200": {
   "unit": "FCFA/pc",
   "perM2": 10.0,
   "sources": [
    {
     "name": "NDASI price list (ndasi.com)",
     "price": 550,
     "class": "vendor_online",
     "date": "2026-12-12",
     "url": "https://ndasi.com/products.html",
     "note": "NDASI's own list price"
    }
   ]
  },
  "paversInstalled": {
   "unit": "FCFA/m²",
   "sources": [
    {
     "name": "NDASI price list (ndasi.com)",
     "price": 12000,
     "class": "vendor_online",
     "date": "2026-12-12",
     "url": "https://ndasi.com/products.html",
     "note": "NDASI's own list price"
    }
   ]
  }
 },
 "technical": {
  "_disclaimer": "Alle technischen Werte sind Richtwerte für Mengen-/Kostenschätzung. KEINE Festigkeitsgarantie, KEIN Ersatz für Statik/Ingenieurplanung. Im Tool sichtbar ausweisen.",
  "concreteMixes": {
   "_basis": "Trockenfaktor 1,54; Zementdichte 1.440 kg/m³; Sack 50 kg = 0,0347 m³; Wasser bei w/z ≈ 0,5 abgeleitet. M-Klassen = indische/UK-Konvention, KEINE CM-Norm. Quelle: ConcreteCalculator.org / Mahelak / GenieSmag (drei Rechner identisch). Verschnitt-Empfehlung +5–10 %.",
   "dosagePractice": {
    "_note": "In CM/Frankophonie übliche Dosage-Schreibweise (Mahelak, 'site practice, not code') – im Tool ZUSÄTZLICH zu Volumenverhältnissen anbieten.",
    "options": [
     {
      "bagsPerM3": 5,
      "gravelM3PerM3": 0.8,
      "kgPerM3": 250,
      "sandM3PerM3": 0.4,
      "use": "unbewehrt"
     },
     {
      "bagsPerM3": 6,
      "gravelM3PerM3": 0.8,
      "kgPerM3": 300,
      "sandM3PerM3": 0.4,
      "use": "Fundamente"
     },
     {
      "bagsPerM3": 7,
      "gravelM3PerM3": 0.8,
      "kgPerM3": 350,
      "sandM3PerM3": 0.4,
      "use": "Stahlbeton"
     }
    ]
   },
   "mixes": [
    {
     "bagsPerM3": 8.1,
     "cementKgPerM3": 403,
     "gravelM3PerM3": 0.84,
     "note": "~M20, Stahlbeton tragend (Konvention)",
     "ratio": "1:1.5:3",
     "sandM3PerM3": 0.42,
     "waterLPerM3": 200
    },
    {
     "bagsPerM3": 6.3,
     "cementKgPerM3": 317,
     "gravelM3PerM3": 0.88,
     "note": "~M15, Standard (Decken/Fundamente)",
     "ratio": "1:2:4",
     "sandM3PerM3": 0.44,
     "waterLPerM3": 159
    },
    {
     "bagsPerM3": 4.4,
     "cementKgPerM3": 222,
     "gravelM3PerM3": 0.924,
     "note": "~M10, Mager-/Füllbeton",
     "ratio": "1:3:6",
     "sandM3PerM3": 0.462,
     "waterLPerM3": 111
    },
    {
     "bagsPerM3": 3.4,
     "cementKgPerM3": 171,
     "gravelM3PerM3": 0.948,
     "note": "~M7.5, Magerbeton (rechnerisch abgeleitet)",
     "ratio": "1:4:8",
     "sandM3PerM3": 0.474,
     "waterLPerM3": 85
    },
    {
     "bagsPerM3": 2.8,
     "cementKgPerM3": 139,
     "gravelM3PerM3": 0.963,
     "note": "~M5, Sauberkeitsschicht (rechnerisch abgeleitet)",
     "ratio": "1:5:10",
     "sandM3PerM3": 0.481,
     "waterLPerM3": 69
    }
   ],
   "sourceUrl": "https://concretecalculator.org/blog/concrete-mix-ratios/"
  },
  "densities": {
   "cementBulk": {
    "class": "technical",
    "default": 1440,
    "reliability": "hoch",
    "unit": "kg/m³"
   },
   "gravelLoose": {
    "class": "technical",
    "default": 1500,
    "range": [
     1500,
     1700
    ],
    "reliability": "mittel",
    "unit": "kg/m³"
   },
   "sandLoose": {
    "class": "technical",
    "default": 1600,
    "note": "Für t↔m³-Umrechnung; nicht CM-gemessen",
    "range": [
     1500,
     1700
    ],
    "reliability": "mittel",
    "unit": "kg/m³"
   },
   "steel": {
    "class": "official",
    "default": 7850,
    "reliability": "hoch",
    "unit": "kg/m³"
   }
  },
  "groutFormula": {
   "class": "technical",
   "examples": [
    {
     "kgPerM2": 0.16,
     "tile": "60×60, Fuge 3 mm, Tiefe 10 mm"
    },
    {
     "kgPerM2": 0.26,
     "tile": "30×30, Fuge 3 mm, Tiefe 8 mm"
    },
    {
     "kgPerM2": 0.77,
     "tile": "10×10 Mosaik, Fuge 3 mm"
    }
   ],
   "formula": "kg/m² = (A+B)/(A×B) × Fugenbreite_mm × Fugentiefe_mm × 1,6 (A,B = Fliesenmaße mm; Dichte Zementfuge ~1,6)",
   "source": "Mapei-Formel via Fachquellen"
  },
  "mortarPerM3": {
   "_basis": "Trockenfaktor 1,33 (Spanne 1,27–1,35 in Quellen; ReFormula-Rezepte liegen tiefer – Widerspruch in phase2-recherche.md dokumentiert). Quelle: Biken Shrestha/CPWD-Tabellen, TryBuildCalc.",
   "mixes": [
    {
     "bagsPerM3": 9.4,
     "cementKgPerM3": 468,
     "ratio": "1:3",
     "sandM3PerM3": 1.0,
     "use": "tragend, feuchtigkeitsbelastet"
    },
    {
     "bagsPerM3": 7.5,
     "cementKgPerM3": 375,
     "ratio": "1:4",
     "sandM3PerM3": 1.06,
     "use": "Standard Mauerwerk/Putz außen"
    },
    {
     "bagsPerM3": 6.2,
     "cementKgPerM3": 312,
     "ratio": "1:5",
     "sandM3PerM3": 1.11,
     "use": "Standard Blockmauerwerk"
    },
    {
     "bagsPerM3": 5.4,
     "cementKgPerM3": 268,
     "ratio": "1:6",
     "sandM3PerM3": 1.14,
     "use": "Trennwände, Putz innen"
    }
   ],
   "mortarShareInMasonry": {
    "class": "technical",
    "default": 0.25,
    "note": "CPWD-Wert, ziegelbasiert. Parpaing-spezifische Tabelle NICHT gefunden (Lücke) – für Hohlblock nur Näherung.",
    "reliability": "mittel",
    "unit": "m³ Mörtel je m³ Mauerwerk"
   },
   "sourceUrl": "https://bikenshrestha.com.np/blog/2022/05/16/dry-weight-of-sand-mortar/"
  },
  "paintCoverage": {
   "class": "technical",
   "default": 7,
   "range": [
    6,
    8
   ],
   "reliability": "hoch",
   "source": "Seigneurie Pancrytex TT (Hersteller/Fachhandel Bativel); üblich 2 Schichten",
   "sourceUrl": "https://bativel.com/produit/pancrytex-tt-15l/",
   "unit": "m²/l je Schicht",
   "userEditable": true
  },
  "plasterPerM2": {
   "_basis": "Faktor 1,33–1,35; Unebenheit/Waste +10 % (eben) bis +20–30 % (roh) zusätzlich. Quelle: Build-Construct Plaster Estimator.",
   "rows": [
    {
     "cementKgPerM2": 4.67,
     "ratio": "1:4",
     "sandM3PerM2": 0.013,
     "thicknessMm": 12
    },
    {
     "cementKgPerM2": 3.89,
     "ratio": "1:5",
     "sandM3PerM2": 0.0135,
     "thicknessMm": 12
    },
    {
     "cementKgPerM2": 3.33,
     "ratio": "1:6",
     "sandM3PerM2": 0.0139,
     "thicknessMm": 12
    },
    {
     "cementKgPerM2": 4.8,
     "ratio": "1:5",
     "sandM3PerM2": null,
     "thicknessMm": 15
    },
    {
     "cementKgPerM2": 7.7,
     "ratio": "1:4",
     "sandM3PerM2": null,
     "thicknessMm": 20
    }
   ],
   "sourceUrl": "https://build-construct.com/building/building-material/how-to-calculate-plaster-quantity-for-walls-cement-and-sand-estimator/"
  },
  "roofingUsefulWidths": {
   "bac": {
    "class": "technical",
    "default": 0.75,
    "reliability": "mittel",
    "source": "SOCATRAL-Herstellerangaben via Bojos Market; Dicken 0,35–0,70 mm",
    "sourceUrl": "https://www.bojosmarket.com/product/tole-bac-alu-socatral-couleur-verte-ep-035-mm/",
    "unit": "m"
   },
   "ondulee": {
    "class": "official",
    "default": 0.836,
    "reliability": "hoch",
    "source": "Prometal Datenblatt, Norm NC 100/101 : 2002-06; Standardlängen 2 m / 3 m",
    "sourceUrl": "https://prometal-cm.com/wp-content/uploads/2026/06/1100_fr.pdf?v=1782483136",
    "unit": "m"
   }
  },
  "septic": {
   "_basis": "KEINE kamerunische Bemessungsnorm online auffindbar. Praxis in CM nutzt frz. DTU 64.1 + OXFAM-Richtwerte. ⚖️ Vor Livegang behördlich klären. Tool = Vorplanung, KEINE Ausführungsfreigabe.",
   "formula": "Nutzvolumen C (l) = P × Q × R + P × S × N × F",
   "minVolumeM3": {
    "class": "technical",
    "default": 3.0,
    "note": "DTU-64.1-Praxis: 3 m³ bis 5 Hauptzimmer, +1 m³ je weiteres. Formelwert für 5 Pers. ≈ 1,2 m³ → Mindestvolumen greift; Diskrepanz im UI erklären.",
    "reliability": "mittel"
   },
   "params": {
    "F_climateFactor": {
     "default": 1
    },
    "N_yearsBetweenEmptying": {
     "default": 3,
     "userEditable": true
    },
    "Q_lPerPersonDay": {
     "class": "technical",
     "default": 60,
     "range": [
      50,
      80
     ],
     "reliability": "mittel-niedrig"
    },
    "R_retentionDays": {
     "class": "technical",
     "default": 2,
     "range": [
      1,
      3
     ],
     "reliability": "mittel-hoch",
     "source": "OXFAM Technical Brief TBN9",
     "sourceUrl": "https://inspectapedia.com/septic/Septic-Tank-Guidelines-OXFAM-TBN9.pdf"
    },
    "S_sludgeLPerPersonYear": {
     "class": "technical",
     "default": 40,
     "range": [
      25,
      60
     ],
     "reliability": "mittel",
     "source": "OXFAM TBN9; CM-Lehrwerte 30–60"
    }
   },
   "wellDistanceM": {
    "class": "technical",
    "default": 15,
    "source": "OXFAM TBN9"
   }
  },
  "steelUnitWeights": {
   "_basis": "Formel kg/m = 0,00617 × d² (d in mm) = d²/162; Stahldichte 7.850 kg/m³; Nennmasse EN 10080. Herstellerabgleich Prometal (Douala) deckungsgleich. Handelslänge CM: 12 m.",
   "rows": [
    {
     "d": 6,
     "kgPer12mBar": 2.66,
     "kgPerM": 0.222
    },
    {
     "d": 8,
     "kgPer12mBar": 4.74,
     "kgPerM": 0.395
    },
    {
     "d": 10,
     "kgPer12mBar": 7.4,
     "kgPerM": 0.617
    },
    {
     "d": 12,
     "kgPer12mBar": 10.65,
     "kgPerM": 0.888
    },
    {
     "d": 14,
     "kgPer12mBar": 14.5,
     "kgPerM": 1.208
    },
    {
     "d": 16,
     "kgPer12mBar": 18.94,
     "kgPerM": 1.578
    },
    {
     "d": 20,
     "kgPer12mBar": 29.59,
     "kgPerM": 2.466
    },
    {
     "d": 25,
     "kgPer12mBar": 46.24,
     "kgPerM": 3.853
    }
   ],
   "source": "EN 10080; Prometal Datenblatt FeE500",
   "sourceUrl": "https://prometal-cm.com/wp-content/uploads/2026/01/Fer-a-beton-FE500-Prometal.pdf"
  },
  "tileAdhesiveConsumption": {
   "_basis": "Herstellerangaben Sika/Ceresit nach Zahnkelle/Format. Default 4 kg/m² gut gestützt (Sika-Spanne 2,5–6).",
   "byTrowel": [
    {
     "kgPerM2": [
      1.5,
      2.0
     ],
     "note": "Mosaik/klein",
     "trowelMm": 4
    },
    {
     "kgPerM2": [
      2.0,
      2.7
     ],
     "note": "Wand bis 30×30",
     "trowelMm": 6
    },
    {
     "kgPerM2": [
      2.5,
      3.4
     ],
     "note": "bis 30×60",
     "trowelMm": 8
    },
    {
     "kgPerM2": [
      3.5,
      4.8
     ],
     "note": "≥60×60; Back-Buttering +1–1,5",
     "trowelMm": 12
    }
   ],
   "class": "technical",
   "default": 4,
   "range": [
    2.5,
    6
   ],
   "reliability": "hoch",
   "source": "SikaCeram Datenblätter; Ceresit CM 11",
   "sourceUrl": "https://tun.sika.com/fr/products/sikaceram-255-starflexld.html",
   "unit": "kg/m²",
   "userEditable": true
  }
 },
 "phase3Constants": {
  "_note": "Ergänzung aus Phase 3 (12.12.2026): Praxis-/Annahme-Konstanten, die in Phase 2 NICHT quellenbelegt waren. Alle als Annahme gekennzeichnet, alle benutzer-änderbar. KEINE Marktpreise.",
  "soilLooseningPct": {
   "default": 25,
   "range": [
    10,
    40
   ],
   "class": "estimate",
   "unit": "%",
   "userEditable": true,
   "note": "Auflockerung Aushub – Phase-2-Lücke Nr. 12, Annahme"
  },
  "roofing": {
   "sheetOverlapM": {
    "default": 0.2,
    "class": "estimate",
    "unit": "m",
    "userEditable": true,
    "note": "Längen-Überlappung Dachplatten, Praxis-Annahme"
   },
   "ridgeElementLengthM": {
    "default": 2.0,
    "class": "estimate",
    "unit": "m",
    "userEditable": true
   },
   "purlinSpacingM": {
    "default": 1.0,
    "class": "estimate",
    "unit": "m",
    "userEditable": true,
    "note": "Pfettenabstand, Praxis-Default ohne Normbeleg"
   },
   "rafterSpacingM": {
    "default": 0.8,
    "class": "estimate",
    "unit": "m",
    "userEditable": true
   },
   "screwsPerSheet": {
    "default": 6,
    "class": "estimate",
    "userEditable": true
   }
  },
  "paving": {
   "edgingStoneLengthM": {
    "default": 0.5,
    "class": "estimate",
    "unit": "m",
    "userEditable": true
   },
   "baseThicknessM": {
    "default": 0.15,
    "class": "estimate",
    "unit": "m",
    "userEditable": true
   }
  },
  "paint": {
   "primerCoverageM2PerL": {
    "default": 6,
    "class": "estimate",
    "unit": "m²/l",
    "userEditable": true,
    "note": "Grundierung, Richtwert Rossignol lt. Phase 2 (dort in kg genannt) – als Liter-Annahme geführt"
   },
   "doorAreaM2": {
    "default": 1.89,
    "note": "0,90 × 2,10 m Standardtür",
    "class": "estimate",
    "userEditable": true
   },
   "windowAreaM2": {
    "default": 1.44,
    "note": "1,20 × 1,20 m Standardfenster",
    "class": "estimate",
    "userEditable": true
   }
  },
  "rainwater": {
   "runoffCoefficients": {
    "metal": 0.9,
    "tile": 0.85,
    "flatConcrete": 0.7,
    "class": "estimate",
    "note": "Abflussbeiwerte, technische Standard-Annahmen, editierbar",
    "userEditable": true
   },
   "tankRoundingM3": {
    "default": 0.5,
    "note": "Speicher-Vorschlag auf 0,5-m³-Schritte aufrunden"
   }
  },
  "septic": {
   "dimensionRatio": {
    "L": 2,
    "W": 1,
    "D": 1.5,
    "class": "estimate",
    "note": "Verhältnis-Vorschlag L:B:T für Maß-Ableitung aus Volumen"
   },
   "slabThicknessM": {
    "default": 0.15,
    "class": "estimate",
    "userEditable": true
   }
  },
  "solar": {
   "simultaneityFactor": {
    "default": 0.8,
    "class": "estimate",
    "userEditable": true
   },
   "inverterSafetyFactor": {
    "default": 1.25,
    "class": "estimate"
   },
   "generatorSafetyFactor": {
    "default": 1.25,
    "class": "estimate"
   },
   "generatorPowerFactor": {
    "default": 0.8,
    "class": "estimate",
    "note": "kVA = W × 1,25 / 0,8"
   },
   "panelWpDefault": {
    "default": 550,
    "class": "estimate",
    "unit": "Wp",
    "userEditable": true
   },
   "inverterStepsKva": [
    1,
    1.5,
    2,
    3,
    5,
    7.5,
    10
   ]
  },
  "transport": {
   "truck6rouesCapacityT": {
    "default": 10,
    "class": "estimate",
    "userEditable": true,
    "note": "Tonnage in Phase 2 nicht belegt – Annahme"
   },
   "truckVolumeCapacityM3": {
    "truck20t": 12,
    "truck6roues": 7,
    "paquebot": 15,
    "class": "estimate",
    "userEditable": true,
    "note": "Ladevolumen-Annahmen, editierbar"
   }
  }
 },
 "catalog": {
  "entries": [
   {
    "material": "cement_32_5",
    "label": "Zement 32.5R, Sack 50 kg",
    "region": "douala",
    "unit": "FCFA/Sack 50 kg",
    "sources": [
     {
      "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Cimencam Multix 32.5R)",
      "price": 4300,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Cimencam Multix 32.5R",
      "region": "douala",
      "class": "homologation",
      "date": "Homologation Ende 2023; Seite aktualisiert 04.05.2026",
      "url": "https://infospratiques.cm/prix-ciment-cameroun/",
      "reliability": "hoch"
     },
     {
      "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Dangote Falcon 32.5R)",
      "price": 4450,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Dangote 32.5R (Falcon)",
      "region": "douala",
      "class": "homologation",
      "date": "Homologation Ende 2023 (Kommuniqués 27.11./08.12.2023)",
      "url": "https://infospratiques.cm/prix-ciment-cameroun/",
      "reliability": "hoch"
     },
     {
      "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (CIMAF 32.5R)",
      "price": 4450,
      "unit": "FCFA/Sack 50 kg",
      "specification": "CIMAF 32.5R",
      "region": "douala",
      "class": "homologation",
      "date": "Homologation Ende 2023",
      "url": "https://infospratiques.cm/prix-ciment-cameroun/",
      "reliability": "hoch"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 4300,
     "source": "Mincommerce-Homologation (Cimencam Multix 32.5R)",
     "class": "homologation",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Alle drei Werte sind homologierte Höchstpreise (gleiche Einheit/Region/Klasse). Achtung: Der beobachtete Markt 2026 liegt darüber (5.100–5.300 FCFA, s. Eintrag cement_generic). China Shop listet Mira CEM II/B-P 32.5 zu 4.475 FCFA ohne Ortsangabe (supplier_online, nicht regional vergleichbar)."
    ]
   },
   {
    "material": "cement_32_5",
    "label": "Zement 32.5R, Sack 50 kg",
    "region": "yaounde",
    "unit": "FCFA/Sack 50 kg",
    "sources": [
     {
      "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Cimencam Multix 32.5R)",
      "price": 4600,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Cimencam Multix 32.5R",
      "region": "yaounde",
      "class": "homologation",
      "date": "Homologation Ende 2023; Seite aktualisiert 04.05.2026",
      "url": "https://infospratiques.cm/prix-ciment-cameroun/",
      "reliability": "hoch"
     },
     {
      "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Dangote 32.5R)",
      "price": 4750,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Dangote 32.5R",
      "region": "yaounde",
      "class": "homologation",
      "date": "Homologation Ende 2023",
      "url": "https://infospratiques.cm/prix-ciment-cameroun/",
      "reliability": "hoch"
     },
     {
      "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (CIMAF 32.5R)",
      "price": 4750,
      "unit": "FCFA/Sack 50 kg",
      "specification": "CIMAF 32.5R",
      "region": "yaounde",
      "class": "homologation",
      "date": "Homologation Ende 2023",
      "url": "https://infospratiques.cm/prix-ciment-cameroun/",
      "reliability": "hoch"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 4600,
     "source": "Mincommerce-Homologation (Cimencam Multix 32.5R)",
     "class": "homologation",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar (Homologation, gleiche Einheit/Region). Markt Yaoundé 2026 liegt bei 5.100–5.300 FCFA (s. cement_generic)."
    ]
   },
   {
    "material": "cement_32_5",
    "label": "Zement 32.5R, Sack 50 kg",
    "region": "buea",
    "unit": "FCFA/Sack 50 kg",
    "sources": [
     {
      "name": "TATA HARDWARE GROUP, Buea (Facebook-Werbung, Promo)",
      "price": 4200,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Dangote 32.5R, Promo",
      "region": "buea",
      "class": "market",
      "date": "23.10.2026",
      "url": "https://www.facebook.com/groups/802824817515037/permalink/1819756495821859/",
      "reliability": "niedrig",
      "note": "Promo/Abverkauf möglich; liegt unter der Douala-Homologation (4.450)."
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 4200,
     "source": "TATA HARDWARE GROUP, Buea (Promo)",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden (Promo, Social Media). Phase-2-Schätzung für Buea: 4.700 FCFA (class estimate, kein Händlerbeleg) – nicht als Quelle gezählt."
    ]
   },
   {
    "material": "cement_42_5",
    "label": "Zement 42.5R, Sack 50 kg",
    "region": "douala",
    "unit": "FCFA/Sack 50 kg",
    "sources": [
     {
      "name": "Mincommerce-Homologation via F2 CAD Academy (Mira 42.5R)",
      "price": 4700,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Mira 42.5R",
      "region": "douala",
      "class": "homologation",
      "date": "Homologation Ende 2023",
      "url": "https://www.f2cadacademy.com/2026/11/prix-ciment-cameroun.html",
      "reliability": "mittel",
      "note": "Nur eine Quelle für den Mira-Plafond."
     },
     {
      "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Cimencam Robust 42.5R)",
      "price": 4900,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Cimencam Robust 42.5R",
      "region": "douala",
      "class": "homologation",
      "date": "Homologation Ende 2023; Seite aktualisiert 04.05.2026",
      "url": "https://infospratiques.cm/prix-ciment-cameroun/",
      "reliability": "hoch"
     },
     {
      "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Dangote 42.5R)",
      "price": 5000,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Dangote 42.5R",
      "region": "douala",
      "class": "homologation",
      "date": "Homologation Ende 2023",
      "url": "https://infospratiques.cm/prix-ciment-cameroun/",
      "reliability": "hoch"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 4700,
     "source": "Mincommerce-Homologation (Mira 42.5R)",
     "class": "homologation",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar (Homologation). CIMAF 42.5R ist ebenfalls mit 5.000 FCFA homologiert, wegen der 3-Quellen-Regel nicht gelistet. China Shop listet Mira CEM II/B-P 42.5 zu 5.100 FCFA ohne Ortsangabe (supplier_online). Markt Douala 2026 bis 5.500 FCFA."
    ]
   },
   {
    "material": "cement_42_5",
    "label": "Zement 42.5R, Sack 50 kg",
    "region": "yaounde",
    "unit": "FCFA/Sack 50 kg",
    "sources": [
     {
      "name": "Mincommerce-Homologation via F2 CAD Academy (Mira 42.5R)",
      "price": 5000,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Mira 42.5R",
      "region": "yaounde",
      "class": "homologation",
      "date": "Homologation Ende 2023",
      "url": "https://www.f2cadacademy.com/2026/11/prix-ciment-cameroun.html",
      "reliability": "mittel"
     },
     {
      "name": "Sahara Wire / Cameroon Tribune (Händler Mvog-Mbi, Yaoundé)",
      "price": 5000,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Mira (dort 'Miraco') 42.5",
      "region": "yaounde",
      "class": "market",
      "date": "ca. Nov. 2026",
      "url": "https://saharawire.com/article/cameroon-s-construction-materials-prices-skyrocket",
      "reliability": "mittel"
     },
     {
      "name": "Mincommerce-Homologation via Infos Pratiques Cameroun (Cimencam Robust 42.5R)",
      "price": 5200,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Cimencam Robust 42.5R",
      "region": "yaounde",
      "class": "homologation",
      "date": "Homologation Ende 2023; Seite aktualisiert 04.05.2026",
      "url": "https://infospratiques.cm/prix-ciment-cameroun/",
      "reliability": "hoch"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 5000,
     "source": "Mincommerce-Homologation (Mira 42.5R) / Sahara Wire Händlerpreis (Mira)",
     "class": "homologation/market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar (gleiche Einheit/Region/Spezifikation Mira 42.5R); Homologation und Marktpreis fallen hier zusammen. Dangote/CIMAF 42.5R homologiert 5.300 FCFA (3-Quellen-Regel). Sahara Wire nennt für Cimencam in Mvog-Mbi 4.700 FCFA ohne Klassenangabe – nicht in diesen Klassen-Eintrag übernommen."
    ]
   },
   {
    "material": "cement_42_5",
    "label": "Zement 42.5R, Sack 50 kg",
    "region": "fako (Limbe/Buea)",
    "unit": "FCFA/Sack 50 kg",
    "sources": [
     {
      "name": "TATA HARDWARE GROUP, Buea (Facebook-Werbung, Promo)",
      "price": 5000,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Dangote 42.5R, Promo",
      "region": "buea",
      "class": "market",
      "date": "23.10.2026",
      "url": "https://www.facebook.com/groups/802824817515037/permalink/1819756495821859/",
      "reliability": "niedrig"
     },
     {
      "name": "NNANG GROUP Company Ltd, Limbe/Buea (Fako)",
      "price": 5300,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Dangote Robust 42.5",
      "region": "fako (Limbe/Buea)",
      "class": "market",
      "date": "13.10.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid02Bz12GeWHCR8Anoc6DL7rbobDDoYW2rUR4GJQn8msELKE1RKf2hwyGj3gpnzWGwmol&id=61593570737522",
      "reliability": "mittel-niedrig"
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 5000,
     "source": "TATA HARDWARE GROUP, Buea (Promo)",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Beide Quellen gelten für den Fako-Raum; ein getrennter Limbe-Wert existiert nicht. TATA-Promo 'CIMAF Portland Composite' zu 4.100 FCFA (23.10.2026) wurde NICHT in den Vergleich genommen: Klasse im Post nicht eindeutig (42.5-Zuordnung nur aus Phase-2-Spanne abgeleitet)."
    ]
   },
   {
    "material": "cement_generic",
    "label": "Zement 50 kg, Klasse nicht spezifiziert (Marktbeobachtung 2026)",
    "region": "douala+yaounde",
    "unit": "FCFA/Sack 50 kg",
    "sources": [
     {
      "name": "F2 CAD Academy (Markterhebung, gestützt durch EcoFinances + Business in Cameroon)",
      "price": 5100,
      "unit": "FCFA/Sack 50 kg",
      "specification": "alle gängigen Marken, Klasse gemischt",
      "region": "douala+yaounde",
      "class": "market",
      "date": "Erhebung Ende Feb. 2026",
      "url": "https://www.f2cadacademy.com/2026/11/prix-ciment-cameroun.html",
      "reliability": "hoch",
      "priceRange": [
       5100,
       5300
      ]
     },
     {
      "name": "Season Media (Marktbericht)",
      "price": 5100,
      "unit": "FCFA/Sack 50 kg",
      "specification": "alle gängigen Marken, Klasse gemischt",
      "region": "douala+yaounde",
      "class": "market",
      "date": "Feb. 2026; Abruf 12.12.2026",
      "url": "https://seasonmedia.net/ciment-une-surcapacite-mais-des-prix-toujours-eleves/",
      "reliability": "mittel",
      "priceRange": [
       5100,
       5300
      ]
     },
     {
      "name": "Sahara Wire (Einzelhandel Mokolo, Yaoundé, Knappheitslage)",
      "price": 5200,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Klasse gemischt",
      "region": "yaounde",
      "class": "market",
      "date": "ca. Nov. 2026",
      "url": "https://saharawire.com/article/cameroon-s-construction-materials-prices-skyrocket",
      "reliability": "mittel",
      "priceRange": [
       5200,
       5300
      ]
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 5100,
     "source": "F2 CAD Academy / Season Media (Marktspanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur Spannen verfügbar; cheapest = gemeinsame Untergrenze 5.100 FCFA. Klassen gemischt – nicht mit den klassenreinen Homologations-Einträgen vermischen."
    ]
   },
   {
    "material": "cement_generic",
    "label": "Zement 50 kg, Klasse nicht spezifiziert (historischer Devis-Wert)",
    "region": "kribi",
    "unit": "FCFA/Sack 50 kg",
    "sources": [
     {
      "name": "Devis Immeuble R+3 à Kribi (Scribd)",
      "price": 4650,
      "unit": "FCFA/Sack 50 kg",
      "specification": "Klasse im Devis nicht angegeben",
      "region": "kribi",
      "class": "market",
      "date": "undatiert (älterer Devis); Abruf 12.12.2026",
      "url": "https://fr.scribd.com/document/684028199/DEVIS-r-3-KRIBI",
      "reliability": "niedrig",
      "note": "Historischer Anker, NICHT als aktueller Kribi-Preis verwenden."
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 4650,
     "source": "Devis Immeuble R+3 à Kribi (historisch)",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden, und diese ist historisch/undatiert. Aktueller Kribi-Händlerpreis 2026 weiterhin Lücke (s. gaps)."
    ]
   },
   {
    "material": "sand",
    "label": "Sand, ab Depot",
    "region": "yaounde",
    "unit": "FCFA/m³",
    "sources": [
     {
      "name": "F2 CAD Academy (nach infospratiques.cm)",
      "price": 6000,
      "unit": "FCFA/m³",
      "specification": "Sand allgemein, ab Depot",
      "region": "yaounde",
      "class": "market",
      "date": "2026 (nach Infos Pratiques Apr./Mai 2026)",
      "url": "https://www.f2cadacademy.com/2026/11/cout-construction-maison-cameroun.html",
      "reliability": "mittel",
      "priceRange": [
       6000,
       12000
      ]
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 6000,
     "source": "F2 CAD Academy (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden (Spanne 6.000–12.000). CAW & Partners nennt für Yaoundé nur Geliefert-Preise."
    ]
   },
   {
    "material": "sand",
    "label": "Sand, geliefert Baustelle",
    "region": "douala",
    "unit": "FCFA/m³",
    "sources": [
     {
      "name": "Devis Mur de Clôture, Kotto – Douala V (konkreter Devis)",
      "price": 15000,
      "unit": "FCFA/m³",
      "specification": "Flusssand, gesiebt, geliefert",
      "region": "douala",
      "class": "market",
      "date": "Sept. 2026",
      "url": "https://www.fichier-pdf.fr/2026/10/25/devismurcloture-alexandre-mvondo/devismurcloture-alexandre-mvondo.pdf",
      "reliability": "mittel",
      "priceRange": [
       15000,
       18000
      ],
      "note": "Devis weist Werte als 'ordres de grandeur' aus."
     },
     {
      "name": "CAW & Partners (Fachblog)",
      "price": 15000,
      "unit": "FCFA/m³",
      "specification": "Sand gesiebt, geliefert",
      "region": "douala",
      "class": "market",
      "date": "Abruf 12.12.2026",
      "url": "https://www.cawandpartners.com/sable-a-maconner-ou-en-trouver-de-qualite-au-cameroun",
      "reliability": "niedrig-mittel",
      "priceRange": [
       15000,
       25000
      ],
      "note": "Kein Erhebungsdatum auf der Seite."
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 15000,
     "source": "Devis Mur de Clôture Douala / CAW & Partners (Spannen-Untergrenzen)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Beide Quellen sind Spannen mit gleicher Untergrenze 15.000. Nicht mit 'ab Depot' vermischen (Transport inklusive)."
    ]
   },
   {
    "material": "sand",
    "label": "Sand, geliefert Baustelle",
    "region": "yaounde",
    "unit": "FCFA/m³",
    "sources": [
     {
      "name": "CAW & Partners (Fachblog)",
      "price": 12000,
      "unit": "FCFA/m³",
      "specification": "Sand geliefert",
      "region": "yaounde",
      "class": "market",
      "date": "Abruf 12.12.2026",
      "url": "https://www.cawandpartners.com/sable-a-maconner-ou-en-trouver-de-qualite-au-cameroun",
      "reliability": "niedrig-mittel",
      "priceRange": [
       12000,
       20000
      ]
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 12000,
     "source": "CAW & Partners (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden. F2 CAD nennt für Yaoundé nur die Depot-Spanne."
    ]
   },
   {
    "material": "sand",
    "label": "Steinbruch-Sand (sable carrière), pro Tonne",
    "region": "yaounde",
    "unit": "FCFA/t",
    "sources": [
     {
      "name": "ETS Innovations SARL, Yaoundé (Facebook-Post)",
      "price": 5500,
      "unit": "FCFA/t",
      "specification": "Sable carrière",
      "region": "yaounde",
      "class": "market",
      "date": "01.04.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid0Axp2ZjFtyEyPmYkvmqy5cX7LZaK965VxerwFjP1J1yK3deB8C4gQWsrMewKs1Kp1l&id=100063705227568",
      "reliability": "mittel"
     },
     {
      "name": "NOVACORP, Yaoundé (Flyer)",
      "price": 6000,
      "unit": "FCFA/t",
      "specification": "Sable carrière",
      "region": "yaounde",
      "class": "market",
      "date": "01.12.2026",
      "url": "https://www.facebook.com/groups/159614706382758/permalink/1466563825687833/",
      "reliability": "mittel-niedrig"
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 5500,
     "source": "ETS Innovations SARL, Yaoundé",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar (gleiche Einheit/Region/Ware). Preisanstieg Apr.→Dez. 2026 möglich. Handel läuft in CM pro Tonne/Fuhre, nicht pro m³."
    ]
   },
   {
    "material": "sand",
    "label": "Sand pro Fuhre (Volumen/Tonnage nicht angegeben)",
    "region": "fako (Limbe/Buea)",
    "unit": "FCFA/Fuhre",
    "sources": [
     {
      "name": "NNANG GROUP Company Ltd, Limbe/Buea (Fako)",
      "price": 22000,
      "unit": "FCFA/Fuhre",
      "specification": "Sand, Single Load (Volumen nicht angegeben)",
      "region": "fako (Limbe/Buea)",
      "class": "market",
      "date": "13.10.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid02Bz12GeWHCR8Anoc6DL7rbobDDoYW2rUR4GJQn8msELKE1RKf2hwyGj3gpnzWGwmol&id=61593570737522",
      "reliability": "mittel-niedrig"
     },
     {
      "name": "NNANG GROUP Company Ltd, Limbe/Buea (Fako)",
      "price": 90000,
      "unit": "FCFA/Fuhre",
      "specification": "Sand, Triple Load (Volumen nicht angegeben)",
      "region": "fako (Limbe/Buea)",
      "class": "market",
      "date": "13.10.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid02Bz12GeWHCR8Anoc6DL7rbobDDoYW2rUR4GJQn8msELKE1RKf2hwyGj3gpnzWGwmol&id=61593570737522",
      "reliability": "mittel-niedrig"
     }
    ],
    "sources_count": 2,
    "comparable": false,
    "cheapest_comparable": null,
    "comparability_notes": [
     "NICHT vergleichbar: Single- und Triple-Load sind verschiedene Fuhren-Größen, Volumina/Tonnagen werden nicht genannt. Kein m³-Preis für Limbe/Buea belastbar ableitbar. Nur 1 Anbieter."
    ]
   },
   {
    "material": "sand",
    "label": "Feinsand pro Fuhre (Größe nicht angegeben)",
    "region": "kribi",
    "unit": "FCFA/Fuhre",
    "sources": [
     {
      "name": "SARL BTP KRIBI MATERIAUX (Facebook, Kribi Business Zone)",
      "price": 100000,
      "unit": "FCFA/Fuhre",
      "specification": "Feinsand, Fuhre ohne Größenangabe",
      "region": "kribi",
      "class": "market",
      "date": "16.11.2026",
      "url": "https://www.facebook.com/groups/512382195636670/permalink/3403110886563772/",
      "reliability": "niedrig"
     },
     {
      "name": "SARL BTP KRIBI MATERIAUX (Facebook, Kribi Business Zone)",
      "price": 140000,
      "unit": "FCFA/Fuhre",
      "specification": "Grobsand, Fuhre ohne Größenangabe",
      "region": "kribi",
      "class": "market",
      "date": "16.11.2026",
      "url": "https://www.facebook.com/groups/512382195636670/permalink/3403110886563772/",
      "reliability": "niedrig",
      "priceRange": [
       140000,
       150000
      ]
     }
    ],
    "sources_count": 2,
    "comparable": false,
    "cheapest_comparable": null,
    "comparability_notes": [
     "NICHT vergleichbar: Fein- vs. Grobsand und Fuhren-Größe unbekannt. Nur 1 Anbieter. Historischer Devis Fosse Septique Kribi (15.01.2022): Grobsand 20 t = 380.000 FCFA – veraltet, nicht übernommen."
    ]
   },
   {
    "material": "gravel",
    "label": "Kies/Granit, ab Depot",
    "region": "yaounde",
    "unit": "FCFA/m³",
    "sources": [
     {
      "name": "F2 CAD Academy (nach infospratiques.cm)",
      "price": 8000,
      "unit": "FCFA/m³",
      "specification": "Kies/Granit allgemein, ab Depot",
      "region": "yaounde",
      "class": "market",
      "date": "2026",
      "url": "https://www.f2cadacademy.com/2026/11/cout-construction-maison-cameroun.html",
      "reliability": "mittel",
      "priceRange": [
       8000,
       15000
      ]
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 8000,
     "source": "F2 CAD Academy (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden (Spanne)."
    ]
   },
   {
    "material": "gravel",
    "label": "Kies/Granit, ab Händler (Promo)",
    "region": "douala",
    "unit": "FCFA/m³",
    "sources": [
     {
      "name": "TEGNO Building Entreprise, Douala-Logbessou (Facebook)",
      "price": 12000,
      "unit": "FCFA/m³",
      "specification": "Kies ab Logbessou",
      "region": "douala",
      "class": "market",
      "date": "30.10.2026",
      "url": "https://www.facebook.com/tegnovictorbuildingandbtp/posts/pfbid02QyLnRpjsZPpbK7Fen16DEURMLGUPhPnV4s9ZvnKDDQkMQNqcpwdNHi6kdqQ6zByKl",
      "reliability": "niedrig",
      "priceRange": [
       12000,
       15000
      ],
      "note": "Promo; derselbe Post nennt für Sand widersprüchlich 8.000/12.000."
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 12000,
     "source": "TEGNO Building Entreprise, Douala (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden (Promo). China Shop listet Kies 5/15 zu 11.390 und 15/25 zu 10.390 FCFA, aber OHNE Einheit – nicht als m³-Preis übernehmbar, daher nicht gelistet."
    ]
   },
   {
    "material": "gravel",
    "label": "Kies/Granit, geliefert Baustelle",
    "region": "douala",
    "unit": "FCFA/m³",
    "sources": [
     {
      "name": "Devis Mur de Clôture, Kotto – Douala V (konkreter Devis)",
      "price": 20000,
      "unit": "FCFA/m³",
      "specification": "Kies geliefert",
      "region": "douala",
      "class": "market",
      "date": "Sept. 2026",
      "url": "https://www.fichier-pdf.fr/2026/10/25/devismurcloture-alexandre-mvondo/devismurcloture-alexandre-mvondo.pdf",
      "reliability": "mittel",
      "priceRange": [
       20000,
       25000
      ]
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 20000,
     "source": "Devis Mur de Clôture Douala (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden."
    ]
   },
   {
    "material": "gravel",
    "label": "Kies 5/15 und 15/25, pro Tonne",
    "region": "yaounde",
    "unit": "FCFA/t",
    "sources": [
     {
      "name": "ETS Innovations SARL, Yaoundé (Facebook-Post)",
      "price": 6500,
      "unit": "FCFA/t",
      "specification": "Kies 5/15 und 15/25, Material",
      "region": "yaounde",
      "class": "market",
      "date": "01.04.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid0Axp2ZjFtyEyPmYkvmqy5cX7LZaK965VxerwFjP1J1yK3deB8C4gQWsrMewKs1Kp1l&id=100063705227568",
      "reliability": "mittel"
     },
     {
      "name": "NOVACORP, Yaoundé (Flyer)",
      "price": 6500,
      "unit": "FCFA/t",
      "specification": "Kies (Gravier) 5/15 und 15/25, Material",
      "region": "yaounde",
      "class": "market",
      "date": "01.12.2026",
      "url": "https://www.facebook.com/groups/159614706382758/permalink/1466563825687833/",
      "reliability": "mittel-niedrig"
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 6500,
     "source": "ETS Innovations SARL / NOVACORP, Yaoundé (übereinstimmend)",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Zwei Händler, identischer Wert – belastbarster Tonnenpreis der Recherche."
    ]
   },
   {
    "material": "gravel",
    "label": "Kies 15/25, pro Tonne",
    "region": "fako (Limbe/Buea)",
    "unit": "FCFA/t",
    "sources": [
     {
      "name": "NNANG GROUP Company Ltd, Limbe/Buea (Fako)",
      "price": 13500,
      "unit": "FCFA/t",
      "specification": "Kies 15/25",
      "region": "fako (Limbe/Buea)",
      "class": "market",
      "date": "13.10.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid02Bz12GeWHCR8Anoc6DL7rbobDDoYW2rUR4GJQn8msELKE1RKf2hwyGj3gpnzWGwmol&id=61593570737522",
      "reliability": "mittel-niedrig"
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 13500,
     "source": "NNANG GROUP, Limbe/Buea",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden. Ca. 2× Yaoundé-Tonnenpreis – regionaler Aufschlag plausibel, aber nur ein Anbieter."
    ]
   },
   {
    "material": "gravel",
    "label": "Kies pro Fuhre (Größe nicht angegeben)",
    "region": "kribi",
    "unit": "FCFA/Fuhre",
    "sources": [
     {
      "name": "SARL BTP KRIBI MATERIAUX (Facebook, Kribi Business Zone)",
      "price": 290000,
      "unit": "FCFA/Fuhre",
      "specification": "Kies, Fuhre ohne Größenangabe",
      "region": "kribi",
      "class": "market",
      "date": "16.11.2026",
      "url": "https://www.facebook.com/groups/512382195636670/permalink/3403110886563772/",
      "reliability": "niedrig",
      "priceRange": [
       290000,
       320000
      ]
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 290000,
     "source": "SARL BTP KRIBI MATERIAUX (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden; Fuhren-Größe unbekannt – nicht mit Yaoundé-LKW-Klassen vergleichbar. Historischer Devis Kribi (2022): Kies 5/15, 20 t = 155.000 FCFA – widerspricht stark, veraltet, nicht übernommen."
    ]
   },
   {
    "material": "steel_bar",
    "label": "Bewehrungsstahl Ø6, Stab 12 m",
    "region": "cm (Douala/Yaoundé)",
    "unit": "FCFA/Stab 12 m",
    "sources": [
     {
      "name": "Mincommerce-Homologation 21.10.2023 via Cameroon Steel White Paper (EcoMatin)",
      "price": 1532,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø6 (Güte nicht getrennt ausgewiesen)",
      "region": "douala",
      "class": "homologation",
      "date": "21.10.2023",
      "url": "https://www.cameroon-steel.com/fr/bibliotheque/market-outlook/prices/",
      "reliability": "hoch (für 2023)"
     },
     {
      "name": "Sahara Wire (Markt Yaoundé)",
      "price": 1600,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø6",
      "region": "yaounde",
      "class": "market",
      "date": "ca. Nov. 2026",
      "url": "https://saharawire.com/article/cameroon-s-construction-materials-prices-skyrocket",
      "reliability": "mittel"
     },
     {
      "name": "China Shop CM (Online-Shop)",
      "price": 1690,
      "unit": "FCFA/Stab 12 m",
      "specification": "Prometal Ø6, 12 m",
      "region": "cm (Online-Shop, Ort nicht angegeben)",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://www.chinashop.cm/products",
      "reliability": "niedrig"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 1532,
     "source": "Mincommerce-Homologation 2023 (Ø6)",
     "class": "homologation",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar (Stab 12 m). Homologation ist von 2023 – 2026 nicht neu homologiert auffindbar. Infos Pratiques nennt die Marktspanne 1.500–2.200 FCFA (Apr./Mai 2026) als vierte Quelle (3-Quellen-Regel)."
    ]
   },
   {
    "material": "steel_bar",
    "label": "Bewehrungsstahl Ø8, Stab 12 m",
    "region": "cm (Douala/Yaoundé)",
    "unit": "FCFA/Stab 12 m",
    "sources": [
     {
      "name": "Sahara Wire (Markt Yaoundé)",
      "price": 2950,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø8",
      "region": "yaounde",
      "class": "market",
      "date": "ca. Nov. 2026",
      "url": "https://saharawire.com/article/cameroon-s-construction-materials-prices-skyrocket",
      "reliability": "mittel"
     },
     {
      "name": "Mincommerce-Homologation 21.10.2023 via Cameroon Steel White Paper (EcoMatin)",
      "price": 3070,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø8 FE500",
      "region": "douala",
      "class": "homologation",
      "date": "21.10.2023",
      "url": "https://www.cameroon-steel.com/fr/bibliotheque/market-outlook/prices/",
      "reliability": "hoch (für 2023)",
      "note": "FE400 homologiert 2.900 FCFA."
     },
     {
      "name": "BCST Buildings (Preisliste 2024)",
      "price": 3300,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø8 FE500",
      "region": "cm",
      "class": "market",
      "date": "2024",
      "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024",
      "reliability": "mittel"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 2950,
     "source": "Sahara Wire (Markt Yaoundé)",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar (Stab 12 m, FE500 bzw. Güte gemischt). Infos Pratiques Marktspanne 2.500–3.500 FCFA als weitere Quelle (3-Quellen-Regel)."
    ]
   },
   {
    "material": "steel_bar",
    "label": "Bewehrungsstahl Ø10, Stab 12 m",
    "region": "cm (Douala/Yaoundé)",
    "unit": "FCFA/Stab 12 m",
    "sources": [
     {
      "name": "Sahara Wire (Markt Yaoundé)",
      "price": 4520,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø10",
      "region": "yaounde",
      "class": "market",
      "date": "ca. Nov. 2026",
      "url": "https://saharawire.com/article/cameroon-s-construction-materials-prices-skyrocket",
      "reliability": "mittel"
     },
     {
      "name": "Mincommerce-Homologation 21.10.2023 via Cameroon Steel White Paper (EcoMatin)",
      "price": 4700,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø10 FE500",
      "region": "douala",
      "class": "homologation",
      "date": "21.10.2023",
      "url": "https://www.cameroon-steel.com/fr/bibliotheque/market-outlook/prices/",
      "reliability": "hoch (für 2023)",
      "note": "FE400 homologiert 4.460 FCFA."
     },
     {
      "name": "BCST Buildings (Preisliste 2024)",
      "price": 5000,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø10 FE500",
      "region": "cm",
      "class": "market",
      "date": "2024",
      "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024",
      "reliability": "mittel"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 4520,
     "source": "Sahara Wire (Markt Yaoundé)",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar (Stab 12 m). China Shop listet Ø10 zu 5.500 FCFA – über der Infos-Pratiques-Spanne (3.800–5.000), wegen 3-Quellen-Regel nur vermerkt."
    ]
   },
   {
    "material": "steel_bar",
    "label": "Bewehrungsstahl Ø12, Stab 12 m",
    "region": "cm (Douala/Yaoundé)",
    "unit": "FCFA/Stab 12 m",
    "sources": [
     {
      "name": "Mincommerce-Homologation 21.10.2023 via Cameroon Steel White Paper (EcoMatin)",
      "price": 6400,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø12 FE400",
      "region": "douala",
      "class": "homologation",
      "date": "21.10.2023",
      "url": "https://www.cameroon-steel.com/fr/bibliotheque/market-outlook/prices/",
      "reliability": "hoch (für 2023)",
      "note": "FE500 homologiert 6.750 FCFA."
     },
     {
      "name": "Sahara Wire (Markt Yaoundé)",
      "price": 6450,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø12",
      "region": "yaounde",
      "class": "market",
      "date": "ca. Nov. 2026",
      "url": "https://saharawire.com/article/cameroon-s-construction-materials-prices-skyrocket",
      "reliability": "mittel"
     },
     {
      "name": "China Shop CM (Online-Shop)",
      "price": 6790,
      "unit": "FCFA/Stab 12 m",
      "specification": "Prometal Ø12 FE400, 12 m",
      "region": "cm (Online-Shop, Ort nicht angegeben)",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://www.chinashop.cm/products",
      "reliability": "niedrig"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 6400,
     "source": "Mincommerce-Homologation 2023 (Ø12 FE400)",
     "class": "homologation",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar (Stab 12 m, FE400 bzw. gemischt). BCST 2024: Ø12 FE500 = 7.200 FCFA; Cameroon Steel nennt Marktpreis Ø12 FE500 um 7.500 FCFA (Okt. 2023) – Detailhandel liegt über Homologation."
    ]
   },
   {
    "material": "steel_bar",
    "label": "Bewehrungsstahl Ø14, Stab 12 m",
    "region": "cm",
    "unit": "FCFA/Stab 12 m",
    "sources": [
     {
      "name": "Infos Pratiques Cameroun (Marktspanne)",
      "price": 7500,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø14",
      "region": "cm",
      "class": "market",
      "date": "Apr./Mai 2026",
      "url": "https://infospratiques.cm/prix-fer-beton-cameroun/",
      "reliability": "mittel",
      "priceRange": [
       7500,
       10000
      ]
     },
     {
      "name": "Devis Immeuble R+3 à Kribi (Scribd)",
      "price": 8500,
      "unit": "FCFA/Stab 12 m",
      "specification": "HA14",
      "region": "kribi",
      "class": "market",
      "date": "undatiert (älterer Devis); Abruf 12.12.2026",
      "url": "https://fr.scribd.com/document/684028199/DEVIS-r-3-KRIBI",
      "reliability": "niedrig"
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 7500,
     "source": "Infos Pratiques Cameroun (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Ø14 steht NICHT in der Homologations-Tabelle 2023 (Lücke der offiziellen Liste). Nur 2 Quellen, davon eine Spanne und ein undatierter Devis."
    ]
   },
   {
    "material": "steel_bar",
    "label": "Bewehrungsstahl Ø16, Stab 12 m",
    "region": "cm",
    "unit": "FCFA/Stab 12 m",
    "sources": [
     {
      "name": "Infos Pratiques Cameroun (Marktspanne)",
      "price": 10000,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø16",
      "region": "cm",
      "class": "market",
      "date": "Apr./Mai 2026",
      "url": "https://infospratiques.cm/prix-fer-beton-cameroun/",
      "reliability": "mittel",
      "priceRange": [
       10000,
       13000
      ]
     },
     {
      "name": "Nopalaba / Kribi BTP (Online-Listing)",
      "price": 11500,
      "unit": "FCFA/Stab 12 m",
      "specification": "HA16, 12 m",
      "region": "kribi",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://nopalaba.com/cm/fr/categories/bricolage-et-construction?page=6",
      "reliability": "niedrig-mittel"
     },
     {
      "name": "BCST Buildings (Preisliste 2024)",
      "price": 12500,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø16 FE500",
      "region": "cm",
      "class": "market",
      "date": "2024",
      "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024",
      "reliability": "mittel"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 10000,
     "source": "Infos Pratiques Cameroun (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Vergleichbar (Stab 12 m). Günstigster konkreter Einzelpreis: Nopalaba/Kribi BTP 11.500 FCFA. Keine Homologation für Ø16 (Lücke der Liste 2023)."
    ]
   },
   {
    "material": "steel_bar",
    "label": "Bewehrungsstahl Ø20, Stab 12 m",
    "region": "cm",
    "unit": "FCFA/Stab 12 m",
    "sources": [
     {
      "name": "Infos Pratiques Cameroun (Marktspanne)",
      "price": 15000,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø20",
      "region": "cm",
      "class": "market",
      "date": "Apr./Mai 2026",
      "url": "https://infospratiques.cm/prix-fer-beton-cameroun/",
      "reliability": "mittel",
      "priceRange": [
       15000,
       20000
      ]
     },
     {
      "name": "BCST Buildings (Preisliste 2024)",
      "price": 18500,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø20 FE500",
      "region": "cm",
      "class": "market",
      "date": "2024",
      "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024",
      "reliability": "mittel"
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 15000,
     "source": "Infos Pratiques Cameroun (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur 2 Quellen. Keine Homologation für Ø20."
    ]
   },
   {
    "material": "steel_bar",
    "label": "Bewehrungsstahl Ø25, Stab 12 m",
    "region": "cm",
    "unit": "FCFA/Stab 12 m",
    "sources": [
     {
      "name": "Infos Pratiques Cameroun (Marktspanne)",
      "price": 24000,
      "unit": "FCFA/Stab 12 m",
      "specification": "Ø25",
      "region": "cm",
      "class": "market",
      "date": "Apr./Mai 2026",
      "url": "https://infospratiques.cm/prix-fer-beton-cameroun/",
      "reliability": "niedrig-mittel",
      "priceRange": [
       24000,
       32000
      ]
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 24000,
     "source": "Infos Pratiques Cameroun (Spanne, Untergrenze) – einzige Quelle",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden – auch nach gezielter Web-Nachsuche am 12.12.2026 keine zweite Quelle mit Ø25-Stabpreis (Cameroon Steel White Paper nennt für Ø25 nur die Homologations-Lücke bzw. Tonnen-Anker). Keine Homologation für Ø25."
    ]
   },
   {
    "material": "steel_tonne",
    "label": "Bewehrungsstahl, Preis pro Tonne",
    "region": "cm",
    "unit": "FCFA/t",
    "sources": [
     {
      "name": "Infos Pratiques Cameroun (Großmenge)",
      "price": 450000,
      "unit": "FCFA/t",
      "specification": "Großmenge/Importniveau",
      "region": "cm",
      "class": "market",
      "date": "2025/2026",
      "url": "https://infospratiques.cm/prix-fer-beton-cameroun/",
      "reliability": "mittel",
      "priceRange": [
       450000,
       550000
      ]
     },
     {
      "name": "Mincommerce-Homologation 2023, implizit aus Stabpreisen abgeleitet (Cameroon Steel White Paper)",
      "price": 575000,
      "unit": "FCFA/t",
      "specification": "Impliziter Tonnenpreis der homologierten Detail-Stabpreise Ø6–Ø12",
      "region": "douala",
      "class": "homologation",
      "date": "21.10.2023",
      "url": "https://www.cameroon-steel.com/fr/bibliotheque/market-outlook/prices/",
      "reliability": "hoch (für 2023)",
      "priceRange": [
       575000,
       648000
      ]
     }
    ],
    "sources_count": 2,
    "comparable": false,
    "cheapest_comparable": null,
    "comparability_notes": [
     "NICHT direkt vergleichbar: Großmengen-/Importniveau (450.000–550.000) vs. impliziter Detailhandels-Tonnenpreis der homologierten Stabpreise (575.000–648.000). Getrennt führen; cheapest je Klasse: Großmenge ab 450.000, homologiert implizit ab 575.000 FCFA/t."
    ]
   },
   {
    "material": "roofing_ondulee",
    "label": "Wellblech (tôle ondulée), Platte 3 m, ca. 0,30 mm",
    "region": "yaounde/douala",
    "unit": "FCFA/Platte 3 m",
    "sources": [
     {
      "name": "Facebook-Angebot Yaoundé-Odza (Händler)",
      "price": 4500,
      "unit": "FCFA/Platte 3 m",
      "specification": "Ondulée 3 m, Dicke 0,30",
      "region": "yaounde",
      "class": "market",
      "date": "27.10.2026",
      "url": "https://www.facebook.com/groups/1382202416574399/permalink/1690834082377896/",
      "reliability": "niedrig"
     },
     {
      "name": "UTAC (Hersteller/Händler, Yaoundé/Douala/Bafoussam)",
      "price": 5400,
      "unit": "FCFA/Platte 3 m",
      "specification": "Ondulée vorlackiert Zinc, 3 m",
      "region": "yaounde/douala",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://www.utactole.com/",
      "reliability": "mittel-niedrig"
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 4500,
     "source": "Facebook-Angebot Yaoundé-Odza",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar (Platte 3 m, ~0,30 mm). Pilote Construction (Douala) listet Ondulée zu 4.500 FCFA für die 2-m-Platte – andere Länge, s. eigener Eintrag."
    ]
   },
   {
    "material": "roofing_ondulee",
    "label": "Wellblech Aluminium 0,35 mm, Platte 3 m",
    "region": "yaounde",
    "unit": "FCFA/Platte 3 m",
    "sources": [
     {
      "name": "FindGlocal, Händler 'Vente des tôles gros et détails', Yaoundé-Mokolo",
      "price": 5800,
      "unit": "FCFA/Platte 3 m",
      "specification": "Ondulée Aluminium 0,35, 3 m × ca. 0,70 m",
      "region": "yaounde",
      "class": "market",
      "date": "Einträge 2024–2025, letzter 19.12.2025",
      "url": "https://www.findglocal.com/CM/Yaound%C3%A9/105202858825715/Vente-des-t%C3%B4le-gros-et-d%C3%A9tails",
      "reliability": "niedrig",
      "priceRange": [
       5800,
       6500
      ],
      "note": "Promo-Preise verschiedener Wochen."
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 5800,
     "source": "FindGlocal-Händler Yaoundé (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden für genau diese Spezifikation (0,35 mm / 3 m)."
    ]
   },
   {
    "material": "roofing_ondulee",
    "label": "Wellblech, Platte 2 m",
    "region": "douala",
    "unit": "FCFA/Platte 2 m",
    "sources": [
     {
      "name": "Pilote Construction SARL, Douala (Facebook)",
      "price": 4500,
      "unit": "FCFA/Platte 2 m",
      "specification": "Tôle ondulée, 2 m",
      "region": "douala",
      "class": "market",
      "date": "17.01.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid037g2rMWmRGnNjfRRy6uvEoBKYjxw3vuduGyDVfG754nnUFYBz6GFVRKNmYS8J4tncl&id=61574914854098",
      "reliability": "niedrig-mittel"
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 4500,
     "source": "Pilote Construction, Douala",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden. BCST 2024 nennt einen 'Durchschnittspreis' von 2.000 FCFA/Stück ohne Längen-/Dickenangabe – nicht vergleichbar, nicht übernommen."
    ]
   },
   {
    "material": "roofing_ondulee",
    "label": "Wellblech ohne belastbare Spezifikation (nicht vergleichbar)",
    "region": "cm",
    "unit": "FCFA/Platte",
    "sources": [
     {
      "name": "China Shop CM (Online-Shop)",
      "price": 5000,
      "unit": "FCFA/Platte",
      "specification": "Tôle ondulée galvanisiert – Länge/Dicke nicht angegeben",
      "region": "cm (Online-Shop)",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://www.chinashop.cm/products",
      "reliability": "niedrig"
     },
     {
      "name": "Tôles et Accessoires Constructions (Online-Shop)",
      "price": 3000,
      "unit": "FCFA/Platte",
      "specification": "Ondulée aluminium lackiert importiert, grün – Spanne über verschiedene Längen",
      "region": "cm (Online-Shop, Lieferung landesweit)",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://www.tole-accessoires.com/boutique/toles/ondulees/aluminium-laquee-importe-ondulees/toles-ondulees-laquees-importee-vert/?v=707354872d4e",
      "reliability": "mittel-niedrig",
      "priceRange": [
       3000,
       4600
      ]
     }
    ],
    "sources_count": 2,
    "comparable": false,
    "cheapest_comparable": null,
    "comparability_notes": [
     "NICHT vergleichbar: Länge und/oder Dicke fehlen; die Spanne von Tôles et Accessoires mischt mehrere Plattenlängen. Kein cheapest ableitbar."
    ]
   },
   {
    "material": "roofing_bac",
    "label": "Bac Aluminium natur 0,35 mm, Laufmeter",
    "region": "douala",
    "unit": "FCFA/m",
    "sources": [
     {
      "name": "Pilote Construction SARL, Douala (Facebook)",
      "price": 3000,
      "unit": "FCFA/m",
      "specification": "Bac Aluminium Nature 0,35 mm",
      "region": "douala",
      "class": "market",
      "date": "17.01.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid037g2rMWmRGnNjfRRy6uvEoBKYjxw3vuduGyDVfG754nnUFYBz6GFVRKNmYS8J4tncl&id=61574914854098",
      "reliability": "niedrig-mittel"
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 3000,
     "source": "Pilote Construction, Douala",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle mit klarer Einheit (FCFA/m). Bojos Market (SOCATRAL 0,35 farbig, 2.700–3.900) und UTAC (Bac 0,35 = 2.700) nennen die Einheit auf den abgerufenen Seiten nicht eindeutig – nicht in den Vergleich übernommen (s. Eintrag roofing_bac_unspecified)."
    ]
   },
   {
    "material": "roofing_bac",
    "label": "Bac Aluminium vorlackiert 0,35 mm, Laufmeter",
    "region": "douala",
    "unit": "FCFA/m",
    "sources": [
     {
      "name": "Pilote Construction SARL, Douala (Facebook)",
      "price": 3500,
      "unit": "FCFA/m",
      "specification": "Bac Aluminium vorlackiert 0,35 mm",
      "region": "douala",
      "class": "market",
      "date": "17.01.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid037g2rMWmRGnNjfRRy6uvEoBKYjxw3vuduGyDVfG754nnUFYBz6GFVRKNmYS8J4tncl&id=61574914854098",
      "reliability": "niedrig-mittel"
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 3500,
     "source": "Pilote Construction, Douala",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden."
    ]
   },
   {
    "material": "roofing_bac",
    "label": "Bac Aluminium natur 0,50 mm, Laufmeter",
    "region": "yaounde",
    "unit": "FCFA/m",
    "sources": [
     {
      "name": "Facebook-Angebot Yaoundé-Odza (Händler)",
      "price": 4200,
      "unit": "FCFA/m",
      "specification": "Bac Aluminium Nature importiert 0,50 mm",
      "region": "yaounde",
      "class": "market",
      "date": "27.10.2026",
      "url": "https://www.facebook.com/groups/1382202416574399/permalink/1690834082377896/",
      "reliability": "niedrig"
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 4200,
     "source": "Facebook-Angebot Yaoundé-Odza",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle für Yaoundé. Douala (Pilote): natur 0,50 = 4.800 FCFA/m, vorlackiert 0,50 = 5.500 FCFA/m (17.01.2026) – andere Region, getrennt zu führen."
    ]
   },
   {
    "material": "roofing_bac",
    "label": "Bac Aluminium natur 0,50 mm, Laufmeter",
    "region": "douala",
    "unit": "FCFA/m",
    "sources": [
     {
      "name": "Pilote Construction SARL, Douala (Facebook)",
      "price": 4800,
      "unit": "FCFA/m",
      "specification": "Bac Aluminium Nature 0,50 mm",
      "region": "douala",
      "class": "market",
      "date": "17.01.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid037g2rMWmRGnNjfRRy6uvEoBKYjxw3vuduGyDVfG754nnUFYBz6GFVRKNmYS8J4tncl&id=61574914854098",
      "reliability": "niedrig-mittel",
      "note": "Vorlackiert 0,50 bei Pilote: 5.500 FCFA/m."
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 4800,
     "source": "Pilote Construction, Douala",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden."
    ]
   },
   {
    "material": "roofing_bac",
    "label": "Bac-Preise ohne eindeutige Einheit (nicht vergleichbar)",
    "region": "cm",
    "unit": "FCFA (Einheit unklar)",
    "sources": [
     {
      "name": "UTAC (Yaoundé/Douala/Bafoussam)",
      "price": 2700,
      "unit": "FCFA (Einheit auf Seite nicht klar)",
      "specification": "Tôle bac 0,35 Aluminium",
      "region": "yaounde/douala",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://www.utactole.com/",
      "reliability": "niedrig",
      "note": "Weitere UTAC-Werte: Bac 0.30 = 2.200; Bac Aluzinc 0,30 = 2.200 (statt 2.400); Bac lackiert SOCATRAL bordeaux 0,5 = 5.350 – alle ohne klare Einheit."
     },
     {
      "name": "Bojos Market (Online-Shop)",
      "price": 2700,
      "unit": "FCFA (Einheit im Abruf nicht explizit)",
      "specification": "Bac Alu SOCATRAL 0,35 mm farbig; Spanne über Längen",
      "region": "yaounde/douala/bafoussam",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://www.bojosmarket.com/product/tole-bac-alu-socatral-couleur-verte-ep-035-mm/",
      "reliability": "niedrig-mittel",
      "priceRange": [
       2700,
       3900
      ],
      "note": "Bojos: Nature 0,40 = 3.700–4.400; farbig 0,60 = 6.700–7.300 (gleiche Einheiten-Unklarheit)."
     },
     {
      "name": "China Shop CM (Online-Shop)",
      "price": 8500,
      "unit": "FCFA/Platte",
      "specification": "Tôle Bac Aluminium – Länge/Dicke nicht angegeben",
      "region": "cm (Online-Shop)",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://www.chinashop.cm/products",
      "reliability": "niedrig"
     }
    ],
    "sources_count": 3,
    "comparable": false,
    "cheapest_comparable": null,
    "comparability_notes": [
     "NICHT vergleichbar: Bei UTAC/Bojos ist die Einheit (Platte vs. Laufmeter) auf den Seiten nicht eindeutig; China Shop nennt weder Länge noch Dicke. Vor Phase 4 bei den Händlern verifizieren."
    ]
   },
   {
    "material": "paint_pot",
    "label": "Innenfarbe, Topf 30 kg",
    "region": "cm",
    "unit": "FCFA/Topf 30 kg",
    "sources": [
     {
      "name": "Multiflex Officiel (Hersteller, Facebook)",
      "price": 29000,
      "unit": "FCFA/Topf 30 kg",
      "specification": "Multiflex MI 300 Innenfarbe, 30 kg (≈967 FCFA/kg)",
      "region": "cm (landesweiter Vertrieb)",
      "class": "market",
      "date": "11.10.2025",
      "url": "https://www.facebook.com/CimentColleMultiflex/posts/pfbid0BEYwcSQfXBrjuXu32widnxUbc8riVQnzj2KeHgeQmCpkxJhTjMVJzfgM9zYMWLGal",
      "reliability": "mittel-niedrig"
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 29000,
     "source": "Multiflex Officiel (Hersteller)",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden."
    ]
   },
   {
    "material": "paint_pot",
    "label": "Außenfarbe, Topf 30 kg",
    "region": "cm",
    "unit": "FCFA/Topf 30 kg",
    "sources": [
     {
      "name": "Hub Africa (Sekundärquelle, Händler Siobati)",
      "price": 68000,
      "unit": "FCFA/Topf 30 kg",
      "specification": "Seigneurie Pantex 800, 30 kg, weiß (≈2.267 FCFA/l laut Quelle)",
      "region": "cm",
      "class": "market",
      "date": "Artikel ca. 2024; Abruf 12.12.2026",
      "url": "https://hubafrica.co/blog/prix-peinture-seigneurie-cameroun/",
      "reliability": "niedrig-mittel"
     },
     {
      "name": "China Shop CM (Online-Shop)",
      "price": 99420,
      "unit": "FCFA/Topf 15 L",
      "specification": "Seigneurie Pancrytex TT, 15 L (Premium-Außenfarbe)",
      "region": "cm (Online-Shop)",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://www.chinashop.cm/products",
      "reliability": "niedrig"
     }
    ],
    "sources_count": 2,
    "comparable": false,
    "cheapest_comparable": null,
    "comparability_notes": [
     "NICHT vergleichbar: unterschiedliche Gebinde (30 kg vs. 15 L) und Produktlinien (Pantex 800 vs. Pancrytex TT Premium). China-Shop-Wert liegt deutlich über dem Pantex-Niveau."
    ]
   },
   {
    "material": "paint_per_liter",
    "label": "Wandfarbe, Preis pro Liter",
    "region": "cm",
    "unit": "FCFA/l",
    "sources": [
     {
      "name": "CYPE / prix-construction.info Cameroun (Kalkulationsdatenbank)",
      "price": 15104,
      "unit": "FCFA/l",
      "specification": "Acrylfarbe Kunststoffbasis (Datenbankwert)",
      "region": "cm",
      "class": "market",
      "date": "Abruf 12.12.2026",
      "url": "http://www.cameroun.prix-construction.info/renovation/_bc3/FPE010_0_0_3_0_0_0_1_0_0_0_1_0.bc3",
      "reliability": "niedrig",
      "note": "Datenbankwert wirkt vs. Handel stark überhöht – NICHT als Default verwenden."
     },
     {
      "name": "Phase-2-Schätzung aus Topfpreisen abgeleitet",
      "price": 1750,
      "unit": "FCFA/l",
      "specification": "Standard-Wandfarbe Acryl (aus Multiflex 29.000/30 kg und Pantex 68.000/30 kg abgeleitet)",
      "region": "cm",
      "class": "estimate",
      "date": "Phase 2, 12.12.2026",
      "url": "https://hubafrica.co/blog/prix-peinture-seigneurie-cameroun/",
      "reliability": "niedrig",
      "priceRange": [
       1000,
       2500
      ]
     }
    ],
    "sources_count": 1,
    "comparable": false,
    "cheapest_comparable": null,
    "comparability_notes": [
     "NICHT vergleichbar: CYPE ist ein Kalkulations-Datenbankwert (15.104 FCFA/l), die Schätzung (1.000–2.500 FCFA/l) ist aus Topfpreisen abgeleitet. Kein belastbarer Händler-Literpreis auffindbar – Handel läuft über Töpfe. sources_count zählt nur die Datenbank-Quelle; der belastbare Literpreis bleibt Lücke."
    ]
   },
   {
    "material": "pavers_material",
    "label": "Pflastersteine (autobloquants), nur Material",
    "region": "yaounde/douala",
    "unit": "FCFA/m²",
    "sources": [
     {
      "name": "Facebook-Angebot 'Millionnaire Takam' (Yaoundé-Mimboman / Douala-Yassa)",
      "price": 4500,
      "unit": "FCFA/m²",
      "specification": "Pavés autobloquants, Material, ab-Preis",
      "region": "yaounde/douala",
      "class": "market",
      "date": "08.11.2026",
      "url": "https://www.facebook.com/millionnaire.takam.5/posts/pfbid04YrZDjTdyDGdodxtvUpzyZfoHH33zSMLNuewFf2uYp87E9tmtEyzHVqXjv1mqHjSl",
      "reliability": "niedrig"
     },
     {
      "name": "EVA Services (Kommentar-Auskunft)",
      "price": 6500,
      "unit": "FCFA/m²",
      "specification": "Pavés, nur Material, ab-Preis",
      "region": "douala/yaounde",
      "class": "market",
      "date": "01.03.2026",
      "url": "https://www.facebook.com/reel/1222050093344418/",
      "reliability": "niedrig"
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 4500,
     "source": "Facebook-Angebot 'Millionnaire Takam'",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Beide 'ab'-Preise ohne Format-/Dickenangabe – Vergleich mit Vorbehalt. Devis Yaoundé 2020 nannte ebenfalls 4.500 FCFA/m² (historisch)."
    ]
   },
   {
    "material": "pavers_material",
    "label": "Straßenpflaster 8 cm (MIPROMALO, offiziell)",
    "region": "cm",
    "unit": "FCFA/m²",
    "sources": [
     {
      "name": "MIPROMALO (staatliche Produktliste)",
      "price": 10500,
      "unit": "FCFA/m²",
      "specification": "Straßen-Pflaster Mikrobeton, 8 cm dick",
      "region": "cm (Produktion u. a. Yaoundé-Nkolbisson/Douala)",
      "class": "homologation",
      "date": "undatiert; Abruf 12.12.2026",
      "url": "https://www.mipromalo.cm/index.php/en/produits/parpaings-hourdis-paves?single_prod_id=95",
      "reliability": "hoch als offizielle Liste (Aktualität undatiert)",
      "note": "Klasse 'homologation' hier = offizielle Hersteller-/Behördenliste MIPROMALO."
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 10500,
     "source": "MIPROMALO (offizielle Liste)",
     "class": "homologation",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden; andere Spezifikation (8-cm-Straßenpflaster) als die Wohn-Pflaster oben – nicht vermischen."
    ]
   },
   {
    "material": "pavers_installed",
    "label": "Pflaster komplett verlegt (Material + Arbeit + Transport)",
    "region": "douala/yaounde",
    "unit": "FCFA/m²",
    "sources": [
     {
      "name": "EVA Services (Komplettpaket-Angebot)",
      "price": 8500,
      "unit": "FCFA/m²",
      "specification": "Betonpflaster komplett geliefert + verlegt (inkl. Sand, Zement, Transport, Arbeit)",
      "region": "douala/yaounde",
      "class": "market",
      "date": "01.03.2026 (Promo 'eine Woche')",
      "url": "https://www.facebook.com/reel/1222050093344418/",
      "reliability": "niedrig-mittel"
     },
     {
      "name": "Clovis Takop (Unternehmer-Video)",
      "price": 13000,
      "unit": "FCFA/m²",
      "specification": "Naturstein-Pflaster komplett inkl. Material + Verlegung",
      "region": "cm",
      "class": "market",
      "date": "31.03.2026",
      "url": "https://www.facebook.com/reel/2694912160888073/",
      "reliability": "niedrig"
     }
    ],
    "sources_count": 2,
    "comparable": false,
    "cheapest_comparable": null,
    "comparability_notes": [
     "NICHT vergleichbar: Betonpflaster (EVA) vs. Naturstein (Takop) – anderes Material. Günstigster vergleichbarer Wert für Betonpflaster verlegt: 8.500 FCFA/m² (EVA, Promo). NDASI-Listenpreis verlegt: 12.000 FCFA/m² (s. ndasiProducts in prices-draft.json)."
    ]
   },
   {
    "material": "tiles_wall",
    "label": "Wandfliesen (Faïence) 20×30",
    "region": "douala",
    "unit": "FCFA/m²",
    "sources": [
     {
      "name": "Maison de Gros, Douala Terminus Saint-Michel (Globuya)",
      "price": 3500,
      "unit": "FCFA/m²",
      "specification": "Faïence 20×30 (5.250 FCFA/Karton à 25 Stück = 1,5 m²)",
      "region": "douala",
      "class": "market",
      "date": "Einträge u. a. 20.03.2026; Abruf 12.12.2026",
      "url": "https://www.globuya.com/CM/Douala/297084456822940/Maison-de-Gros",
      "reliability": "niedrig-mittel"
     },
     {
      "name": "Établissement Dodicom, Douala-Logbaba (FindGlocal, Destockage-Liste)",
      "price": 3800,
      "unit": "FCFA/m²",
      "specification": "Faïence Wand 20×30",
      "region": "douala",
      "class": "market",
      "date": "Abruf 12.12.2026",
      "url": "https://www.findglocal.com/CM/Douala/103842989413752/%C3%89tablissement-Dodicom",
      "reliability": "mittel-niedrig"
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 3500,
     "source": "Maison de Gros, Douala",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar (Format 20×30, Douala). Dodicom-Liste ist Abverkauf (Destockage)."
    ]
   },
   {
    "material": "tiles_floor",
    "label": "Bodenfliesen 30×30 (einfach)",
    "region": "douala",
    "unit": "FCFA/m²",
    "sources": [
     {
      "name": "Établissement Dodicom, Douala-Logbaba (FindGlocal, Destockage-Liste)",
      "price": 4500,
      "unit": "FCFA/m²",
      "specification": "Bodenfliese 30×30 einfach",
      "region": "douala",
      "class": "market",
      "date": "Abruf 12.12.2026",
      "url": "https://www.findglocal.com/CM/Douala/103842989413752/%C3%89tablissement-Dodicom",
      "reliability": "mittel-niedrig"
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 4500,
     "source": "Établissement Dodicom, Douala",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden für dieses Format. Weitere Dodicom-Formate: 20×20 Dusche 5.500; 30×30 matt rutschfest 7.000; 40×40 chinesisch 4.800 / tunesisch 6.200 FCFA/m²."
    ]
   },
   {
    "material": "tiles_floor",
    "label": "Bodenfliesen 60×60",
    "region": "douala",
    "unit": "FCFA/m²",
    "sources": [
     {
      "name": "Maison de Gros, Douala Terminus Saint-Michel (Globuya)",
      "price": 7300,
      "unit": "FCFA/m²",
      "specification": "Bodenfliese 60×60 (10.500 FCFA/Karton à 4 Stück = 1,44 m²)",
      "region": "douala",
      "class": "market",
      "date": "Einträge u. a. 20.03.2026; Abruf 12.12.2026",
      "url": "https://www.globuya.com/CM/Douala/297084456822940/Maison-de-Gros",
      "reliability": "niedrig-mittel"
     },
     {
      "name": "Établissement Dodicom, Douala-Logbaba (FindGlocal, Destockage-Liste)",
      "price": 9500,
      "unit": "FCFA/m²",
      "specification": "Bodenfliese 60×60 verglast Doppelcharge",
      "region": "douala",
      "class": "market",
      "date": "Abruf 12.12.2026",
      "url": "https://www.findglocal.com/CM/Douala/103842989413752/%C3%89tablissement-Dodicom",
      "reliability": "mittel-niedrig",
      "note": "Matt Doppelcharge bei Dodicom: 10.500 FCFA/m²."
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 7300,
     "source": "Maison de Gros, Douala",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar (Format 60×60); Ausführungen (verglast/matt/Doppelcharge) variieren – Preisunterschied teils spezifikationsbedingt."
    ]
   },
   {
    "material": "tile_adhesive",
    "label": "Fliesenkleber (ciment-colle), Sack",
    "region": "cm",
    "unit": "FCFA/Sack",
    "sources": [
     {
      "name": "China Shop CM (Online-Shop)",
      "price": 4300,
      "unit": "FCFA/Sack 20 kg",
      "specification": "DECOR-COLLE Ciment Colle Blanc, 20 kg (= 215 FCFA/kg)",
      "region": "cm (Online-Shop)",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://www.chinashop.cm/products",
      "reliability": "niedrig"
     },
     {
      "name": "China Shop CM (Online-Shop)",
      "price": 6900,
      "unit": "FCFA/Sack 25 kg",
      "specification": "Ciment Colle, 25 kg (= 276 FCFA/kg; statt 7.500)",
      "region": "cm (Online-Shop)",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://www.chinashop.cm/products",
      "reliability": "mittel-niedrig"
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 4300,
     "source": "China Shop CM (DECOR-COLLE 20 kg)",
     "class": "supplier_online",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleich nur bedingt: unterschiedliches Sackgewicht (20 vs. 25 kg) und Produkt (weiß/Standard). Pro kg ist DECOR-COLLE (215) günstiger als der 25-kg-Sack (276 FCFA/kg). Multiflex Ciment Colle gris in Kribi-Devis 2025: 3.200 FCFA/Sack – Sackgewicht unbekannt, nicht vergleichbar (s. gaps/Notizen)."
    ]
   },
   {
    "material": "btc_cseb_generic",
    "label": "BTC/CSEB allgemein (Fremdbezug, nicht NDASI)",
    "region": "cm",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "FAZ Architecte (Richtwert-Spanne)",
      "price": 100,
      "unit": "FCFA/Stück",
      "specification": "BTC allgemein",
      "region": "cm",
      "class": "market",
      "date": "2026",
      "url": "https://fazarchitecte.com/comment-construire-une-maison-economique-au-cameroun-a-moins-de-15-millions-fcfa/",
      "reliability": "niedrig-mittel",
      "priceRange": [
       100,
       200
      ]
     },
     {
      "name": "Dukamer, Douala PK22/PK24 (Facebook, Promo)",
      "price": 220,
      "unit": "FCFA/Stück",
      "specification": "BTCS Dukamer (Lieferung auf Kundenkosten)",
      "region": "douala",
      "class": "market",
      "date": "21.11.2026",
      "url": "https://www.facebook.com/KAMERTA237/posts/pfbid0r67FKLpNDuPEciN9NSf3suPJFfJFfZsHKGsPavcYKXnh9442c7w5XiBXRojTZopRl",
      "reliability": "niedrig"
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 100,
     "source": "FAZ Architecte (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "MIPROMALO veröffentlicht KEINEN BTC-Preis (nur Norm NC 102-114 + Format 29,5×14×9,5) – offizielle Quelle existiert nicht. NDASI-CSEB (300 FCFA) ist ein eigener Listenpreis, getrennt zu führen."
    ]
   },
   {
    "material": "cseb_ndasi",
    "label": "NDASI CSEB-Block 300×150×100 (eigener Listenpreis)",
    "region": "yaounde",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "NDASI eigene Preisliste (Redesign-Master, P—05)",
      "price": 300,
      "unit": "FCFA/Stück",
      "specification": "CSEB 300×150×100, 10 % Zementstabilisierung, Lieferung Yaoundé inklusive",
      "region": "yaounde",
      "class": "supplier_online",
      "date": "Stand Phase 1 (11.12.2026)",
      "url": null,
      "reliability": "hoch",
      "note": "Quelle: ~/workspace/ndasi-site-work/redesign-20261212/index-master.html (lokale Datei, keine URL)."
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 300,
     "source": "NDASI eigene Preisliste",
     "class": "supplier_online",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle – der eigene Listenpreis des Auftraggebers. Marktvergleich BTC allgemein: 100–220 FCFA/Stück (s. btc_cseb_generic)."
    ]
   },
   {
    "material": "parpaing",
    "label": "Parpaing hohl 15×20×40 (vibré)",
    "region": "cm/yaounde",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "BCST Buildings (Preisliste 2024)",
      "price": 350,
      "unit": "FCFA/Stück",
      "specification": "Parpaing creux vibré 15x20x40",
      "region": "cm",
      "class": "market",
      "date": "2024; Abruf 12.12.2026",
      "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024",
      "reliability": "mittel"
     },
     {
      "name": "NDASI eigene Preisliste (Redesign-Master)",
      "price": 375,
      "unit": "FCFA/Stück",
      "specification": "Hohlblock 400×150×200 (≙ 15×20×40), Lieferung Yaoundé inklusive",
      "region": "yaounde",
      "class": "supplier_online",
      "date": "Stand Phase 1 (11.12.2026)",
      "url": null,
      "reliability": "hoch",
      "note": "Quelle: index-master.html (lokale Datei). NDASI 400×120×200 ebenfalls 375 FCFA."
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 350,
     "source": "BCST Buildings (Preisliste 2024)",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar (gleiches Format). Achtung: NDASI-Preis enthält Lieferung in Yaoundé, BCST-Wert ist ein reiner Material-Listenpreis 2024."
    ]
   },
   {
    "material": "parpaing",
    "label": "Parpaing hohl 20×20×40",
    "region": "douala/cm",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "BCST Buildings (Preisliste 2024)",
      "price": 450,
      "unit": "FCFA/Stück",
      "specification": "Parpaing creux vibré 20x20x40",
      "region": "cm",
      "class": "market",
      "date": "2024; Abruf 12.12.2026",
      "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024",
      "reliability": "mittel"
     },
     {
      "name": "Devis R+2 Douala-Bonabéri (Scribd)",
      "price": 450,
      "unit": "FCFA/Stück",
      "specification": "Parpaings de 20",
      "region": "douala",
      "class": "market",
      "date": "Aug. 2023; Abruf 12.12.2026",
      "url": "https://fr.scribd.com/document/782414108/DEVIS-DE-REALISATION-DU-GROS-%C5%92UVRE-GEDEON",
      "reliability": "niedrig-mittel"
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 450,
     "source": "BCST Buildings / Devis R+2 Douala (übereinstimmend)",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Zwei unabhängige Quellen, identischer Wert. NDASI Fundamentblock (anderes Produkt) liegt ebenfalls bei 450 FCFA – nicht vermischen."
    ]
   },
   {
    "material": "parpaing",
    "label": "Parpaing hohl 10×20×40",
    "region": "cm",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "BCST Buildings (Preisliste 2024)",
      "price": 175,
      "unit": "FCFA/Stück",
      "specification": "Parpaing creux 10x20x40",
      "region": "cm",
      "class": "market",
      "date": "2024; Abruf 12.12.2026",
      "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024",
      "reliability": "mittel"
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 175,
     "source": "BCST Buildings (Preisliste 2024) – einzige Quelle",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden. BCST nennt außerdem Hourdis vibrés 15x20x50 = 450 FCFA/Stück."
    ]
   },
   {
    "material": "fired_brick_mipromalo",
    "label": "MIPROMALO Tonziegel gebrannt 29×14×10 (offizieller Vergleichswert)",
    "region": "cm",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "MIPROMALO (staatliche Produktliste)",
      "price": 305,
      "unit": "FCFA/Stück",
      "specification": "Brique de terre cuite 29×14×10 (weitere Formate 120–600 FCFA)",
      "region": "cm",
      "class": "homologation",
      "date": "undatiert; Abruf 12.12.2026",
      "url": "https://www.mipromalo.cm/index.php/fr/produits/brique-de-terre-cuite-bc",
      "reliability": "hoch als offizielle Liste (Aktualität undatiert)",
      "note": "Klasse 'homologation' hier = offizielle Hersteller-/Behördenliste."
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 305,
     "source": "MIPROMALO (offizielle Liste) – einzige Quelle",
     "class": "homologation",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden (die offizielle Liste selbst)."
    ]
   },
   {
    "material": "transport_trip",
    "label": "Transport Sanaga-Sand, 6-Rad-Fuhre (gesamt)",
    "region": "yaounde",
    "unit": "FCFA/Fuhre",
    "sources": [
     {
      "name": "ETS Innovations SARL, Yaoundé (Kommentar-Antworten)",
      "price": 110000,
      "unit": "FCFA/Fuhre",
      "specification": "Sable Sanaga, 6 roues, Gesamtpreis",
      "region": "yaounde",
      "class": "market",
      "date": "05.08.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid0ornQd1HiNWFVCZwEchtFh5gNbezurx6wELYs6zEakcn1yGoNHVMmYJoNVtbRsSdLl&id=100063705227568",
      "reliability": "niedrig"
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 110000,
     "source": "ETS Innovations, Yaoundé – einzige Quelle",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden. Alle Fuhren-Preise sind Gesamtpreise (Material + Transport, zoneabhängig) – eine reine Fahrt-Pauschale ohne Material existiert in keiner Quelle (Lücke)."
    ]
   },
   {
    "material": "transport_trip",
    "label": "Transport Sanaga-Sand, 10-Rad-Fuhre (gesamt)",
    "region": "yaounde",
    "unit": "FCFA/Fuhre",
    "sources": [
     {
      "name": "NOVACORP, Yaoundé (Flyer)",
      "price": 250000,
      "unit": "FCFA/Fuhre",
      "specification": "Transport Sable Sanaga, 10 roues, zoneabhängig",
      "region": "yaounde",
      "class": "market",
      "date": "01.12.2026",
      "url": "https://www.facebook.com/groups/159614706382758/permalink/1466563825687833/",
      "reliability": "niedrig-mittel",
      "note": "Aus Flyer nicht eindeutig trennbar, ob Material inklusive; als Obergrenze/inkl.-Verdacht lesen."
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 250000,
     "source": "NOVACORP, Yaoundé – einzige Quelle",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden."
    ]
   },
   {
    "material": "transport_trip",
    "label": "Transport Sanaga-Sand, Paquebot-Fuhre 25 t (gesamt)",
    "region": "yaounde",
    "unit": "FCFA/Fuhre",
    "sources": [
     {
      "name": "NOVACORP, Yaoundé (Flyer)",
      "price": 380000,
      "unit": "FCFA/Fuhre",
      "specification": "Sable Sanaga, Paquebot (HOWO, 25 t), zoneabhängig",
      "region": "yaounde",
      "class": "market",
      "date": "01.12.2026",
      "url": "https://www.facebook.com/groups/159614706382758/permalink/1466563825687833/",
      "reliability": "niedrig-mittel"
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 380000,
     "source": "NOVACORP, Yaoundé – einzige Quelle",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden. Phase-2-Draft führte für 'paquebot' die Spanne 250.000–380.000 – das vermischte 10-Rad- (250.000) und Paquebot-Preis (380.000); hier getrennt."
    ]
   },
   {
    "material": "transport_trip",
    "label": "Transport Steinbruch-Sand, 20-t-Fuhre (gesamt inkl. Transport)",
    "region": "yaounde",
    "unit": "FCFA/Fuhre 20 t",
    "sources": [
     {
      "name": "ETS Innovations SARL, Yaoundé (April-Thread)",
      "price": 155000,
      "unit": "FCFA/Fuhre 20 t",
      "specification": "Sable carrière, 20 t, gesamt",
      "region": "yaounde",
      "class": "market",
      "date": "01.04.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid0Axp2ZjFtyEyPmYkvmqy5cX7LZaK965VxerwFjP1J1yK3deB8C4gQWsrMewKs1Kp1l&id=100063705227568",
      "reliability": "niedrig"
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 155000,
     "source": "ETS Innovations, Yaoundé – einzige Quelle",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden. ETS nennt außerdem Steinbruch-Sand 17 t = 130.000 FCFA/Fuhre (05.08.2026) – andere Fuhren-Größe."
    ]
   },
   {
    "material": "transport_trip",
    "label": "Transport Kies, 20-t-Fuhre (gesamt inkl. Transport)",
    "region": "yaounde",
    "unit": "FCFA/Fuhre 20 t",
    "sources": [
     {
      "name": "ETS Innovations SARL, Yaoundé (Kommentar-Antworten Apr./Aug. 2026)",
      "price": 170000,
      "unit": "FCFA/Fuhre 20 t",
      "specification": "Kies 5/15, 20 t inkl. Transport, zoneabhängig",
      "region": "yaounde",
      "class": "market",
      "date": "Apr. 2026 (170.000) bis Aug. 2026 (270.000)",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid0Axp2ZjFtyEyPmYkvmqy5cX7LZaK965VxerwFjP1J1yK3deB8C4gQWsrMewKs1Kp1l&id=100063705227568",
      "reliability": "niedrig",
      "priceRange": [
       170000,
       270000
      ]
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 170000,
     "source": "ETS Innovations, Yaoundé (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur 1 belastbarer Anbieter; starke Zonenstreuung (170.000–270.000) – kein Fixpreis ableitbar."
    ]
   },
   {
    "material": "transport_trip",
    "label": "Transport Sand, Paquebot-Fuhre nach Douala PK19 (gesamt)",
    "region": "douala",
    "unit": "FCFA/Fuhre",
    "sources": [
     {
      "name": "ETS Innovations SARL (August-Thread)",
      "price": 105000,
      "unit": "FCFA/Fuhre",
      "specification": "Sable tranchant, Paquebot 25 t → Douala PK19, gesamt",
      "region": "douala",
      "class": "market",
      "date": "05.08.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid0ornQd1HiNWFVCZwEchtFh5gNbezurx6wELYs6zEakcn1yGoNHVMmYJoNVtbRsSdLl&id=100063705227568",
      "reliability": "niedrig",
      "note": "Auffallend günstig ggü. Yaoundé – vermutlich kurze Strecke ab Lager Douala."
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 105000,
     "source": "ETS Innovations – einzige Quelle",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden; nicht mit Yaoundé-Fuhren gleicher Klasse vergleichbar (andere Strecke/Region)."
    ]
   },
   {
    "material": "fuel",
    "label": "Diesel (Gasoil), Zapfsäulenpreis",
    "region": "cm (national)",
    "unit": "FCFA/l",
    "sources": [
     {
      "name": "CSPH-Preisstruktur via Infos Pratiques Cameroun",
      "price": 828,
      "unit": "FCFA/l",
      "specification": "Gasoil, administrierter Endpreis",
      "region": "cm (national)",
      "class": "homologation",
      "date": "seit 03.02.2024 unverändert; Seite Stand März 2026",
      "url": "https://infospratiques.cm/prix-carburant-cameroun/",
      "reliability": "hoch",
      "note": "Klasse 'homologation' hier = staatlich administrierter Preis (CSPH)."
     },
     {
      "name": "CSPH-Preisstruktur Okt. 2026 via Mboa Finances",
      "price": 828,
      "unit": "FCFA/l",
      "specification": "Gasoil, administrierter Endpreis",
      "region": "cm (national)",
      "class": "homologation",
      "date": "Okt. 2026",
      "url": "https://www.mboafinances.com/carburant-le-cout-d-importation-du-gasoil-bondit-de-49-en-trois-mois-au-cameroun",
      "reliability": "hoch"
     },
     {
      "name": "CSPH-Preisstruktur Sept. 2026 via Cameroun Infos / Investir au Cameroun",
      "price": 828,
      "unit": "FCFA/l",
      "specification": "Gasoil, administrierter Endpreis",
      "region": "cm (national)",
      "class": "homologation",
      "date": "Sept. 2026",
      "url": "https://camerouninfos.com/cameroun-gasoil-importe-flambe-315-etat-absorbe-choc/",
      "reliability": "hoch"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 828,
     "source": "CSPH (administriert, alle Quellen identisch)",
     "class": "homologation",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Drei Wiedergaben derselben CSPH-Struktur – administrierter Einheitspreis, keine Marktstreuung. Hinweis: Importkosten Okt. 2026 lagen über dem Endpreis (Staat kompensiert) – Erhöhungsrisiko."
    ]
   },
   {
    "material": "fuel",
    "label": "Super (Benzin), Zapfsäulenpreis",
    "region": "cm (national)",
    "unit": "FCFA/l",
    "sources": [
     {
      "name": "CSPH-Preisstruktur via Infos Pratiques Cameroun",
      "price": 840,
      "unit": "FCFA/l",
      "specification": "Super, administrierter Endpreis",
      "region": "cm (national)",
      "class": "homologation",
      "date": "seit 03.02.2024 unverändert",
      "url": "https://infospratiques.cm/prix-carburant-cameroun/",
      "reliability": "hoch"
     },
     {
      "name": "CSPH-Preisstruktur Sept. 2026 via Cameroun Infos / Investir au Cameroun",
      "price": 840,
      "unit": "FCFA/l",
      "specification": "Super, administrierter Endpreis",
      "region": "cm (national)",
      "class": "homologation",
      "date": "Sept. 2026",
      "url": "https://camerouninfos.com/cameroun-gasoil-importe-flambe-315-etat-absorbe-choc/",
      "reliability": "hoch"
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 840,
     "source": "CSPH (administriert, alle Quellen identisch)",
     "class": "homologation",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Administrierter Einheitspreis (CSPH). Kerosin (pétrole lampant) laut gleicher Struktur: 350 FCFA/l."
    ]
   },
   {
    "material": "solar_panel",
    "label": "Solarmodul monokristallin 550 Wp, Stück",
    "region": "cm",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "Glotelho Cameroun (Online-Shop)",
      "price": 85000,
      "unit": "FCFA/Stück",
      "specification": "ALLTOP ST-P-M-550W monokristallin 550 W (Aktionspreis, statt 110.000)",
      "region": "cm (Online-Shop)",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://glotelho.cm/search?limit=40&q=panneaux solaires",
      "reliability": "mittel"
     },
     {
      "name": "Light Cameroun (Online-Shop)",
      "price": 100000,
      "unit": "FCFA/Stück",
      "specification": "CEM550W Mono 550 W",
      "region": "cm (Online-Shop)",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://lightcameroun.com/98-quincaillerie?q=Cat%C3%A9gories-Electricit%C3%A9-Equipements+et+Machines-Outillage",
      "reliability": "mittel-niedrig"
     },
     {
      "name": "ESC Ensky Solar Cameroun (Facebook-Flyer, Promo)",
      "price": 77000,
      "unit": "FCFA/Stück",
      "specification": "Modul 550 W, Garantie 10 Jahre – Preis pro Stück bei Abnahme von 10 Stück (Großhandels-Bedingung)",
      "region": "cm",
      "class": "market",
      "date": "24.03.2026 (Oster-Promo)",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid0ESXxneATBJgJU2k5kGr1RgwM4jZSPorkeBZRUZnop5dwpswYRKQTeui2UQHPNsmZl&id=61585369852943",
      "reliability": "niedrig"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 85000,
     "source": "Glotelho Cameroun (Einzelhandel)",
     "class": "supplier_online",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar im Einzelhandel: Glotelho 85.000 vs. Light Cameroun 100.000. Der ESC-Preis (77.000) gilt nur bei Abnahme von 10 Stück (Promo/Großhandel) – deshalb NICHT cheapest_comparable, nur als Konditions-Anker vermerkt. Glotelho listet außerdem Bifacial 585 W = 85.000 und Mono 580 W = 95.000 FCFA."
    ]
   },
   {
    "material": "solar_panel",
    "label": "Solarmodul 450–550 Wp, Stück (Markterhebung)",
    "region": "douala/yaounde",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "Kidenzo (Markterhebung Douala Akwa/Deido, Yaoundé Marché central/Mokolo)",
      "price": 70000,
      "unit": "FCFA/Stück",
      "specification": "Modul mono 450–550 Wp (Jinko/Longi/Trina)",
      "region": "douala/yaounde",
      "class": "market",
      "date": "aktualisiert 17.10.2026; Abruf 12.12.2026",
      "url": "https://www.kidenzo.store/energie-solaire/prix-panneau-solaire-au-cameroun-en",
      "reliability": "mittel",
      "priceRange": [
       70000,
       105000
      ]
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 70000,
     "source": "Kidenzo Markterhebung (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle (Spanne über Modulgrößen/Marken). Pro-Wp-Ableitung in Phase 2: ~175 FCFA/Wp (Schätzung, Spanne 130–230) – keine eigenständige Quelle."
    ]
   },
   {
    "material": "solar_battery",
    "label": "Batterie Gel 12 V 200 Ah (2,4 kWh brutto)",
    "region": "cm",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "Kidenzo (Markterhebung)",
      "price": 135000,
      "unit": "FCFA/Stück",
      "specification": "Batterie Gel 12 V 200 Ah",
      "region": "douala/yaounde",
      "class": "market",
      "date": "aktualisiert 17.10.2026; Abruf 12.12.2026",
      "url": "https://www.kidenzo.store/energie-solaire/prix-panneau-solaire-au-cameroun-en",
      "reliability": "mittel",
      "priceRange": [
       135000,
       195000
      ]
     },
     {
      "name": "Africa Renewable Energy (A.R.E., Online-Shop)",
      "price": 175000,
      "unit": "FCFA/Stück",
      "specification": "Gel Battery 200 Ah / 12 V",
      "region": "cm (Online-Shop)",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://africarenewablesenergy.com/products",
      "reliability": "mittel-niedrig"
     }
    ],
    "sources_count": 2,
    "comparable": true,
    "cheapest_comparable": {
     "price": 135000,
     "source": "Kidenzo Markterhebung (Spanne, Untergrenze)",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Vergleichbar (gleiche Kapazität/Spannung). ESC-Flyer nennt Gel 250 Ah bis 180.000 FCFA – andere Kapazität, nicht vergleichbar."
    ]
   },
   {
    "material": "solar_battery",
    "label": "Batterie LiFePO4 48 V 100 Ah (5 kWh)",
    "region": "cm",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "Kidenzo (Markterhebung)",
      "price": 950000,
      "unit": "FCFA/Stück",
      "specification": "LiFePO4 48 V 100 Ah (5 kWh), mit BMS",
      "region": "douala/yaounde",
      "class": "market",
      "date": "aktualisiert 17.10.2026; Abruf 12.12.2026",
      "url": "https://www.kidenzo.store/energie-solaire/prix-panneau-solaire-au-cameroun-en",
      "reliability": "mittel",
      "priceRange": [
       950000,
       1450000
      ]
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 950000,
     "source": "Kidenzo Markterhebung (Spanne, Untergrenze) – einzige Quelle",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden für 5 kWh. A.R.E. listet eine 10-kWh-Lithium-Batterie zu 950.000 FCFA – andere Kapazität (pro kWh deutlich günstiger), NICHT vergleichbar und wegen unklarer Shop-Kategorisierung nur als Hinweis vermerkt. ESC-Flyer: Lithium 5 kWh = 550.000 FCFA (Promo, März 2026) – deutlich unter Kidenzo-Spanne; als Promo-Einzelbeleg vermerkt, nicht als zweite belastbare Quelle gewertet."
    ]
   },
   {
    "material": "solar_inverter",
    "label": "Hybrid-Wechselrichter ca. 3 kVA",
    "region": "cm",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "Kidenzo (Markterhebung)",
      "price": 220000,
      "unit": "FCFA/Stück",
      "specification": "Onduleur hybride 3 kVA 24 V, Pure Sine Wave, ab-Preis",
      "region": "douala/yaounde",
      "class": "market",
      "date": "aktualisiert 17.10.2026; Abruf 12.12.2026",
      "url": "https://www.kidenzo.store/energie-solaire/prix-panneau-solaire-au-cameroun-en",
      "reliability": "mittel"
     },
     {
      "name": "Fiche de Produit Pour Technicien (Händler-Preisliste, Scribd)",
      "price": 350000,
      "unit": "FCFA/Stück",
      "specification": "Inverter TTNERGY 3,5 kW Off-Grid (kein Hybrid/Parallel)",
      "region": "cm",
      "class": "supplier_online",
      "date": "Abruf 12.12.2026",
      "url": "https://fr.scribd.com/document/959870731/Fiche-de-Produit-Pour-Technicien",
      "reliability": "niedrig-mittel"
     }
    ],
    "sources_count": 2,
    "comparable": false,
    "cheapest_comparable": null,
    "comparability_notes": [
     "NICHT vergleichbar: 3 kVA Hybrid (Kidenzo, ab-Preis) vs. 3,5 kW Off-Grid ohne Hybrid-Funktion (Technikerliste). Günstigster Wert der Klasse: 220.000 FCFA (Kidenzo, ab). Dieselbe Technikerliste: TTNERGY 4,2 kVA = 250.000; 6,2 kW = 450.000; DEYE 12 kW = 2.400.000 FCFA."
    ]
   },
   {
    "material": "solar_inverter",
    "label": "Hybrid-Wechselrichter 5 kVA 48 V MPPT",
    "region": "cm",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "Kidenzo (Markterhebung)",
      "price": 480000,
      "unit": "FCFA/Stück",
      "specification": "Onduleur hybride 5 kVA 48 V mit MPPT",
      "region": "douala/yaounde",
      "class": "market",
      "date": "aktualisiert 17.10.2026; Abruf 12.12.2026",
      "url": "https://www.kidenzo.store/energie-solaire/prix-panneau-solaire-au-cameroun-en",
      "reliability": "mittel",
      "priceRange": [
       480000,
       650000
      ]
     }
    ],
    "sources_count": 1,
    "comparable": true,
    "cheapest_comparable": {
     "price": 480000,
     "source": "Kidenzo Markterhebung (Spanne, Untergrenze) – einzige Quelle",
     "class": "market",
     "basis": "range_low"
    },
    "comparability_notes": [
     "Nur 1 belastbare Quelle gefunden. Glotelho-Packs (JDSOLAR) sind Bundle-Preise, keine Einzel-Wechselrichterpreise."
    ]
   },
   {
    "material": "wood_chevron",
    "label": "Chevron (Sparren/Kantholz), Stück",
    "region": "douala/cm",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "Devis R+2 Douala-Bonabéri (Scribd)",
      "price": 3000,
      "unit": "FCFA/Stück",
      "specification": "Chevron (Devis-Position, ohne Maßangabe)",
      "region": "douala",
      "class": "market",
      "date": "Aug. 2023; Abruf 12.12.2026",
      "url": "https://fr.scribd.com/document/782414108/DEVIS-DE-REALISATION-DU-GROS-%C5%92UVRE-GEDEON",
      "reliability": "niedrig-mittel"
     },
     {
      "name": "Lorenzo Bois, Dépôt Bonamoussadi – Douala 5e (Facebook-Katalog)",
      "price": 3300,
      "unit": "FCFA/Stück",
      "specification": "Chevron Bois Dur (Hartholz)",
      "region": "douala",
      "class": "supplier_online",
      "date": "18.11.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid02LZuiVRmSFaDhPxSPh2NGF2tVnkStgkZvWbaLwzg1RDEDshnoQtZCKpi4KnDDcmo8l&id=61588544783317",
      "reliability": "mittel-niedrig",
      "note": "Nur Abholung am Depot."
     },
     {
      "name": "BCST Buildings (Preisliste 2024)",
      "price": 2400,
      "unit": "FCFA/Stück",
      "specification": "Chevron de coffrage 5x8, 5 m (Schalungsholz – andere Verwendung)",
      "region": "cm",
      "class": "market",
      "date": "2024; Abruf 12.12.2026",
      "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024",
      "reliability": "mittel"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 3000,
     "source": "Devis R+2 Douala-Bonabéri",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleich für Dach-Chevrons: Devis Douala 3.000 vs. Lorenzo 3.300. Der BCST-Wert (2.400) ist ein Schalungs-Chevron 5×8 – andere Spezifikation, deshalb NICHT cheapest. Ältere Anker: Devis Yaoundé 2018 Chevron = 2.300; Devis Bandjoun 2022 Chevron 8×8 = 2.500 FCFA (historisch). Längen der Stücke sind in den Quellen meist nicht angegeben – vor Phase 4 verifizieren."
    ]
   },
   {
    "material": "wood_latte",
    "label": "Latte (Dachlatte), Stück",
    "region": "douala/cm",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "Lorenzo Bois, Dépôt Bonamoussadi – Douala 5e (Facebook-Katalog)",
      "price": 2000,
      "unit": "FCFA/Stück",
      "specification": "Latte de Charpente (Arthuis)",
      "region": "douala",
      "class": "supplier_online",
      "date": "18.11.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid02LZuiVRmSFaDhPxSPh2NGF2tVnkStgkZvWbaLwzg1RDEDshnoQtZCKpi4KnDDcmo8l&id=61588544783317",
      "reliability": "mittel-niedrig"
     },
     {
      "name": "Devis R+2 Douala-Bonabéri (Scribd)",
      "price": 2000,
      "unit": "FCFA/Stück",
      "specification": "Latte de 5 m",
      "region": "douala",
      "class": "market",
      "date": "Aug. 2023; Abruf 12.12.2026",
      "url": "https://fr.scribd.com/document/782414108/DEVIS-DE-REALISATION-DU-GROS-%C5%92UVRE-GEDEON",
      "reliability": "niedrig-mittel"
     },
     {
      "name": "Devis Toiture Bandjoun (Scribd)",
      "price": 1200,
      "unit": "FCFA/Stück",
      "specification": "Latte pour coffrage (Schalungslatte – andere Verwendung)",
      "region": "bandjoun (West)",
      "class": "market",
      "date": "29.06.2022; Abruf 12.12.2026",
      "url": "https://fr.scribd.com/document/816501901/devis-raoul",
      "reliability": "niedrig"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 2000,
     "source": "Lorenzo Bois / Devis R+2 Douala (übereinstimmend)",
     "class": "supplier_online/market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "Vergleichbar (Dachlatten Douala): zwei Quellen übereinstimmend 2.000 FCFA. Die Bandjoun-Latte (1.200) ist eine Schalungslatte von 2022 – andere Spezifikation/Region, nicht cheapest. Devis Yaoundé 2018: Latte = 1.500 FCFA (historisch)."
    ]
   },
   {
    "material": "wood_planche",
    "label": "Planche (Brett), Stück",
    "region": "douala/cm",
    "unit": "FCFA/Stück",
    "sources": [
     {
      "name": "Devis R+2 Douala-Bonabéri (Scribd)",
      "price": 5500,
      "unit": "FCFA/Stück",
      "specification": "Planche de 5 m",
      "region": "douala",
      "class": "market",
      "date": "Aug. 2023; Abruf 12.12.2026",
      "url": "https://fr.scribd.com/document/782414108/DEVIS-DE-REALISATION-DU-GROS-%C5%92UVRE-GEDEON",
      "reliability": "niedrig-mittel"
     },
     {
      "name": "Lorenzo Bois, Dépôt Bonamoussadi – Douala 5e (Facebook-Katalog)",
      "price": 6000,
      "unit": "FCFA/Stück",
      "specification": "Planche Blanche Allemande Non Rabotée (gehobelt/rabotée: 6.300)",
      "region": "douala",
      "class": "supplier_online",
      "date": "18.11.2026",
      "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid02LZuiVRmSFaDhPxSPh2NGF2tVnkStgkZvWbaLwzg1RDEDshnoQtZCKpi4KnDDcmo8l&id=61588544783317",
      "reliability": "mittel-niedrig"
     },
     {
      "name": "BCST Buildings (Preisliste 2024)",
      "price": 4200,
      "unit": "FCFA/Stück",
      "specification": "Planche de coffrage 300x30 (Schalungsbrett – andere Spezifikation)",
      "region": "cm",
      "class": "market",
      "date": "2024; Abruf 12.12.2026",
      "url": "https://www.bcst-buildings.com/blog/prix-des-materiaux-de-construction-au-cameroun-2024",
      "reliability": "mittel"
     }
    ],
    "sources_count": 3,
    "comparable": true,
    "cheapest_comparable": {
     "price": 5500,
     "source": "Devis R+2 Douala-Bonabéri",
     "class": "market",
     "basis": "list_price"
    },
    "comparability_notes": [
     "BCST-Wert (4.200) ist ein Schalungsbrett 300×30 – andere Spezifikation, nicht cheapest. Historischer Anker Garoua (Studie, undatiert): Planche 6 m × 30 × 3 cm = 4.500; Chevron 6 m 8×8 = 3.200; Latte 6 m 8×4 = 1.600 FCFA (Nord-Region, nicht Zielregion)."
    ]
   }
  ],
  "gaps": [
   {
    "material": "cement_32_5 / cement_42_5",
    "region": "kribi",
    "status": "gap",
    "note": "Kein aktueller belastbarer Händlerpreis 2026 gefunden (auch nach Web-Nachsuche 12.12.2026). Einziger Wert: historischer Devis R+3 Kribi, 4.650 FCFA ohne Klassenangabe (s. Eintrag cement_generic/kribi). Phase-2-Schätzungen (32.5: 4.700; 42.5: 5.200 FCFA) sind KEINE Quellen und wurden nicht als Quelle eingetragen. Die MarketLens-Studie 'Kribi 2026' (4.500 XAF pro 100-kg-Sack) wurde verworfen: Einheit unplausibel, Studie ohne Händlerbelege."
   },
   {
    "material": "cement_32_5",
    "region": "limbe",
    "status": "gap",
    "note": "Kein eigener Limbe-Beleg; nur gemeinsamer Fako-Wert (NNANG, 42.5). Phase-2-Schätzung 4.700 FCFA ist keine Quelle."
   },
   {
    "material": "cement_42_5 (CIMAF Portland Composite Promo 4.100)",
    "region": "buea",
    "status": "single_unclear",
    "note": "TATA-Promo 4.100 FCFA (23.10.2026) mit unklarer Klassenzuordnung – dokumentiert, aber nicht in cheapest_comparable aufgenommen."
   },
   {
    "material": "sand / gravel pro m³",
    "region": "limbe, buea, kribi",
    "status": "gap",
    "note": "Keine belastbaren m³-Preise; Handel nur pro Tonne/Fuhre ohne Volumenangabe. Umrechnung nur über Schüttdichte-Annahme (Sand/Kies lose ca. 1.500–1.700 kg/m³, technischer Richtwert) möglich – nicht als Preisquelle eingetragen."
   },
   {
    "material": "transport_earth",
    "region": "cm",
    "status": "gap",
    "note": "Kein Preis für Erde/Aushub-Transport gefunden; ein Händler (ETS Innovations) sagt explizit, Erde werde nicht verkauft/transportiert. Reine Fahrt-Pauschale ohne Material existiert in keiner Quelle."
   },
   {
    "material": "paint_per_liter (belastbarer Händlerpreis)",
    "region": "cm",
    "status": "gap",
    "note": "Handel läuft über Töpfe (15 L / 25 kg / 30 kg), Fachhändler zeigen Preise nur nach Login (Bativel). Literpreis nur als Schätzung aus Topfpreisen ableitbar (1.000–2.500 FCFA/l)."
   },
   {
    "material": "pavers per piece",
    "region": "cm",
    "status": "gap",
    "note": "Kein belastbarer Stückpreis mit Formatangabe gefunden; alle Quellen rechnen pro m²."
   },
   {
    "material": "tiles (Yaoundé aktuell, Limbe/Buea/Kribi)",
    "region": "yaounde, limbe, buea, kribi",
    "status": "gap",
    "note": "Aktuelle Händlerpreise nur für Douala (Dodicom, Maison de Gros). Yaoundé nur Devis 2020 (historisch: Grès cérame 9.000, Faïence 5.500 FCFA/m²)."
   },
   {
    "material": "steel_bar Ø25 zweite Quelle",
    "region": "cm",
    "status": "single_source",
    "note": "Trotz Nachsuche nur Infos Pratiques (Spanne 24.000–32.000). Homologations-Liste 2023 endet bei Ø12."
   },
   {
    "material": "roofing (Limbe/Buea/Kribi)",
    "region": "limbe, buea, kribi",
    "status": "gap",
    "note": "Keine Händlerpreise für Dachbleche in den Südwest-/Süd-Regionen gefunden; alle Belege Yaoundé/Douala/Bafoussam bzw. Online-Shops."
   }
  ]
 },
 "climate": {
  "_rainfallNote": "KEINE IDF-Regenintensitäten (Bemessung) für CM auffindbar → Regenwasser-Tool darf nur Ertrag (Jahres-/Monatsmengen) rechnen, keine Entwässerungs-Bemessung. Ertrag: Liter = Dachfläche m² × Niederschlag mm × Abflussbeiwert.",
  "ghiKwhM2Year": {
   "douala": {
    "class": "technical",
    "default": 1683,
    "reliability": "mittel-hoch",
    "source": "Global Solar Atlas (World Bank/Solargis) via Sekundärzitat",
    "sourceUrl": "https://globalsolaratlas.info"
   },
   "garoua_contrast": {
    "class": "technical",
    "default": 2127,
    "reliability": "mittel-hoch",
    "source": "Global Solar Atlas via Sekundärzitat",
    "sourceUrl": "https://globalsolaratlas.info"
   },
   "yaounde": {
    "default": null,
    "note": "LÜCKE – punktgenau nicht abgerufen; PSH-Wert ist der Anker"
   }
  },
  "peakSunHours": {
   "douala": {
    "bestMonth": 5.09,
    "class": "technical",
    "default": 4.19,
    "reliability": "mittel",
    "source": "PVGIS-ERA5 2005–2020 via BlueGreenOE",
    "sourceUrl": "https://www.bluegreenoe.com/blog/solar-street-lights-cameroon/",
    "unit": "h/Tag",
    "worstMonth": 3.29
   },
   "limbe_buea_kribi": {
    "class": "estimate",
    "default": 4.19,
    "note": "Proxy Douala (Küstenregion), im Tool kennzeichnen",
    "reliability": "niedrig"
   },
   "yaounde": {
    "bestMonth": 5.17,
    "class": "technical",
    "default": 4.51,
    "reliability": "mittel",
    "source": "PVGIS-ERA5 2005–2020 via BlueGreenOE",
    "sourceUrl": "https://www.bluegreenoe.com/blog/solar-street-lights-cameroon/",
    "unit": "h/Tag",
    "worstMonth": 3.97
   }
  },
  "rainfallMmPerYear": {
   "buea": {
    "class": "estimate",
    "default": null,
    "note": "LÜCKE – kein belastbarer Einzelwert (Hanglage ~1.000 m). NICHT mit Limbe gleichsetzen; Proxy nur mit Kennzeichnung.",
    "reliability": "niedrig"
   },
   "douala": {
    "class": "technical",
    "default": 3603,
    "reliability": "hoch",
    "source": "WMO via BlueGreenAtlas (Korridor 3.150–3.900)",
    "sourceUrl": "https://bluegreenatlas.com/climate/cameroon_climate.html"
   },
   "garoua_contrast": {
    "class": "technical",
    "default": 997,
    "reliability": "hoch",
    "source": "NOAA via BlueGreenAtlas",
    "sourceUrl": "https://bluegreenatlas.com/climate/cameroon_climate.html"
   },
   "kribi": {
    "class": "technical",
    "default": 3142,
    "reliability": "mittel",
    "source": "Weather-and-Climate",
    "sourceUrl": "https://weather-and-climate.com/average-monthly-Rainfall-Temperature-Sunshine-in-Cameroon"
   },
   "limbe": {
    "class": "technical",
    "default": 4032,
    "reliability": "mittel",
    "source": "Weather-and-Climate (eine Quelle)",
    "sourceUrl": "https://weather-and-climate.com/average-monthly-Rainfall-Temperature-Sunshine-in-Cameroon"
   },
   "yaounde": {
    "class": "technical",
    "default": 1541,
    "reliability": "hoch",
    "source": "WMO-Normalwerte via BlueGreenAtlas (Korridor 1.540–1.680)",
    "sourceUrl": "https://bluegreenatlas.com/climate/cameroon_climate.html"
   }
  }
 },
 "labor": {
  "_note": "Keine offizielle BTP-Lohntabelle online auffindbar. SMIG ist nur gesetzlicher Anker. Alle Tagessätze = Marktbeobachtung (Jobbörsen Nov./Dez. 2026), als änderbare Defaults führen.",
  "foremanMonthly": {
   "class": "estimate",
   "default": 200000,
   "label": "Vorarbeiter / Chef de chantier",
   "note": "Nur Aggregat-Quelle; Einzelinserat Odza 80.000–100.000 widerspricht – Widerspruch dokumentiert. KEIN Tagessatz belegt.",
   "range": [
    150000,
    250000
   ],
   "reliability": "mittel-niedrig",
   "source": "Job Cameroun, Salaires moyens 2026",
   "sourceUrl": "https://www.job-cameroun.com/blog/salaires-moyens-cameroun-2026",
   "unit": "FCFA/Monat",
   "userEditable": true
  },
  "helperDay": {
   "class": "market",
   "default": 3500,
   "label": "Helfer (manœuvre)",
   "range": [
    3000,
    4000
   ],
   "regions": [
    "yaounde",
    "douala"
   ],
   "reliability": "mittel",
   "source": "Job Cameroun / Kamerjob, Inserats-Konvergenz Nov.–Dez. 2026",
   "sourceUrl": "https://www.job-cameroun.com/offre/6067-besoin-technicien-btp-9-decembre-2026",
   "unit": "FCFA/Tag",
   "userEditable": true
  },
  "masonDay": {
   "class": "market",
   "default": 7000,
   "label": "Maurer (maçon)",
   "range": [
    5000,
    8000
   ],
   "regions": [
    "yaounde",
    "douala"
   ],
   "reliability": "mittel",
   "source": "Hancover BTP Referenzsatz + Job-Cameroun-Inserate",
   "sourceUrl": "https://hancover-btp.netlify.app/",
   "unit": "FCFA/Tag",
   "userEditable": true
  },
  "pieceRates": {
   "blockLaying": {
    "class": "market",
    "default": 75,
    "range": [
     50,
     100
    ],
    "reliability": "niedrig-mittel",
    "source": "Job Cameroun Inserate (Soa 50; Douala 100)",
    "unit": "FCFA/Parpaing",
    "userEditable": true
   },
   "formwork": {
    "class": "market",
    "default": 600,
    "reliability": "niedrig",
    "source": "Job Cameroun 09.12.2026",
    "unit": "FCFA/m²",
    "userEditable": true
   },
   "plastering": {
    "class": "market",
    "default": 700,
    "reliability": "niedrig",
    "source": "Job Cameroun 09.12.2026",
    "unit": "FCFA/m²",
    "userEditable": true
   }
  },
  "smigMonthly": {
   "class": "official",
   "default": 60000,
   "reliability": "hoch",
   "source": "Décret n°2023/00338/PM du 21.03.2023",
   "sourceUrl": "https://blessfuh.com/minimum-wage-in-cameroon/",
   "unit": "FCFA/Monat",
   "userEditable": false
  }
 },
 "solar": {
  "_note": "Komponentenpreise = Markt 2026 (Douala/Yaoundé), stark streuend, zwingend editierbar. Quelle: Kidenzo Markterhebung (17.10.2026), Gegenproben Glotelho/Cameroun Energy.",
  "batteryGel200Ah12V": {
   "class": "market",
   "default": 165000,
   "range": [
    135000,
    195000
   ],
   "reliability": "mittel",
   "source": "Kidenzo",
   "unit": "FCFA/Stück (2,4 kWh brutto)",
   "userEditable": true
  },
  "batteryLiFePO4_5kWh": {
   "class": "market",
   "default": 1200000,
   "range": [
    950000,
    1450000
   ],
   "reliability": "mittel",
   "source": "Kidenzo",
   "unit": "FCFA/Stück (48 V 100 Ah)",
   "userEditable": true
  },
  "designDefaults": {
   "_note": "DoD/Wirkungsgrade = technische Standard-Annahmen (Master-Prompt §13: Wirkungsgrade, Entladetiefe, Systemverluste berücksichtigen) – im Tool als Annahmen ausweisen und editierbar machen.",
   "dodGel": 0.5,
   "dodLiFePO4": 0.85,
   "systemEfficiency": 0.75
  },
  "inverterHybrid3kVA": {
   "class": "market",
   "default": 220000,
   "range": [
    220000,
    null
   ],
   "reliability": "mittel",
   "source": "Kidenzo",
   "unit": "FCFA/Stück (ab)",
   "userEditable": true
  },
  "inverterHybrid5kVA": {
   "class": "market",
   "default": 565000,
   "range": [
    480000,
    650000
   ],
   "reliability": "mittel",
   "source": "Kidenzo",
   "unit": "FCFA/Stück",
   "userEditable": true
  },
  "panelPerWp": {
   "class": "estimate",
   "default": 175,
   "note": "Abgeleitet aus Modul 450–550 Wp = 70.000–105.000 FCFA/Stück",
   "range": [
    130,
    230
   ],
   "reliability": "mittel",
   "source": "Kidenzo",
   "sourceUrl": "https://www.kidenzo.store/energie-solaire/prix-panneau-solaire-au-cameroun-en",
   "unit": "FCFA/Wp",
   "userEditable": true
  }
 },
 "generator": {
  "_note": "Nur Orientierung (Master-Prompt Tool 13). Verbrauch l/h je kVA NICHT belegt (Lücke) – keine Zahl erfinden.",
  "dieselLargePerKva": {
   "class": "estimate",
   "default": 160000,
   "range": [
    110000,
    210000
   ],
   "reliability": "niedrig",
   "source": "Abgeleitet aus Glotelho (6,2 kVA = 649.750; 50 kVA = 7.527.300) + Perkins-Händlerliste Douala – NICHT linear belastbar, nur mit Spanne zeigen",
   "unit": "FCFA/kVA (Diesel, markenabhängig)",
   "userEditable": true
  },
  "petrolSmallPerKva": {
   "class": "estimate",
   "default": 80000,
   "range": [
    70000,
    90000
   ],
   "reliability": "niedrig-mittel",
   "source": "Abgeleitet aus Shop-Listungen Light Cameroun / Glotelho (1,8 kVA = 96.000; 2,8 kVA ≈ 193.600–205.000)",
   "sourceUrl": "https://lightcameroun.com/14-gros-electro-menager?order=product.date_add.asc&q=Cat%C3%A9gories-Groupe+%C3%A9lectrog%C3%A8ne",
   "unit": "FCFA/kVA (1,8–2,8 kVA Benzin)",
   "userEditable": true
  }
 },
 "transport": {
  "_note": "KEINE reine Fahrt-Pauschale (ohne Material) auffindbar. Händler nennen Gesamtpreise je Zone/Fuhre inkl. Transport. Alle Werte = änderbare Schätz-Defaults auf Marktbasis, vor Ort bestätigen. Regenzeit-Aufschlag (Sanaga-Zugang) historisch belegt.",
  "earthTransport": {
   "default": null,
   "note": "LÜCKE – kein Preis für Erde/Aushub gefunden; Händler verkaufen Erde teils gar nicht. Im Tool nur als Freifeld."
  },
  "fuel": {
   "gasoil": {
    "class": "official",
    "default": 828,
    "reliability": "hoch",
    "source": "CSPH-Preisstruktur, seit 03.02.2024; durch Strukturen Sept./Okt. 2026 bestätigt",
    "sourceUrl": "https://infospratiques.cm/prix-carburant-cameroun/",
    "unit": "FCFA/l",
    "userEditable": true
   },
   "super": {
    "class": "official",
    "default": 840,
    "reliability": "hoch",
    "source": "CSPH-Preisstruktur, seit 03.02.2024",
    "sourceUrl": "https://infospratiques.cm/prix-carburant-cameroun/",
    "unit": "FCFA/l",
    "userEditable": true
   }
  },
  "perTripYaounde": {
   "paquebot": {
    "class": "market",
    "default": 315000,
    "range": [
     250000,
     380000
    ],
    "reliability": "niedrig-mittel",
    "source": "NOVACORP-Flyer (01.12.2026); Materialanteil nicht eindeutig trennbar",
    "sourceUrl": "https://www.facebook.com/groups/159614706382758/permalink/1466563825687833/",
    "unit": "FCFA/Fuhre (Sanaga-Sand, gesamt)",
    "userEditable": true
   },
   "truck20tGravel": {
    "class": "market",
    "default": 220000,
    "range": [
     170000,
     270000
    ],
    "reliability": "niedrig",
    "source": "ETS Innovations (Apr./Aug. 2026, starke Zonenstreuung)",
    "unit": "FCFA/Fuhre 20 t (Kies gesamt inkl. Transport)",
    "userEditable": true
   },
   "truck20tSandCarriere": {
    "class": "market",
    "default": 155000,
    "reliability": "niedrig",
    "source": "ETS Innovations (Apr. 2026)",
    "unit": "FCFA/Fuhre 20 t (gesamt)",
    "userEditable": true
   },
   "truck6roues": {
    "class": "market",
    "default": 110000,
    "reliability": "niedrig",
    "source": "ETS Innovations (Yaoundé, Aug. 2026)",
    "sourceUrl": "https://www.facebook.com/permalink.php?story_fbid=pfbid0ornQd1HiNWFVCZwEchtFh5gNbezurx6wELYs6zEakcn1yGoNHVMmYJoNVtbRsSdLl&id=100063705227568",
    "unit": "FCFA/Fuhre (Sanaga-Sand, gesamt)",
    "userEditable": true
   }
  },
  "truckCapacities": {
   "paquebot": {
    "class": "technical",
    "reliability": "mittel-niedrig",
    "source": "NOVACORP",
    "tonnes": [
     25,
     25
    ]
   },
   "truck10roues": {
    "class": "technical",
    "reliability": "mittel-niedrig",
    "source": "ETS Innovations / NOVACORP",
    "tonnes": [
     20,
     25
    ]
   },
   "truck6roues": {
    "note": "Tonnage nicht explizit belegt",
    "tonnes": null
   }
  }
 }
};

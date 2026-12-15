// Real notes for CBSE Class 10 Science, chapters 1 to 7 (NCERT).
// Keyed by the chapter title after normalising it (see notes.js).

export const SCIENCE10A = {
  'chemical reactions and equations': {
    source: 'NCERT Class 10 Science, Chapter 1',
    summary:
      'A chemical reaction changes one substance into a new substance. You can see it by a change of colour, a gas, a precipitate, or heat. Atoms are never lost in a reaction, so every equation must be balanced. This chapter covers the main reaction types: combination, decomposition, displacement, double displacement, oxidation and reduction. You also learn why iron rusts and why packed food goes stale. Respiration is an exothermic reaction because it gives out heat. Photosynthesis is endothermic because it needs light energy. Learn to write a word equation first, then a balanced symbol equation, and then name the type of reaction.',
    concepts: [
      'Chemical change: a new substance forms. Physical change: only the shape or state changes.',
      'Signs of a reaction: gas bubbles, precipitate, colour change, temperature change, smell.',
      'Balanced equation: the number of atoms of each element is the same on both sides (law of conservation of mass).',
      'Combination reaction: two or more substances join into one. Example: 2Mg + O2 gives 2MgO.',
      'Decomposition reaction: one substance breaks into two or more. It needs heat, electricity or light.',
      'Displacement reaction: a more reactive metal pushes out a less reactive metal from its salt.',
      'Double displacement reaction: ions swap partners and often form a precipitate.',
      'Oxidation is loss of hydrogen or gain of oxygen. Reduction is the opposite. Both together make a redox reaction.',
      'Exothermic reactions give out heat (respiration, burning). Endothermic reactions absorb heat (decomposition of calcium carbonate).',
      'Corrosion is attack by air and moisture (rust on iron). Rancidity is oxidation of fats and oils in food.'
    ],
    table: {
      head: ['Term', 'Definition / equation'],
      rows: [
        ['Combination', '2Mg + O2 -> 2MgO (white magnesium oxide)'],
        ['Decomposition by heat', 'CaCO3 -> CaO + CO2'],
        ['Decomposition by electricity', '2H2O -> 2H2 + O2'],
        ['Decomposition by light', '2AgCl -> 2Ag + Cl2'],
        ['Displacement', 'Fe + CuSO4 -> FeSO4 + Cu'],
        ['Double displacement', 'Na2SO4 + BaCl2 -> BaSO4 (white ppt) + 2NaCl'],
        ['Redox', 'CuO + H2 -> Cu + H2O (CuO reduced, H2 oxidised)']
      ]
    },
    examples: [
      {
        title: 'Balance Fe + H2O -> Fe3O4 + H2',
        steps: [
          'Count atoms: left has 1 Fe, 2 H, 1 O. Right has 3 Fe, 2 H, 4 O.',
          'Balance iron: put 3 before Fe. Balance oxygen: put 4 before H2O.',
          'Now hydrogen is 8 on the left, so put 4 before H2.',
          'Balanced equation: 3Fe + 4H2O -> Fe3O4 + 4H2. Check every atom again.'
        ]
      },
      {
        title: 'Name the reaction: Pb(NO3)2 + 2KI -> PbI2 + 2KNO3',
        steps: [
          'Lead nitrate and potassium iodide are both ionic compounds in solution.',
          'The ions swap partners: Pb pairs with I, K pairs with NO3.',
          'Lead iodide is insoluble, so it comes out as a yellow precipitate.',
          'This is a double displacement (precipitation) reaction.'
        ]
      }
    ],
    mcq: [
      { q: 'Which one is a decomposition reaction?', options: ['2Mg + O2 -> 2MgO', 'CaCO3 -> CaO + CO2', 'Fe + CuSO4 -> FeSO4 + Cu', 'NaOH + HCl -> NaCl + H2O'], answer: 1, why: 'One reactant breaks into two products when heated.' },
      { q: 'Silver nitrate solution plus sodium chloride solution gives:', options: ['a yellow precipitate', 'a white precipitate of AgCl', 'a gas', 'no reaction'], answer: 1, why: 'AgNO3 + NaCl -> AgCl (white, insoluble) + NaNO3.' },
      { q: 'The reaction Fe + CuSO4 -> FeSO4 + Cu is:', options: ['combination', 'decomposition', 'displacement', 'double displacement'], answer: 2, why: 'Iron is more reactive, so it displaces copper from the salt.' },
      { q: 'In CuO + H2 -> Cu + H2O, the substance reduced is:', options: ['CuO', 'H2', 'Cu', 'H2O'], answer: 0, why: 'CuO loses oxygen, so it is reduced. Hydrogen is oxidised.' },
      { q: 'Rancidity of food is slowed by:', options: ['adding water', 'flushing the packet with nitrogen', 'keeping it in sunlight', 'adding salt only'], answer: 1, why: 'Nitrogen is unreactive, so it keeps oxygen away from the fats.' }
    ],
    short: [
      { q: 'Why must a chemical equation be balanced?', answer: 'Because matter is neither created nor destroyed. The number of atoms of each element must stay the same before and after the reaction.' },
      { q: 'What is a redox reaction? Give one example.', answer: 'A reaction in which one substance is oxidised and another is reduced at the same time. Example: CuO + H2 -> Cu + H2O.' },
      { q: 'Give one difference between exothermic and endothermic reactions.', answer: 'An exothermic reaction gives out heat (burning of coal). An endothermic reaction takes in heat (decomposition of CaCO3 on heating).' },
      { q: 'Why is respiration called an exothermic reaction?', answer: 'Glucose breaks down to carbon dioxide and water and releases energy, so heat is given out.' },
      { q: 'What is corrosion? How can it be prevented?', answer: 'Corrosion is the slow attack of a metal by air and moisture, as in rusting of iron. It can be prevented by painting, oiling, galvanising or alloying.' }
    ]
  },

  'acids bases and salts': {
    source: 'NCERT Class 10 Science, Chapter 2',
    summary:
      'Acids taste sour (curd, lemon) and bases taste bitter and feel soapy (soap, lime water). Indicators such as litmus, methyl orange and phenolphthalein show whether a solution is acidic or basic. Acids react with metals to give hydrogen, with metal carbonates to give carbon dioxide, and with bases to give salt and water. The pH scale runs from 0 to 14. A pH below 7 is acidic, 7 is neutral and above 7 is basic. pH matters in daily life: tooth decay starts below 5.5, the stomach has pH about 1.2, and acid rain has pH below 5.6. The chapter also covers important salts: common salt, baking soda, washing soda, bleaching powder and plaster of Paris.',
    concepts: [
      'Acid: gives H+ ions in water. Base: gives OH- ions in water. All bases are not soluble, so all alkalis are bases but not all bases are alkalis.',
      'Indicators: litmus (red in acid, blue in base), methyl orange (red in acid, yellow in base), phenolphthalein (colourless in acid, pink in base), turmeric (red in base).',
      'Olfactory indicators such as onion and vanilla change smell in basic medium.',
      'Acid + metal -> salt + hydrogen. Example: Zn + 2HCl -> ZnCl2 + H2.',
      'Acid + metal carbonate or bicarbonate -> salt + water + carbon dioxide. The gas turns lime water milky.',
      'Acid + base -> salt + water. This is neutralisation, and heat is released.',
      'pH scale: 0 to 14. Lower pH means more acidic. pH 7 is neutral. pH paper gives the value.',
      'pH in daily life: tooth decay below 5.5, stomach acid about 1.2, acid rain below 5.6, plants need pH 7.',
      'Salts: NaCl (common salt), NaHCO3 (baking soda), Na2CO3.10H2O (washing soda), CaOCl2 (bleaching powder), CaSO4.1/2H2O (plaster of Paris).',
      'Water of crystallisation is the fixed water in a salt crystal, as in CuSO4.5H2O, which is blue and turns white on heating.'
    ],
    table: {
      head: ['Substance', 'Formula / fact', 'Use'],
      rows: [
        ['Hard water', 'Water with Ca and Mg salts', 'Does not lather with soap'],
        ['Bleaching powder', 'CaOCl2', 'Bleaching cloth, disinfecting water'],
        ['Baking soda', 'NaHCO3', 'Makes cake soft, neutralises stomach acid'],
        ['Washing soda', 'Na2CO3.10H2O', 'Softens hard water, cleaning'],
        ['Plaster of Paris', 'CaSO4.1/2H2O', 'Setting broken bones, making toys'],
        ['Chlor-alkali process', '2NaCl + 2H2O -> 2NaOH + Cl2 + H2', 'Gives NaOH, chlorine and hydrogen']
      ]
    },
    examples: [
      {
        title: 'Neutralise HCl with NaOH',
        steps: [
          'Take dilute NaOH solution and add two drops of phenolphthalein. The solution turns pink.',
          'Add dilute HCl drop by drop while stirring.',
          'The pink colour slowly fades as the base is used up.',
          'At the end point HCl + NaOH -> NaCl + H2O. The solution is neutral and gives pH 7.'
        ]
      },
      {
        title: 'Make plaster of Paris from gypsum',
        steps: [
          'Gypsum is CaSO4.2H2O (two water molecules).',
          'Heat it to 373 K in a controlled way.',
          'CaSO4.2H2O -> CaSO4.1/2H2O + 1.5H2O.',
          'On adding water, plaster of Paris sets into a hard solid, so it is used for plaster and for setting bones.'
        ]
      }
    ],
    mcq: [
      { q: 'Which pH value shows a neutral solution?', options: ['1', '5', '7', '12'], answer: 2, why: 'pH 7 is neutral. Below 7 is acidic, above 7 is basic.' },
      { q: 'Blue litmus paper turns red in:', options: ['soap solution', 'lime water', 'lemon juice', 'baking soda solution'], answer: 2, why: 'Lemon juice is acidic and turns blue litmus red.' },
      { q: 'The gas released when dilute HCl is added to zinc granules is:', options: ['oxygen', 'hydrogen', 'carbon dioxide', 'chlorine'], answer: 1, why: 'Zn + 2HCl -> ZnCl2 + H2. The gas burns with a pop.' },
      { q: 'Baking soda is chemically:', options: ['Na2CO3.10H2O', 'NaHCO3', 'CaOCl2', 'CaSO4.1/2H2O'], answer: 1, why: 'Baking soda is sodium hydrogen carbonate, NaHCO3.' },
      { q: 'Tooth decay starts when the pH of the mouth falls below:', options: ['7', '6.5', '5.5', '3'], answer: 2, why: 'Below pH 5.5 the enamel starts to corrode.' }
    ],
    short: [
      { q: 'Why is HCl called an acid but glucose is not, though both contain hydrogen?', answer: 'HCl gives H+ ions in water. Glucose does not give H+ ions in water, so it is not an acid.' },
      { q: 'What happens when dilute sulphuric acid is added to a metal carbonate?', answer: 'A salt, water and carbon dioxide are formed. The gas turns lime water milky.' },
      { q: 'What is water of crystallisation? Give one example.', answer: 'The fixed number of water molecules present in one formula unit of a salt. Example: CuSO4.5H2O has five water molecules.' },
      { q: 'Why should curd not be kept in a copper vessel?', answer: 'Curd contains acid. It reacts with copper and forms harmful salts, so the curd spoils.' },
      { q: 'Give two uses of washing soda.', answer: 'It softens hard water for washing, and it is used to make glass, soap and paper.' }
    ]
  },

  'metals and non metals': {
    source: 'NCERT Class 10 Science, Chapter 3',
    summary:
      'Metals are shiny, hard, malleable, ductile and good conductors of heat and electricity. Non-metals are usually dull, brittle and poor conductors. There are exceptions: mercury is a liquid metal, graphite is a non-metal that conducts, and iodine is a shiny non-metal. Metals react with oxygen, water and acids, and the reactivity order is called the reactivity series. More reactive metals displace less reactive ones from their salts. Metal oxides are basic, but aluminium oxide and zinc oxide are amphoteric. Reactive metals are extracted by electrolysis, and moderately reactive ones by reduction with carbon. The chapter ends with corrosion and alloys such as steel, brass and bronze.',
    concepts: [
      'Physical properties of metals: lustre, malleability, ductility, sonority, good conduction of heat and electricity, high melting point (except mercury).',
      'Exceptions: mercury is liquid, graphite conducts electricity, iodine is lustrous, sodium and potassium are soft.',
      'Metal + oxygen -> metal oxide. Most metal oxides are basic. Al2O3 and ZnO are amphoteric (react with acid and base).',
      'Metal + water: sodium and potassium react at room temperature, iron reacts with steam, gold and silver do not react.',
      'Metal + dilute acid -> salt + hydrogen. Copper does not react with dilute HCl or H2SO4.',
      'Reactivity series: K, Na, Ca, Mg, Al, Zn, Fe, Pb, Cu, Hg, Ag, Au (most to least reactive).',
      'Displacement: a metal higher in the series pushes out a metal lower down from its salt solution.',
      'Ionic compounds have high melting points, are usually soluble in water and conduct electricity when molten or in solution.',
      'Extraction: highly reactive metals by electrolytic reduction, moderately reactive metals by reduction with carbon, unreactive metals are found free.',
      'Corrosion (rust, green coating on copper) and alloys (stainless steel, brass, bronze, solder) prevent it.'
    ],
    table: {
      head: ['Term', 'Fact'],
      rows: [
        ['Roasting', 'Heating a sulphide ore in air: 2ZnS + 3O2 -> 2ZnO + 2SO2'],
        ['Calcination', 'Heating a carbonate ore: CaCO3 -> CaO + CO2'],
        ['Thermite reaction', 'Fe2O3 + 2Al -> 2Fe + Al2O3 + heat'],
        ['Amphoteric oxide', 'Al2O3 + 6HCl -> 2AlCl3 + 3H2O, and Al2O3 + 2NaOH -> 2NaAlO2 + H2O'],
        ['Alloy', 'Brass = copper + zinc; bronze = copper + tin; steel = iron + carbon']
      ]
    },
    examples: [
      {
        title: 'Thermite reaction as a reduction',
        steps: [
          'Iron oxide (Fe2O3) is mixed with aluminium powder.',
          'Aluminium is more reactive than iron, so it takes the oxygen.',
          'Fe2O3 + 2Al -> 2Fe + Al2O3. A large amount of heat is released.',
          'The iron comes out molten, so this reaction is used to weld railway tracks.'
        ]
      },
      {
        title: 'Why does iron nail turn brown in copper sulphate solution?',
        steps: [
          'The blue solution is copper sulphate.',
          'Iron is more reactive than copper, so it displaces copper.',
          'Fe + CuSO4 -> FeSO4 + Cu. The blue colour fades to green.',
          'Brown copper deposits on the nail. This is a displacement reaction.'
        ]
      }
    ],
    mcq: [
      { q: 'Which metal is liquid at room temperature?', options: ['sodium', 'mercury', 'aluminium', 'zinc'], answer: 1, why: 'Mercury is the only metal that is liquid at room temperature.' },
      { q: 'Which oxide is amphoteric?', options: ['Na2O', 'MgO', 'Al2O3', 'CaO'], answer: 2, why: 'Al2O3 reacts with both acids and bases.' },
      { q: 'The most reactive metal among these is:', options: ['iron', 'copper', 'zinc', 'potassium'], answer: 3, why: 'Potassium is at the top of the reactivity series among these metals.' },
      { q: 'Roasting is the process of heating an ore:', options: ['without air', 'in a limited supply of air', 'in excess air', 'with water'], answer: 2, why: 'Sulphide ores are heated in excess air to give the oxide and sulphur dioxide.' },
      { q: 'Which non-metal conducts electricity?', options: ['sulphur', 'graphite', 'iodine', 'phosphorus'], answer: 1, why: 'Graphite is a form of carbon with free electrons, so it conducts.' }
    ],
    short: [
      { q: 'Why is sodium kept in kerosene?', answer: 'Sodium reacts with air and moisture very fast. Kerosene keeps it away from air and water.' },
      { q: 'What is meant by an alloy? Give two examples.', answer: 'An alloy is a mixture of a metal with other elements to improve its properties. Examples: steel (iron and carbon), brass (copper and zinc).' },
      { q: 'Why does copper not react with dilute hydrochloric acid?', answer: 'Copper is below hydrogen in the reactivity series, so it cannot displace hydrogen from the acid.' },
      { q: 'Write the difference between roasting and calcination.', answer: 'Roasting heats a sulphide ore in excess air. Calcination heats a carbonate ore in limited air or no air.' },
      { q: 'Why are ionic compounds good conductors in molten form?', answer: 'When molten, the ions become free to move and carry current. In solid form the ions are fixed.' }
    ]
  },

  'carbon and its compounds': {
    source: 'NCERT Class 10 Science, Chapter 4',
    summary:
      'Carbon forms a very large number of compounds because it has four valence electrons and can join with other carbon atoms in long chains (catenation). Its bonds are covalent: atoms share electrons. Diamond, graphite and fullerene are allotropes of carbon with different structures. Carbon compounds are grouped into saturated and unsaturated, and into homologous series. Functional groups such as alcohol, aldehyde, ketone and carboxylic acid decide the chemical behaviour. Ethanol and ethanoic acid are the two important compounds in the syllabus. Ethanoic acid reacts with ethanol to form an ester, which has a pleasant smell. Soaps clean because their molecules form micelles around dirt and grease.',
    concepts: [
      'Covalent bond: sharing of electrons between atoms. Carbon shares four electrons, so it forms four bonds.',
      'Catenation: carbon atoms link to each other in straight chains, branched chains and rings.',
      'Allotropes: diamond (hard, 3D network), graphite (soft, layers, conducts), fullerene (football shape).',
      'Saturated compounds have only single bonds (alkanes). Unsaturated compounds have double or triple bonds (alkenes, alkynes).',
      'Homologous series: compounds with the same functional group, each member differing by CH2 and 14 u.',
      'Functional groups: alcohol -OH, aldehyde -CHO, ketone -CO-, carboxylic acid -COOH, halogen -X.',
      'Isomers have the same molecular formula but different structures, for example butane and isobutane.',
      'Combustion gives CO2, water and heat. Oxidation of ethanol with alkaline KMnO4 gives ethanoic acid.',
      'Esterification: ethanoic acid + ethanol in acid medium gives ethyl ethanoate, a sweet-smelling ester.',
      'Saponification: ester plus NaOH gives soap. Soap micelles trap oil and dirt in water.'
    ],
    table: {
      head: ['Name', 'Formula', 'Key fact'],
      rows: [
        ['Ethanol', 'C2H5OH', 'Liquid, burns with a blue flame, used in sanitisers'],
        ['Ethanoic acid', 'CH3COOH', 'Weak acid, gives sour taste to vinegar'],
        ['Esterification', 'CH3COOH + C2H5OH -> CH3COOC2H5 + H2O', 'Sweet smell, used in perfumes'],
        ['Saponification', 'Ester + NaOH -> soap + glycerol', 'Makes soap from fat or oil'],
        ['Homologous series step', 'CH2', 'Mass difference of 14 u']
      ]
    },
    examples: [
      {
        title: 'Oxidation of ethanol to ethanoic acid',
        steps: [
          'Take ethanol in a test tube and add alkaline potassium permanganate.',
          'Warm the mixture gently.',
          'The purple colour fades as KMnO4 is used up.',
          'C2H5OH + 2[O] -> CH3COOH + H2O. Ethanoic acid forms and smells like vinegar.'
        ]
      },
      {
        title: 'How soap removes oil',
        steps: [
          'A soap molecule has a long hydrocarbon tail and an ionic head.',
          'The tail dissolves in the oil drop and the head stays in water.',
          'Many soap molecules surround the oil and form a micelle.',
          'Water carries the micelle away, so the cloth becomes clean.'
        ]
      }
    ],
    mcq: [
      { q: 'The number of covalent bonds in a carbon atom is:', options: ['2', '3', '4', '6'], answer: 2, why: 'Carbon has four valence electrons and forms four covalent bonds.' },
      { q: 'Which one is an unsaturated hydrocarbon?', options: ['ethane', 'ethene', 'propane', 'methane'], answer: 1, why: 'Ethene has a double bond, so it is unsaturated.' },
      { q: 'The functional group -COOH belongs to:', options: ['alcohol', 'aldehyde', 'ketone', 'carboxylic acid'], answer: 3, why: '-COOH is the carboxylic acid group.' },
      { q: 'Vinegar is a dilute solution of:', options: ['ethanol', 'ethanoic acid', 'methanol', 'formaldehyde'], answer: 1, why: 'Vinegar is 5 to 8 per cent ethanoic acid in water.' },
      { q: 'Two members of a homologous series differ by:', options: ['CH2', 'CH3', 'C2H2', 'H2O'], answer: 0, why: 'Each step adds CH2, a mass difference of 14 u.' }
    ],
    short: [
      { q: 'Why does carbon form a large number of compounds?', answer: 'Carbon shows catenation and tetravalency. It joins with itself and with many elements to form chains and rings.' },
      { q: 'What are isomers? Give one example.', answer: 'Compounds with the same molecular formula but different structures. Example: n-butane and isobutane, both C4H10.' },
      { q: 'Why is graphite soft but diamond hard?', answer: 'Graphite has layers held by weak forces, so the layers slide. Diamond has a rigid three-dimensional network of bonds.' },
      { q: 'Write the reaction of ethanoic acid with sodium hydroxide.', answer: 'CH3COOH + NaOH -> CH3COONa + H2O. It is a neutralisation reaction that gives sodium ethanoate.' },
      { q: 'Why does soap not clean well with hard water?', answer: 'Hard water has calcium and magnesium ions. They form an insoluble scum with soap, so less soap is available for cleaning.' }
    ]
  },

  'life processes': {
    source: 'NCERT Class 10 Science, Chapter 6',
    summary:
      'Living things need food, oxygen, transport and removal of waste. Green plants make food by photosynthesis, using sunlight, chlorophyll, carbon dioxide and water. Animals are heterotrophs and may be herbivores, carnivores, parasites or decomposers. Respiration breaks down glucose to release energy: aerobic respiration uses oxygen and gives carbon dioxide and water, while anaerobic respiration gives ethanol and carbon dioxide in yeast and lactic acid in muscles. Transport happens through xylem (water) and phloem (food) in plants. In humans, the heart pumps blood through a double circulation, and the kidneys filter waste into urine. Each process is supported by a special organ and many small adaptations.',
    concepts: [
      'Autotrophic nutrition: photosynthesis with chlorophyll, sunlight, CO2 and water. Equation: 6CO2 + 6H2O -> C6H12O6 + 6O2.',
      'Heterotrophic nutrition: saprophytic (fungi), parasitic (Cuscuta), holozoic (humans).',
      'Digestion in humans: mouth, stomach (HCl), small intestine (complete digestion and absorption), large intestine (water).',
      'Respiration: glucose breaks to pyruvate. With oxygen it gives CO2 + H2O + energy; without oxygen it gives ethanol or lactic acid.',
      'ATP is the energy currency of the cell. Aerobic respiration releases much more energy than anaerobic.',
      'Transport in plants: xylem carries water and minerals up; phloem carries food in both directions.',
      'Human heart: four chambers, double circulation, blood pressure 120/80 mmHg. Arteries carry blood away from the heart.',
      'Excretion: nephrons filter blood in the kidney. Urine goes to the bladder and out through the urethra.',
      'Dialysis removes waste from the blood when both kidneys fail.',
      'Stomata and lenticels help gas exchange in plants.'
    ],
    table: {
      head: ['Process', 'Equation / fact'],
      rows: [
        ['Photosynthesis', '6CO2 + 6H2O -> C6H12O6 + 6O2 (sunlight, chlorophyll)'],
        ['Aerobic respiration', 'C6H12O6 + 6O2 -> 6CO2 + 6H2O + energy'],
        ['Anaerobic respiration in yeast', 'C6H12O6 -> 2C2H5OH + 2CO2 + energy'],
        ['Anaerobic respiration in muscles', 'Glucose -> lactic acid + energy'],
        ['Human blood pressure', '120/80 mmHg (systolic / diastolic)'],
        ['Nephron', 'Basic filtering unit of the kidney']
      ]
    },
    examples: [
      {
        title: 'Trace the path of food in humans',
        steps: [
          'Food is chewed in the mouth, where saliva breaks down starch.',
          'The oesophagus pushes food into the stomach, where HCl and enzymes act.',
          'In the small intestine, bile and pancreatic juice complete digestion, and villi absorb the nutrients.',
          'The large intestine takes back water, and waste leaves through the anus.'
        ]
      },
      {
        title: 'Follow the path of blood in the heart',
        steps: [
          'Deoxygenated blood from the body enters the right atrium through the vena cava.',
          'The right ventricle pumps it to the lungs for oxygen.',
          'Oxygenated blood returns to the left atrium and goes to the left ventricle.',
          'The left ventricle pumps it to the whole body through the aorta. This is double circulation.'
        ]
      }
    ],
    mcq: [
      { q: 'The gas released by green plants in photosynthesis is:', options: ['carbon dioxide', 'nitrogen', 'oxygen', 'hydrogen'], answer: 2, why: 'Water is split and oxygen is released as a by-product.' },
      { q: 'Anaerobic respiration in our muscles gives:', options: ['ethanol', 'lactic acid', 'carbon dioxide only', 'citric acid'], answer: 1, why: 'Lactic acid builds up and causes cramps.' },
      { q: 'Xylem carries:', options: ['food', 'water and minerals', 'oxygen', 'hormones'], answer: 1, why: 'Xylem moves water and minerals upward from the root.' },
      { q: 'The basic filtering unit of the kidney is the:', options: ['neuron', 'nephron', 'alveolus', 'villus'], answer: 1, why: 'Each kidney has many nephrons that filter blood.' },
      { q: 'Normal human blood pressure is:', options: ['80/120 mmHg', '120/80 mmHg', '140/100 mmHg', '100/60 mmHg'], answer: 1, why: 'Systolic 120 and diastolic 80 mmHg is normal.' }
    ],
    short: [
      { q: 'Why is photosynthesis called an autotrophic process?', answer: 'Green plants make their own food from CO2 and water using sunlight. They do not depend on other organisms for food.' },
      { q: 'What is the role of hydrochloric acid in the stomach?', answer: 'It kills germs in food and gives an acidic medium for the enzyme pepsin to digest proteins.' },
      { q: 'Why do fish need gills?', answer: 'Gills take oxygen dissolved in water and give out carbon dioxide. Water is low in oxygen, so gills have many filaments.' },
      { q: 'What is double circulation?', answer: 'Blood passes through the heart twice in one complete cycle, once to the lungs and once to the body. It keeps oxygenated and deoxygenated blood separate.' },
      { q: 'How is urine formed?', answer: 'Nephrons filter blood, useful substances are reabsorbed, and the remaining waste forms urine.' }
    ]
  },

  'control and coordination': {
    source: 'NCERT Class 10 Science, Chapter 7',
    summary:
      'Animals and plants must respond to changes around them. In animals the nervous system does this with neurons, which carry electrical signals. A reflex action is a fast automatic response, such as pulling the hand away from a hot pan, and it uses a reflex arc that does not wait for the brain. The brain and spinal cord form the central nervous system. Hormones, made by endocrine glands, give slower but longer-lasting control: thyroxine, insulin, adrenaline and growth hormone. Plants do not have nerves. They respond with hormones such as auxin, and with movements like phototropism, geotropism and the touch response of the Mimosa plant. Nervous and hormonal control work together to keep the body stable.',
    concepts: [
      'Neuron: dendrite (receives), cell body, axon (carries away). The gap between two neurons is a synapse.',
      'Nerve impulse travels as an electrical signal along the neuron and as a chemical signal across a synapse.',
      'Reflex action: sudden, automatic response. Reflex arc: receptor -> sensory neuron -> spinal cord -> motor neuron -> muscle.',
      'Central nervous system: brain and spinal cord. Peripheral nervous system: nerves that connect the body to the CNS.',
      'Brain parts: cerebrum (thinking), cerebellum (balance), medulla (breathing, heart beat).',
      'Hormones: pituitary (growth), thyroid (thyroxine), pancreas (insulin and glucagon), adrenal (adrenaline), testes and ovaries.',
      'Insulin lowers blood sugar. A shortage of insulin causes diabetes.',
      'Plant hormones: auxin (growth, phototropism), gibberellin (stem growth), cytokinin (cell division), abscisic acid (slow growth, closes stomata).',
      'Tropism: growth movement towards or away from a stimulus. Phototropism, geotropism, chemotropism.',
      'Nastic movement is fast and not related to the direction of the stimulus, as in the touch-me-not plant.'
    ],
    table: {
      head: ['Hormone', 'Gland', 'Function'],
      rows: [
        ['Growth hormone', 'Pituitary', 'Growth of bones and muscles'],
        ['Thyroxine', 'Thyroid', 'Controls body metabolism, needs iodine'],
        ['Insulin', 'Pancreas', 'Lowers blood glucose'],
        ['Adrenaline', 'Adrenal', 'Prepares the body for fight or flight'],
        ['Testosterone', 'Testis', 'Male secondary sexual characters'],
        ['Oestrogen', 'Ovary', 'Female secondary sexual characters']
      ]
    },
    examples: [
      {
        title: 'Reflex arc when you touch a hot pan',
        steps: [
          'Heat receptors in the skin detect the hot pan.',
          'A sensory neuron carries the signal to the spinal cord.',
          'The spinal cord sends a signal through a motor neuron without waiting for the brain.',
          'The arm muscle contracts and the hand moves away at once. The brain learns about it a moment later.'
        ]
      },
      {
        title: 'Phototropism in a growing shoot',
        steps: [
          'Auxin is made at the tip of the shoot.',
          'Light falls on one side, so auxin collects on the shaded side.',
          'More auxin makes cells on the shaded side grow longer.',
          'The shoot bends towards the light. This is positive phototropism.'
        ]
      }
    ],
    mcq: [
      { q: 'The part of the neuron that receives signals is the:', options: ['axon', 'dendrite', 'cell body', 'synapse'], answer: 1, why: 'Dendrites receive the message and pass it to the cell body.' },
      { q: 'The hormone that lowers blood glucose is:', options: ['thyroxine', 'adrenaline', 'insulin', 'auxin'], answer: 2, why: 'Insulin from the pancreas allows cells to take in glucose.' },
      { q: 'Balance of the body is controlled by the:', options: ['cerebrum', 'cerebellum', 'medulla', 'spinal cord'], answer: 1, why: 'The cerebellum controls posture and balance.' },
      { q: 'The plant hormone that promotes phototropism is:', options: ['abscisic acid', 'auxin', 'insulin', 'thymosin'], answer: 1, why: 'Auxin moves away from light and bends the shoot towards it.' },
      { q: 'Reflex actions are controlled by:', options: ['the cerebrum only', 'the spinal cord', 'the heart', 'hormones only'], answer: 1, why: 'The spinal cord completes the reflex arc quickly.' }
    ],
    short: [
      { q: 'How does a nerve impulse cross a synapse?', answer: 'The electrical signal releases a chemical at the nerve end. The chemical crosses the gap and starts a new electrical signal in the next neuron.' },
      { q: 'Why is iodine needed in our food?', answer: 'Iodine is needed to make thyroxine from the thyroid gland. A shortage causes goitre.' },
      { q: 'Give two differences between nervous and hormonal control.', answer: 'Nervous control is fast and short-lived and uses electrical signals. Hormonal control is slower, longer-lasting and uses chemicals in the blood.' },
      { q: 'What is a tropism? Give one example.', answer: 'A growth movement in response to a stimulus. Example: roots grow down towards gravity (positive geotropism).' },
      { q: 'What happens to the body during a fight-or-flight situation?', answer: 'Adrenaline is released. The heart beats faster, breathing increases and blood goes to the muscles.' }
    ]
  },

  'how do organisms reproduce': {
    source: 'NCERT Class 10 Science, Chapter 8',
    summary:
      'Reproduction keeps a species alive. Many simple organisms reproduce asexually by fission, budding, fragmentation, regeneration or spores. Plants can be grown from cuttings, bulbs and tubers. Sexual reproduction needs two parents and gives variation, which helps the species survive change. In flowering plants, pollen from the anther must reach the stigma (pollination), and the male gamete then fuses with the egg inside the ovule (fertilisation). In humans, the male and female reproductive systems make gametes, and internal fertilisation leads to a baby. This chapter also explains puberty, menstruation, the placenta and safe methods of family planning.',
    concepts: [
      'Asexual reproduction: one parent, offspring are exact copies (clones). Types: binary fission (Amoeba), budding (yeast, Hydra), fragmentation (Spirogyra), regeneration (Planaria), spore formation (Rhizopus).',
      'Vegetative propagation: new plants from roots, stems or leaves. Examples: potato (eyes), sugarcane (nodes), bryophyllum (leaf).',
      'Sexual reproduction: two parents, gametes fuse, offspring show variation. This helps in survival of the species.',
      'Flower parts: sepals, petals, stamens (anther + filament) and carpel (stigma, style, ovary).',
      'Pollination: transfer of pollen from anther to stigma. Self-pollination happens in the same flower; cross-pollination happens between flowers. Wind, water and insects help.',
      'Fertilisation: the male gamete fuses with the egg to form a zygote, which becomes the embryo. The ovule becomes the seed and the ovary becomes the fruit.',
      'Male reproductive system: testes make sperm and testosterone. Female system: ovaries make eggs and oestrogen; the uterus holds the baby.',
      'Menstruation: the lining of the uterus breaks down and leaves through the vagina if the egg is not fertilised. It repeats about every 28 days.',
      'Placenta: joins the baby to the mother for food, oxygen and waste removal.',
      'Contraception: condoms, oral pills, IUCD, tubectomy and vasectomy. Condoms also reduce the risk of sexually transmitted diseases.'
    ],
    table: {
      head: ['Mode', 'Example', 'How it happens'],
      rows: [
        ['Binary fission', 'Amoeba, Paramecium', 'Parent splits into two daughter cells'],
        ['Budding', 'Yeast, Hydra', 'A small bud grows and separates'],
        ['Fragmentation', 'Spirogyra', 'The filament breaks into pieces that grow'],
        ['Regeneration', 'Planaria', 'A cut piece grows into a full organism'],
        ['Vegetative propagation', 'Potato, sugarcane, bryophyllum', 'New plant from eyes, nodes or leaf buds'],
        ['Spore formation', 'Rhizopus', 'Spores in sporangia grow into new plants']
      ]
    },
    examples: [
      {
        title: 'Fertilisation in a flower',
        steps: [
          'A pollen grain lands on the stigma and grows a pollen tube.',
          'The tube grows down through the style to the ovule.',
          'The male gamete moves through the tube and fuses with the egg.',
          'The zygote forms, the ovule becomes the seed and the ovary becomes the fruit.'
        ]
      },
      {
        title: 'Binary fission in Amoeba',
        steps: [
          'The Amoeba grows and its nucleus divides first.',
          'The cytoplasm divides into two parts.',
          'Two daughter Amoebae form from one parent.',
          'Each daughter is an exact copy of the parent.'
        ]
      }
    ],
    mcq: [
      { q: 'Which organism reproduces by budding?', options: ['Amoeba', 'Hydra', 'Spirogyra', 'Rhizopus'], answer: 1, why: 'Hydra and yeast form a bud that grows into a new individual.' },
      { q: 'The male part of a flower is the:', options: ['carpel', 'stamen', 'sepal', 'petal'], answer: 1, why: 'The stamen has the anther and filament and makes pollen.' },
      { q: 'The ovary of a flower becomes the:', options: ['seed', 'fruit', 'leaf', 'root'], answer: 1, why: 'The ovary wall becomes the fruit and the ovule becomes the seed.' },
      { q: 'Vegetative propagation in potato happens through:', options: ['seeds', 'eyes', 'roots', 'flowers'], answer: 1, why: 'The eyes on the potato tuber sprout into new plants.' },
      { q: 'The placenta is used for:', options: ['making eggs', 'exchange of food and oxygen with the baby', 'producing sperm', 'storing urine'], answer: 1, why: 'The placenta connects the baby to the mother through the umbilical cord.' }
    ],
    short: [
      { q: 'Why is sexual reproduction better than asexual reproduction for survival?', answer: 'Sexual reproduction gives variation in the offspring. If the environment changes, some offspring may survive.' },
      { q: 'What is pollination? Name two agents of cross-pollination.', answer: 'The transfer of pollen from anther to stigma. Agents: wind, water, insects and birds.' },
      { q: 'What is regeneration? Give an example.', answer: 'The ability of a cut body part to grow into a full organism. Example: Planaria.' },
      { q: 'Why are condoms used?', answer: 'They act as a barrier and prevent sperm from reaching the egg. They also reduce the risk of sexually transmitted diseases.' },
      { q: 'What is the function of the fallopian tube?', answer: 'It carries the egg from the ovary to the uterus. Fertilisation normally happens here.' }
    ]
  }
};

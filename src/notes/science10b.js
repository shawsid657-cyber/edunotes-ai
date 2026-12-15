// Real notes for CBSE Class 10 Science, chapters 9 to 13 (NCERT).
// Keyed by the chapter title after normalising it (see notes.js).

export const SCIENCE10B = {
  'heredity and evolution': {
    source: 'NCERT Class 10 Science, Chapter 9',
    summary:
      'Children look like their parents because characters pass from one generation to the next through genes. Mendel worked with pea plants and found that some traits are dominant and some are recessive. In a monohybrid cross of tall and short plants, the first generation is all tall and the second generation shows tall and short in the ratio 3:1. A dihybrid cross gives 9:3:3:1. In humans, sex is decided by the chromosomes: XX gives a girl and XY gives a boy. Evolution is slow change over many generations. Evidence comes from fossils, homologous organs and analogous organs. Darwin explained evolution by natural selection: useful variations survive and pass on.',
    concepts: [
      'Gene: a piece of DNA that controls one trait. Alleles are the two forms of a gene (T and t).',
      'Dominant allele shows its effect even when only one copy is present. Recessive shows only when both copies are recessive.',
      'Genotype is the gene pair (TT, Tt, tt). Phenotype is the visible trait (tall, short).',
      'Monohybrid cross Tt x Tt gives TT : Tt : tt = 1 : 2 : 1 and tall : short = 3 : 1.',
      'Dihybrid cross of round-yellow with wrinkled-green peas gives 9 : 3 : 3 : 1 in the second generation.',
      'Human sex chromosomes: XX is female, XY is male. The father decides the sex of the child.',
      'Acquired traits (skills, scars) are not passed to children. Inherited traits are in the genes.',
      'Evolution: gradual change in a population over generations. New species form when populations cannot interbreed.',
      'Homologous organs have the same structure but different uses (human arm and bat wing). Analogous organs have different structures but the same use (bird wing and insect wing).',
      'Natural selection: variations that help survival are selected by nature and increase in the population.'
    ],
    table: {
      head: ['Cross', 'Result in F2', 'Meaning'],
      rows: [
        ['TT x tt', 'All Tt (tall)', 'F1 is tall because tall is dominant'],
        ['Tt x Tt', '3 tall : 1 short', 'Recessive trait reappears in F2'],
        ['RRYY x rryy', 'All RrYy (round yellow)', 'F1 shows both dominant traits'],
        ['RrYy x RrYy', '9 : 3 : 3 : 1', 'Dihybrid ratio'],
        ['XX and XY', 'Girl and boy', 'Sex is decided by the father']
      ]
    },
    examples: [
      {
        title: 'Cross a tall hybrid pea (Tt) with another (Tt)',
        steps: [
          'Each parent can give T or t. Write the gametes on the top and side of a 2x2 grid.',
          'Fill the grid: TT, Tt, Tt, tt.',
          'TT and Tt are tall, tt is short.',
          'So the offspring are 3 tall : 1 short, and the genotype ratio is 1 : 2 : 1.'
        ]
      },
      {
        title: 'Why the father decides the sex of the baby',
        steps: [
          'The mother has XX chromosomes, so every egg carries X.',
          'The father has XY, so a sperm carries either X or Y.',
          'X + X gives a girl (XX). X + Y gives a boy (XY).',
          'Both types of sperm are equally likely, so the chance is about 50 : 50.'
        ]
      }
    ],
    mcq: [
      { q: 'The F2 ratio in a monohybrid cross for a dominant trait is:', options: ['1:1', '3:1', '9:3:3:1', '1:2:1'], answer: 1, why: 'Tall : short is 3 : 1. The genotype ratio is 1 : 2 : 1.' },
      { q: 'A human male has the sex chromosomes:', options: ['XX', 'XY', 'YY', 'XO'], answer: 1, why: 'Males are XY and females are XX.' },
      { q: 'A pair of genes that are different is called:', options: ['homozygous', 'heterozygous', 'dominant', 'linked'], answer: 1, why: 'Tt is heterozygous. TT and tt are homozygous.' },
      { q: 'The wing of a bird and the wing of an insect are:', options: ['homologous organs', 'analogous organs', 'vestigial organs', 'fossils'], answer: 1, why: 'They do the same job but have different structures.' },
      { q: 'According to Darwin, evolution happens mainly by:', options: ['use and disuse', 'natural selection', 'sudden mutation only', 'migration only'], answer: 1, why: 'Nature selects variations that help survival and reproduction.' }
    ],
    short: [
      { q: 'What is the difference between a dominant and a recessive trait?', answer: 'A dominant trait appears even with one copy of the gene. A recessive trait appears only when both copies are recessive.' },
      { q: 'Why are acquired traits not inherited?', answer: 'They change the body, not the genes of the germ cells, so they cannot pass to children.' },
      { q: 'What is speciation?', answer: 'The formation of a new species when populations become so different that they cannot interbreed.' },
      { q: 'Give one example each of homologous and analogous organs.', answer: 'Homologous: human arm and bat wing. Analogous: bird wing and butterfly wing.' },
      { q: 'How do fossils support evolution?', answer: 'Fossils show older simpler forms and newer complex forms, and some fossils link two groups, such as Archaeopteryx between reptiles and birds.' }
    ]
  },

  'light reflection and refraction': {
    source: 'NCERT Class 10 Science, Chapter 10',
    summary:
      'Light travels in straight lines. When it hits a surface, part of it bounces back (reflection) and part may enter the new medium (refraction). A plane mirror makes an image that is virtual, erect and the same size, with the image as far behind the mirror as the object is in front. Spherical mirrors are concave or convex, and their ray diagrams follow fixed rules. The mirror formula is 1/v + 1/u = 1/f and magnification is m = -v/u. When light goes from one medium to another it bends because its speed changes; this is refraction, and snell law says sin i / sin r is constant. The refractive index is n = c/v. Lenses also follow a formula: 1/v - 1/u = 1/f, with m = v/u. In a numerical, draw the ray diagram first, write the known values with their signs, and then put them in the formula.',
    concepts: [
      'Laws of reflection: the angle of incidence equals the angle of reflection (i = r), and the incident ray, reflected ray and normal lie in the same plane.',
      'Real image: formed by actual rays, can be caught on a screen, is inverted. Virtual image: cannot be caught on a screen, is erect.',
      'Concave mirror: reflecting surface curved inwards, converges light, can form real and virtual images. Convex mirror: curved outwards, diverges light, always gives a virtual, erect, diminished image.',
      'Terms: pole (P), centre of curvature (C), radius of curvature (R), principal axis, focus (F), focal length (f), and R = 2f.',
      'Ray rules for a mirror: a ray parallel to the principal axis passes through F; a ray through F reflects parallel; a ray through C reflects back along itself.',
      'Cartesian sign convention: measure distances from the pole; distances along the incident light are positive; heights above the principal axis are positive.',
      'Mirror formula: 1/v + 1/u = 1/f. Magnification: m = h2/h1 = -v/u.',
      'Refraction: bending of light when it goes from one transparent medium to another because its speed changes. It bends towards the normal when it goes into a denser medium.',
      'Snell law: sin i / sin r = n21, a constant for two given media. Refractive index n = c / v.',
      'Lens formula: 1/v - 1/u = 1/f. Magnification m = h2/h1 = v/u. Power P = 1/f (in metre), unit dioptre (D).'
    ],
    table: {
      head: ['Quantity', 'Formula / rule', 'Sign note'],
      rows: [
        ['Law of reflection', 'angle i = angle r', 'Angles measured from the normal'],
        ['Mirror formula', '1/v + 1/u = 1/f', 'u is negative for a real object'],
        ['Magnification (mirror)', 'm = h2/h1 = -v/u', 'Negative m means a real, inverted image'],
        ['Lens formula', '1/v - 1/u = 1/f', 'Convex f is positive, concave f is negative'],
        ['Magnification (lens)', 'm = h2/h1 = v/u', 'Negative m means an inverted image'],
        ['Refractive index', 'n = c/v = sin i / sin r', 'n is always 1 or more'],
        ['Power of a lens', 'P = 1/f (in metre)', 'Unit is dioptre (D)'],
        ['Relation of R and f', 'R = 2f', 'For a spherical mirror']
      ]
    },
    examples: [
      {
        title: 'Concave mirror: object 15 cm in front, f = 10 cm',
        steps: [
          'Write the sign convention values: u = -15 cm, f = -10 cm.',
          'Use 1/v = 1/f - 1/u = -1/10 + 1/15 = (-3 + 2)/30 = -1/30.',
          'So v = -30 cm. The image is 30 cm in front of the mirror (real).',
          'Magnification m = -v/u = -(-30)/(-15) = -2. The image is real, inverted and twice as large.'
        ]
      },
      {
        title: 'Convex lens: object 30 cm in front, f = 20 cm',
        steps: [
          'Values: u = -30 cm, f = +20 cm.',
          'Use 1/v = 1/f + 1/u = 1/20 - 1/30 = (3 - 2)/60 = 1/60.',
          'So v = +60 cm. The image is 60 cm on the other side of the lens (real).',
          'Magnification m = v/u = 60 / (-30) = -2. The image is real, inverted and twice as large.'
        ]
      }
    ],
    mcq: [
      { q: 'A ray of light falls on a plane mirror with an angle of incidence of 30 degrees. The angle of reflection is:', options: ['15 degrees', '30 degrees', '60 degrees', '90 degrees'], answer: 1, why: 'By the law of reflection, the angle of reflection equals the angle of incidence.' },
      { q: 'A convex mirror always forms an image that is:', options: ['real and inverted', 'virtual and erect', 'real and magnified', 'virtual and inverted'], answer: 1, why: 'A convex mirror diverges light, so the image is always virtual, erect and smaller.' },
      { q: 'The mirror formula is:', options: ['1/v + 1/u = 1/f', '1/v - 1/u = 1/f', 'v + u = f', 'm = v/u'], answer: 0, why: 'For mirrors the sum of the reciprocals equals 1/f. The lens formula has a minus sign.' },
      { q: 'When light goes from air to glass, it:', options: ['bends away from the normal', 'bends towards the normal', 'goes straight', 'stops'], answer: 1, why: 'Glass is denser, so light slows down and bends towards the normal.' },
      { q: 'The SI unit of the power of a lens is:', options: ['metre', 'dioptre', 'newton', 'watt'], answer: 1, why: 'Power is 1/f in metre, and the unit is dioptre (D).' }
    ],
    short: [
      { q: 'State the two laws of reflection.', answer: '1. The angle of incidence equals the angle of reflection. 2. The incident ray, the reflected ray and the normal all lie in the same plane.' },
      { q: 'Why does a concave mirror make a magnified image when the object is placed between the pole and the focus?', answer: 'The reflected rays diverge. When we extend them backwards they meet far behind the mirror, so the virtual image is large and erect.' },
      { q: 'Define the refractive index of a medium.', answer: 'It is the ratio of the speed of light in vacuum to the speed of light in that medium, n = c/v.' },
      { q: 'Why does a stick look bent in water?', answer: 'Light from the part inside water bends at the surface when it enters air. Our eye traces the ray straight, so the stick appears bent.' },
      { q: 'Where should an object be placed in front of a convex lens to get a real image of the same size?', answer: 'At 2F, that is at twice the focal length. The image forms at 2F on the other side and is the same size.' }
    ]
  },

  'the human eye and the colourful world': {
    source: 'NCERT Class 10 Science, Chapter 11',
    summary:
      'The eye is like a camera. The cornea and lens focus light on the retina, where cells make signals that go to the brain through the optic nerve. The iris controls the size of the pupil and so controls the light entering the eye. The eye changes the focal length of its lens to see near and far objects; this is accommodation. Myopia (short sight) is corrected with a concave lens, and hypermetropia (long sight) with a convex lens. Presbyopia comes with age. White light is a mix of seven colours, and a prism separates them by dispersion. A rainbow forms by refraction and reflection in water drops. Scattering of light explains the blue sky, the red sunset and the white colour of clouds.',
    concepts: [
      'Parts of the eye: cornea (refracts light), iris, pupil, crystalline lens, ciliary muscles, retina, optic nerve.',
      'Accommodation: the ciliary muscles change the shape of the lens so the eye can focus from 25 cm to infinity.',
      'Near point is about 25 cm and far point is infinity for a normal eye.',
      'Myopia: distant objects look blurred. The image forms in front of the retina. Corrected with a concave lens.',
      'Hypermetropia: near objects look blurred. The image forms behind the retina. Corrected with a convex lens.',
      'Presbyopia: the lens loses flexibility with age, so near vision weakens. Bifocal lenses help.',
      'Cataract: the lens becomes cloudy and is replaced by surgery.',
      'Dispersion: a prism splits white light into seven colours because each colour bends by a different amount.',
      'Rainbow: sunlight refracts, reflects inside and refracts out of water drops, so we see a spectrum.',
      'Scattering: blue light scatters more than red. The sky looks blue overhead and the sun looks red near the horizon.'
    ],
    table: {
      head: ['Defect', 'Cause', 'Correction'],
      rows: [
        ['Myopia', 'Image forms before the retina', 'Concave lens'],
        ['Hypermetropia', 'Image forms behind the retina', 'Convex lens'],
        ['Presbyopia', 'Lens loses flexibility with age', 'Bifocal lens'],
        ['Cataract', 'Lens becomes cloudy', 'Surgery with a new lens'],
        ['Dispersion', 'Different bending of each colour', 'Prism shows seven colours']
      ]
    },
    examples: [
      {
        title: 'Why the sun looks red at sunrise',
        steps: [
          'At sunrise the sunlight travels a longer path through the atmosphere.',
          'Dust and air molecules scatter the shorter blue light away from our line of sight.',
          'Mostly the longer red light reaches our eye.',
          'So the sun and the sky near it look red or orange.'
        ]
      },
      {
        title: 'Correct myopia of far point 80 cm',
        steps: [
          'The lens must form the image of a distant object at 80 cm.',
          'For a distant object u is infinity, so v = -80 cm.',
          'Use 1/f = 1/v - 1/u? For a lens, 1/f = 1/v - 1/u. With u infinite, 1/f = 1/v = -1/80.',
          'f = -80 cm, so a concave lens of focal length 80 cm (power -1.25 D) is needed.'
        ]
      }
    ],
    mcq: [
      { q: 'The part of the eye that controls the amount of light entering is the:', options: ['cornea', 'iris', 'retina', 'optic nerve'], answer: 1, why: 'The iris changes the size of the pupil and controls the light.' },
      { q: 'Myopia is corrected by using a:', options: ['convex lens', 'concave lens', 'bifocal lens', 'plane mirror'], answer: 1, why: 'A concave lens pushes the image back to the retina.' },
      { q: 'The splitting of white light into seven colours is called:', options: ['reflection', 'refraction', 'dispersion', 'scattering'], answer: 2, why: 'A prism disperses white light into its colours.' },
      { q: 'The sky looks blue because:', options: ['blue light has the longest wavelength', 'blue light scatters more', 'the sea is blue', 'the sun is blue'], answer: 1, why: 'Shorter wavelengths scatter more in the atmosphere.' },
      { q: 'The least distance of distinct vision for a normal eye is about:', options: ['25 cm', '25 m', '2.5 cm', 'infinity'], answer: 0, why: 'A normal eye can read clearly from about 25 cm.' }
    ],
    short: [
      { q: 'What is accommodation of the eye?', answer: 'The ability of the eye to change the focal length of its lens to see near and far objects clearly.' },
      { q: 'Why do we see a rainbow after rain?', answer: 'Water drops act like small prisms. They refract, reflect and refract sunlight, so the colours separate.' },
      { q: 'What is presbyopia and how is it corrected?', answer: 'With age the lens loses flexibility, so near objects blur. Bifocal lenses correct it.' },
      { q: 'Why is a normal eye not able to see clearly the objects placed closer than 25 cm?', answer: 'The lens cannot become thick enough to focus such close objects, so the image forms behind the retina and looks blurred.' },
      { q: 'What is the Tyndall effect?', answer: 'Scattering of light by very small particles in a colloid or fine suspension, which makes the beam visible.' }
    ]
  },

  'electricity': {
    source: 'NCERT Class 10 Science, Chapter 12',
    summary:
      'Electric current is the flow of charge. One ampere is one coulomb per second, so I = Q/t. Potential difference is the work done to move a unit charge, V = W/Q, and its unit is the volt. Ohm law says V = IR for a metal wire at a steady temperature. Resistance depends on length, area and the material: R = rho L / A. Resistors in series add up, while in parallel the reciprocals add. Electric power is P = VI = I squared R = V squared / R, and energy is sold in kilowatt hours. The heating effect of current is used in irons, heaters and bulbs. A fuse protects a circuit by melting when the current is too high.',
    concepts: [
      'Current I = Q/t. Unit ampere (A). Conventional current flows opposite to electron flow.',
      'Potential difference V = W/Q. Unit volt (V). It is measured with a voltmeter in parallel.',
      'Ohm law: V = I R at constant temperature. A V-I graph for a metal is a straight line.',
      'Resistance R = rho L / A. Longer wire means more resistance; thicker wire means less resistance.',
      'Series circuit: same current in each resistor, total R = R1 + R2 + R3, voltage divides.',
      'Parallel circuit: same voltage across each resistor, 1/R = 1/R1 + 1/R2 + 1/R3, current divides.',
      'Heating effect: H = I squared R t. This is why a wire gets hot and why a fuse melts.',
      'Power P = VI = I squared R = V squared / R. Unit watt (W).',
      'Electrical energy = P x t. One unit of electricity is 1 kWh = 3.6 x 10^6 J.',
      'An electric bulb has a tungsten filament with high resistance and a high melting point.'
    ],
    table: {
      head: ['Quantity', 'Formula', 'Unit'],
      rows: [
        ['Current', 'I = Q / t', 'ampere (A)'],
        ['Potential difference', 'V = W / Q', 'volt (V)'],
        ['Ohm law', 'V = I R', 'ohm for R'],
        ['Resistance of a wire', 'R = rho L / A', 'ohm'],
        ['Series resistance', 'R = R1 + R2 + R3', 'ohm'],
        ['Parallel resistance', '1/R = 1/R1 + 1/R2 + 1/R3', 'ohm'],
        ['Power', 'P = V I = I squared R', 'watt (W)'],
        ['Energy', 'E = P t', 'kWh (1 unit)']
      ]
    },
    examples: [
      {
        title: 'Two resistors of 4 ohm and 6 ohm in series with 12 V',
        steps: [
          'Total resistance R = 4 + 6 = 10 ohm.',
          'Current I = V / R = 12 / 10 = 1.2 A.',
          'Voltage across 4 ohm = 1.2 x 4 = 4.8 V. Across 6 ohm = 1.2 x 6 = 7.2 V.',
          'Check: 4.8 + 7.2 = 12 V. Power used P = V I = 12 x 1.2 = 14.4 W.'
        ]
      },
      {
        title: 'Cost of running a 1000 W heater for 2 hours a day for 30 days',
        steps: [
          'Power = 1000 W = 1 kW.',
          'Energy per day = 1 kW x 2 h = 2 kWh.',
          'Energy in 30 days = 2 x 30 = 60 kWh.',
          'At Rs 5 per unit the cost is 60 x 5 = Rs 300.'
        ]
      }
    ],
    mcq: [
      { q: 'One ampere is equal to:', options: ['1 coulomb per second', '1 volt per second', '1 joule per coulomb', '1 ohm per volt'], answer: 0, why: 'Current is charge per unit time, I = Q/t.' },
      { q: 'The total resistance of 3 ohm and 6 ohm in parallel is:', options: ['9 ohm', '2 ohm', '4.5 ohm', '18 ohm'], answer: 1, why: '1/R = 1/3 + 1/6 = 1/2, so R = 2 ohm.' },
      { q: 'The unit of electric power is:', options: ['joule', 'watt', 'ampere', 'ohm'], answer: 1, why: 'Power is measured in watt, which is one joule per second.' },
      { q: 'A fuse is connected in a circuit:', options: ['in parallel with the load', 'in series with the load', 'across the battery', 'anywhere'], answer: 1, why: 'The same current must pass through the fuse, so it is in series.' },
      { q: '1 kWh is equal to:', options: ['1000 J', '3.6 x 10^6 J', '3600 J', '10^5 J'], answer: 1, why: '1 kW x 3600 s = 3.6 x 10^6 J, which is one unit.' }
    ],
    short: [
      { q: 'State Ohm law.', answer: 'At constant temperature, the current through a conductor is directly proportional to the potential difference across it, so V = IR.' },
      { q: 'Why is a wire of a heater made of an alloy?', answer: 'An alloy has high resistance and does not oxidise easily at high temperature, so it produces more heat and lasts longer.' },
      { q: 'Why are domestic appliances connected in parallel?', answer: 'Each appliance gets the full 220 V and can be switched on or off separately.' },
      { q: 'What is the heating effect of current?', answer: 'When current flows through a resistor, electrical energy changes to heat, H = I squared R t.' },
      { q: 'A 60 W bulb runs for 5 hours. Find the energy in kWh.', answer: '60 W = 0.06 kW. Energy = 0.06 x 5 = 0.3 kWh.' }
    ]
  },

  'magnetic effects of electric current': {
    source: 'NCERT Class 10 Science, Chapter 13',
    summary:
      'A current carrying wire makes a magnetic field around it. The field lines are circles near a straight wire, and they become parallel inside a solenoid. The right-hand thumb rule gives the direction of the field. A current carrying conductor in a magnetic field feels a force, and Fleming left-hand rule gives its direction. This force makes an electric motor turn. When a conductor moves in a magnetic field, a current is induced in it; this is electromagnetic induction, and Fleming right-hand rule gives the direction. A generator uses this effect to make electricity. In the home, live, neutral and earth wires, a fuse and proper earthing keep us safe.',
    concepts: [
      'A current carrying conductor produces a magnetic field. The field is stronger when the current is larger.',
      'Magnetic field lines come out of the north pole and go into the south pole outside a magnet. They never cross.',
      'Right-hand thumb rule: hold the wire in your right hand with the thumb along the current; the fingers show the field direction.',
      'Solenoid: a coil of wire. Its field is like a bar magnet. A soft iron core inside makes an electromagnet.',
      'Force on a conductor: a current carrying wire in a magnetic field feels a force. Fleming left-hand rule gives the direction.',
      'Electric motor: electrical energy to mechanical energy. A split ring commutator reverses the current every half turn.',
      'Electromagnetic induction: a changing magnetic field induces a current in a coil (Faraday).',
      'Fleming right-hand rule gives the direction of the induced current.',
      'Electric generator: mechanical energy to electrical energy. An AC generator uses slip rings; a DC generator uses a split ring.',
      'Domestic circuit: live (red or brown), neutral (black or blue) and earth (green). A fuse and earthing protect the user.'
    ],
    table: {
      head: ['Rule / device', 'Use'],
      rows: [
        ['Right-hand thumb rule', 'Direction of magnetic field around a straight wire'],
        ['Fleming left-hand rule', 'Direction of force on a current carrying conductor'],
        ['Fleming right-hand rule', 'Direction of induced current'],
        ['Electric motor', 'Converts electrical energy into motion'],
        ['Electric generator', 'Converts motion into electrical energy'],
        ['Fuse', 'Melts and breaks the circuit when current is too high']
      ]
    },
    examples: [
      {
        title: 'How a simple electric motor turns',
        steps: [
          'A coil is placed between the poles of a magnet and current is passed through it.',
          'One side of the coil feels an upward force and the other side a downward force, so the coil rotates.',
          'After half a turn the split ring reverses the current in the coil.',
          'The forces reverse too, so the coil keeps turning in the same direction.'
        ]
      },
      {
        title: 'Induced current in a coil',
        steps: [
          'Connect a coil to a galvanometer and bring a bar magnet near it.',
          'The galvanometer deflects, so a current is induced.',
          'Keep the magnet still: the needle returns to zero, because the field is not changing.',
          'Move the magnet faster or use more turns and the deflection is larger.'
        ]
      }
    ],
    mcq: [
      { q: 'The direction of the magnetic field around a straight wire is given by:', options: ['Fleming left-hand rule', 'right-hand thumb rule', 'Fleming right-hand rule', 'Ohm law'], answer: 1, why: 'The right-hand thumb rule gives the field direction around a wire.' },
      { q: 'An electric motor converts:', options: ['mechanical energy to electrical energy', 'electrical energy to mechanical energy', 'heat to light', 'light to heat'], answer: 1, why: 'Current in a magnetic field produces force, so the motor turns.' },
      { q: 'Electromagnetic induction was discovered by:', options: ['Ohm', 'Faraday', 'Newton', 'Ampere'], answer: 1, why: 'Michael Faraday showed that a changing magnetic field induces a current.' },
      { q: 'The earth wire in a domestic circuit is used to:', options: ['carry current to the appliance', 'give a safe path to the current', 'increase voltage', 'store charge'], answer: 1, why: 'It takes leakage current to the earth and protects the user from shock.' },
      { q: 'A DC generator uses:', options: ['slip rings', 'a split ring commutator', 'a fuse', 'an electromagnet only'], answer: 1, why: 'The split ring keeps the output current in one direction.' }
    ],
    short: [
      { q: 'Why do two wires carrying current in opposite directions repel each other?', answer: 'Each wire makes a magnetic field. The two fields act on the other wire and produce a force that pushes the wires apart.' },
      { q: 'What is a solenoid? Where is its field used?', answer: 'A long coil of wire. Its field is like a bar magnet, so it is used to make electromagnets, motors, generators and loudspeakers.' },
      { q: 'State Fleming left-hand rule.', answer: 'Stretch the thumb, forefinger and middle finger of the left hand at right angles. The forefinger is the field, the middle finger the current, and the thumb gives the force.' },
      { q: 'Why is earthing necessary?', answer: 'It gives a low-resistance path to the earth. If the metal body of an appliance becomes live, the current goes to earth and the user is protected.' },
      { q: 'What is the difference between an AC generator and a DC generator?', answer: 'An AC generator uses slip rings and gives alternating current. A DC generator uses a split ring and gives current in one direction.' }
    ]
  },

  'our environment': {
    source: 'NCERT Class 10 Science, Chapter 14',
    summary:
      'An ecosystem has living things (biotic) and non-living things (abiotic) that interact. Green plants are producers, animals are consumers and fungi and bacteria are decomposers. Energy moves from one trophic level to the next, and only about 10 per cent passes on, so food chains are short. Harmful chemicals such as pesticides collect in higher trophic levels; this is biomagnification. Our waste is either biodegradable or non-biodegradable, and plastic causes long-lasting harm. The ozone layer protects us from ultraviolet rays, but CFCs and other gases destroy it. The chapter asks us to reduce, reuse and recycle, and to use resources with care.',
    concepts: [
      'Ecosystem: biotic components (plants, animals, microbes) and abiotic components (air, water, soil, light, temperature).',
      'Producers make food, consumers eat it, decomposers break down dead matter and return nutrients to the soil.',
      'Food chain: grass -> grasshopper -> frog -> snake -> hawk. A food web is many food chains joined together.',
      'Trophic levels: producers are the first level. Energy flow is one way and decreases at each step.',
      '10 per cent law: only about 10 per cent of energy passes to the next trophic level, the rest is lost as heat.',
      'Biomagnification: non-biodegradable pesticides increase in concentration at each higher trophic level.',
      'Biodegradable waste is broken by microbes (paper, food). Non-biodegradable waste is not (plastic, glass, DDT).',
      'Ozone layer: O3 in the upper atmosphere blocks ultraviolet rays. CFCs break it down.',
      'Waste management: reduce, reuse and recycle. Segregate waste and compost kitchen waste.',
      'Human activities such as deforestation and pollution disturb the balance of the ecosystem.'
    ],
    table: {
      head: ['Term', 'Meaning'],
      rows: [
        ['Producer', 'Makes food by photosynthesis, for example grass'],
        ['Consumer', 'Eats other organisms, for example deer and lion'],
        ['Decomposer', 'Breaks dead matter, for example bacteria and fungi'],
        ['10 per cent law', 'Only about 10 per cent of energy moves to the next level'],
        ['Biomagnification', 'Harmful chemicals become stronger at higher trophic levels'],
        ['Ozone', 'O3 layer that blocks harmful ultraviolet rays']
      ]
    },
    examples: [
      {
        title: 'Why the number of lions is small in a forest',
        steps: [
          'Grass stores energy from the sun.',
          'Only about 10 per cent of that energy passes to deer, and 10 per cent of that to lions.',
          'So a lion needs a very large area of grass and deer to survive.',
          'Fewer lions than deer can live in the same forest. This is the 10 per cent law in action.'
        ]
      },
      {
        title: 'Effect of pesticides in a food chain',
        steps: [
          'Pesticides are sprayed on crops and are not broken down by microbes.',
          'Small insects take in a little pesticide.',
          'Fish or birds eat many insects, so the chemical collects in a higher amount.',
          'In humans and big animals the level is highest. This is biomagnification.'
        ]
      }
    ],
    mcq: [
      { q: 'The 10 per cent law was given by:', options: ['Darwin', 'Lindeman', 'Mendel', 'Hooke'], answer: 1, why: 'Lindeman described the 10 per cent transfer of energy between trophic levels.' },
      { q: 'Which one is a biodegradable waste?', options: ['plastic bag', 'vegetable peel', 'glass bottle', 'aluminium can'], answer: 1, why: 'Microbes can break down vegetable peel.' },
      { q: 'The ozone layer is damaged mainly by:', options: ['carbon dioxide', 'CFCs', 'oxygen', 'nitrogen'], answer: 1, why: 'Chlorofluorocarbons release chlorine that breaks ozone.' },
      { q: 'In a food chain grass -> grasshopper -> frog -> snake, the frog is a:', options: ['producer', 'primary consumer', 'secondary consumer', 'decomposer'], answer: 2, why: 'The grasshopper is the primary consumer, so the frog is the secondary consumer.' },
      { q: 'Energy flow in an ecosystem is:', options: ['two way', 'one way', 'cyclic', 'random'], answer: 1, why: 'Energy moves from the sun to producers and then to consumers, and is lost as heat.' }
    ],
    short: [
      { q: 'What is an ecosystem?', answer: 'A system where living organisms interact with each other and with the non-living parts of their surroundings.' },
      { q: 'Why are food chains usually short?', answer: 'Only about 10 per cent of energy passes to the next level. After a few levels too little energy is left.' },
      { q: 'What is biomagnification? Give one example.', answer: 'The increase in the concentration of a harmful chemical at each higher trophic level. Example: pesticides collect in fish and then in fish-eating birds.' },
      { q: 'Give two ways to manage non-biodegradable waste.', answer: 'Recycle it, for example plastic and glass, and reuse containers many times.' },
      { q: 'Why is the ozone layer important?', answer: 'It absorbs harmful ultraviolet rays from the sun and protects living things from skin cancer and other damage.' }
    ]
  }
};

// Syllabus for every board the site supports.
//
// CBSE uses NCERT textbook chapter names for Class 6 to 12. ICSE and ISC use
// the CISCE syllabus and the prescribed books. The state boards (UP, Bihar,
// MP, West Bengal) use their own prescribed books; UP and MP prescribe NCERT
// for Maths, Science and Social Science, so those classes reuse the NCERT list.
//
// Class 11 and 12 have streams. A subject that is common to more than one
// stream (Maths, English, Hindi, Economics) appears once per stream, because
// the student picks a stream first.

export const BOARDS = [
  {
    code: 'CBSE',
    name: 'CBSE',
    description: 'Central Board of Secondary Education',
    classes: [6, 7, 8, 9, 10, 11, 12]
  },
  {
    code: 'ICSE',
    name: 'ICSE / ISC',
    description: 'CISCE - ICSE Class 9-10, ISC Class 11-12',
    classes: [9, 10, 11, 12]
  },
  {
    code: 'UP',
    name: 'UP Board',
    description: 'Uttar Pradesh Madhyamik Shiksha Parishad',
    classes: [9, 10]
  },
  {
    code: 'BIHAR',
    name: 'Bihar Board',
    description: 'Bihar School Examination Board',
    classes: [9, 10]
  },
  {
    code: 'MP',
    name: 'MP Board',
    description: 'Madhya Pradesh Board of Secondary Education',
    classes: [9, 10]
  },
  {
    code: 'WB',
    name: 'West Bengal Board',
    description: 'West Bengal Board of Secondary Education',
    classes: [9, 10]
  }
];

export const CHAPTERS = {
  // ----- Maths -----
  'maths-6': [
    'Knowing Our Numbers', 'Whole Numbers', 'Playing with Numbers', 'Basic Geometrical Ideas',
    'Understanding Elementary Shapes', 'Integers', 'Fractions', 'Decimals', 'Data Handling',
    'Mensuration', 'Algebra', 'Ratio and Proportion', 'Symmetry', 'Practical Geometry'
  ],
  'maths-7': [
    'Integers', 'Fractions and Decimals', 'Data Handling', 'Simple Equations', 'Lines and Angles',
    'The Triangle and its Properties', 'Congruence of Triangles', 'Comparing Quantities',
    'Rational Numbers', 'Practical Geometry', 'Perimeter and Area', 'Algebraic Expressions',
    'Exponents and Powers', 'Symmetry', 'Visualising Solid Shapes'
  ],
  'maths-8': [
    'Rational Numbers', 'Linear Equations in One Variable', 'Understanding Quadrilaterals',
    'Practical Geometry', 'Data Handling', 'Squares and Square Roots', 'Cubes and Cube Roots',
    'Comparing Quantities', 'Algebraic Expressions and Identities', 'Visualising Solid Shapes',
    'Mensuration', 'Exponents and Powers', 'Direct and Inverse Proportions', 'Factorisation',
    'Introduction to Graphs', 'Playing with Numbers'
  ],
  'maths-9': [
    'Number Systems', 'Polynomials', 'Coordinate Geometry', 'Linear Equations in Two Variables',
    "Introduction to Euclid's Geometry", 'Lines and Angles', 'Triangles', 'Quadrilaterals',
    'Circles', "Heron's Formula", 'Surface Areas and Volumes', 'Statistics and Probability'
  ],
  'maths-10': [
    'Real Numbers', 'Polynomials', 'Pair of Linear Equations in Two Variables',
    'Quadratic Equations', 'Arithmetic Progressions', 'Triangles', 'Coordinate Geometry',
    'Introduction to Trigonometry', 'Some Applications of Trigonometry', 'Circles',
    'Areas Related to Circles', 'Surface Areas and Volumes', 'Statistics', 'Probability'
  ],
  'maths-11': [
    'Sets', 'Relations and Functions', 'Trigonometric Functions',
    'Complex Numbers and Quadratic Equations', 'Linear Inequalities',
    'Permutations and Combinations', 'Binomial Theorem', 'Sequences and Series',
    'Straight Lines', 'Conic Sections', 'Introduction to Three Dimensional Geometry',
    'Limits and Derivatives', 'Statistics', 'Probability'
  ],
  'maths-12': [
    'Relations and Functions', 'Inverse Trigonometric Functions', 'Matrices', 'Determinants',
    'Continuity and Differentiability', 'Application of Derivatives', 'Integrals',
    'Application of Integrals', 'Differential Equations', 'Vector Algebra',
    'Three Dimensional Geometry', 'Linear Programming', 'Probability'
  ],

  // ----- Science -----
  'science-6': [
    'Food: Where Does It Come From', 'Components of Food', 'Fibre to Fabric',
    'Sorting Materials into Groups', 'Separation of Substances', 'Changes Around Us',
    'Getting to Know Plants', 'Body Movements', 'The Living Organisms and Their Surroundings',
    'Motion and Measurement of Distances', 'Light Shadows and Reflections',
    'Electricity and Circuits', 'Fun with Magnets', 'Water', 'Air Around Us',
    'Garbage In Garbage Out'
  ],
  'science-7': [
    'Nutrition in Plants', 'Nutrition in Animals', 'Fibre to Fabric', 'Heat',
    'Acids Bases and Salts', 'Physical and Chemical Changes', 'Weather Climate and Adaptations',
    'Winds Storms and Cyclones', 'Soil', 'Respiration in Organisms',
    'Transportation in Animals and Plants', 'Reproduction in Plants', 'Motion and Time',
    'Electric Current and Its Effects', 'Light', 'Water: A Precious Resource',
    'Forests: Our Lifeline', 'Wastewater Story'
  ],
  'science-8': [
    'Crop Production and Management', 'Microorganisms: Friend and Foe',
    'Synthetic Fibres and Plastics', 'Materials: Metals and Non-Metals', 'Coal and Petroleum',
    'Combustion and Flame', 'Conservation of Plants and Animals', 'Cell: Structure and Functions',
    'Reproduction in Animals', 'Reaching the Age of Adolescence', 'Force and Pressure',
    'Friction', 'Sound', 'Chemical Effects of Electric Current', 'Some Natural Phenomena',
    'Light', 'Stars and the Solar System', 'Pollution of Air and Water'
  ],
  'science-9': [
    'Matter in Our Surroundings', 'Is Matter Around Us Pure', 'Atoms and Molecules',
    'Structure of the Atom', 'The Fundamental Unit of Life', 'Tissues', 'Motion',
    'Force and Laws of Motion', 'Gravitation', 'Work and Energy', 'Sound', 'Natural Resources'
  ],
  'science-10': [
    'Chemical Reactions and Equations', 'Acids Bases and Salts', 'Metals and Non-metals',
    'Carbon and its Compounds', 'Life Processes', 'Control and Coordination',
    'How do Organisms Reproduce', 'Heredity and Evolution', 'Light: Reflection and Refraction',
    'The Human Eye and the Colourful World', 'Electricity', 'Magnetic Effects of Electric Current',
    'Our Environment'
  ],

  // ----- Social Science: History, Geography, Civics, Economics in book order -----
  'sst-6': [
    'What Where How and When', 'On the Trail of the Earliest People',
    'From Gathering to Growing Food', 'In the Earliest Cities',
    'What Books and Burials Tell Us', 'Kingdoms Kings and an Early Republic',
    'New Questions and Ideas', 'Ashoka the Emperor Who Gave Up War',
    'Vital Villages Thriving Towns', 'Traders Kings and Pilgrims',
    'New Empires and Kingdoms', 'Buildings Paintings and Books',
    'The Earth in the Solar System', 'Globe: Latitudes and Longitudes', 'Motions of the Earth',
    'Maps', 'Major Domains of the Earth', 'Major Landforms of the Earth', 'Our Country India',
    'India: Climate Vegetation and Wildlife',
    'Understanding Diversity', 'Diversity and Discrimination', 'What is Government',
    'Key Elements of a Democratic Government', 'Panchayati Raj', 'Rural Administration',
    'Urban Administration', 'Rural Livelihoods', 'Urban Livelihoods'
  ],
  'sst-7': [
    'Tracing Changes Through a Thousand Years', 'New Kings and Kingdoms', 'The Delhi Sultans',
    'The Mughal Empire', 'Rulers and Buildings', 'Towns Traders and Craftspersons',
    'Tribes Nomads and Settled Communities', 'Devotional Paths to the Divine',
    'The Making of Regional Cultures', 'Eighteenth-Century Political Formations',
    'Environment', 'Inside Our Earth', 'Our Changing Earth', 'Air', 'Water',
    'Natural Vegetation and Wildlife',
    'Human Environment Settlement Transport and Communication',
    'Human Environment Interactions: The Tropical and the Subtropical Region',
    'Life in the Deserts',
    'On Equality', 'Role of the Government in Health', 'How the State Government Works',
    'Growing up as Boys and Girls', 'Women Change the World', 'Understanding Media',
    'Understanding Advertising', 'Markets Around Us', 'A Shirt in the Market'
  ],
  'sst-8': [
    'How When and Where', 'From Trade to Territory', 'Ruling the Countryside',
    'Tribals Dikus and the Vision of a Golden Age', 'When People Rebel 1857 and After',
    'Civilising the Native Educating the Nation', 'Women Caste and Reform',
    'The Making of the National Movement 1870s-1947', 'India After Independence',
    'Resources', 'Land Soil Water Natural Vegetation and Wildlife Resources',
    'Mineral and Power Resources', 'Agriculture', 'Industries', 'Human Resources',
    'The Indian Constitution', 'Understanding Secularism', 'Why Do We Need a Parliament',
    'Understanding Laws', 'Judiciary', 'Understanding Our Criminal Justice System',
    'Understanding Marginalisation', 'Confronting Marginalisation', 'Public Facilities',
    'Law and Social Justice'
  ],
  'sst-9': [
    'The French Revolution', 'Socialism in Europe and the Russian Revolution',
    'Nazism and the Rise of Hitler', 'Forest Society and Colonialism',
    'Pastoralists in the Modern World',
    'India: Size and Location', 'Physical Features of India', 'Drainage', 'Climate',
    'Natural Vegetation and Wildlife', 'Population',
    'What is Democracy Why Democracy', 'Constitutional Design', 'Electoral Politics',
    'Working of Institutions', 'Democratic Rights',
    'The Story of Village Palampur', 'People as Resource', 'Poverty as a Challenge',
    'Food Security in India'
  ],
  'sst-10': [
    'The Rise of Nationalism in Europe', 'Nationalism in India', 'The Making of a Global World',
    'The Age of Industrialisation', 'Print Culture and the Modern World',
    'Resources and Development', 'Forest and Wildlife Resources', 'Water Resources',
    'Agriculture', 'Minerals and Energy Resources', 'Manufacturing Industries',
    'Lifelines of National Economy',
    'Power Sharing', 'Federalism', 'Gender Religion and Caste', 'Political Parties',
    'Outcomes of Democracy',
    'Development', 'Sectors of the Indian Economy', 'Money and Credit',
    'Globalisation and the Indian Economy', 'Consumer Rights'
  ],

  // ----- Hindi (Vasant, Kshitij, Kritika, Aroh) -----
  'hindi-6': [
    'वह चिड़िया जो', 'बचपन', 'नादान दोस्त', 'चाँद से थोड़ी सी गप्पें', 'अक्षरों का महत्व',
    'पार नज़र के', 'साथी हाथ बढ़ाना', 'ऐसे-ऐसे', 'टिकट अल्बम', 'झांसी की रानी',
    'जो देखकर भी नहीं देखते', 'संसार पुस्तक है', 'मैं सबसे छोटी होऊँ', 'लोकगीत', 'नौकर',
    'वन के मार्ग में', 'साँस-साँस में बांस'
  ],
  'hindi-7': [
    'हम पंछी उन्मुक्त गगन के', 'दादी माँ', 'हिमालय की बेटियाँ', 'कठपुतली', 'मिठाईवाला',
    'रक्त और हमारा शरीर', 'पापा खो गए', 'शाम एक किसान', 'चिड़िया और चुरुंगुन', 'संगतकार',
    'रहीम की साखियाँ', 'कंचा', 'एक तिनका', 'खानपान की बदलती तस्वीर', 'नीलकंठ',
    'भोर और बरखा', 'वीर कुँवर सिंह', 'संघर्ष के कारण मैं तुनुकमिज़ाज हो गया'
  ],
  'hindi-8': [
    'ध्वनि', 'लाख की चूड़ियाँ', 'बस की यात्रा', 'दीवानों की हस्ती',
    'चिट्ठियों की अनूठी दुनिया', 'भगवान के डाकिए', 'क्या निराश हुआ जाए',
    'यह सबसे कठिन समय नहीं', 'कबीर की साखियाँ', 'कामचोर', 'जब सिनेमा ने बोलना सीखा',
    'सुदामा चरित', 'जहाँ पहिया है', 'अकबरी लोटा', 'सूरदास के पद', 'पानी की कहानी',
    'बाज़ और साँप', 'टोपी'
  ],
  'hindi-9': [
    'दो बैलों की कथा', 'ल्हासा की ओर', 'उपभोक्तावाद की संस्कृति',
    'साँवले सपनों की याद', 'नाना साहब की पुत्री देवी मैना को भस्म कर दिया गया',
    'प्रेमचंद के फटे जूते', 'मेरे बचपन के दिन', 'एक कुत्ता और एक मैना',
    'कबीर की साखियाँ', 'ललद्यद के वाख', 'रहीम के दोहे', 'ग्राम श्री', 'पद',
    'चंद्रगहना से लौटती बेर', 'मेघ आए', 'यमराज की दिशा', 'बच्चे काम पर जा रहे हैं',
    'कृतिका: इस जल प्रलय में', 'कृतिका: मेरे संग की औरतें', 'कृतिका: रीढ़ की हड्डी',
    'कृतिका: माटी वाली', 'कृतिका: किस तरह आखिरकार मैं हिंदी में आया'
  ],
  'hindi-10': [
    'सूरदास के पद', 'राम-लक्ष्मण-परशुराम संवाद', 'नेताजी का चश्मा', 'बालगोबिन भगत',
    'लखनवी अंदाज़', 'यह दंतुरित मुसकान', 'छाया मत छूना', 'कन्यादान', 'संगतकार',
    'नौबतखाने में इबादत', 'तताँरा-वामीरो कथा', 'तीसरी कसम के शिल्पकार शैलेंद्र',
    'एक कहानी यह भी', 'कबीर की साखियाँ', 'मीरा के पद', 'बड़े भाई साहब',
    'डायरी का एक पन्ना',
    'कृतिका: माता का अँचल', 'कृतिका: जॉर्ज पंचम की नाक', 'कृतिका: साना-साना हाथ जोड़ि',
    'कृतिका: एही ठैयाँ झुलनी हेरानी हो रामा', 'कृतिका: मैं क्यों लिखता हूँ'
  ],
  'hindi-11': [
    'आरोह: नमक', 'आरोह: मियाँ नसीरुद्दीन', 'आरोह: अपू के साथ ढाई साल', 'आरोह: कुटज',
    'आरोह: रजनी', 'आरोह: हम तौ एक एक करि जांनां', 'आरोह: संतो देखत जग बौराना',
    'आरोह: तुलसीदास के पद', 'आरोह: रामचंद्रिका के दोहे', 'आरोह: आत्मा का ताप',
    'आरोह: श्रद्धा और भक्ति', 'आरोह: अपठित गद्यांश', 'आरोह: अपठित पद्यांश',
    'वितान: जनसंचार माध्यम', 'वितान: पत्रकारिता और साहित्य',
    'लेखन: जनसंचार माध्यम और पत्रकारिता', 'लेखन: निबंध'
  ],
  'hindi-12': [
    'आरोह: पतंग', 'आरोह: गीत गाने दो मुझे', 'आरोह: कविता के बहाने',
    'आरोह: कैमरे में बंद अपाहिज', 'आरोह: सहर्ष स्वीकारा है', 'आरोह: उषा',
    'आरोह: बादल राग', 'आरोह: कविता', 'आरोह: भक्तिन', 'आरोह: बाज़ार दर्शन',
    'आरोह: काले मेघा पानी दे', 'आरोह: पहलवान की ढोलक', 'आरोह: शिरीष के फूल',
    'आरोह: श्रम विभाजन और जाति प्रथा', 'आरोह: मछलीघर', 'आरोह: अतीत में दबे पाँव',
    'वितान: सिल्वर वैडिंग', 'वितान: जूझ', 'वितान: अतीत में दबे पाँव'
  ],

  // ----- English (main reader + supplementary reader) -----
  'english-6': [
    "Honeysuckle: Who Did Patrick's Homework",
    'Honeysuckle: How the Dog Found Himself a New Master',
    "Honeysuckle: Taro's Reward",
    'Honeysuckle: An Indian-American Woman in Space',
    'Honeysuckle: A Different Kind of School', 'Honeysuckle: Who I Am',
    'Honeysuckle: Fair Play', 'Honeysuckle: A Game of Chance',
    'Honeysuckle: Desert Animals', 'Honeysuckle: The Banyan Tree',
    'Pact With The Sun: A Tale of Two Birds', 'Pact With The Sun: The Friendly Mongoose',
    "Pact With The Sun: The Shepherd's Treasure", 'Pact With The Sun: The Old-Clock Shop',
    'Pact With The Sun: Tansen', 'Pact With The Sun: The Monkey and the Crocodile',
    'Pact With The Sun: The Wonder Called Sleep', 'Pact With The Sun: A Pact with the Sun',
    'Pact With The Sun: What Happened to the Reptiles'
  ],
  'english-7': [
    'Honeycomb: Three Questions', 'Honeycomb: A Gift of Chappals',
    'Honeycomb: Gopal and the Hilsa Fish', 'Honeycomb: The Ashes That Made Trees Bloom',
    'Honeycomb: Quality', 'Honeycomb: Expert Detectives',
    'Honeycomb: The Invention of Vita-Wonk', 'Honeycomb: Fire: Friend and Foe',
    'Honeycomb: A Bicycle in Good Repair', 'Honeycomb: The Story of Cricket',
    'An Alien Hand: The Tiny Teacher', 'An Alien Hand: Bringing up Kari',
    'An Alien Hand: The Desert', 'An Alien Hand: The Cop and the Anthem',
    'An Alien Hand: Golu Grows a Nose', 'An Alien Hand: I Want Something in a Cage',
    'An Alien Hand: Chandni', 'An Alien Hand: The Bear Story',
    'An Alien Hand: A Tiger in the House', 'An Alien Hand: An Alien Hand'
  ],
  'english-8': [
    'Honeydew: The Best Christmas Present in the World', 'Honeydew: The Tsunami',
    'Honeydew: Glimpses of the Past', "Honeydew: Bepin Choudhury's Lapse of Memory",
    'Honeydew: The Summit Within', "Honeydew: This is Jody's Fawn",
    'Honeydew: A Visit to Cambridge', 'Honeydew: A Short Monsoon Diary',
    'Honeydew: The Great Stone Face I', 'Honeydew: The Great Stone Face II',
    'It So Happened: How the Camel Got His Hump', 'It So Happened: Children at Work',
    'It So Happened: The Selfish Giant', 'It So Happened: The Treasure Within',
    'It So Happened: Princess September', 'It So Happened: The Fight',
    'It So Happened: The Open Window', 'It So Happened: Jalebis',
    'It So Happened: The Comet I', 'It So Happened: The Comet II'
  ],
  'english-9': [
    'Beehive: The Fun They Had', 'Beehive: The Sound of Music', 'Beehive: The Little Girl',
    'Beehive: A Truly Beautiful Mind', 'Beehive: The Snake and the Mirror',
    'Beehive: My Childhood', 'Beehive: Packing', 'Beehive: Reach for the Top',
    'Beehive: The Bond of Love', 'Beehive: Kathmandu', 'Beehive: If I Were You',
    'Moments: The Lost Child', 'Moments: The Adventures of Toto',
    'Moments: Iswaran the Storyteller', 'Moments: In the Kingdom of Fools',
    'Moments: The Happy Prince', 'Moments: Weathering the Storm in Ersama',
    'Moments: The Last Leaf', 'Moments: A House Is Not a Home',
    'Moments: The Accidental Tourist', 'Moments: The Beggar'
  ],
  'english-10': [
    'First Flight: A Letter to God', 'First Flight: Nelson Mandela: Long Walk to Freedom',
    'First Flight: Two Stories about Flying', 'First Flight: From the Diary of Anne Frank',
    'First Flight: Glimpses of India', 'First Flight: Mijbil the Otter',
    'First Flight: Madam Rides the Bus', 'First Flight: The Sermon at Benares',
    'First Flight: The Proposal',
    'Footprints Without Feet: A Triumph of Surgery', 'Footprints Without Feet: The Thief\'s Story',
    'Footprints Without Feet: The Midnight Visitor', 'Footprints Without Feet: A Question of Trust',
    'Footprints Without Feet: Footprints without Feet', 'Footprints Without Feet: The Making of a Scientist',
    'Footprints Without Feet: The Necklace', 'Footprints Without Feet: The Hack Driver',
    'Footprints Without Feet: Bholi', 'Footprints Without Feet: The Book That Saved the Earth'
  ],
  'english-11': [
    'Hornbill: The Portrait of a Lady', "Hornbill: We're Not Afraid to Die",
    'Hornbill: Discovering Tut', 'Hornbill: The Ailing Planet',
    'Hornbill: The Browning Version', 'Hornbill: The Adventure', 'Hornbill: Silk Road',
    'Snapshots: The Summer of the Beautiful White Horse', 'Snapshots: The Address',
    "Snapshots: Ranga's Marriage", 'Snapshots: Albert Einstein at School',
    "Snapshots: Mother's Day", 'Snapshots: The Ghat of the Only World',
    'Snapshots: Birth', 'Snapshots: The Tale of Melon City'
  ],
  'english-12': [
    'Flamingo: The Last Lesson', 'Flamingo: Lost Spring', 'Flamingo: Deep Water',
    'Flamingo: The Rattrap', 'Flamingo: Indigo', 'Flamingo: Poets and Pancakes',
    'Flamingo: The Interview', 'Flamingo: Going Places',
    'Vistas: The Third Level', 'Vistas: The Tiger King',
    'Vistas: Journey to the End of the Earth', 'Vistas: The Enemy',
    'Vistas: Should Wizard Hit Mommy', 'Vistas: On the Face of It',
    'Vistas: Evans Tries an O-Level', 'Vistas: Memories of Childhood'
  ],

  // ----- Sanskrit (Ruchira) -----
  'sanskrit-6': [
    'शब्दपरिचयः', 'एषः कः', 'अहं च त्वं च', 'सङ्ख्यागणना', 'वर्णमाला',
    'संयुक्तव्यञ्जनम्', 'क्रीडासु व्ययः', 'पशुपक्षिणः', 'फलानि', 'अस्माकं ग्रामः',
    'व्याकरण: संज्ञा', 'व्याकरण: सर्वनाम', 'व्याकरण: लकार', 'व्याकरण: धातुरूपाणि',
    'व्याकरण: शब्दरूपाणि'
  ],
  'sanskrit-7': [
    'सुभाषितानि', 'दुर्बुद्धिः विनश्यति', 'स्वावलम्बनम्', 'हास्यबालकविसम्मेलनम्',
    'पण्डिता रमाबाई', 'सदाचारः', 'जलवाहिनी', 'नृपः शरणागतः',
    'व्याकरण: धातुरूपाणि', 'व्याकरण: शब्दरूपाणि', 'व्याकरण: सन्धिः',
    'अनुवादः', 'पत्रलेखनम्'
  ],
  'sanskrit-8': [
    'सुभाषितानि', 'बिलस्य वाणी न कदापि मे श्रुता', 'दीवानस्य चित्तवृत्तिः',
    'सदैव पुरतो निधेहि चरणम्', 'कण्टकेनैव कण्टकम्', 'गृहं शून्यं सुतां विना',
    'भारतजनताऽहम्', 'संसारसागरस्य नायकाः', 'व्याकरण: कारकम्',
    'व्याकरण: उपसर्गाः', 'व्याकरण: अव्ययानि', 'व्याकरण: समासः',
    'पत्रलेखनम्', 'चित्रवर्णनम्'
  ],
  'sanskrit-9': [
    'भारतीवसन्तगीतिः', 'स्वर्णकाकः', 'गोदोहनम्', 'सूक्तिमौक्तिकम्',
    'भ्रान्तो बालः', 'अत्र त्रयो जना विद्यन्ते', 'सत्या मातृभूमिः',
    'व्याकरण: सन्धिः', 'व्याकरण: समासः', 'व्याकरण: प्रत्ययाः',
    'व्याकरण: अलङ्काराः', 'अनुवादः', 'पत्रलेखनम्'
  ],
  'sanskrit-10': [
    'शुचिपर्यावरणम्', 'बुद्धिर्बलवती सदा', 'व्याघ्रपथिक कथा',
    'सुभाषितानि', 'सर्वे भवन्तु सुखिनः', 'व्याकरण: सन्धिः',
    'व्याकरण: कारकम्', 'व्याकरण: समासः', 'व्याकरण: प्रत्ययाः',
    'व्याकरण: वाच्यम्', 'अनुवादः', 'पत्रलेखनम्', 'चित्रवर्णनम्'
  ],

  // ----- Computer / IT -----
  'computer-6': [
    'Introduction to Computers', 'Computer Memory', 'Input and Output Devices',
    'Windows Operating System', 'Keyboard and Mouse Skills', 'Word Processing with MS Word',
    'Introduction to MS Paint', 'Internet Basics', 'Email', 'Cyber Safety'
  ],
  'computer-7': [
    'Computer System', 'Number System', 'More on MS Word', 'MS Excel Basics',
    'MS PowerPoint', 'Internet and Web Browsers', 'Search Engines', 'Email and Chat',
    'Digital Citizenship', 'Introduction to Scratch'
  ],
  'computer-8': [
    'Computer Networks', 'Advanced MS Word', 'Advanced MS Excel',
    'MS PowerPoint Presentation', 'HTML Basics', 'Introduction to Python',
    'Algorithms and Flowcharts', 'Cyber Security', 'Artificial Intelligence Basics',
    'Cloud Computing'
  ],
  'computer-9': [
    'Computer System Organisation', 'Types of Software', 'Number Systems',
    'MS Office Suite', 'HTML and Web Design', 'CSS Basics', 'Python Fundamentals',
    'Control Statements', 'Lists and Dictionaries', 'Communication Technology',
    'Cyber Safety'
  ],
  'computer-10': [
    'Internet and Web Services', 'HTML Advanced', 'CSS and Web Page Design',
    'Python Functions', 'Python Modules', 'Data Structures',
    'Database Concepts and SQL', 'Computer Networks', 'Cyber Ethics and Security',
    'Introduction to Artificial Intelligence'
  ],
  'it-9': [
    'Information Technology and Its Applications', 'Computer Hardware and Software',
    'Creating Documents', 'Spreadsheets', 'Presentations', 'Internet and Email',
    'Digital Communication', 'Database Basics', 'Web Design Basics',
    'Cyber Security and Ethics'
  ],
  'it-10': [
    'Digital Documentation', 'Spreadsheet Applications', 'Database Management',
    'Web Applications', 'Digital Presentation', 'Networking Basics',
    'Social Media and Safety', 'E-Commerce', 'Entrepreneurship with IT',
    'Emerging Technologies'
  ],

  // ----- Senior secondary: Science -----
  'physics-11': [
    'Physical World', 'Units and Measurements', 'Motion in a Straight Line', 'Motion in a Plane',
    'Laws of Motion', 'Work Energy and Power', 'System of Particles and Rotational Motion',
    'Gravitation', 'Mechanical Properties of Solids', 'Mechanical Properties of Fluids',
    'Thermal Properties of Matter', 'Thermodynamics', 'Kinetic Theory', 'Oscillations', 'Waves'
  ],
  'physics-12': [
    'Electric Charges and Fields', 'Electrostatic Potential and Capacitance', 'Current Electricity',
    'Moving Charges and Magnetism', 'Magnetism and Matter', 'Electromagnetic Induction',
    'Alternating Current', 'Electromagnetic Waves', 'Ray Optics and Optical Instruments',
    'Wave Optics', 'Dual Nature of Radiation and Matter', 'Atoms', 'Nuclei',
    'Semiconductor Electronics'
  ],
  'chemistry-11': [
    'Some Basic Concepts of Chemistry', 'Structure of Atom',
    'Classification of Elements and Periodicity in Properties',
    'Chemical Bonding and Molecular Structure', 'Thermodynamics', 'Equilibrium',
    'Redox Reactions', 'Organic Chemistry: Some Basic Principles and Techniques', 'Hydrocarbons'
  ],
  'chemistry-12': [
    'Solutions', 'Electrochemistry', 'Chemical Kinetics', 'The p-Block Elements',
    'The d- and f-Block Elements', 'Coordination Compounds', 'Haloalkanes and Haloarenes',
    'Alcohols Phenols and Ethers', 'Aldehydes Ketones and Carboxylic Acids', 'Amines',
    'Biomolecules'
  ],
  'biology-11': [
    'The Living World', 'Biological Classification', 'Plant Kingdom', 'Animal Kingdom',
    'Morphology of Flowering Plants', 'Anatomy of Flowering Plants',
    'Structural Organisation in Animals', 'Cell: The Unit of Life', 'Biomolecules',
    'Cell Cycle and Cell Division', 'Photosynthesis in Higher Plants', 'Respiration in Plants',
    'Plant Growth and Development', 'Breathing and Exchange of Gases',
    'Body Fluids and Circulation', 'Excretory Products and their Elimination',
    'Locomotion and Movement', 'Neural Control and Coordination',
    'Chemical Coordination and Integration'
  ],
  'biology-12': [
    'Reproduction in Organisms', 'Sexual Reproduction in Flowering Plants',
    'Human Reproduction', 'Reproductive Health', 'Principles of Inheritance and Variation',
    'Molecular Basis of Inheritance', 'Evolution', 'Human Health and Disease',
    'Strategies for Enhancement in Food Production', 'Microbes in Human Welfare',
    'Biotechnology: Principles and Processes', 'Biotechnology and its Applications',
    'Organisms and Populations', 'Ecosystem', 'Biodiversity and Conservation'
  ],
  'cs-11': [
    'Computer System Organisation', 'Python Programming Basics', 'Data Types and Operators',
    'Control Flow and Loops', 'Functions', 'Strings', 'Lists and Tuples', 'Dictionaries',
    'Data Handling with Python', 'Database Concepts and SQL', 'Computer Networks',
    'Societal Impacts of Computing'
  ],
  'cs-12': [
    'Python Revision and Data Structures', 'Stacks', 'Queues', 'File Handling',
    'Relational Databases and SQL', 'Computer Networks', 'Data Communication',
    'Web Services', 'Database Connectivity', 'Interface Python with SQL',
    'Society Law and Ethics'
  ],
  'pe-11': [
    'Changing Trends and Career in Physical Education', 'Olympic Movement',
    'Physical Fitness Wellness and Lifestyle', 'Physical Education for Differently Abled',
    'Yoga', 'Physical Activity and Leadership Training', 'Test Measurement and Evaluation',
    'Fundamentals of Anatomy and Physiology', 'Kinesiology Biomechanics and Sports',
    'Psychology and Sports', 'Training in Sports'
  ],
  'pe-12': [
    'Planning in Sports', 'Sports and Nutrition', 'Yoga and Lifestyle',
    'Physical Education for Differently Abled', 'Children and Women in Sports',
    'Test and Measurement in Sports', 'Physiology and Injuries in Sports',
    'Biomechanics and Sports', 'Psychology and Sports', 'Training in Sports'
  ],

  // ----- Senior secondary: Commerce -----
  'accountancy-11': [
    'Introduction to Accounting', 'Theory Base of Accounting', 'Recording of Transactions I',
    'Recording of Transactions II', 'Bank Reconciliation Statement',
    'Trial Balance and Rectification of Errors', 'Depreciation Provisions and Reserves',
    'Bills of Exchange', 'Financial Statements of Sole Proprietorship I',
    'Financial Statements of Sole Proprietorship II', 'Accounts from Incomplete Records',
    'Applications of Computers in Accounting', 'Computerised Accounting System'
  ],
  'accountancy-12': [
    'Accounting for Partnership Firms', 'Accounting for Companies',
    'Analysis of Financial Statements', 'Cash Flow Statement'
  ],
  'business-11': [
    'Nature and Purpose of Business', 'Forms of Business Organisation',
    'Private Public and Global Enterprises', 'Business Services', 'Emerging Modes of Business',
    'Social Responsibilities of Business and Business Ethics',
    'Sources of Business Finance', 'Small Business', 'Internal Trade', 'International Business',
    'Formation of a Company'
  ],
  'business-12': [
    'Nature and Significance of Management', 'Principles of Management', 'Business Environment',
    'Planning', 'Organising', 'Staffing', 'Directing', 'Controlling', 'Financial Management',
    'Financial Markets', 'Marketing Management', 'Consumer Protection'
  ],
  'economics-11': [
    'Introduction to Statistics', 'Collection of Data', 'Organisation of Data',
    'Presentation of Data', 'Measures of Central Tendency', 'Measures of Dispersion',
    'Correlation', 'Index Numbers', 'Use of Statistical Tools',
    'Introduction to Microeconomics', "Consumer's Equilibrium", 'Demand',
    'Elasticity of Demand', 'Supply', 'Forms of Market and Price Determination'
  ],
  'economics-12': [
    'Introduction to Macroeconomics', 'National Income Accounting', 'Money and Banking',
    'Determination of Income and Employment', 'Government Budget and the Economy',
    'Balance of Payments', 'Indian Economy on the Eve of Independence',
    'Indian Economy 1950-1990', 'Economic Reforms Since 1991',
    'Human Capital Formation', 'Rural Development', 'Employment and Unemployment'
  ],

  // ----- Senior secondary: Arts -----
  'history-11': [
    'From the Beginning of Time', 'Writing and City Life',
    'An Empire Across Three Continents', 'The Central Islamic Lands', 'Nomadic Empires',
    'The Three Orders', 'Changing Cultural Traditions', 'Confrontation of Cultures',
    'The Industrial Revolution', 'Displacing Indigenous Peoples', 'Paths to Modernisation'
  ],
  'history-12': [
    'Bricks Beads and Bones', 'Kings Farmers and Towns', 'Kinship Caste and Class',
    'Thinkers Beliefs and Buildings', 'Through the Eyes of Travellers',
    'Bhakti-Sufi Traditions', 'An Imperial Capital Vijayanagara',
    'Kings and Chronicles: The Mughal Courts', 'Colonialism and the Countryside',
    'Rebels and the Raj', 'Mahatma Gandhi and the Nationalist Movement',
    'Framing the Constitution'
  ],
  'geography-11': [
    'Geography as a Discipline', 'The Origin and Evolution of the Earth', 'Interior of the Earth',
    'Distribution of Oceans and Continents', 'Geomorphic Processes',
    'Landforms and their Evolution', 'Composition and Structure of Atmosphere',
    'Solar Radiation Heat Balance and Temperature',
    'Atmospheric Circulation and Weather Systems', 'Water in the Atmosphere',
    'World Climate and Climate Change', 'Water Oceans', 'Movements of Ocean Water',
    'Life on the Earth', 'Biodiversity and Conservation',
    'Practical: Introduction to Maps', 'Practical: Map Scale',
    'Practical: Latitude Longitude and Time', 'Practical: Map Projections',
    'Practical: Topographical Maps'
  ],
  'geography-12': [
    'Human Geography: Nature and Scope', 'The World Population',
    'Population Composition', 'Human Development', 'Primary Activities',
    'Secondary Activities', 'Tertiary and Quaternary Activities',
    'Transport and Communication', 'International Trade', 'Human Settlements',
    'Practical: Data Its Source and Compilation', 'Practical: Data Processing',
    'Practical: Graphical Representation of Data',
    'Practical: Use of Computer in Data Processing and Mapping',
    'Practical: Field Surveys', 'Practical: Spatial Information Technology'
  ],
  'political-11': [
    'Constitution: Why and How', 'Rights in the Indian Constitution',
    'Election and Representation', 'Executive', 'Legislature', 'Judiciary',
    'Federalism', 'Local Governments', 'Constitution as a Living Document',
    'Philosophy of the Constitution',
    'Political Theory: An Introduction', 'Freedom', 'Equality', 'Social Justice', 'Rights',
    'Citizenship', 'Nationalism', 'Secularism', 'Peace', 'Development'
  ],
  'political-12': [
    'The Cold War Era', 'The End of Bipolarity', 'US Hegemony in World Politics',
    'Alternative Centres of Power', 'Contemporary South Asia', 'International Organisations',
    'Security in the Contemporary World', 'Environment and Natural Resources',
    'Globalisation',
    'Challenges of Nation Building', 'Era of One-Party Dominance',
    'Politics of Planned Development', "India's External Relations",
    'Challenges to and Restoration of the Congress System',
    'The Crisis of Democratic Order', 'Regional Aspirations',
    'Recent Developments in Indian Politics'
  ],
  'sociology-11': [
    'Sociology and Society', 'Terms Concepts and their Use in Sociology',
    'Understanding Social Institutions', 'Culture and Socialisation',
    'Doing Sociology: Research Methods'
  ],
  'sociology-12': [
    'Introducing Indian Society', 'The Demographic Structure of Indian Society',
    'Social Institutions: Continuity and Change', 'The Market as a Social Institution',
    'Patterns of Social Inequality and Exclusion', 'The Challenges of Cultural Diversity',
    'Structural Change', 'Cultural Change', 'Change and Development in Rural Society',
    'Change and Development in Industrial Society', 'Social Movements',
    'Globalisation and Social Change'
  ],
  'psychology-11': [
    'What is Psychology', 'Methods of Enquiry in Psychology', 'The Bases of Human Behaviour',
    'Human Development', 'Sensory Attentional and Perceptual Processes', 'Learning',
    'Human Memory', 'Thinking', 'Motivation and Emotion'
  ],
  'psychology-12': [
    'Variations in Psychological Attributes', 'Self and Personality',
    'Meeting Life Challenges', 'Psychological Disorders', 'Therapeutic Approaches',
    'Attitude and Social Cognition', 'Social Influence and Group Processes',
    'Psychology and Life', 'Developing Psychological Skills'
  ]
};

// ----- ICSE (Class 9-10) and ISC (Class 11-12): CISCE syllabus and prescribed books -----
// Selina Concise for Maths, Physics, Chemistry and Biology; Morning Star Total
// Geography and Total History and Civics; APC Understanding Computer
// Applications with BlueJ; C.B. Gupta Commercial Studies; Treasure Trove for
// English literature. ISC chapter names follow the CISCE ISC syllabus units.
const ICSE_CHAPTERS = {
  'english-9': [
    "Treasure Trove: The Heart of the Tree", "Treasure Trove: The Cold Within",
    "Treasure Trove: The Bangle Sellers", "Treasure Trove: After Blenheim",
    "Treasure Trove: Television", "Treasure Trove: Daffodils",
    "Treasure Trove: I Know Why the Caged Bird Sings", "Treasure Trove: The Patriot",
    "Treasure Trove: Abou Ben Adhem", "Treasure Trove: Nine Gold Medals",
    "Treasure Trove: Chief Seattle's Speech", "Treasure Trove: Old Man at the Bridge",
    "Treasure Trove: A Horse and Two Goats", "Treasure Trove: Hearts and Hands",
    "Treasure Trove: A Face in the Dark", "Treasure Trove: An Angel in Disguise",
    "Treasure Trove: The Little Match Girl", "Treasure Trove: The Blue Bead",
    "Treasure Trove: My Greatest Olympic Prize", "Treasure Trove: All Summer in a Day"
  ],
  'english-10': [
    "Treasure Trove: The Heart of the Tree", "Treasure Trove: The Cold Within",
    "Treasure Trove: The Bangle Sellers", "Treasure Trove: After Blenheim",
    "Treasure Trove: Television", "Treasure Trove: Daffodils",
    "Treasure Trove: I Know Why the Caged Bird Sings", "Treasure Trove: The Patriot",
    "Treasure Trove: Abou Ben Adhem", "Treasure Trove: Nine Gold Medals",
    "Treasure Trove: Chief Seattle's Speech", "Treasure Trove: Old Man at the Bridge",
    "Treasure Trove: A Horse and Two Goats", "Treasure Trove: Hearts and Hands",
    "Treasure Trove: A Face in the Dark", "Treasure Trove: An Angel in Disguise",
    "Treasure Trove: The Little Match Girl", "Treasure Trove: The Blue Bead",
    "Treasure Trove: My Greatest Olympic Prize", "Treasure Trove: All Summer in a Day",
    'Drama: Merchant of Venice'
  ],
  'maths-9': [
    'Rational and Irrational Numbers', 'Compound Interest Without Using Formula',
    'Compound Interest Using Formula', 'Expansions', 'Factorisation',
    'Simultaneous Linear Equations Including Problems', 'Indices Exponents', 'Logarithms',
    'Triangles', 'Isosceles Triangles', 'Inequalities',
    'Mid Point and Its Converse Including Intercept Theorem', 'Pythagoras Theorem',
    'Rectilinear Figures', 'Construction of Polygons', 'Area Theorems Proof and Use',
    'Circle', 'Statistics', 'Mean and Median', 'Area and Perimeter of Plane Figures',
    'Solids Surface Area and Volume of 3D Solids', 'Trigonometrical Ratios',
    'Trigonometrical Ratios of Standard Angles', 'Solution of Right Triangles',
    'Complementary Angles', 'Co-ordinate Geometry', 'Graphical Solution', 'Distance Formula'
  ],
  'maths-10': [
    'GST (Goods and Services Tax)', 'Banking (Recurring Deposit Account)', 'Shares and Dividend',
    'Linear Inequations (In one variable)', 'Quadratic Equations',
    'Solving (simple) Problems (Based on Quadratic Equations)',
    'Ratio and Proportion (Including Properties and Uses)', 'Remainder and Factor Theorems',
    'Matrices', 'Arithmetic Progression', 'Geometric Progression', 'Reflection',
    'Section Formula and Mid-Point Formula', 'Equation of a Line',
    'Similarity (With Applications to Maps and Models)', 'Loci (Locus and Its Constructions)',
    'Circles', 'Tangents and Intersecting Chords', 'Constructions (Circles)',
    'Cylinder Cone and Sphere', 'Trigonometrical Identities', 'Height and Distances',
    'Graphical Representation', 'Measure of Central Tendency (Mean Median Quartiles and Mode)',
    'Probability'
  ],
  'physics-9': [
    'Measurements and Experimentation', 'Motion in One Dimension', 'Laws of Motion',
    'Pressure in Fluids and Atmospheric Pressure',
    'Upthrust in Fluids and Archimedes Principle and Floatation', 'Heat and Energy',
    'Reflection of Light', 'Propagation of Sound Waves', 'Current Electricity', 'Magnetism'
  ],
  'physics-10': [
    'Force', 'Work Energy and Power', 'Machines', 'Refraction of Light at Plane Surfaces',
    'Refraction Through a Lens', 'Spectrum', 'Sound', 'Current Electricity',
    'Household Circuits', 'Electro Magnetism', 'Calorimetry', 'Radioactivity'
  ],
  'chemistry-9': [
    'The Language of Chemistry', 'Chemical Changes and Reactions', 'Water',
    'Atomic Structure and Chemical Bonding', 'The Periodic Table',
    'Study of the First Element - Hydrogen', 'Study of Gas Laws', 'Atmospheric Pollution',
    'Practical Work'
  ],
  'chemistry-10': [
    'Periodic Table Periodic Properties and Variations of Properties', 'Chemical Bonding',
    'Acids Bases and Salts', 'Analytical Chemistry', 'Mole Concept and Stoichiometry',
    'Electrolysis', 'Metallurgy', 'Study of Compounds - Hydrogen Chloride',
    'Study of Compounds - Ammonia', 'Study of Compounds - Nitric Acid',
    'Study of Compounds - Sulphuric Acid', 'Organic Chemistry', 'Practical Work'
  ],
  'biology-9': [
    'Introducing Biology', 'Cell: The Unit of Life', 'Tissues: Plant and Animal Tissues',
    'The Flower', 'Pollination and Fertilization', 'Seed Structure and Germination',
    'Respiration in Plants', 'Five Kingdom Classification',
    'Economic Importance of Bacteria and Fungi', 'Nutrition', 'Digestive System',
    'Skeleton - Movement and Locomotion', 'Skin - The Jack of all Trades',
    'The Respiratory System', 'Hygiene - A Key to Healthy Life',
    'Diseases: Cause and Control', 'Aids to Health', 'Health Organisations',
    'Waste Generation and Management'
  ],
  'biology-10': [
    'Cell: The Structural and Functional Unit of Life',
    'Structure of Chromosome Cell Cycle and Cell Division', 'Genetics: Some Basic Fundamentals',
    'Absorption by Roots: The Processes Involved', 'Transpiration', 'Photosynthesis',
    'Chemical Coordination in Plants', 'The Circulatory System', 'The Excretory System',
    'The Nervous System', 'Sense Organs', 'The Endocrine System', 'The Reproductive System',
    'Human Evolution', 'Population: The Increasing Numbers and Rising Problems',
    'Pollution: A Rising Environmental Problem'
  ],
  'history-civics-9': [
    'History: The Harappan Civilisation', 'History: The Vedic Period',
    'History: Jainism and Buddhism', 'History: The Mauryan Empire', 'History: The Sangam Age',
    'History: The Age of the Guptas', 'History: The Cholas',
    'History: The Delhi Sultanate', 'History: The Mughal Empire',
    'History: Composite Culture', 'History: The Renaissance', 'History: The Reformation',
    'History: The Industrial Revolution',
    'Civics: Our Constitution', 'Civics: Salient Features of the Constitution I',
    'Civics: Salient Features of the Constitution II', 'Civics: Elections',
    'Civics: Local Self-Government - Rural', 'Civics: Local Self-Government - Urban'
  ],
  'history-civics-10': [
    'History: The First War of Independence 1857', 'History: Growth of Nationalism',
    'History: First Phase of the Indian National Movement',
    'History: Second Phase of the Indian National Movement', 'History: The Muslim League',
    'History: Mahatma Gandhi and the National Movement',
    'History: The Quit India Movement', 'History: Forward Bloc and the INA',
    'History: Independence and Partition of India', 'History: The First World War',
    'History: Rise of Dictatorships', 'History: The Second World War',
    'History: United Nations', 'History: Major Agencies of the United Nations',
    'History: Non-Aligned Movement',
    'Civics: The Union Parliament I', 'Civics: The Union Parliament II',
    'Civics: The President and the Vice-President',
    'Civics: Prime Minister and Council of Ministers', 'Civics: The Supreme Court',
    'Civics: The High Courts and Subordinate Courts'
  ],
  'geography-9': [
    'Earth as a Planet', 'Geographic Grid: Latitudes and Longitudes', 'Rotation and Revolution',
    "Earth's Structure", 'Landforms of the Earth', 'Rocks', 'Volcanoes', 'Earthquakes',
    'Weathering', 'Denudation', 'Hydrosphere', 'Composition and Structure of the Atmosphere',
    'Insolation', 'Atmospheric Pressure and Winds', 'Humidity', 'Pollution',
    'Sources of Pollution', 'Effects of Pollution', 'Preventive Measures',
    'Natural Regions of the World'
  ],
  'geography-10': [
    'Interpretation of Topographical Maps', 'Contours', 'Scales and Direction',
    'Map Reading and Interpretation', 'Map of India', 'Climate', 'Soil Resources',
    'Natural Vegetation', 'Water Resources', 'Mineral Resources',
    'Conventional Sources of Energy', 'Non-Conventional Sources of Energy',
    'Agriculture I', 'Agriculture II: Food Crops', 'Agriculture III: Cash Crops (1)',
    'Agriculture IV: Cash Crops (2)', 'Manufacturing Industries (Agro-Based)',
    'Mineral Based Industry', 'Transport',
    'Waste Management I: Impact of Waste Accumulation',
    'Waste Management II: Safe Disposal of Waste'
  ],
  'computer-applications-9': [
    'Principles of Object Oriented Programming', 'Introduction to Java',
    'Elementary Concept of Object and Classes', 'Values and Data Types', 'Operators in Java',
    'Input in Java', 'Mathematical Library Methods', 'Conditional Statements in Java',
    'Iterative Constructs in Java', 'Nested for Loops'
  ],
  'computer-applications-10': [
    'Revision of Class IX Syllabus', 'Library Classes', 'Arrays', 'String Handling',
    'User Defined Methods', 'Class as the Basis of All Computation', 'Constructors',
    'Encapsulation and Inheritance'
  ],
  'commercial-studies-9': [
    'Commercial Activities', 'Important Departments of a Commercial Organisation',
    'Communication in Commercial Organisations', 'Introduction to Accounting and Bookkeeping',
    'Banking', 'Trade',
    'Social Responsibility of Commercial Organisations towards the Environment'
  ],
  // The 15 chapters of the ICSE Class 10 Commercial Studies book, in book order.
  'commercial-studies-10': [
    'Stakeholders in Commercial Organisations', 'Marketing and Sales',
    'Advertising and Sales Promotion', 'Consumer Protection', 'E-commerce',
    'Capital and Revenue Expenditure / Income',
    'Final Accounts of Sole Proprietorship', 'Fundamental Concepts of Cost', 'Budgeting',
    'Sources of Finance', 'Recruitment Selection and Training',
    'Industrial Relations Trade Unions and Social Security', 'Logistics and Insurance',
    'Banking', 'Government Initiatives in Environment Protection'
  ],

  // ----- ISC Class 11-12 -----
  'english-11': [
    'PRISM: Short Stories', 'RHAPSODY: Poems', 'Macbeth: Acts I and II',
    'English Language: Composition and Comprehension', 'English Language: Grammar'
  ],
  'english-12': [
    'PRISM: Short Stories', 'RHAPSODY: Poems', 'Macbeth: Acts III to V',
    'English Language: Composition and Comprehension', 'English Language: Grammar'
  ],
  'physics-11': [
    'Physical World and Measurement', 'Kinematics: Motion in a Straight Line',
    'Motion in a Plane', 'Laws of Motion', 'Work Energy and Power',
    'Motion of System of Particles and Rigid Body', 'Gravitation',
    'Mechanical Properties of Solids', 'Mechanical Properties of Fluids',
    'Thermal Properties of Matter', 'Thermodynamics', 'Kinetic Theory of Gases',
    'Oscillations', 'Waves'
  ],
  'physics-12': [
    'Electric Charges and Fields', 'Electrostatic Potential and Capacitance',
    'Current Electricity', 'Moving Charges and Magnetism', 'Magnetism and Matter',
    'Electromagnetic Induction', 'Alternating Current', 'Electromagnetic Waves',
    'Ray Optics and Optical Instruments', 'Wave Optics',
    'Dual Nature of Radiation and Matter', 'Atoms and Nuclei', 'Semiconductor Electronics'
  ],
  'chemistry-11': [
    'Some Basic Concepts of Chemistry', 'Structure of Atom',
    'Classification of Elements and Periodicity in Properties',
    'Chemical Bonding and Molecular Structure', 'States of Matter', 'Thermodynamics',
    'Equilibrium', 'Redox Reactions', 'Hydrogen', 'The s-Block Elements',
    'Some p-Block Elements', 'Organic Chemistry: Some Basic Principles and Techniques',
    'Hydrocarbons', 'Environmental Chemistry'
  ],
  'chemistry-12': [
    'Solid State', 'Solutions', 'Electrochemistry', 'Chemical Kinetics', 'Surface Chemistry',
    'General Principles and Processes of Isolation of Elements', 'The p-Block Elements',
    'The d- and f-Block Elements', 'Coordination Compounds', 'Haloalkanes and Haloarenes',
    'Alcohols Phenols and Ethers', 'Aldehydes Ketones and Carboxylic Acids',
    'Organic Compounds Containing Nitrogen', 'Biomolecules', 'Polymers',
    'Chemistry in Everyday Life'
  ],
  'maths-11': [
    'Sets', 'Relations and Functions', 'Trigonometric Functions',
    'Principle of Mathematical Induction', 'Complex Numbers and Quadratic Equations',
    'Linear Inequalities', 'Permutations and Combinations', 'Binomial Theorem',
    'Sequences and Series', 'Matrices', 'Determinants', 'Straight Lines', 'Conic Sections',
    'Introduction to Three Dimensional Geometry', 'Limits and Derivatives',
    'Mathematical Reasoning', 'Statistics', 'Probability'
  ],
  'maths-12': [
    'Relations and Functions', 'Inverse Trigonometric Functions', 'Matrices', 'Determinants',
    'Continuity and Differentiability', 'Application of Derivatives', 'Integrals',
    'Application of Integrals', 'Differential Equations', 'Vector Algebra',
    'Three Dimensional Geometry', 'Linear Programming', 'Probability'
  ],
  'cs-11': [
    'Computer Fundamentals', 'Number Systems', 'Boolean Algebra and Logic Gates',
    'Computer Hardware', 'Software and Operating System', 'Problem Solving and Algorithms',
    'Introduction to Java', 'Java Fundamentals', 'Input and Output in Java',
    'Control Statements', 'Loops', 'Methods', 'Arrays', 'Strings',
    'Object Oriented Programming', 'Constructors and Inheritance', 'Recursion'
  ],
  'cs-12': [
    'Objects and Classes', 'Inheritance and Polymorphism', 'Recursion',
    'Data Structures: Stacks', 'Data Structures: Queues', 'Linked Lists', 'Binary Trees',
    'File Handling in Java', 'Java Library Classes', 'String Handling',
    'Exception Handling', 'Database Concepts and SQL', 'Computer Networks',
    'Boolean Algebra and Logic Gates'
  ],
  'accounts-11': [
    'Introduction to Accounting', 'Theory Base of Accounting',
    'Recording of Transactions I', 'Recording of Transactions II',
    'Bank Reconciliation Statement', 'Trial Balance and Rectification of Errors',
    'Depreciation Provisions and Reserves', 'Bills of Exchange',
    'Financial Statements of Sole Proprietorship', 'Accounts from Incomplete Records',
    'Accounting for Not-for-Profit Organisations'
  ],
  'accounts-12': [
    'Accounting for Partnership Firms: Fundamentals',
    'Reconstitution of Partnership: Admission of a Partner',
    'Reconstitution of Partnership: Retirement and Death of a Partner',
    'Dissolution of Partnership Firm', 'Accounting for Share Capital',
    'Issue and Redemption of Debentures', 'Financial Statements of a Company',
    'Analysis of Financial Statements', 'Cash Flow Statement'
  ],
  'commerce-11': [
    'Introduction to Commerce', 'Business Environment',
    'Business Enterprises and Forms of Organisation', 'Business Services',
    'Emerging Modes of Business', 'Social Responsibility and Business Ethics',
    'Sources of Business Finance', 'Small Business and Entrepreneurship',
    'Internal Trade', 'International Trade', 'Consumer Protection'
  ],
  'commerce-12': [
    'Business and Its Environment', 'Management: Meaning and Significance',
    'Principles of Management', 'Planning', 'Organising', 'Staffing', 'Directing',
    'Controlling', 'Financial Management', 'Financial Markets', 'Marketing Management',
    'Consumer Protection'
  ],
  'economics-11': [
    'Introduction to Microeconomics', "Consumer's Equilibrium", 'Demand',
    'Elasticity of Demand', 'Supply and Elasticity of Supply',
    'Forms of Market and Price Determination', 'Introduction to Statistics',
    'Collection of Data', 'Organisation of Data', 'Presentation of Data',
    'Measures of Central Tendency', 'Measures of Dispersion', 'Correlation',
    'Index Numbers'
  ],
  'economics-12': [
    'National Income and Related Aggregates', 'Money and Banking',
    'Determination of Income and Employment', 'Government Budget and the Economy',
    'Balance of Payments', 'Indian Economy on the Eve of Independence',
    'Indian Economy 1950-1990', 'Economic Reforms since 1991', 'Poverty',
    'Human Capital Formation', 'Rural Development', 'Employment and Unemployment',
    'Infrastructure', 'Environment and Sustainable Development'
  ],
  'history-11': [
    'The Harappan Civilisation', 'The Vedic Age', 'Jainism and Buddhism',
    'The Mauryan Empire', 'The Age of the Guptas', 'The Cholas', 'The Delhi Sultanate',
    'The Mughal Empire', 'The Renaissance', 'The Reformation',
    'The Industrial Revolution', 'Rise of Nationalism in Europe'
  ],
  'history-12': [
    'Growth of Nationalism in India', 'First Phase of the Indian National Movement',
    'Second Phase of the Indian National Movement', 'Mahatma Gandhi and the National Movement',
    'The Quit India Movement', 'Independence and Partition of India', 'The First World War',
    'Rise of Dictatorships', 'The Second World War', 'United Nations',
    'Non-Aligned Movement', 'Post-Colonial India'
  ]
};

// ----- West Bengal Board Class 9-10: WBBSE prescribed books -----
const WB_CHAPTERS = {
  'maths-9': [
    'Real Numbers', 'Laws of Indices', 'Graph', 'Co-ordinate Geometry: Distance Formula',
    'Linear Simultaneous Equations', 'Properties of Parallelogram', 'Polynomial',
    'Factorisation', 'Transversal and Mid-Point Theorems', 'Profit and Loss', 'Statistics',
    'Theorems on Area', 'Construction of a Parallelogram Equal in Area to a Triangle',
    'Construction of a Triangle Equal in Area to a Quadrilateral',
    'Area and Perimeter of Triangle and Quadrilateral', 'Circumference of Circle',
    'Theorems on Concurrence', 'Area of Circle',
    'Co-ordinate Geometry: Internal and External Division of a Line Segment',
    'Co-ordinate Geometry: Area of Triangular Region', 'Logarithm', 'Set Theory',
    'Probability Theory'
  ],
  'maths-10': [
    'Quadratic Equations with One Variable', 'Simple Interest', 'Theorems related to Circle',
    'Rectangular Parallelopiped or Cuboid', 'Ratio and Proportion',
    'Compound Interest and Uniform Rate of Increase or Decrease',
    'Theorems related to Angles in a Circle', 'Right Circular Cylinder', 'Quadratic Surd',
    'Theorems related to Cyclic Quadrilateral',
    'Construction of Circumcircle and Incircle', 'Sphere', 'Variation',
    'Partnership Business', 'Theorems related to Tangent to a Circle',
    'Right Circular Cone', 'Construction of Tangent to a Circle', 'Similarity',
    'Real Life Problems related to Solid Objects',
    'Trigonometry: Concept of Measurement of Angle',
    'Determination of Mean Proportional', 'Pythagoras Theorem',
    'Trigonometric Ratios and Identities', 'Trigonometric Ratios of Complementary Angle',
    'Application of Trigonometry: Heights and Distances',
    'Statistics: Mean Median Ogive Mode'
  ],
  'physical-science-9': [
    'Measurement', 'Force and Motion', 'Matter: Structure and Properties',
    'Matter: Atomic Structure and Chemical Properties',
    'Energy in Action: Work Power and Energy', 'Heat', 'Sound'
  ],
  'physical-science-10': [
    'Concerns about Our Environment', 'Behaviour of Gases', 'Chemical Calculations',
    'Periodic Table and Periodicity of the Properties of Elements',
    'Ionic and Covalent Bonding', 'Electricity and Chemical Reactions',
    'Inorganic Chemistry in the Laboratory and in Industry', 'Metallurgy',
    'Organic Chemistry', 'Thermal Phenomena', 'Light', 'Current Electricity',
    'Atomic Nucleus'
  ],
  'life-science-9': [
    'Life and its Diversity', 'Levels of Organization of Life',
    'Physiological Processes of Life', 'Biology and Human Welfare',
    'Environment and its Resources'
  ],
  'life-science-10': [
    'Control and Coordination in Living Organisms', 'Continuity of Life',
    'Heredity and Some Common Genetic Diseases', 'Evolution and Adaptation',
    'Environment its Resources and their Conservation'
  ],
  'history-9': [
    'Some Aspects of the French Revolution',
    'Revolutionary Ideals Napoleonic Empire and the Idea of Nationalism',
    'Europe in the 19th Century: Conflict of Monarchical and Nationalist Ideas',
    'Industrial Revolution Colonialism and Imperialism',
    'Europe in the Twentieth Century',
    'The Second World War and its Aftermath',
    'The League of Nations and the United Nations Organisation'
  ],
  'history-10': [
    'Ideas of History', 'Reform: Characteristics and Observations',
    'Resistance and Rebellion: Characteristics and Analyses',
    'Early Stages of Collective Action: Characteristics and Analyses',
    'Alternative Ideas and Initiatives (Mid-19th Century to Early 20th Century)',
    'Peasant Working Class and Left Movements in 20th Century India',
    'Movements Organised by Women Students and Marginal People in 20th Century India',
    'Post-Colonial India: Second Half of the 20th Century (1947-1964)'
  ],
  'geography-9': [
    'Earth as a Planet', 'Movements of the Earth',
    "Determination of Location of a Place on the Earth's Surface",
    'Geomorphic Processes and Landforms of the Earth', 'Weathering',
    'Hazards and Disasters', 'Resources of India', 'West Bengal', 'Maps and Scale'
  ],
  'geography-10': [
    'Exogenetic Processes and Resultant Landforms', 'Atmosphere', 'Hydrosphere',
    'Waste Management', 'India: Physical Environment', 'India: Economic Environment',
    'Satellite Imagery and Topographical Map'
  ]
};

// Bihar Board prescribes its own books. Its Class 10 Science and Maths add a
// few chapters that the NCERT book no longer has.
const BIHAR_CHAPTERS = {
  'maths-10': [
    'Real Numbers', 'Polynomials', 'Pair of Linear Equations in Two Variables',
    'Quadratic Equations', 'Arithmetic Progressions', 'Triangles', 'Coordinate Geometry',
    'Introduction to Trigonometry', 'Some Applications of Trigonometry', 'Circles',
    'Constructions', 'Areas Related to Circles', 'Surface Areas and Volumes', 'Statistics',
    'Probability'
  ],
  'science-10': [
    'Chemical Reactions and Equations', 'Acids Bases and Salts', 'Metals and Non-metals',
    'Carbon and its Compounds', 'Periodic Classification of Elements', 'Life Processes',
    'Control and Coordination', 'How do Organisms Reproduce', 'Heredity and Evolution',
    'Light: Reflection and Refraction', 'The Human Eye and the Colourful World',
    'Electricity', 'Magnetic Effects of Electric Current', 'Sources of Energy',
    'Our Environment', 'Management of Natural Resources'
  ]
};

// Subject keys for each class, in the order the student sees them.
const LOWER = ['hindi', 'english', 'maths', 'science', 'sst', 'sanskrit', 'computer'];
const NINE = ['hindi', 'english', 'maths', 'science', 'sst', 'sanskrit', 'it'];

const PLAN = {
  6: LOWER,
  7: LOWER,
  8: LOWER,
  9: NINE,
  10: NINE,
  11: {
    Science: ['physics', 'chemistry', 'maths', 'biology', 'english', 'hindi', 'cs', 'pe'],
    Commerce: ['accountancy', 'business', 'economics', 'maths', 'english', 'hindi'],
    Arts: ['history', 'geography', 'political', 'economics', 'sociology', 'psychology', 'hindi', 'english']
  },
  12: {
    Science: ['physics', 'chemistry', 'maths', 'biology', 'english', 'hindi', 'cs', 'pe'],
    Commerce: ['accountancy', 'business', 'economics', 'maths', 'english', 'hindi'],
    Arts: ['history', 'geography', 'political', 'economics', 'sociology', 'psychology', 'hindi', 'english']
  }
};

// ICSE Class 9-10 subjects, and ISC Class 11-12 subjects in three streams.
const ICSE_PLAN = {
  9: ['english', 'maths', 'physics', 'chemistry', 'biology', 'history-civics', 'geography', 'computer-applications', 'commercial-studies'],
  10: ['english', 'maths', 'physics', 'chemistry', 'biology', 'history-civics', 'geography', 'computer-applications', 'commercial-studies'],
  11: {
    Science: ['physics', 'chemistry', 'maths', 'biology', 'cs', 'english'],
    Commerce: ['accounts', 'commerce', 'economics', 'maths', 'english'],
    Arts: ['history', 'political', 'geography', 'psychology', 'sociology', 'economics', 'english']
  },
  12: {
    Science: ['physics', 'chemistry', 'maths', 'biology', 'cs', 'english'],
    Commerce: ['accounts', 'commerce', 'economics', 'maths', 'english'],
    Arts: ['history', 'political', 'geography', 'psychology', 'sociology', 'economics', 'english']
  }
};

// UP Board and MP Board prescribe NCERT books for Class 9-10.
const STATE_PLAN = {
  9: ['hindi', 'english', 'maths', 'science', 'sst', 'computer'],
  10: ['hindi', 'english', 'maths', 'science', 'sst', 'computer']
};

// West Bengal Board subjects for Class 9-10.
const WB_PLAN = {
  9: ['maths', 'physical-science', 'life-science', 'history', 'geography'],
  10: ['maths', 'physical-science', 'life-science', 'history', 'geography']
};

const BOARD_PLANS = {
  CBSE: PLAN, ICSE: ICSE_PLAN, UP: STATE_PLAN, BIHAR: STATE_PLAN, MP: STATE_PLAN, WB: WB_PLAN
};

const NAMES = {
  hindi: 'Hindi', english: 'English', maths: 'Maths', science: 'Science',
  sst: 'Social Science', sanskrit: 'Sanskrit', computer: 'Computer', it: 'IT',
  physics: 'Physics', chemistry: 'Chemistry', biology: 'Biology', cs: 'Computer Science',
  pe: 'Physical Education', accountancy: 'Accountancy', business: 'Business Studies',
  economics: 'Economics', history: 'History', geography: 'Geography',
  political: 'Political Science', sociology: 'Sociology', psychology: 'Psychology',
  'history-civics': 'History & Civics', 'computer-applications': 'Computer Applications',
  'commercial-studies': 'Commercial Studies', 'physical-science': 'Physical Science',
  'life-science': 'Life Science', accounts: 'Accounts', commerce: 'Commerce'
};

const SLUGS = {
  maths: 'maths', science: 'science', sst: 'social-science', computer: 'computer',
  it: 'it', cs: 'computer-science', pe: 'physical-education', business: 'business-studies',
  political: 'political-science', english: 'english', hindi: 'hindi', sanskrit: 'sanskrit',
  physics: 'physics', chemistry: 'chemistry', biology: 'biology', accountancy: 'accountancy',
  economics: 'economics', history: 'history', geography: 'geography', sociology: 'sociology',
  psychology: 'psychology', 'history-civics': 'history-civics',
  'computer-applications': 'computer-applications', 'commercial-studies': 'commercial-studies',
  'physical-science': 'physical-science', 'life-science': 'life-science',
  accounts: 'accounts', commerce: 'commerce'
};

const DESCRIPTIONS = {
  maths: 'Step-by-step maths notes with formulas, solved sums and practice questions.',
  science: 'Science notes with definitions, diagrams, experiments and examples.',
  english: 'Reading, grammar and writing notes with model answers.',
  hindi: 'गद्य, पद्य, व्याकरण और लेखन के सरल नोट्स।',
  sst: 'History, geography, civics and economics notes with key points and maps.',
  sanskrit: 'संस्कृत पाठ, व्याकरण, अनुवाद और अभ्यास।',
  computer: 'Computer basics, office tools, coding and cyber safety notes.',
  it: 'IT skills, documents, spreadsheets, databases and digital safety.',
  physics: 'Physics notes with formulas, derivations and numericals.',
  chemistry: 'Chemistry notes with reactions, equations and solved questions.',
  biology: 'Biology notes with labelled diagrams and processes.',
  cs: 'Computer science notes with Python programs, SQL and networks.',
  pe: 'Physical education notes with rules, fitness and training methods.',
  accountancy: 'Accounting notes with formats, journal entries and adjustments.',
  business: 'Business studies notes with definitions, features and examples.',
  economics: 'Economics notes with graphs, definitions and model answers.',
  history: 'History notes with timelines, causes and key terms.',
  geography: 'Geography notes with maps, climate and resources.',
  political: 'Political science notes with definitions and Indian examples.',
  sociology: 'Sociology notes with concepts and Indian society examples.',
  psychology: 'Psychology notes with theories and simple examples.',
  'history-civics': 'History and civics notes with timelines, causes and civics answers.',
  'computer-applications': 'Computer applications notes with Java programs and theory.',
  'commercial-studies': 'Commercial studies notes with definitions, formats and case examples.',
  'physical-science': 'Physical science notes with formulas, reactions and diagrams.',
  'life-science': 'Life science notes with diagrams and processes.',
  accounts: 'Accounts notes with formats, journal entries and solved sums.',
  commerce: 'Commerce notes with definitions, features and examples.'
};

export const CURRICULUM_VERSION = '2026-12-cbse-v8';

// Chapter lists that differ from the NCERT list. A board without an entry for a
// subject uses the NCERT list, which is what UP and MP prescribe.
const BOARD_CHAPTERS = {
  ICSE: ICSE_CHAPTERS,
  BIHAR: BIHAR_CHAPTERS,
  WB: WB_CHAPTERS
};

export function buildCurriculum() {
  const rows = [];
  for (const board of BOARDS) {
    const plan = BOARD_PLANS[board.code] || PLAN;
    const ownChapters = BOARD_CHAPTERS[board.code] || {};
    for (const cls of board.classes) {
      const classPlan = plan[cls];
      if (!classPlan) continue;
      // Classes 6 to 10 have one flat subject list. Classes 11 and 12 have streams.
      const groups = Array.isArray(classPlan)
        ? [['', classPlan]]
        : Object.entries(classPlan).map(([stream, keys]) => [`${stream.toLowerCase()}-`, keys]);
      const streams = Array.isArray(classPlan) ? [''] : Object.keys(classPlan);
      let position = 0;

      groups.forEach(([prefix, keys], index) => {
        const stream = streams[index];
        for (const key of keys) {
          const chapters = ownChapters[`${key}-${cls}`] || CHAPTERS[`${key}-${cls}`];
          if (!chapters || chapters.length === 0) continue;
          const name = NAMES[key];
          rows.push({
            board: board.code,
            cls,
            stream,
            position: position++,
            name,
            slug: prefix + SLUGS[key],
            description: DESCRIPTIONS[key] || `Class ${cls} ${name} notes.`,
            chapters: chapters.map((title) => ({
              title,
              summary: `${title} - simple notes, solved examples and practice questions for Class ${cls} ${name}.`
            }))
          });
        }
      });
    }
  }
  return rows;
}

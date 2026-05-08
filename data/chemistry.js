const CHEMISTRY_PUZZLES = [
  {
    question: "Diamond is the hardest natural material on Earth. Pencil graphite is soft enough to leave marks on paper. What element are both made entirely from?",
    answer: "carbon",
    acceptedAnswers: ["carbon", "c"],
    type: "text",
    hints: [
      "Both are pure forms of the same element, just arranged differently at the atomic level",
      "This element is the backbone of all organic chemistry and every living thing on Earth",
      "Its atomic number is 6 and its symbol on the periodic table is C"
    ],
    explanation: "Diamond and graphite are allotropes of carbon — the same atoms arranged in different crystal structures. In diamond, each carbon bonds to four neighbours in a rigid 3D lattice; in graphite, atoms form slippery flat sheets that slide easily, leaving marks as you write.",
    difficulty: "beginner"
  },
  {
    question: "Lemon juice, vinegar, and coffee all have one thing in common beyond their taste. What does their sour flavour tell you about their chemical nature?",
    answer: "acidic",
    acceptedAnswers: ["acidic", "they are acidic", "acid", "they're acidic", "they are acids", "they're acids"],
    type: "text",
    hints: [
      "Their sour taste is a sensory signal your tongue evolved to detect",
      "All three have a pH below 7",
      "In solution, they all release hydrogen ions (H⁺)"
    ],
    explanation: "Sour taste is caused by acids — substances that donate hydrogen ions (H⁺) in solution. Lemon juice contains citric acid, vinegar contains acetic acid, and coffee contains several organic acids. Your sour taste receptors likely evolved as a warning system to detect potentially spoiled or toxic substances.",
    difficulty: "beginner"
  },
  {
    question: "When you drop an antacid tablet into a glass of water it fizzes energetically. What gas is being produced to create those bubbles?",
    answer: "carbon dioxide",
    acceptedAnswers: ["carbon dioxide", "co2", "CO2", "carbon dioxide gas", "co₂"],
    type: "text",
    hints: [
      "Antacids contain a base that reacts with an acid",
      "This is the same gas that makes fizzy drinks bubbly and that you exhale with every breath",
      "The same reaction happens when you mix baking soda and vinegar"
    ],
    explanation: "Antacid tablets contain bases like sodium bicarbonate or calcium carbonate that react with acids — either in the tablet itself or with stomach acid — producing carbon dioxide gas. This is a classic acid-base neutralisation reaction, the same chemistry behind a baking soda-and-vinegar volcano.",
    difficulty: "easy"
  },
  {
    question: "This metal is one of only two elements that are liquid at room temperature. It was used in old thermometers and is still found in some blood pressure gauges. What is it?",
    answer: "mercury",
    acceptedAnswers: ["mercury", "hg", "quicksilver"],
    type: "text",
    hints: [
      "Its chemical symbol is Hg, from the Latin 'hydrargyrum' meaning liquid silver",
      "It has an unusually low melting point of −39°C for a metal",
      "It is highly toxic to the nervous system, which is why it has been removed from most thermometers"
    ],
    explanation: "Mercury is liquid at room temperature because relativistic effects on its electrons weaken the metallic bonds that normally hold metals rigid. It has been largely phased out of consumer products due to its severe neurotoxicity — chronic mercury exposure causes tremors, memory loss, and personality changes, a condition once called 'mad hatter's disease'.",
    difficulty: "easy"
  },
  {
    question: "Water (H₂O) boils at 100°C. A similar-sized molecule, hydrogen sulphide (H₂S), boils at −60°C. Why does water have such a dramatically higher boiling point?",
    answer: "hydrogen bonding",
    acceptedAnswers: ["hydrogen bonding", "hydrogen bonds", "h-bonding", "hydrogen bond"],
    type: "text",
    hints: [
      "Oxygen is highly electronegative — it pulls electron density strongly toward itself",
      "This creates a partial negative charge on oxygen and partial positive charges on the hydrogen atoms",
      "This allows water molecules to attract each other with unusual strength — a specific type of intermolecular force"
    ],
    explanation: "Oxygen's high electronegativity creates partial charges across the water molecule, enabling unusually strong hydrogen bonds between molecules. These bonds require significant energy to break, giving water a boiling point 160°C higher than H₂S. Hydrogen bonding is also why ice floats, why water has such high surface tension, and why life as we know it is possible.",
    difficulty: "medium"
  },
  {
    question: "A chemist needs to add exactly 25.00 mL of acid to a solution, stopping the moment a colour-indicator changes. Which piece of lab glassware is designed precisely for this — not a beaker, not a measuring cylinder?",
    answer: "burette",
    acceptedAnswers: ["burette", "buret", "a burette", "a buret"],
    type: "text",
    hints: [
      "Beakers are the least precise — they have very rough markings and are mainly for holding or heating liquids",
      "Measuring cylinders are better, but still only accurate to about ±0.5 mL",
      "This piece of equipment has a stopcock tap at the bottom and can measure volumes to ±0.05 mL"
    ],
    explanation: "A burette allows measurements to ±0.05 mL, making it far more precise than a beaker or measuring cylinder. It is the essential tool for titrations — where a reagent is added dropwise until the reaction reaches its endpoint, signalled by a colour change. The stopcock allows single-drop control near the endpoint.",
    difficulty: "medium"
  },
  {
    question: "An acid spills on a lab bench. Your instructor tells you to neutralise it with baking soda (sodium bicarbonate). The two substances react to form a salt, water, and a gas. What type of substance is baking soda?",
    answer: "base",
    acceptedAnswers: ["base", "a base", "basic", "alkaline", "an alkali", "alkali", "it is a base", "it's a base"],
    type: "text",
    hints: [
      "It has a pH of about 8.3 — above the neutral point of 7",
      "It is the chemical opposite of an acid on the pH scale",
      "The gas produced when it meets an acid is carbon dioxide — which also explains why it makes baked goods rise"
    ],
    explanation: "Sodium bicarbonate is a mild base. When it meets an acid, a neutralisation reaction occurs: the base accepts hydrogen ions from the acid, producing a salt, water, and carbon dioxide gas. This same reaction is why baking soda leavens bread — it reacts with acidic ingredients like buttermilk or lemon juice to release CO₂ bubbles.",
    difficulty: "medium"
  },
  {
    question: "Sodium metal explodes violently when dropped in water. Chlorine gas is a toxic, choking chemical weapon used in World War One. Yet sodium chloride — table salt — is completely safe to eat. How can combining two dangerous substances produce something harmless?",
    answer: "ionic compound",
    acceptedAnswers: ["ionic compound", "it forms an ionic compound", "ionic bond", "ionic bonding", "compound", "they form a compound", "ionic", "chemical bonding changes properties"],
    type: "text",
    hints: [
      "Sodium donates one electron to chlorine during the reaction",
      "The resulting oppositely-charged ions arrange themselves into a stable crystal lattice",
      "The properties of compounds are always completely different from the properties of the individual elements that formed them"
    ],
    explanation: "When sodium and chlorine react, sodium donates an electron to chlorine, forming Na⁺ and Cl⁻ ions. These ions arrange into a stable crystal lattice held together by ionic bonds. The resulting compound has entirely different properties from either element — this principle, that compounds differ radically from their constituent elements, is one of chemistry's most fundamental ideas.",
    difficulty: "medium"
  },
  {
    question: "A candle flame converts wax and oxygen into carbon dioxide and water. If you carefully weighed everything before and after — including all the gases — the total mass would be identical. What law of chemistry does this demonstrate?",
    answer: "conservation of mass",
    acceptedAnswers: ["conservation of mass", "law of conservation of mass", "mass conservation", "matter is conserved", "matter cannot be created or destroyed", "the law of conservation of mass"],
    type: "text",
    hints: [
      "Antoine Lavoisier established this law in France in the 1770s, largely by carefully weighing sealed reactions",
      "It is the reason every chemical equation must be 'balanced' — the same number of atoms on each side",
      "Matter is not created or destroyed in a chemical reaction — only rearranged into new molecules"
    ],
    explanation: "The Law of Conservation of Mass, established by Lavoisier, states that matter cannot be created or destroyed in a chemical reaction — only reorganised into different molecules. This is why balanced chemical equations have equal numbers of each type of atom on both sides, and why early chemists who did not account for gas produced apparently gained or lost mass inexplicably.",
    difficulty: "hard"
  },
  {
    question: "In the 1950s, the drug thalidomide was prescribed to pregnant women as a sedative. One mirror-image version of the molecule was safe; the other caused devastating birth defects. What is the term for molecules that are non-superimposable mirror images of each other?",
    answer: "enantiomers",
    acceptedAnswers: ["enantiomers", "enantiomer", "chiral molecules", "chirality", "chiral", "optical isomers", "stereoisomers"],
    type: "text",
    hints: [
      "Think of your left and right hands — identical but impossible to superimpose on each other",
      "The word 'chiral' comes from the Greek word for 'hand'",
      "These two mirror-image molecules have identical atoms with identical connections but can have completely different effects in the human body"
    ],
    explanation: "Enantiomers are mirror-image molecules that cannot be superimposed on each other — like hands. The thalidomide tragedy (over 10,000 children affected) revealed that biological systems can respond completely differently to each enantiomer, because enzymes and receptors are themselves chiral. This directly led to modern regulations requiring pharmaceutical companies to test and often isolate individual enantiomers.",
    difficulty: "hard"
  }
];

const BIOLOGY_PUZZLES = [
  {
    question: "Every biology student knows mitochondria as 'the powerhouse of the cell.' But mitochondria also have their own separate DNA and were once free-living organisms. What ancient event explains this?",
    answer: "endosymbiosis",
    acceptedAnswers: ["endosymbiosis", "endosymbiotic theory", "endosymbiotic event", "a bacterium was absorbed", "symbiosis", "endosymbiont", "they were absorbed by a larger cell", "engulfed by a larger cell"],
    type: "text",
    hints: [
      "Mitochondria have circular DNA — the same form found in bacteria, not in the cell's own nucleus",
      "About 1.5 billion years ago, a larger cell engulfed a smaller one but did not digest it",
      "Instead of being destroyed, the two cells formed a permanent partnership — a theory with a specific name"
    ],
    explanation: "The endosymbiotic theory, championed by biologist Lynn Margulis in 1967, proposes that mitochondria were once free-living bacteria engulfed by a larger host cell. Evidence includes their circular bacterial-like DNA, their double membranes, and the fact that they reproduce by binary fission independently of the cell.",
    difficulty: "easy"
  },
  {
    question: "What is the largest organ in the human body? It is not inside you — you can see it directly every day.",
    answer: "skin",
    acceptedAnswers: ["skin", "the skin"],
    type: "text",
    hints: [
      "It covers your entire external surface",
      "In an average adult it weighs about 4 kg and covers roughly 2 square metres",
      "It has three main layers: the epidermis, dermis, and hypodermis"
    ],
    explanation: "The skin is the body's largest organ, averaging 1.7 square metres in area and 3–4 kg in weight. It acts as a barrier against pathogens, regulates body temperature through sweat and blood flow, synthesises vitamin D from sunlight, and contains millions of sensory receptors for touch, pain, and temperature.",
    difficulty: "beginner"
  },
  {
    question: "Humans and chimpanzees look and behave very differently. Yet genetically, they are remarkably close relatives. Approximately what percentage of their DNA do humans and chimpanzees share?",
    answer: "98%",
    acceptedAnswers: ["98%", "98", "98.7%", "98.7", "about 98%", "ninety-eight percent", "ninety eight percent", "~98%"],
    type: "text",
    hints: [
      "The figure is much higher than most people expect",
      "The protein-coding genes are even more similar — some studies place it at over 99%",
      "The differences, though small in percentage, involve thousands of genetic changes affecting brain development and social behaviour"
    ],
    explanation: "Humans and chimpanzees share approximately 98.7% of their protein-coding DNA, making chimps our closest living relatives. The genetic differences, though seemingly small, involve regulatory regions that control when and where genes are expressed — changes that had an outsized impact on brain development, upright walking, and language.",
    difficulty: "beginner"
  },
  {
    question: "Grass is eaten by a rabbit, which is eaten by a fox. At each step in this food chain, roughly what percentage of energy from one level is transferred to the next?",
    answer: "10%",
    acceptedAnswers: ["10%", "10", "ten percent", "about 10%", "roughly 10%", "ten"],
    type: "text",
    hints: [
      "Most energy is lost as heat, movement, and waste at each level",
      "This rule explains why food chains rarely have more than four or five links",
      "It is also why eating plants directly is far more energy-efficient than eating animals that ate plants"
    ],
    explanation: "The 10% rule states that only about 10% of the energy stored at one trophic level passes to the next — the rest is lost to heat, respiration, and waste. This is why apex predators like wolves or orcas are always relatively rare: they sit at the top of a vastly inefficient energy pyramid.",
    difficulty: "easy"
  },
  {
    question: "Human red blood cells have no nucleus and no mitochondria — they lose both before entering the bloodstream. What major functional advantage does losing the nucleus give a red blood cell?",
    answer: "more space for haemoglobin",
    acceptedAnswers: ["more space for haemoglobin", "more space for hemoglobin", "more haemoglobin", "more hemoglobin", "more room for oxygen transport", "carry more oxygen", "maximise haemoglobin", "extra room for haemoglobin"],
    type: "text",
    hints: [
      "The nucleus takes up a significant portion of a cell's internal volume",
      "A red blood cell has one job: transporting oxygen around the body",
      "Without a nucleus, the entire interior can be packed with the oxygen-carrying protein"
    ],
    explanation: "By expelling their nucleus, red blood cells maximise space for haemoglobin — the iron-containing protein that binds oxygen. A single red blood cell packs in roughly 270 million haemoglobin molecules. The trade-off is that they cannot repair themselves or divide, so they live only about 120 days before being replaced by new cells produced in bone marrow.",
    difficulty: "medium"
  },
  {
    question: "A woman is a carrier for colour blindness — she has one normal X chromosome and one X chromosome with the colour-blindness gene. Her husband has normal colour vision. What fraction of their sons is likely to be colour blind?",
    answer: "half",
    acceptedAnswers: ["half", "1/2", "50%", "50", "one half", "one in two", "50 percent"],
    type: "text",
    hints: [
      "Colour blindness is X-linked recessive — carried on the X chromosome",
      "Sons inherit their only X chromosome from their mother, never from their father",
      "The mother has one normal X and one affected X — each son has an equal chance of getting either one"
    ],
    explanation: "Since colour blindness is X-linked recessive, males need only one copy of the gene to be affected (they have only one X chromosome). The carrier mother passes either her normal X or her affected X to each son, giving each a 50% chance of being colour blind. Daughters would receive an X from the father too and would need both X chromosomes affected to show colour blindness.",
    difficulty: "medium"
  },
  {
    question: "Your heart beats around 100,000 times per day. What prevents blood from flowing backwards between each beat, keeping circulation moving in one direction?",
    answer: "valves",
    acceptedAnswers: ["valves", "heart valves", "cardiac valves", "the valves", "four valves"],
    type: "text",
    hints: [
      "Blood must flow in one direction only — backwards flow would be catastrophic",
      "There are four of them in the heart, each acting as a one-way gate",
      "You can actually hear them snapping shut — that is exactly what creates the 'lub-dub' sound"
    ],
    explanation: "The four heart valves — mitral, tricuspid, aortic, and pulmonary — snap shut after each contraction to prevent backflow. The iconic 'lub-dub' heartbeat is the sound of these valves closing in sequence: 'lub' is the mitral and tricuspid closing as the ventricles contract; 'dub' is the aortic and pulmonary closing as the ventricles relax.",
    difficulty: "medium"
  },
  {
    question: "The peppered moth existed in pale and dark forms. During Britain's Industrial Revolution, dark moths became dominant in soot-polluted cities, then declined again when pollution cleared. What mechanism of evolution does this directly demonstrate?",
    answer: "natural selection",
    acceptedAnswers: ["natural selection", "selection", "darwinian evolution", "darwinian natural selection", "survival of the fittest", "adaptation"],
    type: "text",
    hints: [
      "Soot darkened tree bark, changing which moth colour blended into its background",
      "Birds ate the moths that were more visible — the environment was doing the 'selecting'",
      "Charles Darwin described this exact mechanism: heritable traits that improve survival are passed on more frequently"
    ],
    explanation: "The peppered moth is one of the most documented examples of natural selection in real time. When pollution darkened bark, pale moths became conspicuous to bird predators and dark moths survived to reproduce at higher rates. When the Clean Air Act reduced pollution and bark lightened, the pale form recovered — providing direct observational confirmation of Darwin's central mechanism.",
    difficulty: "medium"
  },
  {
    question: "Every cell in your body contains the same DNA. Yet a liver cell, a neuron, and a muscle cell look and behave completely differently. What molecular process determines which genes are switched on or off in each cell type?",
    answer: "gene expression",
    acceptedAnswers: ["gene expression", "differential gene expression", "gene regulation", "epigenetics", "transcription factors", "differential expression"],
    type: "text",
    hints: [
      "It is not mutations or different DNA sequences — every cell in your body has the same genome",
      "Certain proteins bind to DNA and act as switches, turning specific genes on or off",
      "Chemical modifications to DNA and the proteins wrapped around it can silence genes permanently — a field called epigenetics"
    ],
    explanation: "Differential gene expression — controlled by transcription factors and epigenetic modifications like DNA methylation and histone modification — determines which genes are active in each cell type. A liver cell and a neuron have identical DNA but radically different gene expression profiles, producing entirely different sets of proteins that give each cell its distinct structure and function.",
    difficulty: "hard"
  },
  {
    question: "The passenger pigeon was once the most numerous bird on Earth — flocks of billions darkened the sky for hours at a time. Yet by 1914, every one was gone. Scientists found that high abundance may actually have made the species more fragile, not less. What biological principle explains why small remnant populations failed to recover even when individuals remained?",
    answer: "allee effect",
    acceptedAnswers: ["allee effect", "the allee effect", "obligate colonial breeding", "needed large flocks to breed", "social breeding", "couldn't reproduce in small groups", "group-dependent reproduction", "minimum viable population"],
    type: "text",
    hints: [
      "Passenger pigeons nested exclusively in enormous communal colonies spanning thousands of hectares",
      "Small isolated groups consistently failed to reproduce successfully, even when the birds themselves appeared healthy",
      "This principle — where a species' fitness and reproductive success decrease below a critical population size — has a specific scientific name"
    ],
    explanation: "The Allee effect describes how some species require a minimum population size to function — below that threshold, fitness collapses. Passenger pigeons were obligate colonial breeders: the noise, density, and social stimulation of massive flocks triggered reproductive behaviour. When hunting fragmented populations below this critical size, the remaining birds simply stopped breeding effectively, making extinction inevitable long before the last individual died.",
    difficulty: "hard"
  },
  {
    type: "diagram",
    diagramId: "animal_cell",
    question: "Label the four highlighted parts of this animal cell.",
    image: null,
    choices: ["Nucleus", "Mitochondria", "Cell Membrane", "Cytoplasm", "Golgi Apparatus", "Ribosome", "Endoplasmic Reticulum", "Vacuole"],
    labels: [
      { id: "nucleus",      correct: "Nucleus",        position: { top: "25%", left: "20%" } },
      { id: "mitochondria", correct: "Mitochondria",   position: { top: "84%", left: "13%" } },
      { id: "membrane",     correct: "Cell Membrane",  position: { top: "10%", left: "86%" } },
      { id: "cytoplasm",    correct: "Cytoplasm",      position: { top: "80%", left: "77%" } }
    ],
    hints: [
      "The largest labelled structure controls all cell activities and contains the genetic material",
      "The bean-shaped structure near the lower-left callout is the cell's energy factory, producing ATP",
      "One label points to the fluid that fills the interior of the cell, surrounding all the organelles"
    ],
    explanation: "Animal cells contain a nucleus (control centre holding DNA), mitochondria (energy production via ATP), cytoplasm (gel-like interior fluid), and a cell membrane (outer phospholipid boundary). Unlike plant cells, animal cells have no rigid cell wall or chloroplasts.",
    difficulty: "medium"
  },
  {
    type: "diagram",
    diagramId: "neuron",
    question: "Label the four key structural parts of this nerve cell (neuron).",
    image: null,
    choices: ["Cell Body", "Dendrites", "Axon", "Myelin Sheath", "Axon Terminal", "Synapse", "Node of Ranvier", "Nucleus"],
    labels: [
      { id: "dendrites",     correct: "Dendrites",     position: { top: "8%",  left: "7%"  } },
      { id: "cell_body",     correct: "Cell Body",     position: { top: "44%", left: "12%" } },
      { id: "myelin_sheath", correct: "Myelin Sheath", position: { top: "8%",  left: "68%" } },
      { id: "axon_terminal", correct: "Axon Terminal", position: { top: "44%", left: "84%" } }
    ],
    hints: [
      "The branching tree-like extensions on the left receive electrical signals from other neurons",
      "The long cable-like extension carries electrical signals away from the cell body over long distances",
      "The fatty white segments wrapping around the cable dramatically increase the speed of signal transmission"
    ],
    explanation: "Neurons transmit electrical signals in one direction: dendrites receive incoming signals, the cell body integrates them, the axon conducts the signal long distances, and axon terminals release neurotransmitters to the next cell. The myelin sheath — made of Schwann cells — insulates the axon and increases conduction speed up to 100-fold.",
    difficulty: "medium"
  },
  {
    type: "diagram",
    diagramId: "dna_ladder",
    question: "Label these four structural components of the DNA double helix.",
    image: null,
    choices: ["Sugar-Phosphate Backbone", "Base Pair", "Hydrogen Bond", "Nucleotide", "Deoxyribose", "Phosphate Group", "Nitrogenous Base", "Double Helix"],
    labels: [
      { id: "backbone",       correct: "Sugar-Phosphate Backbone", position: { top: "12%", left: "3%"  } },
      { id: "base_pair",      correct: "Base Pair",                position: { top: "8%",  left: "48%" } },
      { id: "hydrogen_bond",  correct: "Hydrogen Bond",            position: { top: "80%", left: "44%" } },
      { id: "nucleotide",     correct: "Nucleotide",               position: { top: "60%", left: "83%" } }
    ],
    hints: [
      "The two outer vertical rails forming the sides of the ladder are made of alternating sugar and phosphate molecules",
      "The horizontal rungs connecting the two rails are always in specific combinations: A pairs with T, and G pairs with C",
      "The weak bonds that hold the two matching rungs together allow DNA to be 'unzipped' during replication"
    ],
    explanation: "DNA's double helix has two sugar-phosphate backbones forming the outer rails, connected by base pairs (the rungs) held together by hydrogen bonds. Each nucleotide — the repeating unit — consists of a deoxyribose sugar, a phosphate group, and one of four nitrogenous bases. The weakness of hydrogen bonds is a feature, not a flaw: it allows the strands to separate easily during replication.",
    difficulty: "hard"
  }
];

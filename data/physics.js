const PHYSICS_PUZZLES = [
  {
    question: "On the Moon, an astronaut drops a hammer and a feather from the same height at exactly the same time. Which one lands first?",
    answer: "same time",
    acceptedAnswers: ["same time", "at the same time", "neither", "both", "same", "simultaneously", "both at the same time", "they land together"],
    type: "text",
    hints: [
      "Think about what makes a feather fall slowly on Earth",
      "The Moon has virtually no atmosphere",
      "Without air resistance, there is only one force pulling both objects down"
    ],
    explanation: "Without atmosphere there is no air resistance, so both objects experience only gravity and fall at the same rate. Apollo 15 astronaut David Scott demonstrated this live on the lunar surface in 1971.",
    difficulty: "beginner"
  },
  {
    question: "What do physicists call the invisible upward force a table exerts on a book resting on it — the one that stops the book from sinking through?",
    answer: "normal force",
    acceptedAnswers: ["normal force", "normal", "the normal force", "contact force"],
    type: "text",
    hints: [
      "It always acts perpendicular to the contact surface",
      "It is always present whenever two solid surfaces touch",
      "The word 'normal' in physics means perpendicular — not ordinary"
    ],
    explanation: "The normal force is a contact force that acts perpendicular to any surface an object rests on. It is the reaction force to the object pressing into the surface — without it, every object would pass straight through everything it touched.",
    difficulty: "easy"
  },
  {
    question: "Two astronauts are floating in deep space, far from any planet. One shouts at the other as loudly as possible. Can the second astronaut hear anything?",
    answer: "no",
    acceptedAnswers: ["no", "nope", "they cannot", "no they cannot", "no they can't", "cannot", "they can't hear", "nothing"],
    type: "text",
    hints: [
      "Sound is not like light — it requires something physical to travel through",
      "Sound moves by making molecules vibrate in a chain",
      "Deep space is an almost perfect vacuum — there are virtually no molecules between them"
    ],
    explanation: "Sound is a mechanical wave that requires a medium — gas, liquid, or solid — to propagate by vibrating molecules. Deep space is a near-perfect vacuum, so there is nothing to carry the vibration. The Alien tagline had it right: in space, no one can hear you scream.",
    difficulty: "beginner"
  },
  {
    question: "A straw in a glass of water looks bent or broken when viewed from the side, even though it is perfectly straight. What physical phenomenon causes this illusion?",
    answer: "refraction",
    acceptedAnswers: ["refraction", "light refraction", "the refraction of light", "refracting"],
    type: "text",
    hints: [
      "The effect happens at the boundary between the air and the water",
      "Light does not travel at the same speed in every material",
      "This same phenomenon makes swimming pools look shallower than they actually are"
    ],
    explanation: "Refraction occurs because light slows down when entering a denser medium like water, which causes it to change direction at the boundary. The straw appears bent because light from the submerged portion bends as it exits the water and enters your eye.",
    difficulty: "easy"
  },
  {
    question: "You are inside a sealed, windowless train carriage moving at a perfectly constant speed on straight, smooth tracks. Is there any experiment you could perform to prove the train is moving rather than standing still?",
    answer: "no",
    acceptedAnswers: ["no", "nope", "impossible", "it is impossible", "there is no experiment", "no there isn't", "no you can't", "no way to tell"],
    type: "text",
    hints: [
      "Think about what physically changes when velocity is constant versus when it is changing",
      "Only acceleration — not constant motion — produces a detectable physical effect inside the carriage",
      "Galileo first described this in the 1630s, and it later became the foundation of Einstein's special relativity"
    ],
    explanation: "Galileo's principle of relativity states that no mechanical experiment can distinguish between rest and uniform motion at constant velocity. This counterintuitive result became the cornerstone of Einstein's Special Theory of Relativity published in 1905.",
    difficulty: "medium"
  },
  {
    question: "A ball on a string is swung in a horizontal circle overhead. The string snaps. Ignoring gravity, what shape path does the ball immediately travel?",
    answer: "straight line",
    acceptedAnswers: ["straight line", "a straight line", "tangent", "tangential", "tangent line", "straight", "linear path"],
    type: "text",
    hints: [
      "The string was continuously providing a specific type of inward force — what happens when that force vanishes?",
      "Think about Newton's first law: an object with no net force on it continues doing what it was already doing",
      "At the instant the string snaps, the ball was moving in one very specific direction"
    ],
    explanation: "The string provided centripetal force, continuously pulling the ball inward toward the centre. Once snapped, Newton's first law takes over: with no net force, the ball travels in a straight line tangent to the circle at exactly the point of release.",
    difficulty: "medium"
  },
  {
    question: "A car accelerates forward from a stop. In which direction does the friction force from the road act on the drive wheels?",
    answer: "forward",
    acceptedAnswers: ["forward", "forwards", "the same direction as motion", "in the direction of motion", "in the direction of travel", "the same way the car moves"],
    type: "text",
    hints: [
      "The spinning tires are pushing backward against the road surface at the contact point",
      "Newton's third law: every action has an equal and opposite reaction",
      "Without this force, the tires would just spin uselessly in place — exactly what happens on ice"
    ],
    explanation: "When the engine spins the tires, the tires push backward against the road. By Newton's Third Law, the road pushes the tires forward with equal force — that forward static friction is literally what propels the car. On ice where friction nearly vanishes, the wheels just spin.",
    difficulty: "medium"
  },
  {
    question: "You shuffle across a carpet in wool socks and then reach toward a metal doorknob. A small spark jumps before you even touch it. What charged particle transferred from your body to the doorknob?",
    answer: "electrons",
    acceptedAnswers: ["electrons", "electron", "negative charge", "negative charges", "negatively charged particles", "negative"],
    type: "text",
    hints: [
      "Shuffling transfers charged particles between your socks and the carpet fibres",
      "You build up an excess of these particles — the same ones that carry current through wires",
      "Metals conduct electricity because they are full of loosely-held particles that can move freely"
    ],
    explanation: "Shuffling strips electrons from the carpet and deposits them on your body, giving you a net negative charge. When your hand nears the metal doorknob, electrons leap across the tiny air gap — the spark you see is the air briefly ionising as hundreds of millions of electrons jump in microseconds.",
    difficulty: "medium"
  },
  {
    question: "You leave a hot coffee on your desk and it cools to room temperature on its own. The heat will never spontaneously flow back into the cup. Which fundamental law of physics forbids this reversal from ever happening?",
    answer: "second law of thermodynamics",
    acceptedAnswers: ["second law of thermodynamics", "second law", "the second law", "2nd law of thermodynamics", "entropy", "the second law of thermodynamics", "thermodynamics second law"],
    type: "text",
    hints: [
      "This law governs the direction natural processes always flow — never backwards",
      "It involves a quantity that describes the degree of disorder or randomness in a system",
      "This quantity always increases in a closed system — it never decreases on its own"
    ],
    explanation: "The Second Law of Thermodynamics states that entropy — a measure of disorder — always increases in a closed system. Heat flows from hot to cold because that direction maximises entropy. A spontaneous reversal would require entropy to decrease, which never occurs naturally.",
    difficulty: "hard"
  },
  {
    question: "An electron is fired at a barrier with two tiny slits. Unobserved, it produces an interference pattern as if it passed through both slits at once. Adding a detector to see which slit it used instantly destroys the pattern. What fundamental quantum property does this reveal?",
    answer: "wave-particle duality",
    acceptedAnswers: ["wave-particle duality", "wave particle duality", "the observer effect", "observer effect", "complementarity", "superposition", "duality", "quantum superposition"],
    type: "text",
    hints: [
      "When not observed, the electron behaves like a spreading wave that can be in two places at once",
      "The act of measuring which slit it uses physically changes what the electron does",
      "Quantum particles have two seemingly contradictory natures — which one appears depends on how you look at them"
    ],
    explanation: "This is the famous double-slit experiment, the clearest demonstration of wave-particle duality. When unobserved, electrons exist as probability waves and interfere with themselves; the moment a detector collapses the wave function by measuring which slit was used, the particle nature dominates and the interference vanishes.",
    difficulty: "hard"
  },
  {
    type: "simulation",
    question: "A steel ball is released from rest at the height shown. Enter your prediction in seconds, then drop the ball to see how close you were.",
    height: 5,
    correctTime: Math.sqrt(2 * 5 / 9.8),
    hints: [
      "Objects in free fall near Earth accelerate at g = 9.8 m/s² — gaining 9.8 m/s of speed every second",
      "The free fall equation is: h = ½ × g × t² — rearrange this to solve for t",
      "t = √(2h/g) — try substituting h = 5 and g = 9.8 into that formula"
    ],
    explanation: "Using t = √(2h/g): t = √(10/9.8) ≈ 1.01 s. Galileo showed that all objects in free fall accelerate identically regardless of mass — a bowling ball and a marble fall side by side. Air resistance is the only reason some objects fall more slowly in practice.",
    difficulty: "easy"
  },
  {
    type: "simulation",
    question: "A ball drops from rest at the height shown — roughly the rooftop of a six-storey building. Predict the fall time in seconds, then drop it to check.",
    height: 20,
    correctTime: Math.sqrt(2 * 20 / 9.8),
    hints: [
      "Free fall follows h = ½ × g × t², where g = 9.8 m/s²",
      "Doubling the height does not double the time — there is a square root involved",
      "t = √(2 × 20 / 9.8) — notice that quadrupling height only multiplies fall time by √2 ≈ 1.41"
    ],
    explanation: "For h = 20 m: t = √(40/9.8) ≈ 2.02 s. The square root relationship means fall time grows much more slowly than height — an object needs to fall four times as high to take twice as long. This is why tall falls feel surprisingly quick.",
    difficulty: "medium"
  },
  {
    type: "simulation",
    question: "This ball is dropped from a height taller than the Leaning Tower of Pisa (56 m). Can you predict the fall time before dropping it?",
    height: 45,
    correctTime: Math.sqrt(2 * 45 / 9.8),
    hints: [
      "After 1 s a ball has fallen 4.9 m; after 2 s it has fallen 19.6 m; after 3 s it has fallen 44.1 m",
      "Those numbers follow h = ½ × g × t² — so 44.1 m takes almost exactly 3 seconds",
      "For 45 m: t = √(90/9.8) ≈ √9.18 — this is just slightly more than 3 seconds"
    ],
    explanation: "For h = 45 m: t = √(90/9.8) ≈ 3.03 s. The special height of 44.1 m gives exactly 3.00 s because 44.1 = ½ × 9.8 × 9. Galileo's insight — that fall time depends only on height and g, not on mass — overturned 2000 years of Aristotelian physics.",
    difficulty: "hard"
  }
];

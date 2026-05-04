export type ObjectItem = {
  name: string;
  category: string;
  emoji: string;
};

export type ObjectCategory = {
  slug: string;
  name: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  icon: string;
  objects: ObjectItem[];
};

export const categories: ObjectCategory[] = [
  {
    slug: "household",
    name: "Household Objects",
    description: "Useful everyday items for sketching, games, and writing prompts.",
    seoTitle: "Random Household Object Generator",
    seoDescription: "Generate random household objects for drawing ideas, teaching activities, charades, and writing prompts.",
    icon: "🏠",
    objects: [
      { name: "Chair", category: "household", emoji: "🪑" },
      { name: "Lamp", category: "household", emoji: "💡" },
      { name: "Notebook", category: "household", emoji: "📓" },
      { name: "Spoon", category: "household", emoji: "🥄" },
      { name: "Mirror", category: "household", emoji: "🪞" },
      { name: "Bottle", category: "household", emoji: "🧴" },
      { name: "Candle", category: "household", emoji: "🕯️" },
      { name: "Backpack", category: "household", emoji: "🎒" },
      { name: "Clock", category: "household", emoji: "⏰" },
      { name: "Kettle", category: "household", emoji: "🫖" },
      { name: "Towel", category: "household", emoji: "🧺" },
      { name: "Mug", category: "household", emoji: "☕" },
      { name: "Pillow", category: "household", emoji: "🛏️" },
      { name: "Vase", category: "household", emoji: "🏺" },
      { name: "Broom", category: "household", emoji: "🧹" },
      { name: "Blanket", category: "household", emoji: "🛋️" },
      { name: "Soap", category: "household", emoji: "🧼" },
      { name: "Toothbrush", category: "household", emoji: "🪥" },
      { name: "Scissors", category: "household", emoji: "✂️" },
      { name: "Basket", category: "household", emoji: "🧺" },
      { name: "Picture Frame", category: "household", emoji: "🖼️" },
      { name: "Doorknob", category: "household", emoji: "🚪" },
      { name: "Curtain", category: "household", emoji: "🪟" },
      { name: "Coaster", category: "household", emoji: "🍽️" }
    ]
  },
  {
    slug: "classroom",
    name: "Classroom Objects",
    description: "Vocabulary-friendly classroom objects for teachers and students.",
    seoTitle: "Random Classroom Object Generator",
    seoDescription: "Generate classroom objects for spelling games, ESL practice, classroom activities, and visual prompts.",
    icon: "🎓",
    objects: [
      { name: "Whiteboard", category: "classroom", emoji: "🧑‍🏫" },
      { name: "Marker", category: "classroom", emoji: "🖊️" },
      { name: "Scissors", category: "classroom", emoji: "✂️" },
      { name: "Pencil Case", category: "classroom", emoji: "🧰" },
      { name: "Glue Stick", category: "classroom", emoji: "🧴" },
      { name: "Map", category: "classroom", emoji: "🗺️" },
      { name: "Ruler", category: "classroom", emoji: "📏" },
      { name: "Crayon", category: "classroom", emoji: "🖍️" },
      { name: "Flashcard", category: "classroom", emoji: "🗂️" },
      { name: "Projector", category: "classroom", emoji: "📽️" },
      { name: "Notebook", category: "classroom", emoji: "📒" },
      { name: "Clipboard", category: "classroom", emoji: "📋" },
      { name: "Globe", category: "classroom", emoji: "🌍" },
      { name: "Eraser", category: "classroom", emoji: "🧽" },
      { name: "Chalk", category: "classroom", emoji: "🖍️" },
      { name: "Stapler", category: "classroom", emoji: "📎" },
      { name: "Textbook", category: "classroom", emoji: "📖" },
      { name: "Calculator", category: "classroom", emoji: "🧮" },
      { name: "Protractor", category: "classroom", emoji: "📐" },
      { name: "Magnifying Glass", category: "classroom", emoji: "🔍" },
      { name: "Backpack", category: "classroom", emoji: "🎒" },
      { name: "Lunch Box", category: "classroom", emoji: "🍱" }
    ]
  },
  {
    slug: "weird",
    name: "Weird Objects",
    description: "Unexpected and quirky items to spark imagination.",
    seoTitle: "Random Weird Object Generator",
    seoDescription: "Generate weird random objects for creative writing, art prompts, challenge games, and brainstorming sessions.",
    icon: "🎭",
    objects: [
      { name: "Hourglass", category: "weird", emoji: "⏳" },
      { name: "Typewriter", category: "weird", emoji: "⌨️" },
      { name: "Monocle", category: "weird", emoji: "🧐" },
      { name: "Pocket Watch", category: "weird", emoji: "🕰️" },
      { name: "Lantern", category: "weird", emoji: "🏮" },
      { name: "Compass", category: "weird", emoji: "🧭" },
      { name: "Mask", category: "weird", emoji: "🎭" },
      { name: "Feather Quill", category: "weird", emoji: "🪶" },
      { name: "Music Box", category: "weird", emoji: "🎼" },
      { name: "Locket", category: "weird", emoji: "💎" },
      { name: "Teapot", category: "weird", emoji: "🫖" },
      { name: "Globe", category: "weird", emoji: "🌍" },
      { name: "Telescope", category: "weird", emoji: "🔭" },
      { name: "Crystal Ball", category: "weird", emoji: "🔮" },
      { name: "Kaleidoscope", category: "weird", emoji: "🌀" },
      { name: "Sundial", category: "weird", emoji: "☀️" },
      { name: "Gramophone", category: "weird", emoji: "📻" },
      { name: "Abacus", category: "weird", emoji: "🧮" },
      { name: "Snow Globe", category: "weird", emoji: "❄️" },
      { name: "Sextant", category: "weird", emoji: "🧭" },
      { name: "Quill Pen", category: "weird", emoji: "✒️" },
      { name: "Magnifying Glass", category: "weird", emoji: "🔍" }
    ]
  },
  {
    slug: "kitchen",
    name: "Kitchen Objects",
    description: "Everyday kitchen items perfect for food-themed prompts and cooking challenges.",
    seoTitle: "Random Kitchen Object Generator",
    seoDescription: "Generate random kitchen objects for cooking games, food illustration, recipe prompts, and creative kitchen challenges.",
    icon: "🍳",
    objects: [
      { name: "Frying Pan", category: "kitchen", emoji: "🍳" },
      { name: "Cutting Board", category: "kitchen", emoji: "🪵" },
      { name: "Whisk", category: "kitchen", emoji: "🥄" },
      { name: "Blender", category: "kitchen", emoji: "🫗" },
      { name: "Rolling Pin", category: "kitchen", emoji: "🪵" },
      { name: "Oven Mitt", category: "kitchen", emoji: "🧤" },
      { name: "Colander", category: "kitchen", emoji: "🥣" },
      { name: "Spatula", category: "kitchen", emoji: "🍴" },
      { name: "Measuring Cup", category: "kitchen", emoji: "🥛" },
      { name: "Toaster", category: "kitchen", emoji: "🍞" },
      { name: "Mixing Bowl", category: "kitchen", emoji: "🥣" },
      { name: "Ladle", category: "kitchen", emoji: "🥄" },
      { name: "Grater", category: "kitchen", emoji: "🧀" },
      { name: "Tongs", category: "kitchen", emoji: "🦀" },
      { name: "Peeler", category: "kitchen", emoji: "🥕" },
      { name: "Saucepan", category: "kitchen", emoji: "🍲" },
      { name: "Apron", category: "kitchen", emoji: "👨‍🍳" },
      { name: "Timer", category: "kitchen", emoji: "⏲️" },
      { name: "Can Opener", category: "kitchen", emoji: "🥫" },
      { name: "Coffee Maker", category: "kitchen", emoji: "☕" },
      { name: "Tea Strainer", category: "kitchen", emoji: "🍵" },
      { name: "Ice Tray", category: "kitchen", emoji: "🧊" }
    ]
  },
  {
    slug: "office",
    name: "Office Objects",
    description: "Professional workspace items for corporate and business-themed prompts.",
    seoTitle: "Random Office Object Generator",
    seoDescription: "Generate random office objects for workplace illustrations, business presentations, and creative work-themed activities.",
    icon: "💼",
    objects: [
      { name: "Stapler", category: "office", emoji: "📎" },
      { name: "Desk Lamp", category: "office", emoji: "💡" },
      { name: "Sticky Notes", category: "office", emoji: "📝" },
      { name: "Paper Clip", category: "office", emoji: "📎" },
      { name: "File Folder", category: "office", emoji: "📁" },
      { name: "Keyboard", category: "office", emoji: "⌨️" },
      { name: "Mouse", category: "office", emoji: "🖱️" },
      { name: "Monitor", category: "office", emoji: "🖥️" },
      { name: "Whiteboard", category: "office", emoji: "📋" },
      { name: "Briefcase", category: "office", emoji: "💼" },
      { name: "Pen Holder", category: "office", emoji: "🖊️" },
      { name: "Desk Calendar", category: "office", emoji: "📅" },
      { name: "Tape Dispenser", category: "office", emoji: "📦" },
      { name: "Binder", category: "office", emoji: "📒" },
      { name: "Hole Punch", category: "office", emoji: "🕳️" },
      { name: "Stamp", category: "office", emoji: "📬" },
      { name: "Envelope", category: "office", emoji: "✉️" },
      { name: "Headset", category: "office", emoji: "🎧" },
      { name: "USB Drive", category: "office", emoji: "💾" },
      { name: "Desk Chair", category: "office", emoji: "🪑" },
      { name: "Name Tag", category: "office", emoji: "🏷️" },
      { name: "Coffee Mug", category: "office", emoji: "☕" }
    ]
  },
  {
    slug: "outdoor",
    name: "Outdoor Objects",
    description: "Nature and adventure items for outdoor-themed creative activities.",
    seoTitle: "Random Outdoor Object Generator",
    seoDescription: "Generate random outdoor and nature objects for adventure prompts, camping themes, and environmental art activities.",
    icon: "🏕️",
    objects: [
      { name: "Tent", category: "outdoor", emoji: "⛺" },
      { name: "Campfire", category: "outdoor", emoji: "🔥" },
      { name: "Fishing Rod", category: "outdoor", emoji: "🎣" },
      { name: "Binoculars", category: "outdoor", emoji: "🔭" },
      { name: "Hiking Boots", category: "outdoor", emoji: "🥾" },
      { name: "Water Bottle", category: "outdoor", emoji: "🧴" },
      { name: "Map", category: "outdoor", emoji: "🗺️" },
      { name: "Compass", category: "outdoor", emoji: "🧭" },
      { name: "Flashlight", category: "outdoor", emoji: "🔦" },
      { name: "Sleeping Bag", category: "outdoor", emoji: "🛏️" },
      { name: "Sunglasses", category: "outdoor", emoji: "🕶️" },
      { name: "Sunscreen", category: "outdoor", emoji: "🧴" },
      { name: "Hammock", category: "outdoor", emoji: "🌴" },
      { name: "Picnic Basket", category: "outdoor", emoji: "🧺" },
      { name: "Skateboard", category: "outdoor", emoji: "🛹" },
      { name: "Kite", category: "outdoor", emoji: "🪁" },
      { name: "Frisbee", category: "outdoor", emoji: "🥏" },
      { name: "Bicycle", category: "outdoor", emoji: "🚲" },
      { name: "Umbrella", category: "outdoor", emoji: "☂️" },
      { name: "Backpack", category: "outdoor", emoji: "🎒" },
      { name: "Canoe", category: "outdoor", emoji: "🛶" },
      { name: "Walking Stick", category: "outdoor", emoji: "🥢" }
    ]
  },
  {
    slug: "sports",
    name: "Sports Objects",
    description: "Athletic equipment and sports gear for active-themed creative prompts.",
    seoTitle: "Random Sports Object Generator",
    seoDescription: "Generate random sports objects for physical education, sports illustration, team activities, and athletic drawing prompts.",
    icon: "⚽",
    objects: [
      { name: "Football", category: "sports", emoji: "⚽" },
      { name: "Basketball", category: "sports", emoji: "🏀" },
      { name: "Tennis Racket", category: "sports", emoji: "🎾" },
      { name: "Baseball Bat", category: "sports", emoji: "🏏" },
      { name: "Hockey Stick", category: "sports", emoji: "🏒" },
      { name: "Boxing Gloves", category: "sports", emoji: "🥊" },
      { name: "Skateboard", category: "sports", emoji: "🛹" },
      { name: "Surfboard", category: "sports", emoji: "🏄" },
      { name: "Dumbbells", category: "sports", emoji: "🏋️" },
      { name: "Jump Rope", category: "sports", emoji: "🪢" },
      { name: "Yoga Mat", category: "sports", emoji: "🧘" },
      { name: "Swimming Goggles", category: "sports", emoji: "🥽" },
      { name: "Stopwatch", category: "sports", emoji: "⏱️" },
      { name: "Medal", category: "sports", emoji: "🥇" },
      { name: "Trophy", category: "sports", emoji: "🏆" },
      { name: "Helmet", category: "sports", emoji: "⛑️" },
      { name: "Whistle", category: "sports", emoji: "📢" },
      { name: "Volleyball", category: "sports", emoji: "🏐" },
      { name: "Badminton Shuttlecock", category: "sports", emoji: "🏸" },
      { name: "Golf Club", category: "sports", emoji: "⛳" },
      { name: "Cricket Ball", category: "sports", emoji: "🏏" },
      { name: "Ice Skates", category: "sports", emoji: "⛸️" }
    ]
  },
  {
    slug: "tech",
    name: "Tech Objects",
    description: "Modern technology and gadgets for tech-themed creative exercises.",
    seoTitle: "Random Tech Object Generator",
    seoDescription: "Generate random tech and gadget objects for STEM activities, tech illustrations, coding prompts, and digital design exercises.",
    icon: "💻",
    objects: [
      { name: "Smartphone", category: "tech", emoji: "📱" },
      { name: "Laptop", category: "tech", emoji: "💻" },
      { name: "Tablet", category: "tech", emoji: "📱" },
      { name: "Headphones", category: "tech", emoji: "🎧" },
      { name: "Smartwatch", category: "tech", emoji: "⌚" },
      { name: "USB Cable", category: "tech", emoji: "🔌" },
      { name: "Webcam", category: "tech", emoji: "📷" },
      { name: "Router", category: "tech", emoji: "📡" },
      { name: "Hard Drive", category: "tech", emoji: "💽" },
      { name: "Flash Drive", category: "tech", emoji: "💾" },
      { name: "Drone", category: "tech", emoji: "🛸" },
      { name: "VR Headset", category: "tech", emoji: "🥽" },
      { name: "Power Bank", category: "tech", emoji: "🔋" },
      { name: "Bluetooth Speaker", category: "tech", emoji: "🔊" },
      { name: "Game Controller", category: "tech", emoji: "🎮" },
      { name: "Microphone", category: "tech", emoji: "🎤" },
      { name: "E-Reader", category: "tech", emoji: "📖" },
      { name: "Smart Bulb", category: "tech", emoji: "💡" },
      { name: "3D Printer", category: "tech", emoji: "🖨️" },
      { name: "Robot Vacuum", category: "tech", emoji: "🤖" },
      { name: "Security Camera", category: "tech", emoji: "📹" },
      { name: "Portable Charger", category: "tech", emoji: "🔋" }
    ]
  }
];

export const allObjects = Array.from(
  new Map(
    categories.flatMap((category) => category.objects).map((item) => [item.name, item])
  ).values()
);

export const blogPosts = [
  {
    slug: "how-to-use-random-objects-for-drawing-practice",
    title: "How to Use Random Objects for Drawing Practice",
    excerpt: "Learn proven techniques to improve your sketching skills using random object prompts and timed challenges.",
    publishedAt: "2026-04-19",
    content: [
      "Random object prompts are one of the most effective ways to sharpen your drawing skills. Whether you are a beginner learning basic shapes or an advanced artist looking for fresh inspiration, randomly generated objects push you out of your comfort zone and force creative problem-solving.",
      "Start with a simple exercise: generate 3 random objects using our tool, set a timer for 5 minutes per object, and sketch each one as quickly as you can. The goal is not perfection — it is observation. Pay attention to proportions, shadows, and how different textures feel under your pencil.",
      "Once you are comfortable with single-object sketches, try the combination challenge. Generate 2 random objects and create a single illustration that merges them into something new. A chair combined with a telescope? Maybe it becomes a stargazing throne. This kind of creative fusion builds the lateral thinking skills that separate good artists from great ones.",
      "For classroom teachers, random object drawing exercises work brilliantly as warm-up activities. Students love the surprise element, and it removes the pressure of choosing what to draw. Set the generator to 'unique only' mode so every student gets a different prompt.",
      "Pro tip: save your favorite generated sets by using the copy button and pasting them into a sketchbook log. Over time, you will build a personal archive of prompts that you can revisit whenever inspiration runs dry."
    ]
  },
  {
    slug: "100-random-household-objects-list",
    title: "100 Random Household Objects List",
    excerpt: "A comprehensive list of household objects organized by room — perfect for games, writing prompts, and vocabulary building.",
    publishedAt: "2026-04-19",
    content: [
      "Having a well-organized list of household objects is incredibly useful for teachers, writers, game designers, and artists. Whether you need vocabulary words for an ESL class, props for a story, or items for a scavenger hunt, this curated list covers every room in the house.",
      "Living Room: sofa, coffee table, remote control, bookshelf, throw pillow, floor lamp, picture frame, rug, curtains, magazine rack, coaster set, vase, candle holder, TV stand, and blanket. These items are great for 'describe the room' writing exercises.",
      "Kitchen: frying pan, cutting board, whisk, blender, rolling pin, oven mitt, colander, spatula, measuring cup, toaster, mixing bowl, ladle, grater, tongs, and peeler. Kitchen objects work especially well for charades and drawing games because they have such distinctive shapes.",
      "Bedroom: pillow, alarm clock, bedside table, wardrobe, mirror, hanger, laundry basket, desk lamp, jewelry box, bookend, and photo frame. Many of these objects carry emotional associations, making them powerful prompts for creative writing.",
      "Bathroom: toothbrush, soap dispenser, towel rack, shower curtain, bath mat, hairbrush, shampoo bottle, and medicine cabinet. While often overlooked in creative exercises, bathroom objects offer interesting drawing challenges due to their reflective surfaces and varied materials.",
      "Use our Random Object Generator tool above to instantly pick items from this list for your next activity. You can filter by the household category and generate as many objects as you need."
    ]
  },
  {
    slug: "random-object-games-for-classroom",
    title: "10 Fun Random Object Games for the Classroom",
    excerpt: "Discover engaging classroom games that use random objects to boost creativity, vocabulary, and critical thinking.",
    publishedAt: "2026-04-18",
    content: [
      "Random object games transform ordinary classroom time into exciting learning experiences. These activities work for all ages and can be adapted for language arts, science, art, and even math classes. Here are 10 tried-and-tested games that teachers love.",
      "1. Object Storytelling Chain: Generate 5 random objects. The first student starts a story incorporating the first object. Each subsequent student continues the story, adding the next object. This builds narrative skills and collaborative thinking.",
      "2. 60-Second Sketch Challenge: Generate one random object and give students exactly 60 seconds to draw it from memory (show the name, not an image). This trains visual memory and quick observation skills.",
      "3. Object Comparison Debate: Generate 2 objects and have students debate which one is more useful on a desert island, in space, or during a zombie apocalypse. This builds argumentative writing and critical thinking skills.",
      "4. Vocabulary Web: Generate a random object and have students create a mind map of related words — synonyms, materials, uses, locations, and associations. Great for ESL and vocabulary expansion.",
      "5. Invention Workshop: Generate 3 random objects and challenge students to design an invention that combines all three. They must sketch the invention, name it, and write a 30-second elevator pitch. This is STEM creativity at its best.",
      "Try these activities with our free generator tool. Set the category to 'classroom' for age-appropriate objects, or use 'weird' for more challenging and creative prompts."
    ]
  },
  {
    slug: "best-drawing-prompts-for-artists",
    title: "50 Best Drawing Prompts Using Random Objects",
    excerpt: "Curated drawing prompt ideas using random objects to help artists break creative blocks and build skills.",
    publishedAt: "2026-04-17",
    content: [
      "Every artist hits a creative wall. You sit down with your sketchbook, pencil ready, and nothing comes to mind. Random object prompts are the fastest way to break through that block because they remove the hardest part of drawing — deciding what to draw.",
      "Beginner Prompts (objects with simple shapes): Start with objects like mugs, books, bottles, and spoons. These have clean geometric forms that help you practice basic proportions and shading. Generate 3 household objects and sketch them from different angles.",
      "Intermediate Prompts (objects with texture): Move to more complex items like woven baskets, crumpled towels, leather backpacks, and metallic kettles. These objects teach you to render different materials and surfaces convincingly.",
      "Advanced Prompts (unusual combinations): Generate 2 objects from the 'weird' category and merge them into a single surreal illustration. An hourglass combined with a lantern? A monocle fused with a compass? These combinations push your creative boundaries.",
      "Speed Drawing Prompts: Set our generator to produce 10 random objects. Give yourself exactly 2 minutes per object. This gesture-drawing approach builds confidence and trains your hand to capture essential forms quickly.",
      "Use our Random Object Generator with the 'unique only' toggle to ensure you never get duplicate prompts in a single session. This keeps every drawing exercise fresh and challenging."
    ]
  },
  {
    slug: "creative-writing-prompts-with-random-objects",
    title: "How to Use Random Objects as Creative Writing Prompts",
    excerpt: "Turn randomly generated objects into compelling story starters, character details, and plot devices.",
    publishedAt: "2026-04-16",
    content: [
      "Random objects are secret weapons for writers. A single unexpected item can spark an entire story, define a character, or create a pivotal plot twist. Here is how professional writers use random object prompts to fuel their craft.",
      "The Object-as-Character Technique: Generate one random object and write a 500-word story from the object's perspective. What has a pocket watch witnessed over 200 years? What secrets does an old mirror hold? This exercise builds empathy and voice — two cornerstones of great fiction.",
      "The Three-Object Plot: Generate 3 random objects. Object 1 appears in the opening scene, Object 2 creates a complication in the middle, and Object 3 resolves the story in the end. This constraint-based approach mirrors how professional screenwriters use props to drive narrative.",
      "World-Building Anchors: For fantasy and sci-fi writers, generate 5 random objects and reimagine each one in your fictional world. In your universe, what would a 'compass' look like? How would a 'typewriter' function in a world without electricity? These details make fictional worlds feel grounded and real.",
      "The Mystery Object Exercise: Generate one random 'weird' object and write a scene where a character discovers it in an unexpected place. Why is there an hourglass in a school locker? Why is a music box buried in the garden? Mystery drives reader curiosity, and random objects create mysteries effortlessly.",
      "Use our generator's category filters to match objects to your genre. Household objects suit contemporary fiction, weird objects work for fantasy and mystery, and tech objects are perfect for science fiction."
    ]
  }
];

export const faqs = [
  {
    question: "How does the random object generator work?",
    answer: "It chooses one or more items from a curated dataset of 160+ objects across 8 categories, optionally removes duplicates, and displays the results instantly with visual emoji cards."
  },
  {
    question: "Can I generate multiple objects at once?",
    answer: "Yes. You can generate as many objects as you want — up to the full pool size in unique mode, or up to 100 with duplicates allowed. Toggle the 'unique only' mode to prevent duplicates in your results."
  },
  {
    question: "Who can use this tool?",
    answer: "Artists, students, teachers, writers, ESL learners, game designers, and anyone who needs creative prompts can use random object generation for drawing, writing, brainstorming, and classroom activities."
  },
  {
    question: "What categories of objects are available?",
    answer: "We offer 8 curated categories: Household, Classroom, Weird, Kitchen, Office, Outdoor, Sports, and Tech. Each category contains 20+ unique objects with emoji visuals."
  },
  {
    question: "Is this tool free to use?",
    answer: "Yes, Object Generator Pro is completely free. There are no sign-ups, no limits, and no ads. Generate as many random objects as you need."
  },
  {
    question: "Can I copy the generated results?",
    answer: "Absolutely. You can copy individual object names by clicking the copy button on each card, or use the 'Copy all' button to copy the entire list at once."
  },
  {
    question: "How can teachers use this in the classroom?",
    answer: "Teachers can use random objects for vocabulary games, spelling challenges, drawing warm-ups, creative writing prompts, ESL practice, and team-based activities like charades or Pictionary."
  },
  {
    question: "Does it work on mobile devices?",
    answer: "Yes. The tool is fully responsive and works smoothly on phones, tablets, and desktop browsers. No app installation required."
  }
];
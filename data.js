const hero = {
  subtitle: "Software Engineer | Game Programmer | Digital Tinkerer",
  intro:
    "Welcome to my webpage! Here you will find info about me, my skillset and my past projects. Feel free to reach out about anything!",
  cvLink: "/resume",
  mailLink: "mailto:yasma.cif@gmail.com",
  linkedinLink: "https://www.linkedin.com/in/yasmacif/",
  itchioLink: "https://yasma.itch.io/",
};

const about = {
  description: [
    `Fascinated by computers since an early age, I have always loved learning about new technologies, how they work, 
    and how to use them to craft new and interesting things. I see programming as a creative tool, and I also enjoy 
    going beyond coding and learning about other adjacent fields.`,
    `With more than 5 years of experience as a Software Engineer, I have worked on a wide range of projects, such as 
    web apps, games, VR and mobile. I have taken ownership of products and shipped them from start to finish, including 
    architecture decisions, implementation, testing, and deployment.`,
  ],
  section1: {
    title: "5+",
    subtitle: "Years professional experience",
  },
  section2: {
    title: "4+",
    subtitle: "Games on storefronts",
  },
  section3: {
    title: "3+",
    subtitle: "Web apps online",
  },
  section4: {
    title: "Only 1",
    subtitle: "...of me!",
  },
};

const whatIDo = {
  section1: {
    title: "Software Engineering",
    subtitle:
      "Well versed in modern programming practices, I have experience across multiple languages and technologies.",
  },
  section2: {
    title: "Game Development",
    subtitle:
      "Focused on Unity and Godot, I have shipped multiple games and I am familiar with the full game development pipeline.",
  },
  section3: {
    title: "Mobile Programming",
    subtitle:
      "Experienced in Android development (with a touch of iOS too!), as well as storefront publishing.",
  },
  section4: {
    title: "Teamwork",
    subtitle:
      "We programmers thrive when we support each other! I believe in the power of teamwork and clear communication.",
  },
  section5: {
    title: "...and more!",
    subtitle:
      "I'm a multifaceted guy! I'm also into music production. And ceramics. I'm also learning Japanese!",
  },
};

const work = [
  {
    title: "Project Togeemu",
    subtitle: "A 10 minigame, WarioWare-inspired collection!",
    tags: ["Godot", "Minigames"],
    image: "media/togeemu/togeemu.png",
    id: "togeemu",
    video: "media/togeemu/videos/togeemu_banner.mp4",
    description: [
      `Project Togeemu is a collection of 10 minigames I designed and
      developed for a client using the Godot Engine.`,
      `They are inspired by the absurdist style of Wario Ware and Rhythm
      Heaven, and will be compiled in a future Steam release.`,
    ],
  },
  {
    title: "Les Mills Bodycombat",
    subtitle:
      "An intense VR fitness game with challenging stages. The coaches will make you sweat!",
    tags: ["VR", "Live Service"],
    image: "media/bodycombat/bodycombat.png",
    id: "bodycombat",
    video: "media/bodycombat/videos/bodycombat_banner.mp4",
    description: [
      `Les Mills Bodycombat is a Virtual Reality live service fitness game 
      based on the widely acclaimed Bodycombat training program, released 
      for Meta Quest and PlayStation VR using Unity.`,
      `They are inspired by the absurdist style of Wario Ware and Rhythm
      Heaven, and will be compiled in a future Steam release.`,
    ],
  },
  {
    title: "Dani & Evan: Dinosaur Books",
    subtitle:
      "A dinotastic interactive book, with exploration, minigames and collectables.",
    tags: ["Interactive book", "Minigames"],
    image: "media/danievan/danievan.png",
    id: "danievan",
    video: "media/danievan/videos/danievan_banner.mp4",
    description: [
      `Les Mills Bodycombat is a Virtual Reality live service fitness game 
      based on the widely acclaimed Bodycombat training program, released 
      for Meta Quest and PlayStation VR using Unity.`,
      `They are inspired by the absurdist style of Wario Ware and Rhythm
      Heaven, and will be compiled in a future Steam release.`,
    ],
  },
  {
    title: "The Vanishing Hitchhiker",
    subtitle:
      "A spooky visual novel with choices and multiple endings, for the Nintendo Switch.",
    tags: ["Visual Novel"],
    image: "media/hitchhiker/hitchhiker.png",
    id: "hitchhiker",
    video: "media/hitchhiker/videos/hitchhiker_banner.mp4",
    description: [
      `Les Mills Bodycombat is a Virtual Reality live service fitness game 
      based on the widely acclaimed Bodycombat training program, released 
      for Meta Quest and PlayStation VR using Unity.`,
      `They are inspired by the absurdist style of Wario Ware and Rhythm
      Heaven, and will be compiled in a future Steam release.`,
    ],
  },
];

const projects = [
  {
    title: "TwilightCore Music Player",
    subtitle: "A playful music player developed with Angular and ASP.NET.",
    tags: ["Angular", "ASP.NET", "Music Player"],
    image: "media/twilightcore/twilightcore.png",
    id: "twilightcore",
    video: "media/twilightcore/videos/twilightcore.mp4",
    description: [
      "Pappsaspapspapspdpsafasoiknfojikasbnjkfibnaskjifbjkuasbf",
      "Pappsaspapspapspdpsafasoiknfojikasbnjkfibnaskjifbjkuasbf",
    ],
  },

  {
    title: "Broken Echoes",
    subtitle:
      "An action/adventure game with thrilling combat, cinematic cutscenes and cool music.",
    tags: ["Action/Adventure", "Indie"],
    image: "media/brokenechoes/brokenechoes.png",
    id: "brokenechoes",
    video: "media/brokenechoes/videos/brokenechoes_banner.mp4",
    description: [
      `Les Mills Bodycombat is a Virtual Reality live service fitness game 
      based on the widely acclaimed Bodycombat training program, released 
      for Meta Quest and PlayStation VR using Unity.`,
      `They are inspired by the absurdist style of Wario Ware and Rhythm
      Heaven, and will be compiled in a future Steam release.`,
    ],
  },
  {
    title: "Pinzo's Smoothie Stand",
    subtitle:
      "A narrative puzzle game with 2.5D graphics, smoothies and talking sea creatures.",
    tags: ["Puzzle", "Prototype"],
    image: "media/pinzo/pinzo.png",
    id: "pinzo",
    video: "media/pinzo/videos/pinzo_banner.mp4",
    description: [
      `Les Mills Bodycombat is a Virtual Reality live service fitness game 
      based on the widely acclaimed Bodycombat training program, released 
      for Meta Quest and PlayStation VR using Unity.`,
      `They are inspired by the absurdist style of Wario Ware and Rhythm
      Heaven, and will be compiled in a future Steam release.`,
    ],
  },
];

const smallProjects = [
  {
    title: "Remember",
    tags: ["Game Jam"],
    image: "media/itchio/remember.png",
    link: "https://yasma.itch.io/remember",
  },
  {
    title: "Tower of Sins",
    tags: ["Bitsy"],
    image: "media/itchio/tower_sins.png",
    link: "https://yasma.itch.io/tower-of-sins",
  },
  {
    title: "ratitajumper_final_final",
    tags: ["Game jam"],
    image: "media/itchio/ratita.png",
    link: "https://yasma.itch.io/ratitajumper-final-final-ahorasiquesi",
  },
  {
    title: "Innerself",
    tags: ["Game jam"],
    image: "media/itchio/innerself.png",
    link: "https://yasma.itch.io/innerselves",
  },
  {
    title: "Mecabeat",
    tags: ["Rhythm game"],
    image: "media/itchio/mecabeat.png",
    link: "https://yasma.itch.io/mecabeat",
  },
];

const facts = [
  "My first game development engine was GameMaker. The second was Wario Ware: DIY.",
  "I'm always in some sort of idle dance, <nobr>Cuphead-style</nobr>.",
  "Someone abandoned a duck on our yard once, so we adopted it for a year. Its name was Colorines.",
  "I'm a certified wedge cheese hater.",
  "Two of my favorite game franchises are Dark Souls and Kirby. Maybe opposites attract?",
  "People say I have the softest cheeks they have ever seen. I agree.",
  "I love cooking with bananas as an ingredient.",
  "Some of my favorite Pokémon are Whimsicott, Rotom and Porygon2.",
  "Almost all of my daily music listening is comprised of game soundtracks.",
];

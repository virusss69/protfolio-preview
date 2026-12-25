/**
 * ============================================================================
 * VIRUS PORTFOLIO — CENTRALIZED DATA FILE
 * ============================================================================
 * Edit THIS file to update:
 *   - Personal brand info & contact links
 *   - Portrait image & client logo paths
 *   - Testimonials (add real approved quotes to `testimonials[].quote`)
 *   - Project order, descriptions, roles & YouTube video URLs
 *
 * Supported YouTube formats in `videos[i].url`:
 *   - "https://www.youtube.com/watch?v=VIDEO_ID&t=39s"
 *   - "https://youtu.be/VIDEO_ID"
 *   - "https://youtube.com/shorts/VIDEO_ID"
 *   - "https://www.youtube.com/embed/VIDEO_ID"
 *   - "VIDEO_ID" (raw 11-character ID)
 * ============================================================================
 */

window.VIRUS_DATA = {
  profile: {
    fullName: "KARIIM HATEM",
    artistName: "VIRUS",
    title: "Video Editor & Motion Graphics Designer",
    headlineLines: [
      "I DON'T JUST EDIT VIDEOS.",
      "I BUILD VISUAL STORIES."
    ],
    tagline: "Creative thinking. Thoughtful editing. Stories that connect.",
    sinceYear: "2016",
    portrait: "public/profile.png",
    portraitAlt: "Portrait of KARIIM HATEM (VIRUS) wearing black sunglasses and a dark hoodie under dramatic red lighting",
    portraitWidth: 1071,
    portraitHeight: 1469
  },

  /**
   * TESTIMONIALS — Section 2 (immediately after Hero)
   * Four balanced cards — all confirmed client feedback.
   */
  testimonials: {
    eyebrow: "01 / Testimonials",
    title: "TESTIMONIALS",
    intro: "Words from people I've worked with.",
    items: [
      {
        id: "bmo",
        name: "BMO",
        subtitle: "Creator Collaboration",
        logo: "public/bmo.jpg",
        logoAlt: "BMO avatar",
        logoStyle: "circle",
        quote: "The editing made the content more engaging and gave it a much better flow. Everything felt polished and came together really well.",
        status: "confirmed",
        approved: true,
        statusLabel: "Confirmed Client Feedback",
        projectSlug: "bmo"
      },
      {
        id: "yorik",
        name: "YORIK",
        nameAr: "\u064a\u0648\u0631\u064a\u0643",
        subtitle: "Saudi Company",
        logo: "public/York.png",
        logoAlt: "Yorik company logo",
        logoStyle: "light-wide",
        quote: "We really liked the creative direction and the overall look of the videos. Everything felt clean, modern, and well put together.",
        status: "confirmed",
        approved: true,
        statusLabel: "Confirmed Client Feedback",
        projectSlug: "yorik"
      },
      {
        id: "tenfold",
        name: "TENFOLD",
        subtitle: "Business Talking Head",
        logo: "public/tenfold.jpg",
        logoAlt: "Tenfold logo",
        logoStyle: "dark-square",
        quote: "The editing made a real difference in how the content was presented. Important points were highlighted naturally, keeping the videos engaging without losing the core message.",
        status: "confirmed",
        approved: true,
        statusLabel: "Confirmed Client Feedback",
        projectSlug: "tenfold"
      },
      {
        id: "classdojo",
        name: "CLASSDOJO",
        subtitle: "Client Feedback",
        logo: "public/class dojo.jpeg",
        logoAlt: "ClassDojo logo",
        logoStyle: "light-square",
        quote: "You're so talented!",
        status: "confirmed",
        approved: true,
        statusLabel: "Confirmed Client Feedback",
        projectSlug: "classdojo"
      }
    ]
  },

  contact: {
    eyebrow: "06 / Contact",
    headline: "Have a project in mind?",
    headlineAccent: "Let's make something meaningful.",
    email: "viirusss69@gmail.com",
    emailHref: "mailto:viirusss69@gmail.com",
    phoneDisplay: "01127567787",
    phoneHref: "https://wa.me/201127567787",
    instagram: {
      label: "Instagram",
      handle: "@kvriim_v",
      url: "https://www.instagram.com/kvriim_v/"
    },
    facebook: {
      label: "Facebook",
      handle: "kar.em.3139",
      url: "https://www.facebook.com/kar.em.3139/"
    },
    discord: {
      label: "Discord",
      username: "viirruss."
    }
  },

  about: {
    eyebrow: "03 / About Me",
    pullQuote: "Editing is more than arranging clips.",
    markers: [
      { label: "Started Editing", value: "2016" },
      { label: "Core Craft", value: "Editing · Motion Graphics · Storytelling" },
      { label: "Content Range", value: "Documentary · Motion Graphics · Business Talking Head · Gaming · Creative Storytelling" }
    ],
    paragraphs: [
      "I'm Kariim Hatem, also known as VIRUS \u2014 a Video Editor and Motion Graphics Designer with a passion for turning ideas into visual stories.",
      "Since starting my editing journey in 2016, I've explored different styles of content, from documentary storytelling and business videos to gaming edits and motion-driven creative projects.",
      "I believe good editing is more than arranging clips. It's about understanding the message, finding the right rhythm, and creating an experience that connects with the viewer.",
      "I approach every project with creative thinking, attention to detail, and a constant desire to improve."
    ]
  },

  experience: {
    eyebrow: "04 / Experience",
    company: "Pixels",
    progressionLabel: "Video Editor \u2192 Project Manager",
    stages: [
      {
        step: "01",
        role: "Video Editor",
        summary: "Started within the Pixels editing team, delivering video edits before stepping into a production management role after approximately one month."
      },
      {
        step: "02",
        role: "Project Manager",
        summary: "Promoted after approximately one month to support creative review, workflow planning, editor pairing, and production coordination across the team."
      }
    ],
    responsibilities: [
      "Helped review videos after editors completed them.",
      "Planned and distributed projects across the team.",
      "Selected suitable editors based on the style and needs of each project.",
      "Participated in recruiting new team members.",
      "Worked in a team environment and helped manage production workflows."
    ]
  },

  expertise: {
    eyebrow: "05 / Expertise & Skills",
    primary: [
      {
        index: "01",
        title: "Video Editing",
        note: "Pacing, narrative structure, rhythm, and clarity across business talking-head edits, documentaries, gaming, and vertical reels."
      },
      {
        index: "02",
        title: "Motion Graphics",
        note: "Purposeful animation, visual metaphors, highlighted key points, and graphic systems built in After Effects."
      },
      {
        index: "03",
        title: "Storytelling",
        note: "Shaping ideas into engaging sequences that keep viewers invested and communicate the core message clearly."
      }
    ],
    additional: [
      {
        index: "04",
        title: "Sound Design",
        note: "Audio layering, hits, transitions, and timing that give edits texture and momentum."
      },
      {
        index: "05",
        title: "Color Grading",
        note: "Balancing footage, shaping mood, and keeping every frame visually cohesive."
      },
      {
        index: "06",
        title: "Creative Planning",
        note: "Breaking down ideas, defining visual direction, and planning execution before touching the timeline."
      },
      {
        index: "07",
        title: "Project Management",
        note: "Reviewing edits, distributing assignments, pairing editors with fitting styles, and coordinating team workflows."
      }
    ]
  },

  /**
   * ==========================================================================
   * PROJECTS — 5 Projects · 12 Confirmed YouTube Videos
   * Reorder this array to change homepage order & Previous/Next navigation.
   * ==========================================================================
   */
  projects: [
    {
      slug: "tenfold",
      index: "01",
      title: "TENFOLD",
      category: "Business Talking Head",
      typeLabel: "Post-Production",
      cardLayout: "wide",
      logo: "public/tenfold.jpg",
      logoAlt: "Tenfold logo",
      logoStyle: "dark-square",
      thumbnail: "",
      shortDescription: "Business-focused talking-head content, carefully edited to emphasize key ideas, improve pacing, and keep complex topics clear and engaging through thoughtful motion graphics and post-production.",
      overview: "Business-focused talking-head content, carefully edited to emphasize key ideas, improve pacing, and keep complex topics clear and engaging through thoughtful motion graphics and post-production.",
      scopeNote: "Post-production role only. Filming, scriptwriting, and creative direction were handled externally.",
      aspect: "landscape",
      role: [
        "Video Editing",
        "Motion Graphics",
        "Sound Design",
        "Color Grading",
        "Highlighting Key Topics & Points"
      ],
      skills: [
        "Video Editing",
        "Motion Graphics",
        "Sound Design",
        "Color Grading"
      ],
      videos: [
        {
          title: "TENFOLD \u2014 Business Talking Head 01",
          url: "https://www.youtube.com/watch?v=IQCTO_vLJY4&t=39s",
          aspect: "landscape",
          formatLabel: "Long-Form"
        },
        {
          title: "TENFOLD \u2014 Business Talking Head 02",
          url: "https://www.youtube.com/watch?v=D0fW5F3OOBU&t=62s",
          aspect: "landscape",
          formatLabel: "Long-Form"
        },
        {
          title: "TENFOLD \u2014 Business Talking Head 03",
          url: "https://www.youtube.com/watch?v=N0F5R-tsW44&t=27s",
          aspect: "landscape",
          formatLabel: "Long-Form"
        },
        {
          title: "TENFOLD \u2014 Business Talking Head 04",
          url: "https://www.youtube.com/watch?v=X3bgx2dHUFU&t=876s",
          aspect: "landscape",
          formatLabel: "Long-Form"
        }
      ]
    },

    {
      slug: "classdojo",
      index: "02",
      title: "CLASSDOJO",
      category: "Long-Form & Reel",
      typeLabel: "Client Work",
      cardLayout: "standard",
      logo: "public/class dojo.jpeg",
      logoAlt: "ClassDojo logo",
      logoStyle: "light-square",
      thumbnail: "",
      shortDescription: "Four videos spanning two formats: three landscape long-form YouTube videos and one vertical Reel.",
      overview: "A multi-format collection of four videos created for ClassDojo, featuring three widescreen long-form videos alongside one vertical YouTube Short / Reel.",
      scopeNote: "Confirmed deliverables only. Specific role tags and project metrics are intentionally omitted.",
      aspect: "mixed",
      role: [],
      skills: [],
      featuredQuote: {
        text: "You\u2019re so talented!",
        attribution: "ClassDojo \u2014 Client Feedback"
      },
      videos: [
        {
          title: "ClassDojo \u2014 Vertical Reel",
          url: "https://youtube.com/shorts/RCSzBKGEaJA",
          aspect: "vertical",
          formatLabel: "Reel / Short"
        },
        {
          title: "ClassDojo \u2014 Long-Form Video 01",
          url: "https://youtu.be/spKTBJ9W5Ss",
          aspect: "landscape",
          formatLabel: "Long-Form"
        },
        {
          title: "ClassDojo \u2014 Long-Form Video 02",
          url: "https://youtu.be/kBCUJzQc2nw",
          aspect: "landscape",
          formatLabel: "Long-Form"
        },
        {
          title: "ClassDojo \u2014 Long-Form Video 03",
          url: "https://youtu.be/BXs7SoO6PoQ",
          aspect: "landscape",
          formatLabel: "Long-Form"
        }
      ]
    },

    {
      slug: "yorik",
      index: "03",
      title: "YORIK",
      titleAr: "\u064a\u0648\u0631\u064a\u0643",
      category: "Promotional Motion Graphics",
      typeLabel: "Saudi Company",
      cardLayout: "tall",
      logo: "public/York.png",
      logoAlt: "Yorik company logo",
      logoStyle: "light-wide",
      thumbnail: "",
      shortDescription: "Promotional content focused on Hajj, enhanced with motion graphics to communicate ideas visually and create a more engaging advertising-style presentation. The visual elements were designed to support the message and give the content a stronger promotional feel.",
      overview: "Promotional content focused on Hajj, enhanced with motion graphics to communicate ideas visually and create a more engaging advertising-style presentation. The visual elements were designed to support the message and give the content a stronger promotional feel.",
      scopeNote: "Motion graphics were used as a visual advertising tool to support the Hajj-related content. Filming, scriptwriting, and campaign management were handled externally.",
      aspect: "vertical",
      role: [
        "Motion Graphics",
        "Visual Enhancement",
        "Promotional Editing"
      ],
      skills: [
        "Motion Graphics",
        "Visual Enhancement",
        "Promotional Editing"
      ],
      videos: [
        {
          title: "YORIK (\u064a\u0648\u0631\u064a\u0643) \u2014 Short 01",
          url: "https://youtube.com/shorts/FMlzWA1nv3o",
          aspect: "vertical",
          formatLabel: "YouTube Short"
        },
        {
          title: "YORIK (\u064a\u0648\u0631\u064a\u0643) \u2014 Short 02",
          url: "https://youtube.com/shorts/iSrGUyqrNEI",
          aspect: "vertical",
          formatLabel: "YouTube Short"
        }
      ]
    },

    {
      slug: "bmo",
      index: "04",
      title: "BMO",
      category: "Educational Storytelling",
      typeLabel: "YouTube Feature",
      cardLayout: "wide-split",
      logo: "public/bmo.jpg",
      logoAlt: "BMO avatar",
      logoStyle: "circle",
      thumbnail: "",
      shortDescription: "An educational video about sleep, presented through a storytelling-driven editing style. The content combines scientific information with light, well-timed memes to make the subject more entertaining, relatable, and engaging without losing its educational value.",
      overview: "An educational video about sleep, presented through a storytelling-driven editing style. The content combines scientific information with light, well-timed memes to make the subject more entertaining, relatable, and engaging without losing its educational value.",
      scopeNote: "Focused on making scientific information about sleep easier and more enjoyable to follow through storytelling and subtle humor.",
      aspect: "landscape",
      role: [
        "Storytelling-focused Video Editing",
        "Narrative Pacing",
        "Light Meme Integration",
        "Entertainment and Educational Balance"
      ],
      skills: [
        "Educational Storytelling",
        "Video Editing",
        "Narrative Pacing",
        "Light Meme Integration"
      ],
      videos: [
        {
          title: "BMO \u2014 Featured Video",
          url: "https://www.youtube.com/watch?v=wRwkOYVeYOc&t=313s&pp=0gcJCfMIAYcqIYzv",
          aspect: "landscape",
          formatLabel: "Long-Form"
        }
      ]
    },

    {
      slug: "the-elements",
      index: "05",
      title: "THE ELEMENTS",
      category: "Personal Creative Project",
      typeLabel: "Self-Documentary",
      cardLayout: "feature-split",
      logo: "",
      logoAlt: "",
      logoStyle: "",
      thumbnail: "",
      shortDescription: "A personal self-documentary exploring eight interconnected elements of life through animated bars, 3D visuals, motion graphics, and subtle humor.",
      overview: "A personal self-documentary exploring how different elements of life affect and compete with each other. Centered on eight interconnected elements \u2014 Health, Time, Energy, Money, Relationships, Ambition, Mental Peace, and Security \u2014 the film uses animated bars and visual metaphors to show how improving one area of life can sometimes affect another. Combining personal storytelling, After Effects motion graphics, 3D visual elements, creative editing, and a sketch-like narrative tone with subtle humor, it stands as a personal creative experiment rather than client work.",
      scopeNote: "Personal creative project \u2014 not client work. Built to explore storytelling, motion graphics, and visual metaphors.",
      aspect: "landscape",
      role: [
        "Personal Storytelling",
        "After Effects",
        "Motion Graphics",
        "3D Visual Elements",
        "Creative Editing"
      ],
      skills: [
        "Storytelling",
        "After Effects",
        "Motion Graphics",
        "3D Visuals",
        "Creative Editing"
      ],
      elements: [
        {
          id: "health",
          name: "Health",
          note: "The physical foundation that supports every other element \u2014 often affected when ambition or urgency takes over."
        },
        {
          id: "time",
          name: "Time",
          note: "A finite resource divided across work, rest, growth, and the people who matter."
        },
        {
          id: "energy",
          name: "Energy",
          note: "Distinct from time \u2014 open hours mean little without the capacity to actually invest in them."
        },
        {
          id: "money",
          name: "Money",
          note: "Creates stability and freedom, yet pushing harder for it can quietly draw from time, energy, or peace."
        },
        {
          id: "relationships",
          name: "Relationships",
          note: "Human connection asks for presence, care, and intentional space alongside personal goals."
        },
        {
          id: "ambition",
          name: "Ambition",
          note: "The drive to build and evolve \u2014 energizing when balanced, draining when left unchecked."
        },
        {
          id: "mental-peace",
          name: "Mental Peace",
          note: "Clarity and emotional stillness that let every other part of life be genuinely experienced."
        },
        {
          id: "security",
          name: "Security",
          note: "A sense of safety and predictability that gives room to create and make thoughtful decisions."
        }
      ],
      videos: [
        {
          title: "THE ELEMENTS \u2014 Self-Documentary",
          url: "https://www.youtube.com/watch?v=N2byBzyOalI",
          aspect: "landscape",
          formatLabel: "Personal Film"
        }
      ]
    }
  ]
};

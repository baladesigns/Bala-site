/* =====================================================================
   BHALA DESIGNS - ALL SITE CONTENT LIVES IN THIS ONE FILE
   ---------------------------------------------------------------------
   You never need to touch any other file.

   - Every text has two languages:   { en: "English", ml: "മലയാളം" }
   - To ADD A VIDEO: scroll to the "videos" list, copy one { ... } block,
     paste it at the top of the list, and change the details. Keep the
     comma after the closing } and keep the quotes "like this".
   - To REMOVE a video: delete its { ... }, block.
   - Items marked  EDIT ME  are sample text. Replace them with your own.
   ===================================================================== */

window.SITE = {

  /* "en" opens the site in English first, "ml" opens it in Malayalam.
     Visitors can switch with the button at the top. */
  defaultLanguage: "en",

  brand: {
    name: "Bhala Designs",
    /* Your logo file. Put it in the images folder and change the name here.
       ("logo.jpeg" is a simple placeholder mark - EDIT ME) */
    logo:"logo.jpeg" 
  },

  instagram: {
    handle: "@bhaladesigns",
    url: [ "https://www.instagram.com/bhaladesigns/" ,"https://www.instagram.com/warr_ier_?knvt=Z293c3R2eWM5aWV2&utm_source=qr"]
  },

  contact: {
    email: "asstantengineer@gmail.com",      /* EDIT ME - please double-check this spelling */
    phones: [ "+91 8891554439"] ,
    location: {
      en: "Kuttippuram, Malappuram, Kerala, India",
      ml: "കുറ്റിപ്പുറം, മലപ്പുറം, കേരളം, ഇന്ത്യ"
    }
  },

  /* CONTACT FORM
     Leave endpoint empty ("https://formspree.io/f/mwlbkbaz") and the form opens the visitor's email app
     with the message filled in (works, but less smooth).
     For a proper form that delivers to your inbox, make a free account at
     web3forms.com (paste your key into accessKey, and set endpoint to
     "https://api.web3forms.com/submit")  OR  formspree.io (paste your form
     link into endpoint, leave accessKey empty). */
  form: {
    endpoint: "https://formspree.io/f/mwlbkbaz",
    accessKey: ""
  },

  /* ===================== YOUR TWO VIDEO SERIES ===================== */
  /* EDIT ME - rename these to your real series. Keep each id short, in
     small letters, no spaces. The videos below refer to the id. */
  series: [
    {
      id: "blueprints",
      name:    { en: "Blueprints at Noon", ml: "ബ്ലൂപ്രിന്റ്സ് അറ്റ് നൂൺ" },
      tagline: { en: "Drawings & plans decoded", ml: "ഡ്രോയിംഗുകളും പ്ലാനുകളും ലളിതമായി" },
      description: {
        en: "Short reels that open up a drawing, a plan or a structural detail and explain what every line is doing.",
        ml: "ഒരു ഡ്രോയിംഗോ പ്ലാനോ സ്ട്രക്ചറൽ ഡീറ്റെയിലോ തുറന്ന്, ഓരോ വരയും എന്തിനാണെന്ന് വിശദീകരിക്കുന്ന ചെറിയ റീലുകൾ."
      }
    },
    {
      id: "basics",
      name:    { en: "Civil Basics", ml: "സിവിൽ ബേസിക്സ്" },
      tagline: { en: "Core ideas, explained simply", ml: "അടിസ്ഥാന ആശയങ്ങൾ, ലളിതമായി" },
      description: {
        en: "Foundations, concrete, steel and site practice - the basics every student and builder should understand, in plain language.",
        ml: "ഫൗണ്ടേഷൻ, കോൺക്രീറ്റ്, സ്റ്റീൽ, സൈറ്റിലെ രീതികൾ - ഓരോ വിദ്യാർത്ഥിയും നിർമ്മാതാവും അറിയേണ്ട അടിസ്ഥാനകാര്യങ്ങൾ, ലളിതമായ ഭാഷയിൽ."
      }
    }
  ],

  /* ========================= YOUR VIDEOS =========================
     One block per reel or post. Newest date shows first.

       title  - the name shown on the card (English and Malayalam)
       series - the id of the series above ("blueprints" or "basics")
       url    - link to the reel/post on Instagram (or YouTube)
       thumb  - OPTIONAL cover picture, e.g. "images/thumbs/foundation.jpg"
                (save a screenshot of the reel in images/thumbs).
                YouTube links get their cover automatically.
       date   - YYYY-MM-DD

     The six below are SAMPLES to show how the grid looks - EDIT ME:
     replace the titles and links with your real reels.                */
  videos: [
    {
      title:  { en: "Reading a foundation plan", ml: "ഫൗണ്ടേഷൻ പ്ലാൻ വായിക്കാം" },
      series: "blueprints",
      url:    "https://www.instagram.com/bhaladesigns/",
      thumb:  "",
      date:   "2026-12-01"
    },
    {
      title:  { en: "What is a footing?", ml: "എന്താണ് ഫുട്ടിംഗ്?" },
      series: "basics",
      url:    "https://www.instagram.com/bhaladesigns/",
      thumb:  "",
      date:   "2026-11-24"
    },
    {
      title:  { en: "Column layout in 60 seconds", ml: "കോളം ലേഔട്ട് 60 സെക്കൻഡിൽ" },
      series: "blueprints",
      url:    "https://www.instagram.com/bhaladesigns/",
      thumb:  "",
      date:   "2026-11-17"
    },
    {
      title:  { en: "Why concrete needs curing", ml: "കോൺക്രീറ്റിന് ക്യൂറിംഗ് എന്തിന്?" },
      series: "basics",
      url:    "https://www.instagram.com/bhaladesigns/",
      thumb:  "",
      date:   "2026-11-10"
    },
    {
      title:  { en: "Beam and slab details", ml: "ബീം, സ്ലാബ് ഡീറ്റെയിലുകൾ" },
      series: "blueprints",
      url:    "https://www.instagram.com/bhaladesigns/",
      thumb:  "",
      date:   "2026-11-03"
    },
    {
      title:  { en: "Steel bars: the basics", ml: "സ്റ്റീൽ കമ്പികൾ: അടിസ്ഥാനങ്ങൾ" },
      series: "basics",
      url:    "https://www.instagram.com/bhaladesigns/",
      thumb:  "",
      date:   "2026-10-27"
    }
  ],

  /* ============================ HOME PAGE ============================ */
  home: {
    eyebrow: { en: "Civil engineering content", ml: "സിവിൽ എഞ്ചിനീയറിംഗ് ഉള്ളടക്കം" },
    title:   { en: "Civil engineering, explained simply.", ml: "സിവിൽ എഞ്ചിനീയറിംഗ്, ലളിതമായി." },
    intro: {
      en: "I'm Vaishnav E V, a civil engineering student from Kuttippuram. I turn drawings, foundations and site lessons into short reels in Malayalam and English.",
      ml: "ഞാൻ വൈഷ്ണവ് ഇ വി, കുറ്റിപ്പുറത്തുനിന്നുള്ള സിവിൽ എഞ്ചിനീയറിംഗ് വിദ്യാർത്ഥി. ഡ്രോയിംഗുകളും ഫൗണ്ടേഷനുകളും സൈറ്റിലെ പാഠങ്ങളും മലയാളത്തിലും ഇംഗ്ലീഷിലും ചെറിയ റീലുകളായി ഞാൻ പങ്കുവെക്കുന്നു."
    }
  },

  /* ======================= ABOUT & CONTACT PAGE ======================= */
  about: {
    /* Your photo (optional): put it in images and write its name here,
       e.g. "images/vaishnav.jpg". Leave "" to show the logo instead. */
    photo: "",
    title: { en: "About me", ml: "എന്നെക്കുറിച്ച്" },
    /* EDIT ME - this is a draft of your story. Rewrite it in your own words. */
    story: [
      {
        en: "I'm Vaishnav E V, studying Civil Engineering at MBS College, Kuttippuram, in Malappuram, Kerala.",
        ml: "ഞാൻ വൈഷ്ണവ് ഇ വി. മലപ്പുറം ജില്ലയിലെ കുറ്റിപ്പുറത്തുള്ള എം.ബി.എസ്. കോളേജിൽ സിവിൽ എഞ്ചിനീയറിംഗ് പഠിക്കുന്നു."
      },
      {
        en: "I started Bhala Designs to share what I learn along the way - a foundation plan in CAD, a structural detail, a lesson from the field - as short videos anyone can follow.",
        ml: "ഞാൻ പഠിക്കുന്നത് പങ്കുവെക്കാനാണ് Bhala Designs തുടങ്ങിയത് - CAD-ൽ വരച്ച ഒരു ഫൗണ്ടേഷൻ പ്ലാൻ, ഒരു സ്ട്രക്ചറൽ ഡീറ്റെയിൽ, സൈറ്റിൽ നിന്നുള്ള ഒരു പാഠം - ആർക്കും മനസ്സിലാകുന്ന ചെറിയ വീഡിയോകളായി."
      },
      {
        en: "I make the videos in Malayalam and English so more students and builders back home can learn alongside me.",
        ml: "എന്നോടൊപ്പം പഠിക്കാൻ നാട്ടിലെ കൂടുതൽ വിദ്യാർത്ഥികൾക്കും നിർമ്മാണരംഗത്തുള്ളവർക്കും കഴിയുന്നതിനായി ഞാൻ വീഡിയോകൾ മലയാളത്തിലും ഇംഗ്ലീഷിലും ചെയ്യുന്നു."
      }
    ],
    /* The little badges under your story. Add or remove freely. */
    facts: [
      { en: "Civil Engineering student", ml: "സിവിൽ എഞ്ചിനീയറിംഗ് വിദ്യാർത്ഥി" },
      { en: "MBS College, Kuttippuram",  ml: "എം.ബി.എസ്. കോളേജ്, കുറ്റിപ്പുറം" },
      { en: "Malayalam + English",       ml: "മലയാളം + ഇംഗ്ലീഷ്" }
    ]
  },

  /* ===================== BUTTONS, LABELS, MENU =====================
     Small pieces of text used around the site. Change only if you like. */
  ui: {
    titleHome:    { en: "Home", ml: "ഹോം" },
    titleVideos:  { en: "Videos", ml: "വീഡിയോകൾ" },
    titleAbout:   { en: "About & Contact", ml: "പരിചയം & ബന്ധപ്പെടാം" },

    langButton:   { en: "മലയാളം", ml: "English" },
    langLabel:    { en: "Switch to Malayalam", ml: "Switch to English" },

    follow:       { en: "Follow on Instagram", ml: "ഇൻസ്റ്റാഗ്രാമിൽ ഫോളോ ചെയ്യൂ" },
    watchVideos:  { en: "Watch the videos", ml: "വീഡിയോകൾ കാണൂ" },

    seriesHeading:{ en: "My two series", ml: "എന്റെ രണ്ട് സീരീസുകൾ" },
    watchSeries:  { en: "Watch this series", ml: "ഈ സീരീസ് കാണൂ" },
    videoCount:   { en: "videos", ml: "വീഡിയോകൾ" },
    latest:       { en: "Latest reels", ml: "പുതിയ റീലുകൾ" },
    seeAll:       { en: "See all videos", ml: "എല്ലാ വീഡിയോകളും കാണൂ" },
    followHeading:{ en: "Learn with me, one reel at a time", ml: "ഓരോ റീലിലൂടെയും എന്നോടൊപ്പം പഠിക്കൂ" },
    followText:   { en: "New reels land on Instagram every week.", ml: "പുതിയ റീലുകൾ ഇൻസ്റ്റാഗ്രാമിൽ എത്തിക്കൊണ്ടിരിക്കും." },

    videosHeading:{ en: "Videos", ml: "വീഡിയോകൾ" },
    videosIntro:  { en: "Tap any reel to watch it on Instagram.", ml: "ഏതെങ്കിലും റീലിൽ ടാപ്പ് ചെയ്ത് ഇൻസ്റ്റാഗ്രാമിൽ കാണാം." },
    filterAll:    { en: "All", ml: "എല്ലാം" },
    watchOn:      { en: "Watch on Instagram", ml: "ഇൻസ്റ്റാഗ്രാമിൽ കാണൂ" },
    noVideos:     { en: "No videos here yet.", ml: "ഇവിടെ ഇതുവരെ വീഡിയോകളില്ല." },

    contactHeading:{ en: "Questions & collaborations", ml: "സംശയങ്ങളും സഹകരണങ്ങളും" },
    contactIntro:  { en: "Have a doubt about a video, or want to work together? Send me a message.", ml: "ഒരു വീഡിയോയെക്കുറിച്ച് സംശയമുണ്ടോ, അല്ലെങ്കിൽ ഒന്നിച്ച് പ്രവർത്തിക്കണോ? എനിക്ക് ഒരു സന്ദേശം അയയ്ക്കൂ." },
    fName:        { en: "Your name", ml: "പേര്" },
    fEmail:       { en: "Your email", ml: "ഇമെയിൽ" },
    fTopic:       { en: "What is it about?", ml: "വിഷയം" },
    topicQuestion:{ en: "A question", ml: "ഒരു ചോദ്യം" },
    topicCollab:  { en: "A collaboration", ml: "സഹകരണം" },
    topicOther:   { en: "Something else", ml: "മറ്റുള്ളവ" },
    fMessage:     { en: "Your message", ml: "സന്ദേശം" },
    send:         { en: "Send message", ml: "സന്ദേശം അയയ്ക്കൂ" },
    sending:      { en: "Sending...", ml: "അയയ്ക്കുന്നു..." },
    thanks:       { en: "Thank you! Your message has been sent.", ml: "നന്ദി! നിങ്ങളുടെ സന്ദേശം അയച്ചു." },
    error:        { en: "Something went wrong. Please try again, or email me directly.", ml: "എന്തോ പിശക് സംഭവിച്ചു. വീണ്ടും ശ്രമിക്കുക, അല്ലെങ്കിൽ നേരിട്ട് ഇമെയിൽ ചെയ്യുക." },
    reachDirect:  { en: "Reach me directly", ml: "നേരിട്ട് ബന്ധപ്പെടാം" },
    footerNote:   { en: "Civil engineering content from Kerala", ml: "കേരളത്തിൽ നിന്നുള്ള സിവിൽ എഞ്ചിനീയറിംഗ് ഉള്ളടക്കം" }
  }
};

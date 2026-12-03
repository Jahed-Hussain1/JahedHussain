/* ===================================================================
 * SITE DATA: everything you edit lives in this file.
 * Blocks below: SITE_CONFIG (name, menu, footer), ABOUT_BACKGROUND,
 * ABOUT_INFO, PORTFOLIO_SECTIONS and PORTFOLIO_VIDEOS.
 * =================================================================== */

/* TOP-LEFT NAME + MENU LINKS + BOTTOM-LEFT FOOTER TEXT */
window.SITE_CONFIG = {

    // Top-left name. For a logo image instead, set logo: "assets/logos/my-logo.png"
    // (text is then used only if the image fails to load).
    brand: {
        text: "Jahed Hussain",        // <-- change this
        logo: "",
        logoHeight: 28,          // logo height in px
        showDot: true            // the little red dot before the text
    },

    // Menu links. Edit labels, change where they go, add or delete lines.
    // The first one is shown as the "current" page.
    nav: [
        { label: "Home",    href: "#" },
        { label: "Work",    href: "#pf-rows" },
        // { label: "About",   href: "./about.html" }, //
        { label: "Contact", href: "contact.html" }
    ],

    // Bottom-left text. Social icons are OFF; to bring some back, add e.g.
    // social: [ { icon: "fab fa-instagram", href: "https://instagram.com/you", label: "Instagram" } ]
    footer: {
        title: "Showreel",       // bold line
        text: "Video editing portfolio.",   // line under it
        social: []
    },

    // LIVE VIEW COUNTS (optional). When true, the site reads data/views.json, which a scheduled
    // GitHub Action keeps up to date for your YouTube videos. If the file is missing or empty,
    // the manual "views" numbers below are used. See README-VIEWS.md.
    liveViews: { enabled: true, file: "data/views.json" },

    // CONTACT PAGE (contact.html). Your email address is NOT stored on the site.
    // Messages go through a form service that forwards them to your inbox.
    //   1. Go to https://web3forms.com, enter your email, and they send you an "access key".
    //   2. Paste that key below. (It is designed to be public, so it is safe in this file.)
    //   Prefer Formspree? Set provider: "formspree" and paste its form URL into formspreeEndpoint.
    contact: {
        enabled: false,                     // false = no Contact link/button anywhere. Set to true when you're ready (and add the key below).
        provider: "web3forms",              // "web3forms" or "formspree"
        accessKey: "",                      // <-- paste your Web3Forms access key here
        formspreeEndpoint: "",              // only if provider is "formspree", e.g. "https://formspree.io/f/abcdwxyz"
        title: "Let's work together",
        intro: "Have a project in mind? Tell me about it and I'll get back to you.",
        topics: ["Video editing", "Thumbnail design", "Collaboration", "Something else"],
        successMessage: "Thanks for getting in touch. I'll reply as soon as I can.",
        // Optional icons under the form, e.g. { icon: "fab fa-tiktok", href: "https://tiktok.com/@you", label: "TikTok" }
        links: []
    }
};

/* TOP BANNER BACKGROUND: random, scrolling, blurred thumbnails */
window.ABOUT_BACKGROUND = {
    mode: "thumbnails",     // "thumbnails" = your video thumbnails | "images" = the old ABOUT_IMAGES photos
    blur: 12,               // blur strength in px (0 = sharp, 20 = very soft)
    rows: 1,                // 1 = big images in one row, 2 or 3 = smaller images in stacked rows
    secondsPerImage: 15      // scroll speed: higher = slower
};

/* SHORTENED TEXT UNDER YOUR NAME: replace your existing window.ABOUT_INFO block with this */
window.ABOUT_INFO = {
    name: "Jahed Hussain",
    tagline: "Digital Content Producer · Video Content Specialist",
    bio: "Experience delivering digital content for globally recognised brands, including Sony Pictures Television and NBC Universal, through agency partnerships. \n\nHere are some of the work I've edited, created thumbnails for and published.",
    ctaContactLabel: "Contact",
    ctaContactHref: "contact.html"
};


/* -------------------------------------------------------------------
 * 2. SECTIONS — controls what rows exist, their order, and which
 *    category of video falls into each one.
 *
 *    TO ADD A SECTION:    add a new object to this array.
 *    TO REMOVE A SECTION: delete its object (or comment it out).
 *    TO REORDER SECTIONS: reorder the objects — rows render top to
 *                          bottom in this exact order.
 *
 *    `categories` must match the `category` value used on the videos
 *    below. A video only needs ONE matching category to appear.
 * ------------------------------------------------------------------- */
window.PORTFOLIO_SECTIONS = [
    { id: "youtube",              title: "YouTube",           logo: "assets/logos/youtube.png",            categories: ["YouTube"] },
    { id: "tiktok",               title: "TikTok",            logo: "assets/logos/tiktok.png",             categories: ["TikTok"] },
    { id: "swathq",               title: "S.W.A.T H.Q.",      categories: ["swathq"] },
    { id: "breaking-bad",         title: "Breaking Bad",      pillText: true, pillColor: "#2fa84f" logo: "assets/logos/breaking-bad.png",       logoScale: 1.6,                    categories: ["breaking-bad"] },
    { id: "thumbnail-ideas",      title: "Thumbnail Ideas",   categories: ["Thumbnail Ideas"] },
    { id: "youtube-kids",         title: "YouTube Kids",      logo: "assets/logos/youtube-kids.png",       categories: ["YouTube Kids"] }
];


/* -------------------------------------------------------------------
 * 3. VIDEOS — TO ADD A VIDEO: copy an object below and fill it in.
 *              TO REMOVE A VIDEO: delete its object.
 *              Order within a section follows the order here.
 *
 *    Fields:
 *      id          unique string, no spaces
 *      title       shown on the card and in the player
 *      description shown in the player modal
 *      category    must match a `categories` entry in PORTFOLIO_SECTIONS
 *      orientation "16:9" for normal video, "9:16" for vertical/TikTok
 *      thumbnail   image URL or local path — use a real high-res still
 *                  from the edit (1280x720 for 16:9, 720x1280 for 9:16)
 *      duration    display text, e.g. "2:14"
 *      views       a number — placeholder until a real view-count API
 *                  is wired up. Shown formatted, e.g. "1.2M views"
 *      source      how to play it when clicked:
 *        { type: "mp4",     src: "videos/my-edit.mp4" }
 *        { type: "youtube", id: "dQw4w9WgXcQ" }
 *        { type: "vimeo",   id: "76979871" }
 *        { type: "tiktok",  id: "7123456789012345678" }
 * ------------------------------------------------------------------- */
window.PORTFOLIO_VIDEOS = [
    // ---- YouTube ----
    {
        id: "the-most-romantic-gestures-from-christian",
        title: "The MOST Romantic Gestures from Christian...",
        description: "Christian Greys grand romantic gestures never fail to impress, from helicopters and...",
        category: "YouTube",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/romantic-gestures.webp",
        duration: "26:31",
        views: 670211,
        source: { type: "youtube", id: "UtBH90wKSFU" }
    },
    {
        id: "the-most-inappropriate-moments-from-ted-&",
        title: "The MOST Inappropriate Moments from Ted &...",
        description: "Ted and Ted 2 push comedy way past the line, delivering some of the most outrageous...",
        category: "YouTube",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/inappropriate-moments.webp",
        duration: "19:40",
        views: 266553,
        source: { type: "youtube", id: "fI1I5gAj-Hk" }
    },
    {
        id: "best-of-karen's-family-will-&-grace",
        title: "Best of Karen's Family | Will & Grace...",
        description: "Join us for the best moments of Karens family in Will & Grace...",
        category: "YouTube",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/karens-family.webp",
        duration: "25:29",
        views: 118974,
        source: { type: "youtube", id: "u3I1uelmU6w" }
    },
    {
        id: "fast-and-furious-but-its-just-doms-1970-charger",
        title: "Fast and Furious But It's Just Dom's 1970 Charger...",
        description: "From near-misses with speeding trains to impossible heists and explosive showdowns...",
        category: "YouTube",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/doms-charger.webp",
        duration: "25:06",
        views: 50664,
        source: { type: "youtube", id: "KVYHNjGNmzw" }
    },
    {
        id: "first-kiss-fifty-shades-of-grey-romcoms",
        title: "First Kiss | Fifty Shades of Grey (2015) | RomComs",
        description: "Anastasia's (Dakota Johnson) relationship with Christian Grey (Jamie Dornan) starts...",
        category: "YouTube",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/first-kiss.webp",
        duration: "5:13",
        views: 1058886,
        source: { type: "youtube", id: "ZL4g987LSnk" }
    },
    {
        id: "torrance-and-cliff-the-meet-cute-bring-it-on-romcoms",
        title: "Torrance & Cliff: The Meet-Cute | Bring It On | RomComs",
        description: "💫 The moment it all began! Torrance and Cliffs unforgettable meet-cute...",
        category: "YouTube",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/meetcute.webp",
        duration: "9:33",
        views: 108619,
        source: { type: "youtube", id: "g7GA-Zwt2EQ" }
    },
    {
        id: "defying-the-rules-of-physics-in-the-fast-and-furious",
        title: "Defying The Rules of Physics in The Fast & Furious...",
        description: "From street racing stunts to physics-defying action scenes, the Fast & Furious franchise has delivered...",
        category: "YouTube",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/defying-gravity.webp",
        duration: "42:01",
        views: 74462,
        source: { type: "youtube", id: "hRrcWmGTpIw" }
    },
    {
        id: "bruce-vs.-evan-almighty-big-screen-laughs",
        title: "Bruce VS. Evan Almighty | Big Screen Laughs",
        description: "Bruce and Evan Baxter both get divine powers, but they handle them in very different ways....",
        category: "YouTube",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/bruce-evan.webp",
        duration: "20:20",
        views: 17637,
        source: { type: "youtube", id: "cxi5OP4ZrcY" }
    },
    {
        id: "funniest-moments-from-the-cornetto-trilogy-big-screen-laughs",
        title: "Funniest Moments from the Cornetto Trilogy | Big Screen Laughs",
        description: "Relive the funniest moments from the Cornetto Trilogy, featuring Shaun of the Dead.....",
        category: "YouTube",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/cornetto.webp",
        duration: "28:55",
        views: 85711,
        source: { type: "youtube", id: "ZozI-j0mxzM" }
    },
    {
        id: "bttf",
        title: "Doc's Funniest Moments | Back To The Future",
        description: "Great Scott! ⚡️ Take a trip through time with Doc Emmett Browns most hilarious moments....",
        category: "YouTube",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/bttf.webp",
        duration: "20:36",
        views: 45591,
        source: { type: "youtube", id: "edxY_G5V8vE" }
    },















    // ---- TikTok (vertical) ----
    {
        id: "genv-elevated",
        title: "this isnt x-men, this is #genv 💥",
        category: "TikTok",
        orientation: "9:16",
        thumbnail: "assets/tiktok/GENV.mp4",
        thumbnailTime: 12.4, 
        duration: "0:28",
        source: { type: "mp4", src: "assets/tiktok/GENV.mp4" }
    },    
    {
        id: "twisted-metal-best-buds",
        title: "pov: your best bud's explaining why you're best buds ",
        category: "TikTok",
        orientation: "9:16",
        thumbnail: "assets/tiktok/thumbnails/twisted-metal-best-buds.webp",
        duration: "0:09",
        views: 2284567,
        source: { type: "tiktok", id: "7522892937626209558" }
    },
    {
        id: "twisted-metal-new-hair",
        title: "new hair who dis 🔥",
        category: "TikTok",
        orientation: "9:16",
        thumbnail: "assets/tiktok/thumbnails/twisted-metal-new-hair.webp",
        duration: "0:12",
        views: 1264726,
        source: { type: "tiktok", id: "7524648554506358038" }
    },
    {
        id: "mic-drop",
        title: "mic drop 🎤 happy birthday #aaronpaul",
        category: "TikTok",
        orientation: "9:16",
        thumbnail: "assets/tiktok/thumbnails/mic-drop.webp",
        duration: "0:30",
        views: 1260700,
        source: { type: "tiktok", id: "7541370242862189846" }
    },

    {
        id: "who-remembers-him",
        title: "who remembers him in this? 👀",
        category: "TikTok",
        orientation: "9:16",
        thumbnail: "assets/tiktok/thumbnails/who-remembers-him.webp",
        duration: "0:19",
        views: 1204466,
        source: { type: "tiktok", id: "7621129800052198678" }
    },
    {
        id: "no-context",
        title: "no-context sweet tooth",
        category: "TikTok",
        orientation: "9:16",
        thumbnail: "assets/tiktok/thumbnails/no-context.webp",
        duration: "0:30",
        views: 1260096,
        source: { type: "tiktok", id: "7582543600211283222" }
    },
    {
        id: "levelled-up",
        title: "pov: your girl levelled up",
        category: "TikTok",
        orientation: "9:16",
        thumbnail: "assets/tiktok/thumbnails/levelled-up.webp",
        duration: "0:25",
        views: 684457,
        source: { type: "tiktok", id: "7559572382126476566" }
    },
    {
        id: "bouncers",
        title: "bouncers at the club be like",
        category: "TikTok",
        orientation: "9:16",
        thumbnail: "assets/tiktok/thumbnails/bouncers.webp",
        duration: "0:08",
        views: 438716,
        source: { type: "tiktok", id: "7532046445592038678" }
    },

    {
        id: "lucy-liu",
        title: "lucy liu is the og internet girl",
        category: "TikTok",
        orientation: "9:16",
        thumbnail: "assets/tiktok/thumbnails/lucy-liu.webp",
        duration: "0:19",
        views: 358969,
        source: { type: "tiktok", id: "7577347259474545922" }
    },

    {
        id: "falcon",
        title: "falcon, rosa, and samoa joe walk into a bar",
        category: "TikTok",
        orientation: "9:16",
        thumbnail: "assets/tiktok/thumbnails/falcon.webp",
        duration: "0:44",
        views: 367435,
        source: { type: "tiktok", id: "7532047441575677206" }
    },
    {
        id: "pizza",
        title: "when #pizza is life 🍕",
        category: "TikTok",
        orientation: "9:16",
        thumbnail: "assets/tiktok/thumbnails/pizza.webp",
        duration: "0:45",
        views: 312337,
        source: { type: "tiktok", id: "7530184283424623894" }
    },
    {
        id: "outlander1",
        title: "#clairefraser stands on business 🔥",
        category: "TikTok",
        orientation: "9:16",
        thumbnail: "assets/tiktok/thumbnails/outlander1.webp",
        duration: "0:40",
        views: 142897,
        source: { type: "tiktok", id: "7613710717044215062" }
    },
    {
        id: "outlander2",
        title: "This reunion hit different 🔥",
        category: "TikTok",
        orientation: "9:16",
        thumbnail: "assets/tiktok/thumbnails/reunion.webp",
        duration: "0:40",
        views: 99233,
        source: { type: "tiktok", id: "7532520055846784278" }
    },
















    // ---- YouTube Kids ----
    {
        id: "Tim Visits Baby Corp",
        title: "Tim Visits Baby Corp in the Sky...",
        description: "Tim (Miles Bakshi) is whisked away to BabyCorp in the sky by his little brother, Boss Baby...",
        category: "YouTube Kids",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/Tim-Visits-Baby-Corp.webp",
        duration: "4:57",
        views: 1760107,
        source: { type: "youtube", id: "5VEc_06oje4" }
    },
    {
        id: "food-scenes",
        title: "Funniest Food Scenes from The Secret Life of Pets...",
        description: "Enjoy the funniest food scenes from The Secret Life of Pets and The Secret Life of Pet...",
        category: "YouTube Kids",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/food-scenes.webp",
        duration: "19:44",
        views: 840903,
        source: { type: "youtube", id: "85kDLfjvKb8" }
    },
    {
        id: "finalscene",
        title: "Casper Saves Kat and Becomes Human!",
        description: "In this touching final scene, Kat (Christina Ricci) finally gets to dance with Casper...",
        category: "YouTube Kids",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/finalscene.webp",
        duration: "10:10",
        views: 729522,
        source: { type: "youtube", id: "u5OgX6i_CgM" }
    },
    {
        id: "po-tigress",
        title: "Best of Po & Tigress's Friendship Journey...",
        description: "Po and Tigress share one of the most powerful friendships in the Kung Fu Panda trilogy....",
        category: "YouTube Kids",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/po-tigress.webp",
        duration: "29:36",
        views: 698332,
        source: { type: "youtube", id: "uq6LwLcfjCI" }
    },
    {
        id: "tim-ted",
        title: "Best of Tim VS Ted! | Boss Baby (2017)",
        description: "Sibling rivalry gets a hilarious upgrade when Tim takes on his suit-wearing baby...",
        category: "YouTube Kids",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/tim-ted.webp",
        duration: "9:37",
        views: 581455,
        source: { type: "youtube", id: "8xEz5uzt_2c" }
    },
    {
        id: "cartoon-songs",
        title: "The Most Addictive Cartoon Songs Ever...",
        description: "From iconic movie soundtracks to unforgettable animated musical moments...",
        category: "YouTube Kids",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/cartoon-songs.webp",
        duration: "39:42",
        views: 401671,
        source: { type: "youtube", id: "SgtHl1C5oUM" }
    },
    {
        id: "dreamworks-songs",
        title: "The Best Dreamworks Animated Songs EVER...",
        description: "Enjoy over 1 hour of the best DreamWorks animated songs...",
        category: "YouTube Kids",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/dreamworks-songs.webp",
        duration: "1:04:56",
        views: 249209,
        source: { type: "youtube", id: "mVkeVZkdejA" }
    },
    {
        id: "summer",
        title: "Kit & Sams BIG Summer Beach Adventures!...",
        description: "The Creature Cases full episodes now playing on Netflix!...",
        category: "YouTube Kids",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/summer.webp",
        duration: "1:02:32",
        views: 139128,
        source: { type: "youtube", id: "-UW0GEHDkUE" }
    },
    {
        id: "heists",
        title: "Best of the Heists from the Despicable Me Movie...",
        description: "Grus greatest criminal masterminds moments are on full display...",
        category: "YouTube Kids",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/heists.webp",
        duration: "30:05",
        views: 132685,
        source: { type: "youtube", id: "F5DNxbgtLiI" }
    },
    {
        id: "mario",
        title: "First And Last Scene | The Super Mario Bros. Movie (2023)...",
        description: "Relive the beginning and the end of Super Mario in one video! 🎮...",
        category: "YouTube Kids",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/mario.webp",
        duration: "10:08",
        views: 745808,
        source: { type: "youtube", id: "CY1mTn7v_I4" }
    },
































    // ---- Breaking Bad ----
    {
        id: "keep-digging-breaking-bad",
        title: "Just keep digging 🤭",
        category: "breaking-bad",
        orientation: "9:16",
        thumbnail: "assets/tiktok/keep-digging.mp4",
        duration: "0:50",
        views: 2131303,
        source: { type: "mp4", src: "assets/tiktok/keep-digging.mp4" }
    },
    {
        id: "mikes-face-breaking-bad",
        title: "Mike's face: 😳",
        category: "breaking-bad",
        orientation: "9:16",
        thumbnail: "assets/tiktok/mikes-face.mp4",
        thumbnailTime: 21,  
        duration: "0:44",
        views: 736255,
        source: { type: "mp4", src: "assets/tiktok/mikes-face.mp4" }
    },
    {
        id: "a-man-provides-breaking-bad",
        title: "#gusfring's advice of the day 🤝",
        category: "breaking-bad",
        orientation: "9:16",
        thumbnail: "assets/tiktok/a-man-provides.mp4",
        thumbnailTime: 33,  
        duration: "0:37",
        views: 696684,
        source: { type: "mp4", src: "assets/tiktok/a-man-provides.mp4" }
    },
        {
        id: "dying-man-breaking-bad",
        title: "Heisenberg warning Hank 🫣",
        category: "breaking-bad",
        orientation: "9:16",
        thumbnail: "assets/tiktok/dying-man.mp4",
        thumbnailTime: 30,  
        duration: "0:42",
        views: 533909,
        source: { type: "mp4", src: "assets/tiktok/dying-man.mp4" }
    },
        {
        id: "heated-steering-breaking-bad",
        title: "the heated steering wheel is the cherry on top 💀",
        category: "breaking-bad",
        orientation: "9:16",
        thumbnail: "assets/tiktok/heated-steering.mp4",
        thumbnailTime: 39.5,  
        duration: "0:40",
        views: 493124,
        source: { type: "mp4", src: "assets/tiktok/heated-steering.mp4" }
    },
        {
        id: "my-offer-breaking-bad",
        title: "it was no yesterday and it's no today...",
        category: "breaking-bad",
        orientation: "9:16",
        thumbnail: "assets/tiktok/my-offer.mp4",
        thumbnailTime: 6,  
        duration: "0:38",
        views: 371530,
        source: { type: "mp4", src: "assets/tiktok/my-offer.mp4" }
    },
    {
        id: "fredo-breaking-bad",
        title: "You know who to call 📞",
        category: "breaking-bad",
        orientation: "9:16",
        thumbnail: "assets/tiktok/fredo.mp4",
        thumbnailTime: 33,  
        duration: "0:35",
        views: 247399,
        source: { type: "mp4", src: "assets/tiktok/fredo.mp4" }
    },
        {
        id: "happy-meals-breaking-bad",
        title: "he always wanted more 💰",
        category: "breaking-bad",
        orientation: "9:16",
        thumbnail: "assets/tiktok/happy-meals.mp4",
        thumbnailTime: 44.5,  
        duration: "0:48",
        views: 200661,
        source: { type: "mp4", src: "assets/tiktok/happy-meals.mp4" }
    },
    {
        id: "viable-operation-breaking-bad",
        title: "Heisenberg clocked in real quick 💀",
        category: "breaking-bad",
        orientation: "9:16",
        thumbnail: "assets/tiktok/viable-operation.mp4",
        thumbnailTime: 46.5,  
        duration: "0:47",
        views: 192518,
        source: { type: "mp4", src: "assets/tiktok/viable-operation.mp4" }
    },



















    // ---- swathq ----
    {
        id: "takedowns68",
        title: "Best Takedowns of Season 6 - 8 | S.W.A.T. H.Q.",
        description: "Experience the most explosive takedowns from S.W.A.T. Seasons 6 to 8...",
        category: "swathq",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/takedowns68.webp",
        duration: "1:00:34",
        views: 324697,
        source: { type: "youtube", id: "sxoScvCnL_Y" }
    },
    {
        id: "rewatch",
        title: "Episodes You Need To Rewatch | S.W.A.T. HQ",
        description: "From bomb threats to prison lockdowns and high-stakes takedowns...",
        category: "swathq",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/rewatch.webp",
        duration: "1:07:41",
        views: 291050,
        source: { type: "youtube", id: "Re7JhHwZIb8" }
    },
    {
        id: "seasons14",
        title: "Best Moments From Seasons 1 to 4 | S.W.A.T. HQ",
        description: "Relive the greatest moments from S.W.A.T. Seasons 1 through 4...",
        category: "swathq",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/seasons14.webp",
        duration: "1:00:52",
        views: 237423,
        source: { type: "youtube", id: "pePFQOhXSp0" }
    },
    {
        id: "badass",
        title: "S.W.A.T. Women Being Badass For 60 Minutes | S.W.A.T. HQ",
        description: "Celebrate the toughest women of S.W.A.T. with an hour of...",
        category: "swathq",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/badass.webp",
        duration: "1:00:23",
        views: 175216,
        source: { type: "youtube", id: "riL2lr4ZuZA" }
    },
    {
        id: "season5",
        title: "The Best Moments From Season 5 | S.W.A.T. HQ",
        description: "From dangerous raids to emotional farewells, this compilation highlights some of the most thrilling scenes...",
        category: "swathq",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/season5.webp",
        duration: "1:00:25",
        views: 159032,
        source: { type: "youtube", id: "VRO6JIzvYpg" }
    },
    {
        id: "fanfav",
        title: "Your Fan Favorite Moments | S.W.A.T. HQ",
        description: "Hostage rescues, prison lockdowns and dangerous takedowns...",
        category: "swathq",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/fanfav.webp",
        duration: "1:03:24",
        views: 139971,
        source: { type: "youtube", id: "fiWEIwrIVWs" }
    },
    {
        id: "coolest-fights",
        title: "Coolest Fights of Every Season | S.W.A.T. HQ",
        description: "From Season 1 through Season 8, these are the coolest fights...",
        category: "swathq",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/coolest-fights.webp",
        duration: "1:00:25",
        views: 104231,
        source: { type: "youtube", id: "8Bj6-EPY0Vc" }
    },
    {
        id: "season7",
        title: "The Best Moments From Season 7 | S.W.A.T. HQ",
        description: "Here are some of the best moments from season 7, featuring intense missions...",
        category: "swathq",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/season7.webp",
        duration: "47:45",
        views: 91637,
        source: { type: "youtube", id: "x8KOq_Om6x8" }
    },
    {
        id: "hondo-charge",
        title: "Hondo Taking Charge For 55 Minutes Straight | S.W.A.T. HQ",
        description: "Hondo is at his very best in this action-packed S.W.A.T. compilation...",
        category: "swathq",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/hondo-charge.webp",
        duration: "55:02",
        views: 76063,
        source: { type: "youtube", id: "oD1GgCUU0No" }
    },
    {
        id: "season-6",
        title: "Season 6 Highlights | S.W.A.T. HQ",
        description: "Relive the adrenaline rushes, continuous tension and non-stop action...",
        category: "swathq",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/season-6.webp",
        duration: "39:26",
        views: 72558,
        source: { type: "youtube", id: "W4FZWZlElng" }
    },





















    // ---- Thumbnail Ideas ----
    {
        id: "gta 6 hidden items",
        title: "GTA 6: This SECRET Item Is Easy to Miss!",
        description: "GTA 6 is packed with hidden items, secret discoveries, and secrets that you won't want to miss...",
        category: "Thumbnail Ideas",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/OT/GTA-6-Hidden-Items.jpg",
        btt: "btt/gta6-hidden-items.html"
    },
    {
        id: "gta6-overpowered",
        title: "The Most BROKEN Ability in GTA 6!",
        description: "There's one ability in GTA 6 that could completely change the way you play! 🤯...",
        category: "Thumbnail Ideas",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/OT/GTA-6-overpowered.jpg",
    },
    {
        id: "gta6-wanted-level",
        title: "NEVER Get Busted Again! GTA 6 Wanted Level Trick!",
        description: "Tired of the police chasing you around in GTA 6? 🚔...",
        category: "Thumbnail Ideas",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/OT/gta6-lose-instantly-1.jpg",
        btt: "btt/gta6-wanted-level.html",
    },
    {
        id: "gta6-v-rdr2",
        title: "Jason vs Arthur Morgan: Rockstar's MOST DANGEROUS Character?",
        description: "Jason Duval vs Arthur Morgan... but which Rockstar character is REALLY the most dangerous? 🔥...",
        category: "Thumbnail Ideas",
        orientation: "16:9",
       thumbnail: "assets/thumbnails/OT/Jason-VS-Arthur.jpg",
    },
    {
        id: "dbd-blight-story",
        title: "Blight's HORRIFYING Story Is DARKER Than You Think… (DBD Lore)",
        description: "A brilliant mind. An obsession with science. An experiment that changed everything....",
        category: "Thumbnail Ideas",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/OT/blight-story.jpg",
    },
    {
        id: "dbd-new-perk",
        title: "Is This the Most Broken Perk in Dead by Daylight?",
        description: "Dead by Daylight might have a new problem… because this perk is INSANELY strong!...",
        category: "Thumbnail Ideas",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/OT/new-perk.jpg",
    },
    {
        id: "dbd-100-percent",
        title: "Escape 100% of Your DBD Games by Doing THIS…",
        description: "Want to escape more games in Dead by Daylight? Then you NEED to start doing this!...",
        category: "Thumbnail Ideas",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/OT/100-percent.jpg",
    },
    {
        id: "dbd-most-played",
        title: "Everyone Plays Sable… But Is She Actually Worth It?",
        description: "Why does EVERYONE seem to play Sable Ward in Dead by Daylight?...",
        category: "Thumbnail Ideas",
        orientation: "16:9",
        thumbnail: "assets/thumbnails/OT/most-played.jpg",
    },
























];

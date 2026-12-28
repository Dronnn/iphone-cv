// All site content lives here. Order in `home` is the order on the screen.
// glyph: inline SVG drawn on `bg` when there is no image icon.
(() => {
  const store = (id) => `https://apps.apple.com/app/id${id}`;
  const shots = (name, n) => Array.from({ length: n }, (_, i) => `images/shots/${name}-${i + 1}.jpg`);
  const line = (d, extra = '') => `<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</g>`;
  const letter = (t, size = 56) => `<text x="50" y="52" fill="#fff" font-family="Georgia, serif" font-size="${size}" font-weight="700" text-anchor="middle" dominant-baseline="central">${t}</text>`;

  const gh = (name) => `https://github.com/Dronnn/${name}`;
  // A public repository. `art` is an image path or [gradient, glyph].
  const repo = (slug, name, label, meta, color, art, text, points = [], links = []) => ({
    name, label, meta, color, text, points,
    ...(typeof art === 'string' ? { icon: art } : { bg: art[0], glyph: art[1] }),
    links: [...links, [links.length ? 'Source on GitHub' : 'Open on GitHub', gh(slug)]],
  });

  const apps = {
    // Own apps
    mimodays: {
      name: 'MimoDays', icon: 'images/apps/mimodays.jpg', meta: 'Own app · iPhone, iPad', color: '#b4483a',
      text: 'A private photo and video diary. A surprise prompt at a random moment, both cameras at once, and an on-device editor that turns the moments into a movie of a month or a year.',
      points: ['Dual-camera photo and video capture', 'On-device movie editor, export in 9:16, 16:9 and square', 'No account, no analytics, no tracking', '22 languages'],
      shots: shots('mimodays', 4),
      links: [['View on the App Store', store(6835025354)], ['Website', 'https://mimodays.mrmaier.com/'], ['Source on GitHub', gh('mimodays-ios')]],
    },
    emotionalcam: {
      name: 'EmotionalCam', icon: 'images/apps/emotionalcam.jpg', meta: 'Own app · iPhone', color: '#b23a62',
      text: 'A camera for video greetings. Hearts, snow and confetti fly behind and in front of you while you record, and the saved video looks the same as the preview.',
      points: ['Live effects with depth, size and sound', '260+ stickers, text and picture frames', 'Front and back camera together', 'Up to 60 fps, 4K with Pro'],
      shots: shots('emotionalcam', 4),
      links: [['View on the App Store', store(6847587328)], ['Source on GitHub', gh('EmotionalCamera')]],
    },
    flipabulary: {
      name: 'Flipabulary', icon: 'images/apps/flipabulary.jpg', meta: 'Own app · iPhone, iPad', color: '#2f6b57',
      text: 'An offline vocabulary notebook. Home Screen widgets keep your words in view, and short reviews bring them back right before you forget them.',
      points: ['Spaced repetition with two simple answers', 'Word list and summary widgets', 'Import from CSV and Anki decks', 'Works offline, 16 languages'],
      shots: shots('flipabulary', 4),
      links: [['View on the App Store', store(6831894963)], ['Website', 'https://mrmaier.com/flipabulary/'], ['Source on GitHub', gh('flipabulary')]],
    },
    textstufe: {
      name: 'Textstufe', icon: 'images/apps/textstufe.jpg', meta: 'Own app · iPhone, iPad', color: '#2d5fa8',
      text: 'Estimates how difficult a German text is to read. Paste a passage and get an approximate CEFR level and a ZIX-compatible score with the figures behind it.',
      points: ['Zurich ZIX model ported to Swift', 'Text is analysed on the device and never leaves it', '12 interface languages'],
      shots: shots('textstufe', 1),
      links: [['View on the App Store', store(6833007746)], ['Website', 'https://dronnn.github.io/dieTextstufe/'], ['Source on GitHub', gh('dieTextstufe')]],
    },
    numbersystems: {
      name: 'Number Systems Lab', label: 'Number Lab', icon: 'images/apps/numbersystems.jpg', meta: 'Own app · iPhone, iPad', color: '#4a55a8',
      text: 'Numeral systems on iPhone and iPad: convert between any bases from 2 to 36, calculate across bases and practice with quizzes.',
      points: ['Fractions, negatives and two’s complement', 'Operands in different bases', 'Eight quiz categories', 'Open source'],
      shots: shots('numbersystems', 4),
      links: [['View on the App Store', store(6830735488)], ['Use it in the browser', 'https://numbers.mrmaier.com/'], ['Source on GitHub', 'https://github.com/Dronnn/numberConverter']],
    },

    // The store: an App Store look-alike, drawn by js/store.js. Items with `id` take the rest from the app above.
    store: {
      name: 'Andrew’s Store', label: 'My Store', icon: 'images/apps/store.svg', meta: 'My apps for iPhone, iPad and Mac', color: '#0a84ff',
      text: 'NotchPrompter, AI Usage Monitor, mdPreviewMini',
      site: 'https://store.mrmaier.com/',
      ios: [
        { id: 'mimodays', tagline: 'A private photo and video diary', category: 'Lifestyle', works: 'iPhone, iPad', requires: 'iOS 18' },
        { id: 'emotionalcam', tagline: 'A camera for video greetings', category: 'Photo and Video', works: 'iPhone', requires: 'iOS 18' },
        { id: 'flipabulary', tagline: 'An offline vocabulary notebook', category: 'Education', works: 'iPhone, iPad', requires: 'iOS 18' },
        { id: 'textstufe', tagline: 'How hard is this German text?', category: 'Education', works: 'iPhone, iPad', requires: 'iOS 17' },
        { id: 'numbersystems', tagline: 'Convert and calculate in any base', category: 'Education', works: 'iPhone, iPad', requires: 'iOS 18' },
      ],
      mac: [
        {
          id: 'notchprompter', tagline: 'Your script, right next to the camera', category: 'Video', works: 'Mac', requires: 'macOS 14',
          text: 'A teleprompter that lives in and around the MacBook notch. You read your script and keep natural eye contact with the lens: in recordings, meetings, demos and lectures. Scripts stay on your Mac.',
          points: ['Follows your voice: scrolls while you speak, waits when you pause', 'Fixed-speed scrolling with countdown and hover to pause', 'Global hotkeys that work from any app', 'Works on Macs without a notch too'],
        },
        {
          id: 'ai-usage-monitor', name: 'AI Usage Monitor', icon: 'images/apps/ai-usage-monitor.png', tagline: 'See what is left of your AI plans', category: 'Developer Tools', works: 'Mac', requires: 'macOS 15',
          text: 'A menu bar app that shows how much of your AI subscriptions is left and when each limit resets. It supports Codex, Claude Code, Grok Build and OpenCode Go, with several accounts for each.',
          points: ['All limits in one window, with exact reset times', 'Desktop widgets in four sizes', 'Usage history for every account', 'No server and no analytics'],
        },
        {
          id: 'mdpreviewmini', name: 'mdPreviewMini', icon: 'images/apps/mdpreviewmini.svg', tagline: 'A tiny Markdown viewer and editor', category: 'Productivity', works: 'Mac', requires: 'macOS 27.3',
          text: 'Opens a Markdown file, shows it formatted, and gets out of the way. Press Command-E to edit the same text in place. Changes are saved as you type.',
          points: ['One window, one text, two modes', 'Tables, task lists, quotes and code', 'Saves by itself, without dialogs', 'Reloads when another app changes the file'],
        },
      ],
    },

    // Client work
    offlineday: {
      name: 'OfflineDay', icon: 'images/apps/offlineday.jpg', meta: 'The Origin AG · 2023 – now', color: '#3d6f8f',
      text: 'Digital detox app with monthly offline retreats, an accountability timer, 30+ community challenges and progress tracking.',
      points: ['Built from scratch', 'iPhone, iPad, Mac and Apple Vision Pro'],
      links: [['View on the App Store', 'https://apps.apple.com/ch/app/offlineday/id6744646576']],
    },
    cocoonweaver: {
      name: 'CocoonWeaver', label: 'Cocoon', icon: 'images/apps/cocoonweaver.jpg', meta: 'Preezma, The Origin AG · 2022 – now', color: '#7a4f9c',
      text: 'Voice notes app for organizing and cataloging audio recordings. iPhone and Apple Watch.',
      points: ['Led the remaster of the core screens', 'Subscriptions with StoreKit', 'Legacy networking moved to async/await'],
      links: [['View on the App Store', store(1464144628)]],
    },
    alfabank: {
      name: 'AlfaBank Mobile', label: 'AlfaBank', bg: ['#f0523d', '#b3201a'], meta: 'Alfabank · 2020 – 2022', color: '#b3281d',
      glyph: line('<rect x="20" y="29" width="60" height="42" rx="8"/><path d="M20 43h60M31 58h14"/>'),
      text: 'Mobile banking app for Russia’s largest private bank, 10M+ monthly active users.',
      points: ['Payment module in Swift', 'QR payments with a modern scanning library', 'Document upload for loan applications'],
      links: [],
    },
    mirror: {
      name: 'Mirror: Avatar & Sticker Maker', label: 'Mirror', icon: 'images/apps/mirror.jpg', meta: 'Mirror AI · 2018 – 2019', color: '#a8406f',
      text: 'AR-powered personalized emoji and stickers from selfies. Featured in App Store editorial.',
      points: ['Led a complete relaunch with a new architecture', 'Facial mapping with ARKit and Vision', 'Sticker packs for iMessage'],
      links: [['View on the App Store', 'https://apps.apple.com/us/app/mirror-avatar-sticker-maker/id1199126741']],
    },
    megafon: {
      name: 'Megafon Personal Account', label: 'Megafon', icon: 'images/apps/megafon.jpg', meta: 'UnrealMojo · 2014 – 2016', color: '#1f7a4c',
      text: 'Telecom account management for 20M+ subscribers on iPhone, iPad and Apple Watch.',
      points: ['Sole iOS engineer', 'Apple Watch companion app'],
      links: [['View on the App Store', 'https://apps.apple.com/ru/app/id778681735']],
    },
    weather: {
      name: 'Yandex.Weather', label: 'Weather', bg: ['#58aef5', '#1f62c4'], meta: 'Client work · iPhone, iPad', color: '#2563b8',
      glyph: '<circle cx="39" cy="41" r="15" fill="#ffd45e"/><path d="M37 73a14 14 0 0 1 1-28 18 18 0 0 1 34 5 12 12 0 0 1-1 23Z" fill="#fff"/>',
      text: 'Weather forecasting service for Russia’s largest internet company.', links: [],
    },
    finadvisor: {
      name: 'SberBank FinAdvisor', label: 'FinAdvisor', bg: ['#3fbf74', '#137243'], meta: 'Client work · iPhone', color: '#17703f',
      glyph: line('<path d="M22 70 42 49l13 12 24-29M63 31h17v17"/>'),
      text: 'AI-powered financial advisory tool for Russia’s largest bank.', links: [],
    },
    teletv: {
      name: 'Tele 2 TV', label: 'Tele 2 TV', bg: ['#4a4d57', '#17181d'], meta: 'Client work · iPhone, iPad', color: '#4a4d57',
      glyph: line('<rect x="19" y="27" width="62" height="42" rx="8"/><path d="M38 80h24"/>') + '<path d="M44 38v20l17-10Z" fill="#fff"/>',
      text: 'Video streaming platform for a major telecom operator.', links: [],
    },

    // Websites
    tutorframe: {
      name: 'TutorFrame', icon: 'images/apps/tutorframe.png', meta: 'Own web service · 18 languages', color: '#0f766e',
      text: 'A CRM for private tutors: schedule, homework, payments and a separate account for every family.',
      points: ['Weekly series, cancellations and online booking', 'Charges, payments and debts in one journal', 'Parents and students see only what the tutor allows'],
      links: [['Open tutorframe.net', 'https://tutorframe.net/']],
    },
    numbersweb: {
      name: 'Number Converter', label: 'Numbers', icon: 'images/apps/numbersweb.png', meta: 'Own web app', color: '#4a55a8',
      text: 'Number Systems Lab in the browser: convert numbers between any bases from 2 to 36, calculate across bases and practice with quizzes.',
      links: [['Open the converter', 'https://numbers.mrmaier.com/']],
    },
    lesenberg: {
      name: 'Lesenberg', bg: ['#e0a84a', '#9a5a1c'], meta: 'Website · EN, RU', color: '#93581d',
      glyph: line('<path d="M50 34c-8-7-19-8-29-7v42c10-1 21 0 29 7 8-7 19-8 29-7V27c-10-1-21 0-29 7ZM50 34v42"/>'),
      text: 'Die Deutsche Bibliothek: a German graded-reading library from A1 to B2 with tap-to-translate, flashcards and reading progress.',
      links: [['Open lesenberg.com', 'https://lesenberg.com'], ['Source on GitHub', gh('lesenberg')]],
    },
    aibook: {
      name: 'AI from the Ground Up', label: 'AI Book', bg: ['#38b6a6', '#0f5a63'], meta: 'Online book · EN', color: '#14686b',
      glyph: line('<path d="M28 33 50 50M28 67l22-17M58 50h18"/>') + '<circle cx="25" cy="31" r="8" fill="#fff"/><circle cx="25" cy="69" r="8" fill="#fff"/><circle cx="52" cy="50" r="11" fill="#fff"/><circle cx="79" cy="50" r="6" fill="#fff"/>',
      text: 'A student’s book: from a single neuron to the inside of GPT, with real math and real code.',
      links: [['Read the book', 'https://ai.mrmaier.com'], ['Source on GitHub', gh('ai-from-the-ground-up')]],
    },
    armenian: {
      name: 'Eastern Armenian', label: 'Armenian', bg: ['#ef8a3c', '#b23b2a'], meta: 'Course · A0 to B1 · RU', color: '#b0452b', glyph: letter('Ա', 60),
      text: 'Eastern Armenian course in Russian: grammar, about 2900 words and a vocabulary trainer.',
      links: [['Open the course', 'https://armenian.mrmaier.com'], ['Source on GitHub', 'https://github.com/Dronnn/eastern-armenian-a0-b1']],
    },
    german: {
      name: 'German', bg: ['#4b4f5c', '#1c1e26'], meta: 'Course · A1 to B2 · RU', color: '#50556a', glyph: letter('ß', 66),
      text: 'German course in Russian, aimed at the Goethe-Zertifikat B2.',
      links: [['Open the course', 'https://german.mrmaier.com'], ['Source on GitHub', 'https://github.com/Dronnn/german-a1-b2']],
    },
    clock: {
      name: 'Clock', bg: ['#2a2008', '#120d04'], meta: 'Web app', color: '#8a5f00',
      glyph: '<g fill="none" stroke="#ffb000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="50" cy="50" r="28"/><path d="M50 50V33M50 50l14 8"/></g>',
      text: 'Terminal-style clock with a timer and an alarm.',
      links: [['Open the clock', 'https://clock.mrmaier.com'], ['Source on GitHub', gh('tui-clock')]],
    },
    dev: {
      name: 'Development', label: 'Services', bg: ['#6b8cff', '#2b3fb0'], meta: 'Freelance services · RU', color: '#3347b8',
      glyph: line('<path d="M36 33 19 50l17 17M64 33l17 17-17 17M56 27 44 73"/>', 'stroke-width="6"'),
      text: 'Websites, bots and automation for businesses, directly with the developer.',
      links: [['Open dev.mrmaier.com', 'https://dev.mrmaier.com']],
    },

    // CV
    experience: {
      name: 'Experience', bg: ['#4f9cf0', '#1d56b5'], meta: '13+ years in iOS', color: '#2360bd',
      glyph: line('<rect x="20" y="35" width="60" height="40" rx="8"/><path d="M39 35v-6a5 5 0 0 1 5-5h12a5 5 0 0 1 5 5v6M20 53h60"/>'),
      jobs: [
        ['Yandex Practicum', 'Tutor and author of iOS courses', 'Jan 2023 – now', 'Rewrote the Core Data chapter, authored modules on testing and localization, run live webinars, mentored 50+ students.'],
        ['The Origin AG', 'Senior iOS Developer', 'May 2023 – now', 'Built OfflineDay from scratch for iPhone, iPad, Mac and Vision Pro. Maintain CocoonWeaver, introduced SwiftUI and modern concurrency.'],
        ['Tinkoff', 'Senior iOS Developer', 'Jan 2023 – Apr 2023', 'Deep linking system for in-app navigation, UI improvements for key screens.'],
        ['Preezma', 'Senior iOS Developer', 'Apr 2022 – Jan 2023', 'Led the remaster of CocoonWeaver’s core screens, StoreKit subscriptions, migration to async/await.'],
        ['Alfabank', 'Senior iOS Developer', 'Nov 2020 – Apr 2022', 'Payment module, QR payments and document upload in an app with 10M+ monthly users.'],
        ['8bit', 'iOS Developer', 'Nov 2019 – Nov 2020', 'Shipped 10+ apps from scratch, including VPN clients, on reusable architecture templates.'],
        ['Mirror-AI', 'iOS Developer', 'Jun 2018 – Nov 2019', 'Full app relaunch, AR facial mapping, iMessage sticker packs. Featured by the App Store.'],
        ['Ronte LTD', 'iOS Developer', 'Oct 2017 – Jun 2018', 'Real-time messaging for a B2B platform, offline-first with Realm sync.'],
        ['RedMadRobot', 'iOS Developer', 'Jul 2016 – Oct 2017', 'Client projects from scratch at a top digital agency, introduced RxSwift.'],
        ['Globus LTD', 'iOS Developer', 'Mar 2016 – Jun 2017', 'Led iOS development, set up code review, interviewed and supervised developers.'],
        ['UnrealMojo', 'Middle iOS Developer', 'Sep 2014 – Mar 2016', 'Megafon Personal Account as the sole iOS engineer, with an Apple Watch app.'],
        ['Zennex', 'Junior iOS Developer', 'Feb 2013 – Aug 2014', 'First professional iOS role, several client apps from scratch.'],
      ],
      links: [['Full CV', 'https://cv.mrmaier.com/cv-full.html'], ['Short CV', 'https://cv.mrmaier.com/cv-short.html']],
    },
    skills: {
      name: 'Skills', bg: ['#f2a13a', '#c4571b'], meta: 'What I work with every day', color: '#b04f19',
      glyph: line('<path d="m50 22 8 18 20 2-15 13 4 20-17-10-17 10 4-20-15-13 20-2Z"/>'),
      tags: [
        ['Languages', 'Swift, Objective-C'],
        ['UI', 'SwiftUI, UIKit, Auto Layout, xib / storyboard'],
        ['Apple frameworks', 'Combine, Swift Concurrency, CoreData, ARKit, WatchKit, StoreKit, Push Notifications'],
        ['Architecture', 'MVVM, VIPER, Clean Architecture, MVC, Coordinator'],
        ['Networking and data', 'REST API, URLSession, Codable, Realm, SQL, WebSocket'],
        ['Testing', 'XCTest, Unit tests, UI tests, Snapshot tests'],
        ['Tools and CI/CD', 'Xcode, Instruments, Git, SPM, CocoaPods, Fastlane, GitHub Actions, CircleCI'],
        ['Collaboration', 'Jira, Confluence, Figma, Code review, Mentoring'],
      ],
      links: [],
    },
    education: {
      name: 'Education', bg: ['#7fb56a', '#2f6d45'], meta: 'Computer science and teaching', color: '#2f6d45',
      glyph: line('<path d="M50 28 17 43l33 15 33-15ZM30 50v17c12 9 28 9 40 0V50M83 43v19"/>'),
      jobs: [
        ['Krasnoyarsk State Pedagogical University', 'Associate Professor of Computer Science', '2000 – 2003', 'Candidate to Doctorate.'],
        ['Krasnoyarsk State Pedagogical University', 'Teacher of Computer Science and Economics', '1995 – 2000', ''],
      ],
      text: '15+ years of university teaching: programming languages, algorithms and software engineering.',
      links: [],
    },

    cv: {
      name: 'CV', bg: ['#a58be0', '#5a3fa6'], meta: 'English, Deutsch, Русский', color: '#5f45ab',
      glyph: line('<path d="M31 20h26l14 14v46H31ZM56 20v15h15M41 49h20M41 60h20M41 71h12"/>'),
      text: 'A one-page version and the full one, both ready to print.',
      links: [['Full CV', 'https://cv.mrmaier.com/cv-full.html'], ['Short CV', 'https://cv.mrmaier.com/cv-short.html'],
        ['Lebenslauf auf Deutsch', 'https://cv.mrmaier.com/cv-full-de.html'], ['Резюме на русском', 'https://cv.mrmaier.com/cv-full-ru.html']],
    },

    reviews: {
      name: 'Testimonials', bg: ['#f5c63a', '#c4780c'], meta: 'Recommendations from LinkedIn', color: '#8a6100',
      glyph: line('<path d="M30 24h40a10 10 0 0 1 10 10v23a10 10 0 0 1-10 10H50L34 80V67h-4a10 10 0 0 1-10-10V34a10 10 0 0 1 10-10ZM35 40h30M35 52h19"/>'),
      // Quoted word for word, do not edit.
      reviews: [
        ["Arshak Avagyan", "Senior Mobile Software Engineer (Android / IOS) | Kotlin, KMP, CMP, Flutter |", "October 19, 2026, Arshak worked with Andrew on the same team", "I've worked with Andrew Maier during one of the \"Preezma\" projects back in the day, during which he showed himself as a highly Skilled Mobile Engineer with Product mindset and good technical knowledge base. He was tackling high complexity issues like he was going for a light jogging, that's how easy it was for him. He is highly recommended!"],
        ["Vahan Grigoryan", "iOS Developer", "October 19, 2026, Vahan worked with Andrew but on different teams", "I enjoyed working with Andrew on the iOS team at Prisma. He’s an experienced developer with strong technical skills and a solid understanding of iOS development.\n\nAndrew is also a great teammate, always willing to share his knowledge, exchange ideas, and learn from others. I really appreciated his collaborative approach and would be happy to work with him again."],
        ["Hayk Kolozyan", "Senior iOS/React Engineer в компании Grid Dynamics", "October 18, 2026, Hayk worked with Andrew on the same team", "I highly recommend Andrew Maier as a skilled iOS developer. He is a reliable, proactive, and talented professional with strong technical skills and a great team-oriented mindset. It’s a pleasure to work with him, and I’m confident he would be a valuable addition to any team."],
      ],
      links: [['Read on LinkedIn', 'https://www.linkedin.com/in/andreymayer/details/recommendations/']],
    },

    // Widgets and dock
    about: {
      name: 'Andreas Maier', meta: 'Senior iOS Engineer · Yerevan, Armenia', color: '#2360bd', icon: 'images/avatar.jpg', round: true, status: 'Open to work',
      text: 'Senior iOS Engineer with 13+ years building production apps across fintech, telecom, AR and edtech. Shipped apps used by millions of people every day at Alfabank, Megafon and Yandex. I care about clean architecture, mentoring and polished interfaces.',
      tags: [['Spoken languages', 'English B2–C1, German A2–B1, Armenian elementary, Russian native']],
      links: [['Full CV', 'https://cv.mrmaier.com/cv-full.html'], ['Short CV', 'https://cv.mrmaier.com/cv-short.html'], ['CV website', 'https://cv.mrmaier.com']],
    },
    github: {
      name: 'GitHub', meta: '@Dronnn', color: '#1f7a3d', bg: ['#2d333b', '#0d1117'],
      glyph: '<path fill="#fff" transform="translate(20 20) scale(2.5)" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/>',
      heatmap: true,
      links: [['Open my GitHub', 'https://github.com/Dronnn'], ['All repositories', 'https://github.com/Dronnn?tab=repositories'], ['Source of this site', gh('iphone-cv')]],
    },
    mail: {
      name: 'Email', meta: 'hello@mrmaier.com', color: '#1a63d8', bg: ['#4fb0ff', '#1763ea'],
      glyph: '<rect x="18" y="29" width="64" height="43" rx="8" fill="#fff"/><path d="m21 34 29 22 29-22" fill="none" stroke="#2f80f0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
      compose: ['Job offer', 'Freelance project', 'iOS mentoring', 'Feedback on an app', 'Just hello'],
      mail: 'hello@mrmaier.com',
      links: [['Write in Telegram', 'https://t.me/AndreasRobertMaier']],
    },
    call: {
      name: 'Book a call', label: 'Call', meta: 'Online, any time zone', color: '#1c7a3c', bg: ['#6fe08a', '#1f9c48'],
      glyph: '<path d="M34 21c-7 1-13 8-12 16 3 22 19 38 41 41 8 1 15-5 16-12 0-3-1-5-3-6l-12-6c-3-1-5 0-7 2l-4 4c-8-3-14-9-17-17l4-4c2-2 3-4 2-7l-6-12c-1-2-1-3-2-3Z" fill="#fff"/>',
      text: 'Suggest a time for a call. It is booked once I confirm it.',
      call: { mail: 'hello@mrmaier.com', telegram: 'AndreasRobertMaier' },
    },
    linkedin: {
      name: 'LinkedIn', bg: ['#2a8ad4', '#0a5fa8'], url: 'https://linkedin.com/in/andreymayer/',
      glyph: '<text x="50" y="53" fill="#fff" font-family="Helvetica, Arial, sans-serif" font-size="58" font-weight="700" text-anchor="middle" dominant-baseline="central">in</text>',
    },
    telegram: {
      name: 'Telegram', bg: ['#4cc0f5', '#1b87cf'], url: 'https://t.me/AndreasRobertMaier',
      glyph: '<path d="M18 49 80 24 69 77 48 62l-10 11-2-18 32-23-40 20Z" fill="#fff"/>',
    },

    x: {
      name: 'X', label: 'X', bg: ['#2b2d33', '#000'], url: 'https://x.com/dddronnn',
      glyph: '<path d="M27 25h13l33 50H60Z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M72 25 53 46M46 54 27 75" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    },
    facebook: {
      name: 'Facebook', bg: ['#3b8cf7', '#1463d8'], url: 'https://www.facebook.com/dddronnn',
      glyph: '<path d="M55 84V56h10l2-12H55v-7c0-4 2-6 6-6h6V20c-2 0-5-.5-9-.5-10 0-16 6-16 16V44H32v12h10v28Z" fill="#fff"/>',
    },

    instagram: {
      name: 'Instagram', bg: ['#f9a03f', '#b02a8f'], url: 'https://www.instagram.com/dronnn/',
      glyph: line('<rect x="24" y="24" width="52" height="52" rx="16"/><circle cx="50" cy="50" r="12.5"/>') + '<circle cx="65" cy="35" r="3.8" fill="#fff"/>',
    },
    threads: {
      name: 'Threads', bg: ['#2b2d33', '#000'], url: 'https://www.threads.com/@dronnn',
      glyph: '<text x="50" y="50" fill="#fff" font-family="Helvetica, Arial, sans-serif" font-size="58" font-weight="700" text-anchor="middle" dominant-baseline="central">@</text>',
    },

    // Public repositories: Mac and iOS
    hayreader: repo('hay-reader', 'Armenian Speaker', 'Armenian', 'macOS · Swift', '#5a4fd0',
      [['#7a6ff5', '#4436b8'], line('<path d="M24 42v16h12l16 14V28L36 42ZM63 40c6 6 6 14 0 20M72 31c11 11 11 27 0 38"/>')],
      'Native Mac app for offline Armenian speech and Armenian–Russian translation. Free and open source.',
      ['Bundled Armenian voice', 'No account, no API key, no connection needed'], [['Download and guide', 'https://armenian.mrmaier.com/speaker.html']]),
    notchprompter: repo('notchTelePrompt', 'NotchPrompter', 'Prompter', 'macOS · Swift', '#3a4a8f', 'images/apps/notchprompter.png',
      'Menu-bar teleprompter that shows your script right next to the MacBook camera, so you keep eye contact with the lens.',
      ['Auto-scroll, countdown and a script library', 'Everything stays on the Mac']),
    simulatorcam: repo('simulatorCam', 'SimulatorCam', 'SimCam', 'macOS developer tool · Swift', '#1f6f9f',
      [['#4db4e6', '#1a5f94'], line('<rect x="32" y="20" width="36" height="60" rx="9"/><circle cx="50" cy="48" r="10"/><path d="M45 71h10"/>')],
      'Feeds a live video source into the camera of the iOS Simulator: the Mac’s screen or its webcam.'),
    notchactions: repo('notchActions', 'NotchActions', 'Notch', 'macOS · Swift', '#4a4d57', 'images/apps/notchactions.png',
      'Turns the MacBook notch into an animated shelf for files, folders and apps.',
      ['Drag things in and out like in Finder', 'Bundles of several files in one slot']),
    kanban: repo('kanban-board', 'Kanban Board', 'Kanban', 'macOS · SwiftUI, SwiftData', '#8a5a1f',
      [['#f0b04a', '#b86a1c'], line('<rect x="20" y="24" width="16" height="50" rx="4"/><rect x="42" y="24" width="16" height="34" rx="4"/><rect x="64" y="24" width="16" height="42" rx="4"/>')],
      'Kanban board app for the Mac built with SwiftUI and SwiftData.'),
    recorder: repo('compact-audio-video-recorder', 'Compact Recorder', 'Recorder', 'macOS · Swift', '#b23333',
      [['#f2685e', '#b02a35'], line('<circle cx="50" cy="50" r="29"/>') + '<circle cx="50" cy="50" r="15" fill="#fff"/>'],
      'Menu-bar recorder for compact voice and circular video messages you can drag into a chat.',
      ['MP3, M4A and WAV voice recordings', 'Circular camera preview with a progress ring', 'Background replacement with Apple Vision']),
    tfeed: repo('telegram-feed', 'TFeed', 'TFeed', 'iOS · SwiftUI, TDLib', '#1f78b4', 'images/apps/tfeed.jpg',
      'Reads your Telegram channels as one chronological feed, without the messenger around it.',
      ['Photos, videos and voice notes in the feed', 'Read state synced back to Telegram']),
    deviceinspector: repo('DeviceInspector', 'Device Inspector', 'Inspector', 'iOS · Swift', '#2d6a8f', 'images/apps/deviceinspector.jpg',
      'Shows how much any app can learn about your device through public APIs alone.',
      ['27 categories of data', 'Privacy mode and JSON export', 'No analytics, nothing leaves the device']),
    autotax: repo('ArmeniaAutoTax', 'Armenia Auto Tax', 'Auto Tax', 'iOS · SwiftUI', '#2f6f68', 'images/apps/autotax.jpg',
      'Vehicle property tax calculator for Armenia with the 2026 rules, in English, Russian and Armenian.',
      ['Explains every part of the calculation', 'Fully on the device']),
    daycast: repo('daycast-ios', 'DayCast', 'DayCast', 'iOS, web, API · Swift, TypeScript, Python', '#a8552a', 'images/apps/daycast.png',
      'Turns the notes, links and photos of a day into posts for a blog, a diary, Telegram and X.',
      ['SwiftUI client, React web app and a FastAPI backend'],
      [['Web app source', gh('daycast-web')], ['API source', gh('daycast-api')], ['Public blog source', gh('daycast-pub')]]),
    comments: repo('multilineCommentExtension', 'Multiline Comment', 'Comments', 'Xcode extension · Swift', '#2360bd',
      [['#4f9cf0', '#1d56b5'], '<text x="50" y="52" fill="#fff" font-family="ui-monospace, Menlo, monospace" font-size="27" font-weight="700" text-anchor="middle" dominant-baseline="central">/* */</text>'],
      'Xcode Source Editor Extension that adds block comments, which Xcode does not offer out of the box.'),
    donut: repo('donutChart', 'Donut Chart', 'Donut', 'iOS · Objective-C · 2016', '#a8406f',
      [['#f07ba6', '#a8326b'], '<g fill="none" stroke-width="15"><circle cx="50" cy="50" r="24" stroke="#fff" stroke-opacity=".4"/><path d="M50 26a24 24 0 1 1-22.8 31.5" stroke="#fff"/></g>'],
      'A small donut chart class from 2016, drawn in plain Objective-C.'),

    // Public repositories: bots and tools
    groupmemory: repo('group-memory', 'Group Memory', 'Memory', 'Telegram bot and Mini App · TypeScript', '#6a45b0',
      [['#a383ea', '#5b3aa8'], line('<path d="M30 22h40v56L50 63 30 78Z"/>')],
      'A shared memory for Telegram groups: save a message with a reply, then search, edit and export the useful things together.',
      ['Runs on Telegram’s serverless platform', 'React Mini App']),
    dates: repo('datesKeeperBot', 'Dates Keeper', 'Dates', 'Telegram bot · Python, JavaScript', '#b04a2a',
      [['#f58a5a', '#b8432a'], line('<rect x="22" y="27" width="56" height="50" rx="8"/><path d="M22 44h56M37 20v13M63 20v13"/>')],
      'Remembers birthdays, anniversaries and events, and reminds you in time.',
      ['Reminders days in advance', 'English, German and Russian'], [['Serverless version', gh('datesKeeperBot-js')]]),
    bridge: repo('claude-telegram-bot', 'Claude Code Bridge', 'Bridge', 'Telegram bot · Python', '#a8552f',
      [['#e08a5c', '#a04a26'], line('<path d="m24 34 16 16-16 16M50 68h26"/>', 'stroke-width="6"')],
      'Control Claude Code on your Mac from your phone through Telegram.',
      ['Read-only, write and full access modes', 'Only your own account can use it']),
    course: repo('ya-pr-bot-notificator', 'Course Calendar', 'Course', 'Telegram bot · TypeScript', '#8a6a00',
      [['#f5c63a', '#c48a0c'], line('<path d="M50 22c-13 0-20 9-20 21v13l-7 12h54l-7-12V43c0-12-7-21-20-21ZM43 76c2 5 12 5 14 0"/>')],
      'Sends students class reminders from Yandex Calendar to Telegram, including moved and cancelled classes.',
      ['Runs on Cloudflare Workers', 'Reminders in each student’s time zone']),
    newsfeed: repo('TelegramNewsFeedBot', 'Telegram News Feed', 'News', 'Telegram bot · Python', '#2a6fa8',
      [['#5fb4ee', '#2468a8'], line('<rect x="20" y="26" width="60" height="48" rx="7"/><path d="M31 39h18v13H31ZM59 39h10M59 50h10M31 63h38"/>')],
      'Collects posts from Telegram channels into one personal feed, in plain chronological order.',
      ['30 topics, about 270 channels', 'Every post arrives only once']),
    translator: repo('translatorBot', 'Translator', 'Translator', 'Telegram bot · Python', '#1f7a6b',
      [['#4cc7ae', '#17705f'], line('<circle cx="50" cy="50" r="29"/><path d="M21 50h58M50 21c-17 17-17 41 0 58 17-17 17-41 0-58Z"/>')],
      'Translates between Russian, English, German and Armenian, with verb forms and German articles.'),
    cramming: repo('crammingBot', 'Cramming', 'Cramming', 'Telegram bot · Python', '#4a55a8',
      [['#8290f0', '#3f4aa6'], line('<rect x="19" y="32" width="44" height="46" rx="7"/><path d="M36 22h38a7 7 0 0 1 7 7v37"/>')],
      'Vocabulary trainer with spaced repetition and a strict mode: after a mistake you have to type the right answer.'),
    contact: repo('pingContactBot', 'Ping Contact', 'Ping', 'Telegram bot · JavaScript', '#2f7a4a',
      [['#62cc84', '#26784a'], '<g fill="#fff"><path d="M22 22h23v23H22Zm7 7v9h9v-9ZM55 22h23v23H55Zm7 7v9h9v-9ZM22 55h23v23H22Zm7 7v9h9v-9Z" fill-rule="evenodd"/><path d="M55 55h9v9h-9ZM69 55h9v9h-9ZM62 66h9v12h-9Z"/></g>'],
      'A QR code for a car, a bag or a door. People write to the owner through the bot, phone numbers stay private.'),
    youtube: repo('youtubeDownloaderBot', 'Video Downloader', 'Video', 'Telegram bot · Python', '#b02a2a',
      [['#f26a5a', '#a82228'], line('<path d="M50 22v36M35 45l15 15 15-15M24 76h52"/>', 'stroke-width="6"')],
      'Takes a link and returns the video or only the audio in the chosen quality, right in the chat.'),
    fortune: repo('fortune-teller-telegram-bot', 'Fortune Teller', 'Fortune', 'Telegram bot · JavaScript', '#3a3f55',
      [['#4a4f68', '#171a26'], '<circle cx="50" cy="50" r="30" fill="#fff" fill-opacity=".18"/><circle cx="50" cy="46" r="17" fill="#fff"/><text x="50" y="47" fill="#171a26" font-family="Helvetica, Arial, sans-serif" font-size="24" font-weight="700" text-anchor="middle" dominant-baseline="central">8</text>'],
      'A Magic 8 Ball for Telegram chats that answers in Russian.'),
    investrobot: repo('invest-robot', 'Invest Robot', 'Robot', 'Terminal app · Go', '#1f6b52',
      [['#3aa882', '#14553f'], line('<rect x="24" y="36" width="52" height="38" rx="9"/><path d="M50 36V23M39 62h22"/>') + '<circle cx="40" cy="50" r="4.5" fill="#fff"/><circle cx="60" cy="50" r="4.5" fill="#fff"/>'],
      'Personal trading platform with a terminal interface. Paper trading by default: it uses real market data and simulates the orders.',
      ['One Go binary and one SQLite file']),
    tinvest: repo('tinvest', 'tinvest', 'tinvest', 'Command line · Go', '#8a6a00',
      [['#4a4d57', '#17181d'], '<path d="m24 62 17-19 12 11 23-25" fill="none" stroke="#ffd23a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 77h52" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>'],
      'Command-line client for the T-Invest API with predictable JSON output.'),

    // Folders
    work: { name: 'More work', folder: ['cocoonweaver', 'megafon', 'mirror', 'weather', 'finadvisor', 'teletv'] },
    social: { name: 'Social', folder: ['linkedin', 'telegram', 'x', 'facebook', 'instagram', 'threads', 'github', 'mail', 'call'] },
    web: { name: 'Websites', folder: ['tutorframe', 'numbersweb', 'lesenberg', 'aibook', 'armenian', 'german', 'clock', 'dev'] },
  };

  window.SITE = {
    apps,
    home: [
      'experience', 'skills', 'education', 'cv',
      'mimodays', 'emotionalcam', 'flipabulary', 'textstufe',
      'numbersystems', 'store', 'offlineday', 'alfabank',
      'reviews', 'work', 'web', 'social',
    ],
    projects: [
      'hayreader', 'notchprompter', 'simulatorcam', 'notchactions',
      'kanban', 'recorder', 'tfeed', 'deviceinspector',
      'autotax', 'daycast', 'comments', 'donut',
      'groupmemory', 'dates', 'bridge', 'course',
      'newsfeed', 'translator', 'cramming', 'contact',
      'youtube', 'fortune', 'investrobot', 'tinvest',
    ],
    dock: ['call', 'mail', 'linkedin', 'telegram'],
    notifications: [
      { app: 'mimodays', title: 'MimoDays', text: 'Surprise! Capture this moment.' },
      { app: 'flipabulary', title: 'Flipabulary', text: '5 words are ready for review.' },
      { app: 'about', title: 'Andreas Maier', text: 'Swipe up to see my apps and CV.' },
    ],
  };
})();

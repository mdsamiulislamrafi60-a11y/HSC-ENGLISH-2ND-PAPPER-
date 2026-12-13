// ============================================================================
// ERC-YAN HSC ENGLISH 2ND PAPER — INTERACTIVE GRAMMAR & WRITING WORKBENCHES
// Zero-DOM-Rebuild Smooth Slider & Interactive Token Architecture
// Brand: MADE BY ERC-YAN | Author: MD SAMIUL ISLAM
// ============================================================================

(function () {
  function setSliderFill(el) {
    if (!el) return;
    const min = parseFloat(el.min || "0");
    const max = parseFloat(el.max || "100");
    const val = parseFloat(el.value || "0");
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    el.style.setProperty("--slider-pct", pct.toFixed(1) + "%");
  }

  // --------------------------------------------------------------------------
  // 1. TRANSFORMATION & VOICE STEPPER DATA
  // --------------------------------------------------------------------------
  const TRANSFORM_PRESETS = [
    {
      id: "t1",
      label: "Complex → Simple (Though → In spite of)",
      source: "Though he is poor, he is honest.",
      targetType: "Simple Sentence",
      steps: [
        { stage: "Step 1: Identify Subordinate Clause", html: "<span class='tok-error'>Though he is poor,</span> he is honest.", note: "'Though' যুক্ত অংশটি Subordinate Clause এবং এটি বিপরীত অর্থ (contrast) বোঝাচ্ছে।" },
        { stage: "Step 2: Replace 'Though' with 'In spite of'", html: "<span class='tok-changed'>In spite of</span> he is poor, he is honest.", note: "Simple করতে Subordinating Conjunction 'Though' তুলে Prepositional Phrase 'In spite of' বসানো হলো।" },
        { stage: "Step 3: Convert Clause to Possessive + Noun", html: "<span class='tok-changed'>In spite of his poverty,</span> he is honest.", note: "Finite verb 'is' তুলে দিয়ে 'he is poor'-কে Noun phrase 'his poverty' (অথবা 'being poor') করা হলো।" },
        { stage: "Step 4: Final Board-Ready Simple Sentence", html: "<span class='tok-fixed'>In spite of his poverty, he is honest.</span>", note: "✅ মাত্র ১টি Finite Verb ('is') থাকায় এটি নিখুঁত Simple Sentence এবং অর্থ অপরিবর্তিত।" }
      ]
    },
    {
      id: "t2",
      label: "Simple → Complex (Too...to → So...that)",
      source: "The load is too heavy for him to carry.",
      targetType: "Complex Sentence",
      steps: [
        { stage: "Step 1: Spot 'too + adj + to + V1'", html: "The load is <span class='tok-error'>too</span> heavy <span class='tok-error'>for him to carry</span>.", note: "Simple বাক্যে 'too ... to' নেতিবাচক ফলাফল প্রকাশ করে।" },
        { stage: "Step 2: Replace 'too' with 'so'", html: "The load is <span class='tok-changed'>so</span> heavy for him to carry.", note: "'too'-এর জায়গায় 'so' বসানো হলো।" },
        { stage: "Step 3: Expand 'for him to' → 'that he cannot'", html: "The load is so heavy <span class='tok-changed'>that he cannot carry it</span>.", note: "Present tense ('is') থাকায় 'that + Subject (he) + cannot + V1 + it' যুক্ত হলো।" },
        { stage: "Step 4: Final Board-Ready Complex Sentence", html: "<span class='tok-fixed'>The load is so heavy that he cannot carry it.</span>", note: "✅ দুটি Finite Verb ('is' ও 'cannot carry') এবং 'that' থাকায় এটি নিখুঁত Complex Sentence।" }
      ]
    },
    {
      id: "t3",
      label: "Active → Passive (Non-'by' Board Trap)",
      source: "Panic seized the writer.",
      targetType: "Passive Voice",
      steps: [
        { stage: "Step 1: Identify Subject, Verb & Object", html: "<span class='tok-changed'>Panic</span> (Sub) <span class='tok-error'>seized</span> (V2) <span class='tok-changed'>the writer</span> (Obj).", note: "Verb 'seized' Past Indefinite (V2) এবং Object হলো 'the writer'।" },
        { stage: "Step 2: Move Object to Subject + Add 'was'", html: "<span class='tok-changed'>The writer was</span> seized ...", note: "Object 'The writer' Subject হলো এবং Past Indefinite হওয়ায় 'was' বসলো।" },
        { stage: "Step 3: Apply Appropriate Preposition 'with'", html: "The writer was seized <span class='tok-changed'>with</span> panic.", note: "⚠️ বোর্ড ট্র্যাপ: 'seize'-এর Passive-এ 'by' নয়, 'seized with' বসে!" },
        { stage: "Step 4: Final Board-Ready Passive Sentence", html: "<span class='tok-fixed'>The writer was seized with panic.</span>", note: "✅ 'known to', 'seized with', 'filled with', 'shocked at'—এই ব্যতিক্রমগুলো পরীক্ষায় খুব আসে।" }
      ]
    },
    {
      id: "t4",
      label: "Positive → Superlative (Very few → One of the)",
      source: "Very few metals are as precious as gold.",
      targetType: "Superlative Degree",
      steps: [
        { stage: "Step 1: Spot 'Very few' + Plural Noun", html: "<span class='tok-error'>Very few</span> metals are as <span class='tok-changed'>precious</span> as <span class='tok-changed'>gold</span>.", note: "'Very few' থাকলে Superlative-এ অবশ্যই 'one of the' বসে।" },
        { stage: "Step 2: Bring Compared Noun 'Gold' First", html: "<span class='tok-changed'>Gold is</span> one of the ...", note: "Singular subject 'Gold'-এর জন্য verb 'is' বসলো।" },
        { stage: "Step 3: Convert Adjective to Superlative + Plural Noun", html: "Gold is one of the <span class='tok-changed'>most precious metals</span>.", note: "'one of the'-এর পর সবসময় Superlative + Plural Noun ('metals') বসে।" },
        { stage: "Step 4: Final Board-Ready Superlative Sentence", html: "<span class='tok-fixed'>Gold is one of the most precious metals.</span>", note: "✅ মনে রাখো: No other ↔ the + est + singular; Very few ↔ one of the + est + plural।" }
      ]
    },
    {
      id: "t5",
      label: "Affirmative → Negative (Every → There is no...but)",
      source: "Every mother loves her child.",
      targetType: "Negative Sentence",
      steps: [
        { stage: "Step 1: Spot 'Every + Singular Noun'", html: "<span class='tok-error'>Every</span> mother loves her child.", note: "'Every + noun' থাকলে অর্থ ঠিক রেখে Negative করতে হয়।" },
        { stage: "Step 2: Replace 'Every' with 'There is no'", html: "<span class='tok-changed'>There is no</span> mother ...", note: "'Every'-র বদলে 'There is no' বসানো হলো।" },
        { stage: "Step 3: Insert 'but' before the Verb", html: "There is no mother <span class='tok-changed'>but</span> loves her child.", note: "Noun 'mother'-এর পর 'but' (অথবা 'who does not') বসানো হলো।" },
        { stage: "Step 4: Final Board-Ready Negative Sentence", html: "<span class='tok-fixed'>There is no mother but loves her child.</span>", note: "✅ 'There is no mother who does not love her child.' — এটিও ১০০% সঠিক।" }
      ]
    },
    {
      id: "t6",
      label: "Assertive → Interrogative (Everybody → Who doesn't)",
      source: "Everybody respects a truthful person.",
      targetType: "Interrogative Sentence",
      steps: [
        { stage: "Step 1: Spot 'Everybody' + Present Verb", html: "<span class='tok-error'>Everybody</span> <span class='tok-changed'>respects</span> a truthful person.", note: "হ্যাঁ-বোধক 'Everybody' যুক্ত বাক্যকে না-বোধক প্রশ্ন করলে অর্থ ঠিক থাকে।" },
        { stage: "Step 2: Replace 'Everybody' with 'Who does not'", html: "<span class='tok-changed'>Who does not</span> respects a truthful person?", note: "Present Indefinite হওয়ায় 'Who does not' বসলো।" },
        { stage: "Step 3: Change 'respects' → Base Verb 'respect'", html: "Who does not <span class='tok-changed'>respect</span> a truthful person?", note: "'does not'-এর পর verb-এর 's/es' উঠে গিয়ে মূল ফর্ম 'respect' হয়।" },
        { stage: "Step 4: Final Board-Ready Interrogative Sentence", html: "<span class='tok-fixed'>Who does not respect a truthful person?</span>", note: "✅ শেষে প্রশ্নবোধক চিহ্ন (?) দিতে কখনোই ভুলবে না!" }
      ]
    }
  ];

  // --------------------------------------------------------------------------
  // 2. PASSAGE NARRATION SHIFT VISUALIZER DATA
  // --------------------------------------------------------------------------
  const NARRATION_PRESETS = [
    {
      id: "n1",
      label: "Teacher & Arif (Yes/Sir + Tense + Time)",
      stages: [
        {
          name: "1. Original Direct Passage",
          badge: "Raw Exam Text",
          html: "\"Have you prepared your lesson today?\" asked the teacher. \"Yes, sir,\" replied Arif. \"I revised it yesterday.\"",
          note: "প্রথমে Speaker (the teacher, Arif), Sentence Type (Interrogative, Assertive) এবং সময়সূচক শব্দ (today, yesterday) চিহ্নিত করো।"
        },
        {
          name: "2. Reporting Verb & Linker",
          badge: "asked + if | respectfully replied",
          html: "The teacher <span class='tok-changed'>asked Arif if</span> [you have prepared your lesson today]. Arif <span class='tok-changed'>respectfully replied in the affirmative and added that</span> [I revised it yesterday].",
          note: "Yes/No প্রশ্নে 'asked + if', 'Sir'-এ 'respectfully', 'Yes'-এ 'replied in the affirmative' এবং পরের বাক্যে 'added that' বসলো।"
        },
        {
          name: "3. Pronoun Shift (SON Rule)",
          badge: "you→he | your→his | I→he",
          html: "The teacher asked Arif if <span class='tok-changed'>he</span> [have prepared] <span class='tok-changed'>his</span> lesson today. Arif respectfully replied in the affirmative and added that <span class='tok-changed'>he</span> [revised] it yesterday.",
          note: "2nd person (you/your) Object 'Arif' অনুযায়ী he/his হলো এবং 1st person (I) Speaker 'Arif' অনুযায়ী he হলো।"
        },
        {
          name: "4. Tense Backshift",
          badge: "have prepared→had prepared | revised→had revised",
          html: "The teacher asked Arif if he <span class='tok-changed'>had prepared</span> his lesson today. Arif respectfully replied in the affirmative and added that he <span class='tok-changed'>had revised</span> it yesterday.",
          note: "Present Perfect → Past Perfect ('had prepared') এবং Past Indefinite → Past Perfect ('had revised') হলো।"
        },
        {
          name: "5. Adverbial Shift & Final Indirect",
          badge: "today→that day | yesterday→the previous day",
          html: "<span class='tok-fixed'>The teacher asked Arif if he had prepared his lesson <strong>that day</strong>. Arif respectfully replied in the affirmative and added that he had revised it <strong>the previous day</strong>.</span>",
          note: "✅ সকল নিয়ম (Reporting Verb + Pronoun + Tense + Time Adverb) সম্পন্ন — সম্পূর্ণ ৫/৫ বোর্ড-স্ট্যান্ডার্ড উত্তর!"
        }
      ]
    },
    {
      id: "n2",
      label: "Rina & Mina (Let us + Optative + Thank you)",
      stages: [
        {
          name: "1. Original Direct Passage",
          badge: "Raw Exam Text",
          html: "\"Let us visit Sylhet next week,\" said Rina to Mina. \"I cannot go now,\" said Mina. \"May Allah bless you,\" said Rina.",
          note: "এখানে 'Let us' (প্রস্তাব), Assertive ('cannot') এবং Optative ('May Allah...') তিনটি ভিন্ন বাক্য রয়েছে।"
        },
        {
          name: "2. Reporting Verb & Linker",
          badge: "proposed to | replied that | prayed that",
          html: "Rina <span class='tok-changed'>proposed to Mina that</span> [us visit Sylhet next week]. Mina <span class='tok-changed'>replied that</span> [I cannot go now]. Rina <span class='tok-changed'>prayed that</span> [Allah may bless you].",
          note: "'Let us' প্রস্তাবে 'proposed to ... that', উত্তরে 'replied that', এবং দোয়ায় 'prayed that' বসলো।"
        },
        {
          name: "3. Pronoun Shift (SON Rule)",
          badge: "us→they | I→she | you→her",
          html: "Rina proposed to Mina that <span class='tok-changed'>they</span> [should visit] Sylhet next week. Mina replied that <span class='tok-changed'>she</span> [cannot] go now. Rina prayed that Allah [may] bless <span class='tok-changed'>her</span>.",
          note: "উভয়ই 3rd person হওয়ায় 'us' → 'they', 'I' → 'she' এবং 'you' → 'her' হলো।"
        },
        {
          name: "4. Tense & Modal Backshift",
          badge: "should visit | cannot→could not | may→might",
          html: "Rina proposed to Mina that they <span class='tok-changed'>should visit</span> Sylhet next week. Mina replied that she <span class='tok-changed'>could not</span> go now. Rina prayed that Allah <span class='tok-changed'>might</span> bless her.",
          note: "'Let us'-এ 'should + V1', 'cannot' → 'could not' এবং 'May' → 'might' বসলো।"
        },
        {
          name: "5. Adverbial Shift & Final Indirect",
          badge: "next week→the following week | now→then",
          html: "<span class='tok-fixed'>Rina proposed to Mina that they should visit Sylhet <strong>the following week</strong>. Mina replied that she could not go <strong>then</strong>. Rina prayed that Allah might bless her.</span>",
          note: "✅ 'next week' → 'the following week' এবং 'now' → 'then' — নিখুঁত বোর্ড উত্তর প্রস্তুত!"
        }
      ]
    },
    {
      id: "n3",
      label: "Mother & Son (WH-Question + Universal Truth)",
      stages: [
        {
          name: "1. Original Direct Passage",
          badge: "Raw Exam Text",
          html: "\"Why are you late here?\" asked Mother. \"Honesty is the best policy. Always speak the truth,\" she added.",
          note: "লক্ষ্য করো: 'Honesty is the best policy' একটি চিরন্তন সত্য (Universal Truth)!"
        },
        {
          name: "2. Reporting Verb & Linker",
          badge: "asked why | reminded that | advised to",
          html: "Mother <span class='tok-changed'>asked her son why</span> [you are late here]. She <span class='tok-changed'>added that</span> [honesty is the best policy] and <span class='tok-changed'>advised him to</span> always speak the truth.",
          note: "WH-Question-এ 'why' নিজেই Linker হয় এবং Imperative উপদেশে 'advised him to' বসে।"
        },
        {
          name: "3. Pronoun Shift & Assertive Order",
          badge: "are you → he was",
          html: "Mother asked her son why <span class='tok-changed'>he</span> [was] late here. She added that honesty is the best policy and advised him to always speak the truth.",
          note: "Indirect প্রশ্নবোধক বাক্যে Subject ('he') অবশ্যই Verb ('was')-এর আগে বসে।"
        },
        {
          name: "4. Tense Backshift (Universal Truth Guard!)",
          badge: "are→was | 'is' UNCHANGED",
          html: "Mother asked her son why he <span class='tok-changed'>was</span> late here. She added that honesty <span class='tok-fixed'>is</span> (unchanged!) the best policy and advised him to always speak the truth.",
          note: "⚠️ চিরন্তন সত্যের Tense কখনো বদলায় না, তাই 'honesty is the best policy' অপরিবর্তিত রইলো।"
        },
        {
          name: "5. Adverbial Shift & Final Indirect",
          badge: "here→there",
          html: "<span class='tok-fixed'>Mother asked her son why he was late <strong>there</strong>. She added that honesty is the best policy and advised him to always speak the truth.</span>",
          note: "✅ 'here' → 'there' সম্পন্ন। চিরন্তন সত্যের নিয়মটি নিখুঁতভাবে রক্ষা করা হয়েছে!"
        }
      ]
    }
  ];

  // --------------------------------------------------------------------------
  // 3. MODIFIER & PRONOUN REFERENCE X-RAY DATA
  // --------------------------------------------------------------------------
  const XRAY_DATA = {
    modifier: {
      title: "Modifier X-Ray — Click Any Highlighted Modifier",
      tokens: [
        { text: "Kazi Nazrul Islam, ", mod: false },
        { text: "our national poet", mod: true, tag: "Appositive", rule: "Subject 'Kazi Nazrul Islam'-এর পরিচয় দানকারী Noun Phrase (দুই কমার মাঝে বসে)।" },
        { text: ", was a ", mod: false },
        { text: "great", mod: true, tag: "Pre-Modifier (Adjective)", rule: "Noun 'poet'-এর আগে বসে গুণ প্রকাশ করছে।" },
        { text: " poet. He grew up in a ", mod: false },
        { text: "village", mod: true, tag: "Noun-Adjective", rule: "'village' নিজে Noun হয়েও 'family'-কে modify করায় এটি Noun-Adjective।" },
        { text: " family and showed ", mod: false },
        { text: "extremely", mod: true, tag: "Intensifier", rule: "Adjective 'rare'-এর মাত্রা তীব্র করতে Intensifier 'extremely/very' বসে।" },
        { text: " rare talent. He wrote poems ", mod: false },
        { text: "to awaken the oppressed", mod: true, tag: "Post-Modifier (Infinitive Phrase)", rule: "Verb 'wrote'-এর উদ্দেশ্য বোঝাতে 'to + V1 + object' বসেছে।" },
        { text: ". Readers still study his ", mod: false },
        { text: "inspiring", mod: true, tag: "Present Participle (V-ing)", rule: "V-ing 'inspiring' সরাসরি Noun 'songs'-এর আগে Adjective-এর কাজ করছে।" },
        { text: " songs ", mod: false },
        { text: "attentively", mod: true, tag: "Post-Modifier (Adverb)", rule: "Verb 'study' কীভাবে করা হয় তা বোঝাতে Adverb বসেছে।" },
        { text: ".", mod: false }
      ]
    },
    pronoun: {
      title: "Pronoun Reference X-Ray — Click Red Faulty Pronouns to Fix",
      tokens: [
        { text: "Trees are our best friends. ", mod: false },
        { text: "It gives", mod: true, fixed: "They give", tag: "Number Mismatch", rule: "'Trees' Plural হওয়ায় 'It gives' ভুল — সঠিক হবে 'They give'।" },
        { text: " us oxygen and fruits. ", mod: false },
        { text: "They", mod: true, fixed: "Experts", tag: "Vague 'They'", rule: "আগে কোনো ব্যক্তির উল্লেখ না থাকায় অনির্দিষ্ট 'They'-এর বদলে 'Experts/People' বসাতে হবে।" },
        { text: " say Bangladesh needs more forests. If a person cuts a tree, ", mod: false },
        { text: "they harm", mod: true, fixed: "he harms", tag: "Singular Agreement", rule: "'a person' Singular হওয়ায় 'he/she harms' বসাতে হবে।" },
        { text: " nature. ", mod: false },
        { text: "This", mod: true, fixed: "Deforestation", tag: "Vague 'This'", rule: "একা 'This' অস্পষ্ট; স্পষ্ট Noun 'Deforestation' বা 'This destructive habit' বসাও।" },
        { text: " threatens everyone ", mod: false },
        { text: "which", mod: true, fixed: "who", tag: "Wrong Relative Pronoun", rule: "ব্যক্তি ('everyone')-এর জন্য 'which' নয়, 'who' বসে।" },
        { text: " lives on Earth.", mod: false }
      ]
    }
  };

  // --------------------------------------------------------------------------
  // 4. PUNCTUATION LIVE DIFF LAB DATA
  // --------------------------------------------------------------------------
  const PUNCT_SLOTS = [
    { id: 0, raw: "excuse", fixed: "\"Excuse", rule: "Direct speech শুরুতে \" এবং Capital E" },
    { id: 1, raw: "me sir", fixed: "me, sir,\"", rule: "Vocative কমা ও Closing Quote" },
    { id: 2, raw: "said rafiq", fixed: "said Rafiq.", rule: "Proper Noun Rafiq + Full Stop" },
    { id: 3, raw: "may i", fixed: "\"May I", rule: "নতুন সংলাপে \"May এবং সর্বদা Capital I" },
    { id: 4, raw: "come in", fixed: "come in?\"", rule: "প্রশ্নবোধক বাক্যে ?\"" },
    { id: 5, raw: "yes come in", fixed: "\"Yes, come in,\"", rule: "Yes-এর পর কমা ও Quotation" },
    { id: 6, raw: "replied the teacher", fixed: "replied the teacher.", rule: "বাক্য শেষে Full Stop" },
    { id: 7, raw: "why are you late", fixed: "\"Why are you late?\"", rule: "নতুন প্রশ্নে \"Why ... ?\"" },
    { id: 8, raw: "i missed", fixed: "\"I missed", rule: "উত্তরের শুরুতে \"I" },
    { id: 9, raw: "the bus sir", fixed: "the bus, sir.\"", rule: "Vocative কমা ও শেষে .\"" }
  ];

  // --------------------------------------------------------------------------
  // 5. FORMAL WRITING ANATOMY STUDIO DATA
  // --------------------------------------------------------------------------
  const WRITING_BLUEPRINTS = [
    {
      id: "bp-letter",
      label: "Formal Letter (8 Marks)",
      targetMin: 120, targetMax: 160,
      zones: [
        { title: "1. Date & Recipient Block", weight: "1.5 Marks", sample: "15 March 2026\nThe Principal\nSylhet Government College, Sylhet", tip: "বাম মার্জিন ঘেঁষে Block Format-এ লেখো। 'To,' লেখার দরকার নেই।" },
        { title: "2. Crisp Subject Line", weight: "1.0 Mark", sample: "Subject: Prayer for setting up multimedia classroom facilities.", tip: "এক লাইনে সুস্পষ্ট Subject লেখো; অতিরিক্ত লম্বা করবে না।" },
        { title: "3. Salutation & Formal Body", weight: "4.0 Marks", sample: "Sir,\nWith due respect and humble submission, I beg to state that...\n[Problem + Impact + Solution Request]", tip: "কখনোই don't/can't বা Dear Friend লিখবে না; ফরমাল ইংরেজি ব্যবহার করো।" },
        { title: "4. Complimentary Close", weight: "1.5 Marks", sample: "Yours obediently,\nSamiul Islam, Class XII, Roll: 104", tip: "Principal-কে 'Yours obediently', আর Mayor/Editor-কে 'Yours faithfully' লেখো।" }
      ]
    },
    {
      id: "bp-email",
      label: "Formal Email (8 Marks)",
      targetMin: 120, targetMax: 160,
      zones: [
        { title: "1. Email Header (To & Subject)", weight: "2.0 Marks", sample: "To: admissions@university.edu.bd\nSubject: Inquiry regarding Undergraduate Admission 2026", tip: "সঠিক email address ফরম্যাট এবং সংক্ষিপ্ত Subject বাধ্যতামূলক।" },
        { title: "2. Formal Salutation", weight: "1.0 Mark", sample: "Dear Sir/Madam,", tip: "নাম না জানলে 'Dear Sir/Madam,' লেখো; কখনো 'Hi' লিখবে না।" },
        { title: "3. Concise 2-Paragraph Body", weight: "3.5 Marks", sample: "I am writing to request detailed information regarding...\nAdditionally, I would be grateful if you could clarify...", tip: "ইমেইল সংক্ষিপ্ত, স্পষ্ট এবং পয়েন্ট-ভিত্তিক হতে হবে (১২০–১৬০ শব্দ)।" },
        { title: "4. Sign-Off & Contact", weight: "1.5 Marks", sample: "Sincerely yours,\nTanvir Rahman | HSC Candidate 2026", tip: "'Sincerely yours,' বা 'Best regards,' দিয়ে শেষ করো।" }
      ]
    },
    {
      id: "bp-report",
      label: "Newspaper Report (8 Marks)",
      targetMin: 120, targetMax: 160,
      zones: [
        { title: "1. Bold Newspaper Headline", weight: "1.5 Marks", sample: "Devastating Fire Guts 40 Shops at City Super Market", tip: "শিরোনাম Title Case-এ এবং সংবাদপত্রের ভাষায় (Present/Infinitive) লেখো।" },
        { title: "2. Byline & Dateline", weight: "1.5 Marks", sample: "Staff Correspondent\nDhaka, 14 March 2026:", tip: "Byline ('Staff Correspondent') এবং 'Place, Date:' না দিলে ২ নম্বর কাটা যায়!" },
        { title: "3. 5W1H Lead & Fact Body", weight: "3.5 Marks", sample: "A devastating fire broke out... According to eyewitnesses... \"Prompt evacuation prevented casualties,\" said an official.", tip: "প্রথম বাক্যেই Who, What, When, Where উত্তর দাও এবং ১টি Direct Quote রাখো।" },
        { title: "4. Action / Probe Closing", weight: "1.5 Marks", sample: "The district administration has formed a probe committee to investigate within seven days.", tip: "কখনো 'I think' লিখবে না; নিরপেক্ষ Past Tense-এ শেষ করো।" }
      ]
    },
    {
      id: "bp-paragraph",
      label: "Paragraph — Direct Topic (10 Marks)",
      targetMin: 150, targetMax: 200,
      zones: [
        { title: "1. Exact Topic Title", weight: "1.0 Mark", sample: "Climate Change", tip: "২য় পত্রে কোনো প্রশ্ন দেওয়া থাকে না; সরাসরি প্রদত্ত টপিকটি শিরোনাম করো।" },
        { title: "2. Topic Sentence", weight: "2.0 Marks", sample: "Climate change refers to long-term shifts in global temperatures driven primarily by human activities.", tip: "প্রথম বাক্যেই মূল সংজ্ঞা ও কেন্দ্রীয় ভাব স্পষ্ট করো।" },
        { title: "3. Supporting Body (SAME Paragraph)", weight: "5.0 Marks", sample: "Moreover, deforestation... Consequently, sea levels rise... However, renewable energy...", tip: "⚠️ সতর্কতা: প্যারাগ্রাফ কখনোই একাধিক প্যারায় ভাঙবে না — ১টি অবিচ্ছিন্ন অনুচ্ছেদে লেখো!" },
        { title: "4. Concluding Sentence", weight: "2.0 Marks", sample: "In conclusion, protecting our fragile climate is an urgent duty for future generations.", tip: "'In conclusion' বা 'Therefore' দিয়ে একই প্যারার ভেতর শক্তিশালী সমাপ্তি টানো।" }
      ]
    },
    {
      id: "bp-composition",
      label: "Composition / Essay (14 Marks)",
      targetMin: 220, targetMax: 300,
      zones: [
        { title: "1. Title & Introduction Paragraph", weight: "3.0 Marks", sample: "Students and Social Service\nStudents are the most energetic section of any nation...", tip: "আকর্ষণীয় Hook + মূল Thesis Statement দিয়ে ১ম প্যারা সাজাও।" },
        { title: "2. Body Paragraph 1 (Core Aspect)", weight: "4.0 Marks", sample: "First, students can lead adult literacy and public health awareness drives...", tip: "প্রতিটি বডি প্যারায় একটি নির্দিষ্ট দিক ও বাস্তব উদাহরণ দাও।" },
        { title: "3. Body Paragraph 2 (Impact & Solutions)", weight: "4.0 Marks", sample: "During floods and cyclones, student volunteers distribute relief and donate blood...", tip: "Simple, Complex ও Compound বাক্যের মিশ্রণ উচ্চ নম্বর নিশ্চিত করে।" },
        { title: "4. Conclusion Paragraph", weight: "3.0 Marks", sample: "Truly, when youth dedicate their energy to humanity, the entire nation moves forward.", tip: "নতুন যুক্তি না যোগ করে পুরো রচনার মূল বার্তাটি সুন্দরভাবে শেষ করো।" }
      ]
    }
  ];

  // Shared live state per workbench
  const WB_STATE = {
    transformPresetIdx: 0,
    transformStep: 0,
    narrationPresetIdx: 0,
    narrationStage: 0,
    xrayMode: "modifier",
    xraySelectedIdx: 0,
    xrayFixedSet: new Set(),
    punctFixedSet: new Set(),
    bpIdx: 0,
    bpZoneIdx: 0
  };

  // --------------------------------------------------------------------------
  // IN-PLACE LIVE UPDATER (ZERO DOM REBUILD OF SLIDERS!)
  // --------------------------------------------------------------------------
  function updateWorkbenchLive(wbId) {
    if (wbId === "wb-transform") {
      const preset = TRANSFORM_PRESETS[WB_STATE.transformPresetIdx] || TRANSFORM_PRESETS[0];
      const idx = Math.max(0, Math.min(preset.steps.length - 1, WB_STATE.transformStep));
      const st = preset.steps[idx];
      const lbl = document.getElementById("wbTransStepLbl");
      const badge = document.getElementById("wbTransStageBadge");
      const box = document.getElementById("wbTransPreview");
      const note = document.getElementById("wbTransNote");
      if (lbl) lbl.textContent = `Step ${idx + 1} / ${preset.steps.length}`;
      if (badge) badge.textContent = `${preset.targetType} • ${st.stage}`;
      if (box) box.innerHTML = st.html;
      if (note) note.textContent = st.note;
    } else if (wbId === "wb-narration") {
      const preset = NARRATION_PRESETS[WB_STATE.narrationPresetIdx] || NARRATION_PRESETS[0];
      const idx = Math.max(0, Math.min(preset.stages.length - 1, WB_STATE.narrationStage));
      const st = preset.stages[idx];
      const lbl = document.getElementById("wbNarStageLbl");
      const badge = document.getElementById("wbNarBadge");
      const box = document.getElementById("wbNarPreview");
      const note = document.getElementById("wbNarNote");
      if (lbl) lbl.textContent = `Stage ${idx + 1} / ${preset.stages.length}`;
      if (badge) badge.textContent = `${st.name} (${st.badge})`;
      if (box) box.innerHTML = st.html;
      if (note) note.textContent = st.note;
    } else if (wbId === "wb-xray") {
      const data = XRAY_DATA[WB_STATE.xrayMode] || XRAY_DATA.modifier;
      const modTokens = data.tokens.filter(t => t.mod);
      const sel = modTokens[WB_STATE.xraySelectedIdx] || modTokens[0];
      const tagEl = document.getElementById("wbXrayTag");
      const ruleEl = document.getElementById("wbXrayRule");
      const cntEl = document.getElementById("wbXrayCount");
      if (tagEl && sel) tagEl.textContent = WB_STATE.xrayMode === "pronoun" ? `${sel.tag}: "${sel.text}" → "${sel.fixed}"` : `${sel.tag}: "${sel.text}"`;
      if (ruleEl && sel) ruleEl.textContent = sel.rule;
      if (cntEl) cntEl.textContent = WB_STATE.xrayMode === "pronoun" ? `Fixed: ${WB_STATE.xrayFixedSet.size} / ${modTokens.length}` : `Highlighted Modifiers: ${modTokens.length}`;
    } else if (wbId === "wb-punctuation") {
      const scoreEl = document.getElementById("wbPunctScore");
      const noteEl = document.getElementById("wbPunctNote");
      if (scoreEl) scoreEl.textContent = `Solved: ${WB_STATE.punctFixedSet.size} / ${PUNCT_SLOTS.length}`;
      if (noteEl && WB_STATE.punctFixedSet.size === PUNCT_SLOTS.length) {
        noteEl.textContent = "✅ চমৎকার! ১০টি পাংচুয়েশন ও ক্যাপিটালাইজেশনই নিখুঁতভাবে সমাধান হয়েছে।";
      }
    } else if (wbId === "wb-writing-blueprint") {
      const bp = WRITING_BLUEPRINTS[WB_STATE.bpIdx] || WRITING_BLUEPRINTS[0];
      const z = bp.zones[WB_STATE.bpZoneIdx] || bp.zones[0];
      const zTitle = document.getElementById("wbBpZoneTitle");
      const zWeight = document.getElementById("wbBpZoneWeight");
      const zSample = document.getElementById("wbBpZoneSample");
      const zTip = document.getElementById("wbBpZoneTip");
      if (zTitle) zTitle.textContent = z.title;
      if (zWeight) zWeight.textContent = `Weight: ${z.weight}`;
      if (zSample) zSample.textContent = z.sample;
      if (zTip) zTip.textContent = z.tip;
    }
  }

  // --------------------------------------------------------------------------
  // WORKBENCH REGISTRY
  // --------------------------------------------------------------------------
  window.WORKBENCH_CONFIGS = [
    {
      id: "wb-transform",
      title: "Transformation & Voice Stepper",
      bnTitle: "ট্রান্সফরমেশন ও ভয়েস স্টেপার",
      icon: "🔄",
      topicKeys: ["changing-sentences"],
      subtitle: "স্লাইডার টেনে ধাপে ধাপে Simple–Complex–Compound, Voice ও Degree রূপান্তর দেখো।",
      renderWorkbench: function (container) {
        const preset = TRANSFORM_PRESETS[WB_STATE.transformPresetIdx] || TRANSFORM_PRESETS[0];
        container.innerHTML = `
          <div class="wb-controls">
            <label class="wb-label">বোর্ড ট্রান্সফরমেশন উদাহরণ বেছে নাও:</label>
            <select id="wbTransSelect" class="wb-select">
              ${TRANSFORM_PRESETS.map((p, i) => `<option value="${i}" ${i === WB_STATE.transformPresetIdx ? "selected" : ""}>${p.label}</option>`).join("")}
            </select>
            <div class="wb-slider-row">
              <div class="wb-slider-head">
                <span>ধাপ পরিবর্তন করো (Drag Smoothly):</span>
                <span id="wbTransStepLbl" class="wb-pill">Step 1 / 4</span>
              </div>
              <input id="wbTransSlider" type="range" class="wb-slider" min="0" max="${preset.steps.length - 1}" step="1" value="${WB_STATE.transformStep}">
            </div>
          </div>
          <div class="wb-stage-card">
            <div id="wbTransStageBadge" class="wb-stage-badge"></div>
            <div class="wb-original-line"><strong>Original:</strong> ${preset.source}</div>
            <div id="wbTransPreview" class="wb-preview-box"></div>
            <div id="wbTransNote" class="wb-note-box"></div>
          </div>`;
        const sel = document.getElementById("wbTransSelect");
        const slider = document.getElementById("wbTransSlider");
        if (sel) sel.addEventListener("change", (e) => {
          WB_STATE.transformPresetIdx = parseInt(e.target.value, 10) || 0;
          WB_STATE.transformStep = 0;
          window.WORKBENCH_CONFIGS[0].renderWorkbench(container);
        });
        if (slider) {
          setSliderFill(slider);
          slider.addEventListener("input", (e) => {
            WB_STATE.transformStep = parseInt(e.target.value, 10) || 0;
            setSliderFill(e.target);
            updateWorkbenchLive("wb-transform");
          });
        }
        updateWorkbenchLive("wb-transform");
      },
      updateWorkbenchLive: () => updateWorkbenchLive("wb-transform")
    },
    {
      id: "wb-narration",
      title: "Passage Narration Shift Visualizer",
      bnTitle: "প্যাসেজ ন্যারেশন শিফট ল্যাব",
      icon: "💬",
      topicKeys: ["narration"],
      subtitle: "৫ ধাপের স্লাইডারে Reporting Verb, Pronoun, Tense ও Time Adverb পরিবর্তন দেখো।",
      renderWorkbench: function (container) {
        const preset = NARRATION_PRESETS[WB_STATE.narrationPresetIdx] || NARRATION_PRESETS[0];
        container.innerHTML = `
          <div class="wb-controls">
            <label class="wb-label">বোর্ড সংলাপ নির্বাচন করো:</label>
            <select id="wbNarSelect" class="wb-select">
              ${NARRATION_PRESETS.map((p, i) => `<option value="${i}" ${i === WB_STATE.narrationPresetIdx ? "selected" : ""}>${p.label}</option>`).join("")}
            </select>
            <div class="wb-slider-row">
              <div class="wb-slider-head">
                <span>রূপান্তর ধাপ (1 → 5):</span>
                <span id="wbNarStageLbl" class="wb-pill">Stage 1 / 5</span>
              </div>
              <input id="wbNarSlider" type="range" class="wb-slider" min="0" max="${preset.stages.length - 1}" step="1" value="${WB_STATE.narrationStage}">
            </div>
          </div>
          <div class="wb-stage-card">
            <div id="wbNarBadge" class="wb-stage-badge"></div>
            <div id="wbNarPreview" class="wb-preview-box"></div>
            <div id="wbNarNote" class="wb-note-box"></div>
          </div>`;
        const sel = document.getElementById("wbNarSelect");
        const slider = document.getElementById("wbNarSlider");
        if (sel) sel.addEventListener("change", (e) => {
          WB_STATE.narrationPresetIdx = parseInt(e.target.value, 10) || 0;
          WB_STATE.narrationStage = 0;
          window.WORKBENCH_CONFIGS[1].renderWorkbench(container);
        });
        if (slider) {
          setSliderFill(slider);
          slider.addEventListener("input", (e) => {
            WB_STATE.narrationStage = parseInt(e.target.value, 10) || 0;
            setSliderFill(e.target);
            updateWorkbenchLive("wb-narration");
          });
        }
        updateWorkbenchLive("wb-narration");
      },
      updateWorkbenchLive: () => updateWorkbenchLive("wb-narration")
    },
    {
      id: "wb-xray",
      title: "Modifier & Pronoun X-Ray",
      bnTitle: "মডিফায়ার ও প্রোনাউন এক্স-রে",
      icon: "🔍",
      topicKeys: ["modifiers", "pronoun-reference"],
      subtitle: "প্যাসেজের হাইলাইট করা শব্দে ট্যাপ করে মডিফায়ার বা ভুল প্রোনাউন সংশোধন যাচাই করো।",
      renderWorkbench: function (container) {
        const mode = WB_STATE.xrayMode;
        const data = XRAY_DATA[mode];
        let mIdx = 0;
        const spans = data.tokens.map((tok) => {
          if (!tok.mod) return `<span>${tok.text}</span>`;
          const curIdx = mIdx++;
          const isFixed = mode === "pronoun" && WB_STATE.xrayFixedSet.has(curIdx);
          const cls = mode === "pronoun" ? (isFixed ? "tok-fixed" : "tok-error") : "tok-mod";
          const label = isFixed ? tok.fixed : tok.text;
          return `<button type="button" class="wb-tok-btn ${cls}" data-xidx="${curIdx}">${label}</button>`;
        }).join("");
        container.innerHTML = `
          <div class="wb-controls">
            <div class="wb-mode-row">
              <button type="button" id="wbXrayModeMod" class="wb-mode-btn ${mode === "modifier" ? "active" : ""}">🔍 Modifier X-Ray</button>
              <button type="button" id="wbXrayModePro" class="wb-mode-btn ${mode === "pronoun" ? "active" : ""}">🎯 Pronoun Reference Fixer</button>
              <span id="wbXrayCount" class="wb-pill"></span>
            </div>
          </div>
          <div class="wb-stage-card">
            <div class="wb-stage-badge">${data.title}</div>
            <div id="wbXrayPassage" class="wb-preview-box">${spans}</div>
            <div class="wb-note-box">
              <strong id="wbXrayTag"></strong><br>
              <span id="wbXrayRule"></span>
            </div>
          </div>`;
        const bMod = document.getElementById("wbXrayModeMod");
        const bPro = document.getElementById("wbXrayModePro");
        if (bMod) bMod.addEventListener("click", () => { WB_STATE.xrayMode = "modifier"; WB_STATE.xraySelectedIdx = 0; window.WORKBENCH_CONFIGS[2].renderWorkbench(container); });
        if (bPro) bPro.addEventListener("click", () => { WB_STATE.xrayMode = "pronoun"; WB_STATE.xraySelectedIdx = 0; window.WORKBENCH_CONFIGS[2].renderWorkbench(container); });
        const pBox = document.getElementById("wbXrayPassage");
        if (pBox) pBox.addEventListener("click", (e) => {
          const btn = e.target.closest(".wb-tok-btn");
          if (!btn) return;
          const idx = parseInt(btn.getAttribute("data-xidx"), 10);
          WB_STATE.xraySelectedIdx = idx;
          if (WB_STATE.xrayMode === "pronoun") {
            const modToks = XRAY_DATA.pronoun.tokens.filter(t => t.mod);
            if (WB_STATE.xrayFixedSet.has(idx)) {
              WB_STATE.xrayFixedSet.delete(idx);
              btn.textContent = modToks[idx].text;
              btn.classList.remove("tok-fixed");
              btn.classList.add("tok-error");
            } else {
              WB_STATE.xrayFixedSet.add(idx);
              btn.textContent = modToks[idx].fixed;
              btn.classList.remove("tok-error");
              btn.classList.add("tok-fixed");
            }
          }
          updateWorkbenchLive("wb-xray");
        });
        updateWorkbenchLive("wb-xray");
      },
      updateWorkbenchLive: () => updateWorkbenchLive("wb-xray")
    },
    {
      id: "wb-punctuation",
      title: "Punctuation Live Diff Lab",
      bnTitle: "পাংচুয়েশন লাইভ ডিফ ল্যাব",
      icon: "✍️",
      topicKeys: ["punctuation"],
      subtitle: "প্রতিটি লাল অংশে ট্যাপ করে সঠিক Punctuation ও Capitalization বসাও এবং লাইভ স্কোর দেখো।",
      renderWorkbench: function (container) {
        const slotsHtml = PUNCT_SLOTS.map((s) => {
          const done = WB_STATE.punctFixedSet.has(s.id);
          return `<button type="button" class="wb-tok-btn ${done ? "tok-fixed" : "tok-error"}" data-pid="${s.id}">${done ? s.fixed : s.raw}</button>`;
        }).join(" ");
        container.innerHTML = `
          <div class="wb-controls">
            <div class="wb-mode-row">
              <span id="wbPunctScore" class="wb-pill">Solved: 0 / 10</span>
              <button type="button" id="wbPunctReveal" class="wb-mode-btn">✅ সব উত্তর দেখাও</button>
              <button type="button" id="wbPunctReset" class="wb-mode-btn">↺ রিসেট</button>
            </div>
          </div>
          <div class="wb-stage-card">
            <div class="wb-stage-badge">Tap each red segment to fix punctuation & capitalization (10 × 0.5 = 5 Marks)</div>
            <div id="wbPunctBox" class="wb-preview-box">${slotsHtml}</div>
            <div id="wbPunctNote" class="wb-note-box">যেকোনো লাল অংশে ট্যাপ করলে তার সঠিক পাংচুয়েশন ও নিয়ম এখানে দেখাবে।</div>
          </div>`;
        const box = document.getElementById("wbPunctBox");
        if (box) box.addEventListener("click", (e) => {
          const btn = e.target.closest(".wb-tok-btn");
          if (!btn) return;
          const id = parseInt(btn.getAttribute("data-pid"), 10);
          const slot = PUNCT_SLOTS[id];
          if (WB_STATE.punctFixedSet.has(id)) {
            WB_STATE.punctFixedSet.delete(id);
            btn.textContent = slot.raw;
            btn.classList.remove("tok-fixed");
            btn.classList.add("tok-error");
          } else {
            WB_STATE.punctFixedSet.add(id);
            btn.textContent = slot.fixed;
            btn.classList.remove("tok-error");
            btn.classList.add("tok-fixed");
          }
          const noteEl = document.getElementById("wbPunctNote");
          if (noteEl) noteEl.textContent = `Rule (${slot.raw} → ${slot.fixed}): ${slot.rule}`;
          updateWorkbenchLive("wb-punctuation");
        });
        const rev = document.getElementById("wbPunctReveal");
        const rst = document.getElementById("wbPunctReset");
        if (rev) rev.addEventListener("click", () => {
          PUNCT_SLOTS.forEach(s => WB_STATE.punctFixedSet.add(s.id));
          window.WORKBENCH_CONFIGS[3].renderWorkbench(container);
        });
        if (rst) rst.addEventListener("click", () => {
          WB_STATE.punctFixedSet.clear();
          window.WORKBENCH_CONFIGS[3].renderWorkbench(container);
        });
        updateWorkbenchLive("wb-punctuation");
      },
      updateWorkbenchLive: () => updateWorkbenchLive("wb-punctuation")
    },
    {
      id: "wb-writing-blueprint",
      title: "Formal Writing Anatomy & Word-Meter",
      bnTitle: "রাইটিং ফরম্যাট ও ওয়ার্ড-মিটার স্টুডিও",
      icon: "📐",
      topicKeys: ["formal-letter-email", "report-writing", "paragraph", "composition"],
      subtitle: "বোর্ডের ৪টি রাইটিং ফরম্যাটের অংশভিত্তিক নম্বর বণ্টন, গোল্ডেন স্ট্রাকচার ও লাইভ ওয়ার্ড কাউন্টার।",
      renderWorkbench: function (container) {
        const bp = WRITING_BLUEPRINTS[WB_STATE.bpIdx] || WRITING_BLUEPRINTS[0];
        container.innerHTML = `
          <div class="wb-controls">
            <label class="wb-label">রাইটিং ফরম্যাট বেছে নাও:</label>
            <select id="wbBpSelect" class="wb-select">
              ${WRITING_BLUEPRINTS.map((b, i) => `<option value="${i}" ${i === WB_STATE.bpIdx ? "selected" : ""}>${b.label}</option>`).join("")}
            </select>
            <div class="wb-mode-row" id="wbBpZoneBtns">
              ${bp.zones.map((z, i) => `<button type="button" class="wb-mode-btn ${i === WB_STATE.bpZoneIdx ? "active" : ""}" data-zidx="${i}">${z.title}</button>`).join("")}
            </div>
          </div>
          <div class="wb-stage-card">
            <div class="wb-slider-head">
              <strong id="wbBpZoneTitle"></strong>
              <span id="wbBpZoneWeight" class="wb-pill"></span>
            </div>
            <pre id="wbBpZoneSample" class="wb-code-pre"></pre>
            <div id="wbBpZoneTip" class="wb-note-box"></div>
            <div class="wb-word-meter">
              <div class="wb-slider-head">
                <span>লাইভ প্র্যাকটিস ওয়ার্ড-মিটার (Target: ${bp.targetMin}–${bp.targetMax} words):</span>
                <span id="wbBpWordCount" class="wb-pill">0 words</span>
              </div>
              <textarea id="wbBpDraft" class="wb-textarea" rows="4" placeholder="এখানে তোমার খসড়া ইংরেজি রাইটিং লিখে ওয়ার্ড কাউন্ট ও টার্গেট রেঞ্জ যাচাই করো..."></textarea>
            </div>
          </div>`;
        const sel = document.getElementById("wbBpSelect");
        if (sel) sel.addEventListener("change", (e) => {
          WB_STATE.bpIdx = parseInt(e.target.value, 10) || 0;
          WB_STATE.bpZoneIdx = 0;
          window.WORKBENCH_CONFIGS[4].renderWorkbench(container);
        });
        const zWrap = document.getElementById("wbBpZoneBtns");
        if (zWrap) zWrap.addEventListener("click", (e) => {
          const btn = e.target.closest("button[data-zidx]");
          if (!btn) return;
          WB_STATE.bpZoneIdx = parseInt(btn.getAttribute("data-zidx"), 10) || 0;
          zWrap.querySelectorAll("button").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          updateWorkbenchLive("wb-writing-blueprint");
        });
        const draft = document.getElementById("wbBpDraft");
        if (draft) draft.addEventListener("input", (e) => {
          const words = e.target.value.trim().split(/\s+/).filter(Boolean).length;
          const badge = document.getElementById("wbBpWordCount");
          if (badge) {
            const status = words === 0 ? "" : (words < bp.targetMin ? " (কম)" : (words > bp.targetMax ? " (বেশি)" : " ✅ পারফেক্ট"));
            badge.textContent = `${words} words${status}`;
          }
        });
        updateWorkbenchLive("wb-writing-blueprint");
      },
      updateWorkbenchLive: () => updateWorkbenchLive("wb-writing-blueprint")
    }
  ];

  window.updateWorkbenchLive = updateWorkbenchLive;
  window.WB_INTERNAL_TEST_HOOK = { TRANSFORM_PRESETS, NARRATION_PRESETS, XRAY_DATA, PUNCT_SLOTS, WRITING_BLUEPRINTS, WB_STATE };
})();

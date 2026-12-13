// ERC-YAN HSC 2027 ENGLISH 2ND PAPER — MODULAR PRONOUN REFERENCE BANK (28 ORIGINAL SETS • 140 CHECKPOINTS)
(function () {
  const PRONOUN_EXTRA_SETS = [
  {
    "id": "pr01",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 01 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 01: Trees and Our Environment",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Trees are our best friends on earth. It gives us oxygen, shade, and sweet fruits. People who cut down trees recklessly destroy his own future. Many villagers plant saplings along roads which prevents soil erosion. One should protect trees as if it were one's own family. Everyone knows that this is vital for survival.",
    "modelRewrite": "Trees are our best friends on earth. They give us oxygen, shade, and sweet fruits. People who cut down trees recklessly destroy their own future. Many villagers plant saplings along roads that prevent soil erosion. One should protect trees as if they were one's own family. Everyone knows that tree plantation is vital for survival.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "It gives us oxygen",
        "corrected": "They give us oxygen",
        "accepted": [
          "They",
          "They give",
          "They give us oxygen"
        ],
        "ruleRef": "Plural Antecedent (Trees → They)",
        "exp": "'Trees' Plural হওয়ায় 'It gives' নয়, 'They give' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "destroy his own future",
        "corrected": "destroy their own future",
        "accepted": [
          "their",
          "their own future",
          "destroy their own future"
        ],
        "ruleRef": "Plural Possessive (People → their)",
        "exp": "'People' Plural হওয়ায় 'his' নয়, 'their' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "roads which prevents",
        "corrected": "roads, which prevents / saplings that prevent",
        "accepted": [
          "that prevent",
          "which prevent",
          "saplings that prevent"
        ],
        "ruleRef": "Antecedent & Verb Agreement",
        "exp": "Saplings Plural হওয়ায় 'that prevent' বা অস্পষ্টতা দূর করতে স্পষ্ট গঠন বসবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "as if it were",
        "corrected": "as if they were",
        "accepted": [
          "they",
          "they were",
          "as if they were"
        ],
        "ruleRef": "Plural Antecedent (trees → they)",
        "exp": "'trees' Plural হওয়ায় 'it' নয়, 'they' বসবে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this is vital",
        "corrected": "that tree plantation is vital",
        "accepted": [
          "tree plantation",
          "planting trees",
          "that tree plantation is vital"
        ],
        "ruleRef": "Vague Demonstrative ('this')",
        "exp": "'this' দিয়ে নির্দিষ্ট কী বোঝানো হচ্ছে অস্পষ্ট; 'tree plantation' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr02",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 02 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 02: Two Sisters at the Science Fair",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Nabila and Tasnim built a solar robot for the college fair. She worked on the coding while the other wired the motor. During the demo, Nabila told Tasnim that she had forgotten the spare battery. The judges praised the prototype who stopped before obstacles. Every student must test their circuit early. It brought them the first prize.",
    "modelRewrite": "Nabila and Tasnim built a solar robot for the college fair. Nabila worked on the coding while Tasnim wired the motor. During the demo, Nabila told Tasnim that Tasnim had forgotten the spare battery. The judges praised the prototype which stopped before obstacles. Every student must test his or her circuit early. Their teamwork brought them the first prize.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "She worked on the coding",
        "corrected": "Nabila worked on the coding",
        "accepted": [
          "Nabila",
          "Tasnim",
          "Nabila worked on the coding"
        ],
        "ruleRef": "Ambiguous Pronoun ('She')",
        "exp": "দুই বোনের মধ্যে 'She' কে তা অস্পষ্ট; নির্দিষ্ট নাম ('Nabila') বসাতে হবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "that she had forgotten",
        "corrected": "that Tasnim had forgotten",
        "accepted": [
          "Tasnim",
          "Nabila",
          "that Tasnim had forgotten"
        ],
        "ruleRef": "Ambiguous Pronoun ('she')",
        "exp": "'she' দিয়ে কাকে বোঝাচ্ছে অস্পষ্ট; নির্দিষ্ট নাম বসাতে হবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "the prototype who stopped",
        "corrected": "the prototype which stopped",
        "accepted": [
          "which",
          "that",
          "which stopped",
          "the prototype which stopped"
        ],
        "ruleRef": "Thing Relative Pronoun (who → which/that)",
        "exp": "বস্তুর ('prototype') জন্য 'who' নয়, 'which / that' বসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "Every student must test their",
        "corrected": "Every student must test his or her",
        "accepted": [
          "his or her",
          "his",
          "her",
          "Every student must test his or her"
        ],
        "ruleRef": "Singular Antecedent (Every student → his/her)",
        "exp": "'Every student' Singular হওয়ায় প্রথাগত নিয়মে 'his or her' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "It brought them",
        "corrected": "Their teamwork brought them",
        "accepted": [
          "Their teamwork",
          "The prototype",
          "Their teamwork brought them"
        ],
        "ruleRef": "Vague 'It'",
        "exp": "'It' কী বোঝাচ্ছে অস্পষ্ট; 'Their teamwork / The prototype' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr03",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 03 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 03: The Sundarbans and Coastal Safety",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "The Sundarbans is the largest mangrove forest in the world. They protect Bangladesh from deadly cyclones. Many tourists visit the forest who love wildlife photography. Poachers hunt deer and tigers, and he destroys ecological balance. One should respect forest laws for his own safety. We must realize that it is our natural shield.",
    "modelRewrite": "The Sundarbans is the largest mangrove forest in the world. It protects Bangladesh from deadly cyclones. Many tourists who love wildlife photography visit the forest. Poachers hunt deer and tigers, and they destroy ecological balance. One should respect forest laws for one's own safety. We must realize that the Sundarbans is our natural shield.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "They protect Bangladesh",
        "corrected": "It protects Bangladesh",
        "accepted": [
          "It",
          "It protects",
          "It protects Bangladesh"
        ],
        "ruleRef": "Singular Forest Name (The Sundarbans → It)",
        "exp": "'The Sundarbans' একটি বন (Singular), তাই 'They' নয়, 'It protects' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "visit the forest who love",
        "corrected": "tourists who love wildlife photography",
        "accepted": [
          "tourists who love",
          "who love",
          "Many tourists who love wildlife photography"
        ],
        "ruleRef": "Misplaced Relative ('forest who')",
        "exp": "'who' ব্যক্তির ('tourists') ঠিক পরে বসতে হবে, 'forest'-এর পরে নয়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "and he destroys",
        "corrected": "and they destroy",
        "accepted": [
          "they",
          "they destroy",
          "and they destroy"
        ],
        "ruleRef": "Plural Antecedent (Poachers → they)",
        "exp": "'Poachers' Plural হওয়ায় 'he destroys' নয়, 'they destroy' বসবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "for his own safety",
        "corrected": "for one's own safety",
        "accepted": [
          "one's",
          "one's own safety",
          "for one's own safety"
        ],
        "ruleRef": "One → one's Agreement",
        "exp": "Subject 'One' হলে Possessive অবশ্যই 'one's' হয় ('his' নয়)।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that it is our natural shield",
        "corrected": "that the Sundarbans is our natural shield",
        "accepted": [
          "the Sundarbans",
          "the forest",
          "that the Sundarbans is our natural shield"
        ],
        "ruleRef": "Vague 'it'",
        "exp": "'it'-এর বদলে স্পষ্ট করে 'the Sundarbans / the forest' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr04",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 04 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 04: Value of Reading Books",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Books are the silent companions of human civilization. It opens the doors of imagination for every reader. A student which reads beyond textbooks gains deep wisdom. When Arif lent Karim a classic novel, he promised to return it within a week. Libraries store rare journals, and we should visit it often. Everyone admits that this shapes noble character.",
    "modelRewrite": "Books are the silent companions of human civilization. They open the doors of imagination for every reader. A student who reads beyond textbooks gains deep wisdom. When Arif lent Karim a classic novel, Karim promised to return it within a week. Libraries store rare journals, and we should visit them often. Everyone admits that reading books shapes noble character.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "It opens the doors",
        "corrected": "They open the doors",
        "accepted": [
          "They",
          "They open",
          "They open the doors"
        ],
        "ruleRef": "Plural Antecedent (Books → They)",
        "exp": "'Books' Plural হওয়ায় 'They open' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "A student which reads",
        "corrected": "A student who reads",
        "accepted": [
          "who",
          "who reads",
          "A student who reads"
        ],
        "ruleRef": "Person Relative Pronoun (which → who)",
        "exp": "ব্যক্তির ('student') পর 'which' নয়, 'who' বসে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "he promised to return",
        "corrected": "Karim promised to return",
        "accepted": [
          "Karim",
          "Karim promised",
          "Karim promised to return"
        ],
        "ruleRef": "Ambiguous 'he'",
        "exp": "Arif ও Karim-এর মধ্যে কে ফেরত দেবে তা স্পষ্ট করতে 'Karim' বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "we should visit it often",
        "corrected": "we should visit them often",
        "accepted": [
          "them",
          "visit them",
          "we should visit them often"
        ],
        "ruleRef": "Plural Antecedent (Libraries → them)",
        "exp": "'Libraries' Plural হওয়ায় 'it' নয়, 'them' বসবে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this shapes",
        "corrected": "that reading books shapes",
        "accepted": [
          "reading books",
          "reading",
          "that reading books shapes"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "'this'-এর জায়গায় স্পষ্ট Noun Phrase 'reading books' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr05",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 05 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 05: Punctuality in Student Life",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Punctuality is a priceless virtue for every learner. They help a student finish tasks without panic. A person which ignores time can never achieve greatness. One must value every minute of his youth. When Sami met Rashed at the gate, he looked anxious about the clock. Teachers say that it is the secret of success.",
    "modelRewrite": "Punctuality is a priceless virtue for every learner. It helps a student finish tasks without panic. A person who ignores time can never achieve greatness. One must value every minute of one's youth. When Sami met Rashed at the gate, Rashed looked anxious about the clock. Teachers say that punctuality is the secret of success.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "They help a student",
        "corrected": "It helps a student",
        "accepted": [
          "It",
          "It helps",
          "It helps a student"
        ],
        "ruleRef": "Singular Abstract Noun (Punctuality → It)",
        "exp": "'Punctuality' Uncountable Singular, তাই 'It helps' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "A person which ignores",
        "corrected": "A person who ignores",
        "accepted": [
          "who",
          "who ignores",
          "A person who ignores"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "ব্যক্তির পর 'who' বসে, 'which' নয়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "of his youth",
        "corrected": "of one's youth",
        "accepted": [
          "one's",
          "one's youth",
          "of one's youth"
        ],
        "ruleRef": "One → one's",
        "exp": "'One'-এর Possessive হলো 'one's'।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "he looked anxious",
        "corrected": "Rashed looked anxious",
        "accepted": [
          "Rashed",
          "Sami",
          "Rashed looked anxious"
        ],
        "ruleRef": "Ambiguous 'he'",
        "exp": "Sami না Rashed উদ্বিগ্ন ছিল তা স্পষ্ট করতে নাম বসাতে হবে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that it is the secret",
        "corrected": "that punctuality is the secret",
        "accepted": [
          "punctuality",
          "that punctuality is the secret"
        ],
        "ruleRef": "Vague 'it'",
        "exp": "স্পষ্টভাবে 'punctuality' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr06",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 06 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 06: Traffic Congestion in Dhaka",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Traffic jam is a daily ordeal for Dhaka commuters. They waste millions of working hours every month. Drivers which overtake recklessly cause fatal crashes. The police fined a bus driver, and he apologized immediately. Citizens should use footbridges for his own safety. Experts agree that this needs modern public transit.",
    "modelRewrite": "Traffic jam is a daily ordeal for Dhaka commuters. It wastes millions of working hours every month. Drivers who overtake recklessly cause fatal crashes. The police fined a bus driver, and the driver apologized immediately. Citizens should use footbridges for their own safety. Experts agree that solving traffic jams needs modern public transit.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "They waste millions",
        "corrected": "It wastes millions",
        "accepted": [
          "It",
          "It wastes",
          "It wastes millions"
        ],
        "ruleRef": "Singular Noun (Traffic jam → It)",
        "exp": "'Traffic jam' Singular হওয়ায় 'It wastes' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Drivers which overtake",
        "corrected": "Drivers who overtake",
        "accepted": [
          "who",
          "who overtake",
          "Drivers who overtake"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "ব্যক্তি ('Drivers') হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "and he apologized",
        "corrected": "and the driver apologized",
        "accepted": [
          "the driver",
          "the bus driver",
          "and the driver apologized"
        ],
        "ruleRef": "Ambiguous 'he'",
        "exp": "পুলিশ না ড্রাইভার ক্ষমা চাইল তা স্পষ্ট করতে 'the driver' বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "for his own safety",
        "corrected": "for their own safety",
        "accepted": [
          "their",
          "their own safety",
          "for their own safety"
        ],
        "ruleRef": "Plural Possessive (Citizens → their)",
        "exp": "'Citizens' Plural হওয়ায় 'their' বসবে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this needs",
        "corrected": "that solving traffic jams needs",
        "accepted": [
          "solving traffic jams",
          "traffic congestion",
          "this problem"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "অস্পষ্ট 'this'-এর বদলে 'this problem / traffic congestion' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr07",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 07 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 07: The Rivers of Bangladesh",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Bangladesh is crisscrossed by hundreds of mighty rivers. It nourishes our fertile paddy fields every monsoon. Farmers depend on river water who irrigate winter crops. Factories dump toxic chemicals into canals, and it kills aquatic fish. One must keep rivers clean for his future generations. History proves that they are our lifeline.",
    "modelRewrite": "Bangladesh is crisscrossed by hundreds of mighty rivers. They nourish our fertile paddy fields every monsoon. Farmers who irrigate winter crops depend on river water. Factories dump toxic chemicals into canals, and this pollution kills aquatic fish. One must keep rivers clean for one's future generations. History proves that rivers are our lifeline.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "It nourishes our",
        "corrected": "They nourish our",
        "accepted": [
          "They",
          "They nourish",
          "They nourish our"
        ],
        "ruleRef": "Plural Antecedent (rivers → They)",
        "exp": "'rivers' Plural হওয়ায় 'They nourish' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "river water who irrigate",
        "corrected": "Farmers who irrigate",
        "accepted": [
          "Farmers who irrigate",
          "who irrigate"
        ],
        "ruleRef": "Misplaced Relative ('water who')",
        "exp": "'who' ব্যক্তির ('Farmers') ঠিক পরে বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "and it kills",
        "corrected": "and this pollution kills",
        "accepted": [
          "this pollution",
          "toxic chemicals",
          "they kill",
          "the waste"
        ],
        "ruleRef": "Vague/Number Mismatch ('it')",
        "exp": "'chemicals' Plural বা অস্পষ্ট 'it'-এর বদলে 'this pollution / toxic chemicals' বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "for his future generations",
        "corrected": "for one's future generations",
        "accepted": [
          "one's",
          "one's future generations"
        ],
        "ruleRef": "One → one's",
        "exp": "'One'-এর Possessive 'one's'।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that they are our lifeline",
        "corrected": "that rivers are our lifeline",
        "accepted": [
          "rivers",
          "our rivers",
          "that rivers are our lifeline"
        ],
        "ruleRef": "Clear Antecedent",
        "exp": "অস্পষ্টতা দূর করে 'rivers' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr08",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 08 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 08: Responsible Smartphone Use",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Smartphones have transformed modern education rapidly. It lets students access global libraries in seconds. However, teenagers which scroll until midnight suffer from fatigue. When Hasan warned Mahin about eye strain, he smiled and kept scrolling. A learner should control their screen time wisely. Doctors warn that this ruins deep sleep.",
    "modelRewrite": "Smartphones have transformed modern education rapidly. They let students access global libraries in seconds. However, teenagers who scroll until midnight suffer from fatigue. When Hasan warned Mahin about eye strain, Mahin smiled and kept scrolling. A learner should control his or her screen time wisely. Doctors warn that excessive screen time ruins deep sleep.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "It lets students",
        "corrected": "They let students",
        "accepted": [
          "They",
          "They let",
          "They let students"
        ],
        "ruleRef": "Plural Antecedent (Smartphones → They)",
        "exp": "'Smartphones' Plural হওয়ায় 'They let' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "teenagers which scroll",
        "corrected": "teenagers who scroll",
        "accepted": [
          "who",
          "who scroll",
          "teenagers who scroll"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'teenagers' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "he smiled and kept scrolling",
        "corrected": "Mahin smiled and kept scrolling",
        "accepted": [
          "Mahin",
          "Mahin smiled",
          "Mahin smiled and kept scrolling"
        ],
        "ruleRef": "Ambiguous 'he'",
        "exp": "Hasan না Mahin হাসল তা স্পষ্ট করতে 'Mahin' বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "A learner should control their",
        "corrected": "A learner should control his or her",
        "accepted": [
          "his or her",
          "his",
          "her"
        ],
        "ruleRef": "Singular Antecedent (A learner)",
        "exp": "'A learner' Singular হওয়ায় 'his or her' বসবে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this ruins deep sleep",
        "corrected": "that excessive screen time ruins deep sleep",
        "accepted": [
          "excessive screen time",
          "late-night scrolling",
          "screen addiction"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "'this'-এর বদলে 'excessive screen time / late-night scrolling' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr09",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 09 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 09: Healthy Diet and Exercise",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Good health is the foundation of a joyful life. They cannot be bought with money alone. People which eat oily junk food daily invite chronic disease. Vegetables and fruits supply essential vitamins, and we should eat it regularly. One must exercise every morning to keep his heart strong. Physicians say that this prevents obesity.",
    "modelRewrite": "Good health is the foundation of a joyful life. It cannot be bought with money alone. People who eat oily junk food daily invite chronic disease. Vegetables and fruits supply essential vitamins, and we should eat them regularly. One must exercise every morning to keep one's heart strong. Physicians say that regular exercise prevents obesity.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "They cannot be bought",
        "corrected": "It cannot be bought",
        "accepted": [
          "It",
          "It cannot be bought"
        ],
        "ruleRef": "Singular Noun (Good health → It)",
        "exp": "'Good health' Singular, তাই 'It' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "People which eat",
        "corrected": "People who eat",
        "accepted": [
          "who",
          "who eat",
          "People who eat"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'People'-এর পর 'who' বসে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "we should eat it regularly",
        "corrected": "we should eat them regularly",
        "accepted": [
          "them",
          "eat them",
          "we should eat them regularly"
        ],
        "ruleRef": "Plural Antecedent (Vegetables and fruits → them)",
        "exp": "Plural হওয়ায় 'them' বসবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "keep his heart strong",
        "corrected": "keep one's heart strong",
        "accepted": [
          "one's",
          "one's heart"
        ],
        "ruleRef": "One → one's",
        "exp": "'One'-এর সাথে 'one's' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this prevents obesity",
        "corrected": "that regular exercise prevents obesity",
        "accepted": [
          "regular exercise",
          "a balanced lifestyle",
          "healthy eating"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "'this'-এর বদলে 'regular exercise' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr10",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 10 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 10: Honesty in Society",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Honesty is a noble quality that earns universal respect. They make a person fearless in times of trial. A trader which sells pure goods wins loyal customers. When the shopkeeper returned the extra money to the customer, he thanked him warmly. Everyone knows that it builds lasting trust. One must never abandon his principles.",
    "modelRewrite": "Honesty is a noble quality that earns universal respect. It makes a person fearless in times of trial. A trader who sells pure goods wins loyal customers. When the shopkeeper returned the extra money to the customer, the customer thanked the shopkeeper warmly. Everyone knows that honesty builds lasting trust. One must never abandon one's principles.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "They make a person",
        "corrected": "It makes a person",
        "accepted": [
          "It",
          "It makes",
          "It makes a person"
        ],
        "ruleRef": "Singular Abstract Noun (Honesty → It)",
        "exp": "'Honesty' Singular হওয়ায় 'It makes' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "A trader which sells",
        "corrected": "A trader who sells",
        "accepted": [
          "who",
          "who sells"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'trader' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "he thanked him warmly",
        "corrected": "the customer thanked the shopkeeper warmly",
        "accepted": [
          "the customer thanked the shopkeeper",
          "the customer",
          "the customer thanked him"
        ],
        "ruleRef": "Ambiguous 'he / him'",
        "exp": "কে কাকে ধন্যবাদ দিল স্পষ্ট করতে 'the customer thanked the shopkeeper' বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "that it builds lasting trust",
        "corrected": "that honesty builds lasting trust",
        "accepted": [
          "honesty",
          "that honesty builds lasting trust"
        ],
        "ruleRef": "Vague 'it'",
        "exp": "স্পষ্ট করে 'honesty' বসাতে হবে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "abandon his principles",
        "corrected": "abandon one's principles",
        "accepted": [
          "one's",
          "one's principles"
        ],
        "ruleRef": "One → one's",
        "exp": "'One'-এর Possessive 'one's'।"
      }
    ]
  },
  {
    "id": "pr11",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 11 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 11: The Heritage of Jamdani",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Jamdani sarees are woven by skilled artisans in Narayanganj. It takes weeks of patient handwork to complete. Weavers which master intricate motifs preserve an ancient tradition. UNESCO recognized Jamdani, and they declared it intangible heritage. Every Bangladeshi feels proud of his craft. Buyers should support it directly.",
    "modelRewrite": "Jamdani sarees are woven by skilled artisans in Narayanganj. They take weeks of patient handwork to complete. Weavers who master intricate motifs preserve an ancient tradition. UNESCO recognized Jamdani, and it declared Jamdani intangible heritage. Every Bangladeshi feels proud of this craft. Buyers should support the weavers directly.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "It takes weeks",
        "corrected": "They take weeks",
        "accepted": [
          "They",
          "They take",
          "They take weeks"
        ],
        "ruleRef": "Plural Antecedent (Jamdani sarees → They)",
        "exp": "'sarees' Plural হওয়ায় 'They take' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Weavers which master",
        "corrected": "Weavers who master",
        "accepted": [
          "who",
          "who master"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Weavers' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "and they declared",
        "corrected": "and it declared",
        "accepted": [
          "it",
          "UNESCO",
          "it declared"
        ],
        "ruleRef": "Singular Organization (UNESCO → it)",
        "exp": "'UNESCO' একটি সংস্থা (Singular), তাই 'they' নয়, 'it' বসবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "proud of his craft",
        "corrected": "proud of this craft",
        "accepted": [
          "this craft",
          "our craft",
          "its craft"
        ],
        "ruleRef": "Unclear Possessive ('his')",
        "exp": "শিল্পটি ব্যক্তির নয়, জাতির — 'this craft / our craft' বসবে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "should support it directly",
        "corrected": "should support the weavers directly",
        "accepted": [
          "the weavers",
          "the artisans",
          "Jamdani weavers"
        ],
        "ruleRef": "Unclear Object ('it')",
        "exp": "কারো প্রতি সহায়তা বোঝাতে 'the weavers / the artisans' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr12",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 12 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 12: Protecting Honeybees",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Honeybees play a gigantic role in pollinating our crops. It transfers pollen from flower to flower every day. Farmers which spray toxic pesticides harm bee colonies unintentionally. Without pollinators, fruit orchards would suffer, and it would raise food prices. One can plant native flowers on his balcony. Scientists stress that this saves biodiversity.",
    "modelRewrite": "Honeybees play a gigantic role in pollinating our crops. They transfer pollen from flower to flower every day. Farmers who spray toxic pesticides harm bee colonies unintentionally. Without pollinators, fruit orchards would suffer, and this loss would raise food prices. One can plant native flowers on one's balcony. Scientists stress that protecting bees saves biodiversity.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "It transfers pollen",
        "corrected": "They transfer pollen",
        "accepted": [
          "They",
          "They transfer",
          "They transfer pollen"
        ],
        "ruleRef": "Plural Antecedent (Honeybees → They)",
        "exp": "'Honeybees' Plural হওয়ায় 'They transfer' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Farmers which spray",
        "corrected": "Farmers who spray",
        "accepted": [
          "who",
          "who spray"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Farmers' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "and it would raise",
        "corrected": "and this loss would raise",
        "accepted": [
          "this loss",
          "the decline",
          "crop failure"
        ],
        "ruleRef": "Vague 'it'",
        "exp": "অস্পষ্ট 'it'-এর বদলে 'this loss / crop failure' বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "on his balcony",
        "corrected": "on one's balcony",
        "accepted": [
          "one's",
          "one's balcony"
        ],
        "ruleRef": "One → one's",
        "exp": "'One'-এর সাথে 'one's' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this saves biodiversity",
        "corrected": "that protecting bees saves biodiversity",
        "accepted": [
          "protecting bees",
          "planting native flowers"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "'this'-এর বদলে 'protecting bees / planting native flowers' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr13",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 13 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 13: Winter Migratory Birds",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Migratory birds travel thousands of miles to reach Bangladesh in winter. It takes shelter in the quiet haors of Sunamganj. Poachers which set illegal traps threaten these harmless guests. When a ranger caught a hunter near the marsh, he warned him sternly. Citizens must protect wetlands for his own ecosystem. Everyone realizes that they enrich nature.",
    "modelRewrite": "Migratory birds travel thousands of miles to reach Bangladesh in winter. They take shelter in the quiet haors of Sunamganj. Poachers who set illegal traps threaten these harmless guests. When a ranger caught a hunter near the marsh, the ranger warned the hunter sternly. Citizens must protect wetlands for their own ecosystem. Everyone realizes that migratory birds enrich nature.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "It takes shelter",
        "corrected": "They take shelter",
        "accepted": [
          "They",
          "They take",
          "They take shelter"
        ],
        "ruleRef": "Plural Antecedent (birds → They)",
        "exp": "'birds' Plural হওয়ায় 'They take' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Poachers which set",
        "corrected": "Poachers who set",
        "accepted": [
          "who",
          "who set"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Poachers' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "he warned him sternly",
        "corrected": "the ranger warned the hunter sternly",
        "accepted": [
          "the ranger warned the hunter",
          "the ranger"
        ],
        "ruleRef": "Ambiguous 'he / him'",
        "exp": "কে কাকে সতর্ক করল তা স্পষ্ট করতে 'the ranger warned the hunter' বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "for his own ecosystem",
        "corrected": "for their own ecosystem",
        "accepted": [
          "their",
          "their own ecosystem"
        ],
        "ruleRef": "Plural Possessive (Citizens → their)",
        "exp": "'Citizens' Plural হওয়ায় 'their' বসবে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that they enrich nature",
        "corrected": "that migratory birds enrich nature",
        "accepted": [
          "migratory birds",
          "these birds"
        ],
        "ruleRef": "Clear Antecedent",
        "exp": "স্পষ্টভাবে 'migratory birds' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr14",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 14 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 14: Youth Volunteering in Floods",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Young volunteers are the pride of our nation during disasters. He wades through deep floodwater to rescue stranded families. Donors which contribute dry food and medicine save countless lives. When Rafi handed Jalal a relief kit, he smiled with deep gratitude. One feels true joy when he serves humanity. Society knows that this builds unity.",
    "modelRewrite": "Young volunteers are the pride of our nation during disasters. They wade through deep floodwater to rescue stranded families. Donors who contribute dry food and medicine save countless lives. When Rafi handed Jalal a relief kit, Jalal smiled with deep gratitude. One feels true joy when one serves humanity. Society knows that volunteering builds unity.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "He wades through",
        "corrected": "They wade through",
        "accepted": [
          "They",
          "They wade",
          "They wade through"
        ],
        "ruleRef": "Plural Antecedent (volunteers → They)",
        "exp": "'volunteers' Plural হওয়ায় 'They wade' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Donors which contribute",
        "corrected": "Donors who contribute",
        "accepted": [
          "who",
          "who contribute"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Donors' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "he smiled with deep gratitude",
        "corrected": "Jalal smiled with deep gratitude",
        "accepted": [
          "Jalal",
          "Jalal smiled"
        ],
        "ruleRef": "Ambiguous 'he'",
        "exp": "Rafi না Jalal হাসল তা স্পষ্ট করতে 'Jalal' বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "when he serves humanity",
        "corrected": "when one serves humanity",
        "accepted": [
          "one",
          "one serves",
          "when one serves humanity"
        ],
        "ruleRef": "One → one Agreement",
        "exp": "Subject 'One' হলে পরের Pronoun-ও 'one' হবে ('he' নয়)।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this builds unity",
        "corrected": "that volunteering builds unity",
        "accepted": [
          "volunteering",
          "community service"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "'this'-এর বদলে 'volunteering / community service' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr15",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 15 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 15: Rooftop Gardening in Cities",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Rooftop gardens are turning concrete terraces into green oases. It supplies fresh vegetables and cools hot buildings. Neighbors which exchange saplings build warm friendships. My mother grows tomatoes and chilies, and she waters it every dusk. One can start a small garden on his own roof. Urban planners agree that this fights city heat.",
    "modelRewrite": "Rooftop gardens are turning concrete terraces into green oases. They supply fresh vegetables and cool hot buildings. Neighbors who exchange saplings build warm friendships. My mother grows tomatoes and chilies, and she waters them every dusk. One can start a small garden on one's own roof. Urban planners agree that rooftop gardening fights city heat.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "It supplies fresh",
        "corrected": "They supply fresh",
        "accepted": [
          "They",
          "They supply",
          "They supply fresh"
        ],
        "ruleRef": "Plural Antecedent (gardens → They)",
        "exp": "'gardens' Plural হওয়ায় 'They supply' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Neighbors which exchange",
        "corrected": "Neighbors who exchange",
        "accepted": [
          "who",
          "who exchange"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Neighbors' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "she waters it every dusk",
        "corrected": "she waters them every dusk",
        "accepted": [
          "them",
          "waters them"
        ],
        "ruleRef": "Plural Antecedent (tomatoes and chilies → them)",
        "exp": "Plural হওয়ায় 'them' বসবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "on his own roof",
        "corrected": "on one's own roof",
        "accepted": [
          "one's",
          "one's own roof"
        ],
        "ruleRef": "One → one's",
        "exp": "'One'-এর সাথে 'one's' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this fights city heat",
        "corrected": "that rooftop gardening fights city heat",
        "accepted": [
          "rooftop gardening",
          "urban greenery"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "'this'-এর বদলে 'rooftop gardening' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr16",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 16 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 16: The Language Movement of 1952",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "The Language Movement of 1952 is a glorious chapter in our history. They taught the world how deeply a nation can love its mother tongue. Brave students which marched in Dhaka faced police bullets fearlessly. UNESCO honored this sacrifice, and they declared 21 February International Mother Language Day. Every citizen bows his head in tribute. We must never forget it.",
    "modelRewrite": "The Language Movement of 1952 is a glorious chapter in our history. It taught the world how deeply a nation can love its mother tongue. Brave students who marched in Dhaka faced police bullets fearlessly. UNESCO honored this sacrifice, and it declared 21 February International Mother Language Day. Every citizen bows his or her head in tribute. We must never forget their sacrifice.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "They taught the world",
        "corrected": "It taught the world",
        "accepted": [
          "It",
          "It taught"
        ],
        "ruleRef": "Singular Event (The Language Movement → It)",
        "exp": "'The Language Movement' Singular হওয়ায় 'It' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Brave students which marched",
        "corrected": "Brave students who marched",
        "accepted": [
          "who",
          "who marched"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'students' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "and they declared",
        "corrected": "and it declared",
        "accepted": [
          "it",
          "UNESCO",
          "it declared"
        ],
        "ruleRef": "Singular Organization (UNESCO → it)",
        "exp": "'UNESCO' Singular সংস্থা, তাই 'it' বসবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "bows his head",
        "corrected": "bows his or her head",
        "accepted": [
          "his or her",
          "their"
        ],
        "ruleRef": "Inclusive Singular Possessive",
        "exp": "'Every citizen'-এর ক্ষেত্রে 'his or her' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "never forget it",
        "corrected": "never forget their sacrifice",
        "accepted": [
          "their sacrifice",
          "this sacrifice",
          "that sacrifice"
        ],
        "ruleRef": "Vague 'it'",
        "exp": "অস্পষ্ট 'it'-এর বদলে 'their sacrifice' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr17",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 17 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 17: Fact-Checking Online News",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Fake news spreads rapidly through messaging apps today. They create panic before anyone checks the facts. Readers which forward sensational links without checking cause real harm. When Tariq showed Nabil a viral post, he immediately spotted the fake date. One should always verify sources before sharing his posts. Journalists say that it protects society.",
    "modelRewrite": "Fake news spreads rapidly through messaging apps today. It creates panic before anyone checks the facts. Readers who forward sensational links without checking cause real harm. When Tariq showed Nabil a viral post, Nabil immediately spotted the fake date. One should always verify sources before sharing one's posts. Journalists say that fact-checking protects society.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "They create panic",
        "corrected": "It creates panic",
        "accepted": [
          "It",
          "It creates"
        ],
        "ruleRef": "Uncountable Singular (Fake news → It)",
        "exp": "'news' Uncountable Singular, তাই 'It creates' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Readers which forward",
        "corrected": "Readers who forward",
        "accepted": [
          "who",
          "who forward"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Readers' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "he immediately spotted",
        "corrected": "Nabil immediately spotted",
        "accepted": [
          "Nabil",
          "Tariq",
          "Nabil immediately spotted"
        ],
        "ruleRef": "Ambiguous 'he'",
        "exp": "Tariq না Nabil তারিখটি ধরল তা স্পষ্ট করতে নাম বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "before sharing his posts",
        "corrected": "before sharing one's posts",
        "accepted": [
          "one's",
          "one's posts"
        ],
        "ruleRef": "One → one's",
        "exp": "'One'-এর সাথে 'one's' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that it protects society",
        "corrected": "that fact-checking protects society",
        "accepted": [
          "fact-checking",
          "verifying news"
        ],
        "ruleRef": "Vague 'it'",
        "exp": "'it'-এর বদলে 'fact-checking' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr18",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 18 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 18: The Padma Bridge and Connectivity",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "The Padma Bridge is a monumental achievement for Bangladesh. They connect Dhaka directly to the southwestern districts. Engineers which designed the deep river piles overcame immense challenges. Farmers send fresh vegetables to urban markets, and it earns fair prices now. Every traveler admires their breathtaking span. Economists agree that this accelerates growth.",
    "modelRewrite": "The Padma Bridge is a monumental achievement for Bangladesh. It connects Dhaka directly to the southwestern districts. Engineers who designed the deep river piles overcame immense challenges. Farmers send fresh vegetables to urban markets, and they earn fair prices now. Every traveler admires its breathtaking span. Economists agree that improved connectivity accelerates growth.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "They connect Dhaka",
        "corrected": "It connects Dhaka",
        "accepted": [
          "It",
          "It connects"
        ],
        "ruleRef": "Singular Bridge (The Padma Bridge → It)",
        "exp": "'The Padma Bridge' Singular হওয়ায় 'It connects' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Engineers which designed",
        "corrected": "Engineers who designed",
        "accepted": [
          "who",
          "who designed"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Engineers' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "and it earns fair prices",
        "corrected": "and they earn fair prices",
        "accepted": [
          "they",
          "they earn",
          "farmers earn"
        ],
        "ruleRef": "Plural Antecedent (Farmers → they)",
        "exp": "কৃষকেরা আয় করে ('Farmers'), তাই 'they earn' বসবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "admires their breathtaking span",
        "corrected": "admires its breathtaking span",
        "accepted": [
          "its",
          "its breathtaking span"
        ],
        "ruleRef": "Singular Thing Possessive (Bridge → its)",
        "exp": "সেতুর স্প্যান বোঝাতে 'their' নয়, 'its' বসবে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this accelerates growth",
        "corrected": "that improved connectivity accelerates growth",
        "accepted": [
          "improved connectivity",
          "the bridge",
          "this bridge"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "'this'-এর বদলে 'improved connectivity / this bridge' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr19",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 19 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 19: Benefits of Debating Clubs",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "College debating clubs sharpen critical thinking and public speaking. It teaches students how to argue logically and politely. Speakers which prepare solid evidence win over strict judges. When Sadia debated Anika in the final, she praised her rebuttal warmly. One learns to stay calm even when he faces tough questions. Mentors believe that this builds leaders.",
    "modelRewrite": "College debating clubs sharpen critical thinking and public speaking. They teach students how to argue logically and politely. Speakers who prepare solid evidence win over strict judges. When Sadia debated Anika in the final, Sadia praised Anika's rebuttal warmly. One learns to stay calm even when one faces tough questions. Mentors believe that debating builds leaders.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "It teaches students",
        "corrected": "They teach students",
        "accepted": [
          "They",
          "They teach"
        ],
        "ruleRef": "Plural Antecedent (clubs → They)",
        "exp": "'debating clubs' Plural হওয়ায় 'They teach' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Speakers which prepare",
        "corrected": "Speakers who prepare",
        "accepted": [
          "who",
          "who prepare"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Speakers' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "she praised her rebuttal",
        "corrected": "Sadia praised Anika's rebuttal",
        "accepted": [
          "Sadia praised Anika's",
          "Anika praised Sadia's",
          "Sadia praised Anika's rebuttal"
        ],
        "ruleRef": "Ambiguous 'she / her'",
        "exp": "কে কার প্রশংসা করল স্পষ্ট করতে নাম বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "when he faces",
        "corrected": "when one faces",
        "accepted": [
          "one",
          "one faces"
        ],
        "ruleRef": "One → one",
        "exp": "'One'-এর সাথে 'one' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this builds leaders",
        "corrected": "that debating builds leaders",
        "accepted": [
          "debating",
          "joining a debating club"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "'this'-এর বদলে 'debating' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr20",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 20 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 20: Solar Power in Rural Villages",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Solar panels are transforming off-grid island villages in Bangladesh. It converts bright sunlight into clean electricity without smoke. Shopkeepers which install rooftop panels keep stores open after sunset. Clinics store lifesaving vaccines in solar fridges, and it keeps rural children healthy. One should adopt renewable energy for his planet. Experts confirm that they are affordable now.",
    "modelRewrite": "Solar panels are transforming off-grid island villages in Bangladesh. They convert bright sunlight into clean electricity without smoke. Shopkeepers who install rooftop panels keep stores open after sunset. Clinics store lifesaving vaccines in solar fridges, and this facility keeps rural children healthy. One should adopt renewable energy for one's planet. Experts confirm that solar panels are affordable now.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "It converts bright sunlight",
        "corrected": "They convert bright sunlight",
        "accepted": [
          "They",
          "They convert"
        ],
        "ruleRef": "Plural Antecedent (Solar panels → They)",
        "exp": "'Solar panels' Plural হওয়ায় 'They convert' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Shopkeepers which install",
        "corrected": "Shopkeepers who install",
        "accepted": [
          "who",
          "who install"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Shopkeepers' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "and it keeps rural children healthy",
        "corrected": "and this facility keeps rural children healthy",
        "accepted": [
          "this facility",
          "these vaccines",
          "cold storage"
        ],
        "ruleRef": "Vague 'it'",
        "exp": "অস্পষ্ট 'it'-এর বদলে 'this facility / these vaccines' বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "for his planet",
        "corrected": "for one's planet",
        "accepted": [
          "one's",
          "one's planet"
        ],
        "ruleRef": "One → one's",
        "exp": "'One'-এর সাথে 'one's' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that they are affordable",
        "corrected": "that solar panels are affordable",
        "accepted": [
          "solar panels",
          "solar systems"
        ],
        "ruleRef": "Clear Antecedent",
        "exp": "স্পষ্টভাবে 'solar panels' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr21",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 21 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 21: Active Recall in Studying",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Active recall is a proven technique for long-term memory. They force the brain to retrieve facts without peeking at notes. Students which only highlight pages often go blank during exams. When Tanvir explained optics to Labib, he realized how simple the formula was. One should test himself daily before his final exam. Researchers prove that this beats cramming.",
    "modelRewrite": "Active recall is a proven technique for long-term memory. It forces the brain to retrieve facts without peeking at notes. Students who only highlight pages often go blank during exams. When Tanvir explained optics to Labib, Labib realized how simple the formula was. One should test oneself daily before one's final exam. Researchers prove that active recall beats cramming.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "They force the brain",
        "corrected": "It forces the brain",
        "accepted": [
          "It",
          "It forces"
        ],
        "ruleRef": "Singular Noun (Active recall → It)",
        "exp": "'Active recall' Singular হওয়ায় 'It forces' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Students which only highlight",
        "corrected": "Students who only highlight",
        "accepted": [
          "who",
          "who only highlight"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Students' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "he realized how simple",
        "corrected": "Labib realized how simple",
        "accepted": [
          "Labib",
          "Tanvir",
          "Labib realized"
        ],
        "ruleRef": "Ambiguous 'he'",
        "exp": "কে বুঝতে পারল তা স্পষ্ট করতে 'Labib' বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "test himself ... his final",
        "corrected": "test oneself ... one's final",
        "accepted": [
          "oneself",
          "one's",
          "oneself daily before one's final exam"
        ],
        "ruleRef": "One → oneself / one's",
        "exp": "'One'-এর Reflexive হলো 'oneself' এবং Possessive 'one's'।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this beats cramming",
        "corrected": "that active recall beats cramming",
        "accepted": [
          "active recall",
          "self-testing"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "'this'-এর বদলে 'active recall' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr22",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 22 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 22: Respecting Our Grandparents",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Grandparents carry the living memories of our family heritage. He shares priceless stories from decades past. Children which spend time with elders learn patience and empathy. When grandmother served warm pitha to granddaughter, she smiled lovingly. One must honor elders during his busy life. Every culture teaches that this brings blessings.",
    "modelRewrite": "Grandparents carry the living memories of our family heritage. They share priceless stories from decades past. Children who spend time with elders learn patience and empathy. When grandmother served warm pitha to her granddaughter, the granddaughter smiled lovingly. One must honor elders during one's busy life. Every culture teaches that honoring elders brings blessings.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "He shares priceless stories",
        "corrected": "They share priceless stories",
        "accepted": [
          "They",
          "They share"
        ],
        "ruleRef": "Plural Antecedent (Grandparents → They)",
        "exp": "'Grandparents' Plural হওয়ায় 'They share' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Children which spend",
        "corrected": "Children who spend",
        "accepted": [
          "who",
          "who spend"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Children' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "she smiled lovingly",
        "corrected": "the granddaughter smiled lovingly",
        "accepted": [
          "the granddaughter",
          "grandmother",
          "the granddaughter smiled"
        ],
        "ruleRef": "Ambiguous 'she'",
        "exp": "দাদি না নাতনি হাসল তা স্পষ্ট করতে নাম/সম্পর্ক বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "during his busy life",
        "corrected": "during one's busy life",
        "accepted": [
          "one's",
          "one's busy life"
        ],
        "ruleRef": "One → one's",
        "exp": "'One'-এর সাথে 'one's' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this brings blessings",
        "corrected": "that honoring elders brings blessings",
        "accepted": [
          "honoring elders",
          "respecting elders"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "'this'-এর বদলে 'honoring elders' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr23",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 23 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 23: Noise Pollution Near Hospitals",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Noise pollution has become a silent menace in urban Bangladesh. They cause hearing loss and severe stress among patients. Drivers which blow hydraulic horns near schools break the law. Traffic officers fined a truck driver, and he promised never to honk again. Citizens must raise his voice against loud horns. Doctors warn that it damages mental peace.",
    "modelRewrite": "Noise pollution has become a silent menace in urban Bangladesh. It causes hearing loss and severe stress among patients. Drivers who blow hydraulic horns near schools break the law. Traffic officers fined a truck driver, and the truck driver promised never to honk again. Citizens must raise their voice against loud horns. Doctors warn that noise pollution damages mental peace.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "They cause hearing loss",
        "corrected": "It causes hearing loss",
        "accepted": [
          "It",
          "It causes"
        ],
        "ruleRef": "Uncountable Singular (Noise pollution → It)",
        "exp": "'Noise pollution' Singular হওয়ায় 'It causes' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Drivers which blow",
        "corrected": "Drivers who blow",
        "accepted": [
          "who",
          "who blow"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Drivers' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "and he promised",
        "corrected": "and the truck driver promised",
        "accepted": [
          "the truck driver",
          "the driver"
        ],
        "ruleRef": "Ambiguous 'he'",
        "exp": "স্পষ্ট করে 'the truck driver' বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "raise his voice",
        "corrected": "raise their voice",
        "accepted": [
          "their",
          "their voice"
        ],
        "ruleRef": "Plural Possessive (Citizens → their)",
        "exp": "'Citizens' Plural হওয়ায় 'their' বসবে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that it damages mental peace",
        "corrected": "that noise pollution damages mental peace",
        "accepted": [
          "noise pollution",
          "excessive noise"
        ],
        "ruleRef": "Vague 'it'",
        "exp": "'it'-এর বদলে 'noise pollution' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr24",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 24 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 24: Traditional Outdoor Games",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Traditional games like kabaddi and dariabandha once filled village afternoons with joy. It built strong lungs and quick reflexes in children. Kids which play outdoors make lifelong friends easily. Smartphones replaced open courtyards, and it made teenagers sedentary. One should encourage folk sports in his local school. Educators agree that they keep heritage alive.",
    "modelRewrite": "Traditional games like kabaddi and dariabandha once filled village afternoons with joy. They built strong lungs and quick reflexes in children. Kids who play outdoors make lifelong friends easily. Smartphones replaced open courtyards, and this shift made teenagers sedentary. One should encourage folk sports in one's local school. Educators agree that traditional games keep heritage alive.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "It built strong lungs",
        "corrected": "They built strong lungs",
        "accepted": [
          "They",
          "They built"
        ],
        "ruleRef": "Plural Antecedent (Traditional games → They)",
        "exp": "'games' Plural হওয়ায় 'They' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Kids which play",
        "corrected": "Kids who play",
        "accepted": [
          "who",
          "who play"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Kids' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "and it made teenagers sedentary",
        "corrected": "and this shift made teenagers sedentary",
        "accepted": [
          "this shift",
          "this change",
          "smartphones made"
        ],
        "ruleRef": "Vague 'it'",
        "exp": "অস্পষ্ট 'it'-এর বদলে 'this shift / this change' বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "in his local school",
        "corrected": "in one's local school",
        "accepted": [
          "one's",
          "one's local school"
        ],
        "ruleRef": "One → one's",
        "exp": "'One'-এর সাথে 'one's' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that they keep heritage alive",
        "corrected": "that traditional games keep heritage alive",
        "accepted": [
          "traditional games",
          "folk sports"
        ],
        "ruleRef": "Clear Antecedent",
        "exp": "স্পষ্টভাবে 'traditional games / folk sports' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr25",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 25 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 25: Learning Basic First Aid",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "First aid is a lifesaving skill that everyone should master. They help bystanders act calmly before an ambulance arrives. People which panic during emergencies often make minor injuries worse. When the nurse bandaged the boy's cut, she advised him to keep it dry. One should keep a first-aid box in his home. Schools know that this saves lives.",
    "modelRewrite": "First aid is a lifesaving skill that everyone should master. It helps bystanders act calmly before an ambulance arrives. People who panic during emergencies often make minor injuries worse. When the nurse bandaged the boy's cut, the nurse advised the boy to keep the wound dry. One should keep a first-aid box in one's home. Schools know that first-aid training saves lives.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "They help bystanders",
        "corrected": "It helps bystanders",
        "accepted": [
          "It",
          "It helps"
        ],
        "ruleRef": "Singular Noun (First aid → It)",
        "exp": "'First aid' Singular হওয়ায় 'It helps' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "People which panic",
        "corrected": "People who panic",
        "accepted": [
          "who",
          "who panic"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'People' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "to keep it dry",
        "corrected": "to keep the wound dry",
        "accepted": [
          "the wound",
          "the cut",
          "the bandage"
        ],
        "ruleRef": "Unclear 'it'",
        "exp": "'it' দিয়ে ক্ষত না ব্যান্ডেজ বোঝাচ্ছে স্পষ্ট করতে 'the wound / the cut' বসাতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "in his home",
        "corrected": "in one's home",
        "accepted": [
          "one's",
          "one's home"
        ],
        "ruleRef": "One → one's",
        "exp": "'One'-এর সাথে 'one's' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this saves lives",
        "corrected": "that first-aid training saves lives",
        "accepted": [
          "first-aid training",
          "first aid",
          "knowing first aid"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "'this'-এর বদলে 'first aid / first-aid training' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr26",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 26 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 26: Sylhet's Lush Tea Estates",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Sylhet's tea gardens are celebrated across South Asia for its beauty. Tourists which walk along the green hills feel deeply refreshed. Workers pluck tender leaves every morning, and he carries bamboo baskets skillfully. Shade trees protect the bushes from heat, and we must preserve it carefully. Every visitor remembers their peaceful trip.",
    "modelRewrite": "Sylhet's tea gardens are celebrated across South Asia for their beauty. Tourists who walk along the green hills feel deeply refreshed. Workers pluck tender leaves every morning, and they carry bamboo baskets skillfully. Shade trees protect the bushes from heat, and we must preserve them carefully. Every visitor remembers his or her peaceful trip.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "for its beauty",
        "corrected": "for their beauty",
        "accepted": [
          "their",
          "their beauty"
        ],
        "ruleRef": "Plural Possessive (tea gardens → their)",
        "exp": "'tea gardens' Plural হওয়ায় 'its' নয়, 'their' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Tourists which walk",
        "corrected": "Tourists who walk",
        "accepted": [
          "who",
          "who walk"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Tourists' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "and he carries",
        "corrected": "and they carry",
        "accepted": [
          "they",
          "they carry"
        ],
        "ruleRef": "Plural Antecedent (Workers → they)",
        "exp": "'Workers' Plural হওয়ায় 'they carry' বসবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "we must preserve it",
        "corrected": "we must preserve them",
        "accepted": [
          "them",
          "preserve them"
        ],
        "ruleRef": "Plural Antecedent (Shade trees → them)",
        "exp": "'Shade trees' Plural হওয়ায় 'them' বসবে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "remembers their peaceful trip",
        "corrected": "remembers his or her peaceful trip",
        "accepted": [
          "his or her",
          "his",
          "her"
        ],
        "ruleRef": "Singular Antecedent (Every visitor)",
        "exp": "'Every visitor' Singular হওয়ায় 'his or her' বসবে।"
      }
    ]
  },
  {
    "id": "pr27",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 27 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 27: Compassion Toward Stray Animals",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Stray animals in big cities often struggle to find clean water. It roams hot alleys searching for shade and scraps. Kind citizens which leave water bowls outside gates save thirsty pups. When Noman rescued a stray kitten, it licked his hand, and he felt pure joy. One reveals his humanity through mercy. Society agrees that this makes cities kinder.",
    "modelRewrite": "Stray animals in big cities often struggle to find clean water. They roam hot alleys searching for shade and scraps. Kind citizens who leave water bowls outside gates save thirsty pups. When Noman rescued a stray kitten, the kitten licked Noman's hand, and Noman felt pure joy. One reveals one's humanity through mercy. Society agrees that compassion makes cities kinder.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "It roams hot alleys",
        "corrected": "They roam hot alleys",
        "accepted": [
          "They",
          "They roam"
        ],
        "ruleRef": "Plural Antecedent (Stray animals → They)",
        "exp": "'Stray animals' Plural হওয়ায় 'They roam' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Kind citizens which leave",
        "corrected": "Kind citizens who leave",
        "accepted": [
          "who",
          "who leave"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'citizens' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "it licked his hand, and he",
        "corrected": "the kitten licked Noman's hand, and Noman",
        "accepted": [
          "Noman",
          "the kitten",
          "Noman felt pure joy"
        ],
        "ruleRef": "Clear Antecedent",
        "exp": "Pronoun-এর জট ছাড়িয়ে 'the kitten / Noman' স্পষ্ট করতে হবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "reveals his humanity",
        "corrected": "reveals one's humanity",
        "accepted": [
          "one's",
          "one's humanity"
        ],
        "ruleRef": "One → one's",
        "exp": "'One'-এর সাথে 'one's' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this makes cities kinder",
        "corrected": "that compassion makes cities kinder",
        "accepted": [
          "compassion",
          "kindness to animals"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "'this'-এর বদলে 'compassion / kindness to animals' বসাতে হবে।"
      }
    ]
  },
  {
    "id": "pr28",
    "topicKey": "pronoun-reference",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 28 (Pronoun Reference)",
    "title": "Pronoun Reference — Set 28: Breaking Free From Plastic",
    "instruction": "Identify the unclear pronoun references in the following paragraph. Rewrite the unclear parts so that all pronoun references are clear.",
    "direction": "Fix 5 unclear/faulty pronouns",
    "sourcePassage": "Single-use plastic bags are choking our rivers and urban drains. It lingers in landfills for hundreds of years without decaying. Shoppers which carry reusable jute bags help protect nature. Fishermen find microplastics in nets, and it harms marine creatures severely. One should refuse plastic wrappers during his daily shopping. Scientists warn that this threatens our food chain.",
    "modelRewrite": "Single-use plastic bags are choking our rivers and urban drains. They linger in landfills for hundreds of years without decaying. Shoppers who carry reusable jute bags help protect nature. Fishermen find microplastics in nets, and these particles harm marine creatures severely. One should refuse plastic wrappers during one's daily shopping. Scientists warn that plastic pollution threatens our food chain.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "It lingers in landfills",
        "corrected": "They linger in landfills",
        "accepted": [
          "They",
          "They linger"
        ],
        "ruleRef": "Plural Antecedent (plastic bags → They)",
        "exp": "'plastic bags' Plural হওয়ায় 'They linger' বসবে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Shoppers which carry",
        "corrected": "Shoppers who carry",
        "accepted": [
          "who",
          "who carry"
        ],
        "ruleRef": "Person Relative Pronoun",
        "exp": "'Shoppers' ব্যক্তি হওয়ায় 'who' বসবে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "and it harms marine creatures",
        "corrected": "and these particles harm marine creatures",
        "accepted": [
          "they harm",
          "these particles",
          "microplastics harm"
        ],
        "ruleRef": "Plural Antecedent (microplastics → they)",
        "exp": "'microplastics' Plural হওয়ায় 'they harm / these particles harm' বসবে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "during his daily shopping",
        "corrected": "during one's daily shopping",
        "accepted": [
          "one's",
          "one's daily shopping"
        ],
        "ruleRef": "One → one's",
        "exp": "'One'-এর সাথে 'one's' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "that this threatens our food chain",
        "corrected": "that plastic pollution threatens our food chain",
        "accepted": [
          "plastic pollution",
          "plastic waste"
        ],
        "ruleRef": "Vague 'this'",
        "exp": "'this'-এর বদলে 'plastic pollution' বসাতে হবে।"
      }
    ]
  }
];
  window.GRAMMAR_BANK = (window.GRAMMAR_BANK || []).concat(PRONOUN_EXTRA_SETS);
})();

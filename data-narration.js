// ERC-YAN HSC 2027 ENGLISH 2ND PAPER — MODULAR NARRATION BANK (55 ORIGINAL SETS • 275 CHECKPOINTS)
(function () {
  const NARRATION_EXTRA_SETS = [
  {
    "id": "nar01",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 01 (Direct → Indirect)",
    "title": "Narration — Set 01: Librarian and Student",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Good morning, madam,\" said Rumi. \"May I borrow this history journal today?\" \"Have you brought your library card?\" asked the librarian. \"Yes, madam, here it is,\" replied Rumi. \"Please return it within seven days,\" said the librarian.",
    "modelRewrite": "Rumi respectfully wished the librarian good morning and asked if he might borrow that history journal that day. The librarian asked him if he had brought his library card. Rumi respectfully replied in the affirmative and said that it was there. The librarian requested him to return it within seven days.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Good morning, madam,\" said Rumi.",
        "corrected": "Rumi respectfully wished the librarian good morning.",
        "accepted": [
          "Rumi respectfully wished the librarian good morning.",
          "Rumi wished the librarian good morning respectfully."
        ],
        "ruleRef": "Greeting + Madam",
        "exp": "'Good morning' থাকলে 'wished ... good morning' এবং 'madam'-এর জন্য 'respectfully' বসে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"May I borrow this history journal today?\"",
        "corrected": "He asked if he might borrow that history journal that day.",
        "accepted": [
          "He asked if he might borrow that history journal that day.",
          "He asked whether he might borrow that history journal that day."
        ],
        "ruleRef": "May → might, this → that, today → that day",
        "exp": "Yes/No প্রশ্নে if/whether, may → might এবং today → that day হয়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Have you brought your library card?\" asked the librarian.",
        "corrected": "The librarian asked him if he had brought his library card.",
        "accepted": [
          "The librarian asked him if he had brought his library card.",
          "The librarian asked Rumi if he had brought his library card."
        ],
        "ruleRef": "Present Perfect → Past Perfect",
        "exp": "have brought → had brought।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, madam, here it is,\" replied Rumi.",
        "corrected": "Rumi respectfully replied in the affirmative and said that it was there.",
        "accepted": [
          "Rumi respectfully replied in the affirmative and said that it was there.",
          "Rumi replied respectfully in the affirmative and added that it was there."
        ],
        "ruleRef": "Yes → replied in the affirmative, here → there",
        "exp": "'Yes' → 'replied in the affirmative' এবং 'here' → 'there'।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Please return it within seven days,\" said the librarian.",
        "corrected": "The librarian requested him to return it within seven days.",
        "accepted": [
          "The librarian requested him to return it within seven days.",
          "The librarian requested Rumi to return it within seven days."
        ],
        "ruleRef": "Please + Imperative → requested ... to",
        "exp": "'Please' থাকলে 'requested + Obj + to + V1' বসে।"
      }
    ]
  },
  {
    "id": "nar02",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 02 (Direct → Indirect)",
    "title": "Narration — Set 02: Doctor and Patient",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"What is troubling you now?\" asked the doctor. \"I have been suffering from a high fever since yesterday,\" replied Kamal. \"Do you feel any body ache?\" \"Yes, doctor, I feel very weak,\" said Kamal. \"Take this medicine regularly and rest well,\" advised the doctor.",
    "modelRewrite": "The doctor asked Kamal what was troubling him then. Kamal replied that he had been suffering from a high fever since the previous day. The doctor then asked if he felt any body ache. Kamal respectfully replied in the affirmative and added that he felt very weak. The doctor advised him to take that medicine regularly and rest well.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"What is troubling you now?\" asked the doctor.",
        "corrected": "The doctor asked Kamal what was troubling him then.",
        "accepted": [
          "The doctor asked Kamal what was troubling him then.",
          "The doctor asked what was troubling him then."
        ],
        "ruleRef": "Wh-question + now → then",
        "exp": "Wh-word অপরিবর্তিত থাকে; is troubling → was troubling, now → then।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I have been suffering from a high fever since yesterday,\" replied Kamal.",
        "corrected": "Kamal replied that he had been suffering from a high fever since the previous day.",
        "accepted": [
          "Kamal replied that he had been suffering from a high fever since the previous day."
        ],
        "ruleRef": "Present Perfect Cont. → Past Perfect Cont.",
        "exp": "have been suffering → had been suffering এবং yesterday → the previous day।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Do you feel any body ache?\"",
        "corrected": "The doctor asked him if he felt any body ache.",
        "accepted": [
          "The doctor asked him if he felt any body ache.",
          "The doctor asked if he felt any body ache."
        ],
        "ruleRef": "Yes/No Present → Past",
        "exp": "Yes/No প্রশ্নে if/whether এবং feel → felt।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, doctor, I feel very weak,\" said Kamal.",
        "corrected": "Kamal replied in the affirmative and added that he felt very weak.",
        "accepted": [
          "Kamal replied in the affirmative and added that he felt very weak.",
          "Kamal respectfully replied in the affirmative and said that he felt very weak."
        ],
        "ruleRef": "Yes + feel → felt",
        "exp": "'Yes' → 'replied in the affirmative' এবং feel → felt।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Take this medicine regularly and rest well,\" advised the doctor.",
        "corrected": "The doctor advised him to take that medicine regularly and rest well.",
        "accepted": [
          "The doctor advised him to take that medicine regularly and rest well."
        ],
        "ruleRef": "Imperative Advice + this → that",
        "exp": "Imperative-এ advised + Obj + to + V1 এবং this → that।"
      }
    ]
  },
  {
    "id": "nar03",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 03 (Direct → Indirect)",
    "title": "Narration — Set 03: Two Friends Planning a Study Tour",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Let us visit Tanguar Haor next Friday,\" said Nabil. \"What a brilliant idea!\" exclaimed Fahim. \"Will the weather stay clear?\" \"I checked the forecast this morning. It will be sunny,\" replied Nabil. \"Don't forget to bring your camera,\" said Fahim.",
    "modelRewrite": "Nabil proposed to Fahim that they should visit Tanguar Haor the following Friday. Fahim exclaimed with joy that it was a very brilliant idea and asked if the weather would stay clear. Nabil replied that he had checked the forecast that morning and added that it would be sunny. Fahim reminded him not to forget to bring his camera.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Let us visit Tanguar Haor next Friday,\" said Nabil.",
        "corrected": "Nabil proposed to Fahim that they should visit Tanguar Haor the following Friday.",
        "accepted": [
          "Nabil proposed to Fahim that they should visit Tanguar Haor the following Friday.",
          "Nabil suggested to Fahim that they should visit Tanguar Haor the next Friday."
        ],
        "ruleRef": "Let us → proposed/suggested that they should",
        "exp": "'Let us' থাকলে 'proposed/suggested that they should + V1' বসে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"What a brilliant idea!\" exclaimed Fahim.",
        "corrected": "Fahim exclaimed with joy that it was a very brilliant idea.",
        "accepted": [
          "Fahim exclaimed with joy that it was a very brilliant idea.",
          "Fahim exclaimed in wonder that it was a very brilliant idea."
        ],
        "ruleRef": "Exclamatory → exclaimed with joy + very",
        "exp": "'What a' উঠে গিয়ে 'it was a very...' বসে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Will the weather stay clear?\"",
        "corrected": "He asked if the weather would stay clear.",
        "accepted": [
          "He asked if the weather would stay clear.",
          "Fahim asked whether the weather would stay clear."
        ],
        "ruleRef": "Will → would",
        "exp": "Yes/No প্রশ্নে if/whether এবং will → would।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"I checked the forecast this morning. It will be sunny,\" replied Nabil.",
        "corrected": "Nabil replied that he had checked the forecast that morning and added that it would be sunny.",
        "accepted": [
          "Nabil replied that he had checked the forecast that morning and added that it would be sunny."
        ],
        "ruleRef": "Past → Past Perfect, this → that",
        "exp": "checked → had checked, this morning → that morning।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Don't forget to bring your camera,\" said Fahim.",
        "corrected": "Fahim told him not to forget to bring his camera.",
        "accepted": [
          "Fahim told him not to forget to bring his camera.",
          "Fahim reminded him not to forget to bring his camera.",
          "Fahim advised him not to forget to bring his camera."
        ],
        "ruleRef": "Negative Imperative → not to + V1",
        "exp": "'Don't' থাকলে 'told/advised/reminded + Obj + not to + V1' বসে।"
      }
    ]
  },
  {
    "id": "nar04",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 04 (Direct → Indirect)",
    "title": "Narration — Set 04: Mother and Daughter on Morning Routine",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Why are you still awake so late?\" asked the mother. \"I am revising physics formulas for tomorrow's test,\" replied Tasnim. \"You need enough sleep to stay sharp,\" said the mother. \"Go to bed right now.\" \"Okay, mother, I am closing my books,\" said Tasnim.",
    "modelRewrite": "The mother asked Tasnim why she was still awake so late. Tasnim replied that she was revising physics formulas for the next day's test. The mother told her that she needed enough sleep to stay sharp and ordered her to go to bed right then. Tasnim agreed and said that she was closing her books.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Why are you still awake so late?\" asked the mother.",
        "corrected": "The mother asked Tasnim why she was still awake so late.",
        "accepted": [
          "The mother asked Tasnim why she was still awake so late."
        ],
        "ruleRef": "Wh-question + are → was",
        "exp": "are → was এবং Subject verb-এর আগে বসে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I am revising physics formulas for tomorrow's test,\" replied Tasnim.",
        "corrected": "Tasnim replied that she was revising physics formulas for the next day's test.",
        "accepted": [
          "Tasnim replied that she was revising physics formulas for the next day's test.",
          "Tasnim replied that she was revising physics formulas for the following day's test."
        ],
        "ruleRef": "am revising → was revising, tomorrow → the next day",
        "exp": "tomorrow's → the next day's।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"You need enough sleep to stay sharp,\" said the mother.",
        "corrected": "The mother told her that she needed enough sleep to stay sharp.",
        "accepted": [
          "The mother told her that she needed enough sleep to stay sharp.",
          "The mother said that she needed enough sleep to stay sharp."
        ],
        "ruleRef": "need → needed",
        "exp": "Present Indefinite → Past Indefinite।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Go to bed right now.\"",
        "corrected": "She ordered her to go to bed right then.",
        "accepted": [
          "She ordered her to go to bed right then.",
          "She told her to go to bed right then.",
          "The mother advised her to go to bed right then."
        ],
        "ruleRef": "Imperative + now → then",
        "exp": "Imperative-এ to + V1 এবং now → then।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Okay, mother, I am closing my books,\" said Tasnim.",
        "corrected": "Tasnim agreed and said that she was closing her books.",
        "accepted": [
          "Tasnim agreed and said that she was closing her books.",
          "Tasnim replied that she was closing her books."
        ],
        "ruleRef": "am closing → was closing",
        "exp": "Present Continuous → Past Continuous।"
      }
    ]
  },
  {
    "id": "nar05",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 05 (Direct → Indirect)",
    "title": "Narration — Set 05: Grandfather's Blessing",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"May Allah bless you with wisdom and good health,\" said the grandfather. \"Thank you so much, grandfather,\" replied Tariq. \"Did you take your evening walk today?\" \"No, I felt slightly tired this afternoon,\" said the grandfather. \"Let me bring you a warm cup of tea,\" said Tariq.",
    "modelRewrite": "The grandfather prayed that Allah might bless Tariq with wisdom and good health. Tariq thanked his grandfather warmly and asked if he had taken his evening walk that day. The grandfather replied in the negative and added that he had felt slightly tired that afternoon. Tariq requested that he might bring him a warm cup of tea.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"May Allah bless you with wisdom and good health,\" said the grandfather.",
        "corrected": "The grandfather prayed that Allah might bless Tariq with wisdom and good health.",
        "accepted": [
          "The grandfather prayed that Allah might bless Tariq with wisdom and good health.",
          "The grandfather prayed that Allah might bless him with wisdom and good health."
        ],
        "ruleRef": "Optative → prayed that + might",
        "exp": "Optative বাক্যে 'prayed that + Sub + might + V1' বসে।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"Thank you so much, grandfather,\" replied Tariq.",
        "corrected": "Tariq thanked his grandfather warmly.",
        "accepted": [
          "Tariq thanked his grandfather warmly.",
          "Tariq thanked his grandfather very much."
        ],
        "ruleRef": "Thank you → thanked",
        "exp": "'Thank you' থাকলে সরাসরি 'Sub + thanked + Obj' বসে।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did you take your evening walk today?\"",
        "corrected": "He asked if he had taken his evening walk that day.",
        "accepted": [
          "He asked if he had taken his evening walk that day.",
          "Tariq asked his grandfather if he had taken his evening walk that day."
        ],
        "ruleRef": "Past Indefinite → Past Perfect",
        "exp": "Did take → had taken এবং today → that day।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, I felt slightly tired this afternoon,\" said the grandfather.",
        "corrected": "The grandfather replied in the negative and added that he had felt slightly tired that afternoon.",
        "accepted": [
          "The grandfather replied in the negative and added that he had felt slightly tired that afternoon."
        ],
        "ruleRef": "No → replied in the negative + felt → had felt",
        "exp": "'No' → 'replied in the negative' এবং felt → had felt।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Let me bring you a warm cup of tea,\" said Tariq.",
        "corrected": "Tariq requested that he might bring him a warm cup of tea.",
        "accepted": [
          "Tariq requested that he might bring him a warm cup of tea.",
          "Tariq told him that he might bring him a warm cup of tea."
        ],
        "ruleRef": "Let me → requested that he might",
        "exp": "'Let me' থাকলে 'requested/told that + Sub + might + V1' বসে।"
      }
    ]
  },
  {
    "id": "nar06",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 06 (Direct → Indirect)",
    "title": "Narration — Set 06: Teacher and Student on Punctuality",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Why did you arrive late today?\" asked the teacher. \"I was stuck in a severe traffic jam near Shahbagh.\" replied Sami. \"Have you brought your homework copy?\" \"Yes, sir, I completed it last night.\" said Sami. \"Always leave home twenty minutes earlier.\" said the teacher.",
    "modelRewrite": "The teacher asked Sami why he had arrived late that day. Sami replied that he had been stuck in a severe traffic jam near Shahbagh. The teacher then asked him if he had brought his homework copy. Sami respectfully replied in the affirmative and added that he had completed it the previous night. Finally, the teacher advised him to always leave home twenty minutes earlier.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Why did you arrive late today?\" asked the teacher.",
        "corrected": "The teacher asked Sami why he had arrived late that day.",
        "accepted": [
          "The teacher asked Sami why he had arrived late that day."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I was stuck in a severe traffic jam near Shahbagh.\" replied Sami.",
        "corrected": "Sami replied that he had been stuck in a severe traffic jam near Shahbagh.",
        "accepted": [
          "Sami replied that he had been stuck in a severe traffic jam near Shahbagh."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Have you brought your homework copy?\"",
        "corrected": "The teacher asked him if he had brought his homework copy.",
        "accepted": [
          "The teacher asked him if he had brought his homework copy.",
          "The teacher then asked him if he had brought his homework copy."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, sir, I completed it last night.\" said Sami.",
        "corrected": "Sami respectfully replied in the affirmative and added that he had completed it the previous night.",
        "accepted": [
          "Sami respectfully replied in the affirmative and added that he had completed it the previous night."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Always leave home twenty minutes earlier.\" said the teacher.",
        "corrected": "The teacher advised him to always leave home twenty minutes earlier.",
        "accepted": [
          "The teacher advised him to always leave home twenty minutes earlier."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar07",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 07 (Direct → Indirect)",
    "title": "Narration — Set 07: Coach and Cricketer Before the Final",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Are you ready for tomorrow's final match?\" asked the coach. \"Yes, sir, our whole team practiced hard this week.\" replied Rafiq. \"Did you check the pitch condition?\" \"No, I have not seen the pitch yet.\" said Rafiq. \"Stay calm and play as a united team.\" said the coach.",
    "modelRewrite": "The coach asked Rafiq if he was ready for the next day's final match. Rafiq respectfully replied in the affirmative and added that their whole team had practiced hard that week. The coach then asked him if he had checked the pitch condition. Rafiq replied in the negative and said that he had not seen the pitch yet. Finally, the coach advised him to stay calm and play as a united team.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Are you ready for tomorrow's final match?\" asked the coach.",
        "corrected": "The coach asked Rafiq if he was ready for the next day's final match.",
        "accepted": [
          "The coach asked Rafiq if he was ready for the next day's final match."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"Yes, sir, our whole team practiced hard this week.\" replied Rafiq.",
        "corrected": "Rafiq respectfully replied in the affirmative and added that their whole team had practiced hard that week.",
        "accepted": [
          "Rafiq respectfully replied in the affirmative and added that their whole team had practiced hard that week."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did you check the pitch condition?\"",
        "corrected": "The coach asked him if he had checked the pitch condition.",
        "accepted": [
          "The coach asked him if he had checked the pitch condition.",
          "The coach then asked him if he had checked the pitch condition."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, I have not seen the pitch yet.\" said Rafiq.",
        "corrected": "Rafiq replied in the negative and said that he had not seen the pitch yet.",
        "accepted": [
          "Rafiq replied in the negative and said that he had not seen the pitch yet."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Stay calm and play as a united team.\" said the coach.",
        "corrected": "The coach advised him to stay calm and play as a united team.",
        "accepted": [
          "The coach advised him to stay calm and play as a united team."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar08",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 08 (Direct → Indirect)",
    "title": "Narration — Set 08: Shopkeeper and Customer at a Bookstall",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Which book are you looking for today?\" asked the shopkeeper. \"I need an English grammar handbook for HSC.\" replied Nabila. \"Do you want the latest 2027 edition?\" \"Yes, please show me that copy.\" said Nabila. \"Take this edition and check the index carefully.\" said the shopkeeper.",
    "modelRewrite": "The shopkeeper asked Nabila which book she was looking for that day. Nabila replied that she needed an English grammar handbook for HSC. The shopkeeper then asked her if she wanted the latest 2027 edition. Nabila replied in the affirmative and requested him to show her that copy. Finally, the shopkeeper told her to take that edition and check the index carefully.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Which book are you looking for today?\" asked the shopkeeper.",
        "corrected": "The shopkeeper asked Nabila which book she was looking for that day.",
        "accepted": [
          "The shopkeeper asked Nabila which book she was looking for that day."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I need an English grammar handbook for HSC.\" replied Nabila.",
        "corrected": "Nabila replied that she needed an English grammar handbook for HSC.",
        "accepted": [
          "Nabila replied that she needed an English grammar handbook for HSC."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Do you want the latest 2027 edition?\"",
        "corrected": "The shopkeeper asked her if she wanted the latest 2027 edition.",
        "accepted": [
          "The shopkeeper asked her if she wanted the latest 2027 edition.",
          "The shopkeeper then asked her if she wanted the latest 2027 edition."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, please show me that copy.\" said Nabila.",
        "corrected": "Nabila replied in the affirmative and requested him to show her that copy.",
        "accepted": [
          "Nabila replied in the affirmative and requested him to show her that copy."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Take this edition and check the index carefully.\" said the shopkeeper.",
        "corrected": "The shopkeeper told her to take that edition and check the index carefully.",
        "accepted": [
          "The shopkeeper told her to take that edition and check the index carefully."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar09",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 09 (Direct → Indirect)",
    "title": "Narration — Set 09: Principal and Debater After Winning",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"How did you feel on the national debate stage?\" asked the principal. \"I felt nervous at first, sir, but soon gained confidence.\" replied Amina. \"Did the judges ask tough counter-questions?\" \"Yes, sir, they challenged every statistic we presented.\" said Amina. \"Keep inspiring your juniors with this spirit.\" said the principal.",
    "modelRewrite": "The principal asked Amina how she had felt on the national debate stage. Amina respectfully replied that she had felt nervous at first but had soon gained confidence. The principal then asked her if the judges had asked tough counter-questions. Amina respectfully replied in the affirmative and added that they had challenged every statistic they had presented. Finally, the principal advised her to keep inspiring her juniors with that spirit.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"How did you feel on the national debate stage?\" asked the principal.",
        "corrected": "The principal asked Amina how she had felt on the national debate stage.",
        "accepted": [
          "The principal asked Amina how she had felt on the national debate stage."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I felt nervous at first, sir, but soon gained confidence.\" replied Amina.",
        "corrected": "Amina respectfully replied that she had felt nervous at first but had soon gained confidence.",
        "accepted": [
          "Amina respectfully replied that she had felt nervous at first but had soon gained confidence."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did the judges ask tough counter-questions?\"",
        "corrected": "The principal asked her if the judges had asked tough counter-questions.",
        "accepted": [
          "The principal asked her if the judges had asked tough counter-questions.",
          "The principal then asked her if the judges had asked tough counter-questions."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, sir, they challenged every statistic we presented.\" said Amina.",
        "corrected": "Amina respectfully replied in the affirmative and added that they had challenged every statistic they had presented.",
        "accepted": [
          "Amina respectfully replied in the affirmative and added that they had challenged every statistic they had presented."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Keep inspiring your juniors with this spirit.\" said the principal.",
        "corrected": "The principal advised her to keep inspiring her juniors with that spirit.",
        "accepted": [
          "The principal advised her to keep inspiring her juniors with that spirit."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar10",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 10 (Direct → Indirect)",
    "title": "Narration — Set 10: Journalist and Jamdani Weaver",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"How long does it take to weave one Jamdani saree?\" asked the journalist. \"It takes nearly two months of careful handwork.\" replied Karim. \"Did your father teach you this noble craft?\" \"Yes, I learned every motif from him in childhood.\" said Karim. \"Never let this priceless heritage fade away.\" said the journalist.",
    "modelRewrite": "The journalist asked Karim how long it took to weave one Jamdani saree. Karim replied that it took nearly two months of careful handwork. The journalist then asked him if his father had taught him that noble craft. Karim replied in the affirmative and added that he had learned every motif from him in childhood. Finally, the journalist urged him never to let that priceless heritage fade away.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"How long does it take to weave one Jamdani saree?\" asked the journalist.",
        "corrected": "The journalist asked Karim how long it took to weave one Jamdani saree.",
        "accepted": [
          "The journalist asked Karim how long it took to weave one Jamdani saree."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"It takes nearly two months of careful handwork.\" replied Karim.",
        "corrected": "Karim replied that it took nearly two months of careful handwork.",
        "accepted": [
          "Karim replied that it took nearly two months of careful handwork."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did your father teach you this noble craft?\"",
        "corrected": "The journalist asked him if his father had taught him that noble craft.",
        "accepted": [
          "The journalist asked him if his father had taught him that noble craft.",
          "The journalist then asked him if his father had taught him that noble craft."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, I learned every motif from him in childhood.\" said Karim.",
        "corrected": "Karim replied in the affirmative and added that he had learned every motif from him in childhood.",
        "accepted": [
          "Karim replied in the affirmative and added that he had learned every motif from him in childhood."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Never let this priceless heritage fade away.\" said the journalist.",
        "corrected": "The journalist urged him never to let that priceless heritage fade away.",
        "accepted": [
          "The journalist urged him never to let that priceless heritage fade away."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar11",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 11 (Direct → Indirect)",
    "title": "Narration — Set 11: Passenger and Station Master in Sylhet",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"When will the intercity train leave for Dhaka?\" asked the passenger. \"It will depart from Platform Two at nine tonight.\" replied the station master. \"Is there any delay due to dense fog?\" \"No, the tracks are completely clear now.\" said the station master. \"Please keep your ticket ready at the gate.\" said the passenger.",
    "modelRewrite": "The passenger asked the station master when the intercity train would leave for Dhaka. The station master replied that it would depart from Platform Two at nine that night. The passenger then asked him if there was any delay due to dense fog. The station master replied in the negative and added that the tracks were completely clear then. Finally, the passenger requested him to keep his ticket ready at the gate.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"When will the intercity train leave for Dhaka?\" asked the passenger.",
        "corrected": "The passenger asked the station master when the intercity train would leave for Dhaka.",
        "accepted": [
          "The passenger asked the station master when the intercity train would leave for Dhaka."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"It will depart from Platform Two at nine tonight.\" replied the station master.",
        "corrected": "The station master replied that it would depart from Platform Two at nine that night.",
        "accepted": [
          "The station master replied that it would depart from Platform Two at nine that night."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Is there any delay due to dense fog?\"",
        "corrected": "The passenger asked him if there was any delay due to dense fog.",
        "accepted": [
          "The passenger asked him if there was any delay due to dense fog.",
          "The passenger then asked him if there was any delay due to dense fog."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, the tracks are completely clear now.\" said the station master.",
        "corrected": "The station master replied in the negative and added that the tracks were completely clear then.",
        "accepted": [
          "The station master replied in the negative and added that the tracks were completely clear then."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Please keep your ticket ready at the gate.\" said the passenger.",
        "corrected": "The passenger requested him to keep his ticket ready at the gate.",
        "accepted": [
          "The passenger requested him to keep his ticket ready at the gate."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar12",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 12 (Direct → Indirect)",
    "title": "Narration — Set 12: Science Teacher and Student in the Lab",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Have you calibrated the solar sensor yet?\" asked the teacher. \"Yes, sir, I tested it on the rooftop this morning.\" replied Tanvir. \"Does the motor stop automatically before obstacles?\" \"Yes, it worked accurately three times in a row.\" said Tanvir. \"Record every reading neatly in your lab journal.\" said the teacher.",
    "modelRewrite": "The teacher asked Tanvir if he had calibrated the solar sensor yet. Tanvir respectfully replied in the affirmative and added that he had tested it on the rooftop that morning. The teacher then asked him if the motor stopped automatically before obstacles. Tanvir replied in the affirmative and said that it had worked accurately three times in a row. Finally, the teacher instructed him to record every reading neatly in his lab journal.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Have you calibrated the solar sensor yet?\" asked the teacher.",
        "corrected": "The teacher asked Tanvir if he had calibrated the solar sensor yet.",
        "accepted": [
          "The teacher asked Tanvir if he had calibrated the solar sensor yet."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"Yes, sir, I tested it on the rooftop this morning.\" replied Tanvir.",
        "corrected": "Tanvir respectfully replied in the affirmative and added that he had tested it on the rooftop that morning.",
        "accepted": [
          "Tanvir respectfully replied in the affirmative and added that he had tested it on the rooftop that morning."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Does the motor stop automatically before obstacles?\"",
        "corrected": "The teacher asked him if the motor stopped automatically before obstacles.",
        "accepted": [
          "The teacher asked him if the motor stopped automatically before obstacles.",
          "The teacher then asked him if the motor stopped automatically before obstacles."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, it worked accurately three times in a row.\" said Tanvir.",
        "corrected": "Tanvir replied in the affirmative and said that it had worked accurately three times in a row.",
        "accepted": [
          "Tanvir replied in the affirmative and said that it had worked accurately three times in a row."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Record every reading neatly in your lab journal.\" said the teacher.",
        "corrected": "The teacher instructed him to record every reading neatly in his lab journal.",
        "accepted": [
          "The teacher instructed him to record every reading neatly in his lab journal."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar13",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 13 (Direct → Indirect)",
    "title": "Narration — Set 13: Father and Son About Career Skills",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"What skill are you learning this semester?\" asked the father. \"I am learning graphic design and spoken English.\" replied Hasan. \"Will these skills help you work independently?\" \"Yes, father, many graduates earn well through freelancing.\" said Hasan. \"Stay honest and never stop upgrading your knowledge.\" said the father.",
    "modelRewrite": "The father asked Hasan what skill he was learning that semester. Hasan replied that he was learning graphic design and spoken English. The father then asked him if those skills would help him work independently. Hasan replied in the affirmative and added that many graduates earned well through freelancing. Finally, the father advised him to stay honest and never stop upgrading his knowledge.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"What skill are you learning this semester?\" asked the father.",
        "corrected": "The father asked Hasan what skill he was learning that semester.",
        "accepted": [
          "The father asked Hasan what skill he was learning that semester."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I am learning graphic design and spoken English.\" replied Hasan.",
        "corrected": "Hasan replied that he was learning graphic design and spoken English.",
        "accepted": [
          "Hasan replied that he was learning graphic design and spoken English."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Will these skills help you work independently?\"",
        "corrected": "The father asked him if those skills would help him work independently.",
        "accepted": [
          "The father asked him if those skills would help him work independently.",
          "The father then asked him if those skills would help him work independently."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, father, many graduates earn well through freelancing.\" said Hasan.",
        "corrected": "Hasan replied in the affirmative and added that many graduates earned well through freelancing.",
        "accepted": [
          "Hasan replied in the affirmative and added that many graduates earned well through freelancing."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Stay honest and never stop upgrading your knowledge.\" said the father.",
        "corrected": "The father advised him to stay honest and never stop upgrading his knowledge.",
        "accepted": [
          "The father advised him to stay honest and never stop upgrading his knowledge."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar14",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 14 (Direct → Indirect)",
    "title": "Narration — Set 14: Volunteer and Flood Survivor",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"How many people are staying in your shelter now?\" asked the volunteer. \"Nearly forty families took refuge here last night.\" replied Rahim. \"Do you have enough clean drinking water?\" \"No, our tube-well went under floodwater yesterday.\" said Rahim. \"Take these water-purifying tablets and dry food packets.\" said the volunteer.",
    "modelRewrite": "The volunteer asked Rahim how many people were staying in his shelter then. Rahim replied that nearly forty families had taken refuge there the previous night. The volunteer then asked him if they had enough clean drinking water. Rahim replied in the negative and said that their tube-well had gone under floodwater the previous day. Finally, the volunteer told him to take those water-purifying tablets and dry food packets.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"How many people are staying in your shelter now?\" asked the volunteer.",
        "corrected": "The volunteer asked Rahim how many people were staying in his shelter then.",
        "accepted": [
          "The volunteer asked Rahim how many people were staying in his shelter then."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"Nearly forty families took refuge here last night.\" replied Rahim.",
        "corrected": "Rahim replied that nearly forty families had taken refuge there the previous night.",
        "accepted": [
          "Rahim replied that nearly forty families had taken refuge there the previous night."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Do you have enough clean drinking water?\"",
        "corrected": "The volunteer asked him if they had enough clean drinking water.",
        "accepted": [
          "The volunteer asked him if they had enough clean drinking water.",
          "The volunteer then asked him if they had enough clean drinking water."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, our tube-well went under floodwater yesterday.\" said Rahim.",
        "corrected": "Rahim replied in the negative and said that their tube-well had gone under floodwater the previous day.",
        "accepted": [
          "Rahim replied in the negative and said that their tube-well had gone under floodwater the previous day."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Take these water-purifying tablets and dry food packets.\" said the volunteer.",
        "corrected": "The volunteer told him to take those water-purifying tablets and dry food packets.",
        "accepted": [
          "The volunteer told him to take those water-purifying tablets and dry food packets."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar15",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 15 (Direct → Indirect)",
    "title": "Narration — Set 15: Tourist and Boatman at Ratargul",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"How deep is the swamp forest water right now?\" asked the tourist. \"It is almost ten feet deep during this monsoon.\" replied the boatman. \"Can we spot kingfishers along the narrow canals?\" \"Yes, sir, they perch quietly on those hijol branches.\" said the boatman. \"Please do not throw any plastic wrappers into the water.\" said the tourist.",
    "modelRewrite": "The tourist asked the boatman how deep the swamp forest water was right then. The boatman replied that it was almost ten feet deep during that monsoon. The tourist then asked him if they could spot kingfishers along the narrow canals. The boatman respectfully replied in the affirmative and added that they perched quietly on those hijol branches. Finally, the tourist requested him not to throw any plastic wrappers into the water.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"How deep is the swamp forest water right now?\" asked the tourist.",
        "corrected": "The tourist asked the boatman how deep the swamp forest water was right then.",
        "accepted": [
          "The tourist asked the boatman how deep the swamp forest water was right then."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"It is almost ten feet deep during this monsoon.\" replied the boatman.",
        "corrected": "The boatman replied that it was almost ten feet deep during that monsoon.",
        "accepted": [
          "The boatman replied that it was almost ten feet deep during that monsoon."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Can we spot kingfishers along the narrow canals?\"",
        "corrected": "The tourist asked him if they could spot kingfishers along the narrow canals.",
        "accepted": [
          "The tourist asked him if they could spot kingfishers along the narrow canals.",
          "The tourist then asked him if they could spot kingfishers along the narrow canals."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, sir, they perch quietly on those hijol branches.\" said the boatman.",
        "corrected": "The boatman respectfully replied in the affirmative and added that they perched quietly on those hijol branches.",
        "accepted": [
          "The boatman respectfully replied in the affirmative and added that they perched quietly on those hijol branches."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Please do not throw any plastic wrappers into the water.\" said the tourist.",
        "corrected": "The tourist requested him not to throw any plastic wrappers into the water.",
        "accepted": [
          "The tourist requested him not to throw any plastic wrappers into the water."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar16",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 16 (Direct → Indirect)",
    "title": "Narration — Set 16: Mentor and Student on Freehand Writing",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Why do you memorize essays from guidebooks?\" asked the mentor. \"I fear making grammar errors in freehand writing.\" replied Farhana. \"Do you read one English editorial every day?\" \"No, I only read my textbook before exams.\" said Farhana. \"Start writing ten original lines in your notebook daily.\" said the mentor.",
    "modelRewrite": "The mentor asked Farhana why she memorized essays from guidebooks. Farhana replied that she feared making grammar errors in freehand writing. The mentor then asked her if she read one English editorial every day. Farhana replied in the negative and said that she only read her textbook before exams. Finally, the mentor advised her to start writing ten original lines in her notebook daily.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Why do you memorize essays from guidebooks?\" asked the mentor.",
        "corrected": "The mentor asked Farhana why she memorized essays from guidebooks.",
        "accepted": [
          "The mentor asked Farhana why she memorized essays from guidebooks."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I fear making grammar errors in freehand writing.\" replied Farhana.",
        "corrected": "Farhana replied that she feared making grammar errors in freehand writing.",
        "accepted": [
          "Farhana replied that she feared making grammar errors in freehand writing."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Do you read one English editorial every day?\"",
        "corrected": "The mentor asked her if she read one English editorial every day.",
        "accepted": [
          "The mentor asked her if she read one English editorial every day.",
          "The mentor then asked her if she read one English editorial every day."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, I only read my textbook before exams.\" said Farhana.",
        "corrected": "Farhana replied in the negative and said that she only read her textbook before exams.",
        "accepted": [
          "Farhana replied in the negative and said that she only read her textbook before exams."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Start writing ten original lines in your notebook daily.\" said the mentor.",
        "corrected": "The mentor advised her to start writing ten original lines in her notebook daily.",
        "accepted": [
          "The mentor advised her to start writing ten original lines in her notebook daily."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar17",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 17 (Direct → Indirect)",
    "title": "Narration — Set 17: Police Officer and Motorcyclist",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Why are you riding without a safety helmet today?\" asked the officer. \"I left my helmet at home in a hurry, sir.\" replied Imran. \"Do you know how fatal head injuries can be?\" \"Yes, sir, I realize my carelessness now.\" said Imran. \"Always wear a sturdy helmet before starting your bike.\" said the officer.",
    "modelRewrite": "The officer asked Imran why he was riding without a safety helmet that day. Imran respectfully replied that he had left his helmet at home in a hurry. The officer then asked him if he knew how fatal head injuries could be. Imran respectfully replied in the affirmative and added that he realized his carelessness then. Finally, the officer advised him to always wear a sturdy helmet before starting his bike.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Why are you riding without a safety helmet today?\" asked the officer.",
        "corrected": "The officer asked Imran why he was riding without a safety helmet that day.",
        "accepted": [
          "The officer asked Imran why he was riding without a safety helmet that day."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I left my helmet at home in a hurry, sir.\" replied Imran.",
        "corrected": "Imran respectfully replied that he had left his helmet at home in a hurry.",
        "accepted": [
          "Imran respectfully replied that he had left his helmet at home in a hurry."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Do you know how fatal head injuries can be?\"",
        "corrected": "The officer asked him if he knew how fatal head injuries could be.",
        "accepted": [
          "The officer asked him if he knew how fatal head injuries could be.",
          "The officer then asked him if he knew how fatal head injuries could be."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, sir, I realize my carelessness now.\" said Imran.",
        "corrected": "Imran respectfully replied in the affirmative and added that he realized his carelessness then.",
        "accepted": [
          "Imran respectfully replied in the affirmative and added that he realized his carelessness then."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Always wear a sturdy helmet before starting your bike.\" said the officer.",
        "corrected": "The officer advised him to always wear a sturdy helmet before starting his bike.",
        "accepted": [
          "The officer advised him to always wear a sturdy helmet before starting his bike."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar18",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 18 (Direct → Indirect)",
    "title": "Narration — Set 18: Grandmother and Grandson at Pohela Boishakh",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Where are you going so early this morning?\" asked the grandmother. \"We are joining the Mangal Shobhajatra at the campus.\" replied Rafi. \"Will you return home before noon?\" \"Yes, grandmother, I will bring clay toys for my sister.\" said Rafi. \"Enjoy the festival and stay safe in the crowd.\" said the grandmother.",
    "modelRewrite": "The grandmother asked Rafi where he was going so early that morning. Rafi replied that they were joining the Mangal Shobhajatra at the campus. The grandmother then asked him if he would return home before noon. Rafi replied in the affirmative and added that he would bring clay toys for his sister. Finally, the grandmother told him to enjoy the festival and stay safe in the crowd.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Where are you going so early this morning?\" asked the grandmother.",
        "corrected": "The grandmother asked Rafi where he was going so early that morning.",
        "accepted": [
          "The grandmother asked Rafi where he was going so early that morning."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"We are joining the Mangal Shobhajatra at the campus.\" replied Rafi.",
        "corrected": "Rafi replied that they were joining the Mangal Shobhajatra at the campus.",
        "accepted": [
          "Rafi replied that they were joining the Mangal Shobhajatra at the campus."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Will you return home before noon?\"",
        "corrected": "The grandmother asked him if he would return home before noon.",
        "accepted": [
          "The grandmother asked him if he would return home before noon.",
          "The grandmother then asked him if he would return home before noon."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, grandmother, I will bring clay toys for my sister.\" said Rafi.",
        "corrected": "Rafi replied in the affirmative and added that he would bring clay toys for his sister.",
        "accepted": [
          "Rafi replied in the affirmative and added that he would bring clay toys for his sister."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Enjoy the festival and stay safe in the crowd.\" said the grandmother.",
        "corrected": "The grandmother told him to enjoy the festival and stay safe in the crowd.",
        "accepted": [
          "The grandmother told him to enjoy the festival and stay safe in the crowd."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar19",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 19 (Direct → Indirect)",
    "title": "Narration — Set 19: Classmates Discussing Exam Stress",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Why do you look so anxious today?\" asked Sadia. \"I could not finish revising my chemistry notes last night.\" replied Mim. \"Have you tried practicing active recall?\" \"No, I usually just highlight pages repeatedly.\" said Mim. \"Close the book and test yourself from memory.\" said Sadia.",
    "modelRewrite": "Sadia asked Mim why she looked so anxious that day. Mim replied that she had not been able to finish revising her chemistry notes the previous night. Sadia then asked her if she had tried practicing active recall. Mim replied in the negative and said that she usually just highlighted pages repeatedly. Finally, Sadia advised her to close the book and test herself from memory.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Why do you look so anxious today?\" asked Sadia.",
        "corrected": "Sadia asked Mim why she looked so anxious that day.",
        "accepted": [
          "Sadia asked Mim why she looked so anxious that day."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I could not finish revising my chemistry notes last night.\" replied Mim.",
        "corrected": "Mim replied that she had not been able to finish revising her chemistry notes the previous night.",
        "accepted": [
          "Mim replied that she had not been able to finish revising her chemistry notes the previous night."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Have you tried practicing active recall?\"",
        "corrected": "Sadia asked her if she had tried practicing active recall.",
        "accepted": [
          "Sadia asked her if she had tried practicing active recall.",
          "Sadia then asked her if she had tried practicing active recall."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, I usually just highlight pages repeatedly.\" said Mim.",
        "corrected": "Mim replied in the negative and said that she usually just highlighted pages repeatedly.",
        "accepted": [
          "Mim replied in the negative and said that she usually just highlighted pages repeatedly."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Close the book and test yourself from memory.\" said Sadia.",
        "corrected": "Sadia advised her to close the book and test herself from memory.",
        "accepted": [
          "Sadia advised her to close the book and test herself from memory."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar20",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 20 (Direct → Indirect)",
    "title": "Narration — Set 20: Gardener and Neighbor on Rooftop Farming",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"How do your rooftop tomatoes grow so lush?\" asked the neighbor. \"I use organic kitchen compost and water them at dusk.\" replied Mr. Kabir. \"Did you buy these saplings from a nursery?\" \"No, I grew most of them from kitchen seeds.\" said Mr. Kabir. \"Start with two recycled drums on your own terrace.\" said the neighbor.",
    "modelRewrite": "The neighbor asked Mr. Kabir how his rooftop tomatoes grew so lush. Mr. Kabir replied that he used organic kitchen compost and watered them at dusk. The neighbor then asked him if he had bought those saplings from a nursery. Mr. Kabir replied in the negative and added that he had grown most of them from kitchen seeds. Finally, the neighbor advised him to start with two recycled drums on his own terrace.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"How do your rooftop tomatoes grow so lush?\" asked the neighbor.",
        "corrected": "The neighbor asked Mr. Kabir how his rooftop tomatoes grew so lush.",
        "accepted": [
          "The neighbor asked Mr. Kabir how his rooftop tomatoes grew so lush."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I use organic kitchen compost and water them at dusk.\" replied Mr. Kabir.",
        "corrected": "Mr. Kabir replied that he used organic kitchen compost and watered them at dusk.",
        "accepted": [
          "Mr. Kabir replied that he used organic kitchen compost and watered them at dusk."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did you buy these saplings from a nursery?\"",
        "corrected": "The neighbor asked him if he had bought those saplings from a nursery.",
        "accepted": [
          "The neighbor asked him if he had bought those saplings from a nursery.",
          "The neighbor then asked him if he had bought those saplings from a nursery."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, I grew most of them from kitchen seeds.\" said Mr. Kabir.",
        "corrected": "Mr. Kabir replied in the negative and added that he had grown most of them from kitchen seeds.",
        "accepted": [
          "Mr. Kabir replied in the negative and added that he had grown most of them from kitchen seeds."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Start with two recycled drums on your own terrace.\" said the neighbor.",
        "corrected": "The neighbor advised him to start with two recycled drums on his own terrace.",
        "accepted": [
          "The neighbor advised him to start with two recycled drums on his own terrace."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar21",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 21 (Direct → Indirect)",
    "title": "Narration — Set 21: Museum Guide and Visitor",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Have you seen the Liberation War gallery yet?\" asked the guide. \"Yes, those faded letters moved me deeply.\" replied Zahin. \"Did you notice the terracotta plaques from Paharpur?\" \"No, I missed that wing on the second floor.\" said Zahin. \"Visit the second floor before the museum closes at five.\" said the guide.",
    "modelRewrite": "The guide asked Zahin if he had seen the Liberation War gallery yet. Zahin replied in the affirmative and said that those faded letters had moved him deeply. The guide then asked him if he had noticed the terracotta plaques from Paharpur. Zahin replied in the negative and added that he had missed that wing on the second floor. Finally, the guide advised him to visit the second floor before the museum closed at five.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Have you seen the Liberation War gallery yet?\" asked the guide.",
        "corrected": "The guide asked Zahin if he had seen the Liberation War gallery yet.",
        "accepted": [
          "The guide asked Zahin if he had seen the Liberation War gallery yet."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"Yes, those faded letters moved me deeply.\" replied Zahin.",
        "corrected": "Zahin replied in the affirmative and said that those faded letters had moved him deeply.",
        "accepted": [
          "Zahin replied in the affirmative and said that those faded letters had moved him deeply."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did you notice the terracotta plaques from Paharpur?\"",
        "corrected": "The guide asked him if he had noticed the terracotta plaques from Paharpur.",
        "accepted": [
          "The guide asked him if he had noticed the terracotta plaques from Paharpur.",
          "The guide then asked him if he had noticed the terracotta plaques from Paharpur."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, I missed that wing on the second floor.\" said Zahin.",
        "corrected": "Zahin replied in the negative and added that he had missed that wing on the second floor.",
        "accepted": [
          "Zahin replied in the negative and added that he had missed that wing on the second floor."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Visit the second floor before the museum closes at five.\" said the guide.",
        "corrected": "The guide advised him to visit the second floor before the museum closed at five.",
        "accepted": [
          "The guide advised him to visit the second floor before the museum closed at five."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar22",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 22 (Direct → Indirect)",
    "title": "Narration — Set 22: Farmer and Agricultural Officer",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"How is the new salt-tolerant paddy performing this season?\" asked the officer. \"It survived the coastal tide remarkably well, sir.\" replied Jalal. \"Have you received weather alerts on your mobile phone?\" \"Yes, sir, they helped me harvest before the storm.\" said Jalal. \"Share your experience with neighboring farmers tomorrow.\" said the officer.",
    "modelRewrite": "The officer asked Jalal how the new salt-tolerant paddy was performing that season. Jalal respectfully replied that it had survived the coastal tide remarkably well. The officer then asked him if he had received weather alerts on his mobile phone. Jalal respectfully replied in the affirmative and added that they had helped him harvest before the storm. Finally, the officer advised him to share his experience with neighboring farmers the next day.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"How is the new salt-tolerant paddy performing this season?\" asked the officer.",
        "corrected": "The officer asked Jalal how the new salt-tolerant paddy was performing that season.",
        "accepted": [
          "The officer asked Jalal how the new salt-tolerant paddy was performing that season."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"It survived the coastal tide remarkably well, sir.\" replied Jalal.",
        "corrected": "Jalal respectfully replied that it had survived the coastal tide remarkably well.",
        "accepted": [
          "Jalal respectfully replied that it had survived the coastal tide remarkably well."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Have you received weather alerts on your mobile phone?\"",
        "corrected": "The officer asked him if he had received weather alerts on his mobile phone.",
        "accepted": [
          "The officer asked him if he had received weather alerts on his mobile phone.",
          "The officer then asked him if he had received weather alerts on his mobile phone."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, sir, they helped me harvest before the storm.\" said Jalal.",
        "corrected": "Jalal respectfully replied in the affirmative and added that they had helped him harvest before the storm.",
        "accepted": [
          "Jalal respectfully replied in the affirmative and added that they had helped him harvest before the storm."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Share your experience with neighboring farmers tomorrow.\" said the officer.",
        "corrected": "The officer advised him to share his experience with neighboring farmers the next day.",
        "accepted": [
          "The officer advised him to share his experience with neighboring farmers the next day."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar23",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 23 (Direct → Indirect)",
    "title": "Narration — Set 23: Elder Sister and Younger Brother on Cyber Safety",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Did you click that strange bank link just now?\" asked the sister. \"No, I paused because the sender address looked fake.\" replied Mahin. \"Have you enabled two-step verification on your email?\" \"Yes, I updated all my passwords yesterday.\" said Mahin. \"Never share a one-time code with anyone over the phone.\" said the sister.",
    "modelRewrite": "The sister asked Mahin if he had clicked that strange bank link right then. Mahin replied in the negative and explained that he had paused because the sender address had looked fake. The sister then asked him if he had enabled two-step verification on his email. Mahin replied in the affirmative and added that he had updated all his passwords the previous day. Finally, the sister warned him never to share a one-time code with anyone over the phone.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Did you click that strange bank link just now?\" asked the sister.",
        "corrected": "The sister asked Mahin if he had clicked that strange bank link right then.",
        "accepted": [
          "The sister asked Mahin if he had clicked that strange bank link right then."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"No, I paused because the sender address looked fake.\" replied Mahin.",
        "corrected": "Mahin replied in the negative and explained that he had paused because the sender address had looked fake.",
        "accepted": [
          "Mahin replied in the negative and explained that he had paused because the sender address had looked fake."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Have you enabled two-step verification on your email?\"",
        "corrected": "The sister asked him if he had enabled two-step verification on his email.",
        "accepted": [
          "The sister asked him if he had enabled two-step verification on his email.",
          "The sister then asked him if he had enabled two-step verification on his email."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, I updated all my passwords yesterday.\" said Mahin.",
        "corrected": "Mahin replied in the affirmative and added that he had updated all his passwords the previous day.",
        "accepted": [
          "Mahin replied in the affirmative and added that he had updated all his passwords the previous day."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Never share a one-time code with anyone over the phone.\" said the sister.",
        "corrected": "The sister warned him never to share a one-time code with anyone over the phone.",
        "accepted": [
          "The sister warned him never to share a one-time code with anyone over the phone."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar24",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 24 (Direct → Indirect)",
    "title": "Narration — Set 24: Teacher and Student on Universal Truth",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Why is early rising so important for learners?\" asked the teacher. \"The sun rises in the east and gives us fresh energy.\" replied Nafis. \"Do you wake up before six every morning?\" \"Yes, sir, I walk for twenty minutes before studying.\" said Nafis. \"Never break this healthy routine during holidays.\" said the teacher.",
    "modelRewrite": "The teacher asked Nafis why early rising was so important for learners. Nafis replied that the sun rises in the east and gives us fresh energy. The teacher then asked him if he woke up before six every morning. Nafis respectfully replied in the affirmative and added that he walked for twenty minutes before studying. Finally, the teacher advised him never to break that healthy routine during holidays.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Why is early rising so important for learners?\" asked the teacher.",
        "corrected": "The teacher asked Nafis why early rising was so important for learners.",
        "accepted": [
          "The teacher asked Nafis why early rising was so important for learners."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"The sun rises in the east and gives us fresh energy.\" replied Nafis.",
        "corrected": "Nafis replied that the sun rises in the east and gives us fresh energy.",
        "accepted": [
          "Nafis replied that the sun rises in the east and gives us fresh energy."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Do you wake up before six every morning?\"",
        "corrected": "The teacher asked him if he woke up before six every morning.",
        "accepted": [
          "The teacher asked him if he woke up before six every morning.",
          "The teacher then asked him if he woke up before six every morning."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, sir, I walk for twenty minutes before studying.\" said Nafis.",
        "corrected": "Nafis respectfully replied in the affirmative and added that he walked for twenty minutes before studying.",
        "accepted": [
          "Nafis respectfully replied in the affirmative and added that he walked for twenty minutes before studying."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Never break this healthy routine during holidays.\" said the teacher.",
        "corrected": "The teacher advised him never to break that healthy routine during holidays.",
        "accepted": [
          "The teacher advised him never to break that healthy routine during holidays."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar25",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 25 (Direct → Indirect)",
    "title": "Narration — Set 25: Club President and New Member",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Which volunteer project interests you most this winter?\" asked the president. \"I want to join the northern blanket drive.\" replied Tania. \"Can you attend our planning meeting tomorrow afternoon?\" \"Yes, I will bring ten warm sweaters from home.\" said Tania. \"Invite two classmates to join our campaign.\" said the president.",
    "modelRewrite": "The president asked Tania which volunteer project interested her most that winter. Tania replied that she wanted to join the northern blanket drive. The president then asked her if she could attend their planning meeting the next afternoon. Tania replied in the affirmative and added that she would bring ten warm sweaters from home. Finally, the president told her to invite two classmates to join their campaign.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Which volunteer project interests you most this winter?\" asked the president.",
        "corrected": "The president asked Tania which volunteer project interested her most that winter.",
        "accepted": [
          "The president asked Tania which volunteer project interested her most that winter."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I want to join the northern blanket drive.\" replied Tania.",
        "corrected": "Tania replied that she wanted to join the northern blanket drive.",
        "accepted": [
          "Tania replied that she wanted to join the northern blanket drive."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Can you attend our planning meeting tomorrow afternoon?\"",
        "corrected": "The president asked her if she could attend their planning meeting the next afternoon.",
        "accepted": [
          "The president asked her if she could attend their planning meeting the next afternoon.",
          "The president then asked her if she could attend their planning meeting the next afternoon."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, I will bring ten warm sweaters from home.\" said Tania.",
        "corrected": "Tania replied in the affirmative and added that she would bring ten warm sweaters from home.",
        "accepted": [
          "Tania replied in the affirmative and added that she would bring ten warm sweaters from home."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Invite two classmates to join our campaign.\" said the president.",
        "corrected": "The president told her to invite two classmates to join their campaign.",
        "accepted": [
          "The president told her to invite two classmates to join their campaign."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar26",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 26 (Direct → Indirect)",
    "title": "Narration — Set 26: Examiner and Candidate in Viva",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Which poem in your syllabus inspires you most?\" asked the examiner. \"I admire Kazi Nazrul Islam's fiery verses, sir.\" replied Sajid. \"Can you explain the central theme briefly?\" \"Yes, sir, it calls youth to stand against injustice.\" said Sajid. \"Speak clearly and maintain steady eye contact.\" said the examiner.",
    "modelRewrite": "The examiner asked Sajid which poem in his syllabus inspired him most. Sajid respectfully replied that he admired Kazi Nazrul Islam's fiery verses. The examiner then asked him if he could explain the central theme briefly. Sajid respectfully replied in the affirmative and added that it called youth to stand against injustice. Finally, the examiner advised him to speak clearly and maintain steady eye contact.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Which poem in your syllabus inspires you most?\" asked the examiner.",
        "corrected": "The examiner asked Sajid which poem in his syllabus inspired him most.",
        "accepted": [
          "The examiner asked Sajid which poem in his syllabus inspired him most."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I admire Kazi Nazrul Islam's fiery verses, sir.\" replied Sajid.",
        "corrected": "Sajid respectfully replied that he admired Kazi Nazrul Islam's fiery verses.",
        "accepted": [
          "Sajid respectfully replied that he admired Kazi Nazrul Islam's fiery verses."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Can you explain the central theme briefly?\"",
        "corrected": "The examiner asked him if he could explain the central theme briefly.",
        "accepted": [
          "The examiner asked him if he could explain the central theme briefly.",
          "The examiner then asked him if he could explain the central theme briefly."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, sir, it calls youth to stand against injustice.\" said Sajid.",
        "corrected": "Sajid respectfully replied in the affirmative and added that it called youth to stand against injustice.",
        "accepted": [
          "Sajid respectfully replied in the affirmative and added that it called youth to stand against injustice."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Speak clearly and maintain steady eye contact.\" said the examiner.",
        "corrected": "The examiner advised him to speak clearly and maintain steady eye contact.",
        "accepted": [
          "The examiner advised him to speak clearly and maintain steady eye contact."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar27",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 27 (Direct → Indirect)",
    "title": "Narration — Set 27: Bus Conductor and Student",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Where will you get off today?\" asked the conductor. \"Please stop near the Science Lab intersection.\" replied Asif. \"Do you have your student identity card with you?\" \"Yes, here is my college card for half fare.\" said Asif. \"Step down carefully after the bus stops completely.\" said the conductor.",
    "modelRewrite": "The conductor asked Asif where he would get off that day. Asif requested him to stop near the Science Lab intersection. The conductor then asked him if he had his student identity card with him. Asif replied in the affirmative and said that there was his college card for half fare. Finally, the conductor told him to step down carefully after the bus stopped completely.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Where will you get off today?\" asked the conductor.",
        "corrected": "The conductor asked Asif where he would get off that day.",
        "accepted": [
          "The conductor asked Asif where he would get off that day."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"Please stop near the Science Lab intersection.\" replied Asif.",
        "corrected": "Asif requested him to stop near the Science Lab intersection.",
        "accepted": [
          "Asif requested him to stop near the Science Lab intersection."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Do you have your student identity card with you?\"",
        "corrected": "The conductor asked him if he had his student identity card with him.",
        "accepted": [
          "The conductor asked him if he had his student identity card with him.",
          "The conductor then asked him if he had his student identity card with him."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, here is my college card for half fare.\" said Asif.",
        "corrected": "Asif replied in the affirmative and said that there was his college card for half fare.",
        "accepted": [
          "Asif replied in the affirmative and said that there was his college card for half fare."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Step down carefully after the bus stops completely.\" said the conductor.",
        "corrected": "The conductor told him to step down carefully after the bus stopped completely.",
        "accepted": [
          "The conductor told him to step down carefully after the bus stopped completely."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar28",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 28 (Direct → Indirect)",
    "title": "Narration — Set 28: Doctor and Mother About Dengue Prevention",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Does stagnant water collect on your balcony after rain?\" asked the doctor. \"Yes, doctor, water often gathers under the flower pots.\" replied Mrs. Salma. \"Do your children sleep under mosquito nets at night?\" \"No, they sometimes forget in warm weather.\" said Mrs. Salma. \"Clear all standing water every three days without fail.\" said the doctor.",
    "modelRewrite": "The doctor asked Mrs. Salma if stagnant water collected on her balcony after rain. Mrs. Salma respectfully replied in the affirmative and added that water often gathered under the flower pots. The doctor then asked her if her children slept under mosquito nets at night. Mrs. Salma replied in the negative and said that they sometimes forgot in warm weather. Finally, the doctor advised her to clear all standing water every three days without fail.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Does stagnant water collect on your balcony after rain?\" asked the doctor.",
        "corrected": "The doctor asked Mrs. Salma if stagnant water collected on her balcony after rain.",
        "accepted": [
          "The doctor asked Mrs. Salma if stagnant water collected on her balcony after rain."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"Yes, doctor, water often gathers under the flower pots.\" replied Mrs. Salma.",
        "corrected": "Mrs. Salma respectfully replied in the affirmative and added that water often gathered under the flower pots.",
        "accepted": [
          "Mrs. Salma respectfully replied in the affirmative and added that water often gathered under the flower pots."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Do your children sleep under mosquito nets at night?\"",
        "corrected": "The doctor asked her if her children slept under mosquito nets at night.",
        "accepted": [
          "The doctor asked her if her children slept under mosquito nets at night.",
          "The doctor then asked her if her children slept under mosquito nets at night."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, they sometimes forget in warm weather.\" said Mrs. Salma.",
        "corrected": "Mrs. Salma replied in the negative and said that they sometimes forgot in warm weather.",
        "accepted": [
          "Mrs. Salma replied in the negative and said that they sometimes forgot in warm weather."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Clear all standing water every three days without fail.\" said the doctor.",
        "corrected": "The doctor advised her to clear all standing water every three days without fail.",
        "accepted": [
          "The doctor advised her to clear all standing water every three days without fail."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar29",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 29 (Direct → Indirect)",
    "title": "Narration — Set 29: Astronomer and Student at Night Camp",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Did you spot that bright meteor streak across the sky?\" asked the astronomer. \"Yes, sir, it vanished in less than two seconds!\" replied Nadia. \"Do you know why meteors glow so brightly?\" \"No, sir, I have never studied atmospheric friction.\" said Nadia. \"Look through this telescope to see Jupiter's moons.\" said the astronomer.",
    "modelRewrite": "The astronomer asked Nadia if she had spotted that bright meteor streak across the sky. Nadia respectfully replied in the affirmative and added that it had vanished in less than two seconds. The astronomer then asked her if she knew why meteors glowed so brightly. Nadia respectfully replied in the negative and said that she had never studied atmospheric friction. Finally, the astronomer told her to look through that telescope to see Jupiter's moons.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Did you spot that bright meteor streak across the sky?\" asked the astronomer.",
        "corrected": "The astronomer asked Nadia if she had spotted that bright meteor streak across the sky.",
        "accepted": [
          "The astronomer asked Nadia if she had spotted that bright meteor streak across the sky."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"Yes, sir, it vanished in less than two seconds!\" replied Nadia.",
        "corrected": "Nadia respectfully replied in the affirmative and added that it had vanished in less than two seconds.",
        "accepted": [
          "Nadia respectfully replied in the affirmative and added that it had vanished in less than two seconds."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Do you know why meteors glow so brightly?\"",
        "corrected": "The astronomer asked her if she knew why meteors glowed so brightly.",
        "accepted": [
          "The astronomer asked her if she knew why meteors glowed so brightly.",
          "The astronomer then asked her if she knew why meteors glowed so brightly."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, sir, I have never studied atmospheric friction.\" said Nadia.",
        "corrected": "Nadia respectfully replied in the negative and said that she had never studied atmospheric friction.",
        "accepted": [
          "Nadia respectfully replied in the negative and said that she had never studied atmospheric friction."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Look through this telescope to see Jupiter's moons.\" said the astronomer.",
        "corrected": "The astronomer told her to look through that telescope to see Jupiter's moons.",
        "accepted": [
          "The astronomer told her to look through that telescope to see Jupiter's moons."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar30",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 30 (Direct → Indirect)",
    "title": "Narration — Set 30: Cafe Owner and Young Apprentice",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Have you cleaned the espresso counter this morning?\" asked the owner. \"Yes, sir, I polished every cup and saucer.\" replied Sumon. \"Did you check if we have enough fresh ginger?\" \"No, I forgot to inspect the kitchen basket.\" said Sumon. \"Always check every ingredient before opening the shutters.\" said the owner.",
    "modelRewrite": "The owner asked Sumon if he had cleaned the espresso counter that morning. Sumon respectfully replied in the affirmative and added that he had polished every cup and saucer. The owner then asked him if he had checked whether they had enough fresh ginger. Sumon replied in the negative and admitted that he had forgotten to inspect the kitchen basket. Finally, the owner advised him to always check every ingredient before opening the shutters.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Have you cleaned the espresso counter this morning?\" asked the owner.",
        "corrected": "The owner asked Sumon if he had cleaned the espresso counter that morning.",
        "accepted": [
          "The owner asked Sumon if he had cleaned the espresso counter that morning."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"Yes, sir, I polished every cup and saucer.\" replied Sumon.",
        "corrected": "Sumon respectfully replied in the affirmative and added that he had polished every cup and saucer.",
        "accepted": [
          "Sumon respectfully replied in the affirmative and added that he had polished every cup and saucer."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did you check if we have enough fresh ginger?\"",
        "corrected": "The owner asked him if he had checked whether they had enough fresh ginger.",
        "accepted": [
          "The owner asked him if he had checked whether they had enough fresh ginger.",
          "The owner then asked him if he had checked whether they had enough fresh ginger."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, I forgot to inspect the kitchen basket.\" said Sumon.",
        "corrected": "Sumon replied in the negative and admitted that he had forgotten to inspect the kitchen basket.",
        "accepted": [
          "Sumon replied in the negative and admitted that he had forgotten to inspect the kitchen basket."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Always check every ingredient before opening the shutters.\" said the owner.",
        "corrected": "The owner advised him to always check every ingredient before opening the shutters.",
        "accepted": [
          "The owner advised him to always check every ingredient before opening the shutters."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar31",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 31 (Direct → Indirect)",
    "title": "Narration — Set 31: Music Teacher and Student",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Have you practiced the classical raga today?\" asked the teacher. \"Yes, madam, I rehearsed for an hour at dawn.\" replied Anika. \"Did you find the high notes difficult yesterday?\" \"No, breathing exercises made them much smoother.\" said Anika. \"Keep your posture straight while singing on stage.\" said the teacher.",
    "modelRewrite": "The teacher asked Anika if she had practiced the classical raga that day. Anika respectfully replied in the affirmative and added that she had rehearsed for an hour at dawn. The teacher then asked her if she had found the high notes difficult the previous day. Anika replied in the negative and said that breathing exercises had made them much smoother. Finally, the teacher advised her to keep her posture straight while singing on stage.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Have you practiced the classical raga today?\" asked the teacher.",
        "corrected": "The teacher asked Anika if she had practiced the classical raga that day.",
        "accepted": [
          "The teacher asked Anika if she had practiced the classical raga that day."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"Yes, madam, I rehearsed for an hour at dawn.\" replied Anika.",
        "corrected": "Anika respectfully replied in the affirmative and added that she had rehearsed for an hour at dawn.",
        "accepted": [
          "Anika respectfully replied in the affirmative and added that she had rehearsed for an hour at dawn."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did you find the high notes difficult yesterday?\"",
        "corrected": "The teacher asked her if she had found the high notes difficult the previous day.",
        "accepted": [
          "The teacher asked her if she had found the high notes difficult the previous day.",
          "The teacher then asked her if she had found the high notes difficult the previous day."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, breathing exercises made them much smoother.\" said Anika.",
        "corrected": "Anika replied in the negative and said that breathing exercises had made them much smoother.",
        "accepted": [
          "Anika replied in the negative and said that breathing exercises had made them much smoother."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Keep your posture straight while singing on stage.\" said the teacher.",
        "corrected": "The teacher advised her to keep her posture straight while singing on stage.",
        "accepted": [
          "The teacher advised her to keep her posture straight while singing on stage."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar32",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 32 (Direct → Indirect)",
    "title": "Narration — Set 32: Forest Ranger and Visitor in the Sundarbans",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Why are you leaning over the boat railing?\" asked the ranger. \"I was trying to photograph a spotted deer on the bank.\" replied Shuvo. \"Did you read the wildlife safety board at the jetty?\" \"Yes, sir, I apologize for my carelessness.\" said Shuvo. \"Stay seated inside the cabin and keep noise low.\" said the ranger.",
    "modelRewrite": "The ranger asked Shuvo why he was leaning over the boat railing. Shuvo replied that he had been trying to photograph a spotted deer on the bank. The ranger then asked him if he had read the wildlife safety board at the jetty. Shuvo respectfully replied in the affirmative and apologized for his carelessness. Finally, the ranger ordered him to stay seated inside the cabin and keep noise low.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Why are you leaning over the boat railing?\" asked the ranger.",
        "corrected": "The ranger asked Shuvo why he was leaning over the boat railing.",
        "accepted": [
          "The ranger asked Shuvo why he was leaning over the boat railing."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I was trying to photograph a spotted deer on the bank.\" replied Shuvo.",
        "corrected": "Shuvo replied that he had been trying to photograph a spotted deer on the bank.",
        "accepted": [
          "Shuvo replied that he had been trying to photograph a spotted deer on the bank."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did you read the wildlife safety board at the jetty?\"",
        "corrected": "The ranger asked him if he had read the wildlife safety board at the jetty.",
        "accepted": [
          "The ranger asked him if he had read the wildlife safety board at the jetty.",
          "The ranger then asked him if he had read the wildlife safety board at the jetty."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, sir, I apologize for my carelessness.\" said Shuvo.",
        "corrected": "Shuvo respectfully replied in the affirmative and apologized for his carelessness.",
        "accepted": [
          "Shuvo respectfully replied in the affirmative and apologized for his carelessness."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Stay seated inside the cabin and keep noise low.\" said the ranger.",
        "corrected": "The ranger ordered him to stay seated inside the cabin and keep noise low.",
        "accepted": [
          "The ranger ordered him to stay seated inside the cabin and keep noise low."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar33",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 33 (Direct → Indirect)",
    "title": "Narration — Set 33: Book Fair Author and Young Reader",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Which chapter of my novel did you enjoy most?\" asked the author. \"I loved the monsoon train journey in chapter four.\" replied Raisa. \"Are you writing short stories of your own now?\" \"Yes, sir, I published one in our college magazine.\" said Raisa. \"Read widely and write honestly from your own heart.\" said the author.",
    "modelRewrite": "The author asked Raisa which chapter of his novel she had enjoyed most. Raisa replied that she had loved the monsoon train journey in chapter four. The author then asked her if she was writing short stories of her own then. Raisa respectfully replied in the affirmative and added that she had published one in their college magazine. Finally, the author advised her to read widely and write honestly from her own heart.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Which chapter of my novel did you enjoy most?\" asked the author.",
        "corrected": "The author asked Raisa which chapter of his novel she had enjoyed most.",
        "accepted": [
          "The author asked Raisa which chapter of his novel she had enjoyed most."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I loved the monsoon train journey in chapter four.\" replied Raisa.",
        "corrected": "Raisa replied that she had loved the monsoon train journey in chapter four.",
        "accepted": [
          "Raisa replied that she had loved the monsoon train journey in chapter four."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Are you writing short stories of your own now?\"",
        "corrected": "The author asked her if she was writing short stories of her own then.",
        "accepted": [
          "The author asked her if she was writing short stories of her own then.",
          "The author then asked her if she was writing short stories of her own then."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, sir, I published one in our college magazine.\" said Raisa.",
        "corrected": "Raisa respectfully replied in the affirmative and added that she had published one in their college magazine.",
        "accepted": [
          "Raisa respectfully replied in the affirmative and added that she had published one in their college magazine."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Read widely and write honestly from your own heart.\" said the author.",
        "corrected": "The author advised her to read widely and write honestly from her own heart.",
        "accepted": [
          "The author advised her to read widely and write honestly from her own heart."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar34",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 34 (Direct → Indirect)",
    "title": "Narration — Set 34: Uncle and Nephew on Financial Habits",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"How do you manage your monthly pocket money?\" asked the uncle. \"I set aside twenty percent in a clay bank.\" replied Siam. \"Did you buy that expensive headset last week?\" \"No, I realized I did not truly need it.\" said Siam. \"Always distinguish between genuine need and passing desire.\" said the uncle.",
    "modelRewrite": "The uncle asked Siam how he managed his monthly pocket money. Siam replied that he set aside twenty percent in a clay bank. The uncle then asked him if he had bought that expensive headset the previous week. Siam replied in the negative and said that he had realized he had not truly needed it. Finally, the uncle advised him to always distinguish between genuine need and passing desire.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"How do you manage your monthly pocket money?\" asked the uncle.",
        "corrected": "The uncle asked Siam how he managed his monthly pocket money.",
        "accepted": [
          "The uncle asked Siam how he managed his monthly pocket money."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I set aside twenty percent in a clay bank.\" replied Siam.",
        "corrected": "Siam replied that he set aside twenty percent in a clay bank.",
        "accepted": [
          "Siam replied that he set aside twenty percent in a clay bank."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did you buy that expensive headset last week?\"",
        "corrected": "The uncle asked him if he had bought that expensive headset the previous week.",
        "accepted": [
          "The uncle asked him if he had bought that expensive headset the previous week.",
          "The uncle then asked him if he had bought that expensive headset the previous week."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, I realized I did not truly need it.\" said Siam.",
        "corrected": "Siam replied in the negative and said that he had realized he had not truly needed it.",
        "accepted": [
          "Siam replied in the negative and said that he had realized he had not truly needed it."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Always distinguish between genuine need and passing desire.\" said the uncle.",
        "corrected": "The uncle advised him to always distinguish between genuine need and passing desire.",
        "accepted": [
          "The uncle advised him to always distinguish between genuine need and passing desire."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar35",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 35 (Direct → Indirect)",
    "title": "Narration — Set 35: Biology Teacher and Student on Honeybees",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Why are honeybees vanishing from many orchards?\" asked the teacher. \"Indiscriminate chemical pesticides are destroying their colonies.\" replied Orpa. \"Can rooftop gardens help support local pollinators?\" \"Yes, madam, native flowering shrubs attract bees easily.\" said Orpa. \"Plant marigold and basil pots on your balcony this week.\" said the teacher.",
    "modelRewrite": "The teacher asked Orpa why honeybees were vanishing from many orchards. Orpa replied that indiscriminate chemical pesticides were destroying their colonies. The teacher then asked her if rooftop gardens could help support local pollinators. Orpa respectfully replied in the affirmative and added that native flowering shrubs attracted bees easily. Finally, the teacher advised her to plant marigold and basil pots on her balcony that week.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Why are honeybees vanishing from many orchards?\" asked the teacher.",
        "corrected": "The teacher asked Orpa why honeybees were vanishing from many orchards.",
        "accepted": [
          "The teacher asked Orpa why honeybees were vanishing from many orchards."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"Indiscriminate chemical pesticides are destroying their colonies.\" replied Orpa.",
        "corrected": "Orpa replied that indiscriminate chemical pesticides were destroying their colonies.",
        "accepted": [
          "Orpa replied that indiscriminate chemical pesticides were destroying their colonies."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Can rooftop gardens help support local pollinators?\"",
        "corrected": "The teacher asked her if rooftop gardens could help support local pollinators.",
        "accepted": [
          "The teacher asked her if rooftop gardens could help support local pollinators.",
          "The teacher then asked her if rooftop gardens could help support local pollinators."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, madam, native flowering shrubs attract bees easily.\" said Orpa.",
        "corrected": "Orpa respectfully replied in the affirmative and added that native flowering shrubs attracted bees easily.",
        "accepted": [
          "Orpa respectfully replied in the affirmative and added that native flowering shrubs attracted bees easily."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Plant marigold and basil pots on your balcony this week.\" said the teacher.",
        "corrected": "The teacher advised her to plant marigold and basil pots on her balcony that week.",
        "accepted": [
          "The teacher advised her to plant marigold and basil pots on her balcony that week."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar36",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 36 (Direct → Indirect)",
    "title": "Narration — Set 36: Elder Brother and Sister on Road Safety",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Why did you cross the busy highway on foot?\" asked the brother. \"I was rushing because my coaching class started at four.\" replied Mitu. \"Did you not see the foot-over bridge right beside you?\" \"Yes, I promise I will never take that risk again.\" said Mitu. \"Use the footbridge even when you are running late.\" said the brother.",
    "modelRewrite": "The brother asked Mitu why she had crossed the busy highway on foot. Mitu replied that she had been rushing because her coaching class had started at four. The brother then asked her if she had not seen the foot-over bridge right beside her. Mitu replied in the affirmative and promised that she would never take that risk again. Finally, the brother advised her to use the footbridge even when she was running late.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Why did you cross the busy highway on foot?\" asked the brother.",
        "corrected": "The brother asked Mitu why she had crossed the busy highway on foot.",
        "accepted": [
          "The brother asked Mitu why she had crossed the busy highway on foot."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I was rushing because my coaching class started at four.\" replied Mitu.",
        "corrected": "Mitu replied that she had been rushing because her coaching class had started at four.",
        "accepted": [
          "Mitu replied that she had been rushing because her coaching class had started at four."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did you not see the foot-over bridge right beside you?\"",
        "corrected": "The brother asked her if she had not seen the foot-over bridge right beside her.",
        "accepted": [
          "The brother asked her if she had not seen the foot-over bridge right beside her.",
          "The brother then asked her if she had not seen the foot-over bridge right beside her."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, I promise I will never take that risk again.\" said Mitu.",
        "corrected": "Mitu replied in the affirmative and promised that she would never take that risk again.",
        "accepted": [
          "Mitu replied in the affirmative and promised that she would never take that risk again."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Use the footbridge even when you are running late.\" said the brother.",
        "corrected": "The brother advised her to use the footbridge even when she was running late.",
        "accepted": [
          "The brother advised her to use the footbridge even when she was running late."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar37",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 37 (Direct → Indirect)",
    "title": "Narration — Set 37: Nurse and Student at First-Aid Workshop",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"What should you do first for a minor kitchen burn?\" asked the nurse. \"We should hold the burned skin under cool running water.\" replied Mehedi. \"Should you rub toothpaste or butter onto the burn?\" \"No, madam, that traps heat and causes infection.\" said Mehedi. \"Always keep sterile gauze in your home first-aid box.\" said the nurse.",
    "modelRewrite": "The nurse asked Mehedi what he should do first for a minor kitchen burn. Mehedi replied that they should hold the burned skin under cool running water. The nurse then asked him if he should rub toothpaste or butter onto the burn. Mehedi respectfully replied in the negative and explained that that trapped heat and caused infection. Finally, the nurse advised him to always keep sterile gauze in his home first-aid box.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"What should you do first for a minor kitchen burn?\" asked the nurse.",
        "corrected": "The nurse asked Mehedi what he should do first for a minor kitchen burn.",
        "accepted": [
          "The nurse asked Mehedi what he should do first for a minor kitchen burn."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"We should hold the burned skin under cool running water.\" replied Mehedi.",
        "corrected": "Mehedi replied that they should hold the burned skin under cool running water.",
        "accepted": [
          "Mehedi replied that they should hold the burned skin under cool running water."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Should you rub toothpaste or butter onto the burn?\"",
        "corrected": "The nurse asked him if he should rub toothpaste or butter onto the burn.",
        "accepted": [
          "The nurse asked him if he should rub toothpaste or butter onto the burn.",
          "The nurse then asked him if he should rub toothpaste or butter onto the burn."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"No, madam, that traps heat and causes infection.\" said Mehedi.",
        "corrected": "Mehedi respectfully replied in the negative and explained that that trapped heat and caused infection.",
        "accepted": [
          "Mehedi respectfully replied in the negative and explained that that trapped heat and caused infection."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Always keep sterile gauze in your home first-aid box.\" said the nurse.",
        "corrected": "The nurse advised him to always keep sterile gauze in his home first-aid box.",
        "accepted": [
          "The nurse advised him to always keep sterile gauze in his home first-aid box."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar38",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 38 (Direct → Indirect)",
    "title": "Narration — Set 38: Tea Estate Manager and Student Group",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Have you ever visited a Sylhet tea garden before?\" asked the manager. \"No, sir, this is our very first trip to Moulvibazar.\" replied Faisal. \"Did you see how workers pluck two leaves and a bud?\" \"Yes, their speed and precision amazed all of us.\" said Faisal. \"Taste this freshly brewed tea before boarding your bus.\" said the manager.",
    "modelRewrite": "The manager asked Faisal if he had ever visited a Sylhet tea garden before. Faisal respectfully replied in the negative and said that that was their very first trip to Moulvibazar. The manager then asked him if he had seen how workers plucked two leaves and a bud. Faisal replied in the affirmative and added that their speed and precision had amazed all of them. Finally, the manager invited him to taste that freshly brewed tea before boarding their bus.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Have you ever visited a Sylhet tea garden before?\" asked the manager.",
        "corrected": "The manager asked Faisal if he had ever visited a Sylhet tea garden before.",
        "accepted": [
          "The manager asked Faisal if he had ever visited a Sylhet tea garden before."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"No, sir, this is our very first trip to Moulvibazar.\" replied Faisal.",
        "corrected": "Faisal respectfully replied in the negative and said that that was their very first trip to Moulvibazar.",
        "accepted": [
          "Faisal respectfully replied in the negative and said that that was their very first trip to Moulvibazar."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did you see how workers pluck two leaves and a bud?\"",
        "corrected": "The manager asked him if he had seen how workers plucked two leaves and a bud.",
        "accepted": [
          "The manager asked him if he had seen how workers plucked two leaves and a bud.",
          "The manager then asked him if he had seen how workers plucked two leaves and a bud."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, their speed and precision amazed all of us.\" said Faisal.",
        "corrected": "Faisal replied in the affirmative and added that their speed and precision had amazed all of them.",
        "accepted": [
          "Faisal replied in the affirmative and added that their speed and precision had amazed all of them."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Taste this freshly brewed tea before boarding your bus.\" said the manager.",
        "corrected": "The manager invited him to taste that freshly brewed tea before boarding their bus.",
        "accepted": [
          "The manager invited him to taste that freshly brewed tea before boarding their bus."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar39",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 39 (Direct → Indirect)",
    "title": "Narration — Set 39: Headmaster and Prefect on Cleanliness",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Why are plastic wrappers scattered behind the canteen?\" asked the headmaster. \"Some students threw them there during tiffin break.\" replied Zara. \"Have you placed recycling bins near every staircase?\" \"Yes, sir, we labeled them clearly yesterday morning.\" said Zara. \"Remind everyone during assembly to keep our campus spotless.\" said the headmaster.",
    "modelRewrite": "The headmaster asked Zara why plastic wrappers were scattered behind the canteen. Zara replied that some students had thrown them there during tiffin break. The headmaster then asked her if they had placed recycling bins near every staircase. Zara respectfully replied in the affirmative and added that they had labeled them clearly the previous morning. Finally, the headmaster instructed her to remind everyone during assembly to keep their campus spotless.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Why are plastic wrappers scattered behind the canteen?\" asked the headmaster.",
        "corrected": "The headmaster asked Zara why plastic wrappers were scattered behind the canteen.",
        "accepted": [
          "The headmaster asked Zara why plastic wrappers were scattered behind the canteen."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"Some students threw them there during tiffin break.\" replied Zara.",
        "corrected": "Zara replied that some students had thrown them there during tiffin break.",
        "accepted": [
          "Zara replied that some students had thrown them there during tiffin break."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Have you placed recycling bins near every staircase?\"",
        "corrected": "The headmaster asked her if they had placed recycling bins near every staircase.",
        "accepted": [
          "The headmaster asked her if they had placed recycling bins near every staircase.",
          "The headmaster then asked her if they had placed recycling bins near every staircase."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, sir, we labeled them clearly yesterday morning.\" said Zara.",
        "corrected": "Zara respectfully replied in the affirmative and added that they had labeled them clearly the previous morning.",
        "accepted": [
          "Zara respectfully replied in the affirmative and added that they had labeled them clearly the previous morning."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Remind everyone during assembly to keep our campus spotless.\" said the headmaster.",
        "corrected": "The headmaster instructed her to remind everyone during assembly to keep their campus spotless.",
        "accepted": [
          "The headmaster instructed her to remind everyone during assembly to keep their campus spotless."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar40",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 40 (Direct → Indirect)",
    "title": "Narration — Set 40: Friend and Classmate After a Mock Test",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"How did you perform in today's 100-mark model test?\" asked Ashik. \"I finished Grammar early, but Part B felt tight.\" replied Rony. \"Did you upload your notebook photo for feedback?\" \"Yes, the rubric pointed out two tense slips immediately.\" said Rony. \"Practice writing one timed report every Friday evening.\" said Ashik.",
    "modelRewrite": "Ashik asked Rony how he had performed in that day's 100-mark model test. Rony replied that he had finished Grammar early but Part B had felt tight. Ashik then asked him if he had uploaded his notebook photo for feedback. Rony replied in the affirmative and added that the rubric had pointed out two tense slips immediately. Finally, Ashik advised him to practice writing one timed report every Friday evening.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"How did you perform in today's 100-mark model test?\" asked Ashik.",
        "corrected": "Ashik asked Rony how he had performed in that day's 100-mark model test.",
        "accepted": [
          "Ashik asked Rony how he had performed in that day's 100-mark model test."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I finished Grammar early, but Part B felt tight.\" replied Rony.",
        "corrected": "Rony replied that he had finished Grammar early but Part B had felt tight.",
        "accepted": [
          "Rony replied that he had finished Grammar early but Part B had felt tight."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did you upload your notebook photo for feedback?\"",
        "corrected": "Ashik asked him if he had uploaded his notebook photo for feedback.",
        "accepted": [
          "Ashik asked him if he had uploaded his notebook photo for feedback.",
          "Ashik then asked him if he had uploaded his notebook photo for feedback."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, the rubric pointed out two tense slips immediately.\" said Rony.",
        "corrected": "Rony replied in the affirmative and added that the rubric had pointed out two tense slips immediately.",
        "accepted": [
          "Rony replied in the affirmative and added that the rubric had pointed out two tense slips immediately."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Practice writing one timed report every Friday evening.\" said Ashik.",
        "corrected": "Ashik advised him to practice writing one timed report every Friday evening.",
        "accepted": [
          "Ashik advised him to practice writing one timed report every Friday evening."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar41",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 41 (Direct → Indirect)",
    "title": "Narration — Set 41: History Teacher and Student on 1952",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Why is 21 February observed across the entire globe?\" asked the teacher. \"UNESCO declared it International Mother Language Day.\" replied Labib. \"Did you walk barefoot to the Shaheed Minar this year?\" \"Yes, sir, our whole college laid wreaths at dawn.\" said Labib. \"Always honor Bangla by speaking and writing it accurately.\" said the teacher.",
    "modelRewrite": "The teacher asked Labib why 21 February was observed across the entire globe. Labib replied that UNESCO had declared it International Mother Language Day. The teacher then asked him if he had walked barefoot to the Shaheed Minar that year. Labib respectfully replied in the affirmative and added that their whole college had laid wreaths at dawn. Finally, the teacher advised him to always honor Bangla by speaking and writing it accurately.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Why is 21 February observed across the entire globe?\" asked the teacher.",
        "corrected": "The teacher asked Labib why 21 February was observed across the entire globe.",
        "accepted": [
          "The teacher asked Labib why 21 February was observed across the entire globe."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"UNESCO declared it International Mother Language Day.\" replied Labib.",
        "corrected": "Labib replied that UNESCO had declared it International Mother Language Day.",
        "accepted": [
          "Labib replied that UNESCO had declared it International Mother Language Day."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did you walk barefoot to the Shaheed Minar this year?\"",
        "corrected": "The teacher asked him if he had walked barefoot to the Shaheed Minar that year.",
        "accepted": [
          "The teacher asked him if he had walked barefoot to the Shaheed Minar that year.",
          "The teacher then asked him if he had walked barefoot to the Shaheed Minar that year."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, sir, our whole college laid wreaths at dawn.\" said Labib.",
        "corrected": "Labib respectfully replied in the affirmative and added that their whole college had laid wreaths at dawn.",
        "accepted": [
          "Labib respectfully replied in the affirmative and added that their whole college had laid wreaths at dawn."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Always honor Bangla by speaking and writing it accurately.\" said the teacher.",
        "corrected": "The teacher advised him to always honor Bangla by speaking and writing it accurately.",
        "accepted": [
          "The teacher advised him to always honor Bangla by speaking and writing it accurately."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar42",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 42 (Direct → Indirect)",
    "title": "Narration — Set 42: Electrician and Villager on Solar Power",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Will this solar panel power our study room all night?\" asked the villager. \"Yes, the battery stores enough charge for ten hours.\" replied the technician. \"Do I need to wipe dust off the glass surface?\" \"Yes, cleaning it once a week keeps efficiency high.\" said the technician. \"Keep the inverter dry during heavy monsoon storms.\" said the villager.",
    "modelRewrite": "The villager asked the technician if that solar panel would power their study room all night. The technician replied in the affirmative and added that the battery stored enough charge for ten hours. The villager then asked him if he needed to wipe dust off the glass surface. The technician replied in the affirmative and explained that cleaning it once a week kept efficiency high. Finally, the villager advised him to keep the inverter dry during heavy monsoon storms.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Will this solar panel power our study room all night?\" asked the villager.",
        "corrected": "The villager asked the technician if that solar panel would power their study room all night.",
        "accepted": [
          "The villager asked the technician if that solar panel would power their study room all night."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"Yes, the battery stores enough charge for ten hours.\" replied the technician.",
        "corrected": "The technician replied in the affirmative and added that the battery stored enough charge for ten hours.",
        "accepted": [
          "The technician replied in the affirmative and added that the battery stored enough charge for ten hours."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Do I need to wipe dust off the glass surface?\"",
        "corrected": "The villager asked him if he needed to wipe dust off the glass surface.",
        "accepted": [
          "The villager asked him if he needed to wipe dust off the glass surface.",
          "The villager then asked him if he needed to wipe dust off the glass surface."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, cleaning it once a week keeps efficiency high.\" said the technician.",
        "corrected": "The technician replied in the affirmative and explained that cleaning it once a week kept efficiency high.",
        "accepted": [
          "The technician replied in the affirmative and explained that cleaning it once a week kept efficiency high."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Keep the inverter dry during heavy monsoon storms.\" said the villager.",
        "corrected": "The villager advised him to keep the inverter dry during heavy monsoon storms.",
        "accepted": [
          "The villager advised him to keep the inverter dry during heavy monsoon storms."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar43",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 43 (Direct → Indirect)",
    "title": "Narration — Set 43: Debate Judge and Speaker",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Where did you gather these urban climate statistics?\" asked the judge. \"I cited the latest national environmental survey, madam.\" replied Taslima. \"Did you rehearse your rebuttal with your teammates?\" \"Yes, madam, we debated both sides for three weeks.\" said Taslima. \"Never lose your calm tone even under sharp cross-questioning.\" said the judge.",
    "modelRewrite": "The judge asked Taslima where she had gathered those urban climate statistics. Taslima respectfully replied that she had cited the latest national environmental survey. The judge then asked her if she had rehearsed her rebuttal with her teammates. Taslima respectfully replied in the affirmative and added that they had debated both sides for three weeks. Finally, the judge advised her never to lose her calm tone even under sharp cross-questioning.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Where did you gather these urban climate statistics?\" asked the judge.",
        "corrected": "The judge asked Taslima where she had gathered those urban climate statistics.",
        "accepted": [
          "The judge asked Taslima where she had gathered those urban climate statistics."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I cited the latest national environmental survey, madam.\" replied Taslima.",
        "corrected": "Taslima respectfully replied that she had cited the latest national environmental survey.",
        "accepted": [
          "Taslima respectfully replied that she had cited the latest national environmental survey."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Did you rehearse your rebuttal with your teammates?\"",
        "corrected": "The judge asked her if she had rehearsed her rebuttal with her teammates.",
        "accepted": [
          "The judge asked her if she had rehearsed her rebuttal with her teammates.",
          "The judge then asked her if she had rehearsed her rebuttal with her teammates."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, madam, we debated both sides for three weeks.\" said Taslima.",
        "corrected": "Taslima respectfully replied in the affirmative and added that they had debated both sides for three weeks.",
        "accepted": [
          "Taslima respectfully replied in the affirmative and added that they had debated both sides for three weeks."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Never lose your calm tone even under sharp cross-questioning.\" said the judge.",
        "corrected": "The judge advised her never to lose her calm tone even under sharp cross-questioning.",
        "accepted": [
          "The judge advised her never to lose her calm tone even under sharp cross-questioning."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar44",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 44 (Direct → Indirect)",
    "title": "Narration — Set 44: Veterinarian and Student With a Stray Puppy",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Where did you find this injured puppy today?\" asked the vet. \"I found it shivering beside our college gate this morning.\" replied Noman. \"Has it drunk any clean water yet?\" \"Yes, doctor, it drank a whole bowl eagerly.\" said Noman. \"Keep the wound dry and bring it back next Monday.\" said the vet.",
    "modelRewrite": "The vet asked Noman where he had found that injured puppy that day. Noman replied that he had found it shivering beside their college gate that morning. The vet then asked him if it had drunk any clean water yet. Noman respectfully replied in the affirmative and added that it had drunk a whole bowl eagerly. Finally, the vet advised him to keep the wound dry and bring it back the following Monday.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Where did you find this injured puppy today?\" asked the vet.",
        "corrected": "The vet asked Noman where he had found that injured puppy that day.",
        "accepted": [
          "The vet asked Noman where he had found that injured puppy that day."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I found it shivering beside our college gate this morning.\" replied Noman.",
        "corrected": "Noman replied that he had found it shivering beside their college gate that morning.",
        "accepted": [
          "Noman replied that he had found it shivering beside their college gate that morning."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Has it drunk any clean water yet?\"",
        "corrected": "The vet asked him if it had drunk any clean water yet.",
        "accepted": [
          "The vet asked him if it had drunk any clean water yet.",
          "The vet then asked him if it had drunk any clean water yet."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, doctor, it drank a whole bowl eagerly.\" said Noman.",
        "corrected": "Noman respectfully replied in the affirmative and added that it had drunk a whole bowl eagerly.",
        "accepted": [
          "Noman respectfully replied in the affirmative and added that it had drunk a whole bowl eagerly."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Keep the wound dry and bring it back next Monday.\" said the vet.",
        "corrected": "The vet advised him to keep the wound dry and bring it back the following Monday.",
        "accepted": [
          "The vet advised him to keep the wound dry and bring it back the following Monday."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar45",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 45 (Direct → Indirect)",
    "title": "Narration — Set 45: Librarian and Researcher on Old Newspapers",
    "instruction": "Change the narrative style by using indirect speeches.",
    "direction": "Direct → Indirect",
    "sourcePassage": "\"Which year's archive are you searching for now?\" asked the librarian. \"I need the February 1952 edition of the daily paper.\" replied Mr. Azad. \"Have you worn cotton gloves before handling fragile pages?\" \"Yes, madam, I always handle archival sheets carefully.\" said Mr. Azad. \"Please return the bound volume before the reading room closes.\" said the librarian.",
    "modelRewrite": "The librarian asked Mr. Azad which year's archive he was searching for then. Mr. Azad replied that he needed the February 1952 edition of the daily paper. The librarian then asked him if he had worn cotton gloves before handling fragile pages. Mr. Azad respectfully replied in the affirmative and added that he always handled archival sheets carefully. Finally, the librarian requested him to return the bound volume before the reading room closed.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "\"Which year's archive are you searching for now?\" asked the librarian.",
        "corrected": "The librarian asked Mr. Azad which year's archive he was searching for then.",
        "accepted": [
          "The librarian asked Mr. Azad which year's archive he was searching for then."
        ],
        "ruleRef": "Interrogative + Tense/Adverb Backshift",
        "exp": "প্রশ্নবোধক বাক্যে asked বসে এবং Tense ও সময়বাচক শব্দ (today→that day / now→then) পরিবর্তিত হয়।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "\"I need the February 1952 edition of the daily paper.\" replied Mr. Azad.",
        "corrected": "Mr. Azad replied that he needed the February 1952 edition of the daily paper.",
        "accepted": [
          "Mr. Azad replied that he needed the February 1952 edition of the daily paper."
        ],
        "ruleRef": "Assertive Backshift",
        "exp": "Assertive বাক্যে replied that বসে এবং Tense এক ধাপ অতীতে যায়।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "\"Have you worn cotton gloves before handling fragile pages?\"",
        "corrected": "The librarian asked him if he had worn cotton gloves before handling fragile pages.",
        "accepted": [
          "The librarian asked him if he had worn cotton gloves before handling fragile pages.",
          "The librarian then asked him if he had worn cotton gloves before handling fragile pages."
        ],
        "ruleRef": "Yes/No Question → if/whether",
        "exp": "Yes/No প্রশ্নে if/whether বসে এবং Subject verb-এর আগে আসে।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "\"Yes, madam, I always handle archival sheets carefully.\" said Mr. Azad.",
        "corrected": "Mr. Azad respectfully replied in the affirmative and added that he always handled archival sheets carefully.",
        "accepted": [
          "Mr. Azad respectfully replied in the affirmative and added that he always handled archival sheets carefully."
        ],
        "ruleRef": "Yes/No Reply + Backshift",
        "exp": "'Yes/No' থাকলে 'replied in the affirmative/negative' এবং 'sir/madam' থাকলে 'respectfully' বসে।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "\"Please return the bound volume before the reading room closes.\" said the librarian.",
        "corrected": "The librarian requested him to return the bound volume before the reading room closed.",
        "accepted": [
          "The librarian requested him to return the bound volume before the reading room closed."
        ],
        "ruleRef": "Imperative → advised/told/requested + to + V1",
        "exp": "Imperative বাক্যে ভাব অনুযায়ী advised/told/requested/ordered + Obj + to + V1 বসে।"
      }
    ]
  },
  {
    "id": "nar46",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 46 (Indirect → Direct)",
    "title": "Narration — Set 46: Teacher and Student on Board Prep",
    "instruction": "Change the narrative style by using direct speeches.",
    "direction": "Indirect → Direct",
    "sourcePassage": "The teacher asked Rashed if he had finished his grammar revision that day. Rashed respectfully replied in the affirmative and added that he had practiced three sets the previous night. The teacher asked him which topic he found hardest. Rashed replied that passage narration still confused him slightly. The teacher advised him to practice five dialogues every week.",
    "modelRewrite": "\"Have you finished your grammar revision today?\" asked the teacher. \"Yes, sir, I practiced three sets last night,\" replied Rashed. \"Which topic do you find hardest?\" asked the teacher. \"Passage narration still confuses me slightly,\" replied Rashed. \"Practice five dialogues every week,\" advised the teacher.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "The teacher asked Rashed if he had finished his grammar revision that day.",
        "corrected": "\"Have you finished your grammar revision today?\" asked the teacher.",
        "accepted": [
          "\"Have you finished your grammar revision today?\" asked the teacher.",
          "The teacher said to Rashed, \"Have you finished your grammar revision today?\""
        ],
        "ruleRef": "Indirect → Direct (Yes/No + that day → today)",
        "exp": "if + Past Perfect → Direct-এ Present Perfect প্রশ্ন এবং that day → today।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Rashed respectfully replied in the affirmative and added that he had practiced three sets the previous night.",
        "corrected": "\"Yes, sir, I practiced three sets last night,\" replied Rashed.",
        "accepted": [
          "\"Yes, sir, I practiced three sets last night,\" replied Rashed.",
          "Rashed said, \"Yes, sir, I practiced three sets last night.\""
        ],
        "ruleRef": "respectfully + affirmative → Yes, sir",
        "exp": "replied in the affirmative → 'Yes', respectfully → 'sir', the previous night → 'last night'।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "The teacher asked him which topic he found hardest.",
        "corrected": "\"Which topic do you find hardest?\" asked the teacher.",
        "accepted": [
          "\"Which topic do you find hardest?\" asked the teacher.",
          "The teacher asked, \"Which topic do you find hardest?\""
        ],
        "ruleRef": "Indirect Wh → Direct Present Question",
        "exp": "Past 'found' Direct-এ 'do you find' হয়।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "Rashed replied that passage narration still confused him slightly.",
        "corrected": "\"Passage narration still confuses me slightly,\" replied Rashed.",
        "accepted": [
          "\"Passage narration still confuses me slightly,\" replied Rashed.",
          "Rashed said, \"Passage narration still confuses me slightly.\""
        ],
        "ruleRef": "confused → confuses, him → me",
        "exp": "Indirect Past থেকে Direct Present ('confuses me')।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "The teacher advised him to practice five dialogues every week.",
        "corrected": "\"Practice five dialogues every week,\" advised the teacher.",
        "accepted": [
          "\"Practice five dialogues every week,\" advised the teacher.",
          "The teacher said, \"Practice five dialogues every week.\""
        ],
        "ruleRef": "advised ... to → Imperative V1",
        "exp": "'advised + Obj + to + V1' Direct-এ মূল Imperative ('Practice...') হয়।"
      }
    ]
  },
  {
    "id": "nar47",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 47 (Indirect → Direct)",
    "title": "Narration — Set 47: Doctor and Patient on Sleep",
    "instruction": "Change the narrative style by using direct speeches.",
    "direction": "Indirect → Direct",
    "sourcePassage": "The doctor asked Nila why she looked so tired that morning. Nila replied that she had slept only four hours the previous night. The doctor asked her if she used her smartphone in bed. Nila replied in the affirmative and admitted that she scrolled until midnight. The doctor advised her to put her phone away an hour before bedtime.",
    "modelRewrite": "\"Why do you look so tired this morning?\" asked the doctor. \"I slept only four hours last night,\" replied Nila. \"Do you use your smartphone in bed?\" asked the doctor. \"Yes, I scroll until midnight,\" admitted Nila. \"Put your phone away an hour before bedtime,\" advised the doctor.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "The doctor asked Nila why she looked so tired that morning.",
        "corrected": "\"Why do you look so tired this morning?\" asked the doctor.",
        "accepted": [
          "\"Why do you look so tired this morning?\" asked the doctor.",
          "The doctor said to Nila, \"Why do you look so tired this morning?\""
        ],
        "ruleRef": "Indirect Wh → Direct Question",
        "exp": "that morning → this morning, looked → do you look।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Nila replied that she had slept only four hours the previous night.",
        "corrected": "\"I slept only four hours last night,\" replied Nila.",
        "accepted": [
          "\"I slept only four hours last night,\" replied Nila.",
          "Nila said, \"I slept only four hours last night.\""
        ],
        "ruleRef": "had slept → slept, previous night → last night",
        "exp": "Past Perfect → Past Indefinite ('slept')।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "The doctor asked her if she used her smartphone in bed.",
        "corrected": "\"Do you use your smartphone in bed?\" asked the doctor.",
        "accepted": [
          "\"Do you use your smartphone in bed?\" asked the doctor.",
          "The doctor asked, \"Do you use your smartphone in bed?\""
        ],
        "ruleRef": "if + used → Do you use?",
        "exp": "Indirect Past → Direct Present প্রশ্ন।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "Nila replied in the affirmative and admitted that she scrolled until midnight.",
        "corrected": "\"Yes, I scroll until midnight,\" admitted Nila.",
        "accepted": [
          "\"Yes, I scroll until midnight,\" admitted Nila.",
          "\"Yes, I scroll until midnight,\" replied Nila."
        ],
        "ruleRef": "affirmative → Yes",
        "exp": "'replied in the affirmative' → 'Yes'।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "The doctor advised her to put her phone away an hour before bedtime.",
        "corrected": "\"Put your phone away an hour before bedtime,\" advised the doctor.",
        "accepted": [
          "\"Put your phone away an hour before bedtime,\" advised the doctor.",
          "The doctor said, \"Put your phone away an hour before bedtime.\""
        ],
        "ruleRef": "advised to → Imperative",
        "exp": "Direct Imperative: 'Put your phone away...'।"
      }
    ]
  },
  {
    "id": "nar48",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 48 (Indirect → Direct)",
    "title": "Narration — Set 48: Friends Planning a Book Fair Visit",
    "instruction": "Change the narrative style by using direct speeches.",
    "direction": "Indirect → Direct",
    "sourcePassage": "Tariq proposed to Joya that they should visit the Ekushey Book Fair the next afternoon. Joya exclaimed with joy that it was a wonderful plan. She asked him if he wanted to buy any poetry books. Tariq replied in the affirmative and said that he was looking for Jibanananda Das's poems. Joya told him not to be late at the main gate.",
    "modelRewrite": "\"Let us visit the Ekushey Book Fair tomorrow afternoon,\" said Tariq. \"What a wonderful plan!\" exclaimed Joya. \"Do you want to buy any poetry books?\" she asked. \"Yes, I am looking for Jibanananda Das's poems,\" replied Tariq. \"Don't be late at the main gate,\" said Joya.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "Tariq proposed to Joya that they should visit the Ekushey Book Fair the next afternoon.",
        "corrected": "\"Let us visit the Ekushey Book Fair tomorrow afternoon,\" said Tariq.",
        "accepted": [
          "\"Let us visit the Ekushey Book Fair tomorrow afternoon,\" said Tariq.",
          "Tariq said to Joya, \"Let us visit the Ekushey Book Fair tomorrow afternoon.\""
        ],
        "ruleRef": "proposed that they should → Let us",
        "exp": "'proposed that they should' Direct-এ 'Let us' হয়; the next afternoon → tomorrow afternoon।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Joya exclaimed with joy that it was a wonderful plan.",
        "corrected": "\"What a wonderful plan!\" exclaimed Joya.",
        "accepted": [
          "\"What a wonderful plan!\" exclaimed Joya.",
          "Joya said, \"What a wonderful plan!\""
        ],
        "ruleRef": "exclaimed with joy → What a...!",
        "exp": "Exclamatory Direct Speech: 'What a wonderful plan!'।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "She asked him if he wanted to buy any poetry books.",
        "corrected": "\"Do you want to buy any poetry books?\" she asked.",
        "accepted": [
          "\"Do you want to buy any poetry books?\" she asked.",
          "She asked, \"Do you want to buy any poetry books?\""
        ],
        "ruleRef": "if + wanted → Do you want?",
        "exp": "Yes/No Direct প্রশ্ন।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "Tariq replied in the affirmative and said that he was looking for Jibanananda Das's poems.",
        "corrected": "\"Yes, I am looking for Jibanananda Das's poems,\" replied Tariq.",
        "accepted": [
          "\"Yes, I am looking for Jibanananda Das's poems,\" replied Tariq.",
          "Tariq said, \"Yes, I am looking for Jibanananda Das's poems.\""
        ],
        "ruleRef": "was looking → am looking",
        "exp": "Past Continuous → Present Continuous।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "Joya told him not to be late at the main gate.",
        "corrected": "\"Don't be late at the main gate,\" said Joya.",
        "accepted": [
          "\"Don't be late at the main gate,\" said Joya.",
          "Joya said, \"Do not be late at the main gate.\""
        ],
        "ruleRef": "not to → Don't / Do not",
        "exp": "'not to + V1' Direct-এ 'Don't + V1' হয়।"
      }
    ]
  },
  {
    "id": "nar49",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 49 (Indirect → Direct)",
    "title": "Narration — Set 49: Mother and Son on Rainy Morning",
    "instruction": "Change the narrative style by using direct speeches.",
    "direction": "Indirect → Direct",
    "sourcePassage": "The mother asked Sajjad if he had packed his raincoat that morning. Sajjad replied in the negative and said that the sky had looked clear an hour earlier. The mother warned him that monsoon showers arrived without warning. Sajjad thanked his mother and said that he was taking his umbrella then. The mother told him to walk carefully along the wet lane.",
    "modelRewrite": "\"Have you packed your raincoat this morning?\" asked the mother. \"No, the sky looked clear an hour ago,\" replied Sajjad. \"Monsoon showers arrive without warning,\" warned the mother. \"Thank you, mother, I am taking my umbrella now,\" said Sajjad. \"Walk carefully along the wet lane,\" said the mother.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "The mother asked Sajjad if he had packed his raincoat that morning.",
        "corrected": "\"Have you packed your raincoat this morning?\" asked the mother.",
        "accepted": [
          "\"Have you packed your raincoat this morning?\" asked the mother.",
          "The mother said to Sajjad, \"Have you packed your raincoat this morning?\""
        ],
        "ruleRef": "had packed → Have you packed?",
        "exp": "that morning → this morning।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Sajjad replied in the negative and said that the sky had looked clear an hour earlier.",
        "corrected": "\"No, the sky looked clear an hour ago,\" replied Sajjad.",
        "accepted": [
          "\"No, the sky looked clear an hour ago,\" replied Sajjad.",
          "Sajjad said, \"No, the sky looked clear an hour ago.\""
        ],
        "ruleRef": "negative → No, earlier → ago",
        "exp": "'an hour earlier' → 'an hour ago'।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "The mother warned him that monsoon showers arrived without warning.",
        "corrected": "\"Monsoon showers arrive without warning,\" warned the mother.",
        "accepted": [
          "\"Monsoon showers arrive without warning,\" warned the mother.",
          "The mother said, \"Monsoon showers arrive without warning.\""
        ],
        "ruleRef": "arrived → arrive",
        "exp": "সাধারণ সত্য Direct-এ Present Indefinite।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "Sajjad thanked his mother and said that he was taking my umbrella then.",
        "corrected": "\"Thank you, mother, I am taking my umbrella now,\" said Sajjad.",
        "accepted": [
          "\"Thank you, mother, I am taking my umbrella now,\" said Sajjad.",
          "Sajjad said, \"Thank you, mother, I am taking my umbrella now.\""
        ],
        "ruleRef": "thanked → Thank you, then → now",
        "exp": "then → now, was taking → am taking।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "The mother told him to walk carefully along the wet lane.",
        "corrected": "\"Walk carefully along the wet lane,\" said the mother.",
        "accepted": [
          "\"Walk carefully along the wet lane,\" said the mother.",
          "The mother said, \"Walk carefully along the wet lane.\""
        ],
        "ruleRef": "told to → Imperative",
        "exp": "Direct Imperative: 'Walk carefully...'।"
      }
    ]
  },
  {
    "id": "nar50",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 50 (Indirect → Direct)",
    "title": "Narration — Set 50: Librarian and Reader",
    "instruction": "Change the narrative style by using direct speeches.",
    "direction": "Indirect → Direct",
    "sourcePassage": "The librarian wished Tarek good afternoon and asked how she could help him. Tarek respectfully replied that he wanted to renew his physics textbook. The librarian asked him when he had borrowed that book. Tarek replied that he had taken it two weeks earlier. The librarian requested him to sign the renewal register there.",
    "modelRewrite": "\"Good afternoon! How can I help you?\" asked the librarian. \"Madam, I want to renew my physics textbook,\" replied Tarek. \"When did you borrow this book?\" asked the librarian. \"I took it two weeks ago,\" replied Tarek. \"Please sign the renewal register here,\" said the librarian.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "The librarian wished Tarek good afternoon and asked how she could help him.",
        "corrected": "\"Good afternoon! How can I help you?\" asked the librarian.",
        "accepted": [
          "\"Good afternoon! How can I help you?\" asked the librarian.",
          "The librarian said, \"Good afternoon! How can I help you?\""
        ],
        "ruleRef": "wished good afternoon → Good afternoon!",
        "exp": "could → can, him → you।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Tarek respectfully replied that he wanted to renew his physics textbook.",
        "corrected": "\"Madam, I want to renew my physics textbook,\" replied Tarek.",
        "accepted": [
          "\"Madam, I want to renew my physics textbook,\" replied Tarek.",
          "Tarek said, \"Madam, I want to renew my physics textbook.\""
        ],
        "ruleRef": "respectfully → Madam/Sir",
        "exp": "wanted → want।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "The librarian asked him when he had borrowed that book.",
        "corrected": "\"When did you borrow this book?\" asked the librarian.",
        "accepted": [
          "\"When did you borrow this book?\" asked the librarian.",
          "The librarian asked, \"When did you borrow this book?\""
        ],
        "ruleRef": "had borrowed → did you borrow, that → this",
        "exp": "that book → this book।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "Tarek replied that he had taken it two weeks earlier.",
        "corrected": "\"I took it two weeks ago,\" replied Tarek.",
        "accepted": [
          "\"I took it two weeks ago,\" replied Tarek.",
          "Tarek said, \"I took it two weeks ago.\""
        ],
        "ruleRef": "two weeks earlier → two weeks ago",
        "exp": "had taken → took।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "The librarian requested him to sign the renewal register there.",
        "corrected": "\"Please sign the renewal register here,\" said the librarian.",
        "accepted": [
          "\"Please sign the renewal register here,\" said the librarian.",
          "The librarian said, \"Please sign the renewal register here.\""
        ],
        "ruleRef": "requested → Please, there → here",
        "exp": "requested + to → Please + V1, there → here।"
      }
    ]
  },
  {
    "id": "nar51",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 51 (Indirect → Direct)",
    "title": "Narration — Set 51: Coach and Swimmer",
    "instruction": "Change the narrative style by using direct speeches.",
    "direction": "Indirect → Direct",
    "sourcePassage": "The coach asked Rina if she felt confident before the race. Rina replied in the affirmative and said that she had trained every dawn that month. The coach asked her how fast she had finished her last lap. Rina replied that she had broken her own record the previous day. The coach prayed that she might win the gold medal.",
    "modelRewrite": "\"Do you feel confident before the race?\" asked the coach. \"Yes, I have trained every dawn this month,\" replied Rina. \"How fast did you finish your last lap?\" asked the coach. \"I broke my own record yesterday,\" replied Rina. \"May you win the gold medal!\" said the coach.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "The coach asked Rina if she felt confident before the race.",
        "corrected": "\"Do you feel confident before the race?\" asked the coach.",
        "accepted": [
          "\"Do you feel confident before the race?\" asked the coach.",
          "The coach said to Rina, \"Do you feel confident before the race?\""
        ],
        "ruleRef": "if + felt → Do you feel?",
        "exp": "Direct Yes/No প্রশ্ন।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Rina replied in the affirmative and said that she had trained every dawn that month.",
        "corrected": "\"Yes, I have trained every dawn this month,\" replied Rina.",
        "accepted": [
          "\"Yes, I have trained every dawn this month,\" replied Rina.",
          "Rina said, \"Yes, I have trained every dawn this month.\""
        ],
        "ruleRef": "that month → this month",
        "exp": "affirmative → Yes, had trained → have trained।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "The coach asked her how fast she had finished her last lap.",
        "corrected": "\"How fast did you finish your last lap?\" asked the coach.",
        "accepted": [
          "\"How fast did you finish your last lap?\" asked the coach.",
          "The coach asked, \"How fast did you finish your last lap?\""
        ],
        "ruleRef": "had finished → did you finish",
        "exp": "Direct Past প্রশ্ন।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "Rina replied that she had broken her own record the previous day.",
        "corrected": "\"I broke my own record yesterday,\" replied Rina.",
        "accepted": [
          "\"I broke my own record yesterday,\" replied Rina.",
          "Rina said, \"I broke my own record yesterday.\""
        ],
        "ruleRef": "the previous day → yesterday",
        "exp": "had broken → broke।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "The coach prayed that she might win the gold medal.",
        "corrected": "\"May you win the gold medal!\" said the coach.",
        "accepted": [
          "\"May you win the gold medal!\" said the coach.",
          "The coach said, \"May you win the gold medal.\""
        ],
        "ruleRef": "prayed that ... might → May you...!",
        "exp": "Optative Direct: 'May you win...'।"
      }
    ]
  },
  {
    "id": "nar52",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 52 (Indirect → Direct)",
    "title": "Narration — Set 52: Customer and Fruit Seller",
    "instruction": "Change the narrative style by using direct speeches.",
    "direction": "Indirect → Direct",
    "sourcePassage": "The customer asked the seller how much the Rajshahi mangoes cost that day. The seller respectfully replied that they cost one hundred and twenty taka per kilo. The customer asked him if they were completely formalin-free. The seller replied in the affirmative and added that he had brought them straight from his orchard the previous night. The customer told him to weigh two kilos right then.",
    "modelRewrite": "\"How much do the Rajshahi mangoes cost today?\" asked the customer. \"Sir, they cost one hundred and twenty taka per kilo,\" replied the seller. \"Are they completely formalin-free?\" asked the customer. \"Yes, I brought them straight from my orchard last night,\" replied the seller. \"Weigh two kilos right now,\" said the customer.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "The customer asked the seller how much the Rajshahi mangoes cost that day.",
        "corrected": "\"How much do the Rajshahi mangoes cost today?\" asked the customer.",
        "accepted": [
          "\"How much do the Rajshahi mangoes cost today?\" asked the customer.",
          "The customer said, \"How much do the Rajshahi mangoes cost today?\""
        ],
        "ruleRef": "that day → today",
        "exp": "Direct Present প্রশ্ন।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "The seller respectfully replied that they cost one hundred and twenty taka per kilo.",
        "corrected": "\"Sir, they cost one hundred and twenty taka per kilo,\" replied the seller.",
        "accepted": [
          "\"Sir, they cost one hundred and twenty taka per kilo,\" replied the seller.",
          "The seller said, \"Sir, they cost one hundred and twenty taka per kilo.\""
        ],
        "ruleRef": "respectfully → Sir",
        "exp": "Direct Assertive।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "The customer asked him if they were completely formalin-free.",
        "corrected": "\"Are they completely formalin-free?\" asked the customer.",
        "accepted": [
          "\"Are they completely formalin-free?\" asked the customer.",
          "The customer asked, \"Are they completely formalin-free?\""
        ],
        "ruleRef": "if ... were → Are they...?",
        "exp": "Yes/No Direct প্রশ্ন।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "The seller replied in the affirmative and added that he had brought them straight from his orchard the previous night.",
        "corrected": "\"Yes, I brought them straight from my orchard last night,\" replied the seller.",
        "accepted": [
          "\"Yes, I brought them straight from my orchard last night,\" replied the seller.",
          "The seller said, \"Yes, I brought them straight from my orchard last night.\""
        ],
        "ruleRef": "the previous night → last night",
        "exp": "had brought → brought।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "The customer told him to weigh two kilos right then.",
        "corrected": "\"Weigh two kilos right now,\" said the customer.",
        "accepted": [
          "\"Weigh two kilos right now,\" said the customer.",
          "The customer said, \"Weigh two kilos right now.\""
        ],
        "ruleRef": "then → now",
        "exp": "Direct Imperative + now।"
      }
    ]
  },
  {
    "id": "nar53",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 53 (Indirect → Direct)",
    "title": "Narration — Set 53: Friend and Traveler on Train",
    "instruction": "Change the narrative style by using direct speeches.",
    "direction": "Indirect → Direct",
    "sourcePassage": "Arafat asked Sajib where he was traveling that evening. Sajib replied that he was going to Sylhet to visit his grandparents. Arafat exclaimed with wonder that Sylhet looked magical in the rain. Sajib agreed and asked if Arafat had ever seen Ratargul swamp forest. Arafat replied in the negative and requested Sajib to share his photos later.",
    "modelRewrite": "\"Where are you traveling this evening?\" asked Arafat. \"I am going to Sylhet to visit my grandparents,\" replied Sajib. \"How magical Sylhet looks in the rain!\" exclaimed Arafat. \"Have you ever seen Ratargul swamp forest?\" asked Sajib. \"No, please share your photos later,\" replied Arafat.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "Arafat asked Sajib where he was traveling that evening.",
        "corrected": "\"Where are you traveling this evening?\" asked Arafat.",
        "accepted": [
          "\"Where are you traveling this evening?\" asked Arafat.",
          "Arafat said to Sajib, \"Where are you traveling this evening?\""
        ],
        "ruleRef": "that evening → this evening",
        "exp": "was traveling → are you traveling।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Sajib replied that he was going to Sylhet to visit his grandparents.",
        "corrected": "\"I am going to Sylhet to visit my grandparents,\" replied Sajib.",
        "accepted": [
          "\"I am going to Sylhet to visit my grandparents,\" replied Sajib.",
          "Sajib said, \"I am going to Sylhet to visit my grandparents.\""
        ],
        "ruleRef": "was going → am going",
        "exp": "Direct Present Continuous।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "Arafat exclaimed with wonder that Sylhet looked magical in the rain.",
        "corrected": "\"How magical Sylhet looks in the rain!\" exclaimed Arafat.",
        "accepted": [
          "\"How magical Sylhet looks in the rain!\" exclaimed Arafat.",
          "Arafat said, \"How magical Sylhet looks in the rain!\""
        ],
        "ruleRef": "exclaimed with wonder → How...!",
        "exp": "Direct Exclamatory।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "Sajib asked if Arafat had ever seen Ratargul swamp forest.",
        "corrected": "\"Have you ever seen Ratargul swamp forest?\" asked Sajib.",
        "accepted": [
          "\"Have you ever seen Ratargul swamp forest?\" asked Sajib.",
          "Sajib asked, \"Have you ever seen Ratargul swamp forest?\""
        ],
        "ruleRef": "if + had ever seen → Have you ever seen?",
        "exp": "Direct Present Perfect প্রশ্ন।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "Arafat replied in the negative and requested Sajib to share his photos later.",
        "corrected": "\"No, please share your photos later,\" replied Arafat.",
        "accepted": [
          "\"No, please share your photos later,\" replied Arafat.",
          "Arafat said, \"No, please share your photos later.\""
        ],
        "ruleRef": "negative → No, requested → please",
        "exp": "Direct Negative + Imperative।"
      }
    ]
  },
  {
    "id": "nar54",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 54 (Indirect → Direct)",
    "title": "Narration — Set 54: Principal and New Student",
    "instruction": "Change the narrative style by using direct speeches.",
    "direction": "Indirect → Direct",
    "sourcePassage": "The principal welcomed Anik and asked which school he had passed his SSC from. Anik respectfully replied that he had passed from Sylhet Government Pilot High School. The principal asked him what his favorite subject was. Anik replied that he loved physics and mathematics. The principal advised him to stay disciplined and curious throughout college.",
    "modelRewrite": "\"Welcome! Which school did you pass your SSC from?\" asked the principal. \"Sir, I passed from Sylhet Government Pilot High School,\" replied Anik. \"What is your favorite subject?\" asked the principal. \"I love physics and mathematics,\" replied Anik. \"Stay disciplined and curious throughout college,\" advised the principal.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "The principal welcomed Anik and asked which school he had passed his SSC from.",
        "corrected": "\"Welcome! Which school did you pass your SSC from?\" asked the principal.",
        "accepted": [
          "\"Welcome! Which school did you pass your SSC from?\" asked the principal.",
          "The principal said, \"Welcome! Which school did you pass your SSC from?\""
        ],
        "ruleRef": "welcomed → Welcome!, had passed → did you pass",
        "exp": "Direct Past প্রশ্ন।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Anik respectfully replied that he had passed from Sylhet Government Pilot High School.",
        "corrected": "\"Sir, I passed from Sylhet Government Pilot High School,\" replied Anik.",
        "accepted": [
          "\"Sir, I passed from Sylhet Government Pilot High School,\" replied Anik.",
          "Anik said, \"Sir, I passed from Sylhet Government Pilot High School.\""
        ],
        "ruleRef": "respectfully → Sir",
        "exp": "had passed → passed।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "The principal asked him what his favorite subject was.",
        "corrected": "\"What is your favorite subject?\" asked the principal.",
        "accepted": [
          "\"What is your favorite subject?\" asked the principal.",
          "The principal asked, \"What is your favorite subject?\""
        ],
        "ruleRef": "was → is",
        "exp": "Direct Present Wh-প্রশ্ন।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "Anik replied that he loved physics and mathematics.",
        "corrected": "\"I love physics and mathematics,\" replied Anik.",
        "accepted": [
          "\"I love physics and mathematics,\" replied Anik.",
          "Anik said, \"I love physics and mathematics.\""
        ],
        "ruleRef": "loved → love",
        "exp": "Direct Present Indefinite।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "The principal advised him to stay disciplined and curious throughout college.",
        "corrected": "\"Stay disciplined and curious throughout college,\" advised the principal.",
        "accepted": [
          "\"Stay disciplined and curious throughout college,\" advised the principal.",
          "The principal said, \"Stay disciplined and curious throughout college.\""
        ],
        "ruleRef": "advised to → Imperative",
        "exp": "Direct Imperative।"
      }
    ]
  },
  {
    "id": "nar55",
    "topicKey": "narration",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Practice Set 55 (Indirect → Direct)",
    "title": "Narration — Set 55: Mentor and Young Entrepreneur",
    "instruction": "Change the narrative style by using direct speeches.",
    "direction": "Indirect → Direct",
    "sourcePassage": "The mentor asked Rafiq how his small café was doing that month. Rafiq replied cheerfully that students loved his fresh ginger tea. The mentor asked him if he kept daily expense records. Rafiq replied in the affirmative and added that he saved a fixed share every week. The mentor wished that his business might grow steadily.",
    "modelRewrite": "\"How is your small café doing this month?\" asked the mentor. \"Students love my fresh ginger tea,\" replied Rafiq cheerfully. \"Do you keep daily expense records?\" asked the mentor. \"Yes, I save a fixed share every week,\" replied Rafiq. \"May your business grow steadily!\" said the mentor.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 1,
        "original": "The mentor asked Rafiq how his small café was doing that month.",
        "corrected": "\"How is your small café doing this month?\" asked the mentor.",
        "accepted": [
          "\"How is your small café doing this month?\" asked the mentor.",
          "The mentor said to Rafiq, \"How is your small café doing this month?\""
        ],
        "ruleRef": "that month → this month",
        "exp": "was doing → is doing।"
      },
      {
        "key": "2",
        "marks": 1,
        "original": "Rafiq replied cheerfully that students loved his fresh ginger tea.",
        "corrected": "\"Students love my fresh ginger tea,\" replied Rafiq cheerfully.",
        "accepted": [
          "\"Students love my fresh ginger tea,\" replied Rafiq cheerfully.",
          "Rafiq said cheerfully, \"Students love my fresh ginger tea.\""
        ],
        "ruleRef": "loved → love",
        "exp": "Direct Present Indefinite।"
      },
      {
        "key": "3",
        "marks": 1,
        "original": "The mentor asked him if he kept daily expense records.",
        "corrected": "\"Do you keep daily expense records?\" asked the mentor.",
        "accepted": [
          "\"Do you keep daily expense records?\" asked the mentor.",
          "The mentor asked, \"Do you keep daily expense records?\""
        ],
        "ruleRef": "if + kept → Do you keep?",
        "exp": "Direct Yes/No প্রশ্ন।"
      },
      {
        "key": "4",
        "marks": 1,
        "original": "Rafiq replied in the affirmative and added that he saved a fixed share every week.",
        "corrected": "\"Yes, I save a fixed share every week,\" replied Rafiq.",
        "accepted": [
          "\"Yes, I save a fixed share every week,\" replied Rafiq.",
          "Rafiq said, \"Yes, I save a fixed share every week.\""
        ],
        "ruleRef": "affirmative → Yes, saved → save",
        "exp": "Direct Present Indefinite।"
      },
      {
        "key": "5",
        "marks": 1,
        "original": "The mentor wished that his business might grow steadily.",
        "corrected": "\"May your business grow steadily!\" said the mentor.",
        "accepted": [
          "\"May your business grow steadily!\" said the mentor.",
          "The mentor said, \"May your business grow steadily.\""
        ],
        "ruleRef": "wished that ... might → May...!",
        "exp": "Optative Direct: 'May your business grow...'।"
      }
    ]
  }
];
  window.GRAMMAR_BANK = (window.GRAMMAR_BANK || []).concat(NARRATION_EXTRA_SETS);
})();

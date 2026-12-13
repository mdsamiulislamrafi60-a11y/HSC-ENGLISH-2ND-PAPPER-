// HSC 2027 English 2nd Paper — Punctuation & Capitalization Extended Bank (38 Original Sets, 380 Checkpoints)
// Brand: MADE BY ERC-YAN • Author: MD SAMIUL ISLAM
(function () {
  const EXTRA_PUNCTUATION = [
  {
    "id": "punc01",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 1",
    "title": "Morning Dialogue at the Library",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "good morning madam said tanvir can i borrow this physics book yes certainly replied the librarian please show your student id card here it is madam",
    "modelRewrite": "\"Good morning, madam,\" said Tanvir. \"Can I borrow this physics book?\" \"Yes, certainly,\" replied the librarian. \"Please show your student ID card.\" \"Here it is, madam.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "good",
        "corrected": "\"Good",
        "accepted": [
          "\"Good",
          "'Good"
        ],
        "ruleRef": "Quote + Capital Start",
        "exp": "Direct speech-এর শুরুতে quotation mark ও Capital G বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "morning madam",
        "corrected": "morning, madam,\"",
        "accepted": [
          "morning, madam,\"",
          "morning, madam,'"
        ],
        "ruleRef": "Vocative Comma + Quote",
        "exp": "সম্বোধনবাচক শব্দ madam-এর আগে কমা ও শেষে ,\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "tanvir",
        "corrected": "Tanvir.",
        "accepted": [
          "Tanvir."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "ব্যক্তির নাম Tanvir-এ Capital T এবং বাক্য শেষে full stop বসে।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "can i",
        "corrected": "\"Can I",
        "accepted": [
          "\"Can I",
          "'Can I"
        ],
        "ruleRef": "New Quote + Pronoun I",
        "exp": "নতুন উক্তিতে \"Can এবং একক pronoun I সর্বদা Capital হয়।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "book",
        "corrected": "book?\"",
        "accepted": [
          "book?\"",
          "book?'"
        ],
        "ruleRef": "Question Mark in Quote",
        "exp": "প্রশ্নবোধক উক্তির শেষে ?\" বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "yes certainly",
        "corrected": "\"Yes, certainly,\"",
        "accepted": [
          "\"Yes, certainly,\"",
          "'Yes, certainly,'"
        ],
        "ruleRef": "Yes + Comma + Quote",
        "exp": "Yes-এর পর কমা বসে এবং সংলাপ কোটেশনের ভেতরে থাকে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "librarian",
        "corrected": "librarian.",
        "accepted": [
          "librarian."
        ],
        "ruleRef": "Full Stop",
        "exp": "বর্ণনামূলক অংশ শেষে full stop বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "please",
        "corrected": "\"Please",
        "accepted": [
          "\"Please",
          "'Please"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "পরবর্তী উক্তির শুরুতে \"Please বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "id card",
        "corrected": "ID card.\"",
        "accepted": [
          "ID card.\"",
          "ID card.'"
        ],
        "ruleRef": "Acronym + Period + Quote",
        "exp": "ID সংক্ষিপ্ত রূপ Capital হয় এবং শেষে .\" বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "here it is madam",
        "corrected": "\"Here it is, madam.\"",
        "accepted": [
          "\"Here it is, madam.\"",
          "'Here it is, madam.'"
        ],
        "ruleRef": "Quote + Vocative + Period",
        "exp": "নতুন বক্তার উক্তি \"Here দিয়ে শুরু, madam-এর আগে কমা ও শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc02",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 2",
    "title": "At the Doctor's Chamber",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "whats your problem my boy asked dr karim i have been suffering from fever since monday have you taken any medicine no doctor i havent",
    "modelRewrite": "\"What's your problem, my boy?\" asked Dr. Karim. \"I have been suffering from fever since Monday.\" \"Have you taken any medicine?\" \"No, doctor, I haven't.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "whats",
        "corrected": "\"What's",
        "accepted": [
          "\"What's",
          "'What's"
        ],
        "ruleRef": "Quote + Apostrophe",
        "exp": "What is-এর সংক্ষিপ্ত রূপ What's এবং শুরুতে \" বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "problem my boy",
        "corrected": "problem, my boy?\"",
        "accepted": [
          "problem, my boy?\"",
          "problem, my boy?'"
        ],
        "ruleRef": "Vocative + Question Mark",
        "exp": "সম্বোধনের আগে কমা এবং প্রশ্নবোধক উক্তি শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "dr karim",
        "corrected": "Dr. Karim.",
        "accepted": [
          "Dr. Karim."
        ],
        "ruleRef": "Title + Proper Noun + Period",
        "exp": "Dr.-এর পর dot, নামে Capital K ও বাক্য শেষে full stop বসে।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "i have",
        "corrected": "\"I have",
        "accepted": [
          "\"I have",
          "'I have"
        ],
        "ruleRef": "Quote + Capital I",
        "exp": "নতুন উক্তি \"I দিয়ে শুরু হয়।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "monday",
        "corrected": "Monday.\"",
        "accepted": [
          "Monday.\"",
          "Monday.'"
        ],
        "ruleRef": "Day of Week + Period",
        "exp": "সপ্তাহের দিনের নাম Monday Capital হয় ও শেষে .\" বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "have you",
        "corrected": "\"Have you",
        "accepted": [
          "\"Have you",
          "'Have you"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "ডাক্তারের নতুন প্রশ্ন \"Have দিয়ে শুরু হয়।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "medicine",
        "corrected": "medicine?\"",
        "accepted": [
          "medicine?\"",
          "medicine?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "no doctor",
        "corrected": "\"No, doctor,",
        "accepted": [
          "\"No, doctor,",
          "'No, doctor,"
        ],
        "ruleRef": "No + Vocative Commas",
        "exp": "No ও সম্বোধন doctor-কে কমা দিয়ে আলাদা করতে হয়।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "i havent",
        "corrected": "I haven't.\"",
        "accepted": [
          "I haven't.\"",
          "I haven't.'"
        ],
        "ruleRef": "Capital I + Contraction",
        "exp": "একক I Capital এবং have not-এর সংক্ষিপ্ত রূপ haven't.\""
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "havent",
        "corrected": "haven't.\"",
        "accepted": [
          "haven't.\"",
          "haven't.'"
        ],
        "ruleRef": "Apostrophe + Closing Quote",
        "exp": "have not-এর সংক্ষিপ্ত রূপে apostrophe এবং উক্তি শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc03",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 3",
    "title": "Buying Notebooks at a Bookshop",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "do you have graph papers uncle asked rina yes dear how many packets do you need give me three packets please how much do they cost",
    "modelRewrite": "\"Do you have graph papers, uncle?\" asked Rina. \"Yes, dear, how many packets do you need?\" \"Give me three packets, please.\" \"How much do they cost?\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "do you",
        "corrected": "\"Do you",
        "accepted": [
          "\"Do you",
          "'Do you"
        ],
        "ruleRef": "Quote + Capital Start",
        "exp": "Direct speech শুরুতে \"Do বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "papers uncle",
        "corrected": "papers, uncle?\"",
        "accepted": [
          "papers, uncle?\"",
          "papers, uncle?'"
        ],
        "ruleRef": "Vocative + Question Mark",
        "exp": "uncle-এর আগে কমা ও প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "rina",
        "corrected": "Rina.",
        "accepted": [
          "Rina."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "ব্যক্তির নাম Rina এবং বাক্য শেষে full stop বসে।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "yes dear",
        "corrected": "\"Yes, dear,",
        "accepted": [
          "\"Yes, dear,",
          "'Yes, dear,"
        ],
        "ruleRef": "Yes + Vocative Comma",
        "exp": "Yes ও dear-এর পর কমা বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "need",
        "corrected": "need?\"",
        "accepted": [
          "need?\"",
          "need?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্নবোধক বাক্য শেষে ?\" বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "give me",
        "corrected": "\"Give me",
        "accepted": [
          "\"Give me",
          "'Give me"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন উক্তি \"Give দিয়ে শুরু হয়।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "packets please",
        "corrected": "packets, please.\"",
        "accepted": [
          "packets, please.\"",
          "packets, please.'"
        ],
        "ruleRef": "Please Comma + Period",
        "exp": "বাক্যের শেষে please থাকলে তার আগে কমা ও শেষে .\" বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "how much",
        "corrected": "\"How much",
        "accepted": [
          "\"How much",
          "'How much"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন প্রশ্ন \"How দিয়ে শুরু হয়।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "cost",
        "corrected": "cost?\"",
        "accepted": [
          "cost?\"",
          "cost?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "graph papers",
        "corrected": "graph papers,",
        "accepted": [
          "graph papers,"
        ],
        "ruleRef": "Vocative Separation",
        "exp": "সম্বোধন আলাদা করতে কমা ব্যবহৃত হয়েছে।"
      }
    ]
  },
  {
    "id": "punc04",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 4",
    "title": "Two Friends Discussing HSC Preparation",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "hello mahin how is your english preparation going asked saiful not bad saiful but i am still nervous about grammar dont worry lets practise together from tomorrow",
    "modelRewrite": "\"Hello, Mahin, how is your English preparation going?\" asked Saiful. \"Not bad, Saiful, but I am still nervous about grammar.\" \"Don't worry! Let's practise together from tomorrow.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "hello mahin",
        "corrected": "\"Hello, Mahin,",
        "accepted": [
          "\"Hello, Mahin,",
          "'Hello, Mahin,"
        ],
        "ruleRef": "Greeting + Proper Noun",
        "exp": "Hello-এর পর কমা ও ব্যক্তির নাম Mahin Capital হয়।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "english",
        "corrected": "English",
        "accepted": [
          "English"
        ],
        "ruleRef": "Language Name Capital",
        "exp": "ভাষার নাম English সর্বদা Capital E দিয়ে শুরু হয়।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "going",
        "corrected": "going?\"",
        "accepted": [
          "going?\"",
          "going?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "saiful",
        "corrected": "Saiful.",
        "accepted": [
          "Saiful."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Saiful Capital S এবং বাক্য শেষে full stop বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "not bad saiful",
        "corrected": "\"Not bad, Saiful,",
        "accepted": [
          "\"Not bad, Saiful,",
          "'Not bad, Saiful,"
        ],
        "ruleRef": "Quote + Vocative",
        "exp": "নতুন উক্তি \"Not এবং Saiful-এর দুই পাশে কমা বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "i am",
        "corrected": "I am",
        "accepted": [
          "I am"
        ],
        "ruleRef": "Pronoun I Capital",
        "exp": "একক pronoun I সর্বদা Capital হয়।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "grammar",
        "corrected": "grammar.\"",
        "accepted": [
          "grammar.\"",
          "grammar.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "dont worry",
        "corrected": "\"Don't worry!",
        "accepted": [
          "\"Don't worry!",
          "'Don't worry!"
        ],
        "ruleRef": "Contraction + Exclamation",
        "exp": "do not -> Don't এবং আশ্বাসসূচক বাক্যে ! বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "lets",
        "corrected": "Let's",
        "accepted": [
          "Let's"
        ],
        "ruleRef": "Contraction Capital",
        "exp": "Let us-এর সংক্ষিপ্ত রূপ Let's।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "tomorrow",
        "corrected": "tomorrow.\"",
        "accepted": [
          "tomorrow.\"",
          "tomorrow.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য ও উক্তি শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc05",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 5",
    "title": "At the Railway Ticket Counter",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "excuse me sir when does the sylhet train leave asked kamal it leaves at 7 30 am replied the clerk can i get two tickets for tomorrow sorry all seats are booked",
    "modelRewrite": "\"Excuse me, sir, when does the Sylhet train leave?\" asked Kamal. \"It leaves at 7:30 a.m.,\" replied the clerk. \"Can I get two tickets for tomorrow?\" \"Sorry, all seats are booked.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "excuse me sir",
        "corrected": "\"Excuse me, sir,",
        "accepted": [
          "\"Excuse me, sir,",
          "'Excuse me, sir,"
        ],
        "ruleRef": "Quote + Vocative",
        "exp": "উক্তি শুরুতে \"Excuse এবং sir-এর উভয় পাশে কমা বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "sylhet",
        "corrected": "Sylhet",
        "accepted": [
          "Sylhet"
        ],
        "ruleRef": "Place Name Capital",
        "exp": "স্থানের নাম Sylhet Capital S দিয়ে শুরু হয়।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "leave",
        "corrected": "leave?\"",
        "accepted": [
          "leave?\"",
          "leave?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "kamal",
        "corrected": "Kamal.",
        "accepted": [
          "Kamal."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Kamal Capital K ও শেষে full stop।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "it leaves",
        "corrected": "\"It leaves",
        "accepted": [
          "\"It leaves",
          "'It leaves"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন উক্তি \"It দিয়ে শুরু হয়।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "7 30 am",
        "corrected": "7:30 a.m.,\"",
        "accepted": [
          "7:30 a.m.,\"",
          "7:30 a.m.,'"
        ],
        "ruleRef": "Time Colon + Quote",
        "exp": "সময় বোঝাতে 7:30 এবং a.m.,\" বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "clerk",
        "corrected": "clerk.",
        "accepted": [
          "clerk."
        ],
        "ruleRef": "Full Stop",
        "exp": "Reporting clause শেষে full stop বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "can i",
        "corrected": "\"Can I",
        "accepted": [
          "\"Can I",
          "'Can I"
        ],
        "ruleRef": "New Quote + Pronoun I",
        "exp": "নতুন প্রশ্নে \"Can এবং Capital I বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "tomorrow",
        "corrected": "tomorrow?\"",
        "accepted": [
          "tomorrow?\"",
          "tomorrow?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "sorry all seats are booked",
        "corrected": "\"Sorry, all seats are booked.\"",
        "accepted": [
          "\"Sorry, all seats are booked.\"",
          "'Sorry, all seats are booked.'"
        ],
        "ruleRef": "Sorry Comma + Period",
        "exp": "Sorry-এর পর কমা ও শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc06",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 6",
    "title": "Mother and Daughter Before College",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "have you packed your umbrella nusrat asked mother why mother the sky looks clear dont trust july weather dear it can rain any moment",
    "modelRewrite": "\"Have you packed your umbrella, Nusrat?\" asked mother. \"Why, mother? The sky looks clear.\" \"Don't trust July weather, dear; it can rain any moment.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "have you",
        "corrected": "\"Have you",
        "accepted": [
          "\"Have you",
          "'Have you"
        ],
        "ruleRef": "Quote + Capital Start",
        "exp": "Direct speech-এর শুরুতে \"Have বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "umbrella nusrat",
        "corrected": "umbrella, Nusrat?\"",
        "accepted": [
          "umbrella, Nusrat?\"",
          "umbrella, Nusrat?'"
        ],
        "ruleRef": "Vocative + Proper Noun + ?",
        "exp": "Nusrat-এর আগে কমা, Capital N ও শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "mother",
        "corrected": "mother.",
        "accepted": [
          "mother."
        ],
        "ruleRef": "Full Stop",
        "exp": "Reporting clause শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "why mother",
        "corrected": "\"Why, mother?",
        "accepted": [
          "\"Why, mother?",
          "'Why, mother?"
        ],
        "ruleRef": "Question + Vocative",
        "exp": "Why-এর পর কমা ও mother-এর পর প্রশ্নবোধক চিহ্ন বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "the sky",
        "corrected": "The sky",
        "accepted": [
          "The sky"
        ],
        "ruleRef": "Sentence Capital",
        "exp": "নতুন বাক্য Capital T দিয়ে শুরু হয়।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "clear",
        "corrected": "clear.\"",
        "accepted": [
          "clear.\"",
          "clear.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "dont",
        "corrected": "\"Don't",
        "accepted": [
          "\"Don't",
          "'Don't"
        ],
        "ruleRef": "Quote + Contraction",
        "exp": "নতুন উক্তি \"Don't দিয়ে শুরু হয়।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "july",
        "corrected": "July",
        "accepted": [
          "July"
        ],
        "ruleRef": "Month Name Capital",
        "exp": "মাসের নাম July সর্বদা Capital J হয়।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "weather dear",
        "corrected": "weather, dear;",
        "accepted": [
          "weather, dear;"
        ],
        "ruleRef": "Vocative + Semicolon",
        "exp": "dear-এর আগে কমা ও দুই যুক্ত বাক্যের মাঝে semicolon বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "moment",
        "corrected": "moment.\"",
        "accepted": [
          "moment.\"",
          "moment.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc07",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 7",
    "title": "A Tourist Asking for Directions",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "pardon me brother could you tell me the way to lalbagh fort asked the tourist go straight and turn left at the next crossing is it far from here no just five minutes walk",
    "modelRewrite": "\"Pardon me, brother, could you tell me the way to Lalbagh Fort?\" asked the tourist. \"Go straight and turn left at the next crossing.\" \"Is it far from here?\" \"No, just five minutes' walk.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "pardon me brother",
        "corrected": "\"Pardon me, brother,",
        "accepted": [
          "\"Pardon me, brother,",
          "'Pardon me, brother,"
        ],
        "ruleRef": "Quote + Vocative",
        "exp": "শুরুতে \"Pardon এবং brother-এর দুই পাশে কমা বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "lalbagh fort",
        "corrected": "Lalbagh Fort?\"",
        "accepted": [
          "Lalbagh Fort?\"",
          "Lalbagh Fort?'"
        ],
        "ruleRef": "Landmark Capital + ?",
        "exp": "ঐতিহাসিক স্থানের নাম Lalbagh Fort Capital হয় ও শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "tourist",
        "corrected": "tourist.",
        "accepted": [
          "tourist."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop বসে।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "go straight",
        "corrected": "\"Go straight",
        "accepted": [
          "\"Go straight",
          "'Go straight"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন উক্তি \"Go দিয়ে শুরু হয়।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "crossing",
        "corrected": "crossing.\"",
        "accepted": [
          "crossing.\"",
          "crossing.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "is it",
        "corrected": "\"Is it",
        "accepted": [
          "\"Is it",
          "'Is it"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন প্রশ্ন \"Is দিয়ে শুরু হয়।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "here",
        "corrected": "here?\"",
        "accepted": [
          "here?\"",
          "here?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "no just",
        "corrected": "\"No, just",
        "accepted": [
          "\"No, just",
          "'No, just"
        ],
        "ruleRef": "Quote + No Comma",
        "exp": "No-এর পর কমা বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "minutes",
        "corrected": "minutes'",
        "accepted": [
          "minutes'"
        ],
        "ruleRef": "Plural Possessive",
        "exp": "Plural noun minutes-এর পর possessive apostrophe বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "walk",
        "corrected": "walk.\"",
        "accepted": [
          "walk.\"",
          "walk.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc08",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 8",
    "title": "Conversation in the Science Lab",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "be careful with that acid bottle arif warned the teacher sorry sir i didnt notice the crack thats alright always wear safety gloves in the lab",
    "modelRewrite": "\"Be careful with that acid bottle, Arif!\" warned the teacher. \"Sorry, sir, I didn't notice the crack.\" \"That's alright. Always wear safety gloves in the lab.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "be careful",
        "corrected": "\"Be careful",
        "accepted": [
          "\"Be careful",
          "'Be careful"
        ],
        "ruleRef": "Quote + Capital Start",
        "exp": "উক্তি শুরুতে \"Be বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "bottle arif",
        "corrected": "bottle, Arif!\"",
        "accepted": [
          "bottle, Arif!\"",
          "bottle, Arif!'"
        ],
        "ruleRef": "Vocative + Exclamation",
        "exp": "সতর্কবার্তায় Arif-এর আগে কমা ও শেষে !\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "teacher",
        "corrected": "teacher.",
        "accepted": [
          "teacher."
        ],
        "ruleRef": "Full Stop",
        "exp": "Reporting clause শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "sorry sir",
        "corrected": "\"Sorry, sir,",
        "accepted": [
          "\"Sorry, sir,",
          "'Sorry, sir,"
        ],
        "ruleRef": "Sorry + Vocative Comma",
        "exp": "Sorry ও sir-এর পর কমা বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "i didnt",
        "corrected": "I didn't",
        "accepted": [
          "I didn't"
        ],
        "ruleRef": "Pronoun I + Contraction",
        "exp": "একক I Capital এবং did not -> didn't।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "crack",
        "corrected": "crack.\"",
        "accepted": [
          "crack.\"",
          "crack.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "thats",
        "corrected": "\"That's",
        "accepted": [
          "\"That's",
          "'That's"
        ],
        "ruleRef": "Quote + Contraction",
        "exp": "That is -> That's এবং শুরুতে \" বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "alright",
        "corrected": "alright.",
        "accepted": [
          "alright."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "always",
        "corrected": "Always",
        "accepted": [
          "Always"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যের প্রথম অক্ষর Capital A হয়।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "lab",
        "corrected": "lab.\"",
        "accepted": [
          "lab.\"",
          "lab.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc09",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 9",
    "title": "The Value of Reading Books",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "books are our best companions they give us knowledge joy and wisdom when we feel lonely a good book cheers us up isnt it true that reading widens our mind indeed it does",
    "modelRewrite": "Books are our best companions. They give us knowledge, joy, and wisdom. When we feel lonely, a good book cheers us up. Isn't it true that reading widens our mind? Indeed, it does!",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "books",
        "corrected": "Books",
        "accepted": [
          "Books"
        ],
        "ruleRef": "Sentence Start Capital",
        "exp": "অনুচ্ছেদের প্রথম শব্দ Capital B দিয়ে শুরু হয়।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "companions",
        "corrected": "companions.",
        "accepted": [
          "companions."
        ],
        "ruleRef": "Full Stop",
        "exp": "প্রথম স্বাধীন বাক্যের শেষে full stop বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "they",
        "corrected": "They",
        "accepted": [
          "They"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যের শুরুতে Capital T বসে।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "knowledge joy",
        "corrected": "knowledge, joy,",
        "accepted": [
          "knowledge, joy,"
        ],
        "ruleRef": "Series Commas",
        "exp": "তালিকার শব্দগুলোর মাঝে কমা বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "wisdom",
        "corrected": "wisdom.",
        "accepted": [
          "wisdom."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "when",
        "corrected": "When",
        "accepted": [
          "When"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্য Capital W দিয়ে শুরু হয়।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "lonely",
        "corrected": "lonely,",
        "accepted": [
          "lonely,"
        ],
        "ruleRef": "Introductory Clause Comma",
        "exp": "Subordinate clause (When...) শেষে কমা বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "isnt",
        "corrected": "Isn't",
        "accepted": [
          "Isn't"
        ],
        "ruleRef": "Contraction + Capital",
        "exp": "Is not-এর সংক্ষিপ্ত রূপ Isn't।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "mind",
        "corrected": "mind?",
        "accepted": [
          "mind?"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্নবোধক বাক্য শেষে ? বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "indeed it does",
        "corrected": "Indeed, it does!",
        "accepted": [
          "Indeed, it does!"
        ],
        "ruleRef": "Introductory Adverb + !",
        "exp": "Indeed-এর পর কমা এবং জোরালো উত্তরে ! বসে।"
      }
    ]
  },
  {
    "id": "punc10",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 10",
    "title": "Bangladesh's River Network",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "bangladesh is a land of rivers the padma the meghna and the jamuna are our major rivers these rivers enrich our soil however pollution is now threatening them shouldnt we save our rivers",
    "modelRewrite": "Bangladesh is a land of rivers. The Padma, the Meghna, and the Jamuna are our major rivers. These rivers enrich our soil; however, pollution is now threatening them. Shouldn't we save our rivers?",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "bangladesh",
        "corrected": "Bangladesh",
        "accepted": [
          "Bangladesh"
        ],
        "ruleRef": "Country Name Capital",
        "exp": "দেশের নাম Bangladesh Capital B হয়।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "rivers the",
        "corrected": "rivers. The",
        "accepted": [
          "rivers. The"
        ],
        "ruleRef": "Full Stop + Capital",
        "exp": "বাক্য শেষে full stop এবং নতুন বাক্যে Capital T বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "padma",
        "corrected": "Padma,",
        "accepted": [
          "Padma,"
        ],
        "ruleRef": "River Name + Comma",
        "exp": "নদীর নাম Padma Capital এবং তালিকার কমা বসে।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "meghna",
        "corrected": "Meghna,",
        "accepted": [
          "Meghna,"
        ],
        "ruleRef": "River Name + Comma",
        "exp": "নদীর নাম Meghna Capital হয়।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "jamuna",
        "corrected": "Jamuna",
        "accepted": [
          "Jamuna"
        ],
        "ruleRef": "River Name Capital",
        "exp": "নদীর নাম Jamuna Capital হয়।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "rivers these",
        "corrected": "rivers. These",
        "accepted": [
          "rivers. These"
        ],
        "ruleRef": "Full Stop + Capital",
        "exp": "বাক্য শেষে পূর্ণচ্ছেদ ও নতুন বাক্যে Capital T।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "soil however",
        "corrected": "soil; however,",
        "accepted": [
          "soil; however,"
        ],
        "ruleRef": "Semicolon + Conjunctive Adverb",
        "exp": "দুই স্বাধীন বাক্যের মাঝে ; however, বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "them",
        "corrected": "them.",
        "accepted": [
          "them."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "shouldnt",
        "corrected": "Shouldn't",
        "accepted": [
          "Shouldn't"
        ],
        "ruleRef": "Contraction + Capital",
        "exp": "Should not -> Shouldn't।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "rivers",
        "corrected": "rivers?",
        "accepted": [
          "rivers?"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ? বসে।"
      }
    ]
  },
  {
    "id": "punc11",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 11",
    "title": "At a Fruit Stall",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "are these mangoes from rajshahi asked farhana yes sister they are sweet and fresh how much is one kilo only ninety taka sister",
    "modelRewrite": "\"Are these mangoes from Rajshahi?\" asked Farhana. \"Yes, sister, they are sweet and fresh.\" \"How much is one kilo?\" \"Only ninety taka, sister.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "are these",
        "corrected": "\"Are these",
        "accepted": [
          "\"Are these",
          "'Are these"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "Direct speech শুরুতে \"Are বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "rajshahi",
        "corrected": "Rajshahi?\"",
        "accepted": [
          "Rajshahi?\"",
          "Rajshahi?'"
        ],
        "ruleRef": "Place Name + Question Mark",
        "exp": "স্থানের নাম Rajshahi Capital ও প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "farhana",
        "corrected": "Farhana.",
        "accepted": [
          "Farhana."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "ব্যক্তির নাম Farhana ও শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "yes sister",
        "corrected": "\"Yes, sister,",
        "accepted": [
          "\"Yes, sister,",
          "'Yes, sister,"
        ],
        "ruleRef": "Yes + Vocative Commas",
        "exp": "Yes ও sister-এর পর কমা বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "fresh",
        "corrected": "fresh.\"",
        "accepted": [
          "fresh.\"",
          "fresh.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "how much",
        "corrected": "\"How much",
        "accepted": [
          "\"How much",
          "'How much"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন প্রশ্ন \"How দিয়ে শুরু হয়।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "kilo",
        "corrected": "kilo?\"",
        "accepted": [
          "kilo?\"",
          "kilo?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "only",
        "corrected": "\"Only",
        "accepted": [
          "\"Only",
          "'Only"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "দোকানদারের উত্তর \"Only দিয়ে শুরু হয়।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "taka sister",
        "corrected": "taka, sister.\"",
        "accepted": [
          "taka, sister.\"",
          "taka, sister.'"
        ],
        "ruleRef": "Vocative Comma + Period",
        "exp": "sister-এর আগে কমা ও শেষে .\" বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "mangoes from",
        "corrected": "mangoes from Rajshahi?\"",
        "accepted": [
          "mangoes from Rajshahi?\"",
          "mangoes from Rajshahi?'"
        ],
        "ruleRef": "Proper Noun Preservation",
        "exp": "জেলা/শহরের নাম সর্বদা Capital হয়।"
      }
    ]
  },
  {
    "id": "punc12",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 12",
    "title": "A Phone Call About a Lost Bag",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "hello is this mr rahman speaking asked the caller yes speaking who are you sir i found your leather bag near dhanmondi lake oh thank god you saved my day",
    "modelRewrite": "\"Hello, is this Mr. Rahman speaking?\" asked the caller. \"Yes, speaking. Who are you?\" \"Sir, I found your leather bag near Dhanmondi Lake.\" \"Oh, thank God! You saved my day.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "hello",
        "corrected": "\"Hello,",
        "accepted": [
          "\"Hello,",
          "'Hello,"
        ],
        "ruleRef": "Greeting Comma",
        "exp": "Hello-এর পর কমা ও শুরুতে \" বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "mr rahman",
        "corrected": "Mr. Rahman",
        "accepted": [
          "Mr. Rahman"
        ],
        "ruleRef": "Title + Proper Noun",
        "exp": "Mr.-এর পর dot ও Rahman Capital হয়।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "speaking",
        "corrected": "speaking?\"",
        "accepted": [
          "speaking?\"",
          "speaking?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "caller",
        "corrected": "caller.",
        "accepted": [
          "caller."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "yes speaking",
        "corrected": "\"Yes, speaking.",
        "accepted": [
          "\"Yes, speaking.",
          "'Yes, speaking."
        ],
        "ruleRef": "Yes Comma + Period",
        "exp": "Yes-এর পর কমা ও speaking-এর পর full stop বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "who are you",
        "corrected": "Who are you?\"",
        "accepted": [
          "Who are you?\"",
          "Who are you?'"
        ],
        "ruleRef": "Capital + Question Mark",
        "exp": "নতুন প্রশ্ন Capital W এবং শেষে ?\" বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "sir i",
        "corrected": "\"Sir, I",
        "accepted": [
          "\"Sir, I",
          "'Sir, I"
        ],
        "ruleRef": "Vocative + Capital I",
        "exp": "Sir-এর পর কমা ও pronoun I Capital হয়।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "dhanmondi lake",
        "corrected": "Dhanmondi Lake.\"",
        "accepted": [
          "Dhanmondi Lake.\"",
          "Dhanmondi Lake.'"
        ],
        "ruleRef": "Place Name + Period",
        "exp": "স্থানের নাম Dhanmondi Lake Capital ও শেষে .\" বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "oh thank god",
        "corrected": "\"Oh, thank God!",
        "accepted": [
          "\"Oh, thank God!",
          "'Oh, thank God!"
        ],
        "ruleRef": "Interjection + Capital God + !",
        "exp": "Oh-এর পর কমা, God Capital এবং আবেগ শেষে ! বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "day",
        "corrected": "day.\"",
        "accepted": [
          "day.\"",
          "day.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc13",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 13",
    "title": "Choosing a Career Path",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "what do you want to be in future nadia asked her father i want to become a software engineer baba thats a wonderful ambition work hard and stay focused",
    "modelRewrite": "\"What do you want to be in future, Nadia?\" asked her father. \"I want to become a software engineer, Baba.\" \"That's a wonderful ambition! Work hard and stay focused.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "what do",
        "corrected": "\"What do",
        "accepted": [
          "\"What do",
          "'What do"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "উক্তি শুরুতে \"What বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "future nadia",
        "corrected": "future, Nadia?\"",
        "accepted": [
          "future, Nadia?\"",
          "future, Nadia?'"
        ],
        "ruleRef": "Vocative + Proper Noun + ?",
        "exp": "Nadia-এর আগে কমা, Capital N ও শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "father",
        "corrected": "father.",
        "accepted": [
          "father."
        ],
        "ruleRef": "Full Stop",
        "exp": "Reporting clause শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "i want",
        "corrected": "\"I want",
        "accepted": [
          "\"I want",
          "'I want"
        ],
        "ruleRef": "Quote + Capital I",
        "exp": "নতুন উক্তি \"I দিয়ে শুরু হয়।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "engineer baba",
        "corrected": "engineer, Baba.\"",
        "accepted": [
          "engineer, Baba.\"",
          "engineer, Baba.'"
        ],
        "ruleRef": "Vocative + Capital + Period",
        "exp": "সম্বোধন Baba-এর আগে কমা, Capital B ও শেষে .\" বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "thats",
        "corrected": "\"That's",
        "accepted": [
          "\"That's",
          "'That's"
        ],
        "ruleRef": "Quote + Contraction",
        "exp": "That is -> That's এবং শুরুতে \" বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "ambition",
        "corrected": "ambition!",
        "accepted": [
          "ambition!"
        ],
        "ruleRef": "Exclamation Mark",
        "exp": "উৎসাহব্যঞ্জক বাক্য শেষে ! বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "work",
        "corrected": "Work",
        "accepted": [
          "Work"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্য Capital W দিয়ে শুরু হয়।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "focused",
        "corrected": "focused.\"",
        "accepted": [
          "focused.\"",
          "focused.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "software engineer",
        "corrected": "software engineer,",
        "accepted": [
          "software engineer,"
        ],
        "ruleRef": "Vocative Comma",
        "exp": "সম্বোধনের পূর্বে কমা বসে।"
      }
    ]
  },
  {
    "id": "punc14",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 14",
    "title": "An Interview with a Football Captain",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "congratulations on winning the trophy sakib said the reporter thank you so much it was a real team effort who played best today everyone gave their hundred percent",
    "modelRewrite": "\"Congratulations on winning the trophy, Sakib!\" said the reporter. \"Thank you so much. It was a real team effort.\" \"Who played best today?\" \"Everyone gave their hundred percent.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "congratulations",
        "corrected": "\"Congratulations",
        "accepted": [
          "\"Congratulations",
          "'Congratulations"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "উক্তি শুরুতে \"Congratulations বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "trophy sakib",
        "corrected": "trophy, Sakib!\"",
        "accepted": [
          "trophy, Sakib!\"",
          "trophy, Sakib!'"
        ],
        "ruleRef": "Vocative + Exclamation",
        "exp": "Sakib-এর আগে কমা, Capital S ও অভিনন্দনে !\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "reporter",
        "corrected": "reporter.",
        "accepted": [
          "reporter."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop বসে।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "thank you",
        "corrected": "\"Thank you",
        "accepted": [
          "\"Thank you",
          "'Thank you"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন উক্তি \"Thank দিয়ে শুরু হয়।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "much it",
        "corrected": "much. It",
        "accepted": [
          "much. It"
        ],
        "ruleRef": "Full Stop + Capital",
        "exp": "বাক্য শেষে full stop ও নতুন বাক্যে Capital I বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "effort",
        "corrected": "effort.\"",
        "accepted": [
          "effort.\"",
          "effort.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "who played",
        "corrected": "\"Who played",
        "accepted": [
          "\"Who played",
          "'Who played"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন প্রশ্ন \"Who দিয়ে শুরু হয়।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "today",
        "corrected": "today?\"",
        "accepted": [
          "today?\"",
          "today?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "everyone",
        "corrected": "\"Everyone",
        "accepted": [
          "\"Everyone",
          "'Everyone"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "উত্তর শুরুতে \"Everyone বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "percent",
        "corrected": "percent.\"",
        "accepted": [
          "percent.\"",
          "percent.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc15",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 15",
    "title": "The Importance of Time Management",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "time once lost is lost forever students who value time succeed in life on the other hand lazy people suffer later therefore make a daily routine follow it strictly and never waste a minute",
    "modelRewrite": "Time once lost is lost forever. Students who value time succeed in life. On the other hand, lazy people suffer later. Therefore, make a daily routine, follow it strictly, and never waste a minute.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "time",
        "corrected": "Time",
        "accepted": [
          "Time"
        ],
        "ruleRef": "Paragraph Start Capital",
        "exp": "অনুচ্ছেদের প্রথম শব্দ Capital T দিয়ে শুরু হয়।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "forever",
        "corrected": "forever.",
        "accepted": [
          "forever."
        ],
        "ruleRef": "Full Stop",
        "exp": "প্রথম বাক্য শেষে full stop।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "students",
        "corrected": "Students",
        "accepted": [
          "Students"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যে Capital S বসে।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "life",
        "corrected": "life.",
        "accepted": [
          "life."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "on the other hand",
        "corrected": "On the other hand,",
        "accepted": [
          "On the other hand,"
        ],
        "ruleRef": "Transitional Phrase Comma",
        "exp": "বাক্যের শুরুতে transitional phrase-এর পর কমা বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "later",
        "corrected": "later.",
        "accepted": [
          "later."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "therefore",
        "corrected": "Therefore,",
        "accepted": [
          "Therefore,"
        ],
        "ruleRef": "Conjunctive Adverb Comma",
        "exp": "Therefore-এর পর কমা বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "routine",
        "corrected": "routine,",
        "accepted": [
          "routine,"
        ],
        "ruleRef": "Series Comma 1",
        "exp": "তিনটি নির্দেশের প্রথমটির পর কমা বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "strictly",
        "corrected": "strictly,",
        "accepted": [
          "strictly,"
        ],
        "ruleRef": "Series Comma 2",
        "exp": "and-এর আগে কমা বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "minute",
        "corrected": "minute.",
        "accepted": [
          "minute."
        ],
        "ruleRef": "Final Period",
        "exp": "অনুচ্ছেদ শেষে full stop বসে।"
      }
    ]
  },
  {
    "id": "punc16",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 16",
    "title": "Visiting Sundarbans",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "have you ever visited the sundarbans asked hasib yes i went there last december with my cousins what did you see we saw deer monkeys crocodiles and rare birds",
    "modelRewrite": "\"Have you ever visited the Sundarbans?\" asked Hasib. \"Yes, I went there last December with my cousins.\" \"What did you see?\" \"We saw deer, monkeys, crocodiles, and rare birds.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "have you",
        "corrected": "\"Have you",
        "accepted": [
          "\"Have you",
          "'Have you"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "প্রশ্ন শুরুতে \"Have বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "sundarbans",
        "corrected": "Sundarbans?\"",
        "accepted": [
          "Sundarbans?\"",
          "Sundarbans?'"
        ],
        "ruleRef": "Proper Noun + Question Mark",
        "exp": "Sundarbans Capital S ও শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "hasib",
        "corrected": "Hasib.",
        "accepted": [
          "Hasib."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Hasib Capital H ও শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "yes i",
        "corrected": "\"Yes, I",
        "accepted": [
          "\"Yes, I",
          "'Yes, I"
        ],
        "ruleRef": "Yes Comma + Capital I",
        "exp": "Yes-এর পর কমা ও একক I Capital হয়।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "december",
        "corrected": "December",
        "accepted": [
          "December"
        ],
        "ruleRef": "Month Capital",
        "exp": "মাসের নাম December Capital D হয়।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "cousins",
        "corrected": "cousins.\"",
        "accepted": [
          "cousins.\"",
          "cousins.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "what did",
        "corrected": "\"What did",
        "accepted": [
          "\"What did",
          "'What did"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন প্রশ্ন \"What দিয়ে শুরু হয়।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "see",
        "corrected": "see?\"",
        "accepted": [
          "see?\"",
          "see?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "we saw deer monkeys",
        "corrected": "\"We saw deer, monkeys,",
        "accepted": [
          "\"We saw deer, monkeys,",
          "'We saw deer, monkeys,"
        ],
        "ruleRef": "Quote + List Commas",
        "exp": "নতুন উক্তি \"We এবং তালিকায় কমা বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "crocodiles and rare birds",
        "corrected": "crocodiles, and rare birds.\"",
        "accepted": [
          "crocodiles, and rare birds.\"",
          "crocodiles, and rare birds.'"
        ],
        "ruleRef": "Series Comma + Period",
        "exp": "তালিকার কমা ও শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc17",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 17",
    "title": "At the Bank Counter",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "good afternoon sir how may i help you asked the officer i want to open a student savings account please fill out this form and attach two photos thank you sir",
    "modelRewrite": "\"Good afternoon, sir. How may I help you?\" asked the officer. \"I want to open a student savings account.\" \"Please fill out this form and attach two photos.\" \"Thank you, sir.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "good",
        "corrected": "\"Good",
        "accepted": [
          "\"Good",
          "'Good"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "উক্তি শুরুতে \"Good বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "afternoon sir",
        "corrected": "afternoon, sir.",
        "accepted": [
          "afternoon, sir."
        ],
        "ruleRef": "Vocative + Period",
        "exp": "sir-এর আগে কমা ও অভিবাদন শেষে full stop।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "how may i",
        "corrected": "How may I",
        "accepted": [
          "How may I"
        ],
        "ruleRef": "Capital H + Pronoun I",
        "exp": "নতুন প্রশ্নে Capital H ও একক I Capital।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "you",
        "corrected": "you?\"",
        "accepted": [
          "you?\"",
          "you?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "officer",
        "corrected": "officer.",
        "accepted": [
          "officer."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "i want",
        "corrected": "\"I want",
        "accepted": [
          "\"I want",
          "'I want"
        ],
        "ruleRef": "Quote + Capital I",
        "exp": "নতুন উক্তি \"I দিয়ে শুরু।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "account",
        "corrected": "account.\"",
        "accepted": [
          "account.\"",
          "account.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "please",
        "corrected": "\"Please",
        "accepted": [
          "\"Please",
          "'Please"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন উক্তি \"Please দিয়ে শুরু।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "photos",
        "corrected": "photos.\"",
        "accepted": [
          "photos.\"",
          "photos.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "thank you sir",
        "corrected": "\"Thank you, sir.\"",
        "accepted": [
          "\"Thank you, sir.\"",
          "'Thank you, sir.'"
        ],
        "ruleRef": "Quote + Vocative + Period",
        "exp": "উক্তি শুরুতে \"Thank, sir-এর আগে কমা ও শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc18",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 18",
    "title": "A Rainy Day Adventure",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "look at those dark clouds exclaimed rafi we will get drenched if we dont hurry up dont worry we can wait under the banyan tree what a great idea",
    "modelRewrite": "\"Look at those dark clouds!\" exclaimed Rafi. \"We will get drenched if we don't hurry up.\" \"Don't worry; we can wait under the banyan tree.\" \"What a great idea!\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "look",
        "corrected": "\"Look",
        "accepted": [
          "\"Look",
          "'Look"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "উক্তি শুরুতে \"Look বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "clouds",
        "corrected": "clouds!\"",
        "accepted": [
          "clouds!\"",
          "clouds!'"
        ],
        "ruleRef": "Exclamation Mark",
        "exp": "exclaimed থাকায় !\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "rafi",
        "corrected": "Rafi.",
        "accepted": [
          "Rafi."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Rafi Capital R ও শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "we will",
        "corrected": "\"We will",
        "accepted": [
          "\"We will",
          "'We will"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন উক্তি \"We দিয়ে শুরু।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "dont",
        "corrected": "don't",
        "accepted": [
          "don't"
        ],
        "ruleRef": "Contraction Apostrophe",
        "exp": "do not -> don't।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "up",
        "corrected": "up.\"",
        "accepted": [
          "up.\"",
          "up.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "dont worry",
        "corrected": "\"Don't worry;",
        "accepted": [
          "\"Don't worry;",
          "'Don't worry;"
        ],
        "ruleRef": "Quote + Contraction + Semicolon",
        "exp": "নতুন উক্তি \"Don't এবং দুই clause-এর মাঝে semicolon।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "tree",
        "corrected": "tree.\"",
        "accepted": [
          "tree.\"",
          "tree.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "what",
        "corrected": "\"What",
        "accepted": [
          "\"What",
          "'What"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "বিস্ময়সূচক উক্তি \"What দিয়ে শুরু।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "idea",
        "corrected": "idea!\"",
        "accepted": [
          "idea!\"",
          "idea!'"
        ],
        "ruleRef": "Exclamation Mark",
        "exp": "বিস্ময়সূচক বাক্য শেষে !\" বসে।"
      }
    ]
  },
  {
    "id": "punc19",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 19",
    "title": "Parent–Teacher Meeting",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "how is my son doing in mathematics mrs sultana asked mr alam he is bright mr alam but he needs more regular practice thank you for telling me i will monitor his study",
    "modelRewrite": "\"How is my son doing in mathematics, Mrs. Sultana?\" asked Mr. Alam. \"He is bright, Mr. Alam, but he needs more regular practice.\" \"Thank you for telling me. I will monitor his study.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "how is",
        "corrected": "\"How is",
        "accepted": [
          "\"How is",
          "'How is"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "প্রশ্ন শুরুতে \"How বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "mrs sultana",
        "corrected": "Mrs. Sultana?\"",
        "accepted": [
          "Mrs. Sultana?\"",
          "Mrs. Sultana?'"
        ],
        "ruleRef": "Title + Proper Noun + ?",
        "exp": "Mrs.-এর পর dot, Sultana Capital ও শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "mr alam",
        "corrected": "Mr. Alam.",
        "accepted": [
          "Mr. Alam."
        ],
        "ruleRef": "Title + Proper Noun + Period",
        "exp": "Mr.-এর পর dot, Alam Capital ও শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "he is",
        "corrected": "\"He is",
        "accepted": [
          "\"He is",
          "'He is"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন উক্তি \"He দিয়ে শুরু।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "bright mr alam",
        "corrected": "bright, Mr. Alam,",
        "accepted": [
          "bright, Mr. Alam,"
        ],
        "ruleRef": "Vocative Commas + Title",
        "exp": "সম্বোধন Mr. Alam-এর দুই পাশে কমা বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "practice",
        "corrected": "practice.\"",
        "accepted": [
          "practice.\"",
          "practice.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "thank you",
        "corrected": "\"Thank you",
        "accepted": [
          "\"Thank you",
          "'Thank you"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন উক্তি \"Thank দিয়ে শুরু।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "me i",
        "corrected": "me. I",
        "accepted": [
          "me. I"
        ],
        "ruleRef": "Period + Capital I",
        "exp": "বাক্য শেষে full stop এবং নতুন বাক্যে Capital I।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "study",
        "corrected": "study.\"",
        "accepted": [
          "study.\"",
          "study.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "mathematics",
        "corrected": "mathematics,",
        "accepted": [
          "mathematics,"
        ],
        "ruleRef": "Vocative Comma",
        "exp": "সম্বোধনের আগে কমা বসে।"
      }
    ]
  },
  {
    "id": "punc20",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 20",
    "title": "Tree Plantation Campaign",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "trees are essential for our survival they absorb carbon dioxide and release oxygen besides they give us fruits shade and timber alas people are cutting down trees recklessly let us plant more trees today",
    "modelRewrite": "Trees are essential for our survival. They absorb carbon dioxide and release oxygen. Besides, they give us fruits, shade, and timber. Alas! People are cutting down trees recklessly. Let us plant more trees today.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "trees",
        "corrected": "Trees",
        "accepted": [
          "Trees"
        ],
        "ruleRef": "Paragraph Start Capital",
        "exp": "প্রথম শব্দ Capital T।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "survival",
        "corrected": "survival.",
        "accepted": [
          "survival."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "they",
        "corrected": "They",
        "accepted": [
          "They"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যে Capital T।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "oxygen",
        "corrected": "oxygen.",
        "accepted": [
          "oxygen."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "besides",
        "corrected": "Besides,",
        "accepted": [
          "Besides,"
        ],
        "ruleRef": "Connector + Comma",
        "exp": "বাক্যের শুরুতে Besides-এর পর কমা বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "fruits shade",
        "corrected": "fruits, shade,",
        "accepted": [
          "fruits, shade,"
        ],
        "ruleRef": "Series Commas",
        "exp": "তালিকার শব্দগুলোর মাঝে কমা বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "timber",
        "corrected": "timber.",
        "accepted": [
          "timber."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "alas",
        "corrected": "Alas!",
        "accepted": [
          "Alas!"
        ],
        "ruleRef": "Interjection + Exclamation",
        "exp": "দুঃখবোধক Alas-এর পর ! বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "people",
        "corrected": "People",
        "accepted": [
          "People"
        ],
        "ruleRef": "Capital After Exclamation",
        "exp": "!-এর পর নতুন বাক্যে Capital P বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "recklessly let",
        "corrected": "recklessly. Let",
        "accepted": [
          "recklessly. Let"
        ],
        "ruleRef": "Period + Capital",
        "exp": "বাক্য শেষে full stop ও নতুন বাক্যে Capital L।"
      }
    ]
  },
  {
    "id": "punc21",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 21",
    "title": "Ordering Food at a Restaurant",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "are you ready to order sir asked the waiter yes please bring us chicken biryani dal and salad would you like any drinks two glasses of lemon juice please",
    "modelRewrite": "\"Are you ready to order, sir?\" asked the waiter. \"Yes, please bring us chicken biryani, dal, and salad.\" \"Would you like any drinks?\" \"Two glasses of lemon juice, please.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "are you",
        "corrected": "\"Are you",
        "accepted": [
          "\"Are you",
          "'Are you"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "প্রশ্ন শুরুতে \"Are বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "order sir",
        "corrected": "order, sir?\"",
        "accepted": [
          "order, sir?\"",
          "order, sir?'"
        ],
        "ruleRef": "Vocative + Question Mark",
        "exp": "sir-এর আগে কমা ও শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "waiter",
        "corrected": "waiter.",
        "accepted": [
          "waiter."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "yes please",
        "corrected": "\"Yes, please",
        "accepted": [
          "\"Yes, please",
          "'Yes, please"
        ],
        "ruleRef": "Yes Comma",
        "exp": "Yes-এর পর কমা বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "biryani dal",
        "corrected": "biryani, dal,",
        "accepted": [
          "biryani, dal,"
        ],
        "ruleRef": "Series Commas",
        "exp": "খাবারের তালিকায় কমা বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "salad",
        "corrected": "salad.\"",
        "accepted": [
          "salad.\"",
          "salad.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "would you",
        "corrected": "\"Would you",
        "accepted": [
          "\"Would you",
          "'Would you"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন প্রশ্ন \"Would দিয়ে শুরু।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "drinks",
        "corrected": "drinks?\"",
        "accepted": [
          "drinks?\"",
          "drinks?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "two",
        "corrected": "\"Two",
        "accepted": [
          "\"Two",
          "'Two"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "উত্তর \"Two দিয়ে শুরু।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "juice please",
        "corrected": "juice, please.\"",
        "accepted": [
          "juice, please.\"",
          "juice, please.'"
        ],
        "ruleRef": "Please Comma + Period",
        "exp": "please-এর আগে কমা ও শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc22",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 22",
    "title": "Borrowing Notes Before an Exam",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "farid could you lend me your chemistry notebook for tonight asked imran sure imran take it but please return it by 8 00 am tomorrow i promise i wont be late",
    "modelRewrite": "\"Farid, could you lend me your chemistry notebook for tonight?\" asked Imran. \"Sure, Imran, take it, but please return it by 8:00 a.m. tomorrow.\" \"I promise I won't be late.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "farid",
        "corrected": "\"Farid,",
        "accepted": [
          "\"Farid,",
          "'Farid,"
        ],
        "ruleRef": "Quote + Vocative Comma",
        "exp": "শুরুতে \"Farid-এর পর কমা বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "tonight",
        "corrected": "tonight?\"",
        "accepted": [
          "tonight?\"",
          "tonight?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "imran",
        "corrected": "Imran.",
        "accepted": [
          "Imran."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Imran Capital I ও শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "sure imran",
        "corrected": "\"Sure, Imran,",
        "accepted": [
          "\"Sure, Imran,",
          "'Sure, Imran,"
        ],
        "ruleRef": "Sure + Vocative Commas",
        "exp": "Sure ও Imran-এর পর কমা বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "it but",
        "corrected": "it, but",
        "accepted": [
          "it, but"
        ],
        "ruleRef": "Compound Comma",
        "exp": "but-এর আগে কমা বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "8 00 am",
        "corrected": "8:00 a.m.",
        "accepted": [
          "8:00 a.m."
        ],
        "ruleRef": "Time Colon + Abbreviation",
        "exp": "সময়ে colon (8:00) ও a.m. বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "tomorrow",
        "corrected": "tomorrow.\"",
        "accepted": [
          "tomorrow.\"",
          "tomorrow.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "i promise",
        "corrected": "\"I promise",
        "accepted": [
          "\"I promise",
          "'I promise"
        ],
        "ruleRef": "Quote + Capital I",
        "exp": "নতুন উক্তি \"I দিয়ে শুরু।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "i wont",
        "corrected": "I won't",
        "accepted": [
          "I won't"
        ],
        "ruleRef": "Capital I + Contraction",
        "exp": "একক I Capital এবং will not -> won't।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "late",
        "corrected": "late.\"",
        "accepted": [
          "late.\"",
          "late.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc23",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 23",
    "title": "Digital Literacy in Modern Bangladesh",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "modern education depends heavily on technology students use computers smartphones and the internet to learn faster however excessive screen time harms their eyesight therefore balanced use is the key",
    "modelRewrite": "Modern education depends heavily on technology. Students use computers, smartphones, and the internet to learn faster. However, excessive screen time harms their eyesight. Therefore, balanced use is the key.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "modern",
        "corrected": "Modern",
        "accepted": [
          "Modern"
        ],
        "ruleRef": "Start Capital",
        "exp": "অনুচ্ছেদের প্রথম শব্দ Capital M।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "technology",
        "corrected": "technology.",
        "accepted": [
          "technology."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "students",
        "corrected": "Students",
        "accepted": [
          "Students"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যে Capital S।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "computers smartphones",
        "corrected": "computers, smartphones,",
        "accepted": [
          "computers, smartphones,"
        ],
        "ruleRef": "Series Commas",
        "exp": "তালিকায় কমা বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "faster",
        "corrected": "faster.",
        "accepted": [
          "faster."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "however",
        "corrected": "However,",
        "accepted": [
          "However,"
        ],
        "ruleRef": "Conjunctive Adverb Comma",
        "exp": "However-এর পর কমা বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "eyesight",
        "corrected": "eyesight.",
        "accepted": [
          "eyesight."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "therefore",
        "corrected": "Therefore,",
        "accepted": [
          "Therefore,"
        ],
        "ruleRef": "Conjunctive Adverb Comma",
        "exp": "Therefore-এর পর কমা বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "key",
        "corrected": "key.",
        "accepted": [
          "key."
        ],
        "ruleRef": "Final Period",
        "exp": "অনুচ্ছেদ শেষে full stop।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "internet",
        "corrected": "internet",
        "accepted": [
          "internet"
        ],
        "ruleRef": "Lowercase Common Noun",
        "exp": "বাক্যের মাঝে সাধারণ শব্দ ছোট হাতের থাকে।"
      }
    ]
  },
  {
    "id": "punc24",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 24",
    "title": "At the Bus Terminal",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "does this bus go to chattogram asked the passenger yes brother get in quickly how long will the journey take around five hours if traffic is normal",
    "modelRewrite": "\"Does this bus go to Chattogram?\" asked the passenger. \"Yes, brother, get in quickly.\" \"How long will the journey take?\" \"Around five hours, if traffic is normal.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "does",
        "corrected": "\"Does",
        "accepted": [
          "\"Does",
          "'Does"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "প্রশ্ন শুরুতে \"Does বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "chattogram",
        "corrected": "Chattogram?\"",
        "accepted": [
          "Chattogram?\"",
          "Chattogram?'"
        ],
        "ruleRef": "City Name + Question Mark",
        "exp": "শহরের নাম Chattogram Capital ও শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "passenger",
        "corrected": "passenger.",
        "accepted": [
          "passenger."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "yes brother",
        "corrected": "\"Yes, brother,",
        "accepted": [
          "\"Yes, brother,",
          "'Yes, brother,"
        ],
        "ruleRef": "Yes + Vocative Commas",
        "exp": "Yes ও brother-এর পর কমা বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "quickly",
        "corrected": "quickly.\"",
        "accepted": [
          "quickly.\"",
          "quickly.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "how long",
        "corrected": "\"How long",
        "accepted": [
          "\"How long",
          "'How long"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন প্রশ্ন \"How দিয়ে শুরু।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "take",
        "corrected": "take?\"",
        "accepted": [
          "take?\"",
          "take?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "around",
        "corrected": "\"Around",
        "accepted": [
          "\"Around",
          "'Around"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "উত্তর \"Around দিয়ে শুরু।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "hours if",
        "corrected": "hours, if",
        "accepted": [
          "hours, if"
        ],
        "ruleRef": "Conditional Clause Comma",
        "exp": "if-clause আলাদা করতে কমা বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "normal",
        "corrected": "normal.\"",
        "accepted": [
          "normal.\"",
          "normal.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc25",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 25",
    "title": "Principal Addressing New Students",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "welcome to our college dear students said the principal remember three golden rules discipline honesty and hard work will you promise to follow them yes sir we will",
    "modelRewrite": "\"Welcome to our college, dear students,\" said the principal. \"Remember three golden rules: discipline, honesty, and hard work. Will you promise to follow them?\" \"Yes, sir, we will!\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "welcome",
        "corrected": "\"Welcome",
        "accepted": [
          "\"Welcome",
          "'Welcome"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "উক্তি শুরুতে \"Welcome বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "college dear students",
        "corrected": "college, dear students,\"",
        "accepted": [
          "college, dear students,\"",
          "college, dear students,'"
        ],
        "ruleRef": "Vocative + Closing Quote",
        "exp": "সম্বোধনের আগে কমা ও শেষে ,\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "principal",
        "corrected": "principal.",
        "accepted": [
          "principal."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "remember",
        "corrected": "\"Remember",
        "accepted": [
          "\"Remember",
          "'Remember"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন উক্তি \"Remember দিয়ে শুরু।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "rules",
        "corrected": "rules:",
        "accepted": [
          "rules:"
        ],
        "ruleRef": "Colon Before List",
        "exp": "তালিকা শুরুর আগে colon (:) বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "discipline honesty",
        "corrected": "discipline, honesty,",
        "accepted": [
          "discipline, honesty,"
        ],
        "ruleRef": "Series Commas",
        "exp": "তালিকার উপাদানগুলোর মাঝে কমা বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "work will",
        "corrected": "work. Will",
        "accepted": [
          "work. Will"
        ],
        "ruleRef": "Period + Capital",
        "exp": "বাক্য শেষে full stop ও নতুন প্রশ্নে Capital W।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "them",
        "corrected": "them?\"",
        "accepted": [
          "them?\"",
          "them?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "yes sir",
        "corrected": "\"Yes, sir,",
        "accepted": [
          "\"Yes, sir,",
          "'Yes, sir,"
        ],
        "ruleRef": "Yes + Vocative Commas",
        "exp": "Yes ও sir-এর পর কমা বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "will",
        "corrected": "will!\"",
        "accepted": [
          "will!\"",
          "will!'"
        ],
        "ruleRef": "Exclamation Mark",
        "exp": "উদ্দীপনামূলক উত্তরে !\" বসে।"
      }
    ]
  },
  {
    "id": "punc26",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 26",
    "title": "A Visit to a Village Fair",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "last friday i visited a village fair in bogura what a colourful sight it was stalls sold clay toys flutes bangles and sweetmeats my younger sister bought a wooden doll wasnt it a joyful day",
    "modelRewrite": "Last Friday, I visited a village fair in Bogura. What a colourful sight it was! Stalls sold clay toys, flutes, bangles, and sweetmeats. My younger sister bought a wooden doll. Wasn't it a joyful day?",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "last friday",
        "corrected": "Last Friday,",
        "accepted": [
          "Last Friday,"
        ],
        "ruleRef": "Capital + Day + Comma",
        "exp": "বাক্যের শুরুতে Last, দিনের নাম Friday ও কমা বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "i visited",
        "corrected": "I visited",
        "accepted": [
          "I visited"
        ],
        "ruleRef": "Pronoun I Capital",
        "exp": "একক pronoun I সর্বদা Capital।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "bogura",
        "corrected": "Bogura.",
        "accepted": [
          "Bogura."
        ],
        "ruleRef": "District Name + Period",
        "exp": "জেলার নাম Bogura Capital ও শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "what",
        "corrected": "What",
        "accepted": [
          "What"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "বিস্ময়সূচক বাক্য Capital W দিয়ে শুরু।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "was",
        "corrected": "was!",
        "accepted": [
          "was!"
        ],
        "ruleRef": "Exclamation Mark",
        "exp": "বিস্ময়সূচক বাক্য শেষে ! বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "stalls",
        "corrected": "Stalls",
        "accepted": [
          "Stalls"
        ],
        "ruleRef": "Capital After Exclamation",
        "exp": "নতুন বাক্যে Capital S।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "toys flutes bangles",
        "corrected": "toys, flutes, bangles,",
        "accepted": [
          "toys, flutes, bangles,"
        ],
        "ruleRef": "Series Commas",
        "exp": "তালিকায় কমা বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "sweetmeats",
        "corrected": "sweetmeats.",
        "accepted": [
          "sweetmeats."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "my",
        "corrected": "My",
        "accepted": [
          "My"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যে Capital M।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "wasnt it a joyful day",
        "corrected": "Wasn't it a joyful day?",
        "accepted": [
          "Wasn't it a joyful day?"
        ],
        "ruleRef": "Contraction + Question Mark",
        "exp": "Was not -> Wasn't এবং প্রশ্ন শেষে ? বসে।"
      }
    ]
  },
  {
    "id": "punc27",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 27",
    "title": "Asking a Friend About a Movie",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "did you watch the documentary on liberation war last night asked sumon yes i did it was truly inspiring where can i watch it its available on youtube",
    "modelRewrite": "\"Did you watch the documentary on Liberation War last night?\" asked Sumon. \"Yes, I did. It was truly inspiring!\" \"Where can I watch it?\" \"It's available on YouTube.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "did you",
        "corrected": "\"Did you",
        "accepted": [
          "\"Did you",
          "'Did you"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "প্রশ্ন শুরুতে \"Did বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "liberation war",
        "corrected": "Liberation War",
        "accepted": [
          "Liberation War"
        ],
        "ruleRef": "Historical Event Capital",
        "exp": "ঐতিহাসিক ঘটনার নাম Liberation War Capital হয়।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "night",
        "corrected": "night?\"",
        "accepted": [
          "night?\"",
          "night?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "sumon",
        "corrected": "Sumon.",
        "accepted": [
          "Sumon."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Sumon Capital S ও শেষে full stop।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "yes i did",
        "corrected": "\"Yes, I did.",
        "accepted": [
          "\"Yes, I did.",
          "'Yes, I did."
        ],
        "ruleRef": "Yes Comma + Capital I + Period",
        "exp": "Yes-এর পর কমা, I Capital ও did-এর পর full stop।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "it was",
        "corrected": "It was",
        "accepted": [
          "It was"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যে Capital I।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "inspiring",
        "corrected": "inspiring!\"",
        "accepted": [
          "inspiring!\"",
          "inspiring!'"
        ],
        "ruleRef": "Exclamation Mark",
        "exp": "আবেগপূর্ণ মন্তব্যে !\" বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "where can i",
        "corrected": "\"Where can I",
        "accepted": [
          "\"Where can I",
          "'Where can I"
        ],
        "ruleRef": "Quote + Capital + I",
        "exp": "নতুন প্রশ্ন \"Where এবং একক I Capital।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "it",
        "corrected": "it?\"",
        "accepted": [
          "it?\"",
          "it?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "its available on youtube",
        "corrected": "\"It's available on YouTube.\"",
        "accepted": [
          "\"It's available on YouTube.\"",
          "'It's available on YouTube.'"
        ],
        "ruleRef": "Contraction + Brand Capital",
        "exp": "It is -> It's এবং প্ল্যাটফর্মের নাম YouTube Capital ও শেষে .\"।"
      }
    ]
  },
  {
    "id": "punc28",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 28",
    "title": "Morning Exercise Advice",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "why do you wake up so early grandpa asked shuvo early rising keeps both body and mind fresh my boy do you walk every morning yes rain or shine i never miss my walk",
    "modelRewrite": "\"Why do you wake up so early, Grandpa?\" asked Shuvo. \"Early rising keeps both body and mind fresh, my boy.\" \"Do you walk every morning?\" \"Yes, rain or shine, I never miss my walk.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "why do",
        "corrected": "\"Why do",
        "accepted": [
          "\"Why do",
          "'Why do"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "প্রশ্ন শুরুতে \"Why বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "early grandpa",
        "corrected": "early, Grandpa?\"",
        "accepted": [
          "early, Grandpa?\"",
          "early, Grandpa?'"
        ],
        "ruleRef": "Vocative + Capital + ?",
        "exp": "সম্বোধন Grandpa Capital ও শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "shuvo",
        "corrected": "Shuvo.",
        "accepted": [
          "Shuvo."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Shuvo Capital S ও শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "early rising",
        "corrected": "\"Early rising",
        "accepted": [
          "\"Early rising",
          "'Early rising"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন উক্তি \"Early দিয়ে শুরু।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "fresh my boy",
        "corrected": "fresh, my boy.\"",
        "accepted": [
          "fresh, my boy.\"",
          "fresh, my boy.'"
        ],
        "ruleRef": "Vocative Comma + Period",
        "exp": "my boy-এর আগে কমা ও শেষে .\" বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "do you",
        "corrected": "\"Do you",
        "accepted": [
          "\"Do you",
          "'Do you"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন প্রশ্ন \"Do দিয়ে শুরু।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "morning",
        "corrected": "morning?\"",
        "accepted": [
          "morning?\"",
          "morning?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "yes rain or shine",
        "corrected": "\"Yes, rain or shine,",
        "accepted": [
          "\"Yes, rain or shine,",
          "'Yes, rain or shine,"
        ],
        "ruleRef": "Parenthetical Commas",
        "exp": "Yes ও মধ্যবর্তী phrase rain or shine-কে কমা দিয়ে আলাদা করতে হয়।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "i never",
        "corrected": "I never",
        "accepted": [
          "I never"
        ],
        "ruleRef": "Pronoun I Capital",
        "exp": "একক I সর্বদা Capital।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "walk",
        "corrected": "walk.\"",
        "accepted": [
          "walk.\"",
          "walk.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc29",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 29",
    "title": "Preparing for a Science Fair",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "whats our project title for the science fair asked tasnim solar powered water purifier replied fahim sounds amazing how much time do we have only ten days so lets start today",
    "modelRewrite": "\"What's our project title for the science fair?\" asked Tasnim. \"Solar-powered water purifier,\" replied Fahim. \"Sounds amazing! How much time do we have?\" \"Only ten days, so let's start today.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "whats",
        "corrected": "\"What's",
        "accepted": [
          "\"What's",
          "'What's"
        ],
        "ruleRef": "Quote + Contraction",
        "exp": "What is -> What's ও শুরুতে \" বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "fair",
        "corrected": "fair?\"",
        "accepted": [
          "fair?\"",
          "fair?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "tasnim",
        "corrected": "Tasnim.",
        "accepted": [
          "Tasnim."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Tasnim Capital T ও শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "solar powered",
        "corrected": "\"Solar-powered",
        "accepted": [
          "\"Solar-powered",
          "'Solar-powered"
        ],
        "ruleRef": "Quote + Compound Hyphen",
        "exp": "Compound adjective Solar-powered-এ hyphen বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "purifier",
        "corrected": "purifier,\"",
        "accepted": [
          "purifier,\"",
          "purifier,'"
        ],
        "ruleRef": "Comma + Closing Quote",
        "exp": "Reporting verb-এর আগে ,\" বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "fahim",
        "corrected": "Fahim.",
        "accepted": [
          "Fahim."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Fahim Capital F ও শেষে full stop।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "sounds amazing",
        "corrected": "\"Sounds amazing!",
        "accepted": [
          "\"Sounds amazing!",
          "'Sounds amazing!"
        ],
        "ruleRef": "Quote + Exclamation",
        "exp": "উচ্ছ্বাসসূচক বাক্যে ! বসে।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "how much",
        "corrected": "How much",
        "accepted": [
          "How much"
        ],
        "ruleRef": "Capital After Exclamation",
        "exp": "নতুন প্রশ্নে Capital H।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "have",
        "corrected": "have?\"",
        "accepted": [
          "have?\"",
          "have?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "only ten days so lets start today",
        "corrected": "\"Only ten days, so let's start today.\"",
        "accepted": [
          "\"Only ten days, so let's start today.\"",
          "'Only ten days, so let's start today.'"
        ],
        "ruleRef": "Comma + Contraction + Period",
        "exp": "so-এর আগে কমা, let us -> let's এবং শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc30",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 30",
    "title": "The Spirit of Pahela Baishakh",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "pahela baishakh is the first day of the bengali new year people wear traditional dresses eat panta ilish and join colourful rallies in dhaka ramna batamul hosts a famous cultural programme isnt it a symbol of our unity",
    "modelRewrite": "Pahela Baishakh is the first day of the Bengali New Year. People wear traditional dresses, eat panta-ilish, and join colourful rallies. In Dhaka, Ramna Batamul hosts a famous cultural programme. Isn't it a symbol of our unity?",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "pahela baishakh",
        "corrected": "Pahela Baishakh",
        "accepted": [
          "Pahela Baishakh"
        ],
        "ruleRef": "Festival Name Capital",
        "exp": "উৎসবের নাম Pahela Baishakh Capital হয়।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "bengali new year",
        "corrected": "Bengali New Year.",
        "accepted": [
          "Bengali New Year."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Bengali New Year Capital ও শেষে full stop।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "people",
        "corrected": "People",
        "accepted": [
          "People"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যে Capital P।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "dresses",
        "corrected": "dresses,",
        "accepted": [
          "dresses,"
        ],
        "ruleRef": "Series Comma",
        "exp": "তালিকায় কমা বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "panta ilish",
        "corrected": "panta-ilish,",
        "accepted": [
          "panta-ilish,"
        ],
        "ruleRef": "Hyphen + Comma",
        "exp": "যৌগিক শব্দ panta-ilish-এ hyphen ও কমা বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "rallies",
        "corrected": "rallies.",
        "accepted": [
          "rallies."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "in dhaka",
        "corrected": "In Dhaka,",
        "accepted": [
          "In Dhaka,"
        ],
        "ruleRef": "Prepositional Phrase + Place",
        "exp": "In Dhaka-এর পর কমা ও Dhaka Capital।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "ramna batamul",
        "corrected": "Ramna Batamul",
        "accepted": [
          "Ramna Batamul"
        ],
        "ruleRef": "Place Name Capital",
        "exp": "স্থানের নাম Ramna Batamul Capital।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "programme",
        "corrected": "programme.",
        "accepted": [
          "programme."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "isnt it a symbol of our unity",
        "corrected": "Isn't it a symbol of our unity?",
        "accepted": [
          "Isn't it a symbol of our unity?"
        ],
        "ruleRef": "Contraction + Question Mark",
        "exp": "Is not -> Isn't ও প্রশ্ন শেষে ? বসে।"
      }
    ]
  },
  {
    "id": "punc31",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 31",
    "title": "At a Pharmacy",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "do you have vitamin c tablets asked the customer yes sir which brand do you prefer give me a strip of ten tablets please take one after lunch every day",
    "modelRewrite": "\"Do you have vitamin C tablets?\" asked the customer. \"Yes, sir, which brand do you prefer?\" \"Give me a strip of ten tablets, please.\" \"Take one after lunch every day.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "do you",
        "corrected": "\"Do you",
        "accepted": [
          "\"Do you",
          "'Do you"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "প্রশ্ন শুরুতে \"Do বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "vitamin c",
        "corrected": "vitamin C",
        "accepted": [
          "vitamin C"
        ],
        "ruleRef": "Vitamin Letter Capital",
        "exp": "Vitamin C-তে C সর্বদা Capital হয়।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "tablets",
        "corrected": "tablets?\"",
        "accepted": [
          "tablets?\"",
          "tablets?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "customer",
        "corrected": "customer.",
        "accepted": [
          "customer."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "yes sir",
        "corrected": "\"Yes, sir,",
        "accepted": [
          "\"Yes, sir,",
          "'Yes, sir,"
        ],
        "ruleRef": "Yes + Vocative Commas",
        "exp": "Yes ও sir-এর পর কমা বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "prefer",
        "corrected": "prefer?\"",
        "accepted": [
          "prefer?\"",
          "prefer?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "give me",
        "corrected": "\"Give me",
        "accepted": [
          "\"Give me",
          "'Give me"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন উক্তি \"Give দিয়ে শুরু।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "tablets please",
        "corrected": "tablets, please.\"",
        "accepted": [
          "tablets, please.\"",
          "tablets, please.'"
        ],
        "ruleRef": "Please Comma + Period",
        "exp": "please-এর আগে কমা ও শেষে .\" বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "take",
        "corrected": "\"Take",
        "accepted": [
          "\"Take",
          "'Take"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন উক্তি \"Take দিয়ে শুরু।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "day",
        "corrected": "day.\"",
        "accepted": [
          "day.\"",
          "day.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc32",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 32",
    "title": "Returning a Found Wallet",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "excuse me uncle you dropped your wallet said tomal oh really thank you so much young man you are very honest thats my duty uncle please check if everything is inside",
    "modelRewrite": "\"Excuse me, uncle, you dropped your wallet,\" said Tomal. \"Oh, really? Thank you so much, young man! You are very honest.\" \"That's my duty, uncle. Please check if everything is inside.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "excuse me uncle",
        "corrected": "\"Excuse me, uncle,",
        "accepted": [
          "\"Excuse me, uncle,",
          "'Excuse me, uncle,"
        ],
        "ruleRef": "Quote + Vocative",
        "exp": "শুরুতে \"Excuse ও uncle-এর দুই পাশে কমা।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "wallet",
        "corrected": "wallet,\"",
        "accepted": [
          "wallet,\"",
          "wallet,'"
        ],
        "ruleRef": "Comma + Closing Quote",
        "exp": "Reporting verb-এর আগে ,\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "tomal",
        "corrected": "Tomal.",
        "accepted": [
          "Tomal."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Tomal Capital T ও শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "oh really",
        "corrected": "\"Oh, really?",
        "accepted": [
          "\"Oh, really?",
          "'Oh, really?"
        ],
        "ruleRef": "Interjection + Question",
        "exp": "Oh-এর পর কমা ও really-এর পর ? বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "thank you",
        "corrected": "Thank you",
        "accepted": [
          "Thank you"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যে Capital T।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "much young man",
        "corrected": "much, young man!",
        "accepted": [
          "much, young man!"
        ],
        "ruleRef": "Vocative + Exclamation",
        "exp": "সম্বোধনের আগে কমা ও কৃতজ্ঞতায় ! বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "you are",
        "corrected": "You are",
        "accepted": [
          "You are"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যে Capital Y।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "honest",
        "corrected": "honest.\"",
        "accepted": [
          "honest.\"",
          "honest.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "thats my duty uncle",
        "corrected": "\"That's my duty, uncle.",
        "accepted": [
          "\"That's my duty, uncle.",
          "'That's my duty, uncle."
        ],
        "ruleRef": "Contraction + Vocative + Period",
        "exp": "That is -> That's, uncle-এর আগে কমা ও শেষে full stop।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "please check if everything is inside",
        "corrected": "Please check if everything is inside.\"",
        "accepted": [
          "Please check if everything is inside.\"",
          "Please check if everything is inside.'"
        ],
        "ruleRef": "Capital + Period + Quote",
        "exp": "নতুন বাক্যে Capital P ও শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc33",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 33",
    "title": "Planning a Study Tour",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "where shall we go for our annual picnic asked labib how about mainamati in cumilla suggested rashed thats a historic place well learn a lot and enjoy too",
    "modelRewrite": "\"Where shall we go for our annual picnic?\" asked Labib. \"How about Mainamati in Cumilla?\" suggested Rashed. \"That's a historic place! We'll learn a lot and enjoy, too.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "where shall",
        "corrected": "\"Where shall",
        "accepted": [
          "\"Where shall",
          "'Where shall"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "প্রশ্ন শুরুতে \"Where বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "picnic",
        "corrected": "picnic?\"",
        "accepted": [
          "picnic?\"",
          "picnic?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "labib",
        "corrected": "Labib.",
        "accepted": [
          "Labib."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Labib Capital L ও শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "how about",
        "corrected": "\"How about",
        "accepted": [
          "\"How about",
          "'How about"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন প্রস্তাব \"How দিয়ে শুরু।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "mainamati",
        "corrected": "Mainamati",
        "accepted": [
          "Mainamati"
        ],
        "ruleRef": "Place Name Capital",
        "exp": "ঐতিহাসিক স্থান Mainamati Capital।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "cumilla",
        "corrected": "Cumilla?\"",
        "accepted": [
          "Cumilla?\"",
          "Cumilla?'"
        ],
        "ruleRef": "District Name + Question Mark",
        "exp": "জেলার নাম Cumilla Capital ও শেষে ?\" বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "rashed",
        "corrected": "Rashed.",
        "accepted": [
          "Rashed."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Rashed Capital R ও শেষে full stop।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "thats",
        "corrected": "\"That's",
        "accepted": [
          "\"That's",
          "'That's"
        ],
        "ruleRef": "Quote + Contraction",
        "exp": "That is -> That's ও শুরুতে \"।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "place well",
        "corrected": "place! We'll",
        "accepted": [
          "place! We'll"
        ],
        "ruleRef": "Exclamation + Contraction",
        "exp": "উচ্ছ্বাসে ! এবং We will -> We'll।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "enjoy too",
        "corrected": "enjoy, too.\"",
        "accepted": [
          "enjoy, too.\"",
          "enjoy, too.'"
        ],
        "ruleRef": "Too Comma + Period",
        "exp": "বাক্যের শেষে too-এর আগে কমা ও শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc34",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 34",
    "title": "The Power of Kindness",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "kindness costs nothing yet it means everything a gentle smile a warm word or a helping hand can brighten someones darkest day mother teresa once said peace begins with a smile let us practise kindness daily",
    "modelRewrite": "Kindness costs nothing, yet it means everything. A gentle smile, a warm word, or a helping hand can brighten someone's darkest day. Mother Teresa once said, \"Peace begins with a smile.\" Let us practise kindness daily.",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "kindness",
        "corrected": "Kindness",
        "accepted": [
          "Kindness"
        ],
        "ruleRef": "Start Capital",
        "exp": "প্রথম শব্দ Capital K।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "nothing yet",
        "corrected": "nothing, yet",
        "accepted": [
          "nothing, yet"
        ],
        "ruleRef": "Compound Comma",
        "exp": "yet-এর আগে কমা বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "everything",
        "corrected": "everything.",
        "accepted": [
          "everything."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "a gentle smile",
        "corrected": "A gentle smile,",
        "accepted": [
          "A gentle smile,"
        ],
        "ruleRef": "Capital + Series Comma",
        "exp": "নতুন বাক্যে Capital A ও তালিকার কমা।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "word",
        "corrected": "word,",
        "accepted": [
          "word,"
        ],
        "ruleRef": "Series Comma",
        "exp": "তালিকায় কমা বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "someones",
        "corrected": "someone's",
        "accepted": [
          "someone's"
        ],
        "ruleRef": "Possessive Apostrophe",
        "exp": "someone-এর অধিকার বোঝাতে someone's বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "day",
        "corrected": "day.",
        "accepted": [
          "day."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "mother teresa",
        "corrected": "Mother Teresa",
        "accepted": [
          "Mother Teresa"
        ],
        "ruleRef": "Proper Noun Capital",
        "exp": "ব্যক্তির নাম Mother Teresa Capital।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "said peace begins with a smile",
        "corrected": "said, \"Peace begins with a smile.\"",
        "accepted": [
          "said, \"Peace begins with a smile.\"",
          "said, 'Peace begins with a smile.'"
        ],
        "ruleRef": "Direct Quotation",
        "exp": "উদ্ধৃতির আগে কমা এবং \"Peace ... smile.\" কোটেশনে থাকে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "let us practise kindness daily",
        "corrected": "Let us practise kindness daily.",
        "accepted": [
          "Let us practise kindness daily."
        ],
        "ruleRef": "Capital + Final Period",
        "exp": "নতুন বাক্যে Capital L ও শেষে full stop।"
      }
    ]
  },
  {
    "id": "punc35",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 35",
    "title": "At a Tailor's Shop",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "can you stitch this punjabi before eid brother asked anis ill try my best sir please come on thursday evening thank you dont forget the pocket embroidery",
    "modelRewrite": "\"Can you stitch this punjabi before Eid, brother?\" asked Anis. \"I'll try my best, sir. Please come on Thursday evening.\" \"Thank you! Don't forget the pocket embroidery.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "can you",
        "corrected": "\"Can you",
        "accepted": [
          "\"Can you",
          "'Can you"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "প্রশ্ন শুরুতে \"Can বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "eid brother",
        "corrected": "Eid, brother?\"",
        "accepted": [
          "Eid, brother?\"",
          "Eid, brother?'"
        ],
        "ruleRef": "Festival Capital + Vocative + ?",
        "exp": "উৎসব Eid Capital, brother-এর আগে কমা ও শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "anis",
        "corrected": "Anis.",
        "accepted": [
          "Anis."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Anis Capital A ও শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "ill",
        "corrected": "\"I'll",
        "accepted": [
          "\"I'll",
          "'I'll"
        ],
        "ruleRef": "Quote + Contraction",
        "exp": "I will -> I'll ও শুরুতে \"।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "best sir",
        "corrected": "best, sir.",
        "accepted": [
          "best, sir."
        ],
        "ruleRef": "Vocative + Period",
        "exp": "sir-এর আগে কমা ও বাক্য শেষে full stop।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "please",
        "corrected": "Please",
        "accepted": [
          "Please"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যে Capital P।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "thursday",
        "corrected": "Thursday",
        "accepted": [
          "Thursday"
        ],
        "ruleRef": "Day Capital",
        "exp": "দিনের নাম Thursday Capital।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "evening",
        "corrected": "evening.\"",
        "accepted": [
          "evening.\"",
          "evening.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "বাক্য শেষে .\" বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "thank you dont",
        "corrected": "\"Thank you! Don't",
        "accepted": [
          "\"Thank you! Don't",
          "'Thank you! Don't"
        ],
        "ruleRef": "Exclamation + Contraction",
        "exp": "উচ্ছ্বাসে ! এবং do not -> Don't।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "embroidery",
        "corrected": "embroidery.\"",
        "accepted": [
          "embroidery.\"",
          "embroidery.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc36",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 36",
    "title": "Discussing Climate Change",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "why are summers getting hotter every year asked mehedi because of global warming replied his elder sister what can ordinary citizens do we can save electricity reduce plastic and plant trees",
    "modelRewrite": "\"Why are summers getting hotter every year?\" asked Mehedi. \"Because of global warming,\" replied his elder sister. \"What can ordinary citizens do?\" \"We can save electricity, reduce plastic, and plant trees.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "why are",
        "corrected": "\"Why are",
        "accepted": [
          "\"Why are",
          "'Why are"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "প্রশ্ন শুরুতে \"Why বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "year",
        "corrected": "year?\"",
        "accepted": [
          "year?\"",
          "year?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "mehedi",
        "corrected": "Mehedi.",
        "accepted": [
          "Mehedi."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Mehedi Capital M ও শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "because",
        "corrected": "\"Because",
        "accepted": [
          "\"Because",
          "'Because"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "উত্তর \"Because দিয়ে শুরু।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "warming",
        "corrected": "warming,\"",
        "accepted": [
          "warming,\"",
          "warming,'"
        ],
        "ruleRef": "Comma + Closing Quote",
        "exp": "Reporting verb-এর আগে ,\" বসে।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "sister",
        "corrected": "sister.",
        "accepted": [
          "sister."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "what can",
        "corrected": "\"What can",
        "accepted": [
          "\"What can",
          "'What can"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন প্রশ্ন \"What দিয়ে শুরু।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "do",
        "corrected": "do?\"",
        "accepted": [
          "do?\"",
          "do?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "we can save electricity reduce plastic",
        "corrected": "\"We can save electricity, reduce plastic,",
        "accepted": [
          "\"We can save electricity, reduce plastic,",
          "'We can save electricity, reduce plastic,"
        ],
        "ruleRef": "Quote + Series Commas",
        "exp": "নতুন উক্তি \"We এবং তালিকায় কমা বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "trees",
        "corrected": "trees.\"",
        "accepted": [
          "trees.\"",
          "trees.'"
        ],
        "ruleRef": "Period + Closing Quote",
        "exp": "উক্তি শেষে .\" বসে।"
      }
    ]
  },
  {
    "id": "punc37",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 37",
    "title": "At a Bus Stop in the Morning",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "has the college bus already left asked jamil no it hasnt arrived yet replied the guard why is it late today there is heavy traffic near farmgate",
    "modelRewrite": "\"Has the college bus already left?\" asked Jamil. \"No, it hasn't arrived yet,\" replied the guard. \"Why is it late today?\" \"There is heavy traffic near Farmgate.\"",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "has the",
        "corrected": "\"Has the",
        "accepted": [
          "\"Has the",
          "'Has the"
        ],
        "ruleRef": "Quote + Capital",
        "exp": "প্রশ্ন শুরুতে \"Has বসে।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "left",
        "corrected": "left?\"",
        "accepted": [
          "left?\"",
          "left?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "jamil",
        "corrected": "Jamil.",
        "accepted": [
          "Jamil."
        ],
        "ruleRef": "Proper Noun + Period",
        "exp": "Jamil Capital J ও শেষে full stop।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "no it",
        "corrected": "\"No, it",
        "accepted": [
          "\"No, it",
          "'No, it"
        ],
        "ruleRef": "Quote + No Comma",
        "exp": "No-এর পর কমা বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "hasnt",
        "corrected": "hasn't",
        "accepted": [
          "hasn't"
        ],
        "ruleRef": "Contraction Apostrophe",
        "exp": "has not -> hasn't।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "yet",
        "corrected": "yet,\"",
        "accepted": [
          "yet,\"",
          "yet,'"
        ],
        "ruleRef": "Comma + Closing Quote",
        "exp": "Reporting verb-এর আগে ,\" বসে।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "guard",
        "corrected": "guard.",
        "accepted": [
          "guard."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "why is",
        "corrected": "\"Why is",
        "accepted": [
          "\"Why is",
          "'Why is"
        ],
        "ruleRef": "New Quote + Capital",
        "exp": "নতুন প্রশ্ন \"Why দিয়ে শুরু।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "today",
        "corrected": "today?\"",
        "accepted": [
          "today?\"",
          "today?'"
        ],
        "ruleRef": "Question Mark",
        "exp": "প্রশ্ন শেষে ?\" বসে।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "there is heavy traffic near farmgate",
        "corrected": "\"There is heavy traffic near Farmgate.\"",
        "accepted": [
          "\"There is heavy traffic near Farmgate.\"",
          "'There is heavy traffic near Farmgate.'"
        ],
        "ruleRef": "Quote + Place Capital + Period",
        "exp": "নতুন উক্তি \"There, স্থানের নাম Farmgate Capital ও শেষে .\"।"
      }
    ]
  },
  {
    "id": "punc38",
    "topicKey": "punctuation",
    "formatType": "passage-rewrite",
    "marks": 5,
    "board": "HSC 2027 Pattern • Punctuation Set 38",
    "title": "Celebrating Victory Day",
    "instruction": "There are ten errors in the use of punctuation marks and capital letters in the following text. Rewrite the text correcting the errors.",
    "direction": "Fix 10 punctuation & capitalization errors",
    "sourcePassage": "december 16 is our victory day on this glorious day in 1971 bangladesh achieved independence we pay tribute to the martyrs at savar national memorial long live bangladesh",
    "modelRewrite": "December 16 is our Victory Day. On this glorious day in 1971, Bangladesh achieved independence. We pay tribute to the martyrs at Savar National Memorial. Long live Bangladesh!",
    "checkpoints": [
      {
        "key": "1",
        "marks": 0.5,
        "original": "december",
        "corrected": "December",
        "accepted": [
          "December"
        ],
        "ruleRef": "Month Capital",
        "exp": "মাসের নাম December Capital।"
      },
      {
        "key": "2",
        "marks": 0.5,
        "original": "victory day",
        "corrected": "Victory Day.",
        "accepted": [
          "Victory Day."
        ],
        "ruleRef": "National Day Capital + Period",
        "exp": "জাতীয় দিবসের নাম Victory Day Capital ও শেষে full stop।"
      },
      {
        "key": "3",
        "marks": 0.5,
        "original": "on this",
        "corrected": "On this",
        "accepted": [
          "On this"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যে Capital O।"
      },
      {
        "key": "4",
        "marks": 0.5,
        "original": "1971",
        "corrected": "1971,",
        "accepted": [
          "1971,"
        ],
        "ruleRef": "Introductory Phrase Comma",
        "exp": "সময়সূচক phrase শেষে কমা বসে।"
      },
      {
        "key": "5",
        "marks": 0.5,
        "original": "bangladesh",
        "corrected": "Bangladesh",
        "accepted": [
          "Bangladesh"
        ],
        "ruleRef": "Country Capital",
        "exp": "দেশের নাম Bangladesh Capital।"
      },
      {
        "key": "6",
        "marks": 0.5,
        "original": "independence",
        "corrected": "independence.",
        "accepted": [
          "independence."
        ],
        "ruleRef": "Full Stop",
        "exp": "বাক্য শেষে full stop।"
      },
      {
        "key": "7",
        "marks": 0.5,
        "original": "we",
        "corrected": "We",
        "accepted": [
          "We"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যে Capital W।"
      },
      {
        "key": "8",
        "marks": 0.5,
        "original": "savar national memorial",
        "corrected": "Savar National Memorial.",
        "accepted": [
          "Savar National Memorial."
        ],
        "ruleRef": "Monument Capital + Period",
        "exp": "স্মৃতিসৌধের নাম Capital ও শেষে full stop।"
      },
      {
        "key": "9",
        "marks": 0.5,
        "original": "long live",
        "corrected": "Long live",
        "accepted": [
          "Long live"
        ],
        "ruleRef": "New Sentence Capital",
        "exp": "নতুন বাক্যে Capital L।"
      },
      {
        "key": "10",
        "marks": 0.5,
        "original": "bangladesh",
        "corrected": "Bangladesh!",
        "accepted": [
          "Bangladesh!"
        ],
        "ruleRef": "Country Capital + Exclamation",
        "exp": "জয়ধ্বনিমূলক বাক্য শেষে ! বসে।"
      }
    ]
  }
];
  window.GRAMMAR_BANK = (window.GRAMMAR_BANK || []).concat(EXTRA_PUNCTUATION);
})();

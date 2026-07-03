export interface PYQQuestion {
  id: string;
  source_question_number: number;
  year: string;
  chapter_id: number;
  chapter: string;
  section_id: number;
  section: string;
  question: string;
  options: {
    a: string;
    b: string;
    c: string;
    d: string;
  };
  correct_option: string;
  explanation: string;
}

export interface PYQChapter {
  chapter_id: number;
  chapter: string;
  question_count: number;
  sections: {
    section: string;
    question_count: number;
  }[];
}

export const PYQ_CHAPTERS: PYQChapter[] = [
  {
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "question_count": 46,
    "sections": [
      {
        "section": "Art and Craft in India",
        "question_count": 28
      },
      {
        "section": "Indian Culture and Heritage",
        "question_count": 18
      }
    ]
  },
  {
    "chapter_id": 1,
    "chapter": "Ancient Indian History",
    "question_count": 81,
    "sections": [
      {
        "section": "Literature",
        "question_count": 15
      },
      {
        "section": "Politics and Society",
        "question_count": 46
      },
      {
        "section": "Religion and Philosophy",
        "question_count": 20
      }
    ]
  },
  {
    "chapter_id": 2,
    "chapter": "Medieval Indian History",
    "question_count": 42,
    "sections": [
      {
        "section": "Advent of Europeans in India",
        "question_count": 10
      },
      {
        "section": "Art, Architecture and Literature",
        "question_count": 11
      },
      {
        "section": "Politics and Society",
        "question_count": 21
      }
    ]
  },
  {
    "chapter_id": 3,
    "chapter": "Modern Indian History",
    "question_count": 175,
    "sections": [
      {
        "section": "Civil Disobedience Movement and Other Events (1926-1932)",
        "question_count": 16
      },
      {
        "section": "Development of Modern Education System",
        "question_count": 8
      },
      {
        "section": "Early Phase of Gandhian Struggle (1917-1925)",
        "question_count": 34
      },
      {
        "section": "Establishment of British Rule (1750-1857)",
        "question_count": 27
      },
      {
        "section": "Events from 1857-1885",
        "question_count": 12
      },
      {
        "section": "Events from 1933 to 1939",
        "question_count": 7
      },
      {
        "section": "Last Phase of British Rule (1940-1950)",
        "question_count": 41
      },
      {
        "section": "Literature",
        "question_count": 10
      },
      {
        "section": "Revolutionaries and Revolutionary Movement",
        "question_count": 4
      },
      {
        "section": "Social Reforms and Reformers",
        "question_count": 10
      },
      {
        "section": "Tribal and Peasant Movements",
        "question_count": 6
      }
    ]
  },
  {
    "chapter_id": 4,
    "chapter": "Indian Polity",
    "question_count": 276,
    "sections": [
      {
        "section": "Elections, Election Commission and RPA",
        "question_count": 15
      },
      {
        "section": "Fundamental Rights",
        "question_count": 11
      },
      {
        "section": "Important Acts and Constitutional Amendments",
        "question_count": 13
      },
      {
        "section": "Indian Constitution",
        "question_count": 22
      },
      {
        "section": "Indian Political System",
        "question_count": 7
      },
      {
        "section": "International Relations",
        "question_count": 18
      },
      {
        "section": "Judiciary and Judicial System",
        "question_count": 27
      },
      {
        "section": "Ministers, Ministries and Secretariat",
        "question_count": 18
      },
      {
        "section": "Panchayati Raj and Local Governance",
        "question_count": 13
      },
      {
        "section": "Political Theory",
        "question_count": 22
      },
      {
        "section": "Post Independence History",
        "question_count": 17
      },
      {
        "section": "President, Vice President and Governor",
        "question_count": 18
      },
      {
        "section": "Union and State Legislature",
        "question_count": 53
      },
      {
        "section": "Various Constitutional & Non-Constitutional Posts and Bodies",
        "question_count": 22
      }
    ]
  },
  {
    "chapter_id": 5,
    "chapter": "Indian Economy",
    "question_count": 352,
    "sections": [
      {
        "section": "Agriculture",
        "question_count": 32
      },
      {
        "section": "Capital Market, Money Market and FDI",
        "question_count": 32
      },
      {
        "section": "Corporates and Industries",
        "question_count": 47
      },
      {
        "section": "Economic Institutions, Laws and Policies",
        "question_count": 22
      },
      {
        "section": "Employment and Skill Development",
        "question_count": 11
      },
      {
        "section": "Five Year Plans",
        "question_count": 10
      },
      {
        "section": "Government Budgeting and Govt. Accounts",
        "question_count": 31
      },
      {
        "section": "International Economic Organizations",
        "question_count": 11
      },
      {
        "section": "International Trade",
        "question_count": 18
      },
      {
        "section": "Macroeconomy",
        "question_count": 29
      },
      {
        "section": "Population and Demography",
        "question_count": 34
      },
      {
        "section": "Poverty, Development, Health and Education",
        "question_count": 27
      },
      {
        "section": "RBI and Indian Banking and Finance System",
        "question_count": 45
      },
      {
        "section": "Steady rise in the general level of prices,",
        "question_count": 3
      }
    ]
  },
  {
    "chapter_id": 6,
    "chapter": "Geography",
    "question_count": 280,
    "sections": [
      {
        "section": "Indian Geography - Agriculture",
        "question_count": 25
      },
      {
        "section": "Indian Geography - Industries and Other Major Projects",
        "question_count": 11
      },
      {
        "section": "Indian Geography - Location, Climate, Forests etc",
        "question_count": 18
      },
      {
        "section": "Indian Geography - Mountains, Glaciers and Associated",
        "question_count": 17
      },
      {
        "section": "Indian Geography - Rivers, Lakes and Lagoons",
        "question_count": 35
      },
      {
        "section": "Indian Geography - Roads, Railways, Ports and Airports",
        "question_count": 14
      },
      {
        "section": "Indian Geography - Rocks, Soil, Minerals and Other Natural",
        "question_count": 18
      },
      {
        "section": "Physical Geography - Climatology",
        "question_count": 36
      },
      {
        "section": "Physical Geography - Geomorphology",
        "question_count": 33
      },
      {
        "section": "Physical Geography - Oceanography",
        "question_count": 15
      },
      {
        "section": "World Geography - Geographical Features and Natural Resources",
        "question_count": 21
      },
      {
        "section": "World Geography - Map Based Questions",
        "question_count": 37
      }
    ]
  },
  {
    "chapter_id": 7,
    "chapter": "Environment",
    "question_count": 250,
    "sections": [
      {
        "section": "Agriculture and Environment",
        "question_count": 15
      },
      {
        "section": "Biodiversity in India",
        "question_count": 62
      },
      {
        "section": "Climate Change and Remedies",
        "question_count": 23
      },
      {
        "section": "Environment Ecology",
        "question_count": 30
      },
      {
        "section": "Environmental Pollution and Remedies",
        "question_count": 37
      },
      {
        "section": "Global Initiatives for Environment Protection",
        "question_count": 34
      },
      {
        "section": "Indian Initiatives for Environment Protection",
        "question_count": 35
      },
      {
        "section": "Renewable and Alternative Energy Sources",
        "question_count": 14
      }
    ]
  },
  {
    "chapter_id": 8,
    "chapter": "Science and Technology",
    "question_count": 230,
    "sections": [
      {
        "section": "Astrophysics and Space Technology",
        "question_count": 44
      },
      {
        "section": "Biology",
        "question_count": 59
      },
      {
        "section": "Biotechnology",
        "question_count": 31
      },
      {
        "section": "Diseases",
        "question_count": 10
      },
      {
        "section": "Electronics and IT",
        "question_count": 30
      },
      {
        "section": "Physics",
        "question_count": 46
      },
      {
        "section": "Saturn",
        "question_count": 10
      }
    ]
  },
  {
    "chapter_id": 9,
    "chapter": "Current Affairs and General Knowledge",
    "question_count": 95,
    "sections": [
      {
        "section": "Defence",
        "question_count": 20
      },
      {
        "section": "Human",
        "question_count": 7
      },
      {
        "section": "International Organizations and Treaties",
        "question_count": 60
      },
      {
        "section": "Nuclear Weapons and Treaties",
        "question_count": 8
      }
    ]
  }
];

export const PYQ_QUESTIONS: PYQQuestion[] = [
  {
    "id": "UPSC-PYQ-0001",
    "source_question_number": 1,
    "year": "2025",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "The first Gandharva Mahavidyalaya, a music training school, was set up in 1901 by Vishnu Digambar Paluskar in:",
    "options": {
      "a": "Delhi",
      "b": "Gwalior",
      "c": "Ujjain",
      "d": "Lahore"
    },
    "correct_option": "d",
    "explanation": "Vishnu Digambar Paluskar (1872–1931) was a Hindustani classical musician and also a social reformer. He founded Gandharva Mahavidyalaya in 1901 in Lahore, making music education accessible beyond hereditary families (Gharanas). Eventually as the work-load increased, he shifted the school from Lahore to Bombay. Unfortunately, his school was auctioned by his creditors in 1924 to settle the debt Paluskar had taken for the school."
  },
  {
    "id": "UPSC-PYQ-0002",
    "source_question_number": 2,
    "year": "2024",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Which one of the following was the latest inclusion in the Intangible Cultural Heritage List of UNESCO?",
    "options": {
      "a": "Chhau dance",
      "b": "Durga puja",
      "c": "Garba dance",
      "d": "Kumbh mela"
    },
    "correct_option": "c",
    "explanation": "The latest inclusion (In December 2023) in the Intangible Cultural Heritage List of UNESCO is Garba dance. Durga Puja was added in 2021, Kumbh mela in 2017, and Chhau dance in 2010."
  },
  {
    "id": "UPSC-PYQ-0003",
    "source_question_number": 6,
    "year": "2018",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "With reference to the cultural history of India, consider the following statements:\n1. Most of the Tyagaraja Kritis are devotional songs in praise of Lord Krishna.\n2. Tyagaraja created several new ragas.\n3. Annamacharya and Tyagaraja are contemporaries.\n4. Annamacharya kirtanas are devotional songs in praise of Lord Venkateshwara.\nWhich of the statements given above are correct?",
    "options": {
      "a": "1 and 3 only",
      "b": "2 and 4 only",
      "c": "1, 2, and 3",
      "d": "2, 3 and 4"
    },
    "correct_option": "b",
    "explanation": "Statement 1 is incorrect: Most of Tyagaraja's compositions (kritis) are in praise of Lord Rama, not Lord Krishna.\nStatement 2 is correct: Tyagaraja created several new ragas.\nStatement 3 is incorrect: Annamacharya (15th century) and Tyagaraja (18th-19th century) were not contemporaries.\nStatement 4 is correct: Annamacharya's kirtanas are in praise of Lord Venkateshwara (a form of Vishnu)."
  },
  {
    "id": "UPSC-PYQ-0004",
    "source_question_number": 3,
    "year": "2024",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Consider the following properties included in the World Heritage List released by UNESCO:\n1. Shantiniketan\n2. Rani-ki-Vav\n3. Sacred Ensembles of the Hoysalas\n4. Mahabodhi Temple Complex at Bodhgaya\nHow many of the above properties were included in 2023?",
    "options": {
      "a": "Only one",
      "b": "Only two",
      "c": "Only three",
      "d": "All four"
    },
    "correct_option": "b",
    "explanation": "Shantiniketan and the Sacred Ensembles of the Hoysalas were included in the UNESCO World Heritage List in 2023. Rani-ki-Vav was added in 2014, and the Mahabodhi Temple Complex in 2002."
  },
  {
    "id": "UPSC-PYQ-0005",
    "source_question_number": 7,
    "year": "2018",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Consider the following pairs:\n1. Puthukkuli Shawls — Tamil Nadu\n2. Sujni Embroidery — Maharashtra\n3. Uppada Jamdani Saris — Karnataka\nWhich of the pairs given above is/are correct?",
    "options": {
      "a": "1 only",
      "b": "1 and 2 only",
      "c": "3 only",
      "d": "2 and 3 only"
    },
    "correct_option": "a",
    "explanation": "Pair 1 is correct: Puthukkuli Shawls are traditional embroidered shawls made by the Toda tribe of Tamil Nadu.\nPair 2 is incorrect: Sujni embroidery is a traditional craft from Bihar, not Maharashtra.\nPair 3 is incorrect: Uppada Jamdani Saris are from Andhra Pradesh, not Karnataka."
  },
  {
    "id": "UPSC-PYQ-0006",
    "source_question_number": 5,
    "year": "2018",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "The well-known painting “Bani Thani” belongs to the:",
    "options": {
      "a": "Bundi School",
      "b": "Jaipur School",
      "c": "Kangra School",
      "d": "Kishangarh School"
    },
    "correct_option": "d",
    "explanation": "“Bani Thani” is a famous 18th-century painting associated with the Kishangarh School of Rajasthan, portraying an elegant lady often likened to a local Radha."
  },
  {
    "id": "UPSC-PYQ-0007",
    "source_question_number": 9,
    "year": "2015",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Kalamkari painting refers to:",
    "options": {
      "a": "A hand-painted cotton textile in South India",
      "b": "A handmade drawing on bamboo handicrafts in North-East India",
      "c": "A block-painted woollen cloth in Western Himalayan region of India",
      "d": "A hand-painted decorative silk cloth in North-Western India"
    },
    "correct_option": "a",
    "explanation": "Kalamkari is a traditional hand-painted or block-printed cotton textile art from Andhra Pradesh and Telangana in South India."
  },
  {
    "id": "UPSC-PYQ-0008",
    "source_question_number": 4,
    "year": "2018",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Consider the following pairs:\n1. Chapchar Kut Festival — Mizoram\n2. Khongjom Parba ballad — Manipur\n3. Thang-Ta dance — Sikkim\nWhich of the pairs given above is/are correct?",
    "options": {
      "a": "1, 2 and 3",
      "b": "1 and 2 only",
      "c": "2 and 3 only",
      "d": "1 only"
    },
    "correct_option": "b",
    "explanation": "Pair 1 is correct: Chapchar Kut is a prominent spring festival celebrated in Mizoram.\nPair 2 is correct: Khongjom Parba is a traditional musical ballad singing style of Manipur that narrates stories of the Anglo-Manipur Battle of 1891.\nPair 3 is incorrect: Thang-Ta is a traditional martial art dance form from Manipur, not Sikkim."
  },
  {
    "id": "UPSC-PYQ-0009",
    "source_question_number": 10,
    "year": "2014",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "With reference to the famous Sattriya dance, consider the following statements:\n1. Sattriya is a combination of music, dance and drama.\n2. It is a centuries-old living tradition of Vaishnavites of Assam.\n3. It is based on classical Ragas and Talas of devotional songs composed by Tulsidas, Kabir and Mirabai.\nWhich of the statements given above is/are correct?",
    "options": {
      "a": "1 only",
      "b": "1 and 2 only",
      "c": "2 and 3 only",
      "d": "1, 2 and 3"
    },
    "correct_option": "b",
    "explanation": "Statement 1 is correct: Sattriya is a comprehensive classical dance-drama form containing element of music, dance and theater.\nStatement 2 is correct: It was introduced in the 15th century by Srimanta Sankardeva as a medium of Vaishnavite devotion in monastic sattras of Assam.\nStatement 3 is incorrect: It is based on classical Ragas and Talas of devotional songs (Borgeets) composed by Srimanta Sankardeva and Madhavdeva, not Tulsidas, Kabir or Mirabai."
  },
  {
    "id": "UPSC-PYQ-0010",
    "source_question_number": 11,
    "year": "2014",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "With reference to India's culture and tradition, what is 'Kalaripayattu'?",
    "options": {
      "a": "It is an ancient Bhakti cult of Shaivism still prevalent in some parts of South India.",
      "b": "It is an ancient style bronze and brasswork still found in southern part of Coromandel area.",
      "c": "It is an ancient form of dance-drama and a living tradition in the northern part of Malabar.",
      "d": "It is an ancient martial art and a living tradition in some parts of South India."
    },
    "correct_option": "d",
    "explanation": "Kalaripayattu is an ancient Indian martial art that originated in Kerala during the 3rd century BC to 2nd century AD, making it one of the oldest surviving fighting systems in the world."
  },
  {
    "id": "UPSC-PYQ-0011",
    "source_question_number": 14,
    "year": "2013",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "In the context of the cultural history of India, a pose in dance and dramatics called 'Tribhanga' has been a favourite of Indian artists from ancient times till today. Which one of the following statements best describes this pose?",
    "options": {
      "a": "One leg is bent and the body is slightly but oppositely curved at waist and neck",
      "b": "Racial expressions, hand gestures and make-up are combined to symbolize certain epic or historic characters",
      "c": "Movements of body, face and hands are used to express oneself or to tell a story",
      "d": "A little smile, slightly curved waist and certain hand gestures are emphasized to express the feelings of love or eroticism"
    },
    "correct_option": "a",
    "explanation": "The 'Tribhanga' pose means three bends in the body: one at the neck, one at the waist, and one at the knee. The body is oppositely curved, creating a graceful S-shaped stance, famously depicted in Odissi dance and ancient sculptures of Krishna."
  },
  {
    "id": "UPSC-PYQ-0012",
    "source_question_number": 15,
    "year": "2012",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "With reference to Dhrupad, one of the major traditions of India that has been kept alive for centuries, which of the following statements are correct?\n1. Dhrupad originated and developed in the Rajput Kingdom period.\n2. Dhrupad is primarily a devotional and spiritual music.\n3. Dhrupad Alap uses Sanskrit syllables from Mantras.\nSelect the correct answer using the codes below:",
    "options": {
      "a": "1 and 2 only",
      "b": "2 and 3 only",
      "c": "1, 2 and 3",
      "d": "None of the above"
    },
    "correct_option": "b",
    "explanation": "Statement 1 is incorrect: Dhrupad is of ancient origin and is mentioned in Natyashastra. It reached its zenith in the Mughal court under Akbar, especially under Tansen, rather than specifically originating in the Rajput Kingdom.\nStatement 2 is correct: It is primarily devotional and spiritual music.\nStatement 3 is correct: Dhrupad Alap employs Sanskrit syllables taken from Vedic mantras."
  },
  {
    "id": "UPSC-PYQ-0013",
    "source_question_number": 16,
    "year": "2012",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "How do you distinguish between Kuchipudi and Bharatanatyam dances?\n1. Dancers occasionally speaking dialogues is found in Kuchipudi dance but not in Bharatanatyam.\n2. Dancing on the brass plate by keeping the feet on its edges is a feature of Bharatanatyam but Kuchipudi dance does not have such a form of movements.\nWhich of the statements given above is/are correct?",
    "options": {
      "a": "1 only",
      "b": "2 only",
      "c": "Both 1 and 2",
      "d": "Neither 1 nor 2"
    },
    "correct_option": "a",
    "explanation": "Statement 1 is correct: Kuchipudi dancers often recite spoken dialogues during performance, while Bharatanatyam relies purely on non-verbal expressions and mudras.\nStatement 2 is incorrect: Tarangam, where the dancer performs while balancing on the rim of a brass plate, is a characteristic feature of Kuchipudi, not Bharatanatyam."
  },
  {
    "id": "UPSC-PYQ-0014",
    "source_question_number": 13,
    "year": "2014",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Consider the following towns of India:\n1. Bhadrachalam\n2. Chanderi\n3. Kancheepuram\n4. Karnal\nWhich of the above are famous for traditional sarees/fabric?",
    "options": {
      "a": "1 and 2 only",
      "b": "2 and 3 only",
      "c": "1, 2 and 3",
      "d": "1, 3 and 4"
    },
    "correct_option": "b",
    "explanation": "Chanderi (Madhya Pradesh) is world-famous for its sheer handwoven Chanderi sarees. Kancheepuram (Tamil Nadu) is legendary for its vibrant Kanchipuram silk sarees. Bhadrachalam is a temple town (Telangana) and Karnal is in Haryana."
  },
  {
    "id": "UPSC-PYQ-0015",
    "source_question_number": 17,
    "year": "2009",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "The brothers Umakant and Ramakant Gundecha are:",
    "options": {
      "a": "Dhrupad vocalists",
      "b": "Kathak dancers",
      "c": "Sarod Maestros",
      "d": "Tabla players"
    },
    "correct_option": "a",
    "explanation": "Umakant and Ramakant Gundecha are among India's most celebrated classical Dhrupad vocalists of the Dagar Gharana."
  },
  {
    "id": "UPSC-PYQ-0016",
    "source_question_number": 18,
    "year": "2009",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Consider the following famous names:\n1. Amrita Sher-Gil\n2. Bikash Bhattacharjee\n3. N. S. Bendre\n4. Subodh Gupta\nWho of the above is/are well known as artists (painters/sculptors)?",
    "options": {
      "a": "1 only",
      "b": "1 and 4 only",
      "c": "2, 3 and 4 only",
      "d": "1, 2, 3 and 4"
    },
    "correct_option": "d",
    "explanation": "All four are renowned modern/contemporary Indian visual artists. Amrita Sher-Gil is a pioneering early-20th-century painter; Bikash Bhattacharjee is a realist painter; N.S. Bendre is an influential modernist painter; Subodh Gupta is a celebrated contemporary installation sculptor."
  },
  {
    "id": "UPSC-PYQ-0017",
    "source_question_number": 22,
    "year": "2009",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Match the famous persons with their fields:\n1. Amrita Sher-Gil — Painter\n2. Bhimsen Joshi — Classical Singer\n3. Rukmini Devi Arundale — Bharatanatyam Dancer\n4. Suryakant Tripathi Nirala — Hindi Poet\nWhich of the matches are correct?",
    "options": {
      "a": "1, 2 and 3",
      "b": "1, 2 and 4",
      "c": "2, 3 and 4",
      "d": "1, 2, 3 and 4"
    },
    "correct_option": "d",
    "explanation": "All four matches are correct. Amrita Sher-Gil is a painter; Pandit Bhimsen Joshi is a Kirana Gharana Hindustani vocalist; Rukmini Devi Arundale is a legendary Bharatanatyam exponent who revived the dance; Suryakant Tripathi 'Nirala' is a major Chhayavaad poet."
  },
  {
    "id": "UPSC-PYQ-0018",
    "source_question_number": 23,
    "year": "2008",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Bimbavati Devi is a well-known dancer of which type of dance?",
    "options": {
      "a": "Manipuri",
      "b": "Bharatanatyam",
      "c": "Kuchipudi",
      "d": "Odissi"
    },
    "correct_option": "a",
    "explanation": "Bimbavati Devi is an acclaimed exponent of Manipuri classical dance, daughter of legendary gurus Guru Bipin Singh and Guru Kalavati Devi."
  },
  {
    "id": "UPSC-PYQ-0019",
    "source_question_number": 24,
    "year": "2007",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Match the following pairs:\n1. Bhajan Sopori — Santoor exponent\n2. Birju Maharaj — Kathak dancer\n3. Priyadarsini Govind — Bharatanatyam dancer\n4. T.V. Gopalakrishnan — Mridangam maestro\nWhich of the pairs are correctly matched?",
    "options": {
      "a": "1, 2 and 3",
      "b": "2, 3 and 4",
      "c": "1, 2 and 4",
      "d": "1, 2, 3 and 4"
    },
    "correct_option": "d",
    "explanation": "All four pairs are correct. Pandit Bhajan Sopori is a legendary Santoor player; Pandit Birju Maharaj is the doyen of Kathak; Priyadarsini Govind is a leading Bharatanatyam dancer; T.V. Gopalakrishnan is an accomplished Mridangam and Carnatic vocal maestro."
  },
  {
    "id": "UPSC-PYQ-0020",
    "source_question_number": 25,
    "year": "2006",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Match the handicraft centers with their respective States:\n1. Mon (Nagaland)\n2. Nalbari (Assam)\n3. Pasighat (Arunachal Pradesh)\n4. Tura (Meghalaya)\nWhich of the matches are correct?",
    "options": {
      "a": "1, 2, 3 and 4",
      "b": "1, 2 and 3 only",
      "c": "2, 3 and 4 only",
      "d": "1 and 4 only"
    },
    "correct_option": "a",
    "explanation": "All matches are correct. Mon district in Nagaland is famous for woodcarving; Nalbari in Assam is renowned for cane and bamboo; Pasighat in Arunachal is noted for indigenous crafts; Tura in Meghalaya is noted for Garo tribal handicrafts."
  },
  {
    "id": "UPSC-PYQ-0021",
    "source_question_number": 26,
    "year": "2006",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Who among the following is a Hindustani classical singer?",
    "options": {
      "a": "Geeta Chandran",
      "b": "Leela Samson",
      "c": "Gangubai Hangal",
      "d": "Swapnasundari"
    },
    "correct_option": "c",
    "explanation": "Gangubai Hangal (1913–2011) was a highly respected Hindustani classical singer of the Kirana Gharana. Geeta Chandran and Leela Samson are Bharatanatyam dancers, while Swapnasundari is a Kuchipudi and Odissi dancer."
  },
  {
    "id": "UPSC-PYQ-0022",
    "source_question_number": 27,
    "year": "2006",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Who among the following was presented with the Sangeet Natak Akademi Ratna Award, 2005 for her lifetime achievement in dance?",
    "options": {
      "a": "Chandralekha",
      "b": "Tanjavur Balasaraswati",
      "c": "Uma Sharma",
      "d": "Yamini Krishnamurthy"
    },
    "correct_option": "d",
    "explanation": "Yamini Krishnamurthy, a legendary Bharatanatyam and Kuchipudi exponent, was conferred with the prestigious Sangeet Natak Akademi Ratna (Fellowship) in 2005."
  },
  {
    "id": "UPSC-PYQ-0023",
    "source_question_number": 28,
    "year": "2004",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Who among the following is well known as an exponent of flute?",
    "options": {
      "a": "Debu Choudhuri",
      "b": "Madhup Mudgal",
      "c": "Ronu Majumdar",
      "d": "Shafaat Ahmad"
    },
    "correct_option": "c",
    "explanation": "Pandit Ronu Majumdar is a world-renowned flautist (Bansuri exponent) of the Hindustani classical tradition. Debu Chaudhuri was a Sitarist, Madhup Mudgal is a vocalist, and Shafaat Ahmad Khan was a Tabla player."
  },
  {
    "id": "UPSC-PYQ-0024",
    "source_question_number": 29,
    "year": "2000",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "The Raga which is sung early in the morning is:",
    "options": {
      "a": "Todi",
      "b": "Darbari",
      "c": "Bhopali",
      "d": "Bhimpalasi"
    },
    "correct_option": "a",
    "explanation": "Raga Todi (commonly Miyan ki Todi) is a standard morning raga sung at sunrise. Darbari is late-night, Bhopali is evening, and Bhimpalasi is afternoon."
  },
  {
    "id": "UPSC-PYQ-0025",
    "source_question_number": 31,
    "year": "1999",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "The paintings of Abanindranath Tagore are classified as:",
    "options": {
      "a": "Realistic",
      "b": "Socialistic",
      "c": "Revivalistic",
      "d": "Impressionistic"
    },
    "correct_option": "c",
    "explanation": "Abanindranath Tagore founded the Bengal School of Art to react against Western academic realism, adopting a 'Revivalistic' style rooted in traditional Indian, Mughal, and Rajput miniature techniques."
  },
  {
    "id": "UPSC-PYQ-0026",
    "source_question_number": 32,
    "year": "1999",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Which one of the following pairs of folk-dance forms and states is NOT correctly matched?",
    "options": {
      "a": "Korku — Maharashtra",
      "b": "Jhummar — Haryana",
      "c": "Thali — Himachal Pradesh",
      "d": "Mukna — Manipur"
    },
    "correct_option": "a",
    "explanation": "All other matches are correct. Korku is a tribal community and associated dance found mainly in Madhya Pradesh and Chhattisgarh. Although they border Maharashtra, Korku as a prominent State folk dance is primarily identified with Madhya Pradesh. (Note: Mukna is a traditional wrestling from Manipur; Jhummar is a folk dance in Haryana; Thali is from Himachal Pradesh)."
  },
  {
    "id": "UPSC-PYQ-0027",
    "source_question_number": 33,
    "year": "1997",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "Which one of the following classical dances traditionally involves a solo performance?",
    "options": {
      "a": "Bharatanatyam",
      "b": "Kuchipudi",
      "c": "Mohiniyattam",
      "d": "Odissi"
    },
    "correct_option": "c",
    "explanation": "Mohiniyattam of Kerala is traditionally performed as a solo dance exclusively by women, focusing on grace and the solo expression of 'lasya' (feminine beauty)."
  },
  {
    "id": "UPSC-PYQ-0028",
    "source_question_number": 35,
    "year": "1995",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 0,
    "section": "Art and Craft in India",
    "question": "The Mughal School of Painting formed the spinal column of various schools of Indian miniature art. Which one of the following painting styles was NOT affected by Mughal painting?",
    "options": {
      "a": "Pahari",
      "b": "Rajasthani",
      "c": "Kangra",
      "d": "Kalighat"
    },
    "correct_option": "d",
    "explanation": "Pahari, Rajasthani, and Kangra miniature styles are highly influenced by the Mughal School. Kalighat painting, which originated in 19th-century Calcutta near the Kalighat temple, was a folk style distinct from the courtly miniature tradition."
  },
  {
    "id": "UPSC-PYQ-0029",
    "source_question_number": 1,
    "year": "2025",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "Who amongst the following are members of the Jury to select the recipient of 'Gandhi Peace Prize'?\nI. The President of India\nII. The Prime Minister of India\nIII. The Chief Justice of India\nIV. The Leader of Opposition in the Lok Sabha\nSelect the correct answer using the code given below.",
    "options": {
      "a": "II and IV only",
      "b": "I, II and III",
      "c": "II, III and IV",
      "d": "I and III only"
    },
    "correct_option": "c",
    "explanation": "The Jury for the Gandhi Peace Prize consists of five members: 1. The Prime Minister of India (as Chairperson), 2. The Chief Justice of India, 3. The Leader of Opposition in the Lok Sabha, 4 & 5. Two other eminent persons. The President of India is not a member of the Jury."
  },
  {
    "id": "UPSC-PYQ-0030",
    "source_question_number": 5,
    "year": "2017",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "Consider the following pairs:\n1. Chaliha Sahib Festival — Sindhis\n2. Nanda Raj Jaat Yatra — Gonds\n3. Wari-Warkari — Santhals\nWhich of the pairs given above is/are correctly matched?",
    "options": {
      "a": "1 only",
      "b": "2 and 3 only",
      "c": "1 and 3 only",
      "d": "None of the above"
    },
    "correct_option": "a",
    "explanation": "Pair 1 is correct: The Chaliha Sahib is a 40-day fast observed by the Sindhi community.\nPair 2 is incorrect: The Nanda Raj Jaat Yatra is a sacred pilgrimage of Uttarakhand, associated with Garhwali/Kumaoni people, not Gonds.\nPair 3 is incorrect: Wari-Warkari is a devotional pilgrimage to Pandharpur in Maharashtra, not associated with the Santhal tribe of Eastern India."
  },
  {
    "id": "UPSC-PYQ-0031",
    "source_question_number": 2,
    "year": "2021",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "With reference to India, the terms 'Halbi, Ho' and 'Kui' pertain to:",
    "options": {
      "a": "Dance forms of Northwest India",
      "b": "Musical instruments",
      "c": "Pre-historic cave paintings",
      "d": "Tribal languages"
    },
    "correct_option": "d",
    "explanation": "Halbi, Ho, and Kui are all indigenous tribal languages spoken by communities in Central and Eastern India (Chhattisgarh, Jharkhand, and Odisha)."
  },
  {
    "id": "UPSC-PYQ-0032",
    "source_question_number": 7,
    "year": "2014",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "With reference to the 'Changpa' community of India, consider the following statements:\n1. They live mainly in the State of Uttarakhand.\n2. They rear the Pashmina goats that yield a fine wool.\n3. They are kept in the category of Scheduled Tribes.\nWhich of the statements given above is/are correct?",
    "options": {
      "a": "1 and 2 only",
      "b": "2 and 3 only",
      "c": "1 and 3 only",
      "d": "1, 2 and 3"
    },
    "correct_option": "b",
    "explanation": "Statement 1 is incorrect: The Changpa are a nomadic pastoralist community living in the high-altitude Changtang plains of Ladakh, not Uttarakhand.\nStatement 2 is correct: They rear the high-quality Changthangi (Pashmina) goats which produce precious cashmere/Pashmina wool.\nStatement 3 is correct: They are classified as Scheduled Tribes in Jammu and Kashmir/Ladakh."
  },
  {
    "id": "UPSC-PYQ-0033",
    "source_question_number": 4,
    "year": "2021",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "Consider the following statements:\n1. 21st February is declared to be the International Mother Language Day by UNICEF.\n2. The demand that Bangla has to be one of the national languages was raised in the Constituent Assembly of Pakistan.\nWhich of the statements given above is/are correct?",
    "options": {
      "a": "1 only",
      "b": "2 only",
      "c": "Both 1 and 2",
      "d": "Neither 1 nor 2"
    },
    "correct_option": "b",
    "explanation": "Statement 1 is incorrect: International Mother Language Day (February 21) was proclaimed by UNESCO in 1999, not UNICEF.\nStatement 2 is correct: The demand for recognizing Bangla as a national language of Pakistan was raised in the Constituent Assembly of Pakistan (e.g., by Dhirendranath Datta in 1948)."
  },
  {
    "id": "UPSC-PYQ-0034",
    "source_question_number": 9,
    "year": "2014",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "A community of people called 'Manganiyars' is well-known for their:",
    "options": {
      "a": "Martial arts in North-East India",
      "b": "Musical tradition in North-West India",
      "c": "Classical vocal music in South India",
      "d": "Pietra dura tradition in Central India"
    },
    "correct_option": "b",
    "explanation": "The Manganiyars are a Muslim community of hereditary folk musicians residing in the Thar Desert of Rajasthan (North-West India), famous for their classical folk music."
  },
  {
    "id": "UPSC-PYQ-0035",
    "source_question_number": 15,
    "year": "2012",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "With reference to the scientific progress of ancient India, which of the statements given below are correct?\n1. Different kinds of specialised surgical instruments were in common use by the 1st century AD.\n2. Transplant of internal organs in the human body had begun by the beginning of 3rd century AD.\n3. The concept of sine of an angle was known in 5th century AD.\n4. The concept of cyclic quadrilaterals was known in the 7th century AD.\nSelect the correct answer using the codes given below:",
    "options": {
      "a": "1 and 2 only",
      "b": "3 and 4 only",
      "c": "1, 3 and 4 only",
      "d": "1, 2, 3 and 4"
    },
    "correct_option": "c",
    "explanation": "Statement 1 is correct: Sushruta Samhita describes over 120 surgical instruments used by the 1st century AD.\nStatement 2 is incorrect: There is no historical evidence of internal organ transplants in the 3rd century AD.\nStatement 3 is correct: Aryabhata introduced the sine (jya) concept in his work Aryabhatiya in the 5th century AD.\nStatement 4 is correct: Brahmagupta (7th century AD) described the properties of cyclic quadrilaterals in Brahmasphutasiddhanta."
  },
  {
    "id": "UPSC-PYQ-0036",
    "source_question_number": 10,
    "year": "2014",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "With reference to the 'Bombay Natural History Society (BNHS)', consider the following statements:\n1. It is an autonomous organization under the Ministry of Environment, Forest and Climate Change.\n2. It strives to conserve nature through action-based research, education and public awareness.\n3. It organizes and conducts nature trails and camps for the general public.\nWhich of the statements given above is/are correct?",
    "options": {
      "a": "1 and 3 only",
      "b": "2 only",
      "c": "2 and 3 only",
      "d": "1, 2 and 3"
    },
    "correct_option": "c",
    "explanation": "Statement 1 is incorrect: BNHS is an independent, non-governmental organization (NGO) founded in 1883, not an autonomous body under the Ministry.\nStatements 2 and 3 are correct: It is one of India's premier conservation and research NGOs, conducting nature trails, public camps, and research."
  },
  {
    "id": "UPSC-PYQ-0037",
    "source_question_number": 15,
    "year": "2009",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "Among the following, who are the Agaria community?",
    "options": {
      "a": "Traditional toddy tappers community of Andhra Pradesh",
      "b": "Traditional fishing community of Maharashtra",
      "c": "Traditional silk-weaving community of Karnataka",
      "d": "Traditional salt pan workers community of Gujarat"
    },
    "correct_option": "d",
    "explanation": "The Agarias are a traditional salt pan worker community living in the Little Rann of Kutch, Gujarat, who have been harvesting salt for generations."
  },
  {
    "id": "UPSC-PYQ-0038",
    "source_question_number": 12,
    "year": "2014",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "The national motto of India, 'Satyameva Jayate' inscribed below the Emblem of India is taken from:",
    "options": {
      "a": "Katha Upanishad",
      "b": "Chandogya Upanishad",
      "c": "Aitareya Upanishad",
      "d": "Mundaka Upanishad"
    },
    "correct_option": "d",
    "explanation": "The national motto 'Satyameva Jayate' (Truth alone triumphs) is taken from the Mundaka Upanishad."
  },
  {
    "id": "UPSC-PYQ-0039",
    "source_question_number": 17,
    "year": "2008",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "What does the Baudhayana theorem (Baudhayana Sulvasutra) relate to?",
    "options": {
      "a": "Lengths of sides of a right-angled triangle",
      "b": "Calculation of the value of pi",
      "c": "Logarithmic calculations",
      "d": "None of the above"
    },
    "correct_option": "a",
    "explanation": "The Baudhayana Sulvasutra (dated c. 800 BC) contains the earliest known statement of what is now called the Pythagorean theorem, relating to the sides of a right-angled triangle."
  },
  {
    "id": "UPSC-PYQ-0040",
    "source_question_number": 18,
    "year": "2008",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "Among the Indian languages, which one is spoken by the maximum number of people in the world after Hindi?",
    "options": {
      "a": "Telugu",
      "b": "Tamil",
      "c": "Bengali",
      "d": "Marathi"
    },
    "correct_option": "c",
    "explanation": "Bengali is the second most spoken language in India (and globally among Indian languages) after Hindi."
  },
  {
    "id": "UPSC-PYQ-0041",
    "source_question_number": 19,
    "year": "2008",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "What is the number of spokes in the Dharma Chakra of the National Flag of India?",
    "options": {
      "a": "16",
      "b": "18",
      "c": "22",
      "d": "24"
    },
    "correct_option": "d",
    "explanation": "The Dharma Chakra in the center of the National Flag of India has 24 spokes, representing the 24 hours of a day and the wheel of progressive law."
  },
  {
    "id": "UPSC-PYQ-0042",
    "source_question_number": 20,
    "year": "2006",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "Indian Airlines (now merged into Air India) once redesigned their logo as a graphic wheel. This logo was inspired by which one of the following?",
    "options": {
      "a": "Hampi Temples",
      "b": "Mamallapuram Temples",
      "c": "Sun Temple, Konark",
      "d": "Khajuraho Temple"
    },
    "correct_option": "c",
    "explanation": "The graphic wheel logo was inspired by the famous chariot wheels of the Sun Temple in Konark, Odisha."
  },
  {
    "id": "UPSC-PYQ-0043",
    "source_question_number": 24,
    "year": "2003",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "Which one of the following statements is INCORRECT?",
    "options": {
      "a": "The National Song Vande Mataram was composed by Bankimchandra Chatterji originally in Bengali.",
      "b": "The National Calendar of India based on Saka era has its 1st Chaitra on 22nd March normally and 21st March in a leap year.",
      "c": "The design of the National Flag of India was adopted by the Constituent Assembly on 22nd July 1947.",
      "d": "The song ‘Jana Gana Mana’, composed originally in Bengali by Rabindranath Tagore was adopted in its Hindi version by the Constituent Assembly on 24th January 1950 as the National Anthem of India."
    },
    "correct_option": "a",
    "explanation": "Statement a is incorrect: The National Song 'Vande Mataram' was composed by Bankim Chandra Chattopadhyay originally in Sanskrit, not Bengali, though it was published within his Bengali novel Anandamath."
  },
  {
    "id": "UPSC-PYQ-0044",
    "source_question_number": 21,
    "year": "2006",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "Match the discoveries/contributions of ancient Indian scholars:\n1. Bhaskaracharya — Time taken by Earth to orbit the Sun\n2. Baudhayana — Calculation of the value of pi\n3. Aryabhata — Invention of the digit zero\n4. Gyandev — The game of snakes and ladders\nWhich of the matches are correct?",
    "options": {
      "a": "1 and 2 only",
      "b": "1, 2, 3 and 4",
      "c": "1 and 3 only",
      "d": "3 and 4 only"
    },
    "correct_option": "b",
    "explanation": "All four are correct matches: Bhaskaracharya II (12th century) calculated the orbital period of the Earth; Baudhayana (8th century BC) gave the value of pi and Baudhayana theorem; Aryabhata (5th century AD) pioneered the zero and place-value system; Sant Gyandev (13th century AD) created the game 'Mokshapat' which became Snakes and Ladders."
  },
  {
    "id": "UPSC-PYQ-0045",
    "source_question_number": 25,
    "year": "2002",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "Chapchar Kut is a festival celebrated in the state of:",
    "options": {
      "a": "Arunachal Pradesh",
      "b": "Assam",
      "c": "Mizoram",
      "d": "Sikkim"
    },
    "correct_option": "c",
    "explanation": "Chapchar Kut is a prominent traditional spring festival celebrated with great fanfare in Mizoram."
  },
  {
    "id": "UPSC-PYQ-0046",
    "source_question_number": 23,
    "year": "2004",
    "chapter_id": 0,
    "chapter": "Art and Culture",
    "section_id": 1,
    "section": "Indian Culture and Heritage",
    "question": "In which one of the following Union Territories do the people of the Onge tribe live?",
    "options": {
      "a": "Andaman and Nicobar Islands",
      "b": "Dadra and Nagar Haveli",
      "c": "Daman and Diu",
      "d": "Lakshadweep"
    },
    "correct_option": "a",
    "explanation": "The Onge tribe is an indigenous Negrito ethnic group native to the Little Andaman island in the Andaman and Nicobar Islands UT."
  },
  {
    "id": "UPSC-PYQ-0047",
    "source_question_number": 1,
    "year": "2023",
    "chapter_id": 1,
    "chapter": "Ancient Indian History",
    "section_id": 2,
    "section": "Politics and Society",
    "question": "With reference to ancient South India, Korkai, Poompuhar, and Muchiri were well known as:",
    "options": {
      "a": "Capital cities",
      "b": "Ports",
      "c": "Centres of iron- and- steel making",
      "d": "Shrines of Jain Tirthankaras"
    },
    "correct_option": "b",
    "explanation": "Korkai (Pandya), Poompuhar (Chola), and Muchiri (Chera, also Muziris) were prominent, highly active ancient port towns along the coasts of South India, facilitating extensive trade with the Roman Empire and Southeast Asia."
  },
  {
    "id": "UPSC-PYQ-0048",
    "source_question_number": 2,
    "year": "2023",
    "chapter_id": 1,
    "chapter": "Ancient Indian History",
    "section_id": 2,
    "section": "Politics and Society",
    "question": "Consider the following dynasties:\n1. Hoysala\n2. Gahadavala\n3. Kakatiya\n4. Yadava\nHow many of the above dynasties established their kingdoms in the early eighth century AD?",
    "options": {
      "a": "Only one",
      "b": "Only two",
      "c": "Only three",
      "d": "None"
    },
    "correct_option": "d",
    "explanation": "None of the listed dynasties established kingdoms in the early 8th century AD. All of them emerged much later, around the 11th to 12th centuries AD: Gahadavalas (late 11th century), Hoysalas (10th-11th century), Yadavas (12th century), and Kakatiyas (12th century)."
  },
  {
    "id": "UPSC-PYQ-0049",
    "source_question_number": 7,
    "year": "2011",
    "chapter_id": 1,
    "chapter": "Ancient Indian History",
    "section_id": 2,
    "section": "Politics and Society",
    "question": "Regarding the Indus Valley Civilization, consider the following statements:\n1. It was predominantly a secular civilization and the religious element, though present, did not dominate the scene.\n2. During this period, cotton was used for manufacturing textiles in India.\nWhich of the statements given above is/are correct?",
    "options": {
      "a": "1 only",
      "b": "2 only",
      "c": "Both 1 and 2",
      "d": "Neither 1 nor 2"
    },
    "correct_option": "c",
    "explanation": "Both statements are correct. The Indus Valley Civilization is noted for its largely secular character; while statues (like the Priest-King) and seals (Pashupati) suggest spiritual elements, there are no giant temples or evidence of a dominating theocracy. Furthermore, Harappans were pioneers in cotton cultivation and textile manufacture, with cotton fabrics found at Mohenjo-daro."
  },
  {
    "id": "UPSC-PYQ-0050",
    "source_question_number": 3,
    "year": "2021",
    "chapter_id": 1,
    "chapter": "Ancient Indian History",
    "section_id": 2,
    "section": "Politics and Society",
    "question": "Consider the following pairs:\n1. Burzahom — Rock-cut shrines\n2. Chandraketugarh — Terracotta art\n3. Ganeshwar — Copper artefacts\nWhich of the pairs given above is/are correctly matched?",
    "options": {
      "a": "1 only",
      "b": "1 and 2 only",
      "c": "2 and 3 only",
      "d": "1, 2 and 3"
    },
    "correct_option": "c",
    "explanation": "Pair 1 is incorrect: Burzahom is a famous Neolithic site in Kashmir known for pit-dwellings and bone tools, not rock-cut shrines.\nPair 2 is correct: Chandraketugarh in West Bengal is highly renowned for its exquisite, detailed Shunga-era terracotta plaques and figurines.\nPair 3 is correct: Ganeshwar in Rajasthan is a key chalcolithic site famous for its abundant copper arrowheads, fish hooks, and artefacts."
  }
];

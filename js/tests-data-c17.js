/* ============================================================
   THE FOREIGN EXPRESS — Cambridge IELTS 17 Academic
   Source: Cambridge IELTS 17 Academic Student's Book with Answers
   © Cambridge University Press & Assessment
   Content used for educational practice purposes.
   ============================================================ */

/* ──────────────────────────────────────────────
   CAMBRIDGE 17 — TEST 1
────────────────────────────────────────────── */

FE_SECTIONS['C17T1-L1'] = {
  type: 'listening',
  title: 'Listening — Buckworth Conservation Group',
  mins: 30,
  chunks: [
    "Peter: Welcome to Buckworth Conservation Group. One regular activity is keeping the beach free of litter, though dogs are banned from the beach itself. At the nature reserve, we maintain paths, installed bird nesting boxes, and next we'll encourage insects and identify species of butterflies. We're also replacing the damaged wall on the southern side.",
    "Peter: For forthcoming events: a week on Saturday we're meeting at Dunsmore Beach car park at low tide to walk across the sands to Ruston Island — bring a picnic and waterproof boots.",
    "Peter: Later this month we have a one-day woodwork session in Hopton Wood, suitable for beginners, starting with wooden spoons. It's on the 17th from 10 am to 3 pm and costs £35 (no camping)."
  ],
  questions: [
    { t: 'fib', q: '1. Beach: making sure the beach does not have ______ on it (ONE WORD).', accept: ['litter'], a: 'litter', why: 'Keep the beach free of litter.', hint: 'Rubbish/trash.' },
    { t: 'fib', q: '2. Beach: no ______ allowed (ONE WORD).', accept: ['dogs'], a: 'dogs', why: 'They are banned from the beach itself.', hint: 'Pets.' },
    { t: 'fib', q: '3. Nature reserve: next task is taking action to attract ______ (ONE WORD).', accept: ['insects'], a: 'insects', why: 'Work on encouraging insects.', hint: 'Small creatures.' },
    { t: 'fib', q: '4. Identifying types of ______ (ONE WORD).', accept: ['butterflies'], a: 'butterflies', why: 'Identify different species of butterflies.', hint: 'Winged insects.' },
    { t: 'fib', q: '5. Building a new ______ (ONE WORD).', accept: ['wall'], a: 'wall', why: 'Replacing the wall on the southern side.', hint: 'Boundary structure.' },
    { t: 'fib', q: '6. Walk across the sands and reach the ______ (ONE WORD).', accept: ['island'], a: 'island', why: 'Walk to Ruston Island.', hint: 'Land surrounded by water.' },
    { t: 'fib', q: '7. Wear appropriate ______ (ONE WORD).', accept: ['boots'], a: 'boots', why: 'Make sure your boots are waterproof.', hint: 'Footwear.' },
    { t: 'fib', q: '8. Woodwork session: suitable for ______ to participate in (ONE WORD).', accept: ['beginners'], a: 'beginners', why: 'Is it OK for beginners? Definitely.', hint: 'First-timers.' },
    { t: 'fib', q: '9. Making ______ out of wood (ONE WORD).', accept: ['spoons'], a: 'spoons', why: 'Starting with wooden spoons.', hint: 'Cutlery.' },
    { t: 'fib', q: '10. Cost of session (no camping): £______ (NUMBER).', accept: ['35', 'thirty-five', 'thirty five'], a: '35', why: 'Charge of £35, including lunch.', hint: 'Price in pounds.' }
  ]
};

FE_SECTIONS['C17T1-R1'] = {
  type: 'reading',
  title: 'Reading — The development of the London underground railway',
  mins: 20,
  passage: `<p><b>The development of the London underground railway</b></p>
<p>In the first half of the 1800s, London's population grew rapidly and streets were full of horse-drawn traffic. Charles Pearson proposed building an underground railway to link overground stations, clear slums, relocate poor workers to suburbs, and provide cheap rail travel. His ideas gained support amongst businessmen, and in 1854 the Metropolitan Railway Company was formed. It had difficulty raising funding, partly due to critical articles in the press. Eventually £1m was raised, and the line from Paddington to Farringdon was built using 'cut and cover' — digging a trench, building brick walls and a brick arch, and laying a two-metre layer of soil on top.</p>
<p>The Metropolitan line, opened on 10 January 1863, was the world's first underground railway, carrying almost 40,000 passengers on its first day. Smoke and fumes remained a problem despite ventilation shafts. By the 1880s, congestion worsened because lines didn't cross the capital's centre, where 'cut and cover' wasn't possible; deep tunnels were required, eventually using electric locomotives.</p>`,
  questions: [
    { t: 'fib', q: "1. London's ______ grew rapidly in the first half of the 1800s (ONE WORD).", accept: ['population'], a: 'population', why: 'London\'s population grew at an astonishing rate.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '2. Move people to better housing in the ______ (ONE WORD).', accept: ['suburbs'], a: 'suburbs', why: 'Relocate poor workers to newly constructed suburbs.', hint: 'Paragraph 1.' },
    { t: 'fib', q: "3. A number of ______ agreed with Pearson's idea (ONE WORD).", accept: ['businessmen'], a: 'businessmen', why: 'Gained support amongst some businessmen.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '4. Difficulty getting the ______ needed for the project (ONE WORD).', accept: ['funding'], a: 'funding', why: 'Difficulty in raising the funding.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '5. Negative articles appeared in the ______ (ONE WORD).', accept: ['press'], a: 'press', why: 'Critical articles printed by the press.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '6. Tunnel was covered with ______ (ONE WORD).', accept: ['soil'], a: 'soil', why: 'A two-metre-deep layer of soil was laid on top.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '7. Other countries had built underground railways before the Metropolitan line opened.', a: 1, why: 'The Metropolitan line was the world\'s first underground railway. FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '8. More people than predicted travelled on the Metropolitan line on the first day.', a: 2, why: 'Almost 40,000 travelled on its first day, but predictions are not mentioned. NOT GIVEN.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '9. The use of ventilation shafts failed to prevent pollution in the tunnels.', a: 0, why: 'Smoke and fumes remained a problem, even though ventilation shafts were added. TRUE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: "10. A different approach from the 'cut and cover' technique was required in London's central area.", a: 0, why: 'Cut and cover was not an option in this part; deep tunnelling was required. TRUE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '11. The windows on City & South London trains were at eye level.', a: 1, why: 'Windows were just below the roof, not at eye level. FALSE.', hint: 'Deep-level trains.' },
    { t: 'tf', q: '12. The City & South London Railway was a financial success.', a: 1, why: 'Did not make a profit. FALSE.', hint: 'Deep-level trains.' },
    { t: 'tf', q: "13. Trains on the 'Tuppenny Tube' nearly always ran on time.", a: 2, why: 'Punctuality is not stated. NOT GIVEN.', hint: 'Check passage.' }
  ]
};

FE_SECTIONS['C17T1-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 17 Test 1 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Norbiton Industrial Area Redevelopment',
      mins: 20,
      prompt: 'The maps below show an industrial area in the town of Norbiton, and planned future development of the site.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Area', 'Now', 'Planned Future Development'],
        ['Centre / South', 'Factories & roundabout', 'Housing, Shops, Medical centre, Playground, School'],
        ['North (across river)', 'Farmland', 'Bridge over river leading to new Housing']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Taking Risks in Life',
      mins: 40,
      prompt: 'It is important for people to take risks, both in their professional lives and their personal lives.\n\nDo you think the advantages of taking risks outweigh the disadvantages?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C17T1-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 17 Test 1',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'History',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What did you study in history lessons when you were at school?',
        '2. Did you enjoy studying history at school?',
        '3. How often do you watch TV programmes about history now?',
        '4. What period in history would you like to learn more about?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — Childhood Neighbourhood',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe the neighbourhood you lived in when you were a child.',
        '• where in your town/city the neighbourhood was',
        '• what kind of people lived there',
        '• what it was like to live in this neighbourhood',
        '• and explain whether you would like to live in this neighbourhood in the future.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Neighbours / Facilities in Cities',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What sort of things can neighbours do to help each other?',
        '2. How well do people generally know their neighbours in your country?',
        '3. How important do you think it is to have good neighbours?',
        '4. Which facilities are most important to people living in cities?',
        '5. How does shopping in small local shops differ from shopping in large city centre shops?',
        '6. Do you think that children should always go to the school nearest to where they live?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 17 — TEST 2
────────────────────────────────────────────── */

FE_SECTIONS['C17T2-L1'] = {
  type: 'listening',
  title: 'Listening — Voluntary Work in Southoe Village',
  mins: 30,
  chunks: [
    "Jane: Hello, Jane Fairbanks speaking. Frank: I'm Frank Pritchard, recently retired and looking to volunteer. Jane: At the village library, we need help collecting donated and borrowed books, and keeping records of books up to date. The library is in the West Room in the village hall.",
    "Jane: Our lunch club for elderly people always needs drivers to help with transport, and we'd love help with hobbies like art groups. For individual residents next week, Mrs Carroll needs a lift to the hospital on Tuesday, and we need help weeding in the garden at Mr Selsbury's house.",
    "Jane: For village social events: on 19 Oct there's a quiz in the village hall, on 18 Nov a dance (selling tickets), and on New Year's Eve a party at Mountfort Hotel (designing the poster)."
  ],
  questions: [
    { t: 'fib', q: '1. Library: help with ______ books (ONE WORD).', accept: ['collecting'], a: 'collecting', why: 'Get involved in collecting them.', hint: 'Picking up.' },
    { t: 'fib', q: '2. Keep ______ of books up to date (ONE WORD).', accept: ['records'], a: 'records', why: 'Records that we keep of the books.', hint: 'Logs/entries.' },
    { t: 'fib', q: '3. Library is in the ______ Room in the village hall (ONE WORD).', accept: ['West'], a: 'West', why: 'The West Room.', hint: 'Compass direction.' },
    { t: 'fib', q: '4. Lunch club: help by providing ______ (ONE WORD).', accept: ['transport'], a: 'transport', why: 'I could help with transport.', hint: 'Driving people.' },
    { t: 'fib', q: '5. Help with hobbies such as ______ (ONE WORD).', accept: ['art'], a: 'art', why: 'If there are any art groups.', hint: 'Creative hobby.' },
    { t: 'fib', q: '6. Taking Mrs Carroll to ______ (ONE WORD).', accept: ['hospital'], a: 'hospital', why: 'Needs a lift to the hospital.', hint: 'Medical building.' },
    { t: 'fib', q: "7. Work in the ______ at Mr Selsbury's house (ONE WORD).", accept: ['garden'], a: 'garden', why: 'Weeding in his garden.', hint: 'Outdoor area.' },
    { t: 'fib', q: '8. 19 Oct event: ______ (ONE WORD).', accept: ['quiz'], a: 'quiz', why: 'A quiz in the village hall.', hint: 'Trivia competition.' },
    { t: 'fib', q: '9. 18 Nov: help needed selling ______ (ONE WORD).', accept: ['tickets'], a: 'tickets', why: 'Selling tickets.', hint: 'Entry passes.' },
    { t: 'fib', q: "10. New Year's Eve: designing the ______ (ONE WORD).", accept: ['poster'], a: 'poster', why: 'Designing the poster.', hint: 'Promotional sign.' }
  ]
};

FE_SECTIONS['C17T2-R1'] = {
  type: 'reading',
  title: 'Reading — The Dead Sea Scrolls',
  mins: 20,
  passage: `<p><b>The Dead Sea Scrolls</b></p>
<p>In late 1946 or early 1947, three Bedouin teenagers near Qumran tossed a rock into a cliff opening, heard a shattering sound, and entered the cave to find large clay jars containing scrolls. They sold seven scrolls to a local dealer; archaeologists later unearthed tens of thousands of fragments from 10 nearby caves. Written between 150 BCE and 70 CE, their origin is still debated, though the prevailing theory links them to a devout Jewish sect called the Essenes. Most texts are in Hebrew, with some in Aramaic and Greek translations. Nearly all are parchment or papyrus, except the Copper Scroll (3Q15), which uses unconventional vocabulary and odd spelling to list 64 treasure caches. In 1948, Archbishop Mar Samuel bought four scrolls for under $100 and unsuccessfully offered them to Yale and other universities until placing a 1954 Wall Street Journal ad; Yigael Yadin bought them back for Jerusalem. In 2017, University of Haifa researchers deciphered a scroll revealing annual occasions in Qumran.</p>`,
  questions: [
    { t: 'fib', q: '1. A teenager threw a ______ into an opening in a cliff (ONE WORD).', accept: ['rock'], a: 'rock', why: 'Tossed a rock into an opening on the side of a cliff.', hint: 'Stone.' },
    { t: 'fib', q: '2. He and his companions entered the ______ (ONE WORD).', accept: ['cave'], a: 'cave', why: 'Later entered the cave.', hint: 'Underground opening.' },
    { t: 'fib', q: '3. Found large ______ jars containing scrolls (ONE WORD).', accept: ['clay'], a: 'clay', why: 'Collection of large clay jars.', hint: 'Pottery material.' },
    { t: 'fib', q: '4. Thought to belong to a group called the ______ (ONE WORD).', accept: ['Essenes'], a: 'Essenes', why: 'Group called the Essenes.', hint: 'Jewish sect.' },
    { t: 'fib', q: '5. Majority of texts are written in ______ (ONE WORD).', accept: ['Hebrew'], a: 'Hebrew', why: 'Majority of the texts are in Hebrew.', hint: 'Language.' },
    { t: 'tf', q: '6. The Bedouin teenagers were disappointed by how little money they received for them.', a: 2, why: 'Sold for a small sum, but their feelings are not stated. NOT GIVEN.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '7. There is agreement among academics about the origin of the Dead Sea Scrolls.', a: 1, why: 'Still the subject of scholarly debate even today. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '8. Most of the books of the Bible written on the scrolls are incomplete.', a: 0, why: 'Only Isaiah is preserved as an entire book; the rest are fragments. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '9. The information on the Copper Scroll is written in an unusual way.', a: 0, why: 'Using an unconventional vocabulary and odd spelling. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '10. Mar Samuel was given some of the scrolls as a gift.', a: 1, why: 'He acquired them by paying less than $100. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '11. In the early 1950s, a number of educational establishments in the US were keen to buy scrolls from Mar Samuel.', a: 1, why: 'He unsuccessfully offered them to a number of universities. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '12. The scroll pieced together in 2017 contains information about annual occasions 2,000 years ago.', a: 0, why: 'Provides insight into the community calendar/occasions. TRUE.', hint: 'Final sentence.' },
    { t: 'tf', q: '13. Academics at the University of Haifa are currently researching how to decipher the final scroll.', a: 2, why: 'Current research on a final scroll is not stated. NOT GIVEN.', hint: 'Final sentence.' }
  ]
};

FE_SECTIONS['C17T2-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 17 Test 2 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Police Budget (2017–2018)',
      mins: 20,
      prompt: 'The table and charts below give information on the police budget for 2017 and 2018 in one area of Britain. The table shows where the money came from and the charts show how it was distributed.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Source / Spending', '2017', '2018'],
        ['National Government (£m)', '175.5', '177.8'],
        ['Local Taxes (£m)', '91.2', '102.3'],
        ['Other Sources (£m)', '38.0', '38.5'],
        ['Salaries (officers & staff)', '75%', '69%'],
        ['Technology', '8%', '14%'],
        ['Buildings & Transport', '17%', '17%']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Children & Smartphones',
      mins: 40,
      prompt: 'Some children spend hours every day on their smartphones.\n\nWhy is this the case? Do you think this is a positive or a negative development?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C17T2-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 17 Test 2',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Reading',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Did you have a favourite book when you were a child?',
        '2. How much reading do you do for your work/studies?',
        '3. What kinds of books do you read for pleasure?',
        '4. Do you prefer to read a newspaper or a magazine online, or to buy a copy?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Big City You Would Like to Visit',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a big city you would like to visit.',
        '• which big city you would like to visit',
        '• how you would travel there',
        '• what you would do there',
        '• and explain why you would like to visit this big city.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Visiting Cities on Holiday / The Growth of Cities',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What are the most interesting things to do while visiting cities on holiday?',
        '2. Why can it be expensive to visit cities on holiday?',
        '3. Do you think it is better to visit cities alone or in a group with friends?',
        '4. Why have cities increased in size in recent years?',
        '5. What are the challenges created by ever-growing cities?',
        '6. In what ways do you think cities of the future will be different to cities today?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 17 — TEST 3
────────────────────────────────────────────── */

FE_SECTIONS['C17T3-L1'] = {
  type: 'listening',
  title: 'Listening — Advice on Surfing Holidays',
  mins: 30,
  chunks: [
    "Jack: Surfing is great for family holidays in the summer, though you need to be quite fit. In Ireland, Lahinch in County Clare has good quality hotels and surf schools, with famous cliffs nearby. In County Mayo, there's a good surf school at Carrowniskey beach, where the surf camp lasts for one week and you can explore the local bay by kayak.",
    "Jack: The best month to go is September, when average summer temperatures are around 19 degrees. Hiring a wetsuit and surfboard costs 30 euros per day, and it's advisable to hire boots for warmth."
  ],
  questions: [
    { t: 'fib', q: '1. Recommends surfing for ______ holidays in the summer (ONE WORD).', accept: ['family'], a: 'family', why: 'Family holidays in the summer.', hint: 'With parents and kids.' },
    { t: 'fib', q: '2. Need to be quite ______ (ONE WORD).', accept: ['fit'], a: 'fit', why: 'Need to be quite fit.', hint: 'Physical condition.' },
    { t: 'fib', q: '3. Lahinch has good quality ______ and surf schools (ONE WORD).', accept: ['hotels'], a: 'hotels', why: 'Good quality hotels.', hint: 'Accommodation.' },
    { t: 'fib', q: '4. Good surf school at ______ beach (ONE WORD).', accept: ['Carrowniskey'], a: 'Carrowniskey', why: 'Carrowniskey beach.', hint: 'Irish beach name.' },
    { t: 'fib', q: '5. Surf camp lasts for one ______ (ONE WORD).', accept: ['week'], a: 'week', why: 'Lasts for one week.', hint: '7 days.' },
    { t: 'fib', q: '6. Can explore the local ______ by kayak (ONE WORD).', accept: ['bay'], a: 'bay', why: 'Explore the local bay.', hint: 'Coastal inlet.' },
    { t: 'fib', q: '7. Best month to go: ______ (ONE WORD).', accept: ['September'], a: 'September', why: 'Best month is September.', hint: 'Month.' },
    { t: 'fib', q: '8. Average temperature in summer: approx. ______ degrees (NUMBER).', accept: ['19', 'nineteen'], a: '19', why: 'Approx. 19 degrees.', hint: 'Temperature.' },
    { t: 'fib', q: '9. Wetsuit and surfboard: ______ euros per day (NUMBER).', accept: ['30', 'thirty'], a: '30', why: '30 euros per day.', hint: 'Daily rental.' },
    { t: 'fib', q: '10. Advisable to hire ______ for warmth (ONE WORD).', accept: ['boots'], a: 'boots', why: 'Hire boots for warmth.', hint: 'Footwear.' }
  ]
};

FE_SECTIONS['C17T3-R1'] = {
  type: 'reading',
  title: 'Reading — The thylacine',
  mins: 20,
  passage: `<p><b>The thylacine</b></p>
<p>The extinct thylacine (Tasmanian tiger) looked rather like a dog with stripes along its body and tail. It had an entirely carnivorous diet and probably depended mainly on scent when hunting. Like other marsupials, its young spent their first months inside the mother's pouch. The last evidence on mainland Australia is a 3,100-year-old fossil; it likely went extinct there due to dingoes. In Tasmania, decline was partly caused by reduction in habitat and available food, plus bounty hunters killing significant numbers from the 1830s onwards.</p>
<p>Only one successful zoo breeding occurred (Melbourne Zoo, 1899). John Gould predicted its demise between 1848 and 1863, yet little concern was expressed by scientists in the early 1900s. In 1914 T.T. Flynn suggested placing some on an island; in 1929 protection was passed for December only, when it was already on the edge of extinction. The last known wild thylacine was shot in 1930, leaving only captive specimens until the last died in Hobart Zoo on 7 September 1936.</p>`,
  questions: [
    { t: 'fib', q: '1. Ate an entirely ______ diet (ONE WORD).', accept: ['carnivorous'], a: 'carnivorous', why: 'Entirely carnivorous diet.', hint: 'Meat-eating.' },
    { t: 'fib', q: '2. Probably depended mainly on ______ when hunting (ONE WORD).', accept: ['scent'], a: 'scent', why: 'Depended mainly on scent.', hint: 'Smell.' },
    { t: 'fib', q: "3. Young spent first months inside its mother's ______ (ONE WORD).", accept: ['pouch'], a: 'pouch', why: 'Inside its mother\'s pouch.', hint: 'Marsupial feature.' },
    { t: 'fib', q: '4. Last evidence in mainland Australia is a 3,100-year-old ______ (ONE WORD).', accept: ['fossil'], a: 'fossil', why: '3,100-year-old fossil.', hint: 'Preserved remains.' },
    { t: 'fib', q: '5. Reduction in ______ and available food caused decline in Tasmania (ONE WORD).', accept: ['habitat'], a: 'habitat', why: 'Reduction in habitat.', hint: 'Living area.' },
    { t: 'tf', q: '6. Significant numbers of thylacines were killed by humans from the 1830s onwards.', a: 0, why: 'Bounty hunters killed significant numbers from the 1830s. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '7. Several thylacines were born in zoos during the late 1800s.', a: 1, why: 'There was only one successful attempt to breed a thylacine in captivity (1899). FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: "8. John Gould's prediction about the thylacine surprised some biologists.", a: 2, why: 'Biologists\' surprise is not stated. NOT GIVEN.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '9. In the early 1900s, many scientists became worried about the possible extinction of the thylacine.', a: 1, why: 'Little public pressure, nor was much concern expressed by scientists. FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: "10. T.T. Flynn's proposal to rehome captive thylacines on an island proved to be impractical.", a: 2, why: 'Whether it proved impractical is not stated. NOT GIVEN.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '11. Reasonable numbers existed when legislation protecting them during breeding season was passed.', a: 1, why: 'The species was already on the very edge of extinction in 1929. FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '12. From 1930 to 1936, the only known living thylacines were all in captivity.', a: 0, why: 'Last wild one shot in 1930, leaving just captive specimens until 1936. TRUE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '13. Attempts to find living thylacines are now rarely made.', a: 2, why: 'Whether searches are now rarely made is not stated. NOT GIVEN.', hint: 'Check passage.' }
  ]
};

FE_SECTIONS['C17T3-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 17 Test 3 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Family Weekly Income Spending (1968 vs 2018)',
      mins: 20,
      prompt: 'The chart below gives information about how families in one country spent their weekly income in 1968 and in 2018.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Category', '1968 (% of income)', '2018 (% of income)'],
        ['Food', '35%', '17%'],
        ['Housing', '10%', '19%'],
        ['Fuel & Power', '6%', '4%'],
        ['Clothing & Footwear', '10%', '5%'],
        ['Household Goods', '8%', '8%'],
        ['Personal Goods', '8%', '4%'],
        ['Transport', '8%', '14%'],
        ['Leisure', '9%', '22%']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Should Professionals Work Where They Trained?',
      mins: 40,
      prompt: 'Some people believe that professionals, such as doctors and engineers, should be required to work in the country where they did their training. Others believe they should be free to work in another country if they wish.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C17T3-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 17 Test 3',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Drinks',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What do you like to drink with your dinner?',
        '2. Do you drink a lot of water every day?',
        '3. Do you prefer drinking tea or coffee?',
        '4. If people visit you in your home, what do you usually offer them to drink?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Monument You Like',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a monument (e.g., a statue or sculpture) that you like.',
        '• what this monument is',
        '• where this monument is',
        '• what it looks like',
        '• and explain why you like this monument.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Public Monuments / Architecture',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What kinds of monuments do tourists in your country enjoy visiting?',
        '2. Why do you think there are often statues of famous people in public places?',
        '3. Do you agree that old monuments and buildings should always be preserved?',
        '4. Why is architecture such a popular university subject?',
        '5. In what ways has the design of homes changed in recent years?',
        "6. To what extent does the design of buildings affect people's moods?"
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 17 — TEST 4
────────────────────────────────────────────── */

FE_SECTIONS['C17T4-L1'] = {
  type: 'listening',
  title: 'Listening — Easy Life Cleaning Services',
  mins: 30,
  chunks: [
    "Easy Life Cleaning Services: Our basic package cleans all surfaces, all floors throughout the apartment, and shower, sinks, and toilet. Every week we also clean the fridge and iron clothes — shirts only.",
    "Every month we clean all the windows from the inside and wash down the balcony. We can organise a plumber or an electrician if necessary, and offer a special service for customers allergic to dust.",
    "Before being hired, all cleaners have a background check carried out by the police, references are required, and all cleaners are given training for two weeks. Customers send a review after each visit."
  ],
  questions: [
    { t: 'fib', q: '1. Basic package: cleaning the ______ throughout the apartment (ONE WORD).', accept: ['floors', 'floor'], a: 'floors', why: 'Cleaning the floors throughout.', hint: 'Walking surface.' },
    { t: 'fib', q: '2. Every week: cleaning the ______ (ONE WORD).', accept: ['fridge'], a: 'fridge', why: 'Cleaning the fridge.', hint: 'Kitchen appliance.' },
    { t: 'fib', q: '3. Ironing clothes — ______ only (ONE WORD).', accept: ['shirts'], a: 'shirts', why: 'Shirts only.', hint: 'Upper garment.' },
    { t: 'fib', q: '4. Every month: cleaning all the ______ from the inside (ONE WORD).', accept: ['windows'], a: 'windows', why: 'Cleaning all the windows.', hint: 'Glass openings.' },
    { t: 'fib', q: '5. Washing down the ______ (ONE WORD).', accept: ['balcony'], a: 'balcony', why: 'Washing down the balcony.', hint: 'Outdoor platform.' },
    { t: 'fib', q: '6. Can organise a plumber or an ______ if necessary (ONE WORD).', accept: ['electrician'], a: 'electrician', why: 'Plumber or electrician.', hint: 'Wiring specialist.' },
    { t: 'fib', q: '7. Special cleaning service for customers allergic to ______ (ONE WORD).', accept: ['dust'], a: 'dust', why: 'Allergic to dust.', hint: 'Fine particles.' },
    { t: 'fib', q: '8. Background check carried out by the ______ (ONE WORD).', accept: ['police'], a: 'police', why: 'Background check by the police.', hint: 'Law enforcement.' },
    { t: 'fib', q: '9. All cleaners are given ______ for two weeks (ONE WORD).', accept: ['training'], a: 'training', why: 'Given training for two weeks.', hint: 'Preparation.' },
    { t: 'fib', q: '10. Customers send a ______ after each visit (ONE WORD).', accept: ['review'], a: 'review', why: 'Send a review after each visit.', hint: 'Feedback.' }
  ]
};

FE_SECTIONS['C17T4-R1'] = {
  type: 'reading',
  title: 'Reading — Bats to the rescue',
  mins: 20,
  passage: `<p><b>Bats to the rescue</b></p>
<p>Madagascar's forests are being converted to agricultural land at 1% a year, fuelled by rice cultivation because insect pests destroy vast quantities of crops, leading subsistence farmers to clear forest for new paddy fields. Cambridge zoologist Ricardo Rocha studied farmland bordering Ranomafana National Park using ultrasonic recorders and DNA barcoding of bat droppings. Bat activity was 7 times higher over flat rice fields and 16 times higher over fields on hills. Six indigenous bat species prey on rice pests (such as paddy swarming caterpillars and grass webworms), as well as pests of coffee, sugarcane, macadamia nuts and citrus fruit, plus mosquitoes and blackflies.</p>
<p>However, local attitudes to bats are mixed: when food is scarce they provide protein, yet the buildings where they roost become unclean, and bats play an important role in local culture. Rocha recommends farmers provide special houses (bat boxes) to support the bat population.</p>`,
  questions: [
    { t: 'tf', q: '1. Many Madagascan forests are being destroyed by attacks from insects.', a: 1, why: 'Forests are cleared by farmers for paddy fields, not directly destroyed by insects. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '2. Loss of habitat has badly affected insectivorous bats in Madagascar.', a: 1, why: 'Several insectivorous bats are currently thriving. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '3. Ricardo Rocha has carried out studies of bats in different parts of the world.', a: 2, why: 'Only his Madagascar study is mentioned. NOT GIVEN.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '4. Habitat modification has resulted in indigenous bats becoming useful to farmers.', a: 0, why: 'Taking advantage of habitat modification to hunt rice pests. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '5. The Malagasy mouse-eared bat is more common than other indigenous bat species.', a: 2, why: 'No population comparison among bat species is made. NOT GIVEN.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '6. Bats may feed on paddy swarming caterpillars and grass webworms.', a: 0, why: 'Six species prey on rice pests including paddy swarming caterpillars and grass webworms. TRUE.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '7. DNA analysis of bat ______ (ONE WORD).', accept: ['droppings'], a: 'droppings', why: 'Analyse droppings collected from bats.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '8. Ate pests of rice, ______, sugarcane, nuts and fruit (ONE WORD).', accept: ['coffee'], a: 'coffee', why: 'Black twig borer which infests coffee plants.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '9. Prevent spread of disease by eating ______ and blackflies (ONE WORD).', accept: ['mosquitoes'], a: 'mosquitoes', why: 'Feed on mosquitoes and blackflies.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '10. They provide food rich in ______ (ONE WORD).', accept: ['protein'], a: 'protein', why: 'Crucial source of protein.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '11. Buildings where they roost become ______ (ONE WORD).', accept: ['unclean'], a: 'unclean', why: 'Buildings become unclean.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '12. They play an important role in local ______ (ONE WORD).', accept: ['culture'], a: 'culture', why: 'Important role in local culture.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '13. Farmers should provide special ______ to support the bat population (ONE WORD).', accept: ['houses'], a: 'houses', why: 'Provide special houses (bat boxes).', hint: 'Final sentence.' }
  ]
};

FE_SECTIONS['C17T4-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 17 Test 4 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Shop Closures and Openings (2011–2018)',
      mins: 20,
      prompt: 'The graph below shows the number of shops that closed and the number of new shops that opened in one country between 2011 and 2018.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Year', 'Closures', 'Openings'],
        ['2011', '6,400', '8,500'],
        ['2012', '6,000', '4,000'],
        ['2013', '7,200', '4,800'],
        ['2014', '6,600', '6,100'],
        ['2015', '600', '4,000'],
        ['2016', '5,200', '4,000'],
        ['2017', '5,100', '3,900'],
        ['2018', '5,200', '3,000']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Alternative Medicines vs Doctors',
      mins: 40,
      prompt: 'Nowadays, a growing number of people with health problems are trying alternative medicines and treatments instead of visiting their usual doctor.\n\nDo you think this is a positive or a negative development?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C17T4-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 17 Test 4',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Maps',
      prepSec: 0,
      answerSec: 300,
      questions: [
        "1. Do you think it's better to use a paper map or a map on your phone?",
        '2. When was the last time you needed to use a map?',
        '3. If you visit a new city, do you always use a map to find your way around?',
        '4. In general, do you find it easy to read maps?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — Doing Something in a Hurry',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe an occasion when you had to do something in a hurry.',
        '• what you had to do',
        '• why you had to do this in a hurry',
        '• how well you did this',
        '• and explain how you felt about having to do this in a hurry.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Arriving Late / Managing Study Time',
      prepSec: 0,
      answerSec: 300,
      questions: [
        "1. Do you think it's OK to arrive late when meeting a friend?",
        '2. What should happen to people who arrive late for work?',
        "3. Can you suggest how people can make sure they don't arrive late?",
        '4. Is it better to study for long periods or in shorter blocks of time?',
        '5. What are the likely effects of students not managing their study time well?',
        '6. How important is it for students to have enough leisure time?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   REGISTER ALL CAMBRIDGE 17 TESTS IN FE_TESTS
────────────────────────────────────────────── */

[1, 2, 3, 4].forEach(t => {
  FE_TESTS[`C17-T${t}-L`] = { name: `Cambridge 17 · Test ${t} Listening`, skill: 'li', mins: 30, secs: [`C17T${t}-L1`] };
  FE_TESTS[`C17-T${t}-R`] = { name: `Cambridge 17 · Test ${t} Reading`,   skill: 'rd', mins: 20, secs: [`C17T${t}-R1`] };
  FE_TESTS[`C17-T${t}-W`] = { name: `Cambridge 17 · Test ${t} Writing`,   skill: 'wr', mins: 60, secs: [`C17T${t}-W1`] };
  FE_TESTS[`C17-T${t}-S`] = { name: `Cambridge 17 · Test ${t} Speaking`,  skill: 'sp', mins: 14, secs: [`C17T${t}-S1`] };
  FE_TESTS[`C17-T${t}-F`] = { name: `Cambridge 17 · Test ${t} Full Suite`, skill: 'full', mins: 110, secs: [`C17T${t}-L1`, `C17T${t}-R1`, `C17T${t}-W1`] };
});

/* ============================================================
   THE FOREIGN EXPRESS — Cambridge IELTS 11 Academic
   Source: Cambridge IELTS 11 Academic Student's Book with Answers
   © Cambridge University Press & Assessment
   Content used for educational practice purposes.
   ============================================================ */

/* ──────────────────────────────────────────────
   CAMBRIDGE 11 — TEST 1
────────────────────────────────────────────── */

FE_SECTIONS['C11T1-L1'] = {
  type: 'listening',
  title: 'Listening — Hiring a Public Room',
  mins: 30,
  chunks: [
    "Woman: I'm organising a charity dinner on September 1st and want to hire a room. Official: We have the Main Hall seating 200, or the Charlton Room — spelled C-H-A-R-L-T-O-N — which seats 100. For Saturday evening, the Main Hall costs £115, plus a £250 deposit paid in cash. That includes tables, chairs, and parking, though use of the kitchen is £25 extra.",
    "Official: Before the event, you'll need a music licence if you're having music during the meal, and you should contact the caretaker, Mr Evans, a week or ten days before to arrange entry.",
    "Official: During the event, the building is no smoking. If you have a band, they should park round the back and use the stage door. After the event, you'll need the code for the locked cleaning cupboard, the floors have to be washed (not just swept), and any decorations must be taken down afterwards."
  ],
  questions: [
    { t: 'fib', q: '1. The ______ Room seats 100 (ONE WORD).', accept: ['Charlton'], a: 'Charlton', why: 'The Charlton Room — C-H-A-R-L-T-O-N.', hint: 'Room name.' },
    { t: 'fib', q: '2. Cost of Main Hall for Saturday evening: £______ (NUMBER).', accept: ['115', 'one hundred fifteen', 'one hundred and fifteen'], a: '115', why: 'From 6 pm to midnight that would be £115.', hint: 'Weekend evening price.' },
    { t: 'fib', q: '3. £250 deposit (______ payment is required) (ONE WORD).', accept: ['cash'], a: 'cash', why: 'We do insist that this is paid in cash.', hint: 'Payment method.' },
    { t: 'fib', q: '4. Cost includes tables, chairs, and also ______ (ONE WORD).', accept: ['parking'], a: 'parking', why: 'Parking is included in the hire cost.', hint: 'Where guests leave cars.' },
    { t: 'fib', q: '5. Before the event: will need a ______ licence (ONE WORD).', accept: ['music'], a: 'music', why: 'Getting a music licence if you are planning to have music.', hint: 'Type of entertainment.' },
    { t: 'fib', q: '6. Contact caretaker (Mr Evans) in advance to arrange ______ (ONE WORD).', accept: ['entry'], a: 'entry', why: 'To arrange entry to the building.', hint: 'Getting inside.' },
    { t: 'fib', q: '7. The band should use the ______ door at the back (ONE WORD).', accept: ['stage'], a: 'stage', why: 'Use the stage door at the back.', hint: 'Back entrance for performers.' },
    { t: 'fib', q: '8. After the event: need to know the ______ for the cleaning cupboard (ONE WORD).', accept: ['code'], a: 'code', why: 'You will be informed of the code you need to open that.', hint: 'Number/PIN to unlock.' },
    { t: 'fib', q: '9. The ______ must be washed and rubbish placed in black bags (ONE WORD).', accept: ['floors', 'floor'], a: 'floors', why: 'Actually they have to be washed, not just swept.', hint: 'Ground surface.' },
    { t: 'fib', q: '10. All ______ must be taken down (ONE WORD).', accept: ['decorations', 'decoration'], a: 'decorations', why: 'Yes, you can have decorations, but you must take them down afterwards.', hint: 'Party ornaments.' }
  ]
};

FE_SECTIONS['C11T1-R1'] = {
  type: 'reading',
  title: 'Reading — Crop-growing skyscrapers',
  mins: 20,
  passage: `<p><b>Crop-growing skyscrapers</b></p>
<p>By the year 2050, nearly 80% of the Earth's population will live in urban centres. Applying the most conservative estimates to current demographic trends, the human population will increase by about three billion people by then. An estimated 10⁹ hectares of new land (about 20% larger than Brazil) will be needed to grow enough food to feed them, if traditional farming methods continue as they are practised today. At present, throughout the world, over 80% of the land that is suitable for raising crops is in use. Historically, some 15% of that has been laid waste by poor management practices.</p>
<p>The concept of indoor farming is not new, since hothouse production of tomatoes and other produce has been in vogue for some time. What is new is the urgent need to scale up this technology. One proposal is for the 'Vertical Farm': multi-storey buildings in which food crops are grown in environmentally controlled conditions. Situated in the heart of urban centres, they would drastically reduce the amount of transportation required to bring food to consumers.</p>
<p>It took humans 10,000 years to learn how to grow most of the crops we now take for granted. Along the way, we despoiled most of the land we worked. Now, due to a rapidly changing climate, massive floods, long droughts, hurricanes and severe monsoons take their toll each year, destroying millions of tons of valuable crops.</p>
<p>Supporters of vertical farming claim crops would be produced all year round in artificially controlled, optimum growing conditions, with no weather-related crop failures. All the food could be grown organically, eliminating the need for herbicides, pesticides and fertilisers. The system would greatly reduce the incidence of many infectious diseases acquired at the agricultural interface. Although the system would consume energy, it would return energy to the grid via methane generation from composting non-edible parts of plants. It would also dramatically reduce fossil fuel use, by cutting out the need for tractors, ploughs and shipping.</p>
<p>A major drawback of vertical farming, however, is that the plants would require artificial light. Generating enough light could be prohibitively expensive, unless cheap, renewable energy is available. One variation that has been developed is to grow plants in stacked trays that move on rails so they get enough sunlight. While it is possible that much of our food will be grown in skyscrapers in future, most experts currently believe it is far more likely that we will simply use the space available on urban rooftops.</p>`,
  questions: [
    { t: 'fib', q: '1. Some food plants, including ______, are already grown indoors (ONE WORD).', accept: ['tomatoes'], a: 'tomatoes', why: 'Hothouse production of tomatoes and other produce has been in vogue.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '2. Vertical farms would be located in ______ ______, reducing transport distances (TWO WORDS).', accept: ['urban centres', 'urban centers'], a: 'urban centres', why: 'Situated in the heart of urban centres.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '3. Vertical farms could use methane from plants and animals to produce ______ (ONE WORD).', accept: ['energy'], a: 'energy', why: 'Return energy to the grid via methane generation.', hint: 'Paragraph 4.' },
    { t: 'fib', q: '4. The consumption of ______ ______ would be cut because agricultural vehicles would be unnecessary (TWO WORDS).', accept: ['fossil fuel'], a: 'fossil fuel', why: 'Dramatically reduce fossil fuel use, by cutting out tractors, ploughs and shipping.', hint: 'Paragraph 4.' },
    { t: 'fib', q: '5. The fact that vertical farms would need ______ light is a disadvantage (ONE WORD).', accept: ['artificial'], a: 'artificial', why: 'A major drawback is that the plants would require artificial light.', hint: 'Paragraph 5.' },
    { t: 'fib', q: '6. One form of vertical farming involves planting in ______ ______ which are not fixed (TWO WORDS).', accept: ['stacked trays', 'trays'], a: 'stacked trays', why: 'Grow plants in stacked trays that move on rails.', hint: 'Paragraph 5.' },
    { t: 'fib', q: '7. The most probable development is that food will be grown on ______ ______ in towns and cities (TWO WORDS).', accept: ['urban rooftops', 'rooftops'], a: 'urban rooftops', why: 'Far more likely that we will simply use the space available on urban rooftops.', hint: 'Final sentence.' },
    { t: 'tf', q: "8. Methods for predicting the Earth's population have recently changed.", a: 2, why: 'Demographic trends are mentioned, but changes in prediction methods are not stated. NOT GIVEN.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '9. Human beings are responsible for some of the destruction to food-producing land.', a: 0, why: '15% has been laid waste by poor management practices; we despoiled most of the land we worked. TRUE.', hint: 'Paragraphs 1 & 3.' },
    { t: 'tf', q: '10. The crops produced in vertical farms will depend on the season.', a: 1, why: 'Crops would be produced all year round. FALSE.', hint: 'Paragraph 4.' },
    { t: 'tf', q: '11. Some damage to food crops is caused by climate change.', a: 0, why: 'Due to a rapidly changing climate, floods, droughts, hurricanes and monsoons destroy crops. TRUE.', hint: 'Paragraph 3.' },
    { t: 'tf', q: '12. Fertilisers will be needed for certain crops in vertical farms.', a: 1, why: 'Eliminating the need for herbicides, pesticides and fertilisers. FALSE.', hint: 'Paragraph 4.' },
    { t: 'tf', q: '13. Vertical farming will make plants less likely to be affected by infectious diseases.', a: 0, why: 'Would greatly reduce the incidence of many infectious diseases. TRUE.', hint: 'Paragraph 4.' }
  ]
};

FE_SECTIONS['C11T1-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 11 Test 1 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Water Use in Six Areas of the World',
      mins: 20,
      prompt: 'The charts below show the percentage of water used for different purposes in six areas of the world.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Region', 'Industrial Use', 'Agricultural Use', 'Domestic Use'],
        ['North America', '48%', '39%', '13%'],
        ['South America', '10%', '71%', '19%'],
        ['Europe', '53%', '32%', '15%'],
        ['Africa', '7%', '84%', '9%'],
        ['Central Asia', '5%', '88%', '7%'],
        ['South East Asia', '12%', '81%', '7%']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Railways vs Roads',
      mins: 40,
      prompt: 'Governments should spend money on railways rather than roads.\n\nTo what extent do you agree or disagree with this statement?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C11T1-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 11 Test 1',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Food and Cooking',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What sorts of food do you like eating most?',
        '2. Who normally does the cooking in your home?',
        '3. Do you watch cookery programmes on TV?',
        '4. In general, do you prefer eating out or eating at home?'
      ]
    },
    {
      label: 'Part 2',
      title: "Cue Card — Someone's House or Apartment",
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a house/apartment that someone you know lives in.',
        '• whose house/apartment this is',
        '• where the house/apartment is',
        '• what it looks like inside',
        "• and explain what you like or dislike about this person's house/apartment."
      ]
    },
    {
      label: 'Part 3',
      title: 'Homes & Finding a Place to Live',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What kinds of home are most popular in your country? Why is this?',
        '2. What do you think are the advantages of living in a house rather than an apartment?',
        '3. Do you think that everyone would like to live in a larger home? Why is that?',
        '4. How easy is it to find a place to live in your country?',
        "5. Do you think it's better to rent or to buy a place to live in? Why?",
        '6. Do you agree that there is a right age for young adults to stop living with their parents?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 11 — TEST 2
────────────────────────────────────────────── */

FE_SECTIONS['C11T2-L1'] = {
  type: 'listening',
  title: 'Listening — Enquiry About Joining Youth Council',
  mins: 30,
  chunks: [
    "Caroline: Good morning, Youth Council. Roger: Hi, I'm Roger Brown, I've just turned 18 and I'm interested in standing for election. During the week I stay in a hostel, and go to my parents' place at weekends: 17 Buckleigh Street — B-U-C-K-L-E-I-G-H — Stamford, Lincs, postcode PE9 7QT.",
    "Roger: I started studying at university a couple of weeks ago and I'm working part-time as a waiter in one of the big hotels. My major subject is politics, and my minor is history. For hobbies, I spend a lot of time cycling and I'm keen on the cinema.",
    "Caroline: Is there any particular aspect of the Youth Council's work that appeals to you? Roger: My sister is blind, so I'm interested in working with disabled young people. Caroline: Great — let's arrange a meeting with the Elections Officer next Monday at 4.30 pm. My mobile number is 07788 136711."
  ],
  questions: [
    { t: 'fib', q: '1. Currently staying in a ______ during the week (ONE WORD).', accept: ['hostel'], a: 'hostel', why: 'I am in a hostel from Monday to Friday.', hint: 'Shared student/youth accommodation.' },
    { t: 'fib', q: '2. Postal address: 17, ______ Street, Stamford, Lincs (ONE WORD).', accept: ['Buckleigh'], a: 'Buckleigh', why: 'Spelled B-U-C-K-L-E-I-G-H.', hint: 'Street name.' },
    { t: 'fib', q: '3. Postcode: ______ (POSTCODE).', accept: ['PE9 7QT', 'PE97QT'], a: 'PE9 7QT', why: 'Postcode PE9 7QT.', hint: 'UK postcode.' },
    { t: 'fib', q: '4. Occupation: student and part-time job as a ______ (ONE WORD).', accept: ['waiter'], a: 'waiter', why: 'Working as a waiter in one of the big hotels.', hint: 'Restaurant/hotel job.' },
    { t: 'fib', q: '5. Studying ______ (major subject) and history (minor) (ONE WORD).', accept: ['politics'], a: 'politics', why: 'My major subject is politics.', hint: 'Government/parliament subject.' },
    { t: 'fib', q: '6. Hobbies: does a lot of ______ (ONE WORD).', accept: ['cycling'], a: 'cycling', why: 'Spend quite a lot of time cycling.', hint: 'Bike sport.' },
    { t: 'fib', q: '7. Also interested in the ______ (ONE WORD).', accept: ['cinema'], a: 'cinema', why: 'I am also keen on the cinema.', hint: 'Watching films.' },
    { t: 'fib', q: '8. Wants to work with young people who are ______ (ONE WORD).', accept: ['disabled'], a: 'disabled', why: 'Interested in working with disabled young people.', hint: 'Needs accessibility support.' },
    { t: 'fib', q: '9. Will talk to Elections Officer next Monday at ______ pm (TIME).', accept: ['4.30', '4:30', 'half past four'], a: '4.30', why: 'Next Monday at 4.30 pm.', hint: 'Afternoon time.' },
    { t: 'fib', q: '10. Mobile number: ______ (NUMBER).', accept: ['07788 136711', '07788136711'], a: '07788 136711', why: '07788 136711.', hint: 'Phone number.' }
  ]
};

FE_SECTIONS['C11T2-R1'] = {
  type: 'reading',
  title: 'Reading — Raising the Mary Rose',
  mins: 20,
  passage: `<p><b>Raising the Mary Rose</b></p>
<p>On 19 July 1545, English and French fleets were engaged in a sea battle off the coast of southern England in the Solent. Among the English vessels was a warship by the name of <i>Mary Rose</i>. Witnesses agree she was not hit by the French; some maintain she was outdated and overladen, others that she was mishandled by undisciplined crew. Undisputedly, the <i>Mary Rose</i> sank that day, taking at least 500 men with her.</p>
<p>The <i>Mary Rose</i> came to rest on her starboard (right) side at an angle of 60 degrees. The starboard side filled rapidly with sand and mud, so nearly all of the starboard half survived intact, later covered with hard grey clay. In June 1836, fishermen found their gear caught on an underwater obstruction; diver John Deane uncovered timbers and a bronze gun, diving intermittently until 1840.</p>
<p>In 1965, Alexander McKee initiated 'Solent Ships' to search for the <i>Mary Rose</i>. In 1967, Harold E. Edgerton's side-scan sonar revealed the site, and on 5 May 1971 part of the frame was uncovered. McKee and his team knew they had found the wreck, though they were as yet unaware it housed a treasure trove of beautifully preserved artefacts. In 1979, The Mary Rose Trust was formed, and in January 1982 the operation was given the go-ahead.</p>
<p>The lifting operation took three stages: first, the hull was attached to a lifting frame via bolts and lifting wires, and 12 hydraulic jacks overcame the mud suction. Second, a crane lifted the frame underwater into a lifting cradle, positioning the legs into 'stabbing guides', with air bags providing extra cushioning. Third, on 11 October 1982, the timber skeleton was lifted clear of the water.</p>`,
  questions: [
    { t: 'tf', q: '1. There is some doubt about what caused the Mary Rose to sink.', a: 0, why: 'Accounts of what happened to the ship vary. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '2. The Mary Rose was the only ship to sink in the battle of 19 July 1545.', a: 2, why: 'Whether other ships sank is not stated. NOT GIVEN.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '3. Most of one side of the Mary Rose lay undamaged under the sea.', a: 0, why: 'Nearly all of the starboard half survived intact. TRUE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '4. Alexander McKee knew that the wreck would contain many valuable historical objects.', a: 1, why: 'They were as yet unaware that it also housed a treasure trove of artefacts. FALSE.', hint: 'Paragraph 3.' },
    { t: 'mcq', q: '5. In which year was a search for the Mary Rose launched?', opts: ['1836', '1840', '1965', '1982'], a: 2, why: 'In 1965, Alexander McKee initiated Solent Ships.', hint: 'Paragraph 3.' },
    { t: 'mcq', q: "6. In which year did one person's exploration of the Mary Rose site stop?", opts: ['1836', '1840', '1967', '1971'], a: 1, why: 'John Deane continued diving intermittently until 1840.', hint: 'Paragraph 2.' },
    { t: 'mcq', q: '7. In which year was it agreed that the hull should be raised?', opts: ['1971', '1979', '1982', '1967'], a: 2, why: 'The operation was not given the go-ahead until January 1982.', hint: 'Paragraph 3.' },
    { t: 'mcq', q: '8. In which year was the site found by chance?', opts: ['1836', '1840', '1965', '1979'], a: 0, why: 'On 16 June 1836, fishermen found their gear caught on an underwater obstruction.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '9. Stage 1: ______ ______ attached to hull by wires (TWO WORDS).', accept: ['lifting frame', 'frame'], a: 'lifting frame', why: 'The hull was attached to a lifting frame.', hint: 'Paragraph 4.' },
    { t: 'fib', q: '10. ______ ______ used to prevent hull being sucked into mud (TWO WORDS).', accept: ['hydraulic jacks'], a: 'hydraulic jacks', why: 'Overcome by using 12 hydraulic jacks.', hint: 'Paragraph 4.' },
    { t: 'fib', q: '11. Stage 2: legs are placed into ______ ______ (TWO WORDS).', accept: ['stabbing guides'], a: 'stabbing guides', why: 'Locate the legs into the stabbing guides.', hint: 'Paragraph 4.' },
    { t: 'fib', q: '12. Hull is lowered into ______ ______ (TWO WORDS).', accept: ['lifting cradle', 'cradle'], a: 'lifting cradle', why: 'Transferred underwater into the lifting cradle.', hint: 'Paragraph 4.' },
    { t: 'fib', q: '13. ______ ______ used as extra protection for the hull (TWO WORDS).', accept: ['air bags'], a: 'air bags', why: 'Fitted with air bags to provide additional cushioning.', hint: 'Paragraph 4.' }
  ]
};

FE_SECTIONS['C11T2-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 11 Test 2 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Languages Spoken by British University Students (2000 vs 2010)',
      mins: 20,
      prompt: 'The charts below show the proportions of British students at one university in England who were able to speak other languages in addition to English, in 2000 and 2010.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Language(s) Spoken', '2000 (%)', '2010 (%)'],
        ['No other language', '20%', '10%'],
        ['French only', '15%', '10%'],
        ['German only', '10%', '10%'],
        ['Spanish only', '30%', '35%'],
        ['Another language', '15%', '20%'],
        ['Two other languages', '10%', '15%']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Making Household Recycling a Legal Requirement',
      mins: 40,
      prompt: 'Some people claim that not enough of the waste from homes is recycled. They say that the only way to increase recycling is for governments to make it a legal requirement.\n\nTo what extent do you think laws are needed to make people recycle more of their waste?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C11T2-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 11 Test 2',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Friends',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. How often do you go out with friends?',
        '2. Tell me about your best friend at school.',
        '3. How friendly are you with your neighbours?',
        '4. Which is more important to you, friends or family?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Writer You Would Like to Meet',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a writer you would like to meet.',
        '• who the writer is',
        '• what you know about this writer already',
        '• what you would like to find out about him/her',
        '• and explain why you would like to meet this writer.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Reading and Children / Reading Purposes',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What kinds of book are most popular with children in your country?',
        '2. Why do you think some children do not read books very often?',
        '3. How do you think children can be encouraged to read more?',
        '4. Are there any occasions when reading at speed is a useful skill to have?',
        '5. Are there any jobs where people need to read a lot?',
        '6. Do you think that reading novels is more interesting than reading factual books?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 11 — TEST 3
────────────────────────────────────────────── */

FE_SECTIONS['C11T3-L1'] = {
  type: 'listening',
  title: 'Listening — Free Activities in the Burnham Area',
  mins: 30,
  chunks: [
    "Martin: Good morning, Burnham tourist office. Sue: I'm looking for free things to do on June 29th with my family. Martin: The art gallery is holding a 'Family Welcome' event from 10.30 until 2 o'clock. They're showing a short film demonstrating how ceramics are made (last time it was about painting, and they're working on one about sculpture).",
    "Martin: There are several free concerts — one or two in the morning, the majority at lunchtime, and a couple in the evening. The Latin American concert is at 1 in the central library, at 4 pm in the City Museum, and at 7.30 in the theatre.",
    "Martin: There's also a boat race starting at Offord Marina and finishing at Summer Pool. One of the local teams came first in the West of England regional championship in May and will represent the region in the national championship next year.",
    "Martin: Finally, Paxton Nature Reserve is a great place for seeing unusual birds all year round, and right now you can see unusual flowers. Visitors can also learn about and collect mushrooms, and take a boat trip on the river."
  ],
  questions: [
    { t: 'mcq', q: "1. The 'Family Welcome' event in the art gallery begins at…", opts: ['10 am', '10.30 am', '2 pm'], a: 1, why: 'Runs from 10.30 until 2 o clock.', hint: 'Event start time, not gallery opening.' },
    { t: 'mcq', q: "2. The film that is now shown in the 'Family Welcome' event is about…", opts: ['sculpture', 'painting', 'ceramics'], a: 2, why: 'Showing a short film demonstrating how ceramics are made.', hint: 'Current film.' },
    { t: 'mcq', q: '3. When do most of the free concerts take place?', opts: ['in the morning', 'at lunchtime', 'in the evening'], a: 1, why: 'The majority at lunchtime.', hint: 'Midday.' },
    { t: 'mcq', q: '4. Where will the 4 pm concert of Latin American music take place?', opts: ['in a museum', 'in a theatre', 'in a library'], a: 0, why: 'At 4 it is in the City Museum.', hint: 'Check 4 pm venue.' },
    { t: 'mcq', q: '5. The boat race begins at…', opts: ['Summer Pool', 'Charlesworth Bridge', 'Offord Marina'], a: 2, why: 'The race starts at Offord Marina.', hint: 'Start point, not finish.' },
    { t: 'mcq', q: '6. One of the boat race teams…', opts: ['won a regional competition earlier this year', 'has represented the region in a national competition', 'has won several regional competitions'], a: 0, why: 'Came first in the West of England regional championship in May this year.', hint: 'May this year.' },
    { t: 'fib', q: '7. Paxton is a good place for seeing rare ______ all year round (ONE WORD).', accept: ['birds'], a: 'birds', why: 'Good place for spotting unusual birds.', hint: 'Wildlife with wings.' },
    { t: 'fib', q: '8. This is a particularly good time for seeing certain unusual ______ (ONE WORD).', accept: ['flowers'], a: 'flowers', why: 'You can see various flowers that are pretty unusual.', hint: 'Plants.' },
    { t: 'fib', q: '9. Visitors can learn about and collect some ______ (ONE WORD).', accept: ['mushrooms'], a: 'mushrooms', why: 'Learn about and collect mushrooms.', hint: 'Fungi.' },
    { t: 'fib', q: '10. Visitors can take a trip on the ______ (ONE WORD).', accept: ['river'], a: 'river', why: 'Boat trip on the river.', hint: 'Waterway.' }
  ]
};

FE_SECTIONS['C11T3-R1'] = {
  type: 'reading',
  title: 'Reading — The Story of Silk',
  mins: 20,
  passage: `<p><b>The Story of Silk</b></p>
<p>Silk is a fine, smooth material produced from the cocoons made by mulberry silkworms. Legend has it that Lei Tzu, wife of the Yellow Emperor (c. 3000 BC), was sipping some tea when a cocoon landed in the hot tea and started to unravel into a fine thread. She devised a special reel to draw the fibres into a single thread.</p>
<p>Originally, silkworm farming was solely restricted to women, and originally only royalty were entitled to have clothes made of silk. During the Han Dynasty (206 BC–220 AD), silk was also used as a unit of currency; government officials were paid in silk and farmers paid taxes in grain and silk. The earliest indication of silk paper being used was discovered in a noble's tomb around 168 AD.</p>
<p>Demand created the Silk Road, taking silk westward and bringing gold, silver and wool to the East. Few merchants travelled the entire route; goods were handled mostly by a series of middlemen. According to legend, in 550 AD monks working for Emperor Justinian smuggled silkworm eggs to Constantinople inside hollow bamboo canes. In the seventh century, Arabs conquered Persia and spread silk production across Africa, Sicily and Spain.</p>
<p>In the twentieth century, new manmade fibres, such as nylon, started to be used in what had traditionally been silk products, causing a decline in European silk. Today, China produces almost two thirds of the world's 125,000 metric tons of silk, exporting raw silk and silk yarn.</p>`,
  questions: [
    { t: 'fib', q: "1. Silkworm cocoon fell into emperor's wife's ______ (ONE WORD).", accept: ['tea'], a: 'tea', why: 'Landed in the hot tea.', hint: 'Paragraph 1.' },
    { t: 'fib', q: "2. Emperor's wife invented a ______ to pull out silk fibres (ONE WORD).", accept: ['reel'], a: 'reel', why: 'Devised a special reel.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '3. Only ______ were allowed to produce silk (ONE WORD).', accept: ['women'], a: 'women', why: 'Silkworm farming was solely restricted to women.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '4. Only ______ were allowed to wear silk (ONE WORD).', accept: ['royalty'], a: 'royalty', why: 'Originally, only royalty were entitled to have clothes made of silk.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '5. Silk used as a form of ______ (ONE WORD).', accept: ['currency'], a: 'currency', why: 'Used as a unit of currency.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '6. Evidence found of ______ made from silk around 168 AD (ONE WORD).', accept: ['paper'], a: 'paper', why: 'Earliest indication of silk paper around 168 AD.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '7. Silk Road brought back ______ and precious metals (ONE WORD).', accept: ['wool'], a: 'wool', why: 'Bringing gold, silver and wool to the East.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '8. 550 AD: ______ hide silkworm eggs in canes and take them to Constantinople (ONE WORD).', accept: ['monks'], a: 'monks', why: 'Monks smuggled silkworm eggs to Constantinople.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '9. 20th century: ______ and other manmade fibres cause decline in silk production (ONE WORD).', accept: ['nylon'], a: 'nylon', why: 'New manmade fibres, such as nylon.', hint: 'Paragraph 4.' },
    { t: 'tf', q: '10. Gold was the most valuable material transported along the Silk Road.', a: 1, why: 'Silk was considered to be worth more than gold. FALSE.', hint: 'Paragraph 3.' },
    { t: 'tf', q: '11. Most tradesmen only went along certain sections of the Silk Road.', a: 0, why: 'Few merchants travelled the entire route; handled by middlemen. TRUE.', hint: 'Paragraph 3.' },
    { t: 'tf', q: '12. The Byzantines spread the practice of silk production across the West.', a: 1, why: 'It was a strict imperial monopoly under the Byzantines; Arabs spread it across Africa, Sicily and Spain. FALSE.', hint: 'Paragraph 3.' },
    { t: 'tf', q: '13. Silk yarn makes up the majority of silk currently exported from China.', a: 2, why: 'China exports raw silk and silk yarn, but the proportion is not stated. NOT GIVEN.', hint: 'Paragraph 4.' }
  ]
};

FE_SECTIONS['C11T3-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 11 Test 3 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Average CO2 Emissions per Person (1967–2007)',
      mins: 20,
      prompt: 'The graph below shows average carbon dioxide (CO2) emissions per person in the United Kingdom, Sweden, Italy and Portugal between 1967 and 2007.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Country', '1967 (tonnes)', '1977', '1987', '1997', '2007'],
        ['United Kingdom', '10.9', '10.3', '9.8', '9.2', '8.8'],
        ['Sweden', '8.6', '10.2', '7.0', '5.8', '5.4'],
        ['Italy', '4.2', '6.4', '6.8', '7.4', '7.8'],
        ['Portugal', '1.3', '2.1', '3.0', '5.1', '5.4']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Reasons for Learning a Foreign Language',
      mins: 40,
      prompt: 'Some people say that the only reason for learning a foreign language is in order to travel to or work in a foreign country. Others say that these are not the only reasons why someone should learn a foreign language.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C11T3-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 11 Test 3',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Photographs',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What type of photos do you like taking?',
        '2. What do you do with photos you take?',
        '3. When you visit other places, do you take photos or buy postcards?',
        '4. Do you like people taking photos of you?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Day With Perfect Weather',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a day when you thought the weather was perfect.',
        '• where you were on this day',
        '• what the weather was like on this day',
        '• what you did during the day',
        '• and explain why you thought the weather was perfect on this day.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Types of Weather & Weather Forecasts',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What types of weather do people in your country dislike most?',
        '2. What jobs can be affected by different weather conditions?',
        '3. Are there any important festivals in your country that celebrate a season or type of weather?',
        "4. How important do you think it is for everyone to check what the next day's weather will be?",
        '5. What is the best way to get accurate information about the weather?',
        '6. How easy or difficult is it to predict the weather in your country?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 11 — TEST 4
────────────────────────────────────────────── */

FE_SECTIONS['C11T4-L1'] = {
  type: 'listening',
  title: 'Listening — Stretton Festival Events',
  mins: 30,
  chunks: [
    "Rob: Good morning, Stretton Festival box office. Melanie: Are there still tickets for the jazz band on Saturday? Rob: Yes, £15 tickets are available at the secondary school (don't go to the primary school!). Also appearing is Carolyn Hart, who plays the flute.",
    "Rob: Next, the duck races: plastic ducks are launched into the river at the back of the cinema, and first duck wins free tickets for the concert on the last night. You can buy ducks at a stall in the market.",
    "Rob: The flower show is free in Bythwaite Hall — spelled B-Y-T-H-W-A-I-T-E — with prizes presented at 5 pm by the famous actor Kevin Shapless.",
    "Rob: As for plays: 'The Mystery of Muldoon' is aimed at 5 to 10-year-olds (mainly for children). 'Fire and Flood' is about frightening historical events, so it's mainly for adults. And 'Silly Sailor' is a comedy for young and old — suitable for people of all ages."
  ],
  questions: [
    { t: 'fib', q: '1. Jazz band venue: The ______ school (ONE WORD).', accept: ['secondary'], a: 'secondary', why: 'The secondary school.', hint: 'Not primary.' },
    { t: 'fib', q: '2. Carolyn Hart plays the ______ (ONE WORD).', accept: ['flute'], a: 'flute', why: 'Yes, the flute.', hint: 'Wind instrument.' },
    { t: 'fib', q: '3. Duck races start behind the ______ (ONE WORD).', accept: ['cinema'], a: 'cinema', why: 'Launched into the river at the back of the cinema.', hint: 'Movie theatre.' },
    { t: 'fib', q: '4. Prize: tickets for ______ held at the end of the festival (ONE WORD).', accept: ['concert'], a: 'concert', why: 'Free tickets for the concert on the last night.', hint: 'Musical performance.' },
    { t: 'fib', q: '5. Ducks can be bought in the ______ (ONE WORD).', accept: ['market'], a: 'market', why: 'On sale at a stall in the market.', hint: 'Shopping stalls.' },
    { t: 'fib', q: '6. Flower show venue: Free, in ______ Hall (ONE WORD).', accept: ['Bythwaite'], a: 'Bythwaite', why: 'Spelled B-Y-T-H-W-A-I-T-E.', hint: 'Listen for the spelling.' },
    { t: 'fib', q: '7. Prizes presented at 5 pm by a well-known ______ (ONE WORD).', accept: ['actor'], a: 'actor', why: 'Given by a famous actor, Kevin Shapless.', hint: 'Performer.' },
    { t: 'mcq', q: "8. 'The Mystery of Muldoon' is suitable for…", opts: ['mainly for children', 'mainly for adults', 'all ages'], a: 0, why: 'Aimed at five to ten-year-olds.', hint: 'Age 5-10.' },
    { t: 'mcq', q: "9. 'Fire and Flood' is suitable for…", opts: ['mainly for children', 'mainly for adults', 'all ages'], a: 1, why: 'Children might find it rather frightening; leave them with a babysitter.', hint: 'Frightening for kids.' },
    { t: 'mcq', q: "10. 'Silly Sailor' is suitable for…", opts: ['mainly for children', 'mainly for adults', 'all ages'], a: 2, why: 'It is for young and old.', hint: 'Comedy for everyone.' }
  ]
};

FE_SECTIONS['C11T4-R1'] = {
  type: 'reading',
  title: 'Reading — Research using twins',
  mins: 20,
  passage: `<p><b>Research using twins</b></p>
<p>To biomedical researchers all over the world, twins offer a precious opportunity to untangle the influence of genes and the environment — of nature and nurture. Because identical twins come from a single fertilized egg that splits into two, they share virtually the same genetic code. Any differences between them — one twin having younger-looking skin, for example — must be due to environmental factors such as less time spent in the sun.</p>
<p>The idea of using twins to measure the influence of heredity dates back to 1875, when the English scientist Francis Galton first suggested the approach (and coined the phrase 'nature and nurture'). In the 1980s, over two decades 137 sets of identical twins separated at birth visited Thomas Bouchard's lab in the Minnesota Study of Twins Reared Apart, using a statistical concept called heritability.</p>
<p>According to a recent field called epigenetics, there is a third factor in play. Epigenetic processes are chemical reactions tied to neither nature nor nurture, influencing how our genetic code is expressed to build our bones, brains and organs. Studies of animals have shown that when a rat experiences stress during pregnancy, it can cause epigenetic changes in a fetus that lead to behavioral problems as the rodent grows up.</p>
<p>Geneticist Danielle Reed credits Thomas Bouchard's work as the trailblazer, and adds that the latest work in epigenetics promises to take our understanding even further: 'Nature writes some things in pencil and some things in pen. Things written in pen you can't change — that's DNA. But things written in pencil you can — that's epigenetics.'</p>`,
  questions: [
    { t: 'tf', q: '1. There may be genetic causes for the differences in how young the skin of identical twins looks.', a: 1, why: 'Any differences between identical twins must be due to environmental factors such as less time spent in the sun. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '2. Twins are at greater risk of developing certain illnesses than non-twins.', a: 2, why: 'No comparison of illness risk between twins and non-twins is made. NOT GIVEN.', hint: 'Check passage.' },
    { t: 'tf', q: '3. Bouchard advertised in newspapers for twins who had been separated at birth.', a: 2, why: 'How twins were recruited is not stated. NOT GIVEN.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '4. Epigenetic processes are different from both genetic and environmental processes.', a: 0, why: 'Tied to neither nature nor nurture, representing a third component. TRUE.', hint: 'Paragraph 3.' },
    { t: 'mcq', q: '5. Who invented a term used to distinguish two factors affecting human characteristics?', opts: ['Francis Galton', 'Thomas Bouchard', 'Danielle Reed'], a: 0, why: 'Francis Galton coined the phrase nature and nurture.', hint: 'Paragraph 2.' },
    { t: 'mcq', q: '6. Who expressed the view that the study of epigenetics will increase our knowledge?', opts: ['Francis Galton', 'Thomas Bouchard', 'Danielle Reed'], a: 2, why: 'Danielle Reed adds that epigenetics promises to take our understanding even further.', hint: 'Paragraph 4.' },
    { t: 'mcq', q: '7. Who developed a mathematical method of measuring genetic influences?', opts: ['Francis Galton', 'Thomas Bouchard', 'Danielle Reed'], a: 0, why: 'Francis Galton first suggested the statistical approach.', hint: 'Paragraph 2.' },
    { t: 'mcq', q: '8. Who pioneered research into genetics using twins?', opts: ['Francis Galton', 'Thomas Bouchard', 'Danielle Reed'], a: 1, why: 'Reed credits Thomas Bouchard as the trailblazer.', hint: 'Paragraph 4.' },
    { t: 'mcq', q: '9. Who carried out research into twins who had lived apart?', opts: ['Francis Galton', 'Thomas Bouchard', 'Danielle Reed'], a: 1, why: '137 sets of twins visited Thomas Bouchard\'s lab in the Minnesota Study of Twins Reared Apart.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '10. In epigenetic processes, ______ influence the activity of our genes (ONE WORD: chemicals/nurture/organs/code/environment/behaviour).', accept: ['chemicals'], a: 'chemicals', why: 'Epigenetic processes are chemical reactions.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '11. For example, in creating our internal ______ (ONE WORD).', accept: ['organs'], a: 'organs', why: 'Build our bones, brains and organs.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '12. Uncovering a way in which our genes can be affected by our ______ (ONE WORD).', accept: ['environment'], a: 'environment', why: 'Mechanism by which the environment directly impacts on genes.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '13. If a pregnant rat suffers stress, the new-born rat may later show problems in its ______ (ONE WORD).', accept: ['behaviour', 'behavior'], a: 'behaviour', why: 'Lead to behavioral problems as the rodent grows up.', hint: 'Paragraph 3.' }
  ]
};

FE_SECTIONS['C11T4-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 11 Test 4 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Ashdown Museum Visitors & Satisfaction',
      mins: 20,
      prompt: 'The table below shows the numbers of visitors to Ashdown Museum during the year before and the year after it was refurbished. The charts show the result of surveys asking visitors how satisfied they were with their visit, during the same two periods.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Metric', 'Year Before Refurbishment', 'Year After Refurbishment'],
        ['Total Visitors', '74,000', '92,000'],
        ['Very satisfied', '15%', '35%'],
        ['Satisfied', '30%', '40%'],
        ['Dissatisfied', '40%', '15%'],
        ['Very dissatisfied', '10%', '5%'],
        ['No response', '5%', '5%']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Economic Progress vs Other Types of Progress',
      mins: 40,
      prompt: 'Many governments think that economic progress is their most important goal. Some people, however, think that other types of progress are equally important for a country.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C11T4-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 11 Test 4',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Names',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. How did your parents choose your name(s)?',
        '2. Does your name have any special meaning?',
        '3. Is your name common or unusual in your country?',
        '4. If you could change your name, would you?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — An Interesting TV Documentary',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a TV documentary you watched that was particularly interesting.',
        '• what the documentary was about',
        '• why you decided to watch it',
        '• what you learnt during the documentary',
        '• and explain why the TV documentary was particularly interesting.'
      ]
    },
    {
      label: 'Part 3',
      title: 'TV Programmes & TV Advertising',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What are the most popular kinds of TV programmes in your country?',
        '2. Do you think there are too many game shows on TV nowadays?',
        '3. Do you think TV is the main way for people to get the news in your country?',
        '4. What types of products are advertised most often on TV?',
        '5. Do you think that people pay attention to adverts on TV?',
        '6. How important are regulations on TV advertising?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   REGISTER ALL CAMBRIDGE 11 TESTS IN FE_TESTS
────────────────────────────────────────────── */

[1, 2, 3, 4].forEach(t => {
  FE_TESTS[`C11-T${t}-L`] = { name: `Cambridge 11 · Test ${t} Listening`, skill: 'li', mins: 30, secs: [`C11T${t}-L1`] };
  FE_TESTS[`C11-T${t}-R`] = { name: `Cambridge 11 · Test ${t} Reading`,   skill: 'rd', mins: 20, secs: [`C11T${t}-R1`] };
  FE_TESTS[`C11-T${t}-W`] = { name: `Cambridge 11 · Test ${t} Writing`,   skill: 'wr', mins: 60, secs: [`C11T${t}-W1`] };
  FE_TESTS[`C11-T${t}-S`] = { name: `Cambridge 11 · Test ${t} Speaking`,  skill: 'sp', mins: 14, secs: [`C11T${t}-S1`] };
  FE_TESTS[`C11-T${t}-F`] = { name: `Cambridge 11 · Test ${t} Full Suite`, skill: 'full', mins: 110, secs: [`C11T${t}-L1`, `C11T${t}-R1`, `C11T${t}-W1`] };
});

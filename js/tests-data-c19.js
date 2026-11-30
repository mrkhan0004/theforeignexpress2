/* ============================================================
   THE FOREIGN EXPRESS — Cambridge IELTS 19 Academic
   Source: Cambridge IELTS 19 Academic Student's Book with Answers
   © Cambridge University Press & Assessment
   Content used for educational practice purposes.
   ============================================================ */

/* ──────────────────────────────────────────────
   CAMBRIDGE 19 — TEST 1
────────────────────────────────────────────── */

FE_SECTIONS['C19T1-L1'] = {
  type: 'listening',
  title: 'Listening — Hinchingbrooke Country Park',
  mins: 30,
  chunks: [
    "Sally: Good morning, Hinchingbrooke Country Park. Altogether the park covers 170 acres — that's 69 hectares — with wetland, grassland and woodland. The wetland has two large lakes, ponds, and a stream that flows through the park.",
    "Sally: For school visits, in science children study plants and insects and collect and analyse data. In geography they practise reading a map and using a compass. Leisure and tourism focuses on visitors, and in music children use natural materials to create sounds.",
    "Sally: Outdoor visits give children a feeling of freedom and help them learn new skills and gain self-confidence. The cost is £4.95 per child, and accompanying adults such as leaders are free."
  ],
  questions: [
    { t: 'fib', q: '1. The park area: ______ hectares (NUMBER).', accept: ['69', 'sixty-nine'], a: '69', why: 'Covers 170 acres, that is 69 hectares.', hint: 'Hectares.' },
    { t: 'fib', q: '2. Wetland: lakes, ponds and a ______ (ONE WORD).', accept: ['stream'], a: 'stream', why: 'A stream that flows through the park.', hint: 'Small river.' },
    { t: 'fib', q: '3. Science: children look at ______ about plants, etc. (ONE WORD).', accept: ['data'], a: 'data', why: 'Collect and analyse data about the things they see.', hint: 'Measurements/figures.' },
    { t: 'fib', q: '4. Geography: includes learning to use a ______ and compass (ONE WORD).', accept: ['map'], a: 'map', why: 'Practise reading a map and using a compass.', hint: 'Navigation chart.' },
    { t: 'fib', q: "5. Leisure and tourism: mostly concentrates on the park's ______ (ONE WORD).", accept: ['visitors'], a: 'visitors', why: 'That focuses on your visitors.', hint: 'Guests/tourists.' },
    { t: 'fib', q: '6. Music: children make ______ with natural materials (ONE WORD).', accept: ['sounds'], a: 'sounds', why: 'Natural materials to create sounds.', hint: 'Audio/noise.' },
    { t: 'fib', q: '7. Outdoor visits give children a feeling of ______ (ONE WORD).', accept: ['freedom'], a: 'freedom', why: 'Feeling of freedom.', hint: 'Unrestricted.' },
    { t: 'fib', q: '8. Children learn new ______ and gain self-confidence (ONE WORD).', accept: ['skills'], a: 'skills', why: 'Learn new skills.', hint: 'Abilities.' },
    { t: 'fib', q: '9. Cost per child: £______ (NUMBER).', accept: ['4.95'], a: '4.95', why: '£4.95 per child.', hint: 'Price in pounds.' },
    { t: 'fib', q: '10. Adults, such as ______, free (ONE WORD).', accept: ['leaders'], a: 'leaders', why: 'Adults such as leaders are free.', hint: 'Group supervisors.' }
  ]
};

FE_SECTIONS['C19T1-R1'] = {
  type: 'reading',
  title: 'Reading — How tennis rackets have changed',
  mins: 20,
  passage: `<p><b>How tennis rackets have changed</b></p>
<p>In 2016, British tennis player Andy Murray was ranked world number one, yet five years previously he had been regarded as a talented outsider who never won major tournaments. In 2011 he added Ivan Lendl to his coaching team, and in 2012 he subtly switched to synthetic strings for the mains — a change so subtle it passed almost unnoticed. Touring professionals customise their rackets; US doubles stars Mike and Bob Bryan send their frames to Tampa, Florida, adjusting length and experimenting with different kinds of paint, using heavier rackets with denser string patterns.</p>
<p>Racket modifications date back to the 1970s when Werner Fischer used the 'spaghetti-strung' racket, which generated so much topspin it was quickly banned. Today racket modification is equal in significance to nutrition or training. Players adjust string tension for court surface, climatic conditions and game styles. All rackets used to be strung with natural gut from sheep or cow intestines until synthetic strings (nylon, Kevlar, co-polyester) arrived in the 1990s. Pete Sampras added four to five lead weights to his frames for serving power, and Gonçalo Oliveira replaced his racket grips with thinner ones.</p>`,
  questions: [
    { t: 'tf', q: "1. People had expected Andy Murray to become the world's top tennis player for at least five years before 2016.", a: 1, why: 'Five years previously he was regarded as a talented outsider who never won major tournaments. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '2. The change that Andy Murray made to his rackets attracted a lot of attention.', a: 1, why: 'So subtle as to pass more or less unnoticed. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: "3. Most of the world's top players take a professional racket stringer on tour with them.", a: 2, why: 'Not stated whether most take one on tour. NOT GIVEN.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '4. Mike and Bob Bryan use rackets that are light in comparison to the majority of rackets.', a: 1, why: 'Their rackets weigh more than the average model. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '5. Werner Fischer played with a spaghetti-strung racket that he designed himself.', a: 2, why: 'Whether he designed it himself is not stated. NOT GIVEN.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '6. The weather can affect how professional players adjust the strings on their rackets.', a: 0, why: 'Depending on climatic conditions. TRUE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '7. It was believed that the change Pete Sampras made to his rackets contributed to his strong serve.', a: 0, why: 'Much of the serving power of Pete Sampras was attributed to lead weights. TRUE.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '8. Mike and Bob Bryan made changes to the types of ______ used on their racket frames (ONE WORD).', accept: ['paint'], a: 'paint', why: 'Experimented with different kinds of paint.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '9. Spaghetti-strung racket banned because of the amount of ______ it created (ONE WORD).', accept: ['topspin'], a: 'topspin', why: 'Generated so much topspin.', hint: 'Paragraph 2.' },
    { t: 'fib', q: "10. Changes regarded as being as important as players' diets or the ______ they do (ONE WORD).", accept: ['training'], a: 'training', why: 'Equal in significance to nutrition or training.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '11. All rackets used to have natural strings made from the ______ of animals (ONE WORD).', accept: ['intestines', 'gut'], a: 'intestines', why: 'Outer layer of sheep or cow intestines.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '12. Pete Sampras had metal ______ put into the frames of his rackets (ONE WORD).', accept: ['weights'], a: 'weights', why: 'Four to five lead weights.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '13. Gonçalo Oliveira changed the ______ on his racket handles (ONE WORD).', accept: ['grips'], a: 'grips', why: 'Replaced the original grips.', hint: 'Paragraph 2.' }
  ]
};

FE_SECTIONS['C19T1-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 19 Test 1 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Social Centre Activities in Melbourne (2000–2020)',
      mins: 20,
      prompt: 'The graph below gives information on the numbers of participants for different activities at one social centre in Melbourne, Australia for the period 2000 to 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Activity', '2000', '2005', '2010', '2015', '2020'],
        ['Film club', '64', '65', '66', '65', '66'],
        ['Martial arts', '36', '35', '35', '38', '36'],
        ['Amateur dramatics', '26', '27', '20', '12', '8'],
        ['Table tennis', '15', '18', '20', '35', '53'],
        ['Musical performances', '0', '0', '5', '12', '18']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Competition vs Cooperation',
      mins: 40,
      prompt: 'Some people think that competition at work, at school and in daily life is a good thing. Others believe that we should try to cooperate more, rather than competing against each other.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C19T1-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 19 Test 1',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'International Food',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Can you find food from many different countries where you live?',
        '2. How often do you eat typical food from other countries?',
        '3. Have you ever tried making food from another country?',
        '4. What food from your country would you recommend to people from other countries?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Good Law',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a law that was introduced in your country and that you thought was a very good idea.',
        '• what the law was',
        '• who introduced it',
        '• when and why it was introduced',
        '• and explain why you thought this law was such a good idea.'
      ]
    },
    {
      label: 'Part 3',
      title: 'School Rules / Working in the Legal Profession',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What kinds of rules are common in a school?',
        '2. How important is it to have rules in a school?',
        '3. What do you recommend should happen if children break school rules?',
        '4. Can you suggest why many students decide to study law at university?',
        '5. What are the key personal qualities needed to be a successful lawyer?',
        '6. Do you agree that working in the legal profession is very stressful?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 19 — TEST 2
────────────────────────────────────────────── */

FE_SECTIONS['C19T2-L1'] = {
  type: 'listening',
  title: 'Listening — Guitar Group',
  mins: 30,
  chunks: [
    "Coleman: Our guitar group coordinator is Gary Mathieson, and the class is for beginners. We meet at the college in town, at the bottom of New Street, first floor Room T347, on Thursday mornings at 11.",
    "Coleman: If you need a guitar, try the website 'The Perfect Instrument'. In a typical 45-minute lesson, we spend 5 minutes tuning guitars using an app or by ear, 10 minutes strumming chords while Gary keeps time by clapping, 15 minutes playing songs (often listening to a recording first), and 10 minutes playing tunes together and then alone."
  ],
  questions: [
    { t: 'fib', q: '1. Coordinator: Gary ______ (ONE WORD).', accept: ['Mathieson'], a: 'Mathieson', why: 'Gary Mathieson.', hint: 'Surname.' },
    { t: 'fib', q: '2. Level: ______ (ONE WORD).', accept: ['beginners'], a: 'beginners', why: 'Class for beginners.', hint: 'Skill level.' },
    { t: 'fib', q: '3. Place: the ______ (ONE WORD).', accept: ['college'], a: 'college', why: 'Book a room at the college in town.', hint: 'Educational building.' },
    { t: 'fib', q: '4. Street: ______ Street (ONE WORD).', accept: ['New'], a: 'New', why: 'At the bottom of New Street.', hint: 'Street name.' },
    { t: 'fib', q: '5. Time: Thursday morning at ______ (NUMBER/TIME).', accept: ['11', '11 am', 'eleven'], a: '11', why: 'Now we meet at 11.', hint: 'Hour.' },
    { t: 'fib', q: "6. Recommended website: 'The Perfect ______' (ONE WORD).", accept: ['Instrument', 'instrument'], a: 'Instrument', why: 'The Perfect Instrument.', hint: 'Musical device.' },
    { t: 'fib', q: '7. Tuning guitars using an app or by ______ (ONE WORD).', accept: ['ear'], a: 'ear', why: 'Others do it by ear.', hint: 'Listening.' },
    { t: 'fib', q: '8. Keeping time while the teacher is ______ (ONE WORD).', accept: ['clapping'], a: 'clapping', why: 'Gary starts clapping to help us.', hint: 'Hands together.' },
    { t: 'fib', q: '9. Often listening to a ______ of a song (ONE WORD).', accept: ['recording'], a: 'recording', why: 'Brings a recording of the song.', hint: 'Audio track.' },
    { t: 'fib', q: '10. Playing together, then ______ (ONE WORD).', accept: ['alone'], a: 'alone', why: 'Play one at a time — alone.', hint: 'Solo.' }
  ]
};

FE_SECTIONS['C19T2-R1'] = {
  type: 'reading',
  title: 'Reading — The Industrial Revolution in Britain',
  mins: 20,
  passage: `<p><b>The Industrial Revolution in Britain</b></p>
<p>The Industrial Revolution began in Britain in the mid-1700s. Thomas Newcomen designed an atmospheric steam engine to pump water out of mines. In the 1760s, James Watt and Matthew Boulton invented a steam engine driven by both strokes of the piston connected to a gear mechanism. Demand for coal grew rapidly to run factories and steam transport. Before the Industrial Revolution, textiles were a 'cottage industry' in small workshops or homes; inventions like the spinning jenny and power loom meant much less labour was needed.</p>
<p>Smelting iron ore with coke instead of charcoal was cheaper and produced higher quality metal, meeting demand from the Napoleonic Wars and railways. In 1837, Cooke and Wheatstone patented a telegraphy system used for railway signalling. Rapid urbanisation led to overcrowded cities with pollution and inadequate sanitation. Economic benefits mainly improved living standards for the middle and upper classes, while poor factory workers struggled; skilled weavers opposed new machines (the Luddites) fearing job losses.</p>`,
  questions: [
    { t: 'fib', q: "1. In Watt and Boulton's steam engine, movement of the ______ was linked to a gear system (ONE WORD).", accept: ['piston'], a: 'piston', why: 'Forward and backward strokes of the piston.', hint: 'Engine part.' },
    { t: 'fib', q: '2. A greater supply of ______ was required to power steam engines (ONE WORD).', accept: ['coal'], a: 'coal', why: 'Demand for coal grew rapidly.', hint: 'Fossil fuel.' },
    { t: 'fib', q: '3. Spinners and weavers worked at home and in ______ (ONE WORD).', accept: ['workshops'], a: 'workshops', why: 'Performed in small workshops or even homes.', hint: 'Small workrooms.' },
    { t: 'fib', q: '4. Not as much ______ was needed to produce cloth (ONE WORD).', accept: ['labour', 'labor'], a: 'labour', why: 'Relatively little labour was required.', hint: 'Workers.' },
    { t: 'fib', q: '5. Smelting iron ore with coke resulted in material that was better ______ (ONE WORD).', accept: ['quality'], a: 'quality', why: 'Metals that were of a higher quality.', hint: 'Standard.' },
    { t: 'fib', q: '6. Demand for iron increased with the growth of the ______ (ONE WORD).', accept: ['railways', 'railway'], a: 'railways', why: 'Expansion of the railways from the 1830s.', hint: 'Train tracks.' },
    { t: 'fib', q: '7. New cities were dirty, crowded and lacked sufficient ______ (ONE WORD).', accept: ['sanitation'], a: 'sanitation', why: 'Suffered from pollution and inadequate sanitation.', hint: 'Clean water/sewage.' },
    { t: 'tf', q: "8. Britain's canal network grew rapidly so that more goods could be transported.", a: 2, why: 'Canals were used, but rapid growth of the canal network is not stated. NOT GIVEN.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '9. Costs in the iron industry rose when smelting iron ore with coke was introduced.', a: 1, why: 'This method was cheaper. FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: "10. Samuel Morse's communication system was more reliable than Cooke and Wheatstone's.", a: 2, why: 'No reliability comparison is made. NOT GIVEN.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '11. The economic benefits of industrialisation were limited to certain sectors of society.', a: 0, why: 'Improved living standards for middle and upper classes while many poor struggled. TRUE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '12. Some skilled weavers believed the new textile machines would lead to job losses.', a: 0, why: 'Luddites feared machines would replace their jobs. TRUE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '13. There was some sympathy among local people for the Luddites arrested near Huddersfield.', a: 2, why: 'Local sympathy is not stated. NOT GIVEN.', hint: 'Paragraph 2.' }
  ]
};

FE_SECTIONS['C19T2-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 19 Test 2 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Porth Harbour (2000 vs Today)',
      mins: 20,
      prompt: 'The plans below show a harbour in 2000 and how it looks today.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Feature', '2000', 'Today'],
        ['Dock & Boats', '1 dock (passenger ferries); Marina (private yachts); Fishing boats', '2 docks (extra passenger ferry dock); Marina & fishing boats swapped'],
        ['Facilities', 'Public beach, Car park, Showers & toilets, Lifeboat', 'Private beach (hotel), New cafés & shops, New hotel built']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Shorter Working Week',
      mins: 40,
      prompt: 'The working week should be shorter and workers should have a longer weekend.\n\nDo you agree or disagree?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C19T2-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 19 Test 2',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Travelling by Plane',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Have you travelled a lot by plane?',
        '2. Why do you think some people enjoy travelling by plane?',
        '3. Would you like to live near an airport?',
        '4. In the future, do you think that you will travel by plane more often?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Prize, Award or Medal Winner',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a person from your country who has won a prize, award or medal.',
        '• who this person is',
        '• which prize, award or medal they received',
        '• what they did to win this',
        '• and explain whether you think it was right that this person received this prize, award or medal.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Rewards for Children / Rewards for Sportspeople',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What types of school prizes do children in your country receive?',
        '2. What do you think are the advantages of rewarding schoolchildren for good work?',
        "3. Do you agree that it's more important for children to receive rewards from their parents than from teachers?",
        '4. Do you think that some sportspeople (e.g., top footballers) are paid too much money?',
        '5. Should everyone on a team get the same prize money when they win?',
        '6. Do you agree with the view that, in sport, taking part is more important than winning?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 19 — TEST 3
────────────────────────────────────────────── */

FE_SECTIONS['C19T3-L1'] = {
  type: 'listening',
  title: 'Listening — Local Food Shops in Kite Place',
  mins: 30,
  chunks: [
    "Leon: There are plenty of places to buy food in Kite Place — the area by the harbour. For the fish market, go over the bridge and turn right; go before 3.30 pm before they run out. You can get prawns and a handful of samphire (a type of seaweed).",
    "Leon: Next is the organic shop called 'Rose', below a restaurant in the large grey building — look for the big sign outside. There you can buy beans, a melon for dessert, spices, coconut, and strawberry tarts. If you need the supermarket, take the purple minibus, number 289."
  ],
  questions: [
    { t: 'fib', q: '1. Kite Place — near the ______ (ONE WORD).', accept: ['harbour', 'harbor'], a: 'harbour', why: 'Area by the harbour.', hint: 'Port area.' },
    { t: 'fib', q: '2. Fish market: cross the ______ and turn right (ONE WORD).', accept: ['bridge'], a: 'bridge', why: 'Go over the bridge.', hint: 'Crossing.' },
    { t: 'fib', q: '3. Best to go before ______ pm (TIME).', accept: ['3.30', '3:30', 'three thirty'], a: '3.30', why: 'Get there by 3.30.', hint: 'Afternoon time.' },
    { t: 'fib', q: '4. Organic shop called ______ (ONE WORD).', accept: ['Rose', 'rose'], a: 'Rose', why: 'It is Rose.', hint: 'Flower name.' },
    { t: 'fib', q: '5. Look for the large ______ outside (ONE WORD).', accept: ['sign'], a: 'sign', why: 'Big sign on the pavement.', hint: 'Display board.' },
    { t: 'fib', q: '6. Take the ______ minibus, number 289 (ONE WORD).', accept: ['purple'], a: 'purple', why: 'It is purple.', hint: 'Colour.' },
    { t: 'fib', q: '7. Fish market: a handful of ______ (type of seaweed) (ONE WORD).', accept: ['samphire'], a: 'samphire', why: 'Spelled S-A-M-P-H-I-R-E.', hint: 'Seaweed.' },
    { t: 'fib', q: '8. Organic shop: beans and a ______ for dessert (ONE WORD).', accept: ['melon'], a: 'melon', why: 'I would prefer a melon.', hint: 'Fruit.' },
    { t: 'fib', q: '9. Spices and ______ (ONE WORD).', accept: ['coconut'], a: 'coconut', why: 'Things like coconut.', hint: 'Tropical nut.' },
    { t: 'fib', q: '10. ______ tarts (ONE WORD).', accept: ['strawberry'], a: 'strawberry', why: 'Best are the strawberry ones.', hint: 'Berry.' }
  ]
};

FE_SECTIONS['C19T3-R1'] = {
  type: 'reading',
  title: 'Reading — Archaeologists discover evidence of prehistoric island settlers',
  mins: 20,
  passage: `<p><b>Archaeologists discover evidence of prehistoric island settlers</b></p>
<p>In April 2019, Dr Ceri Shipton and colleagues became the first archaeologists to explore Obi in Indonesia's Maluku Utara province. Inside two rock shelters in caves near Kelo village, they found axes dating to 14,000 years ago made from clam shells (likely used to make canoes), and axes made of stone from 11,700 years ago as the climate became warmer and wetter. Animal bones showed what islanders ate, while obsidian (not naturally found on Obi) and beads resembling those on other islands proved inter-island travel. Around 18,000 years ago, lower sea levels meant Obi was much larger than today. After being abandoned 8,000 years ago, the shelters were re-occupied about 1,000 years ago by people with pottery, metal items, and likely involved in the spice trade.</p>`,
  questions: [
    { t: 'tf', q: '1. Archaeological research had taken place on Obi before the arrival of Ceri Shipton.', a: 1, why: 'They became the first archaeologists to explore Obi. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '2. Researchers found the first clam shell axes ever discovered in the region at Kelo.', a: 1, why: 'Clam shell axes had previously been found on Gebe. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '3. The size of Obi today is less than it was 18,000 years ago.', a: 0, why: '18,000 years ago sea levels were lower, meaning Obi was much larger. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '4. A climate change 11,700 years ago had a greater impact on Obi than surrounding islands.', a: 2, why: 'No comparison of impact with other islands is made. NOT GIVEN.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '5. Researchers believe there is a connection between warmer, wetter weather and axe material.', a: 0, why: 'No coincidence that stone axes appeared as jungle became thicker. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: "6. Shipton's team were surprised to find evidence of hunting practices.", a: 2, why: 'Surprise is not stated. NOT GIVEN.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '7. The Kelo shelters were occupied continuously until about 1,000 years ago.', a: 1, why: 'Abandoned 8,000 years ago and re-occupied 1,000 years ago. FALSE.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '8. Excavations of rock shelters inside ______ near Kelo (ONE WORD).', accept: ['caves'], a: 'caves', why: 'Two caves containing prehistoric rock shelters.', hint: 'Underground.' },
    { t: 'fib', q: '9. Axes made out of ______ from around 11,700 years ago (ONE WORD).', accept: ['stone'], a: 'stone', why: 'Axes crafted from stone.', hint: 'Rock.' },
    { t: 'fib', q: '10. ______ of an animal: evidence of what ancient islanders ate (ONE WORD).', accept: ['bones'], a: 'bones', why: 'Animal bones.', hint: 'Skeletal remains.' },
    { t: 'fib', q: '11. ______ which resembled ones found on other islands (ONE WORD).', accept: ['beads'], a: 'beads', why: 'Beads resembling ones on other islands.', hint: 'Ornaments.' },
    { t: 'fib', q: '12. Re-occupied by people who owned ______ as well as metal items (ONE WORD).', accept: ['pottery'], a: 'pottery', why: 'Owned pottery as well as gold and silver.', hint: 'Clay vessels.' },
    { t: 'fib', q: '13. Probably took part in the production and sale of ______ (ONE WORD).', accept: ['spices'], a: 'spices', why: 'Historic trade in spices.', hint: 'Maluku trade.' }
  ]
};

FE_SECTIONS['C19T3-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 19 Test 3 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Biofuel Production: How Ethanol is Made',
      mins: 20,
      prompt: 'The diagram below shows how a biofuel called ethanol is produced.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Stage', 'Process'],
        ['1. Growth', 'Plants & trees absorb sunlight and carbon dioxide to grow'],
        ['2. Harvesting & Pre-processing', 'Harvested, then pre-processed into cellulose'],
        ['3. Chemical Processing & Microbes', 'Cellulose broken down into sugars; microbes added to ferment into ethanol'],
        ['4. Use & Cycle', 'Ethanol fuels vehicles (cars, trucks, planes), releasing CO2 back into atmosphere']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Importance of Saving Money',
      mins: 40,
      prompt: 'It is important for everyone, including young people, to save money for their future.\n\nTo what extent do you agree or disagree with this statement?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C19T3-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 19 Test 3',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Holidays',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Do you prefer spending holidays with friends or with family?',
        '2. What kind of holiday accommodation do you like to stay in?',
        '3. What plans do you have for your next holiday?',
        '4. Is your city or region a good place for other people to visit on holiday?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Longer-Than-Expected Car Journey',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a car journey you made that took longer than expected.',
        '• where you were going',
        '• who you were with',
        '• how you felt during the journey',
        '• and explain why this car journey took longer than expected.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Driving a Car / Electric Cars',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. How interested are young people in your country in learning to drive?',
        '2. What are the differences between driving in the countryside and driving in the city?',
        '3. Do you consider most drivers where you live to be good drivers?',
        '4. How popular are electric cars in your country?',
        '5. In what ways could more people be persuaded to buy electric cars?',
        '6. Do you think all cars will be electric one day?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 19 — TEST 4
────────────────────────────────────────────── */

FE_SECTIONS['C19T4-L1'] = {
  type: 'listening',
  title: 'Listening — First Day at Work (Supermarket)',
  mins: 30,
  chunks: [
    "Kaeden: Welcome to your first day! I'm Kaeden, your supervisor — my mobile is 0412 665 903. Leave your coat and bag in the lockers in the first-floor staffroom. Then go up to HR on the third floor to see Tiffany, give your passport number, and collect your uniform.",
    "Kaeden: Today, in the bakery section, check sell-by dates and put a yellow price label on items expiring today. At the sushi counter, restock plastic boxes and clean the sink. At the meat and fish counters, collect ice from the cold-room — and wear thermal gloves!"
  ],
  questions: [
    { t: 'fib', q: '1. Name of supervisor: ______ (ONE WORD).', accept: ['Kaeden'], a: 'Kaeden', why: 'Supervisor Kaeden.', hint: 'First name.' },
    { t: 'fib', q: '2. Where to leave coat and bag: use ______ in staffroom (ONE WORD).', accept: ['locker', 'lockers'], a: 'lockers', why: 'Lockers in the staffroom.', hint: 'Storage.' },
    { t: 'fib', q: '3. See Tiffany in HR to give ______ number (ONE WORD).', accept: ['passport'], a: 'passport', why: 'Passport number.', hint: 'ID document.' },
    { t: 'fib', q: '4. Collect ______ (ONE WORD).', accept: ['uniform'], a: 'uniform', why: 'Collect your uniform.', hint: 'Work clothes.' },
    { t: 'fib', q: '5. Location of HR office: on ______ floor (ONE WORD).', accept: ['third', '3rd'], a: 'third', why: 'On the third floor.', hint: 'Floor number.' },
    { t: 'fib', q: "6. Supervisor's mobile number: ______ (NUMBER).", accept: ['0412 665 903', '0412665903'], a: '0412 665 903', why: 'Oh-four-one-two double-six-five nine-oh-three.', hint: 'Phone number.' },
    { t: 'fib', q: '7. Bakery: change price labels to ______ labels (ONE WORD).', accept: ['yellow'], a: 'yellow', why: 'Put a yellow one on the package.', hint: 'Colour.' },
    { t: 'fib', q: '8. Sushi counter: re-stock with ______ boxes (ONE WORD).', accept: ['plastic'], a: 'plastic', why: 'Keep the plastic boxes.', hint: 'Material.' },
    { t: 'fib', q: '9. Meat & fish: collect ______ for the fish from the cold-room (ONE WORD).', accept: ['ice'], a: 'ice', why: 'Get more ice from the cold-room.', hint: 'Frozen water.' },
    { t: 'fib', q: '10. Must wear special ______ (ONE WORD).', accept: ['gloves'], a: 'gloves', why: 'Put on thermal gloves.', hint: 'Hand protection.' }
  ]
};

FE_SECTIONS['C19T4-R1'] = {
  type: 'reading',
  title: 'Reading — The impact of climate change on butterflies in Britain',
  mins: 20,
  passage: `<p><b>The impact of climate change on butterflies in Britain</b></p>
<p>Around two thirds of butterfly species have declined in Britain over the past 40 years. Caterpillars consume plant material and act as prey for birds, bats and small mammals. As spring temperatures rise, butterflies adjust their 'phenology' (the timing of lifecycle events) earlier in the year, though it is still unknown whether this shows adaptability or stress. Researchers analysed millions of records submitted by amateur butterfly enthusiasts across 130 species over 20 years.</p>
<p>Multi-generation species like the Small Blue (which lives in colonies up to a hundred strong and first appears in spring) benefited from advancing phenology. Single-generation specialists like the High Brown Fritillary — Britain's most endangered butterfly, whose caterpillars occupy limited habitats — tended to be harmed. However, in continental Europe, the Silver-studded Blue can reproduce twice a year in warm regions, and the White Admiral in southern England is declining due to climate change and caterpillar diet.</p>`,
  questions: [
    { t: 'tf', q: '1. Forty years ago, there were fewer butterflies in Britain than at present.', a: 1, why: 'Two thirds of butterfly species have declined over the past 40 years. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '2. Caterpillars are eaten by a number of different predators.', a: 0, why: 'Act as prey for birds as well as bats and other small mammals. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: "3. 'Phenology' is a term used to describe a creature's ability to alter the location of a lifecycle event.", a: 1, why: 'Phenology refers to the timing of lifecycle events, not location. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '4. Some species of butterfly have a reduced lifespan due to spring temperature increases.', a: 2, why: 'Lifespan reduction is not stated. NOT GIVEN.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '5. There is a clear reason for the adaptations that butterflies are making to climate change.', a: 1, why: 'The answer is still unknown. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '6. The data used in the study was taken from the work of amateur butterfly watchers.', a: 0, why: 'Records submitted by butterfly enthusiasts in their free time. TRUE.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '7. The Small Blue lives in large ______ (ONE WORD).', accept: ['colonies'], a: 'colonies', why: 'Colonies are up to a hundred strong.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '8. First appears at the start of ______ (ONE WORD).', accept: ['spring'], a: 'spring', why: 'Develop into butterflies early in spring.', hint: 'Season.' },
    { t: 'fib', q: '9. The High Brown Fritillary is considered to be more ______ than other species (ONE WORD).', accept: ['endangered'], a: 'endangered', why: "Britain's most endangered butterfly.", hint: 'At risk.' },
    { t: 'fib', q: '10. Its caterpillars occupy a limited range of ______ (ONE WORD).', accept: ['habitats', 'habitat'], a: 'habitats', why: 'Very specific habitat types.', hint: 'Environments.' },
    { t: 'fib', q: '11. The Silver-studded Blue reproduces twice a year in warm areas of ______ (ONE WORD).', accept: ['Europe'], a: 'Europe', why: 'In continental Europe.', hint: 'Continent.' },
    { t: 'fib', q: '12. The White Admiral is found in ______ areas of England (ONE WORD).', accept: ['southern'], a: 'southern', why: 'Southern England.', hint: 'Compass direction.' },
    { t: 'fib', q: '13. Both climate change and the ______ of the caterpillar are possible reasons for decline (ONE WORD).', accept: ['diet'], a: 'diet', why: 'Caterpillar diet.', hint: 'Food.' }
  ]
};

FE_SECTIONS['C19T4-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 19 Test 4 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Dance Classes in an Australian Town',
      mins: 20,
      prompt: 'The charts below give information on the location and types of dance classes young people in a town in Australia are currently attending.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Location / Type', 'Share / Under 11', '11–16'],
        ['Private studios', '48%', '—'],
        ['School halls (after-school)', '24%', '—'],
        ['Community halls & other', '18%', '—'],
        ['College-based studios', '10%', '—'],
        ['Ballet (students)', '600', '300'],
        ['Tap (students)', '450', '420'],
        ['Modern (students)', '300', '520']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Global Food in Supermarkets',
      mins: 40,
      prompt: 'In many countries nowadays, consumers can go to a supermarket and buy food produced all over the world.\n\nDo you think this is a positive or negative development?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C19T4-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 19 Test 4',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Cafés',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Do you have a favourite café?',
        '2. Do you often go to cafés by yourself?',
        '3. What do you think helps to make a café very popular?',
        '4. Why do some people prefer cafés that are part of large chains, rather than small, local cafés?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Place With Beautiful Views',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a place you visited that has beautiful views.',
        '• where this place is',
        '• when and why you visited it',
        '• what views you can see from this place',
        '• and explain why you think these views are so beautiful.'
      ]
    },
    {
      label: 'Part 3',
      title: 'The Beauty Industry / Beauty and Culture',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Do you agree that most beauty products are a waste of money?',
        '2. How does the beauty industry advertise its products so successfully?',
        '3. What do you think of the view that beauty products should not be advertised to children?',
        '4. Why do many people equate youth with beauty?',
        "5. Do you think that being beautiful could affect a person's success in life?",
        "6. Why might society's ideas about beauty change over time?"
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   REGISTER ALL CAMBRIDGE 19 TESTS IN FE_TESTS
────────────────────────────────────────────── */

[1, 2, 3, 4].forEach(t => {
  FE_TESTS[`C19-T${t}-L`] = { name: `Cambridge 19 · Test ${t} Listening`, skill: 'li', mins: 30, secs: [`C19T${t}-L1`] };
  FE_TESTS[`C19-T${t}-R`] = { name: `Cambridge 19 · Test ${t} Reading`,   skill: 'rd', mins: 20, secs: [`C19T${t}-R1`] };
  FE_TESTS[`C19-T${t}-W`] = { name: `Cambridge 19 · Test ${t} Writing`,   skill: 'wr', mins: 60, secs: [`C19T${t}-W1`] };
  FE_TESTS[`C19-T${t}-S`] = { name: `Cambridge 19 · Test ${t} Speaking`,  skill: 'sp', mins: 14, secs: [`C19T${t}-S1`] };
  FE_TESTS[`C19-T${t}-F`] = { name: `Cambridge 19 · Test ${t} Full Suite`, skill: 'full', mins: 110, secs: [`C19T${t}-L1`, `C19T${t}-R1`, `C19T${t}-W1`] };
});

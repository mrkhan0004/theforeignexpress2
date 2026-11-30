/* ============================================================
   THE FOREIGN EXPRESS — Cambridge IELTS 18 Academic
   Source: Cambridge IELTS 18 Academic Student's Book with Answers
   © Cambridge University Press & Assessment
   Content used for educational practice purposes.
   ============================================================ */

/* ──────────────────────────────────────────────
   CAMBRIDGE 18 — TEST 1
────────────────────────────────────────────── */

FE_SECTIONS['C18T1-L1'] = {
  type: 'listening',
  title: 'Listening — Transport Survey',
  mins: 30,
  chunks: [
    "Man: Transport survey — Sadie Jones, born 1991. Sadie: My postcode is DW30 7YZ. Today, on April 24th, I came into town by bus for shopping and mainly to visit the dentist. I stopped driving in because parking was so difficult and costly.",
    "Sadie: I got on the bus at Claxby Street — C-L-A-X-B-Y. It's usually convenient, though this morning it was 10 minutes late, and in the evening you have to wait a long time for a bus.",
    "Sadie: I only use my car to go to the supermarket. I don't use city rental bikes because of all the pollution, and I don't own a bike because my second-floor flat has no storage."
  ],
  questions: [
    { t: 'fib', q: '1. Postcode: ______ (POSTCODE).', accept: ['DW30 7YZ', 'DW307YZ'], a: 'DW30 7YZ', why: 'It is DW30 7YZ.', hint: 'UK postcode.' },
    { t: 'fib', q: '2. Date of bus journey: ______ (DATE).', accept: ['24 April', '24th April', 'April 24', 'April 24th'], a: '24 April', why: 'It is the 24th of April.', hint: 'April date.' },
    { t: 'fib', q: '3. Reason for trip: shopping and visit to the ______ (ONE WORD).', accept: ['dentist'], a: 'dentist', why: 'Main reason I came here was to go to the dentist.', hint: 'Tooth doctor.' },
    { t: 'fib', q: '4. Travelled by bus because cost of ______ too high (ONE WORD).', accept: ['parking'], a: 'parking', why: 'Parking was so difficult to find and costs so much.', hint: 'Leaving a car.' },
    { t: 'fib', q: '5. Got on bus at ______ Street (ONE WORD).', accept: ['Claxby'], a: 'Claxby', why: 'Spelled C-L-A-X-B-Y.', hint: 'Street name.' },
    { t: 'fib', q: '6. Complaint: bus today was ______ (ONE WORD).', accept: ['late'], a: 'late', why: 'This morning it was late.', hint: 'Not on time.' },
    { t: 'fib', q: '7. Complaint: frequency of buses in the ______ (ONE WORD).', accept: ['evening'], a: 'evening', why: 'In the evening you have to wait a long time.', hint: 'Time of day.' },
    { t: 'fib', q: '8. Goes to the ______ by car (ONE WORD).', accept: ['supermarket'], a: 'supermarket', why: 'Mainly just to go to the supermarket.', hint: 'Grocery store.' },
    { t: 'fib', q: '9. Dislikes cycling in city centre because of the ______ (ONE WORD).', accept: ['pollution'], a: 'pollution', why: 'Not keen on cycling there because of all the pollution.', hint: 'Dirty air.' },
    { t: 'fib', q: "10. Doesn't own a bike because of a lack of ______ (ONE WORD).", accept: ['storage'], a: 'storage', why: 'Flat does not have any storage.', hint: 'Space to keep it.' }
  ]
};

FE_SECTIONS['C18T1-R1'] = {
  type: 'reading',
  title: 'Reading — Urban farming',
  mins: 20,
  passage: `<p><b>Urban farming</b></p>
<p>On top of an exhibition hall in southern Paris, the world's largest urban rooftop farm uses aeroponic growing towers — hollow vertical plastic tubes growing strawberries, lettuces and aromatic herbs. When all 14,000 square metres are in production, 20 staff will harvest up to 1,000 kg of 35 varieties every day, targeting 5% to 10% of the city's food consumption.</p>
<p>Pascal Hardy (Agripolis) notes that conventional intensive produce is treated with around 17 pesticides, travels an average of 2,000 refrigerated kilometres, and 80% of the price goes to wholesalers and transport companies rather than producers. By contrast, soil-free aeroponic produce relies on water enriched with organic nutrients pumped round a closed circuit; varieties are chosen for flavour rather than journey survival, and it uses 90% less water. Urban farming is booming globally (above ground and in underground carparks), equipment is cheap (€100–€150/m²), consumes a tiny fraction of electricity compared with some techniques, and sells for less than soil-based organic growers. Root vegetables like carrots and potatoes cannot yet be grown this way.</p>`,
  questions: [
    { t: 'fib', q: '1. Vertical tubes are used to grow strawberries, ______ and herbs (ONE WORD).', accept: ['lettuces'], a: 'lettuces', why: 'From identical vertical tubes nearby burst row upon row of lettuces.', hint: 'Salad greens.' },
    { t: 'fib', q: '2. Daily harvest of as much as ______ in weight of fruit and vegetables (NUMBER + UNIT).', accept: ['1,000 kg', '1000 kg', '1,000kg'], a: '1,000 kg', why: 'Harvest up to 1,000 kg every day.', hint: 'Weight figure.' },
    { t: 'fib', q: "3. May account for as much as 10% of the city's ______ overall (ONE/TWO WORDS).", accept: ['food consumption', 'consumption'], a: 'food consumption', why: 'Target maybe between 5% and 10% of consumption.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '4. Intensive farming: wide range of ______ used (ONE WORD).', accept: ['pesticides'], a: 'pesticides', why: 'Treated with something like 17 different pesticides.', hint: 'Chemicals.' },
    { t: 'fib', q: '5. Varieties chosen that can survive long ______ (ONE WORD).', accept: ['journeys'], a: 'journeys', why: 'Selected for their capacity to withstand such substantial journeys.', hint: 'Transport.' },
    { t: 'fib', q: '6. ______ receive very little of overall income (ONE WORD).', accept: ['producers'], a: 'producers', why: '80% goes to wholesalers and transport, not the producers.', hint: 'Growers/farmers.' },
    { t: 'fib', q: '7. Aeroponic produce chosen because of its ______ (ONE WORD).', accept: ['flavour', 'flavor'], a: 'flavour', why: 'Select crop varieties for their flavour.', hint: 'Taste.' },
    { t: 'tf', q: '8. Urban farming can take place above or below ground.', a: 0, why: 'Rooftops as well as underground carparks. TRUE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '9. Some of the equipment used in aeroponic farming can be made by hand.', a: 2, why: 'Whether it can be made by hand is not stated. NOT GIVEN.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '10. Urban farming relies more on electricity than some other types of farming.', a: 1, why: 'Consuming a tiny fraction of the electricity used by some techniques. FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '11. Fruit and vegetables grown on an aeroponic urban farm are cheaper than traditionally grown organic produce.', a: 0, why: 'Prices are lower than soil-based organic growers. TRUE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '12. Most produce can be grown on an aeroponic urban farm at any time of the year.', a: 1, why: 'Much of the produce is suited to the summer months. FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '13. Beans take longer to grow on an urban farm than other vegetables.', a: 2, why: 'Beans take up a lot of space, not longer to grow. NOT GIVEN.', hint: 'Paragraph 2.' }
  ]
};

FE_SECTIONS['C18T1-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 18 Test 1 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Urban Population in Four Asian Countries (1970–2040)',
      mins: 20,
      prompt: 'The graph below gives information about the percentage of the population in four Asian countries living in cities from 1970 to 2020, with predictions for 2030 and 2040.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Country', '1970 (%)', '1990 (%)', '2020 (%)', '2040 pred (%)'],
        ['Malaysia', '30%', '50%', '77%', '84%'],
        ['Philippines', '31%', '49%', '47%', '55%'],
        ['Thailand', '19%', '29%', '32%', '46%'],
        ['Indonesia', '14%', '31%', '56%', '66%']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: "Academic Writing Task 2 — Most Important Aim of Science",
      mins: 40,
      prompt: "The most important aim of science should be to improve people's lives.\n\nTo what extent do you agree or disagree with this statement?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words."
    }
  ]
};

FE_SECTIONS['C18T1-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 18 Test 1',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Paying Bills',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What kinds of bills do you have to pay?',
        '2. How do you usually pay your bills — in cash or by another method?',
        '3. Have you ever forgotten to pay a bill?',
        '4. Is there anything you could do to make your bills cheaper?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — Food or Drink You Learned to Prepare',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe some food or drink that you learned to prepare.',
        '• what food or drink you learned to prepare',
        '• when and where you learned to prepare this',
        '• how you learned to prepare this',
        '• and explain how you felt about learning to prepare this food or drink.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Young People and Cooking / Working as a Chef',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What kinds of things can children learn to cook?',
        '2. Do you think it is important for children to learn to cook?',
        '3. Do you think young people should learn to cook at home or at school?',
        '4. How enjoyable do you think it would be to work as a professional chef?',
        '5. What skills does a person need to be a great chef?',
        '6. How much influence do celebrity/TV chefs have on what ordinary people cook?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 18 — TEST 2
────────────────────────────────────────────── */

FE_SECTIONS['C18T2-L1'] = {
  type: 'listening',
  title: "Listening — Working at Milo's Restaurants",
  mins: 30,
  chunks: [
    "Woman: Milo's Restaurants have vacancies. Benefits include training for all staff (even temporary), a discount during weekdays at all Milo's Restaurants, and a taxi paid for if you finish after midnight. Staff must work well in a team, maintain a high standard of service, and have a qualification in English.",
    "Woman: One role is Breakfast Supervisor in Wivenhoe Street — W-I-V-E-N-H-O-E — checking portions and making sure equipment is clean. Starting salary is £9.75 per hour, starting work at 5.30 am.",
    "Woman: Another role is Junior Chef at City Road (£23,000/year), maintaining stock, sorting deliveries, and no work on a Sunday once a month."
  ],
  questions: [
    { t: 'fib', q: '1. Benefits: ______ provided for all staff (ONE WORD).', accept: ['training'], a: 'training', why: 'All employees get training — even temporary staff.', hint: 'Preparation.' },
    { t: 'fib', q: "2. ______ during weekdays at all Milo's Restaurants (ONE WORD).", accept: ['discount'], a: 'discount', why: 'You can get a discount at any of their restaurants.', hint: 'Price reduction.' },
    { t: 'fib', q: '3. ______ provided after midnight (ONE WORD).', accept: ['taxi'], a: 'taxi', why: 'Company will pay for you to get a taxi home.', hint: 'Cab ride.' },
    { t: 'fib', q: '4. Must care about maintaining a high standard of ______ (ONE WORD).', accept: ['service'], a: 'service', why: 'Make sure we gave a really high level of service.', hint: 'Customer care.' },
    { t: 'fib', q: '5. Must have a qualification in ______ (ONE WORD).', accept: ['English'], a: 'English', why: 'You will need to have a certificate in English.', hint: 'Language.' },
    { t: 'fib', q: '6. Breakfast supervisor location: ______ Street (ONE WORD).', accept: ['Wivenhoe'], a: 'Wivenhoe', why: 'Spelled W-I-V-E-N-H-O-E.', hint: 'Street name.' },
    { t: 'fib', q: '7. Making sure ______ is clean (ONE WORD).', accept: ['equipment'], a: 'equipment', why: 'Checking all procedures for cleaning the equipment.', hint: 'Kitchen gear.' },
    { t: 'fib', q: '8. Starting salary: £______ per hour (NUMBER).', accept: ['9.75'], a: '9.75', why: 'You would be getting £9.75.', hint: 'Hourly rate.' },
    { t: 'fib', q: '9. Junior chef: maintaining stock and organising ______ (ONE WORD).', accept: ['deliveries'], a: 'deliveries', why: 'Sorting out all the deliveries.', hint: 'Incoming supplies.' },
    { t: 'fib', q: '10. No work on a ______ once a month (ONE WORD).', accept: ['Sunday'], a: 'Sunday', why: 'No work on a Sunday once a month.', hint: 'Weekend day.' }
  ]
};

FE_SECTIONS['C18T2-R1'] = {
  type: 'reading',
  title: 'Reading — Stonehenge',
  mins: 20,
  passage: `<p><b>Stonehenge</b></p>
<p>Stonehenge, on Salisbury Plain in southern England, took an estimated 1,500 years to erect. In Stage 1 (5,000+ years ago), Neolithic Britons used primitive tools fashioned from deer antlers to dig a circular ditch and bank, with pits that may have held a ring of timber posts. Later, builders hoisted 80 bluestones from the Preseli Hills in Wales (300 km away). One theory says they fashioned sledges and rollers out of tree trunks and floated them on rafts, or used wicker baskets hauled by oxen; some geologists argue glaciers carried the stones instead. In Stage 3, sandstone slabs (sarsens) were arranged into an outer crescent or ring, with trilithons in the centre; radiocarbon dating shows the bluestones were repositioned until about 1600 BCE.</p>
<p>In the 17th century, John Aubrey claimed Stonehenge was built by Celtic druids (later disproved when 20th-century radiocarbon dating showed it predated druids by 1,000+ years). Many experts agree it was used as a burial site. In the 1960s, astronomer Gerald Hawkins suggested it worked as a kind of calendar to predict eclipses and solstices.</p>`,
  questions: [
    { t: 'fib', q: '1. Stage 1: ditch dug using tools made from deer ______ (ONE WORD).', accept: ['antlers', 'deer antlers'], a: 'antlers', why: 'Fashioned out of deer antlers.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '2. Deep pits may have held a ring of timber ______ (ONE WORD).', accept: ['posts', 'timber posts'], a: 'posts', why: 'Held a ring of timber posts.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '3. Sledges and rollers made out of ______ ______ (TWO WORDS).', accept: ['tree trunks'], a: 'tree trunks', why: 'Fashioned sledges and rollers out of tree trunks.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '4. Baskets hauled by ______ (ONE WORD).', accept: ['oxen'], a: 'oxen', why: 'Hauled by oxen.', hint: 'Animals.' },
    { t: 'fib', q: '5. Geological theory: brought from Wales by ______ (ONE WORD).', accept: ['glaciers'], a: 'glaciers', why: 'Some scientists suggested it was glaciers.', hint: 'Ice sheets.' },
    { t: 'fib', q: '6. 17th-century theory: builders were Celtic ______ (ONE WORD).', accept: ['druids'], a: 'druids', why: 'Claimed it was built by Celtic druids.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '7. Many experts agree it was used as a ______ site (ONE WORD).', accept: ['burial'], a: 'burial', why: 'Used as a burial site.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '8. In the 1960s, suggested it worked as a kind of ______ (ONE WORD).', accept: ['calendar'], a: 'calendar', why: 'Worked as a kind of calendar.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '9. During the third phase, sandstone slabs were placed in both outer areas and the middle.', a: 0, why: 'Outer crescent/ring and trilithons in the centre. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '10. There is scientific proof that the bluestones stood in the same spot until c. 1600 BCE.', a: 1, why: 'Bluestones were repositioned several times. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: "11. John Aubrey's claim about Stonehenge was supported by 20th-century findings.", a: 1, why: '20th-century dating disproved his druid theory. FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '12. Objects discovered at Stonehenge indicate it was constructed by a number of different groups.', a: 0, why: 'Artefacts show different groups contributed over 1,500 years. TRUE.', hint: 'Paragraph 1-2.' },
    { t: 'tf', q: "13. Criticism of Gerald Hawkins' theory has come mainly from other astronomers.", a: 2, why: 'Who criticised Hawkins is not stated. NOT GIVEN.', hint: 'Paragraph 2.' }
  ]
};

FE_SECTIONS['C18T2-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 18 Test 2 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — US Households by Annual Income (2007, 2011, 2015)',
      mins: 20,
      prompt: 'The chart below shows the number of households in the US by their annual income in 2007, 2011 and 2015.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Annual Income Bracket', '2007 (millions)', '2011 (millions)', '2015 (millions)'],
        ['Less than $25,000', '25', '28', '27'],
        ['$25,000–$49,999', '26', '29', '28'],
        ['$50,000–$74,999', '21', '21', '21'],
        ['$75,000–$99,999', '14', '14', '15'],
        ['$100,000 or more', '29', '27', '33']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — University Students Studying Other Subjects',
      mins: 40,
      prompt: 'Some university students want to learn about other subjects in addition to their main subjects. Others believe it is more important to give all their time and attention to studying for a qualification.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C18T2-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 18 Test 2',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Science',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Did you like studying science when you were at school?',
        '2. What do you remember about your science teachers at school?',
        '3. How interested are you in science now?',
        '4. What do you think has been an important recent scientific development?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Tourist Attraction You Would Recommend',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a tourist attraction in your country that you would recommend.',
        '• what the tourist attraction is',
        '• where in your country this tourist attraction is',
        '• what visitors can see and do at this tourist attraction',
        '• and explain why you would recommend this tourist attraction.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Museums & Art Galleries / The Holiday Industry',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What are the most popular museums and art galleries where you live?',
        '2. Do you believe that all museums and art galleries should be free?',
        '3. What kinds of things make a museum or art gallery an interesting place to visit?',
        '4. Why do you think some people book package holidays rather than travelling independently?',
        '5. Would you say that large numbers of tourists cause problems for local people?',
        '6. What sort of impact can large holiday resorts have on the environment?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 18 — TEST 3
────────────────────────────────────────────── */

FE_SECTIONS['C18T3-L1'] = {
  type: 'listening',
  title: 'Listening — Wayside Camera Club Membership',
  mins: 30,
  chunks: [
    "Dan Green: My address is 52 Marrowfield Street, Peacetown, and I heard about the club from a relative. I want to join to enter competitions and to socialise, and I'd like full membership at £30.",
    "Dan: In the 'Domestic Life' competition, the judges criticised my photo's composition. In 'Beautiful Sunsets', the scene had to show clouds, and my feedback was that my timing was wrong. In 'Animal Magic', there had to be animal movement, and my fox photo at night was too dark."
  ],
  questions: [
    { t: 'fib', q: '1. Home address: 52 ______ Street, Peacetown (ONE WORD).', accept: ['Marrowfield'], a: 'Marrowfield', why: 'Marrowfield Street.', hint: 'Street name.' },
    { t: 'fib', q: '2. Heard about us from a ______ (ONE WORD).', accept: ['relative'], a: 'relative', why: 'From a relative.', hint: 'Family member.' },
    { t: 'fib', q: '3. Reasons for joining: to enter competitions and to ______ (ONE WORD).', accept: ['socialise', 'socialize'], a: 'socialise', why: 'To socialise.', hint: 'Meet people.' },
    { t: 'fib', q: '4. Type of membership: ______ membership (£30) (ONE WORD).', accept: ['full'], a: 'full', why: 'Full membership.', hint: 'Complete level.' },
    { t: 'fib', q: '5. First competition title: ______ ______ (TWO WORDS).', accept: ['Domestic Life'], a: 'Domestic Life', why: 'Domestic Life.', hint: 'Home scene.' },
    { t: 'fib', q: "6. 'Beautiful Sunsets': scene must show ______ (ONE WORD).", accept: ['clouds'], a: 'clouds', why: 'Instructions were to capture the clouds as well.', hint: 'In the sky.' },
    { t: 'fib', q: '7. Feedback: the ______ was wrong (ONE WORD).', accept: ['timing'], a: 'timing', why: 'So the timing wasn\'t right.', hint: 'Too soon.' },
    { t: 'fib', q: '8. Third competition title: ______ ______ (TWO WORDS).', accept: ['Animal Magic'], a: 'Animal Magic', why: 'Called Animal Magic.', hint: 'Wildlife theme.' },
    { t: 'fib', q: '9. Scene must show ______ ______ (ONE/TWO WORDS).', accept: ['animal movement', 'movement'], a: 'animal movement', why: 'Had to be some movement in the scene.', hint: 'Action.' },
    { t: 'fib', q: '10. Feedback: the photograph was too ______ (ONE WORD).', accept: ['dark'], a: 'dark', why: 'Suspected it was a bit dark.', hint: 'Taken at night.' }
  ]
};

FE_SECTIONS['C18T3-R1'] = {
  type: 'reading',
  title: 'Reading — Materials to take us beyond concrete',
  mins: 20,
  passage: `<p><b>Materials to take us beyond concrete</b></p>
<p><b>A–C</b> Concrete is cheap and abundant worldwide, making it hard to replace. <b>D–E</b> Environmental concerns are encouraging architects to use wood in modern construction. Challenges include moisture causing wood to swell, pests, and fire risk. However, cross-laminated timber glues layers of solid wood together to create blocks as strong as concrete and steel, and experts say wooden buildings can be built with greater speed and less noise. High-rise wooden buildings exist in various countries.</p>
<p><b>F</b> Stora Enso vice-president Markus Mannström reports growing global demand for timber due to climate concerns, though more proven projects are needed before wood is a real alternative for tall buildings. <b>G</b> Fly ash (from coal plants) and slag (from iron-ore smelting) can replace up to 15–30% of cement, though Anna Surgenor (UK Green Building Council) notes long-distance transport using fossil fuels may reduce overall carbon savings.</p>`,
  questions: [
    { t: 'mcq', q: '1. Which section explains the industrial processes creating potential raw materials for concrete?', opts: ['Section C', 'Section E', 'Section F', 'Section G'], a: 3, why: 'Section G explains fly ash from coal plants and slag from iron-ore smelting.', hint: 'Section G.' },
    { t: 'mcq', q: '2. Which section refers to various locations where high-rise wooden buildings can be found?', opts: ['Section B', 'Section D', 'Section F', 'Section H'], a: 1, why: 'Section D lists locations of wooden towers.', hint: 'Section D.' },
    { t: 'mcq', q: '3. Which section indicates how widely available the raw materials of concrete are?', opts: ['Section A', 'Section C', 'Section E', 'Section G'], a: 1, why: 'Section C discusses abundance of concrete raw materials.', hint: 'Section C.' },
    { t: 'mcq', q: '4. Which section notes more high-rise wooden projects are needed before wood is a viable alternative?', opts: ['Section D', 'Section E', 'Section F', 'Section H'], a: 2, why: 'Section F: only when a wider range of projects has been proven in practice.', hint: 'Section F.' },
    { t: 'fib', q: '5. Environmental concerns are encouraging ______ to use wood (ONE WORD).', accept: ['architects'], a: 'architects', why: 'Encouraging architects to use wood.', hint: 'Building designers.' },
    { t: 'fib', q: '6. As ______ in the atmosphere enters wood, it increases in size (ONE WORD).', accept: ['moisture'], a: 'moisture', why: 'Moisture causes wood to swell.', hint: 'Water/humidity.' },
    { t: 'fib', q: '7. ______ of solid wood are glued together to create building blocks (ONE WORD).', accept: ['layers'], a: 'layers', why: 'Layers of solid wood glued together.', hint: 'Stacked sheets.' },
    { t: 'fib', q: '8. Improvement in terms of the ______ with which they can be constructed (ONE WORD).', accept: ['speed'], a: 'speed', why: 'Constructed at a greater speed.', hint: 'How fast.' },
    { t: 'mcq', q: '9. "Environmental advantage of cement alternatives may not be as great as initially assumed." Who?', opts: ['Markus Mannström', 'Anna Surgenor', 'Felix Preston & Johanna Lehne'], a: 1, why: 'Anna Surgenor noted transport emissions.', hint: 'Section G.' },
    { t: 'mcq', q: '10. "Hard to create a construction alternative to concrete with comparable benefits."', opts: ['Section A–C expert', 'Markus Mannström', 'Anna Surgenor'], a: 0, why: 'Concrete is uniquely versatile and cheap.', hint: 'Early sections.' },
    { t: 'mcq', q: '11. "Worries about the environment have led to increased interest in wood." Who?', opts: ['Markus Mannström', 'Anna Surgenor', 'Felix Preston & Johanna Lehne'], a: 0, why: 'Markus Mannström reported climate change concerns driving demand.', hint: 'Section F.' },
    { t: 'mcq', q: '12. "Novel cements have not yet broken through commercially." Who?', opts: ['Markus Mannström', 'Anna Surgenor', 'Felix Preston & Johanna Lehne'], a: 2, why: 'Felix Preston and Johanna Lehne in Section H.', hint: 'Section H.' },
    { t: 'mcq', q: '13. "Demand for timber products is rising globally including in Asia." Who?', opts: ['Markus Mannström', 'Anna Surgenor', 'Felix Preston & Johanna Lehne'], a: 0, why: 'Markus Mannström, Stora Enso.', hint: 'Section F.' }
  ]
};

FE_SECTIONS['C18T3-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 18 Test 3 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Central Library Floor Plan (20 Years Ago vs Today)',
      mins: 20,
      prompt: 'The diagram below shows the floor plan of a public library 20 years ago and how it looks now.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Area', '20 Years Ago', 'Today'],
        ['Centre', 'Tables & chairs', 'Open space; All reference books & Self-service machines'],
        ['North / Back', "CDs/videos/games + Children's books", 'Storytelling events + Lecture room'],
        ['South / Front', 'Reading room + Enquiry desk', 'Computer room + Café']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Rural to Urban Migration',
      mins: 40,
      prompt: 'In many countries around the world, rural people are moving to cities, so the population in the countryside is decreasing.\n\nDo you think this is a positive or a negative development?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C18T3-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 18 Test 3',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Online Shopping',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. How often do you buy things online?',
        '2. What was the last thing you bought online?',
        '3. Do you ever see things in shops and then buy them online?',
        '4. Do you think the popularity of online shopping is changing your town or city centre?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — Visiting a Family Member at Home',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a time when you enjoyed visiting a member of your family in their home.',
        '• who you visited and where they lived',
        '• why you made this visit',
        '• what happened during this visit',
        '• and explain what you enjoyed about this visit.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Family Occasions / Everyday Life in Families',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. When do families celebrate together in your country?',
        '2. How often do all the generations in a family come together in your country?',
        '3. Why is it that some people might not enjoy attending family occasions?',
        '4. Do you think it is a good thing for parents to help their children with schoolwork?',
        '5. How important do you think it is for families to eat together at least once a day?',
        '6. Do you believe that everyone in a family should share household tasks?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 18 — TEST 4
────────────────────────────────────────────── */

FE_SECTIONS['C18T4-L1'] = {
  type: 'listening',
  title: 'Listening — Job Details from Employment Agency',
  mins: 30,
  chunks: [
    "Greg: We have a role as a receptionist at Fordham Medical Centre on Chastons Road — spelled C-H-A-S-T-O-N-S — near the station. Work involves dealing with enquiries, making appointments and reorganising them, and maintaining the internal database.",
    "Greg: They require someone with experience (like your sports centre job), a calm and confident manner when dealing with patients, and good IT skills.",
    "Greg: It's a temporary contract until the end of September with further opportunities possible. Hours are 7.45 am to 1.15 pm Monday to Friday, and parking is available onsite."
  ],
  questions: [
    { t: 'fib', q: '1. Role: ______ (ONE WORD).', accept: ['receptionist'], a: 'receptionist', why: 'Receptionist role.', hint: 'Front desk.' },
    { t: 'fib', q: '2. Location: Fordham ______ Centre (ONE WORD).', accept: ['Medical'], a: 'Medical', why: 'Fordham Medical Centre.', hint: 'Health clinic.' },
    { t: 'fib', q: '3. Address: ______ Road, Fordham (ONE WORD).', accept: ['Chastons'], a: 'Chastons', why: 'Spelled C-H-A-S-T-O-N-S.', hint: 'Street name.' },
    { t: 'fib', q: '4. Work involves making ______ and reorganising them (ONE WORD).', accept: ['appointments'], a: 'appointments', why: 'Making appointments, face to face or on the phone.', hint: 'Bookings.' },
    { t: 'fib', q: '5. Maintaining the internal ______ (ONE WORD).', accept: ['database'], a: 'database', why: 'Keeping the centre\'s database up-to-date.', hint: 'Digital records.' },
    { t: 'fib', q: '6. Requirement: ______ (essential) (ONE WORD).', accept: ['experience'], a: 'experience', why: 'Require someone with experience.', hint: 'Prior work.' },
    { t: 'fib', q: '7. Calm and ______ manner (ONE WORD).', accept: ['confident'], a: 'confident', why: 'Be confident when interacting with the public.', hint: 'Self-assured.' },
    { t: 'fib', q: '8. ______ job — further opportunities may be available (ONE WORD).', accept: ['temporary'], a: 'temporary', why: 'This is not a permanent job, it is temporary.', hint: 'Short-term.' },
    { t: 'fib', q: '9. Hours: 7.45 am to ______ pm Monday to Friday (TIME).', accept: ['1.15', '1:15'], a: '1.15', why: 'Finish at one fifteen.', hint: 'Afternoon time.' },
    { t: 'fib', q: '10. ______ is available onsite (ONE WORD).', accept: ['parking', 'Parking'], a: 'parking', why: 'Is there parking available? Yes, there is.', hint: 'For cars.' }
  ]
};

FE_SECTIONS['C18T4-R1'] = {
  type: 'reading',
  title: 'Reading — Green roofs',
  mins: 20,
  passage: `<p><b>Green roofs</b></p>
<p><b>A</b> Rooftops covered with grass and vegetable gardens are now common, offering benefits such as saving on energy costs, mitigating floods, creating wildlife habitats, tackling air pollution and growing food. <b>B</b> Research shows green roofs can integrate with 'living walls' and drainage systems; doctors prescribe outdoor gardening for anxiety and depression, and green spaces help prevent obesity.</p>
<p><b>C</b> In North America, San Francisco and Toronto have green-roof policies. Newer buildings hold greater weight, enabling deeper soil to keep more water and cultivate a greater variety of plants. <b>D</b> Convincing investors requires economic arguments like 'natural capital'. <b>E</b> Variations include 'blue roofs' (holding water longer), solar-green roofs, and 'brown roofs' that maximise biodiversity.</p>`,
  questions: [
    { t: 'mcq', q: '1. Which paragraph mentions the need to make a persuasive argument for financial benefits?', opts: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D'], a: 3, why: 'Paragraph D discusses economic arguments and natural capital.', hint: 'Paragraph D.' },
    { t: 'mcq', q: '2. Which paragraph mentions newer buildings being more suitable for green roofs?', opts: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D'], a: 2, why: 'Paragraph C compares newer buildings with retro-fitting old ones.', hint: 'Paragraph C.' },
    { t: 'mcq', q: '3. Which paragraph describes new variations like blue roofs and brown roofs?', opts: ['Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'], a: 3, why: 'Paragraph E describes blue roofs and brown roofs.', hint: 'Paragraph E.' },
    { t: 'mcq', q: '4. Which paragraph mentions green roofs integrating with living walls and drainage?', opts: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph E'], a: 1, why: 'Paragraph B describes integration with living walls and street trees.', hint: 'Paragraph B.' },
    { t: 'mcq', q: '5. Which paragraph mentions London policies like the London Plan?', opts: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D'], a: 0, why: 'Paragraph A mentions the London Plan.', hint: 'Paragraph A.' },
    { t: 'fib', q: '6. Reducing how much money is spent on ______ (ONE WORD).', accept: ['energy'], a: 'energy', why: 'Saving on energy costs.', hint: 'Paragraph A.' },
    { t: 'fib', q: '7. In many cases, they can also be used for producing ______ (ONE WORD).', accept: ['food'], a: 'food', why: 'Even growing food.', hint: 'Paragraph A.' },
    { t: 'fib', q: '8. Medical profession recommends ______ to help cope with mental health issues (ONE WORD).', accept: ['gardening'], a: 'gardening', why: 'Prescribing time spent gardening outdoors.', hint: 'Paragraph B.' },
    { t: 'fib', q: '9. Green spaces can prevent physical problems such as ______ (ONE WORD).', accept: ['obesity'], a: 'obesity', why: 'Help people avoid obesity.', hint: 'Paragraph B.' },
    { t: 'mcq', q: '10. Which is an advantage of newer buildings for green roofs in Paragraph C?', opts: ['longer growing season', 'greater water-storage capacity', 'lower installation cost', 'simpler drainage'], a: 1, why: 'Keep enough water at roof height and hold greater weight.', hint: 'Paragraph C.' },
    { t: 'mcq', q: '11. Which is another advantage of newer buildings in Paragraph C?', opts: ['ability to cultivate more plant types', 'more economical water use', 'less maintenance needed', 'faster construction'], a: 0, why: 'Easier to grow a greater variety of plants since soil can be deeper.', hint: 'Paragraph C.' },
    { t: 'mcq', q: '12. Which is an aim of new variations in Paragraph E?', opts: ['to provide habitats for a wide range of species', 'to grow plants in wettest climates', 'to regulate temperature', 'to supply other buildings'], a: 0, why: 'Brown roofs maximise biodiversity.', hint: 'Paragraph E.' },
    { t: 'mcq', q: '13. Which is another aim of new variations in Paragraph E?', opts: ['to generate power from a sustainable source', 'to replace traditional roofs', 'to eliminate drainage', 'to reduce weight'], a: 0, why: 'Combinations of green roofs with solar panels.', hint: 'Paragraph E.' }
  ]
};

FE_SECTIONS['C18T4-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 18 Test 4 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Monthly Change in Metal Prices (2014)',
      mins: 20,
      prompt: 'The graph below shows the average monthly change in the prices of three metals during 2014.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Month (2014)', 'Copper (%)', 'Nickel (%)', 'Zinc (%)'],
        ['Jan', '+2%', '+6%', '+1%'],
        ['Mar', '+1.5%', '+1%', '+3%'],
        ['Jun', '-0.5%', '-3%', '-1%'],
        ['Sep', '+1%', '+1%', '+0.5%'],
        ['Dec', '+1.5%', '+1%', '+2%']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Ageing Population',
      mins: 40,
      prompt: 'In many countries, people are now living longer than ever before. Some people say an ageing population creates problems for governments. Other people think there are benefits if society has more elderly people.\n\nTo what extent do the advantages of having an ageing population outweigh the disadvantages?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C18T4-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 18 Test 4',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Sleep',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. How many hours do you usually sleep at night?',
        '2. Do you sometimes sleep during the day?',
        "3. What do you do if you can't get to sleep at night?",
        "4. Do you ever remember the dreams you've had while you were asleep?"
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — Meeting Someone Who Became a Good Friend',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a time when you met someone who you became good friends with.',
        '• who you met',
        '• when and where you met this person',
        '• what you thought about this person when you first met',
        '• and explain why you think you became good friends with this person.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Friends at School / Making New Friends',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. How important is it for children to have lots of friends at school?',
        '2. Do you think it is wrong for parents to influence which friends their children have?',
        '3. Why do you think children often choose different friends as they get older?',
        '4. If a person is moving to a new town, what is a good way for them to make friends?',
        '5. Can you think of any disadvantages of making new friends online?',
        '6. Would you say it is harder for people to make new friends as they get older?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   REGISTER ALL CAMBRIDGE 18 TESTS IN FE_TESTS
────────────────────────────────────────────── */

[1, 2, 3, 4].forEach(t => {
  FE_TESTS[`C18-T${t}-L`] = { name: `Cambridge 18 · Test ${t} Listening`, skill: 'li', mins: 30, secs: [`C18T${t}-L1`] };
  FE_TESTS[`C18-T${t}-R`] = { name: `Cambridge 18 · Test ${t} Reading`,   skill: 'rd', mins: 20, secs: [`C18T${t}-R1`] };
  FE_TESTS[`C18-T${t}-W`] = { name: `Cambridge 18 · Test ${t} Writing`,   skill: 'wr', mins: 60, secs: [`C18T${t}-W1`] };
  FE_TESTS[`C18-T${t}-S`] = { name: `Cambridge 18 · Test ${t} Speaking`,  skill: 'sp', mins: 14, secs: [`C18T${t}-S1`] };
  FE_TESTS[`C18-T${t}-F`] = { name: `Cambridge 18 · Test ${t} Full Suite`, skill: 'full', mins: 110, secs: [`C18T${t}-L1`, `C18T${t}-R1`, `C18T${t}-W1`] };
});

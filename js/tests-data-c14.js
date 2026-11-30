/* ============================================================
   THE FOREIGN EXPRESS — Cambridge IELTS 14 Academic
   Source: Cambridge IELTS 14 Academic Student's Book with Answers
   © Cambridge University Press & Assessment
   Content used for educational practice purposes.
   ============================================================ */

/* ──────────────────────────────────────────────
   CAMBRIDGE 14 — TEST 1
────────────────────────────────────────────── */

FE_SECTIONS['C14T1-L1'] = {
  type: 'listening',
  title: 'Listening — Crime Report Form',
  mins: 30,
  chunks: [
    "Officer: Good morning. Louise: I want to report a theft — Louise Taylor. I'm Canadian, born 14 December 1977. I'm an interior designer and I'm visiting for two months on business to buy antique furniture. Right now I'm staying at Park Apartments on King Street, number 15.",
    "Louise: Yesterday — September 10th — I had my backpack on in a supermarket, and when I opened it my wallet with about £250 sterling was gone, and my phone had gone as well.",
    "Louise: Earlier, around 4 pm, my friend and I were leaving the museum when a group of young boys crowded round us asking what time it was, then ran off. One was about 12, slim build, with blond hair. Officer: Your ten-digit crime reference number is 87954 82361."
  ],
  questions: [
    { t: 'fib', q: '1. Nationality: ______ (ONE WORD).', accept: ['Canadian'], a: 'Canadian', why: 'I am actually Canadian.', hint: 'Country nationality.' },
    { t: 'fib', q: '2. Reason for visit: business (to buy antique ______) (ONE WORD).', accept: ['furniture'], a: 'furniture', why: 'Come over to buy old furniture, antiques.', hint: 'Home items.' },
    { t: 'fib', q: '3. Current address: ______ Apartments (No 15) (ONE WORD).', accept: ['Park'], a: 'Park', why: 'Got a place at Park Apartments.', hint: 'Apartment name.' },
    { t: 'fib', q: '4. Wallet containing approximately £______ (NUMBER).', accept: ['250', '250 sterling'], a: '250', why: 'About £250 sterling, I should think.', hint: 'Amount in pounds.' },
    { t: 'fib', q: '5. Also stolen: a ______ (ONE WORD).', accept: ['phone'], a: 'phone', why: 'I realised my phone had gone as well.', hint: 'Mobile device.' },
    { t: 'fib', q: '6. Date of theft: ______ (DATE).', accept: ['10 September', '10th September', 'September 10', 'September 10th'], a: '10 September', why: 'That was September the tenth.', hint: 'September date.' },
    { t: 'fib', q: '7. Location: outside the ______ at about 4 pm (ONE WORD).', accept: ['museum'], a: 'museum', why: 'Leaving the museum at about 4 o clock.', hint: 'Cultural building.' },
    { t: 'fib', q: '8. Some boys asked for the ______ then ran off (ONE WORD).', accept: ['time'], a: 'time', why: 'Asking us what time it was.', hint: 'Clock question.' },
    { t: 'fib', q: '9. Suspect was about 12, slim build with ______ hair (ONE WORD).', accept: ['blond', 'blonde'], a: 'blond', why: 'He was blond.', hint: 'Hair colour.' },
    { t: 'fib', q: '10. Crime reference number: ______ (NUMBER).', accept: ['87954 82361', '8795482361'], a: '87954 82361', why: 'Ten digits: 87954 82361.', hint: '10-digit number.' }
  ]
};

FE_SECTIONS['C14T1-R1'] = {
  type: 'reading',
  title: "Reading — The Importance of Children's Play",
  mins: 20,
  passage: `<p><b>The Importance of Children's Play</b></p>
<p>Brick by brick, six-year-old Alice is building a magical kingdom. Although she isn't aware of it, this fantasy is helping her take her first steps towards her capacity for creativity. Minutes later, she plays schools with her brother, practising how to regulate her emotions, and later settles down with a board game, learning about the need to follow rules and take turns.</p>
<p>Dr David Whitebread (University of Cambridge) is mindful of a worldwide decline in play, pointing out that over half the people in the world now live in cities. Outdoor play is curtailed by perceptions of risk to do with traffic, parents' wish to protect children from crime, and greater competition in academic learning and schools. International bodies like the UN and EU lack the evidence to base policies on, and want to know the long-term impact of play on the child's later life.</p>
<p>Dr Sara Baker explains that play supports children's self-control, and the ability to self-regulate has been shown to be a key predictor of academic performance. Dr Jenny Gibson adds that observing children at play can give clues about their well-being and be useful in the diagnosis of neurodevelopmental disorders like autism. In Whitebread's study, children first created their story with Lego, and not a single child said they didn't know what to write about. Yet Whitebread notes that somehow the importance of play has been lost in recent decades, regarded as trivial compared with 'work'.</p>`,
  questions: [
    { t: 'fib', q: "1. Building a 'magical kingdom' may help develop ______ (ONE WORD).", accept: ['creativity'], a: 'creativity', why: 'Helping her take her first steps towards her capacity for creativity.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '2. Board games involve ______ and turn-taking (ONE WORD).', accept: ['rules'], a: 'rules', why: 'Learning about the need to follow rules and take turns.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '3. Populations of ______ have grown (ONE WORD).', accept: ['cities'], a: 'cities', why: 'Over half the people in the world now live in cities.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '4. Opportunities for free play are limited due to fear of ______ (ONE WORD).', accept: ['traffic'], a: 'traffic', why: 'Curtailed by perceptions of risk to do with traffic.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '5. Also limited due to fear of ______ (ONE WORD).', accept: ['crime'], a: 'crime', why: 'Protect their children from being the victims of crime.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '6. Increased ______ in schools (ONE WORD).', accept: ['competition'], a: 'competition', why: 'Leading to greater competition in academic learning and schools.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '7. It is difficult to find ______ to support new policies (ONE WORD).', accept: ['evidence'], a: 'evidence', why: 'What they often lack is the evidence to base policies on.', hint: 'Paragraph 2.' },
    { t: 'fib', q: "8. Research needs to study the impact of play on the rest of the child's ______ (ONE WORD).", accept: ['life'], a: 'life', why: 'Impact it has on the child\'s later life.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '9. Children with good self-control are known to be likely to do well at school later on.', a: 0, why: 'The ability to self-regulate has been shown to be a key predictor of academic performance. TRUE.', hint: 'Paragraph 3.' },
    { t: 'tf', q: '10. The way a child plays may provide information about possible medical problems.', a: 0, why: 'Can be useful in the diagnosis of neurodevelopmental disorders like autism. TRUE.', hint: 'Paragraph 3.' },
    { t: 'tf', q: "11. Playing with dolls was found to benefit girls' writing more than boys' writing.", a: 2, why: 'No gender comparison is mentioned. NOT GIVEN.', hint: 'Paragraph 3.' },
    { t: 'tf', q: '12. Children had problems thinking up ideas when they first created the story with Lego.', a: 1, why: 'Not a single child said they did not know what to write about. FALSE.', hint: 'Paragraph 3.' },
    { t: 'tf', q: "13. People nowadays regard children's play as less significant than they did in the past.", a: 0, why: 'Somehow the importance of play has been lost in recent decades. TRUE.', hint: 'Final sentence.' }
  ]
};

FE_SECTIONS['C14T1-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 14 Test 1 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Sodium, Saturated Fat & Added Sugar in USA Meals',
      mins: 20,
      prompt: 'The charts below show the average percentages in typical meals of three types of nutrients, all of which may be unhealthy if eaten too much.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Meal', 'Sodium (%)', 'Saturated Fat (%)', 'Added Sugar (%)'],
        ['Breakfast', '14%', '16%', '16%'],
        ['Lunch', '29%', '26%', '19%'],
        ['Dinner', '43%', '37%', '23%'],
        ['Snacks', '14%', '21%', '42%']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Accepting vs Improving a Bad Situation',
      mins: 40,
      prompt: 'Some people believe that it is best to accept a bad situation, such as an unsatisfactory job or shortage of money. Others argue that it is better to try and improve such situations.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C14T1-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 14 Test 1',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Future',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What job would you like to have ten years from now?',
        '2. How useful will English be for your future?',
        '3. How much travelling do you hope to do in the future?',
        '4. How do you think your life will change in the future?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Thought-Provoking Book',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a book that you enjoyed reading because you had to think a lot.',
        '• what this book was',
        '• why you decided to read it',
        '• what reading this book made you think about',
        '• and explain why you enjoyed reading this book.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Children and Reading / Electronic Books',
      prepSec: 0,
      answerSec: 300,
      questions: [
        "1. What are the most popular types of children's books in your country?",
        '2. What are the benefits of parents reading books to their children?',
        '3. Should parents always let children choose the books they read?',
        '4. How popular are electronic books in your country?',
        '5. What are the advantages of parents reading electronic books (compared to printed books)?',
        '6. Will electronic books ever completely replace printed books in the future?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 14 — TEST 2
────────────────────────────────────────────── */

FE_SECTIONS['C14T2-L1'] = {
  type: 'listening',
  title: 'Listening — Total Health Clinic',
  mins: 30,
  chunks: [
    "Carl: Good morning, Julie Anne Garcia. Can I have your contact phone number? Julie: It's 219 442 9785. Carl: Date of birth? Julie: October 10th, 1992. I work full-time in Esterhazy's restaurant chain — I'm a manager now. My insurance company is Cawley Life Insurance — spelled C-A-W-L-E-Y.",
    "Julie: I've been getting a pain in my left knee. It's three weeks since I first noticed it. I've taken painkillers and applied ice.",
    "Julie: I play a lot of tennis and belong to a club, and normally I go running three or four times a week. Last year I slipped and hurt my shoulder, but that's better now. I have no allergies, and I only take vitamins regularly."
  ],
  questions: [
    { t: 'fib', q: '1. Contact phone: ______ (NUMBER).', accept: ['219 442 9785', '2194429785'], a: '219 442 9785', why: 'It is 219 442 9785.', hint: '10-digit phone.' },
    { t: 'fib', q: '2. Date of birth: ______ 1992 (DATE).', accept: ['10 October', '10th October', 'October 10', 'October 10th'], a: '10 October', why: 'October tenth, 1992.', hint: 'Month and day.' },
    { t: 'fib', q: '3. Occupation: works as a ______ (ONE WORD).', accept: ['manager'], a: 'manager', why: 'I am a manager now.', hint: 'Restaurant role.' },
    { t: 'fib', q: '4. Insurance company: ______ Life Insurance (ONE WORD).', accept: ['Cawley'], a: 'Cawley', why: 'Spelled C-A-W-L-E-Y.', hint: 'Listen for spelling.' },
    { t: 'fib', q: '5. Type of problem: pain in her left ______ (ONE WORD).', accept: ['knee'], a: 'knee', why: 'Pain in my knee, the left one.', hint: 'Leg joint.' },
    { t: 'fib', q: '6. When it began: ______ ago (TWO WORDS).', accept: ['3 weeks', 'three weeks'], a: '3 weeks', why: 'It is three weeks since I first noticed it.', hint: 'Duration.' },
    { t: 'fib', q: '7. Sports played: belongs to a ______ club (ONE WORD).', accept: ['tennis'], a: 'tennis', why: 'I play a lot of tennis and belong to a club.', hint: 'Racket sport.' },
    { t: 'fib', q: '8. Goes ______ regularly (ONE WORD).', accept: ['running'], a: 'running', why: 'Normally I go running a few times a week.', hint: 'Cardio exercise.' },
    { t: 'fib', q: '9. Medical history: injured her ______ last year (ONE WORD).', accept: ['shoulder'], a: 'shoulder', why: 'Slipped and hurt my shoulder.', hint: 'Upper body joint.' },
    { t: 'fib', q: '10. No regular medication apart from ______ (ONE WORD).', accept: ['vitamins'], a: 'vitamins', why: 'I take vitamins, but that is all.', hint: 'Health supplements.' }
  ]
};

FE_SECTIONS['C14T2-R1'] = {
  type: 'reading',
  title: 'Reading — Alexander Henderson (1831–1913)',
  mins: 20,
  passage: `<p><b>Alexander Henderson (1831–1913)</b></p>
<p>Alexander Henderson was born in Scotland in 1831 and was the son of a successful merchant. The family owned Press Estate, and Alexander spent much of his childhood there; even after going to school in Edinburgh, he returned to Press at weekends. In 1849 he began an apprenticeship as an accountant; though he never liked business, he stayed with it to please his family. In October 1855, he emigrated to Canada and settled in Montreal.</p>
<p>In 1857 Henderson learned photography and became a colleague of William Notman; in 1865 they cooperated on experiments with magnesium flares. Their styles were quite different: Notman's landscapes were noted for bold realism, while Henderson produced romantic images. In 1866 he opened a photographic studio, and from about 1870 dropped portraiture to specialize in landscape photography. There was little amateur photography before the late 1880s because of time-consuming techniques and the weight of the equipment. People wanted photographs as souvenirs or as gifts.</p>
<p>Henderson travelled widely in Quebec and Ontario in the 1870s and 1880s, often travelling by canoe on eastern rivers. In 1875 he was commissioned by the Intercolonial Railway to record principal structures along the almost-completed line from Montreal to Halifax. In 1885 he went west along the Canadian Pacific Railway (CPR) to Rogers Pass, photographing the mountains and railway construction. He continued with CPR until retiring in 1897.</p>`,
  questions: [
    { t: 'tf', q: '1. Henderson rarely visited the area around Press estate when he was younger.', a: 1, why: 'He spent much of his childhood there and returned at weekends. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '2. Henderson pursued a business career because it was what his family wanted.', a: 0, why: 'He stayed with it to please his family. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '3. Henderson and Notman were surprised by the results of their 1865 experiment.', a: 2, why: 'Whether they were surprised is not stated. NOT GIVEN.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '4. There were many similarities between Henderson’s early landscapes and those of Notman.', a: 1, why: 'Their styles of photography were quite different. FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '5. The studio that Henderson opened in 1866 was close to his home.', a: 2, why: 'Location relative to his home is not stated. NOT GIVEN.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '6. Henderson gave up portraiture so that he could focus on taking photographs of scenery.', a: 0, why: 'From about 1870 he dropped portraiture to specialize in landscape photography. TRUE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '7. When Henderson began work for the Intercolonial Railway, the Montreal to Halifax line had been finished.', a: 1, why: 'Along the almost-completed line connecting Montreal to Halifax. FALSE.', hint: 'Paragraph 3.' },
    { t: 'tf', q: "8. Henderson's last work as a photographer was with the Canadian Pacific Railway.", a: 0, why: 'He continued in his CPR post until 1897, when he retired completely. TRUE.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '9. Born in Scotland in 1831 — father was a ______ (ONE WORD).', accept: ['merchant'], a: 'merchant', why: 'Son of a successful merchant.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '10. People bought photos because photography took time and the ______ was heavy (ONE WORD).', accept: ['equipment'], a: 'equipment', why: 'Weight of the equipment.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '11. Photographs Henderson sold were ______ or souvenirs (ONE WORD).', accept: ['gifts'], a: 'gifts', why: 'As souvenirs of a trip or as gifts.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '12. Took many trips along eastern rivers in a ______ (ONE WORD).', accept: ['canoe'], a: 'canoe', why: 'Often travelled by canoe.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '13. Photographed the ______ and the railway at Rogers Pass (ONE WORD).', accept: ['mountains'], a: 'mountains', why: 'Took photographs of the mountains and the progress of construction.', hint: 'Paragraph 3.' }
  ]
};

FE_SECTIONS['C14T2-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 14 Test 2 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Export Earnings by Category (2015 vs 2016)',
      mins: 20,
      prompt: "The chart below shows the value of one country's exports in various categories during 2015 and 2016. The table shows the percentage change in each category of exports in 2016 compared with 2015.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
      table: [
        ['Product Category', '2015 ($ billion)', '2016 ($ billion)', '% Change'],
        ['Petroleum products', '60.1', '63.0', '+3%'],
        ['Engineered goods', '57.2', '61.9', '+8.5%'],
        ['Gems and jewellery', '43.0', '40.8', '-5.18%'],
        ['Agricultural products', '30.5', '30.8', '+0.81%'],
        ['Textiles', '26.2', '30.2', '+15.24%']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Loss of Species vs Other Environmental Problems',
      mins: 40,
      prompt: 'Some people say that the main environmental problem of our time is the loss of particular species of plants and animals. Others say that there are more important environmental problems.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C14T2-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 14 Test 2',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Social Media',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Which social media websites do you use?',
        '2. How much time do you spend on social media sites?',
        '3. What kind of information about yourself have you put on social media?',
        "4. Is there anything you don't like about social media?"
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — Something Bought for Your Home',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe something you liked very much which you bought for your home.',
        '• what you bought',
        '• when and where you bought it',
        '• why you chose this particular thing',
        '• and explain why you liked it so much.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Creating a Nice Home / Different Types of Home',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Why do some people buy lots of things for their home?',
        '2. Do you think it is very expensive to make a home look nice?',
        "3. Why don't some people care about how their home looks?",
        '4. In what ways is living in a flat/apartment better than living in a house?',
        '5. Do you think homes will look different in the future?',
        '6. Do you agree that the kinds of homes people prefer change as they get older?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 14 — TEST 3
────────────────────────────────────────────── */

FE_SECTIONS['C14T3-L1'] = {
  type: 'listening',
  title: 'Listening — Flanders Conference Hotel',
  mins: 30,
  chunks: [
    "Angela: Hello, Flanders Conference Hotel, Angela speaking. For the weekend beginning February 4th, we have the Tesla room — spelled T-E-S-L-A — for talks, with a projector and microphone available. There's a central atrium for coffee and an exhibition, and free wifi throughout the hotel. A standard buffet lunch costs $45 per head.",
    "Angela: For accommodation, conference rooms cost $135 including breakfast. The hotel also has a spa and a rooftop pool, plus a free shuttle service to the airport.",
    "Angela: We're downtown on Wilby Street, quite near the sea, and near to restaurants and many clubs."
  ],
  questions: [
    { t: 'fib', q: '1. Conference facilities: ______ room for talks (ONE WORD).', accept: ['Tesla'], a: 'Tesla', why: 'We have the Tesla room — T-E-S-L-A.', hint: 'Room name.' },
    { t: 'fib', q: '2. Projector and ______ available (ONE WORD).', accept: ['microphone'], a: 'microphone', why: 'How about a microphone? Yes.', hint: 'Audio equipment.' },
    { t: 'fib', q: '3. Area for coffee and an ______ (ONE WORD).', accept: ['exhibition'], a: 'exhibition', why: 'Have an exhibition of our products and services.', hint: 'Product display.' },
    { t: 'fib', q: '4. Free ______ throughout (ONE WORD).', accept: ['wifi', 'wi-fi'], a: 'wifi', why: 'Yes, wifi is free and available throughout.', hint: 'Wireless internet.' },
    { t: 'fib', q: '5. Standard buffet lunch costs $______ per head (NUMBER).', accept: ['45', 'forty-five'], a: '45', why: 'That is $45 per person.', hint: 'Lunch price.' },
    { t: 'fib', q: '6. Rooms cost $______ including breakfast (NUMBER).', accept: ['135', 'one hundred and thirty-five'], a: '135', why: 'Offer you rooms at $135.', hint: 'Room rate.' },
    { t: 'fib', q: '7. Hotel also has a spa and rooftop ______ (ONE WORD).', accept: ['pool'], a: 'pool', why: 'There is a pool up on the roof.', hint: 'Swimming facility.' },
    { t: 'fib', q: '8. Free shuttle service to the ______ (ONE WORD).', accept: ['airport'], a: 'airport', why: '12 km from the airport, complimentary shuttle bus.', hint: 'Flight terminal.' },
    { t: 'fib', q: '9. Wilby Street is quite near the ______ (ONE WORD).', accept: ['sea'], a: 'sea', why: 'Not very far from the sea.', hint: 'Coast/water.' },
    { t: 'fib', q: '10. Near to restaurants and many ______ (ONE WORD).', accept: ['clubs'], a: 'clubs', why: 'Go on to one of the clubs in the area.', hint: 'Nightlife venues.' }
  ]
};

FE_SECTIONS['C14T3-R1'] = {
  type: 'reading',
  title: 'Reading — The concept of intelligence',
  mins: 20,
  passage: `<p><b>The concept of intelligence</b></p>
<p><b>A–E</b> Everyone has unconscious notions — 'implicit theories' — of intelligence, though no one knows for certain what it actually is. Implicit theories drive everyday judgments (e.g. when parents correct children's speech, or hiring decisions), give rise to scientists' explicit theories, help identify when explicit theories are wrong, and reveal developmental and cross-cultural differences (e.g. Western-style schooling vs non-Western).</p>
<p><b>F–G</b> Sternberg (1997) proposed three major implicit theories of how intelligence relates to society: <i>Hamiltonian</i>, <i>Jeffersonian</i>, and <i>Jacksonian</i>. The <b>Hamiltonian</b> (Platonic) view holds that people are born with different levels of intelligence and the less intelligent need a cognitive (high-IQ) elite to keep them in line; left to themselves, the unintelligent would create chaos.</p>
<p><b>H–I</b> The <b>Jeffersonian</b> view holds that people should have equal opportunities, but are rewarded according to what they actually accomplish (low achievers are not rewarded equally to high achievers). The <b>Jacksonian</b> view holds that all people are equal not only as human beings but in their competencies — one person can serve as well as another, and no section of society should have preferential treatment.</p>`,
  questions: [
    { t: 'mcq', q: '1. Which section mentions how implicit theories affect everyday hiring and friendship decisions?', opts: ['Section A', 'Section B', 'Section C', 'Section D'], a: 1, why: 'Section B discusses parents, job interviewers and friendships.', hint: 'Second section.' },
    { t: 'mcq', q: '2. Which section introduces the chapter and asks why conceptions of intelligence matter?', opts: ['Section A', 'Section B', 'Section C', 'Section E'], a: 0, why: 'Section A introduces implicit theories.', hint: 'First section.' },
    { t: 'mcq', q: '3. Which section explains when existing explicit theories might be wrong?', opts: ['Section B', 'Section C', 'Section D', 'Section E'], a: 2, why: 'Section D discusses testing if explicit theories are wrong.', hint: 'Third reason.' },
    { t: 'tf', q: '4. Slow language development in children is likely to prove disappointing to their parents.', a: 2, why: 'Parents\' disappointment is not mentioned. NOT GIVEN.', hint: 'Section B.' },
    { t: 'tf', q: "5. People's expectations of what children should gain from education are universal.", a: 1, why: 'Expectations differ as a function of culture and schooling. FALSE/NO.', hint: 'Section E.' },
    { t: 'tf', q: '6. Scholars may discuss theories without fully understanding each other.', a: 0, why: 'Different implicit/explicit conceptions affect communication. TRUE/YES.', hint: 'Section C-D.' },
    { t: 'mcq', q: '7. "It is desirable for the same possibilities to be open to everyone." Which theory?', opts: ['Hamiltonian', 'Jeffersonian', 'Jacksonian'], a: 1, why: 'Jeffersonian view: people should have equal opportunities.', hint: 'Section H.' },
    { t: 'mcq', q: '8. "No section of society should have preferential treatment at the expense of another." Which theory?', opts: ['Hamiltonian', 'Jeffersonian', 'Jacksonian'], a: 2, why: 'Jacksonian view.', hint: 'Section I.' },
    { t: 'mcq', q: '9. "People should only gain benefits on the basis of what they actually achieve." Which theory?', opts: ['Hamiltonian', 'Jeffersonian', 'Jacksonian'], a: 1, why: 'Jeffersonian view: rewarded for what they accomplish.', hint: 'Section H.' },
    { t: 'mcq', q: '10. "Variation in intelligence begins at birth." Which theory?', opts: ['Hamiltonian', 'Jeffersonian', 'Jacksonian'], a: 0, why: 'Hamiltonian: people are born with different levels of intelligence.', hint: 'Section G.' },
    { t: 'mcq', q: '11. "The more intelligent people should be in positions of power." Which theory?', opts: ['Hamiltonian', 'Jeffersonian', 'Jacksonian'], a: 0, why: 'Hamiltonian: philosopher-kings / cognitive elite.', hint: 'Section G.' },
    { t: 'mcq', q: '12. "Everyone can develop the same abilities." Which theory?', opts: ['Hamiltonian', 'Jeffersonian', 'Jacksonian'], a: 2, why: 'Jacksonian: all people are equal in competencies.', hint: 'Section I.' },
    { t: 'mcq', q: '13. "People of low intelligence are likely to lead uncontrolled lives." Which theory?', opts: ['Hamiltonian', 'Jeffersonian', 'Jacksonian'], a: 0, why: 'Hamiltonian: unintelligent would create chaos.', hint: 'Section G.' }
  ]
};

FE_SECTIONS['C14T3-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 14 Test 3 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Hydroelectric Power Station',
      mins: 20,
      prompt: 'The diagram below shows how electricity is generated in a hydroelectric power station.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Time / Mode', 'Flow & Operation'],
        ['Daytime', 'Intake open; water flows from high-level reservoir through reversible turbines to operate generator → national grid; excess water goes to low-level reservoir'],
        ['Night-time', 'Intake closed; reversible turbines pump water back from low-level reservoir into high-level reservoir']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Music Bringing People Together',
      mins: 40,
      prompt: 'Some people say that music is a good way of bringing people of different cultures and ages together.\n\nTo what extent do you agree or disagree with this opinion?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C14T3-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 14 Test 3',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Neighbours',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. How often do you see your neighbours?',
        '2. Do you invite your neighbours to your home?',
        '3. Do you think you are a good neighbour?',
        '4. Has a neighbour ever helped you?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Very Difficult Task You Succeeded In',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a very difficult task that you succeeded in doing as part of your work or studies.',
        '• what task you did',
        '• why this task was very difficult',
        '• how you worked on this task',
        '• and explain how you felt when you successfully completed this task.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Difficult Jobs / Personal and Career Success',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What are the most difficult jobs that people do?',
        '2. Why do you think some people choose to do difficult jobs?',
        '3. Do you agree or disagree that all jobs are difficult sometimes?',
        '4. How important is it for everyone to have a goal in their personal life?',
        '5. Is it always necessary to work hard in order to achieve career success?',
        '6. Do you think that successful people are always happy people?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 14 — TEST 4
────────────────────────────────────────────── */

FE_SECTIONS['C14T4-L1'] = {
  type: 'listening',
  title: 'Listening — Booking Hotel Room for Event',
  mins: 30,
  chunks: [
    "Andrew: Clare House Hotel, Andrew speaking. For your parents' 50th anniversary, we have the Adelphi Room, which seats 85 for a sit-down meal and has French windows onto a terrace with pots of roses and a view of trees. Or the Carlton Room, which seats 110, has a stage, and overlooks the lake.",
    "Andrew: You can also have an MC (Master of Ceremonies), who can give a speech while people are eating and provide support if anything goes wrong. For accommodation, we have hotel rooms or five self-contained cabins in the grounds.",
    "Andrew: Regarding facilities: the outdoor swimming pool will be closed in September for refurbishment (not available), the gym is included in the cost at no extra charge, and the tennis courts are available at a small additional payment."
  ],
  questions: [
    { t: 'fib', q: '1. Adelphi Room: number of people who can sit down to eat: ______ (NUMBER).', accept: ['85', 'eighty-five'], a: '85', why: 'Can seat eighty-five.', hint: 'Capacity number.' },
    { t: 'fib', q: '2. Can go out and see the ______ in pots on the terrace (ONE WORD).', accept: ['roses'], a: 'roses', why: 'Beautiful display of pots of roses.', hint: 'Flowers.' },
    { t: 'fib', q: '3. Terrace has a view of a group of ______ (ONE WORD).', accept: ['trees'], a: 'trees', why: 'See the area of trees within the grounds.', hint: 'Plants/woods.' },
    { t: 'fib', q: '4. Carlton Room has a ______ for entertainment (ONE WORD).', accept: ['stage'], a: 'stage', why: 'It has the advantage of a stage.', hint: 'Raised platform.' },
    { t: 'fib', q: '5. Master of Ceremonies can give a ______ while people are eating (ONE WORD).', accept: ['speech'], a: 'speech', why: 'Make a speech during the meal.', hint: 'Talk/toast.' },
    { t: 'fib', q: '6. MC will provide ______ if there are any problems (ONE WORD).', accept: ['support'], a: 'support', why: 'They are also your support.', hint: 'Help/assistance.' },
    { t: 'fib', q: '7. Accommodation: in hotel rooms or ______ (ONE WORD).', accept: ['cabins'], a: 'cabins', why: 'Five cabins in the grounds.', hint: 'Small lodges.' },
    { t: 'mcq', q: '8. Outdoor swimming pool availability:', opts: ['included in cost', 'extra charge', 'not available'], a: 2, why: 'Closed throughout September for refurbishment.', hint: 'Closed in Sept.' },
    { t: 'mcq', q: '9. Gym availability:', opts: ['included in cost', 'extra charge', 'not available'], a: 0, why: 'Available at no extra charge.', hint: 'Free for guests.' },
    { t: 'mcq', q: '10. Tennis courts availability:', opts: ['included in cost', 'extra charge', 'not available'], a: 1, why: 'There is a small additional payment for those.', hint: 'Extra fee.' }
  ]
};

FE_SECTIONS['C14T4-R1'] = {
  type: 'reading',
  title: 'Reading — The secret of staying young',
  mins: 20,
  passage: `<p><b>The secret of staying young</b></p>
<p><i>Pheidole dentata</i>, a native ant of the south-eastern US, doesn't seem to show any signs of aging. Old worker ants can do everything just as well as youngsters. Naked mole rats can also live almost 30 years and stay fit, though most animals deteriorate with age. In the lab, <i>P. dentata</i> worker ants live around 140 days. Ysabel Giraldo focused on ants at four age ranges, tracking them from when pupae became adults so she knew their exact ages — unlike previous studies that only estimated.</p>
<p>Giraldo tested how well ants cared for the young of the colony, how well they located food using a scent trail, how they responded to light, and how aggressively they attacked live prey (a tethered fruit fly). She expected older ants to perform poorly, but elderly ants were all good caretakers, tracked scents even longer, were more active, and attacked prey just as aggressively.</p>
<p>Comparing brains of 20-day-old and 95-day-old ants, Giraldo saw no difference in the location of dying cells, no change in synaptic complexes (where neurons meet) in mushroom bodies, and no drop in brain chemicals (serotonin or dopamine). Out in the wild, ants probably don't live a full 140 days due to predators, disease and a harsher environment.</p>`,
  questions: [
    { t: 'fib', q: '1. Giraldo focused on ants at ______ age ranges (NUMBER/WORD).', accept: ['four', '4'], a: 'four', why: 'Focused on ants at four age ranges.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '2. How well ants looked after their ______ (ONE WORD).', accept: ['young'], a: 'young', why: 'Took care of the young of the colony.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '3. Ability to locate ______ using a scent trail (ONE WORD).', accept: ['food'], a: 'food', why: 'Mark a trail to food.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '4. The effect that ______ had on them (ONE WORD).', accept: ['light'], a: 'light', why: 'Tested how ants responded to light.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '5. How ______ they attacked prey (ONE WORD).', accept: ['aggressively'], a: 'aggressively', why: 'Attacked the fruit fly just as aggressively.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '6. Comparison between age and the ______ of dying cells in brains (ONE WORD).', accept: ['location'], a: 'location', why: 'No difference in the location of the dying cells.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '7. Areas in which ______ meet in mushroom bodies (ONE WORD).', accept: ['neurons'], a: 'neurons', why: 'Regions where neurons come together.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '8. Level of ______ in the brain associated with ageing (ONE WORD).', accept: ['chemicals'], a: 'chemicals', why: 'Brain chemicals (serotonin or dopamine).', hint: 'Paragraph 3.' },
    { t: 'tf', q: '9. Pheidole dentata ants are the only known animals which remain active for almost their whole lives.', a: 1, why: 'Naked mole rats also stay fit for nearly their entire lives. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '10. Ysabel Giraldo was the first person to study Pheidole dentata ants using precise data about their ages.', a: 0, why: 'Unlike all previous studies, which only estimated, her work knew their exact ages. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: "11. The ants in Giraldo's experiments behaved as she had predicted that they would.", a: 1, why: 'She expected older ants to perform poorly, but they performed well. FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '12. The recent studies of bees used different methods of measuring age-related decline.', a: 2, why: 'Results of bee studies were mixed, but methods are not described. NOT GIVEN.', hint: 'Paragraph 3.' },
    { t: 'tf', q: '13. Pheidole dentata ants kept in laboratory conditions tend to live longer lives.', a: 0, why: 'In the wild they probably do not live a full 140 days due to predators and harsher environment. TRUE.', hint: 'Final paragraph.' }
  ]
};

FE_SECTIONS['C14T4-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 14 Test 4 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Grange Park (1920 vs Today)',
      mins: 20,
      prompt: 'The plans below show a public park when it first opened in 1920 and the same park today.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Area', '1920', 'Today'],
        ['Centre', 'Fountain', 'Rose garden surrounded by seats'],
        ['West / Left', 'Stage for musicians', 'Amphitheatre for concerts'],
        ['North-West', 'Rose garden & seats', 'Café + Children\'s play area'],
        ['East / Right', 'Pond for water plants & Glasshouse', 'Water feature + Underground car park']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Choosing Self-Employment',
      mins: 40,
      prompt: 'Nowadays many people choose to be self-employed, rather than to work for a company or organisation.\n\nWhy might this be the case?\nWhat could be the disadvantages of being self-employed?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C14T4-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 14 Test 4',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Your Neighbourhood',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Do you like the neighbourhood you live in?',
        '2. What do you do in your neighbourhood in your free time?',
        '3. What new things would you like to have in your neighbourhood?',
        '4. Would you like to live in another neighbourhood in your town or city?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Website You Bought Something From',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a website you have bought something from.',
        '• what the website is',
        '• what you bought from this website',
        '• how satisfied you were with what you bought',
        '• and explain what you liked and disliked about using this website.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Shopping Online / Online Retail Businesses',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What kinds of things do people in your country often buy from online shops?',
        '2. Why has online shopping become so popular in many countries?',
        '3. What are some possible disadvantages of buying things from online shops?',
        '4. Do you agree that the prices of all goods should be lower on internet shopping sites than in shops?',
        '5. Will large shopping malls continue to be popular, despite the growth of internet shopping?',
        '6. Do you think that some businesses (e.g. banks and travel agents) will only operate online in the future?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   REGISTER ALL CAMBRIDGE 14 TESTS IN FE_TESTS
────────────────────────────────────────────── */

[1, 2, 3, 4].forEach(t => {
  FE_TESTS[`C14-T${t}-L`] = { name: `Cambridge 14 · Test ${t} Listening`, skill: 'li', mins: 30, secs: [`C14T${t}-L1`] };
  FE_TESTS[`C14-T${t}-R`] = { name: `Cambridge 14 · Test ${t} Reading`,   skill: 'rd', mins: 20, secs: [`C14T${t}-R1`] };
  FE_TESTS[`C14-T${t}-W`] = { name: `Cambridge 14 · Test ${t} Writing`,   skill: 'wr', mins: 60, secs: [`C14T${t}-W1`] };
  FE_TESTS[`C14-T${t}-S`] = { name: `Cambridge 14 · Test ${t} Speaking`,  skill: 'sp', mins: 14, secs: [`C14T${t}-S1`] };
  FE_TESTS[`C14-T${t}-F`] = { name: `Cambridge 14 · Test ${t} Full Suite`, skill: 'full', mins: 110, secs: [`C14T${t}-L1`, `C14T${t}-R1`, `C14T${t}-W1`] };
});

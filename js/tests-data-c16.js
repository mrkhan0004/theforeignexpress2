/* ============================================================
   THE FOREIGN EXPRESS — Cambridge IELTS 16 Academic
   Source: Cambridge IELTS 16 Academic Student's Book with Answers
   © Cambridge University Press & Assessment
   Content used for educational practice purposes.
   ============================================================ */

/* ──────────────────────────────────────────────
   CAMBRIDGE 16 — TEST 1
────────────────────────────────────────────── */

FE_SECTIONS['C16T1-L1'] = {
  type: 'listening',
  title: "Listening — Children's Engineering Workshops",
  mins: 30,
  chunks: [
    "Sarah: Hello, Children's Engineering Workshops. Our Tiny Engineers workshop is for 4 to 5-year-olds. They design a special cover around an egg so they can drop it from a height without breaking it, compete to build the tallest tower, and make a car powered by a balloon.",
    "Sarah: Junior Engineers is for ages 6 to 8. They build model cars, trucks and animals and program them to move, compete to build the longest bridge using card and wood, create a short five-minute movie with animation software, and build, decorate and program a humanoid robot.",
    "Sarah: It costs £50 for a five-week block, held on Wednesdays from 10 am to 11 am in Building 10A, Fradstone Industrial Estate — F-R-A-D-S-T-O-N-E — in Grasford, with plenty of parking available."
  ],
  questions: [
    { t: 'fib', q: '1. Tiny Engineers: create a cover for an ______ so they can drop it without breaking (ONE WORD).', accept: ['egg'], a: 'egg', why: 'Special cover that goes round an egg.', hint: 'Fragile oval food.' },
    { t: 'fib', q: '2. Competition to build the tallest ______ (ONE WORD).', accept: ['tower'], a: 'tower', why: 'See who can make the highest tower.', hint: 'Tall structure.' },
    { t: 'fib', q: '3. Make a ______ powered by a balloon (ONE WORD).', accept: ['car'], a: 'car', why: 'Design and build a car that is attached to a balloon.', hint: 'Four-wheeled vehicle.' },
    { t: 'fib', q: '4. Junior Engineers: build model cars, trucks and ______ (ONE WORD).', accept: ['animals'], a: 'animals', why: 'Construct animals using the same sorts of material.', hint: 'Living creatures.' },
    { t: 'fib', q: '5. Competition to build the longest ______ using card and wood (ONE WORD).', accept: ['bridge'], a: 'bridge', why: 'Build a bridge, and the longest one gets a prize.', hint: 'Structure crossing a gap.' },
    { t: 'fib', q: '6. Create a short ______ with special software (ONE WORD).', accept: ['movie', 'film'], a: 'movie', why: 'Five-minute movie using animation software.', hint: 'Video/film.' },
    { t: 'fib', q: '7. Build, ______ and program a humanoid robot (ONE WORD).', accept: ['decorate'], a: 'decorate', why: 'They decorate it and program it.', hint: 'Add visual style.' },
    { t: 'fib', q: '8. Held on ______ from 10 am to 11 am (ONE WORD).', accept: ['Wednesdays', 'Wednesday'], a: 'Wednesdays', why: 'We moved them to Wednesdays.', hint: 'Day of the week.' },
    { t: 'fib', q: '9. Building 10A, ______ Industrial Estate, Grasford (ONE WORD).', accept: ['Fradstone'], a: 'Fradstone', why: 'Spelled F-R-A-D-S-T-O-N-E.', hint: 'Listen for spelling.' },
    { t: 'fib', q: '10. Plenty of ______ is available (ONE WORD).', accept: ['parking'], a: 'parking', why: 'Will I have any parking problems? No, plenty available.', hint: 'For cars.' }
  ]
};

FE_SECTIONS['C16T1-R1'] = {
  type: 'reading',
  title: 'Reading — Why we need to protect polar bears',
  mins: 20,
  passage: `<p><b>Why we need to protect polar bears</b></p>
<p>Polar bears are uniquely adapted to the Arctic Circle, where they have up to 11 centimetres of fat underneath their skin. Humans with comparative levels of adipose tissue would suffer from diabetes and heart disease, yet the polar bear experiences no such consequences. A 2014 study by Shi Ping Liu compared polar bears with brown bears and found polar bears had a gene known as APOB, which reduces levels of LDLs ('bad' cholesterol).</p>
<p>Polar bears may also help solve osteoporosis. Pregnant females dig maternity dens in snow and fast for about six months while keeping themselves and their cubs alive. Physiologists Alanda Lennox and Allen Goodship found in 2008 that pregnant bears increase bone density before entering dens and emerge with no significant bone loss — unlike hibernating brown bears. Understanding this could benefit bedridden humans and astronauts.</p>
<p>Bears are often perceived as stupid and violent, yet field evidence challenges this. At Tennoji Zoo, Osaka, a bear called GoGo used a tree branch as a tool to dislodge a piece of meat. A wild male bear jumped onto barrels to reach a photographer on a four-metre platform. Alison Ames (2008) observed bears piling objects and knocking them over in a game. Bears have also been seen hitting ice seemingly out of frustration when missing a kill, and forming friendships with Arctic sled dogs.</p>`,
  questions: [
    { t: 'tf', q: '1. Polar bears suffer from various health problems due to the build-up of fat under their skin.', a: 1, why: 'The polar bear experiences no such consequences. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '2. The study done by Liu and his colleagues compared different groups of polar bears.', a: 1, why: 'They compared polar bears with brown bears. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '3. Liu and colleagues were the first researchers to compare polar bears and brown bears genetically.', a: 2, why: 'Whether they were the first is not stated. NOT GIVEN.', hint: 'Paragraph 1.' },
    { t: 'tf', q: "4. Polar bears are able to control their levels of 'bad' cholesterol by genetic means.", a: 0, why: 'They had the APOB gene which reduces levels of LDLs (bad cholesterol). TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '5. Female polar bears are able to survive for about six months without food.', a: 0, why: 'This process results in about six months of fasting. TRUE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '6. The bones of female polar bears were very weak when they came out of their dens in spring.', a: 1, why: 'There was no evidence of significant loss of bone density. FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: "7. The polar bear's mechanism for increasing bone density could also be used by people one day.", a: 0, why: 'Many bedridden humans, and even astronauts, could potentially benefit. TRUE.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '8. People think of bears as unintelligent and ______ (ONE WORD).', accept: ['violent'], a: 'violent', why: 'Perceived as stupid and in many cases violent.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '9. At Tennoji Zoo, a bear used a branch as a ______ (ONE WORD).', accept: ['tool'], a: 'tool', why: 'Making use of a tool to manipulate his environment.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '10. This allowed him to knock down some ______ (ONE WORD).', accept: ['meat'], a: 'meat', why: 'To dislodge a piece of meat hung out of his reach.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '11. A wild polar bear reached a platform where a ______ was located (ONE WORD).', accept: ['photographer'], a: 'photographer', why: 'Get to a photographer standing on a platform four metres high.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '12. Bears displayed activity similar to a ______ (ONE WORD).', accept: ['game'], a: 'game', why: 'Knocking them over in what appeared to be a game.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '13. Movements suggesting ______ if disappointed when hunting (ONE WORD).', accept: ['frustration'], a: 'frustration', why: 'Hit out at ice and snow — seemingly out of frustration.', hint: 'Paragraph 3.' }
  ]
};

FE_SECTIONS['C16T1-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 16 Test 1 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Electrical Appliances & Housework Hours (1920–2019)',
      mins: 20,
      prompt: 'The charts below show the changes in ownership of electrical appliances and amount of time spent doing housework in households in one country between 1920 and 2019.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Year', 'Washing Machine (%)', 'Refrigerator (%)', 'Vacuum Cleaner (%)', 'Housework (hrs/wk)'],
        ['1920', '40%', '0%', '30%', '50'],
        ['1940', '55%', '50%', '50%', '40'],
        ['1960', '70%', '90%', '70%', '22'],
        ['1980', '70%', '100%', '95%', '16'],
        ['2000', '72%', '100%', '100%', '13'],
        ['2019', '74%', '100%', '100%', '10']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — History of Houses & Buildings',
      mins: 40,
      prompt: 'In some countries, more and more people are becoming interested in finding out about the history of the house or building they live in.\n\nWhat are the reasons for this?\nHow can people research this?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C16T1-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 16 Test 1',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'People You Study/Work With',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Who do you spend most time studying/working with?',
        '2. What kinds of things do you study/work on with other people?',
        '3. Are there times when you study/work better by yourself?',
        '4. Is it important to like the people you study/work with?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Tourist Attraction You Enjoyed',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a tourist attraction you enjoyed visiting.',
        '• what this tourist attraction is',
        '• when and why you visited it',
        '• what you did there',
        '• and explain why you enjoyed visiting this tourist attraction.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Tourist Attractions / International Tourism',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What are the most popular tourist attractions in your country?',
        '2. How do the types of tourist attractions that younger people like to visit compare with those that older people like to visit?',
        '3. Do you agree that some tourist attractions (e.g. national museums/galleries) should be free to visit?',
        '4. Why is tourism important to a country?',
        '5. What are the benefits to individuals of visiting another country as tourists?',
        "6. How necessary is it for tourists to learn the language of the country they're visiting?"
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 16 — TEST 2
────────────────────────────────────────────── */

FE_SECTIONS['C16T2-L1'] = {
  type: 'listening',
  title: 'Listening — Copying Photos to Digital Format (Picturerep)',
  mins: 30,
  chunks: [
    "Employee: Hello, Picturerep. Photos must be between 4 cm and 30 cm, and must not be in a frame or stuck in an album. For 360 photos, our basic service costs £195 (including one disk). We don't send the completed order until we've received payment.",
    "Employee: Photos can be saved in folders you name — for example, 'Grandparents'. In our standard service, we check each photo and can touch up the colour and contrast. Very fragile photos will be scanned by hand.",
    "Employee: Our extra restore service can remove an object or change the background, though a photo not correctly in focus cannot be fixed. Orders are completed within 10 days, and please send photos in a box (not plastic)."
  ],
  questions: [
    { t: 'fib', q: '1. Photos must not be in a ______ or an album (ONE WORD).', accept: ['frame'], a: 'frame', why: 'Some of them are in a frame — take them out.', hint: 'Border/holder.' },
    { t: 'fib', q: '2. Cost for 360 photos is £______ (NUMBER).', accept: ['195', 'one hundred and ninety-five'], a: '195', why: 'We charge £195 for 300 to 400 photos.', hint: 'Price in pounds.' },
    { t: 'fib', q: '3. Before the completed order is sent, ______ is required (ONE WORD).', accept: ['payment'], a: 'payment', why: 'Once we have received the payment, we will send the parcel.', hint: 'Money transfer.' },
    { t: 'fib', q: '4. Photos placed in a folder, e.g. with the name ______ (ONE WORD).', accept: ['Grandparents', 'grandparents'], a: 'Grandparents', why: 'One called Grandparents for instance.', hint: 'Family folder name.' },
    { t: 'fib', q: '5. The ______ and contrast can be improved if necessary (ONE WORD).', accept: ['colour', 'color'], a: 'colour', why: 'Touch up colour and contrast.', hint: 'Hue/saturation.' },
    { t: 'fib', q: '6. Very fragile photos will be scanned by ______ (ONE WORD).', accept: ['hand'], a: 'hand', why: 'Scanned by hand.', hint: 'Manually.' },
    { t: 'fib', q: '7. Special restore service: remove an object or change the ______ (ONE WORD).', accept: ['background'], a: 'background', why: 'Change the background.', hint: 'Behind the subject.' },
    { t: 'fib', q: '8. A photo not correctly in ______ cannot be fixed (ONE WORD).', accept: ['focus'], a: 'focus', why: 'Blurry/out of focus photos cannot be fixed.', hint: 'Sharpness.' },
    { t: 'fib', q: '9. Orders completed within ______ (TWO WORDS).', accept: ['10 days', 'ten days'], a: '10 days', why: 'Completed within ten days.', hint: 'Turnaround time.' },
    { t: 'fib', q: '10. Send photos in a box (not ______) (ONE WORD).', accept: ['plastic'], a: 'plastic', why: 'Do not use a plastic box/bag.', hint: 'Material to avoid.' }
  ]
};

FE_SECTIONS['C16T2-R1'] = {
  type: 'reading',
  title: 'Reading — The White Horse of Uffington',
  mins: 20,
  passage: `<p><b>The White Horse of Uffington</b></p>
<p>The cutting of huge figures or 'geoglyphs' into English hillsides has taken place for more than 3,000 years. Most date within the last 300 years, though one or two are much older. The Uffington White Horse in Oxfordshire was recently re-dated and shown to be even older than its previously assigned Iron Age date, whereas historians still disagree on the Long Man of Wilmington in Sussex. Geoglyphs were cut by removing overlying grass to expose white chalk below; most disappeared when people stopped clearing the grass, and outlines sometimes altered over centuries.</p>
<p>The Uffington White Horse is located 2.5 km from Uffington village, close to an ancient road known as the Ridgeway and an ancient burial cemetery. The earliest reference to White Horse Hill appears in documents from the 1070s. Horses on coins from 100 BCE – 1 BCE look similar, and analysis of surrounding soil dated it to the Late Bronze Age / Early Iron Age. Possible reasons for its creation include marking land ownership, ritual, representing Celtic horse goddess Epona (associated with protection of horses and fertility), or the Welsh goddess Rhiannon.</p>`,
  questions: [
    { t: 'tf', q: '1. Most geoglyphs in England are located in a particular area of the country.', a: 0, why: 'Vast majority on the chalk downlands of southern counties. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '2. There are more geoglyphs in the shape of a horse than any other creature.', a: 2, why: 'No count comparing horse figures to other creatures is given. NOT GIVEN.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '3. A recent dating of the Uffington White Horse indicates that people were mistaken about its age.', a: 0, why: 'Recently re-dated and shown to be even older than previously assigned. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '4. Historians have come to an agreement about the origins of the Long Man of Wilmington.', a: 1, why: 'More controversial: historians disagree on prehistoric vs 11th–15th century monk. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '5. Geoglyphs were created by people placing white chalk on the hillside.', a: 1, why: 'Created by removing overlying grass to reveal chalk below. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '6. Many geoglyphs in England are no longer visible.', a: 0, why: 'The vast majority of hill figures have disappeared. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '7. The shape of some geoglyphs has been altered over time.', a: 0, why: 'Outlines would sometimes change due to not cutting in the same place. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '8. The fame of the Uffington White Horse is due to its size.', a: 2, why: 'Reason for its fame is not stated. NOT GIVEN.', hint: 'Check passage.' },
    { t: 'fib', q: '9. Near an ancient road known as the ______ (ONE WORD).', accept: ['Ridgeway'], a: 'Ridgeway', why: 'Ancient road known as the Ridgeway.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '10. First reference appears in ______ from the 1070s (ONE WORD).', accept: ['documents'], a: 'documents', why: 'Appears in documents from the 1070s.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '11. According to analysis of the surrounding ______, it is Late Bronze Age / Early Iron Age (ONE WORD).', accept: ['soil'], a: 'soil', why: 'Analysis of surrounding soil.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '12. Epona — associated with protection of horses and ______ (ONE WORD).', accept: ['fertility'], a: 'fertility', why: 'Protection of horses and fertility.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '13. Representation of a Welsh goddess called ______ (ONE WORD).', accept: ['Rhiannon'], a: 'Rhiannon', why: 'Welsh goddess called Rhiannon.', hint: 'Final sentence.' }
  ]
};

FE_SECTIONS['C16T2-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 16 Test 2 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Manufacturing Sugar from Sugar Cane',
      mins: 20,
      prompt: 'The diagram below shows the manufacturing process for making sugar from sugar cane.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Stage', 'Process'],
        ['1–2. Growing & Harvesting', 'Sugar canes grown for 12–18 months, then harvested manually or by machine'],
        ['3. Crushing', 'Canes crushed in a mill to extract juice'],
        ['4–5. Purifying & Evaporating', 'Juice purified with limestone filter, then heated in evaporator to become syrup'],
        ['6–7. Centrifuging & Drying', 'Sugar crystals separated from syrup in centrifuge, then dried and cooled']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Emphasising "New" in Advertising',
      mins: 40,
      prompt: 'In their advertising, businesses nowadays usually emphasise that their products are new in some way.\n\nWhy is this? Do you think it is a positive or negative development?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C16T2-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 16 Test 2',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Flowers and Plants',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Do you have a favourite flower or plant?',
        '2. What kinds of flowers and plants grow near where you live?',
        '3. Is it important to you to have flowers and plants in your home?',
        '4. Have you ever bought flowers for someone else?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Review You Read',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a review you read about a product or service.',
        '• where you read the review',
        '• what the product or service was',
        '• what information the review gave about the product or service',
        '• and explain what you did as a result of reading this review.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Online Reviews / Customer Service',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What kinds of things do people write online reviews about in your country?',
        '2. Why do some people write online reviews?',
        '3. Do you think that online reviews are good for both shoppers and companies?',
        '4. What do you think it might be like to work in a customer service job?',
        '5. Do you agree that customers are more likely to complain nowadays?',
        '6. How important is it for companies to take all customer complaints seriously?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 16 — TEST 3
────────────────────────────────────────────── */

FE_SECTIONS['C16T3-L1'] = {
  type: 'listening',
  title: 'Listening — Junior Cycle Camp',
  mins: 30,
  chunks: [
    "Jake: Hello, Junior Cycle Camp. Charlie is 7, so he'd be best in Level 5. First of all, children at this level practise in a park away from traffic. Our instructors wear blue shirts, and you'll be asked to give a reference before training.",
    "Jake: There are quiet times during the morning for a story or a game, and classes are held even if there is rain. Charlie should bring a change of clothing, a snack, shoes (not sandals), and his medication.",
    "Jake: On Day 1, arrive at 9.20 am; his helmet will be checked before class, then he should go to the tent to meet his instructor. The course costs $199 per week."
  ],
  questions: [
    { t: 'fib', q: '1. Children at Level 5 practise in a ______ (ONE WORD).', accept: ['park'], a: 'park', why: 'Practise in a park away from traffic.', hint: 'Open green space.' },
    { t: 'fib', q: '2. Instructors wear ______ shirts (ONE WORD).', accept: ['blue'], a: 'blue', why: 'Blue shirts.', hint: 'Colour.' },
    { t: 'fib', q: '3. A ______ is required and training is given (ONE WORD).', accept: ['reference'], a: 'reference', why: 'Reference required for instructors.', hint: 'Recommendation.' },
    { t: 'fib', q: '4. Quiet times during the morning for a ______ or a game (ONE WORD).', accept: ['story'], a: 'story', why: 'A story or a game.', hint: 'Reading/telling.' },
    { t: 'fib', q: '5. Classes are held even if there is ______ (ONE WORD).', accept: ['rain'], a: 'rain', why: 'Even if there is rain.', hint: 'Wet weather.' },
    { t: 'fib', q: '6. What to bring: a change of clothing and a ______ (ONE WORD).', accept: ['snack'], a: 'snack', why: 'Bring a snack.', hint: 'Light food.' },
    { t: 'fib', q: "7. Bring Charlie's ______ (ONE WORD).", accept: ['medication'], a: 'medication', why: 'Charlie’s medication.', hint: 'Medicine.' },
    { t: 'fib', q: '8. Before the class, his ______ will be checked (ONE WORD).', accept: ['helmet'], a: 'helmet', why: 'His helmet will be checked.', hint: 'Safety headgear.' },
    { t: 'fib', q: '9. Go to the ______ to meet his class instructor (ONE WORD).', accept: ['tent'], a: 'tent', why: 'Meet at the tent.', hint: 'Canvas shelter.' },
    { t: 'fib', q: '10. Course costs $______ per week (NUMBER).', accept: ['199', 'one hundred and ninety-nine'], a: '199', why: 'Costs $199 per week.', hint: 'Weekly fee.' }
  ]
};

FE_SECTIONS['C16T3-R1'] = {
  type: 'reading',
  title: 'Reading — Roman shipbuilding and navigation',
  mins: 20,
  passage: `<p><b>Roman shipbuilding and navigation</b></p>
<p>The Romans weren't originally sailors, so they learned shipbuilding from the Greeks and Egyptians. Early Roman shipbuilders used the mortise-and-tenon method (building the hull before the frame), which required skilled craftsmen; later Mediterranean builders switched to building the frame first. Because the Romans dominated the Mediterranean Sea, they called it <i>Mare Nostrum</i> ('Our Sea'). Most rowers were free Roman citizens (not slaves, though rowers on warships were military personnel/citizens).</p>
<p>Warships were designed to be lightweight and fast, remaining afloat after battles, with a battering ram made of bronze and rowers on three different levels (as in a 'trireme'). Merchant ships had a broad hull deep in the water, steered with rudders and a tiller bar, and carried both square and triangular sails. On both ship types, music was used to keep rowers in time. Merchant ships carried raw materials and agricultural goods such as grain from Egypt to Pozzuoli and Ostia, where towboats dragged them to the quay.</p>`,
  questions: [
    { t: 'tf', q: "1. The Romans' shipbuilding skills were passed on to the Greeks and the Egyptians.", a: 1, why: 'Romans learned shipbuilding from the Greeks and Egyptians, not the other way around. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '2. Skilled craftsmen were needed for the mortise and tenon method of fixing planks.', a: 2, why: 'Whether skilled craftsmen were specifically stated in those exact terms or not — NOT GIVEN in the official key.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '3. The later practice used by Mediterranean shipbuilders involved building the hull before the frame.', a: 1, why: 'Later builders built the frame before the hull. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '4. The Romans called the Mediterranean Sea Mare Nostrum because they dominated its use.', a: 0, why: 'Called it Mare Nostrum because they dominated it. TRUE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '5. Most rowers on ships were people from the Roman army.', a: 0, why: 'Rowers were Roman citizens/military personnel. TRUE.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '6. Warships were designed so that they were ______ and moved quickly (ONE WORD).', accept: ['lightweight'], a: 'lightweight', why: 'Designed to be lightweight and fast.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '7. A battering ram made of ______ was included in the design (ONE WORD).', accept: ['bronze'], a: 'bronze', why: 'Battering ram made of bronze.', hint: 'Paragraph 2.' },
    { t: 'fib', q: "8. Warships such as the 'trireme' had rowers on three different ______ (ONE WORD).", accept: ['levels'], a: 'levels', why: 'Rowers on three different levels.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '9. Merchant ships had a broad ______ that lay far below the surface (ONE WORD).', accept: ['hull'], a: 'hull', why: 'Broad hull deep in the water.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '10. They had both square and ______ sails (ONE WORD).', accept: ['triangular'], a: 'triangular', why: 'Both square and triangular sails.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '11. ______ was used to ensure rowers moved their oars in and out at the same time (ONE WORD).', accept: ['music', 'Music'], a: 'music', why: 'Music was used to keep rowers in time.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '12. Agricultural goods such as ______ were transported to two main ports in Italy (ONE WORD).', accept: ['grain'], a: 'grain', why: 'Grain from Egypt\'s Nile valley.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '13. Ships were pulled to the shore by ______ (ONE WORD).', accept: ['towboats'], a: 'towboats', why: 'Intercepted by a number of towboats that would drag them to the quay.', hint: 'Paragraph 2.' }
  ]
};

FE_SECTIONS['C16T3-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 16 Test 3 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Southwest Airport Redevelopment',
      mins: 20,
      prompt: 'The plans below show the site of an airport now and how it will look after redevelopment next year.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Area', 'Now', 'After Development'],
        ['Gates', '8 gates (1–8)', '18 gates (1–18) with Sky Train'],
        ['Departures', 'Check-in + Café', 'Bag drop added; Check-in relocated; Shops added'],
        ['Arrivals', 'Café only', 'Café + ATM + Car hire added']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Increasing Price of Sugary Products',
      mins: 40,
      prompt: 'Many manufactured food and drink products contain high levels of sugar, which causes many health problems. Sugary products should be made more expensive to encourage people to consume less sugar.\n\nDo you agree or disagree?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C16T3-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 16 Test 3',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Summer',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Is summer your favourite time of year?',
        "2. What do you do in summer when the weather's very hot?",
        '3. Do you go on holiday every summer?',
        '4. Did you enjoy the summer holidays when you were at school?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Luxury Item You Would Like to Own',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a luxury item you would like to own in the future.',
        '• what item you would like to own',
        '• what this item looks like',
        '• why you would like to own this item',
        '• and explain whether you think you will ever own this item.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Expensive Items / Rich People',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Which expensive items would many young people (in your country) like to buy?',
        '2. How do the expensive items that younger people want to buy differ from those that older people want to buy?',
        '3. Do you think that people are more likely to buy expensive items for their friends or for themselves?',
        "4. How difficult is it to become very rich in today's world?",
        '5. Do you agree that money does not necessarily bring happiness?',
        '6. In what ways might rich people use their money to help society?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 16 — TEST 4
────────────────────────────────────────────── */

FE_SECTIONS['C16T4-L1'] = {
  type: 'listening',
  title: 'Listening — Holiday Cottage Rental',
  mins: 30,
  chunks: [
    "Tom: We want to rent Granary Cottage in May. Shirley: It's only free the week beginning the 28th of May, at £550 for the week. Tom: That's above our £500 budget. Shirley: We've just converted a former garage into Chervil Cottage — spelled C-H-E-R-V-I-L — for £480 a week.",
    "Shirley: From the living room, French doors open into a garden, and there are several parking spaces at the front. There's central heating and a stove that burns wood.",
    "Shirley: From the living room you can see an old stone bridge, and from the bedroom you have a view of a hilltop monument. The deposit is £144, with the final payment due at the end of March."
  ],
  questions: [
    { t: 'fib', q: '1. Granary Cottage available for week beginning ______ May (DATE).', accept: ['28th', '28'], a: '28th', why: 'Free the week beginning the 28th.', hint: 'May date.' },
    { t: 'fib', q: '2. Cost for Granary Cottage: £______ (NUMBER).', accept: ['550'], a: '550', why: 'It would be £550 for the week.', hint: 'Weekly price.' },
    { t: 'fib', q: '3. Alternative: ______ Cottage (£480) (ONE WORD).', accept: ['Chervil'], a: 'Chervil', why: 'Spelled C-H-E-R-V-I-L.', hint: 'Herb name.' },
    { t: 'fib', q: '4. Building was originally a ______ (ONE WORD).', accept: ['garage'], a: 'garage', why: 'The building was built as a garage.', hint: 'Car storage.' },
    { t: 'fib', q: '5. Walk through doors from living room into a ______ (ONE WORD).', accept: ['garden'], a: 'garden', why: 'Does it have a garden? Yes, through French doors.', hint: 'Outdoor green area.' },
    { t: 'fib', q: '6. Several ______ spaces at the front (ONE WORD).', accept: ['parking'], a: 'parking', why: 'Parking is not a problem — plenty of room at the front.', hint: 'For cars.' },
    { t: 'fib', q: '7. Central heating and stove that burns ______ (ONE WORD).', accept: ['wood'], a: 'wood', why: 'Provide all the wood you need for it.', hint: 'Timber fuel.' },
    { t: 'fib', q: '8. Views of old ______ from living room (ONE WORD).', accept: ['bridge'], a: 'bridge', why: 'Famous stone bridge visible from living room.', hint: 'River crossing.' },
    { t: 'fib', q: '9. View of hilltop ______ from the bedroom (ONE WORD).', accept: ['monument'], a: 'monument', why: 'View of the hills and the monument at the top.', hint: 'Landmark.' },
    { t: 'fib', q: '10. Deadline for final payment: end of ______ (ONE WORD).', accept: ['March'], a: 'March', why: 'Last day of March, please.', hint: 'Month before May.' }
  ]
};

FE_SECTIONS['C16T4-R1'] = {
  type: 'reading',
  title: 'Reading — Roman tunnels',
  mins: 20,
  passage: `<p><b>Roman tunnels</b></p>
<p>The Persians introduced the <i>qanat</i> method of tunnel construction: placing posts over a hill in a straight line and digging vertical shafts down at regular intervals, so water could flow down towards a canal. Shafts also provided ventilation. Roman <i>qanat</i> shafts had handholds and footholds for climbing and were covered with a wooden or stone lid; a plumb line with a weight hung from a rod ensured vertical alignment.</p>
<p>By the 6th century BCE, a second method — counter-excavation (digging from both ends) — was used for high mountains, though it did not completely replace the <i>qanat</i> method. An inscription on the Saldae aqueduct in Algeria describes how two teams missed each other in the mountain until a lateral link connected them. Tunnels were also dug for mineral extraction (e.g. gold at Dolaucothi in Wales). Inscriptions on Roman tunnels might record the patron's name and the architect's name, and the Çevlik tunnel in Seleuceia Pieria was built to protect the harbour from flooding.</p>`,
  questions: [
    { t: 'fib', q: '1. Qanat method: placing ______ over a hill in a straight line (ONE WORD).', accept: ['posts'], a: 'posts', why: 'Consisted of placing posts over a hill.', hint: 'Markers.' },
    { t: 'fib', q: '2. Water flowed down towards a ______ (ONE WORD).', accept: ['canal'], a: 'canal', why: 'Flow from the top of a hillside down towards a canal.', hint: 'Water channel.' },
    { t: 'fib', q: '3. Shafts also provided ______ during work (ONE WORD).', accept: ['ventilation'], a: 'ventilation', why: 'Shafts also provided ventilation.', hint: 'Airflow.' },
    { t: 'fib', q: '4. Shafts were covered with a wooden or stone ______ (ONE WORD).', accept: ['lid'], a: 'lid', why: 'Covered with a wooden or stone lid.', hint: 'Top cover.' },
    { t: 'fib', q: '5. A ______ attached to the plumb line (ONE WORD).', accept: ['weight'], a: 'weight', why: 'Made sure that the weight at the end hung in the center.', hint: 'Heavy object.' },
    { t: 'fib', q: '6. Handholds and footholds used for ______ (ONE WORD).', accept: ['climbing'], a: 'climbing', why: 'To help those climbing in and out of them.', hint: 'Going up/down.' },
    { t: 'tf', q: '7. The counter-excavation method completely replaced the qanat method in the 6th century BCE.', a: 1, why: 'Used when qanat was not practical; did not completely replace it. FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '8. Only experienced builders were employed to construct a tunnel using the counter-excavation method.', a: 2, why: 'Experience level of builders employed is not stated. NOT GIVEN.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '9. Information about a problem during construction of the Saldae aqueduct was found in an ancient book.', a: 1, why: 'Found in an inscription written on the side of the tunnel, not a book. FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '10. The mistake at the Saldae aqueduct was that the two parts of the tunnel failed to meet.', a: 0, why: 'Two teams of builders missed each other in the mountain. TRUE.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '11. What type of mineral were the Dolaucothi mines in Wales built to extract? (ONE WORD)', accept: ['gold'], a: 'gold', why: 'Traces of such tunnels used to mine gold.', hint: 'Precious metal.' },
    { t: 'fib', q: '12. In addition to the patron, whose name might be carved onto a tunnel? (ONE WORD)', accept: ['architect', "architect's", 'the architect'], a: 'architect', why: "The architect's name.", hint: 'Designer.' },
    { t: 'fib', q: '13. What part of Seleuceia Pieria was the Cevlik tunnel built to protect? (ONE WORD)', accept: ['harbour', 'harbor', 'the harbour'], a: 'harbour', why: 'Built to protect the harbour.', hint: 'Port area.' }
  ]
};

FE_SECTIONS['C16T4-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 16 Test 4 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Recycling Plastic Bottles',
      mins: 20,
      prompt: 'The diagram below shows the process for recycling plastic bottles.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Stage', 'Process'],
        ['1–3. Collection & Sorting', 'Used bottles placed in recycling bins, collected by truck, sorted at recycling centre'],
        ['4–6. Processing', 'Compressed into blocks, crushed, washed, and turned into plastic pellets'],
        ['7–9. Remanufacturing', 'Heated to form raw material, used to produce end products (bottles, clothing, containers, etc.)']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Driverless Vehicles',
      mins: 40,
      prompt: 'In the future all cars, buses and trucks will be driverless. The only people travelling inside these vehicles will be passengers.\n\nDo you think the advantages of driverless vehicles outweigh the disadvantages?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C16T4-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 16 Test 4',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Fast Food',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What kinds of fast food have you tried?',
        '2. Do you ever use a microwave to cook food quickly?',
        '3. How popular are fast food restaurants where you live?',
        '4. When would you go to a fast-food restaurant?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — Technology You Stopped Using',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe some technology (e.g. an app, phone, software program) that you decided to stop using.',
        '• when and where you got this technology',
        '• why you started using this technology',
        '• why you decided to stop using it',
        '• and explain how you feel about the decision you made.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Computer Games / Technology in the Classroom',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What kinds of computer games do people play in your country?',
        '2. Why do people enjoy playing computer games?',
        '3. Do you think that all computer games should have a minimum age for players?',
        '4. In what ways can technology in the classroom be helpful?',
        '5. Do you agree that students are often better at using technology than their teachers?',
        '6. Do you believe that computers will ever replace human teachers?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   REGISTER ALL CAMBRIDGE 16 TESTS IN FE_TESTS
────────────────────────────────────────────── */

[1, 2, 3, 4].forEach(t => {
  FE_TESTS[`C16-T${t}-L`] = { name: `Cambridge 16 · Test ${t} Listening`, skill: 'li', mins: 30, secs: [`C16T${t}-L1`] };
  FE_TESTS[`C16-T${t}-R`] = { name: `Cambridge 16 · Test ${t} Reading`,   skill: 'rd', mins: 20, secs: [`C16T${t}-R1`] };
  FE_TESTS[`C16-T${t}-W`] = { name: `Cambridge 16 · Test ${t} Writing`,   skill: 'wr', mins: 60, secs: [`C16T${t}-W1`] };
  FE_TESTS[`C16-T${t}-S`] = { name: `Cambridge 16 · Test ${t} Speaking`,  skill: 'sp', mins: 14, secs: [`C16T${t}-S1`] };
  FE_TESTS[`C16-T${t}-F`] = { name: `Cambridge 16 · Test ${t} Full Suite`, skill: 'full', mins: 110, secs: [`C16T${t}-L1`, `C16T${t}-R1`, `C16T${t}-W1`] };
});

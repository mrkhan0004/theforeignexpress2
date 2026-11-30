/* ============================================================
   THE FOREIGN EXPRESS — Cambridge IELTS 12 Academic
   Source: Cambridge IELTS 12 Academic Student's Book with Answers
   © Cambridge University Press & Assessment
   Content used for educational practice purposes.
   ============================================================ */

/* ──────────────────────────────────────────────
   CAMBRIDGE 12 — TEST 1 (Book Test 5)
────────────────────────────────────────────── */

FE_SECTIONS['C12T1-L1'] = {
  type: 'listening',
  title: 'Listening — Family Excursions',
  mins: 30,
  chunks: [
    "TC Employee: How about taking your family for a cruise on our 100-year-old steamship? The trip takes about an hour and a half, and don't forget to take pictures of the mountains all around you. Once you've crossed the lake, you can visit the Country Farm — there's a 40-minute trek round the farm on a horse, suitable for beginners. There are also beautiful gardens along the lake, and you can get lunch there though it's not included in the basic cost.",
    "TC Employee: You can also take a bike over on the ship and go on a cycling trip on the Back Road trail. They'll give you a map with your cruise ticket at no extra charge, though it's quite challenging so it needs someone with a bit more experience.",
    "TC Employee: You can rent bikes in the city from Ratchesons — spelled R-A-T-C-H-E-S-O-N-S — and you can rent a helmet there too. Be prepared because it's remote — you won't see any shops round there. For you, your wife, your 15-year-old daughter (who pays the adult fare) and your 7-year-old son, the total cost is $267."
  ],
  questions: [
    { t: 'fib', q: '1. Cruise on a 100-year-old steamship: can take photos of the ______ (ONE WORD).', accept: ['mountains'], a: 'mountains', why: 'Take pictures of the mountains all around you.', hint: 'Natural scenery.' },
    { t: 'fib', q: '2. Visit the Country Farm: can ride a ______ (ONE WORD).', accept: ['horse'], a: 'horse', why: 'A 40-minute trek round the farm on a horse.', hint: 'Farm animal.' },
    { t: 'fib', q: '3. Can walk by the side of the lake in the ______ (ONE WORD).', accept: ['gardens', 'garden'], a: 'gardens', why: 'Beautiful gardens along the side of the lake.', hint: 'Planted area.' },
    { t: 'fib', q: '4. Can have ______ at the farm at extra cost (ONE WORD).', accept: ['lunch'], a: 'lunch', why: 'Can we get lunch there? You can, though not included in basic cost.', hint: 'Midday meal.' },
    { t: 'fib', q: '5. Cycling trip: a ______ is provided free (ONE WORD).', accept: ['map'], a: 'map', why: 'They will give you a map when you get your ticket.', hint: 'Navigation guide.' },
    { t: 'fib', q: '6. Back Road trail is only suitable for people who have some ______ (ONE WORD).', accept: ['experience'], a: 'experience', why: 'Needs someone who has got a bit more experience.', hint: 'Prior skill.' },
    { t: 'fib', q: '7. Bike hire from ______ (ONE WORD).', accept: ['Ratchesons'], a: 'Ratchesons', why: 'Spelled R-A-T-C-H-E-S-O-N-S.', hint: 'Company name.' },
    { t: 'fib', q: '8. Can also hire a ______ (ONE WORD).', accept: ['helmet'], a: 'helmet', why: 'Assume I can rent a helmet from the bike place? Sure.', hint: 'Head protection.' },
    { t: 'fib', q: '9. Area is remote — there are no ______ (ONE WORD).', accept: ['shops'], a: 'shops', why: 'You will not see any shops round there.', hint: 'Places to buy food/supplies.' },
    { t: 'fib', q: '10. Total cost for the whole family: $______ (NUMBER).', accept: ['267'], a: '267', why: 'Then I am afraid it is $267.', hint: 'Total dollar price.' }
  ]
};

FE_SECTIONS['C12T1-R1'] = {
  type: 'reading',
  title: 'Reading — Cork',
  mins: 20,
  passage: `<p><b>Cork</b></p>
<p>Cork – the thick bark of the cork oak tree (<i>Quercus suber</i>) – is a remarkable material. It is tough, elastic, buoyant, and fire-resistant, and suitable for a wide range of purposes. Its bark grows up to 20 cm in thickness, insulating the tree and keeping the inside at a constant 20°C all year round. Developed most probably as a defence against forest fires, the bark has a particular cellular structure – with about 40 million cells per cubic centimetre – that technology has never succeeded in replicating.</p>
<p>Cork oaks grow in Mediterranean countries including Portugal, Spain, Italy, Greece and Morocco. Southern Portugal's Alentejo region accounts for roughly half of all cork production around the world. From the planting of a cork sapling to the first harvest takes 25 years, and a gap of approximately a decade must separate harvests from an individual tree. If the bark is stripped on a day when it's too cold – or when the dampness of rain is in the air – the tree will be damaged.</p>
<p>No mechanical means of stripping cork bark has been invented, so the job is done by teams of highly skilled workers using small sharp axes. Over 60% of cork goes on to be made into traditional bottle stoppers. Recent years have seen the end of the virtual monopoly of cork due to TCA (2,4,6-trichloroanisole), which can spoil the taste of the product contained in the bottle. The result has been a move towards plastic stoppers and aluminium screw caps, which are cheaper to manufacture and more convenient for the user.</p>
<p>The classic cork stopper does have several advantages, however. Firstly, its traditional image is more in keeping with high quality goods. Secondly, cork is a sustainable product that can be recycled without difficulty. Moreover, cork forests support local biodiversity, and prevent desertification in the regions where they are planted.</p>`,
  questions: [
    { t: 'tf', q: '1. The cork oak has the thickest bark of any living tree.', a: 2, why: 'Its bark grows up to 20 cm thick, but whether it is the thickest of all trees is not stated. NOT GIVEN.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '2. Scientists have developed a synthetic cork with the same cellular structure as natural cork.', a: 1, why: 'Technology has never succeeded in replicating its cellular structure. FALSE.', hint: 'Paragraph 1.' },
    { t: 'tf', q: '3. Individual cork oak trees must be left for 25 years between the first and second harvest.', a: 1, why: 'First harvest takes 25 years, and a gap of approximately a decade (10 years) separates harvests. FALSE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '4. Cork bark should be stripped in dry atmospheric conditions.', a: 0, why: 'If stripped when dampness/rain is in the air, the tree will be damaged. TRUE.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '5. The only way to remove the bark from cork oak trees is by hand.', a: 0, why: 'No mechanical means of stripping cork bark has been invented. TRUE.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '6. Aluminium screw caps do not affect the ______ of the bottle contents (ONE WORD).', accept: ['taste'], a: 'taste', why: 'TCA in cork can spoil the taste of the product.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '7. Aluminium screw caps are ______ to produce (ONE WORD).', accept: ['cheaper'], a: 'cheaper', why: 'These substitutes are cheaper to manufacture.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '8. Screw caps are ______ to use (ONE WORD).', accept: ['convenient'], a: 'convenient', why: 'More convenient for the user.', hint: 'Paragraph 3.' },
    { t: 'fib', q: '9. Cork stoppers suit the ______ of quality products (ONE WORD).', accept: ['image'], a: 'image', why: 'Its traditional image is more in keeping with high quality goods.', hint: 'Paragraph 4.' },
    { t: 'fib', q: '10. Cork is made from a ______ material (ONE WORD).', accept: ['sustainable'], a: 'sustainable', why: 'Cork is a sustainable product.', hint: 'Paragraph 4.' },
    { t: 'fib', q: '11. Cork is easily ______ (ONE WORD).', accept: ['recycled'], a: 'recycled', why: 'Can be recycled without difficulty.', hint: 'Paragraph 4.' },
    { t: 'fib', q: '12. Cork forests aid ______ (ONE WORD).', accept: ['biodiversity'], a: 'biodiversity', why: 'Support local biodiversity.', hint: 'Paragraph 4.' },
    { t: 'fib', q: '13. Cork forests stop ______ happening (ONE WORD).', accept: ['desertification'], a: 'desertification', why: 'Prevent desertification in the regions where they are planted.', hint: 'Final sentence.' }
  ]
};

FE_SECTIONS['C12T1-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 12 Test 1 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Regular Physical Activity in Australia (2010)',
      mins: 20,
      prompt: 'The bar chart below shows the percentage of Australian men and women in different age groups who did regular physical activity in 2010.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Age Group', 'Men (%)', 'Women (%)'],
        ['15 to 24', '52.8%', '47.7%'],
        ['25 to 34', '42.2%', '48.9%'],
        ['35 to 44', '39.5%', '52.5%'],
        ['45 to 54', '43.1%', '53.3%'],
        ['55 to 64', '45.1%', '53.0%'],
        ['65 and over', '46.7%', '47.1%']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Sharing Information Freely',
      mins: 40,
      prompt: 'Some people believe that it is good to share as much information as possible in scientific research, business and the academic world. Others believe that some information is too important or too valuable to be shared freely.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C12T1-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 12 Test 1',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Health',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Is it important to you to eat healthy food?',
        '2. If you catch a cold, what do you do to help you feel better?',
        '3. Do you pay attention to public information about health?',
        '4. What could you do to have a healthier lifestyle?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — Waiting a Long Time',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe an occasion when you had to wait a long time for someone or something to arrive.',
        '• who or what you were waiting for',
        '• how long you had to wait',
        '• why you had to wait a long time',
        '• and explain how you felt about waiting a long time.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Arriving Early & Being Patient',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. In what kinds of situations should people always arrive early?',
        '2. How important is it to arrive early in your country?',
        '3. How can modern technology help people to arrive early?',
        '4. What kinds of jobs require the most patience?',
        '5. Is it always better to be patient in work (or studies)?',
        '6. Do you agree or disagree that the older people are, the more patient they are?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 12 — TEST 2 (Book Test 6)
────────────────────────────────────────────── */

FE_SECTIONS['C12T2-L1'] = {
  type: 'listening',
  title: 'Listening — Events During Kenton Festival',
  mins: 30,
  chunks: [
    "Man: Good morning, Kenton Festival box office. The festival runs from May 16th to 19th. On the first day, the opening ceremony in the town centre starts at 2.45. The mayor will speak, followed by a performance by a band from the local army cadets, and then a community group will perform a short play about Helen Tungate, a scientist born in Kenton 100 years ago. Later, there'll be an evening fireworks display on the opposite side of the river.",
    "Man: Throughout the festival, art college students have made videos about relationships between children and their grandparents, shown in Handsworth House — spelled H-A-N-D-S-W-O-R-T-H.",
    "Man: There'll also be a demonstration of traditional dances in the outdoor market in the town centre at 2 and 5 pm every day except the first day, plus concerts in the library. Tickets are available online or from shops displaying the festival logo."
  ],
  questions: [
    { t: 'fib', q: '1. Opening ceremony starts at ______ pm in town centre (TIME).', accept: ['2.45', '2:45'], a: '2.45', why: 'Events will start at 2.45.', hint: 'Afternoon time.' },
    { t: 'fib', q: '2. A ______ will perform after the mayor speaks (ONE WORD).', accept: ['band'], a: 'band', why: 'A performance by a band.', hint: 'Musical group.' },
    { t: 'fib', q: '3. Performance of a ______ about Helen Tungate (ONE WORD).', accept: ['play'], a: 'play', why: 'Perform a play they have written themselves.', hint: 'Theatrical show.' },
    { t: 'fib', q: '4. Helen Tungate was a ______ (ONE WORD).', accept: ['scientist'], a: 'scientist', why: 'She was a scientist years ago.', hint: 'Profession.' },
    { t: 'fib', q: '5. Evening fireworks display situated across the ______ (ONE WORD).', accept: ['river'], a: 'river', why: 'Opposite side of the river.', hint: 'Waterway.' },
    { t: 'fib', q: '6. Videos about relationships that children have with their ______ (ONE WORD).', accept: ['grandparents'], a: 'grandparents', why: 'Between children and their grandparents.', hint: 'Older family members.' },
    { t: 'fib', q: '7. Venue for videos: ______ House (ONE WORD).', accept: ['Handsworth'], a: 'Handsworth', why: 'Spelled H-A-N-D-S-W-O-R-T-H.', hint: 'Listen for the spelling.' },
    { t: 'fib', q: '8. Performance of ______ dances (ONE WORD).', accept: ['traditional'], a: 'traditional', why: 'Demonstration of traditional dances.', hint: 'Folk/heritage.' },
    { t: 'fib', q: '9. Venue for dances: the ______ market in the town centre (ONE WORD).', accept: ['outdoor'], a: 'outdoor', why: 'The outdoor one, not the covered market.', hint: 'Open-air.' },
    { t: 'fib', q: '10. Tickets available from shops which have the festival ______ in the window (ONE WORD).', accept: ['logo'], a: 'logo', why: 'Shops displaying the festival logo.', hint: 'Symbol/emblem.' }
  ]
};

FE_SECTIONS['C12T2-R1'] = {
  type: 'reading',
  title: 'Reading — The risks agriculture faces in developing countries',
  mins: 20,
  passage: `<p><b>The risks agriculture faces in developing countries</b></p>
<p><b>A</b> Two things distinguish food production from all other productive activities: every single person needs food each day, and it is hugely dependent on nature. <b>B</b> Smallholder farmers in developing countries must deal with extreme weather, climate change, and price volatility, as well as adverse natural and human environments.</p>
<p><b>D</b> In his essay, Kanayo F. Nwanze argued that governments can significantly reduce risks for farmers by providing basic services like roads to get produce to markets, or water and food storage facilities. Sophia Murphy suggested that the procurement and holding of stocks by governments can help mitigate wild swings in food prices.</p>
<p><b>E</b> Shenggen Fan held up social safety nets and public welfare programmes in Ethiopia, Brazil and Mexico as valuable ways to address poverty among farming families. Regarding state subsidies for agriculture, Rokeya Kabir commented that studies show 60% of beneficiaries of subsidies are not poor, but rich landowners and non-farmer traders.</p>
<p><b>F</b> Nwanze, Murphy and Fan argued that private risk management tools like insurance and rural finance can help small-scale producers. Murphy noted that when futures markets become excessively financialised they can contribute to short-term price volatility. <b>G</b> Fan explained that climate change increases extreme weather events; Pat Mooney suggested planting a diverse range of crops.</p>
<p><b>H</b> Sonali Bisht noted that farmers can benefit from collaborating as a group (collective action) so they don't have to sell to intermediary buyers. Giel Ton suggested that consumers can invest in farming (financial input by the same individuals who buy from them), and commentators recommended organising co-operation between a wide range of interested parties.</p>`,
  questions: [
    { t: 'mcq', q: '1. Which paragraph contains examples of how climate change affects farmers?', opts: ['Paragraph B', 'Paragraph D', 'Paragraph G', 'Paragraph H'], a: 2, why: 'Paragraph G discusses climate change and extreme weather events.', hint: 'Look for climate change.' },
    { t: 'mcq', q: '2. Which paragraph mentions the unique nature of food production?', opts: ['Paragraph A', 'Paragraph D', 'Paragraph E', 'Paragraph F'], a: 0, why: 'Paragraph A distinguishes food production from all other activities.', hint: 'Opening paragraph.' },
    { t: 'mcq', q: '3. Which paragraph mentions public welfare programmes in three countries?', opts: ['Paragraph A', 'Paragraph D', 'Paragraph E', 'Paragraph H'], a: 2, why: 'Paragraph E mentions Ethiopia, Brazil and Mexico.', hint: 'Shenggen Fan.' },
    { t: 'mcq', q: '4. Who says financial assistance from the government does not always go to the farmers who most need it?', opts: ['Kanayo F. Nwanze', 'Sophia Murphy', 'Shenggen Fan', 'Rokeya Kabir'], a: 3, why: 'Rokeya Kabir noted 60% of subsidy beneficiaries are rich landowners and traders.', hint: 'Paragraph E.' },
    { t: 'mcq', q: '5. Who says farmers can benefit from collaborating as a group?', opts: ['Sophia Murphy', 'Pat Mooney', 'Giel Ton', 'Sonali Bisht'], a: 3, why: 'Sonali Bisht noted collective action benefits farmers.', hint: 'Paragraph H.' },
    { t: 'mcq', q: '6. Who says financial assistance from the government can improve the standard of living of farmers?', opts: ['Kanayo F. Nwanze', 'Shenggen Fan', 'Rokeya Kabir', 'Pat Mooney'], a: 1, why: 'Shenggen Fan highlighted social safety nets and public welfare programmes.', hint: 'Paragraph E.' },
    { t: 'mcq', q: '7. Who says farmers may be helped if there is financial input by the same individuals who buy from them?', opts: ['Pat Mooney', 'Giel Ton', 'Sonali Bisht', 'Sophia Murphy'], a: 1, why: 'Giel Ton discussed consumer investment in farming.', hint: 'Paragraph H.' },
    { t: 'mcq', q: '8. Who says governments can help to reduce variation in prices?', opts: ['Kanayo F. Nwanze', 'Sophia Murphy', 'Shenggen Fan', 'Rokeya Kabir'], a: 1, why: 'Sophia Murphy suggested holding government stocks to mitigate wild swings in food prices.', hint: 'Paragraph D.' },
    { t: 'mcq', q: '9. Who says improvements to infrastructure can have a major impact on risk for farmers?', opts: ['Kanayo F. Nwanze', 'Sophia Murphy', 'Pat Mooney', 'Giel Ton'], a: 0, why: 'Kanayo F. Nwanze argued governments should provide roads and storage facilities.', hint: 'Paragraph D.' },
    { t: 'mcq', q: '10. Which is a major problem affecting smallholder farmers mentioned in the passage?', opts: ['lack of local demand', 'the effects of changing weather patterns', 'lack of irrigation programmes', 'overproduction of crops'], a: 1, why: 'Changing weather patterns and extreme weather are highlighted in B and G.', hint: 'Weather risks.' },
    { t: 'mcq', q: '11. What is another problem affecting small-scale farmers in developing countries?', opts: ['having to sell to intermediary buyers', 'too much government regulation', 'excessive subsidies', 'lack of land'], a: 0, why: 'Selling to intermediary buyers reduces their returns.', hint: 'Middlemen.' },
    { t: 'mcq', q: '12. Which action is recommended for improving conditions for farmers?', opts: ['reducing food stocks', 'organising co-operation between a wide range of interested parties', 'banning futures markets', 'eliminating all imports'], a: 1, why: 'Co-operation between stakeholders is recommended.', hint: 'Final paragraph.' },
    { t: 'mcq', q: '13. Which other action is recommended?', opts: ['encouraging consumers to take a financial stake in farming', 'raising food prices seasonally', 'stopping agricultural exports', 'cutting rural finance'], a: 0, why: 'Consumers taking a financial stake in farming.', hint: 'Giel Ton.' }
  ]
};

FE_SECTIONS['C12T2-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 12 Test 2 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Islip Town Centre Development',
      mins: 20,
      prompt: 'The maps below show the centre of a small town called Islip as it is now, and plans for its development.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Area', 'Now', 'Planned Development'],
        ['Main Road', 'Runs through town centre with shops on both sides', 'Replaced by dual carriageway ring road; centre becomes pedestrian-only'],
        ['North Side', 'Countryside', 'New bus station, shopping centre, and car park'],
        ['South Side', 'School, Housing, Park', 'New housing added; school and park retained']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Young vs Older Population',
      mins: 40,
      prompt: 'At the present time, the population of some countries includes a relatively large number of young adults, compared with the number of older people.\n\nDo the advantages of this situation outweigh the disadvantages?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C12T2-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 12 Test 2',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Songs and Singing',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Did you enjoy singing when you were younger?',
        '2. How often do you sing now?',
        '3. Do you have a favourite song you like listening to?',
        '4. How important is singing in your culture?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Popular Film/Movie Actor',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a film/movie actor from your country who is very popular.',
        '• who this actor is',
        '• what kinds of films/movies he/she acts in',
        "• what you know about this actor's life",
        '• and explain why this actor is so popular.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Watching Films & Theatre',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What are the most popular types of films in your country?',
        '2. What is the difference between watching a film in the cinema and watching a film at home?',
        '3. Do you think cinemas will close in the future?',
        "4. How important is the theatre in your country's history?",
        '5. How strong a tradition is it today in your country to go to the theatre?',
        '6. Do you think the theatre should be run as a business or as a public service?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 12 — TEST 3 (Book Test 7)
────────────────────────────────────────────── */

FE_SECTIONS['C12T3-L1'] = {
  type: 'listening',
  title: 'Listening — Public Library Services',
  mins: 30,
  chunks: [
    "Susie: Welcome to the newly re-opened Public Library. We now have a seating area with magazines, an expanded section for books on travel, a new section on local history, a community room for meetings (also possible to study there), and a new section of books for teenagers.",
    "Susie: For younger children, the next Science Club meeting has experiments using things from your kitchen, and there's a Reading Challenge to read six books during the holidays.",
    "Susie: For adults, this Friday local author Tanya Streep talks about her novel 'Catch the Mouse', based on a real crime here years ago. IT support is available on Tuesdays — no appointment is necessary. There's also a free check of blood sugar and cholesterol levels for over-60s.",
    "Susie: Finally, the library shop sells wall-charts, cards, and stamps, and in the evenings and weekends free parking is available."
  ],
  questions: [
    { t: 'fib', q: '1. Expanded section for books on ______ (ONE WORD).', accept: ['travel', 'travelling', 'traveling'], a: 'travel', why: 'Expanded section for books on travel.', hint: 'Journeys/tourism.' },
    { t: 'fib', q: '2. A new section on local ______ (ONE WORD).', accept: ['history'], a: 'history', why: 'A new section on local history.', hint: 'The past.' },
    { t: 'fib', q: '3. Community room for meetings — also possible to ______ there (ONE WORD).', accept: ['study'], a: 'study', why: 'Also possible to study there.', hint: 'Academic work.' },
    { t: 'fib', q: '4. A new section of books for ______ (ONE WORD).', accept: ['teenagers'], a: 'teenagers', why: 'New section of books for teenagers.', hint: 'Young people aged 13-19.' },
    { t: 'fib', q: '5. Science Club: experiments using things from your ______ (ONE WORD).', accept: ['kitchen'], a: 'kitchen', why: 'Using things from your kitchen.', hint: 'Cooking room.' },
    { t: 'fib', q: '6. Friday author talk: novel based on a real ______ (ONE WORD).', accept: ['crime'], a: 'crime', why: 'Based the story on a crime that actually took place here.', hint: 'Illegal act.' },
    { t: 'fib', q: '7. IT support on Tuesdays — no ______ is necessary (ONE WORD).', accept: ['appointment', 'booking'], a: 'appointment', why: 'No appointment is necessary.', hint: 'Advance booking.' },
    { t: 'fib', q: '8. Free check of blood ______ and cholesterol levels for over-60s (ONE WORD).', accept: ['sugar'], a: 'sugar', why: 'Blood sugar and cholesterol levels.', hint: 'Glucose.' },
    { t: 'fib', q: '9. Library shop sells wall-charts, cards and ______ (ONE WORD).', accept: ['stamps'], a: 'stamps', why: 'And also stamps so you can post the cards straightaway.', hint: 'For posting letters.' },
    { t: 'fib', q: '10. Evenings and weekends: free ______ is available (ONE WORD).', accept: ['parking'], a: 'parking', why: 'Bringing the car — free parking in evening and weekends.', hint: 'For cars.' }
  ]
};

FE_SECTIONS['C12T3-R1'] = {
  type: 'reading',
  title: 'Reading — Flying tortoises',
  mins: 20,
  passage: `<p><b>Flying tortoises</b></p>
<p><b>A</b> Forests of spiny cacti cover the uneven lava plains of Isabela in the Galápagos. Around five million years ago, tortoises from mainland South America colonised the islands, adapting to give rise to at least 14 subspecies, weighing over 400 kg and living for more than a century.</p>
<p><b>B</b> From the 17th century onwards, pirates took a few tortoises on board for food, and in the 1790s whaling ships took them in huge numbers as food supplies and to produce high-grade oil. Settlers later hunted them, cleared land for agriculture, and introduced alien species (cattle, pigs, goats, rats, dogs, plants and ants) that preyed on baby tortoises and eggs.</p>
<p><b>C</b> Today only 11 subspecies survive. In 1989, work began on a tortoise-breeding centre outside Puerto Villamil on Isabela, which became so successful it faced an overpopulation problem. <b>D</b> Captive-bred tortoises cannot be reintroduced until at least 5 years old and 4.5 kg, yet if people wait too long they become too large to transport.</p>
<p><b>E</b> In November 2010, Godfrey Merlin, a yacht captain and a helicopter pilot planned to use a helicopter to move 300 tortoises to Sierra Negra. <b>F</b> The owners of the yacht <i>White Cloud</i> provided free use of their helicopter, lifting tortoises in net slings. <b>G</b> One tiny released tortoise came across a 100-year-old giant, a powerful symbol of regeneration.</p>`,
  questions: [
    { t: 'mcq', q: '1. Best heading for Paragraph A:', opts: ['Tortoises populate the islands', 'The start of the conservation project', 'Young meets old', 'Planning a bigger idea'], a: 0, why: 'Paragraph A describes how tortoises colonised the islands.', hint: 'Colonisation.' },
    { t: 'mcq', q: '2. Best heading for Paragraph B:', opts: ['Developments to the disadvantage of tortoise populations', 'The importance of getting the timing right', 'Young meets old', 'Tortoises populate the islands'], a: 0, why: 'Paragraph B details pirates, whalers, settlers and alien species.', hint: 'Threats & decline.' },
    { t: 'mcq', q: '3. Best heading for Paragraph C:', opts: ['The start of the conservation project', 'Planning a bigger idea', 'Young meets old', 'Carrying out a carefully prepared operation'], a: 0, why: '1989 start of the tortoise-breeding centre.', hint: '1989 project.' },
    { t: 'mcq', q: '4. Best heading for Paragraph D:', opts: ['The importance of getting the timing right', 'Tortoises populate the islands', 'Planning a bigger idea', 'Young meets old'], a: 0, why: 'Not too young (<5 yrs) and not too large to transport.', hint: 'Timing window.' },
    { t: 'mcq', q: '5. Best heading for Paragraph E:', opts: ['Planning a bigger idea', 'Carrying out a carefully prepared operation', 'Young meets old', 'Tortoises populate the islands'], a: 0, why: 'Meeting in 2010 to plan a helicopter airlift of 300 tortoises.', hint: 'Planning.' },
    { t: 'mcq', q: '6. Best heading for Paragraph F:', opts: ['Carrying out a carefully prepared operation', 'The start of the conservation project', 'Young meets old', 'The importance of getting the timing right'], a: 0, why: 'Executing the helicopter airlift.', hint: 'Operation.' },
    { t: 'mcq', q: '7. Best heading for Paragraph G:', opts: ['Young meets old', 'Planning a bigger idea', 'Tortoises populate the islands', 'The start of the conservation project'], a: 0, why: 'A tiny tortoise meets a 100-year-old giant.', hint: 'Final scene.' },
    { t: 'fib', q: '8. 17th century: small numbers taken onto ships used by ______ (ONE WORD).', accept: ['pirates'], a: 'pirates', why: 'Pirates took a few on board for food.', hint: 'Paragraph B.' },
    { t: 'fib', q: '9. 1790s: very large numbers taken onto whaling ships, kept for ______ (ONE WORD).', accept: ['food'], a: 'food', why: 'Taken on board these ships to act as food supplies.', hint: 'Paragraph B.' },
    { t: 'fib', q: '10. Also used to produce ______ (ONE WORD).', accept: ['oil'], a: 'oil', why: 'Processed into high-grade oil.', hint: 'Paragraph B.' },
    { t: 'fib', q: '11. Hunted by ______ of the islands (ONE WORD).', accept: ['settlers'], a: 'settlers', why: 'Exacerbated when settlers came to the islands.', hint: 'Paragraph B.' },
    { t: 'fib', q: '12. Habitat destruction by alien ______ not native to the islands (ONE WORD).', accept: ['species'], a: 'species', why: 'Introduced alien species.', hint: 'Paragraph B.' },
    { t: 'fib', q: "13. Alien species fed on baby tortoises and tortoises' ______ (ONE WORD).", accept: ['eggs'], a: 'eggs', why: 'Prey on the eggs and young tortoises.', hint: 'Paragraph B.' }
  ]
};

FE_SECTIONS['C12T3-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 12 Test 3 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Fast Food Frequency in the USA (2003–2013)',
      mins: 20,
      prompt: 'The chart below shows how frequently people in the USA ate in fast food restaurants between 2003 and 2013.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Frequency', '2003 (%)', '2006 (%)', '2013 (%)'],
        ['Every day', '4%', '3%', '3%'],
        ['Several times a week', '17%', '20%', '16%'],
        ['Once a week', '31%', '33%', '27%'],
        ['Once or twice a month', '30%', '25%', '33%'],
        ['A few times a year', '13%', '15%', '15%'],
        ['Never', '5%', '4%', '6%']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — New High-Speed Rail vs Existing Public Transport',
      mins: 40,
      prompt: 'In a number of countries, some people think it is necessary to spend large sums of money on constructing new railway lines for very fast trains between cities. Others believe the money should be spent on improving existing public transport.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C12T3-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 12 Test 3',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Clothes',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Where do you buy most of your clothes?',
        '2. How often do you buy new clothes for yourself?',
        '3. How do you decide which clothes to buy?',
        '4. Have the kinds of clothes you like changed in recent years?'
      ]
    },
    {
      label: 'Part 2',
      title: 'Cue Card — A Discussion About Spending Money',
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe an interesting discussion you had about how you spend your money.',
        '• who you had the discussion with',
        '• why you discussed this topic',
        '• what the result of the discussion was',
        '• and explain why this discussion was interesting for you.'
      ]
    },
    {
      label: 'Part 3',
      title: 'Money and Young People / Money and Society',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Why do some parents give their children money to spend each week?',
        '2. Do you agree that schools should teach children how to manage money?',
        '3. Do you think it is a good idea for students to earn money while studying?',
        "4. Do you think it is true that in today's society money cannot buy happiness?",
        '5. What disadvantages are there in a society where the gap between rich and poor is very large?',
        '6. Do you think richer countries have a responsibility to help poorer countries?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   CAMBRIDGE 12 — TEST 4 (Book Test 8)
────────────────────────────────────────────── */

FE_SECTIONS['C12T4-L1'] = {
  type: 'listening',
  title: 'Listening — Cycle Tour Leader: Applicant Enquiry',
  mins: 30,
  chunks: [
    "Bob: Pembroke Cycling Holidays. Margaret: I'm Margaret Smith, and I'm looking for a temporary job before my permanent job starts. I used to be a lawyer, and now I'm going to be a doctor — I've just finished my training.",
    "Margaret: I've led several bike tours in Africa, and I'm a volunteer worker in a youth club, so I'd enjoy leading a family cycling trip. I'm available for five months from the 1st of May.",
    "Margaret: Please note I'm allergic to cheese. My address is 27 Arbuthnot Place — A-R-B-U-T-H-N-O-T — Dumfries, postcode DG7 4PH. Bob: Let's schedule your interview at 2.30 pm on Tuesday, and please prepare a short talk about being a tour guide."
  ],
  questions: [
    { t: 'fib', q: '1. Applicant wants a ______ job (ONE WORD).', accept: ['temporary'], a: 'temporary', why: 'No, temporary — I have a permanent job starting in a few months.', hint: 'Short-term.' },
    { t: 'fib', q: '2. Will soon start work as a ______ (ONE WORD).', accept: ['doctor'], a: 'doctor', why: 'I am going to be a doctor.', hint: 'Medical profession.' },
    { t: 'fib', q: '3. Has led cycle trips in ______ (ONE WORD).', accept: ['Africa'], a: 'Africa', why: 'Led several bike tours in Africa.', hint: 'Continent.' },
    { t: 'fib', q: '4. Currently doing voluntary work with members of a ______ club (ONE WORD).', accept: ['youth'], a: 'youth', why: 'Volunteer worker in a youth club.', hint: 'Young people.' },
    { t: 'fib', q: '5. Available for five months from the 1st of ______ (ONE WORD).', accept: ['May'], a: 'May', why: 'Available from May the 1st.', hint: 'Month.' },
    { t: 'fib', q: '6. Cannot eat ______ (ONE WORD).', accept: ['cheese'], a: 'cheese', why: 'I am allergic to cheese.', hint: 'Dairy food.' },
    { t: 'fib', q: '7. Address: 27 ______ Place, Dumfries (ONE WORD).', accept: ['Arbuthnot'], a: 'Arbuthnot', why: 'Spelled A-R-B-U-T-H-N-O-T.', hint: 'Street name.' },
    { t: 'fib', q: '8. Postcode: ______ (POSTCODE).', accept: ['DG7 4PH', 'DG74PH'], a: 'DG7 4PH', why: 'DG7 4PH.', hint: 'UK postcode.' },
    { t: 'fib', q: '9. Interview at 2.30 pm on ______ (ONE WORD).', accept: ['Tuesday'], a: 'Tuesday', why: 'Interview on Tuesday.', hint: 'Day of the week.' },
    { t: 'fib', q: '10. Will plan a short ______ about being a tour guide (ONE WORD).', accept: ['talk', 'presentation'], a: 'talk', why: 'Prepare a short talk/presentation.', hint: 'Speech.' }
  ]
};

FE_SECTIONS['C12T4-R1'] = {
  type: 'reading',
  title: 'Reading — The History of Glass',
  mins: 20,
  passage: `<p><b>The History of Glass</b></p>
<p>From our earliest origins, man has been making use of glass. Natural glass – obsidian – formed by volcanic eruptions was first used as tips for spears. By 4000 BC, man-made glass took the form of glazes used for coating stone beads. From the first century BC, glass blowing became common, though glass was highly coloured due to impurities of the raw material. The Romans guarded glass-making skills closely, and only after their empire collapsed in 476 AD did glass-making knowledge spread across Europe and the Middle East.</p>
<p>A major milestone occurred with George Ravenscroft's invention of lead crystal glass (1632–1683); by introducing lead, he countered the clouding that sometimes occurred in blown glass. In Britain, the modern glass industry really started to develop after the repeal of the Excise Act in 1845, ending heavy taxes levied since 1745.</p>
<p>From 1887, HM Ashley introduced a semi-automatic machine in Castleford producing 200 bottles per hour – more than three times quicker than any previous method. In 1907, Michael Owens, founder of the Owens Bottle Machine Company in the USA, developed the first fully automated machine producing 2,500 bottles per hour. Today, with growing consumer concern for green issues, glass bottles and jars are becoming ever more popular. Because less energy is needed to melt recycled glass than raw materials, recycling also saves fuel and production costs.</p>`,
  questions: [
    { t: 'fib', q: '1. Early humans used a material called ______ to make sharp points (ONE WORD).', accept: ['obsidian'], a: 'obsidian', why: 'Natural glass – obsidian – was first used as tips for spears.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '2. Obsidian was used to make sharp points for ______ (ONE WORD).', accept: ['spears'], a: 'spears', why: 'First used as tips for spears.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '3. 4000 BC: ______ made of stone were covered in a coating of man-made glass (ONE WORD).', accept: ['beads'], a: 'beads', why: 'Glazes used for coating stone beads.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '4. First century BC: glass was coloured because of ______ in the material (ONE WORD).', accept: ['impurities'], a: 'impurities', why: 'Highly coloured due to impurities of the raw material.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '5. Until 476 AD: only the ______ knew how to make glass (ONE WORD).', accept: ['Romans'], a: 'Romans', why: 'The Romans guarded the skills very closely until 476 AD.', hint: 'Paragraph 1.' },
    { t: 'fib', q: '6. 17th century: George Ravenscroft developed a process using ______ (ONE WORD).', accept: ['lead'], a: 'lead', why: 'By introducing lead to the raw materials.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '7. To avoid the occurrence of ______ in blown glass (ONE WORD).', accept: ['clouding'], a: 'clouding', why: 'Counter the effect of clouding.', hint: 'Paragraph 2.' },
    { t: 'fib', q: '8. Mid-19th century: British glass production developed after changes to laws concerning ______ (ONE WORD).', accept: ['taxes', 'tax'], a: 'taxes', why: 'Repeal of the Excise Act in 1845 ended heavy taxes.', hint: 'Paragraph 2.' },
    { t: 'tf', q: '9. In 1887, HM Ashley had the fastest bottle-producing machine that existed at the time.', a: 0, why: 'More than three times quicker than any previous production method. TRUE.', hint: 'Paragraph 3.' },
    { t: 'tf', q: '10. Michael Owens was hired by a large US company to design a fully-automated bottle machine.', a: 1, why: 'He was the founder of the Owens Bottle Machine Company, not hired by another company. FALSE.', hint: 'Paragraph 3.' },
    { t: 'tf', q: '11. Nowadays, most glass is produced by large international manufacturers.', a: 2, why: 'Modern glass is a competitive global market, but share by large firms is not stated. NOT GIVEN.', hint: 'Paragraph 3.' },
    { t: 'tf', q: '12. Concern for the environment is leading to an increased demand for glass containers.', a: 0, why: 'With growing consumer concern for green issues, glass bottles and jars are becoming ever more popular. TRUE.', hint: 'Paragraph 3.' },
    { t: 'tf', q: '13. It is more expensive to produce recycled glass than to manufacture new glass.', a: 1, why: 'Less energy is needed to melt recycled glass, saving fuel and production costs. FALSE.', hint: 'Final sentence.' }
  ]
};

FE_SECTIONS['C12T4-W1'] = {
  type: 'writing',
  title: 'Writing — Cambridge 12 Test 4 Tasks 1 & 2',
  mins: 60,
  tasks: [
    {
      id: 'w1',
      label: 'Task 1',
      title: 'Academic Writing Task 1 — Geothermal Power Plant',
      mins: 20,
      prompt: 'The diagram below shows how geothermal energy is used to produce electricity.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
      table: [
        ['Stage', 'Process'],
        ['1. Injection Well', 'Cold water is pumped down 4.5 km underground'],
        ['2. Geothermal Zone', 'Water passes through hot rocks and is heated'],
        ['3. Production Well', 'Hot water is pumped up to the condenser'],
        ['4. Condenser & Turbine', 'Hot water turns to steam, which powers the turbine'],
        ['5. Generator', 'Turbine drives generator to produce electricity']
      ]
    },
    {
      id: 'w2',
      label: 'Task 2',
      title: 'Academic Writing Task 2 — Children Making Everyday Choices',
      mins: 40,
      prompt: 'Some people believe that allowing children to make their own choices on everyday matters (such as food, clothes and entertainment) is likely to result in a society of individuals who only think about their own wishes. Other people believe that it is important for children to make decisions about matters that affect them.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'
    }
  ]
};

FE_SECTIONS['C12T4-S1'] = {
  type: 'speaking',
  title: 'Speaking — Cambridge 12 Test 4',
  mins: 14,
  parts: [
    {
      label: 'Part 1',
      title: 'Art',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. Did you enjoy doing art lessons when you were a child?',
        '2. Do you ever draw or paint pictures now?',
        '3. When was the last time you went to an art gallery or exhibition?',
        '4. What kind of pictures do you like having in your home?'
      ]
    },
    {
      label: 'Part 2',
      title: "Cue Card — Visiting Someone's Workplace",
      prepSec: 60,
      answerSec: 120,
      questions: [
        'Describe a time when you visited a friend or family member at their workplace.',
        '• who you visited',
        '• where this person worked',
        "• why you visited this person's workplace",
        "• and explain how you felt about visiting this person's workplace."
      ]
    },
    {
      label: 'Part 3',
      title: 'Workplaces & Importance of Work',
      prepSec: 0,
      answerSec: 300,
      questions: [
        '1. What things make an office comfortable to work in?',
        '2. Why do some people prefer to work outdoors?',
        '3. Do you agree that the building people work in is more important than the colleagues they work with?',
        "4. What would life be like if people didn't have to work?",
        '5. Are all jobs of equal importance?',
        '6. Why do some people become workaholics?'
      ]
    }
  ]
};

/* ──────────────────────────────────────────────
   REGISTER ALL CAMBRIDGE 12 TESTS IN FE_TESTS
────────────────────────────────────────────── */

[1, 2, 3, 4].forEach(t => {
  FE_TESTS[`C12-T${t}-L`] = { name: `Cambridge 12 · Test ${t} Listening`, skill: 'li', mins: 30, secs: [`C12T${t}-L1`] };
  FE_TESTS[`C12-T${t}-R`] = { name: `Cambridge 12 · Test ${t} Reading`,   skill: 'rd', mins: 20, secs: [`C12T${t}-R1`] };
  FE_TESTS[`C12-T${t}-W`] = { name: `Cambridge 12 · Test ${t} Writing`,   skill: 'wr', mins: 60, secs: [`C12T${t}-W1`] };
  FE_TESTS[`C12-T${t}-S`] = { name: `Cambridge 12 · Test ${t} Speaking`,  skill: 'sp', mins: 14, secs: [`C12T${t}-S1`] };
  FE_TESTS[`C12-T${t}-F`] = { name: `Cambridge 12 · Test ${t} Full Suite`, skill: 'full', mins: 110, secs: [`C12T${t}-L1`, `C12T${t}-R1`, `C12T${t}-W1`] };
});

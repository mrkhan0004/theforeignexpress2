/* ============================================================
   THE FOREIGN EXPRESS — Test Content (original mock sets)
   NOTE: Content below is ORIGINAL (Express-authored), written in
   authentic IELTS style. Replace/license real papers in production.
============================================================ */
const FE_SECTIONS={
'R11-1':{type:'reading',title:'Reading — Academic 3-Part Full Mock (40 Questions)',mins:60,
parts:[
 {
  label:'Part 1',
  title:'Part 1 · Questions 1–13 — The Rise of Urban Rooftop Gardens',
  passage:`<p><b>Paragraph A.</b> Rooftop farming was once dismissed as a hobby for idealists with too much time and too little soil. Today it has become a serious industry. In Paris, the world's largest urban farm spreads across 14,000 square metres of an exhibition building's roof and supplies fruit and vegetables directly to local residents. In Cairo, rooftop gardens have become a steady source of income for hundreds of families who sell fresh herbs and salads to neighbourhood restaurants.</p>
<p><b>Paragraph B.</b> The benefits extend well beyond fresh food. A green roof acts as a natural air conditioner, cutting a building's summer cooling costs by as much as 30 per cent. It absorbs heavy rainwater that would otherwise overwhelm city drains during storms, and it offers a vital habitat for pollinating insects and birds whose natural spaces are shrinking year by year.</p>
<p><b>Paragraph C.</b> City governments have started to take notice. Toronto became the first city in North America to make green roofs compulsory for new buildings above a floor-area threshold of 2,000 square metres, and France now requires commercial rooftops to host either plants or solar panels. Property values, several independent studies suggest, rise noticeably when residential buildings carry living roofs.</p>
<p><b>Paragraph D.</b> Critics nonetheless warn of practical limits. Not every existing roof can bear the weight of wet soil, and structural reinforcement remains expensive. Drip irrigation systems must be maintained throughout dry months, and during extreme heatwaves shallow-rooted plants can perish within days without constant attention. Yet as climate pressures intensify, most urban planners argue that the question is no longer whether cities should green their roofs, but how quickly they can finance the transition.</p>`,
  blocks:[
   {
    type:'tf-list',
    instruction:'Questions 1–7: Do the following statements agree with the information given in Reading Passage 1? Choose TRUE, FALSE or NOT GIVEN.',
    qIndices:[0,1,2,3,4,5,6]
   },
   {
    type:'notes-inline',
    instruction:'Questions 8–13: Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.',
    heading:'Urban Rooftop Gardens — Key Facts',
    lines:[
     '• Paris rooftop farm covers {{7}} square metres.',
     '• Cairo families earn money selling salad crops and {{8}}.',
     '• Green roofs can cut summer {{9}} bills by up to 30%.',
     '• They absorb storm {{10}} before it reaches street drains.',
     '• They give shelter to birds and {{11}}.',
     '• In France, new commercial roofs must hold plants or {{12}} panels.'
    ]
   }
  ]
 },
 {
  label:'Part 2',
  title:'Part 2 · Questions 14–26 — Tidal Energy & Coastal Turbines',
  passage:`<p><b>Section A.</b> {{slot:13}} Unlike wind and solar power, which fluctuate with passing clouds and shifting weather fronts, ocean tides follow the gravitational pull of the moon and sun with mathematical certainty. Engineers can forecast tidal currents decades in advance, making coastal waters one of the most predictable renewable energy sources on Earth.</p>
<p><b>Section B.</b> {{slot:14}} Early tidal installations relied on massive concrete barrages built across river estuaries. While effective at trapping high-tide water, barrages disrupted fish migration, trapped river silt, and altered mudflat ecosystems for kilometres upstream. Consequently, environmental agencies blocked most new barrage proposals by the late twentieth century.</p>
<p><b>Section C.</b> {{slot:15}} Modern developers instead favour submerged tidal-stream turbines anchored directly to the seabed. Looking like underwater wind turbines, these rotors turn slowly in fast-moving coastal channels without damming the river mouth. Ships pass safely overhead, and marine life can swim around the open blades.</p>
<p><b>Section D.</b> {{slot:16}} Operating machinery beneath salt water still poses severe engineering hurdles. Salt corrosion attacks steel housings, barnacles and seaweed foul rotor blades within months, and divers or specialist crane vessels are needed for routine servicing—driving maintenance costs well above those of onshore wind farms.</p>
<p><b>Section E.</b> {{slot:17}} To lower expenses, several Scottish and Canadian projects now mount turbines on buoyant floating platforms that can be towed to harbour for repairs. Combined with subsea power cables shared across arrays, these modular designs are steadily closing the price gap with fossil-fuel generation.</p>`,
  blocks:[
   {
    type:'matching-headings-dnd',
    instruction:'Questions 14–18: Reading Passage 2 has five sections, A–E. Choose the correct heading for each section from the list of headings below. Drag the correct heading into each numbered box in the passage.',
    poolTitle:'List of Headings',
    options:[
     {k:'i',text:'Environmental drawbacks of early estuary dams'},
     {k:'ii',text:'Why tidal cycles offer reliable forecasting'},
     {k:'iii',text:'Public opposition to coastal tourism'},
     {k:'iv',text:'Floating designs that simplify maintenance'},
     {k:'v',text:'Open-water turbines that avoid blocking rivers'},
     {k:'vi',text:'Technical challenges of operating underwater'},
     {k:'vii',text:'Government subsidies for nuclear power'}
    ],
    items:[
     {qIndex:13,label:'14. Section A'},
     {qIndex:14,label:'15. Section B'},
     {qIndex:15,label:'16. Section C'},
     {qIndex:16,label:'17. Section D'},
     {qIndex:17,label:'18. Section E'}
    ]
   },
   {
    type:'mcq-two',
    instruction:'Questions 19–20: Choose TWO letters, A–E. Which TWO advantages of submerged tidal-stream turbines are mentioned in Section C?',
    qIndices:[18,19],
    options:[
     {k:'A',text:'They completely eliminate underwater noise.'},
     {k:'B',text:'They do not block the river mouth with a dam.'},
     {k:'C',text:'They require zero seabed anchoring.'},
     {k:'D',text:'Vessels can travel safely above them.'},
     {k:'E',text:'They generate power only during storms.'}
    ]
   },
   {
    type:'mcq-two',
    instruction:'Questions 21–22: Choose TWO letters, A–E. Which TWO problems affect underwater tidal machinery in Section D?',
    qIndices:[20,21],
    options:[
     {k:'A',text:'Damage caused by salt-water corrosion'},
     {k:'B',text:'Frequent icebergs in tropical channels'},
     {k:'C',text:'Seaweed and barnacles growing on blades'},
     {k:'D',text:'Lack of skilled electrical engineers'},
     {k:'E',text:'Excessive freshwater flooding'}
    ]
   },
   {
    type:'notes-inline',
    instruction:'Questions 23–26: Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.',
    heading:'Cutting Tidal Maintenance Costs',
    lines:[
     '• Earlier concrete {{22}} harmed mudflats and blocked migrating fish.',
     '• Newer teams place turbines on floating {{23}} instead of fixing them deep underwater.',
     '• Units can be towed back to a {{24}} whenever repairs are needed.',
     '• Sharing subsea {{25}} across multiple turbines also lowers overall costs.'
    ]
   }
  ]
 },
 {
  label:'Part 3',
  title:'Part 3 · Questions 27–40 — Cognitive Architecture of Wayfinding',
  passage:`<p><b>Paragraph 1.</b> Every day, humans navigate complex environments—from airport terminals to dense forest trails—without conscious effort. Cognitive psychologists call this skill <i>wayfinding</i>: the mental process of orienting oneself in physical space and planning a route from origin to destination. Unlike passive passengers, active travellers build rich internal representations known as cognitive maps.</p>
<p><b>Paragraph 2.</b> Early twentieth-century studies assumed humans navigated solely by memorising fixed turn-by-turn sequences, much like a robot following recorded coordinates. In 1948, psychologist Edward Tolman challenged that view after observing laboratory rats take novel shortcuts through mazes once familiar paths were blocked. Tolman proposed that mammals form flexible spatial maps rather than rigid habit chains.</p>
<p><b>Paragraph 3.</b> Neuroimaging research later confirmed Tolman's insight. In the human hippocampus, specialised "place cells" fire when a person occupies a specific location, while adjacent "grid cells" in the entorhinal cortex create a coordinate-like metric across distances. Together, these neural networks allow travellers to estimate angles and invent detours even in unfamiliar districts.</p>
<p><b>Paragraph 4.</b> Reliance on turn-by-turn smartphone navigation can alter how these circuits engage. A 2020 London study compared drivers using live GPS voice prompts against drivers navigating from paper maps. Functional MRI scans revealed markedly lower hippocampal activity in the GPS group, who also struggled to recognise landmarks along routes they had just driven.</p>
<p><b>Paragraph 5.</b> Architects and urban planners increasingly apply wayfinding research to public buildings. Clear sightlines, distinct colour coding, and memorable central landmarks reduce visitor anxiety in large hospitals and transit hubs. Rather than adding more ceiling signs, designers find that intuitive spatial layout helps people build accurate mental maps within minutes of arrival.</p>`,
  blocks:[
   {
    type:'tf-list',
    instruction:'Questions 27–33: Do the following statements agree with the claims of the writer in Reading Passage 3? Choose TRUE, FALSE or NOT GIVEN.',
    qIndices:[26,27,28,29,30,31,32]
   },
   {
    type:'notes-inline',
    instruction:'Questions 34–40: Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.',
    heading:'How Humans Build Mental Maps',
    lines:[
     '• Active travellers form internal representations called cognitive {{33}}.',
     '• In 1948, Tolman observed rats taking new {{34}} when old maze routes were closed.',
     '• Brain scans show hippocampal {{35}} cells firing at specific locations.',
     '• Adjacent {{36}} cells help measure spatial distances.',
     '• Drivers following live {{37}} prompts showed reduced hippocampal activity.',
     '• They also found it harder to recall street {{38}} after their trip.',
     '• Hospital designers now rely on clear {{39}} and central landmarks rather than extra signs.'
    ]
   }
  ]
 }
],
questions:[
 {t:'tf',q:'1. Rooftop farming was initially regarded as an impractical activity.',a:0,why:'Paragraph A: "once dismissed as a hobby for idealists" → TRUE.'},
 {t:'tf',q:'2. The Paris farm sells its produce only to restaurants.',a:1,why:'Paragraph A says it supplies "directly to local residents" → FALSE.'},
 {t:'tf',q:'3. Green roofs can reduce the cost of keeping buildings cool.',a:0,why:'Paragraph B: "cutting a building\'s summer cooling costs by as much as 30 per cent" → TRUE.'},
 {t:'tf',q:'4. Toronto requires green roofs on all new buildings regardless of size.',a:1,why:'Paragraph C says "above a floor-area threshold of 2,000 square metres" → FALSE.'},
 {t:'tf',q:'5. Cairo rooftop farmers receive government grants to buy seeds.',a:2,why:'No mention of government grants in Paragraph A → NOT GIVEN.'},
 {t:'tf',q:'6. Shallow-rooted plants can survive extreme heatwaves without any watering.',a:1,why:'Paragraph D states they "can perish within days without constant attention" → FALSE.'},
 {t:'tf',q:'7. Most urban planners now accept that cities will need greener roofs.',a:0,why:'Paragraph D: "most urban planners argue that the question is no longer whether cities should green their roofs" → TRUE.'},
 {t:'fib',q:'8. Paris rooftop farm size (square metres):',accept:['14000','14,000'],a:'14000',why:'Paragraph A: "14,000 square metres".'},
 {t:'fib',q:'9. Cairo families sell salads and:',accept:['herbs'],a:'herbs',why:'Paragraph A: "fresh herbs and salads".'},
 {t:'fib',q:'10. Green roofs cut summer ______ bills:',accept:['cooling'],a:'cooling',why:'Paragraph B: "summer cooling costs".'},
 {t:'fib',q:'11. Green roofs absorb storm:',accept:['rainwater'],a:'rainwater',why:'Paragraph B: "absorbs heavy rainwater".'},
 {t:'fib',q:'12. Shelter for birds and:',accept:['insects'],a:'insects',why:'Paragraph B: "pollinating insects and birds".'},
 {t:'fib',q:'13. Commercial roofs in France must host plants or:',accept:['solar'],a:'solar',why:'Paragraph C: "plants or solar panels".'},
 {t:'fib',q:'14. Heading for Section A:',accept:['ii'],a:'ii',why:'Section A explains why tidal cycles are mathematically predictable (ii).'},
 {t:'fib',q:'15. Heading for Section B:',accept:['i'],a:'i',why:'Section B describes environmental harm from early estuary barrages (i).'},
 {t:'fib',q:'16. Heading for Section C:',accept:['v'],a:'v',why:'Section C introduces submerged open-water turbines that avoid damming rivers (v).'},
 {t:'fib',q:'17. Heading for Section D:',accept:['vi'],a:'vi',why:'Section D covers corrosion, fouling, and servicing challenges underwater (vi).'},
 {t:'fib',q:'18. Heading for Section E:',accept:['iv'],a:'iv',why:'Section E explains buoyant floating platforms that simplify maintenance (iv).'},
 {t:'fib',q:'19. Section C advantage (first letter):',accept:['B'],a:'B',why:'Section C: turbines turn "without damming the river mouth" (B) and "Ships pass safely overhead" (D).'},
 {t:'fib',q:'20. Section C advantage (second letter):',accept:['D'],a:'D',why:'Section C: "Ships pass safely overhead" (D) and "without damming the river mouth" (B).'},
 {t:'fib',q:'21. Section D problem (first letter):',accept:['A'],a:'A',why:'Section D mentions "Salt corrosion" (A) and "barnacles and seaweed foul rotor blades" (C).'},
 {t:'fib',q:'22. Section D problem (second letter):',accept:['C'],a:'C',why:'Section D mentions "barnacles and seaweed foul rotor blades" (C) and "Salt corrosion" (A).'},
 {t:'fib',q:'23. Earlier concrete ______ harmed mudflats:',accept:['barrages'],a:'barrages',why:'Section B: "massive concrete barrages".'},
 {t:'fib',q:'24. Turbines mounted on floating:',accept:['platforms'],a:'platforms',why:'Section E: "buoyant floating platforms".'},
 {t:'fib',q:'25. Units towed back to a:',accept:['harbour','harbor'],a:'harbour',why:'Section E: "towed to harbour for repairs".'},
 {t:'fib',q:'26. Sharing subsea:',accept:['cables'],a:'cables',why:'Section E: "subsea power cables".'},
 {t:'tf',q:'27. Active travellers form richer spatial memories than passive passengers.',a:0,why:'Paragraph 1: "Unlike passive passengers, active travellers build rich internal representations" → TRUE.'},
 {t:'tf',q:'28. Edward Tolman agreed that mammals navigate only by fixed habit chains.',a:1,why:'Paragraph 2: Tolman "challenged that view" and proposed flexible spatial maps → FALSE.'},
 {t:'tf',q:'29. Place cells and grid cells work together in the human brain.',a:0,why:'Paragraph 3: "Together, these neural networks allow travellers to estimate angles" → TRUE.'},
 {t:'tf',q:'30. Grid cells are located inside the visual cortex.',a:1,why:'Paragraph 3 places grid cells in the "entorhinal cortex" → FALSE.'},
 {t:'tf',q:'31. Drivers using paper maps in the London study had more hippocampal activity than GPS users.',a:0,why:'Paragraph 4: "markedly lower hippocampal activity in the GPS group" → TRUE.'},
 {t:'tf',q:'32. Women outperformed men in the 2020 London navigation study.',a:2,why:'No gender comparison is mentioned in Paragraph 4 → NOT GIVEN.'},
 {t:'tf',q:'33. Adding more ceiling signs is always the best way to improve hospital navigation.',a:1,why:'Paragraph 5 says "Rather than adding more ceiling signs, designers find that intuitive spatial layout helps" → FALSE.'},
 {t:'fib',q:'34. Cognitive:',accept:['maps'],a:'maps',why:'Paragraph 1: "cognitive maps".'},
 {t:'fib',q:'35. Tolman saw rats take novel:',accept:['shortcuts'],a:'shortcuts',why:'Paragraph 2: "take novel shortcuts".'},
 {t:'fib',q:'36. Hippocampal ______ cells:',accept:['place'],a:'place',why:'Paragraph 3: "place cells".'},
 {t:'fib',q:'37. Adjacent ______ cells:',accept:['grid'],a:'grid',why:'Paragraph 3: "grid cells".'},
 {t:'fib',q:'38. Live ______ prompts:',accept:['GPS'],a:'GPS',why:'Paragraph 4: "live GPS voice prompts".'},
 {t:'fib',q:'39. Harder to recall street:',accept:['landmarks'],a:'landmarks',why:'Paragraph 4: "recognise landmarks".'},
 {t:'fib',q:'40. Clear ______ and central landmarks:',accept:['sightlines'],a:'sightlines',why:'Paragraph 5: "Clear sightlines".'}
]},

'L11-1':{type:'listening',title:'Listening — Central City Library & Campus Services (Full 4 Parts)',mins:30,
chunks:[
 'Part 1. Good morning, and welcome to the Central City Library. My name is Daniel, and I will guide you through registration. To borrow books, collect your membership card from the front desk on the ground floor, and please bring one form of photo identification. We are open Monday to Friday from nine in the morning until eight at night, and on Saturdays we close at five. Fiction is on the first floor, while journals and newspapers are on the second floor. You may borrow up to six books for two weeks, with a late fine of fifty pence per day. Free Wi-Fi is available — ask at the front desk for the monthly password, and look for staff wearing red badges.',
 'Part 2. Now let us look at staff responsibilities and the library floor map. Our Head Librarian oversees new digital acquisitions, the Events Coordinator organises weekly author talks, the IT Officer maintains public computers and printing, the Archive Specialist manages rare local manuscripts, and the Volunteer Lead trains weekend student helpers. On the ground floor map, the Main Entrance opens onto the Central Lobby; directly to the north is the Information Desk, to the northeast is the Café Corner, to the east is the Quiet Study Wing, to the southeast is the Children Zone, and to the west is the Self-Checkout Hub.',
 'Part 3. Two students, Maya and Liam, are discussing their urban ecology fieldwork. Maya notes that rooftop gardens reduce summer cooling demand, permeable pavements prevent storm flooding, pocket parks improve mental wellbeing, bike lanes cut commuter emissions, and street trees filter fine dust. For their field study flow chart: first they select three city districts, next they install temperature sensors, then they record pedestrian counts, after that they interview local residents, and finally they publish an open-access report.',
 'Part 4. In today\'s lecture on urban water systems, remember that the nineteenth-century expansion was driven primarily by public health concerns rather than industrial demand, and modern smart meters were first trialled in residential districts. Looking at the city reservoir summary table: North Basin was built in 1924 with a capacity of 42 million litres; South Basin opened in 1968 using concrete lining; East Tank was upgraded in 2012 with solar pumps. In summary, modern water conservation relies on fixing underground leaks, installing greywater recycling in new apartments, and educating households to reduce peak evening usage.'
],
parts:[
 {
  label:'Part 1',
  title:'Part 1 · Questions 1–10 — Library Registration Notes',
  blocks:[
   {
    type:'notes-inline',
    instruction:'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
    heading:'Central City Library — New Member Notes',
    lines:[
     '• Collect membership card at front desk on the {{0}} floor.',
     '• Bring one form of {{1}} identification when registering.',
     '• Monday–Friday closing time: {{2}} pm.',
     '• Saturday closing time: {{3}} pm.',
     '• Journals and newspapers are located on the {{4}} floor.',
     '• Late fine: {{5}} pence per day.',
     '• Maximum books borrowed at one time: {{6}}.',
     '• Loan period for each book: {{7}} weeks.',
     '• Ask at the front desk for the monthly {{8}} password.',
     '• Staff who can help all wear {{9}} badges.'
    ]
   }
  ]
 },
 {
  label:'Part 2',
  title:'Part 2 · Questions 11–20 — Staff Responsibilities & Ground Floor Map',
  blocks:[
   {
    type:'matching-dnd',
    instruction:'Questions 11–15: What responsibility does each staff member have? Drag the correct letter, A–G, into each box.',
    poolTitle:'Staff Responsibilities',
    options:[
     {k:'A',text:'Manages rare local manuscripts'},
     {k:'B',text:'Trains weekend student helpers'},
     {k:'C',text:'Oversees new digital acquisitions'},
     {k:'D',text:'Maintains public computers and printing'},
     {k:'E',text:'Organises weekly author talks'},
     {k:'F',text:'Handles inter-library book deliveries'},
     {k:'G',text:'Supervises building security'}
    ],
    items:[
     {qIndex:10,label:'11. Head Librarian'},
     {qIndex:11,label:'12. Events Coordinator'},
     {qIndex:12,label:'13. IT Officer'},
     {qIndex:13,label:'14. Archive Specialist'},
     {qIndex:14,label:'15. Volunteer Lead'}
    ]
   },
   {
    type:'map-dnd',
    instruction:'Questions 16–20: Label the library ground floor map below. Drag the correct location label into each numbered box on the map.',
    poolTitle:'Map Locations',
    options:[
     {k:'Information Desk',text:'Information Desk'},
     {k:'Café Corner',text:'Café Corner'},
     {k:'Quiet Study Wing',text:'Quiet Study Wing'},
     {k:'Children Zone',text:'Children Zone'},
     {k:'Self-Checkout Hub',text:'Self-Checkout Hub'},
     {k:'Book Drop',text:'Book Drop'}
    ],
    slots:[
     {qIndex:15,num:16,area:'North (Top Centre)'},
     {qIndex:16,num:17,area:'Northeast (Top Right)'},
     {qIndex:17,num:18,area:'East (Middle Right)'},
     {qIndex:18,num:19,area:'Southeast (Bottom Right)'},
     {qIndex:19,num:20,area:'West (Middle Left)'}
    ]
   }
  ]
 },
 {
  label:'Part 3',
  title:'Part 3 · Questions 21–30 — Urban Ecology Fieldwork',
  blocks:[
   {
    type:'matching-dnd',
    instruction:'Questions 21–25: Match each urban feature with its main benefit. Drag the correct letter, A–G, into each box.',
    poolTitle:'Ecological Benefits',
    options:[
     {k:'A',text:'Prevents storm flooding'},
     {k:'B',text:'Filters fine dust from air'},
     {k:'C',text:'Reduces summer cooling demand'},
     {k:'D',text:'Cuts commuter emissions'},
     {k:'E',text:'Improves mental wellbeing'},
     {k:'F',text:'Increases soil salinity'},
     {k:'G',text:'Blocks underground drainage'}
    ],
    items:[
     {qIndex:20,label:'21. Rooftop gardens'},
     {qIndex:21,label:'22. Permeable pavements'},
     {qIndex:22,label:'23. Pocket parks'},
     {qIndex:23,label:'24. Bike lanes'},
     {qIndex:24,label:'25. Street trees'}
    ]
   },
   {
    type:'flowchart-dnd',
    instruction:'Questions 26–30: Complete the field study flow chart. Drag the correct word or phrase into each step.',
    poolTitle:'Flow-Chart Steps',
    options:[
     {k:'three city districts',text:'three city districts'},
     {k:'temperature sensors',text:'temperature sensors'},
     {k:'pedestrian counts',text:'pedestrian counts'},
     {k:'local residents',text:'local residents'},
     {k:'open-access report',text:'open-access report'},
     {k:'satellite maps',text:'satellite maps'}
    ],
    steps:[
     {qIndex:25,num:26,prefix:'Step 1: Select ',suffix:' for comparison.'},
     {qIndex:26,num:27,prefix:'Step 2: Install ',suffix:' on test streets.'},
     {qIndex:27,num:28,prefix:'Step 3: Record ',suffix:' during peak hours.'},
     {qIndex:28,num:29,prefix:'Step 4: Interview ',suffix:' about shade & comfort.'},
     {qIndex:29,num:30,prefix:'Step 5: Publish an ',suffix:' for city planners.'}
    ]
   }
  ]
 },
 {
  label:'Part 4',
  title:'Part 4 · Questions 31–40 — Urban Water Systems Lecture',
  blocks:[
   {
    type:'radio-mcq',
    instruction:'Questions 31–32: Choose the correct letter, A, B or C.',
    qIndices:[30,31]
   },
   {
    type:'table-inline',
    instruction:'Questions 33–36: Complete the table below. Write ONE WORD AND/OR A NUMBER for each answer.',
    headers:['Reservoir','Year Built / Upgraded','Key Detail'],
    rows:[
     ['North Basin','{{32}}','Capacity of 42 million litres'],
     ['South Basin','1968','Built using {{33}} lining'],
     ['East Tank','{{34}}','Equipped with {{35}} pumps']
    ]
   },
   {
    type:'notes-inline',
    instruction:'Questions 37–40: Complete the lecture summary. Write ONE WORD ONLY for each answer.',
    heading:'Modern Water Conservation',
    lines:[
     '• Repairing underground {{36}} prevents major supply loss.',
     '• New apartment buildings install {{37}} recycling systems.',
     '• Educating {{38}} helps reduce peak {{39}} water usage.'
    ]
   }
  ]
 }
],
questions:[
 {t:'fib',q:'1. Membership card is collected from the front desk on the ______ floor.',accept:['ground'],a:'ground',why:'Front desk on the ground floor.'},
 {t:'fib',q:'2. Bring one form of ______ identification.',accept:['photo'],a:'photo',why:'One form of photo identification.'},
 {t:'fib',q:'3. Monday–Friday closing time: ______ pm.',accept:['8','eight'],a:'8',why:'Open until eight at night.'},
 {t:'fib',q:'4. Saturday closing time: ______ pm.',accept:['5','five'],a:'5',why:'On Saturdays we close at five.'},
 {t:'fib',q:'5. Journals and newspapers are on the ______ floor.',accept:['second','2nd'],a:'second',why:'Second floor holds journals and newspapers.'},
 {t:'fib',q:'6. Late fine: ______ pence per day.',accept:['50','fifty'],a:'50',why:'Fine of fifty pence per day.'},
 {t:'fib',q:'7. Maximum books borrowed at one time: ______.',accept:['6','six'],a:'6',why:'Borrow up to six books at a time.'},
 {t:'fib',q:'8. Loan period for each book: ______ weeks.',accept:['2','two'],a:'2',why:'Issued for two weeks.'},
 {t:'fib',q:'9. Ask at the front desk for the monthly ______ password.',accept:['Wi-Fi','WiFi','wifi'],a:'Wi-Fi',why:'Free Wi-Fi monthly password.'},
 {t:'fib',q:'10. Staff who can help all wear ______ badges.',accept:['red'],a:'red',why:'Staff wearing red badges.'},
 {t:'fib',q:'11. Head Librarian responsibility:',accept:['C'],a:'C',why:'Head Librarian oversees new digital acquisitions (C).'},
 {t:'fib',q:'12. Events Coordinator responsibility:',accept:['E'],a:'E',why:'Events Coordinator organises weekly author talks (E).'},
 {t:'fib',q:'13. IT Officer responsibility:',accept:['D'],a:'D',why:'IT Officer maintains public computers and printing (D).'},
 {t:'fib',q:'14. Archive Specialist responsibility:',accept:['A'],a:'A',why:'Archive Specialist manages rare local manuscripts (A).'},
 {t:'fib',q:'15. Volunteer Lead responsibility:',accept:['B'],a:'B',why:'Volunteer Lead trains weekend student helpers (B).'},
 {t:'fib',q:'16. Map North (Top Centre):',accept:['Information Desk'],a:'Information Desk',why:'Directly to the north is the Information Desk.'},
 {t:'fib',q:'17. Map Northeast (Top Right):',accept:['Café Corner','Cafe Corner'],a:'Café Corner',why:'To the northeast is the Café Corner.'},
 {t:'fib',q:'18. Map East (Middle Right):',accept:['Quiet Study Wing'],a:'Quiet Study Wing',why:'To the east is the Quiet Study Wing.'},
 {t:'fib',q:'19. Map Southeast (Bottom Right):',accept:['Children Zone'],a:'Children Zone',why:'To the southeast is the Children Zone.'},
 {t:'fib',q:'20. Map West (Middle Left):',accept:['Self-Checkout Hub'],a:'Self-Checkout Hub',why:'To the west is the Self-Checkout Hub.'},
 {t:'fib',q:'21. Rooftop gardens benefit:',accept:['C'],a:'C',why:'Reduces summer cooling demand (C).'},
 {t:'fib',q:'22. Permeable pavements benefit:',accept:['A'],a:'A',why:'Prevents storm flooding (A).'},
 {t:'fib',q:'23. Pocket parks benefit:',accept:['E'],a:'E',why:'Improves mental wellbeing (E).'},
 {t:'fib',q:'24. Bike lanes benefit:',accept:['D'],a:'D',why:'Cuts commuter emissions (D).'},
 {t:'fib',q:'25. Street trees benefit:',accept:['B'],a:'B',why:'Filters fine dust from air (B).'},
 {t:'fib',q:'26. Flow chart Step 1:',accept:['three city districts'],a:'three city districts',why:'First they select three city districts.'},
 {t:'fib',q:'27. Flow chart Step 2:',accept:['temperature sensors'],a:'temperature sensors',why:'Next they install temperature sensors.'},
 {t:'fib',q:'28. Flow chart Step 3:',accept:['pedestrian counts'],a:'pedestrian counts',why:'Then they record pedestrian counts.'},
 {t:'fib',q:'29. Flow chart Step 4:',accept:['local residents'],a:'local residents',why:'After that they interview local residents.'},
 {t:'fib',q:'30. Flow chart Step 5:',accept:['open-access report'],a:'open-access report',why:'Finally they publish an open-access report.'},
 {t:'mcq',q:'31. What primarily drove nineteenth-century water system expansion?',opts:['Industrial factory demand','Public health concerns','Agricultural irrigation'],a:1,why:'Driven primarily by public health concerns rather than industrial demand.'},
 {t:'mcq',q:'32. Where were modern smart meters first trialled?',opts:['Commercial office towers','Residential districts','Rural farms'],a:1,why:'Modern smart meters were first trialled in residential districts.'},
 {t:'fib',q:'33. North Basin year built:',accept:['1924'],a:'1924',why:'North Basin was built in 1924.'},
 {t:'fib',q:'34. South Basin lining material:',accept:['concrete'],a:'concrete',why:'South Basin opened in 1968 using concrete lining.'},
 {t:'fib',q:'35. East Tank year upgraded:',accept:['2012'],a:'2012',why:'East Tank was upgraded in 2012.'},
 {t:'fib',q:'36. East Tank pump type:',accept:['solar'],a:'solar',why:'Upgraded with solar pumps.'},
 {t:'fib',q:'37. Repairing underground ______ prevents major supply loss.',accept:['leaks'],a:'leaks',why:'Relies on fixing underground leaks.'},
 {t:'fib',q:'38. New apartments install ______ recycling systems.',accept:['greywater'],a:'greywater',why:'Installing greywater recycling in new apartments.'},
 {t:'fib',q:'39. Educating ______ helps reduce usage.',accept:['households'],a:'households',why:'Educating households.'},
 {t:'fib',q:'40. Helps reduce peak ______ water usage.',accept:['evening'],a:'evening',why:'Reduce peak evening usage.'}
]},

'W11-1':{type:'writing',title:'Writing — Academic Tasks 1 & 2',mins:60,
tasks:[
 {id:'w1',label:'Task 1',title:'Academic Writing Task 1 — transport table',mins:20,
  prompt:'The table below shows the percentage of commuters using three forms of transport in a city in 2000 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
  table:[['Transport','2000','2025'],['Car','62%','48%'],['Bus','22%','27%'],['Bicycle','16%','25%']]},
 {id:'w2',label:'Task 2',title:'Academic Writing Task 2 — university fees',mins:40,
  prompt:'Some people believe that university education should be free for all students, funded by the government. Others argue that students should pay for their own studies because they benefit personally from their degrees.\n\nDiscuss both views and give your own opinion.\n\nWrite at least 250 words.'}
]},
'S11-1':{type:'speaking',title:'Speaking — Academic Practice (Parts 1–3)',mins:15,
 parts:[
  {label:'Part 1',title:'Introduction and interview',prepSec:0,answerSec:300,questions:['Do you work or are you a student?','What do you enjoy most about your work or studies?','How do you usually organise your day?','Do you prefer studying alone or with other people?']},
  {label:'Part 2',title:'Individual long turn',prepSec:60,answerSec:120,cue:'Describe a place you would like to visit again. You should say where it is, when you first went there, what you did there, and explain why you would like to return.',questions:['Where is the place?','When did you first visit it?','What did you do there?','Why would you like to return?']},
  {label:'Part 3',title:'Discussion',prepSec:0,answerSec:300,questions:['Why do some people prefer travelling to familiar places?','How can tourism benefit local communities?','What responsibilities do visitors have when they travel?','Do you think international travel will change in the future?']}
 ]}
};

const FE_TESTS={
'R-11-1':{name:'Express Academic Demo — Reading (3 Parts · 40 Questions)',skill:'Reading',mins:60,secs:['R11-1']},
'L-11-1':{name:'Express Academic Demo — Listening',skill:'Listening',mins:15,secs:['L11-1']},
'W-11-1':{name:'Express Academic Demo — Writing Task 1 & 2',skill:'Writing',mins:60,secs:['W11-1']},
'S-11-1':{name:'Express Academic Demo — Speaking Parts 1–3',skill:'Speaking',mins:15,secs:['S11-1']},
'F-11-1':{name:'Express Academic Demo Suite — Reading, Listening & Writing',skill:'Full',mins:135,secs:['R11-1','L11-1','W11-1']}};

/* Locked original practice placeholders — no General Training cards or assets. */
const FE_SOON=[];
[12,13,14].forEach(set=>[1,2].forEach(t=>['Full','Listening','Reading','Writing','Speaking'].forEach(sk=>{
  FE_SOON.push({id:`X-${set}-${t}-${sk}`,name:`Express Academic ${set} — ${sk} Test ${t}`,skill:sk});
})));
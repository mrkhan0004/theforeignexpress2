/* ============================================================
   THE FOREIGN EXPRESS — Test Content (original mock sets)
   NOTE: Content below is ORIGINAL (Express-authored), written in
   authentic IELTS style. Replace/license real papers in production.
============================================================ */
const FE_SECTIONS={
'R11-1':{type:'reading',title:'Reading — The Rise of Urban Rooftop Gardens',mins:30,
passage:`<p><b>Section A.</b> Rooftop farming was once dismissed as a hobby for idealists with too much time and too little soil. Today it has become a serious industry. In Paris, the world's largest urban farm spreads across 14,000 square metres of a building's roof and supplies fruit and vegetables directly to local residents. In Cairo, rooftop gardens have become a source of income for hundreds of families who sell herbs and salads to neighbourhood restaurants.</p>
<p><b>Section B.</b> The benefits extend well beyond fresh food. A green roof acts as a natural air conditioner, cutting a building's cooling costs by as much as 30 per cent. It absorbs rainwater that would otherwise overwhelm city drains during storms, and it offers a habitat for insects and birds whose natural spaces are shrinking year by year.</p>
<p><b>Section C.</b> City governments have started to take notice. Toronto became the first city in North America to make green roofs compulsory for new buildings above a certain size, and France now requires commercial rooftops to host either plants or solar panels. Property values, several studies suggest, rise noticeably when buildings carry living roofs.</p>
<p><b>Section D.</b> Critics warn of practical limits. Not every roof can bear the weight of deep soil, and installation remains expensive. Irrigation systems must be maintained, and during hot summers plants die without constant attention. Yet as climate pressures intensify, most urban planners now argue that the question is no longer whether cities should green their roofs, but how quickly they can afford to do it.</p>`,
questions:[
 {t:'tf',q:'1. Rooftop farming was initially regarded as an impractical activity.',a:0,why:'Section A: "once dismissed as a hobby for idealists" = impractical → True.',hint:'Look at the very first sentence of Section A.'},
 {t:'tf',q:'2. The Paris farm sells its produce only to restaurants.',a:1,why:'Section A says it supplies "directly to local residents", not only restaurants → False.',hint:'Check who receives the fruit and vegetables in Section A.'},
 {t:'tf',q:'3. Green roofs can reduce the cost of keeping buildings cool.',a:0,why:'Section B: "cutting a building\'s cooling costs by as much as 30 per cent" → True.',hint:'Section B mentions a percentage related to cooling.'},
 {t:'tf',q:'4. Toronto requires green roofs on all new buildings regardless of size.',a:1,why:'Section C says "above a certain size", not all buildings → False.',hint:'Read the Toronto sentence carefully in Section C.'},
 {t:'mcq',q:'5. According to the passage, green roofs help city drainage systems by…',opts:['absorbing rainwater','heating water','filtering air','lowering rents'],a:0,why:'Section B: "It absorbs rainwater that would otherwise overwhelm city drains".',hint:'Which problem during storms is mentioned in Section B?'},
 {t:'mcq',q:'6. Which country requires commercial rooftops to host plants or solar panels?',opts:['Canada','France','Egypt','Japan'],a:1,why:'Section C: "France now requires commercial rooftops to host either plants or solar panels".',hint:'Two countries are named in Section C — which one has the commercial rule?'},
 {t:'mcq',q:'7. What concern do critics raise?',opts:['Green roofs lower property values','Some roofs cannot support the weight of soil','Plants attract destructive insects','Solar panels are more attractive'],a:1,why:'Section D: "Not every roof can bear the weight of deep soil".',hint:'Read Section D — what physical limitation is mentioned?'},
 {t:'fib',q:'8. How many square metres does the Paris urban farm cover?',accept:['14000','14,000'],a:'14000',why:'Section A: "14,000 square metres".',hint:'A number appears in Section A.'},
 {t:'fib',q:'9. Green roofs provide a habitat for insects and ______. (ONE WORD)',accept:['birds'],a:'birds',why:'Section B: "a habitat for insects and birds".',hint:'Which animals are mentioned along with insects?'},
 {t:'fib',q:'10. According to studies, what rises when buildings have living roofs? (ONE OR TWO WORDS)',accept:['property values','values','property value'],a:'property values',why:'Section C: "Property values … rise noticeably".',hint:'Something financial is mentioned at the end of Section C.'}]},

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
'R-11-1':{name:'Express Academic Demo — Reading',skill:'Reading',mins:30,secs:['R11-1']},
'L-11-1':{name:'Express Academic Demo — Listening',skill:'Listening',mins:15,secs:['L11-1']},
'W-11-1':{name:'Express Academic Demo — Writing Task 1 & 2',skill:'Writing',mins:60,secs:['W11-1']},
'S-11-1':{name:'Express Academic Demo — Speaking Parts 1–3',skill:'Speaking',mins:15,secs:['S11-1']},
'F-11-1':{name:'Express Academic Demo Suite — Reading, Listening & Writing',skill:'Full',mins:105,secs:['R11-1','L11-1','W11-1']}};

/* Locked original practice placeholders — no General Training cards or assets. */
const FE_SOON=[];
[12,13,14].forEach(set=>[1,2].forEach(t=>['Full','Listening','Reading','Writing','Speaking'].forEach(sk=>{
  FE_SOON.push({id:`X-${set}-${t}-${sk}`,name:`Express Academic ${set} — ${sk} Test ${t}`,skill:sk});
})));
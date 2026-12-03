// IELTS Academic Writing & Speaking. Data grafik bersifat ilustratif (fiktif) untuk latihan.
// Grafik: type line | bar | pie | table | process
export const IELTS_W1 = [
  {
    id: "w101", chart: { type: "line", title: "Percentage of adults who smoke, 2000–2020", unit: "%", labels: ["2000", "2005", "2010", "2015", "2020"], series: [{ name: "Country A", values: [42, 39, 35, 31, 27] }, { name: "Country B", values: [30, 29, 27, 24, 20] }, { name: "Country C", values: [18, 21, 23, 22, 19] }] },
    prompt: "The line graph shows the percentage of adults who smoked in three countries between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The line graph compares the proportion of adult smokers in three countries over a twenty-year period from 2000 to 2020.

Overall, smoking rates fell in Countries A and B, with the most dramatic decline in Country A, whereas the figure for Country C rose before returning to roughly its original level. Despite these changes, Country A consistently had the highest rate.

In 2000, 42% of adults in Country A smoked, compared with 30% in Country B and just 18% in Country C. Over the following two decades, the rate in Country A dropped steadily by around four percentage points every five years, reaching 27% in 2020. Country B showed a similar but slower downward trend, falling only slightly to 27% by 2010 before declining more sharply to 20% at the end of the period.

Country C followed a different pattern. Its smoking rate climbed to a peak of 23% in 2010, then decreased gradually to 19% in 2020. As a result, the gap between the three countries narrowed considerably, from 24 percentage points in 2000 to only 8 in 2020.`,
  },
  {
    id: "w102", chart: { type: "bar", title: "Average hours per week spent on three activities, by age group", unit: "hours", labels: ["16–24", "25–44", "45–64", "65+"], series: [{ name: "Exercise", values: [6, 4, 3, 4] }, { name: "Social media", values: [21, 12, 7, 3] }, { name: "Reading", values: [3, 3, 5, 8] }] },
    prompt: "The bar chart shows the average number of hours per week that people in four age groups spent on exercise, social media and reading. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The bar chart illustrates how many hours per week people of different ages spent on exercise, social media and reading.

Overall, time spent on social media decreased markedly with age, while reading showed the opposite trend. Exercise remained relatively low and stable across all groups, although the youngest people exercised the most.

The most striking feature is the amount of time young people spent on social media. Those aged 16 to 24 used it for 21 hours a week, almost double the figure for 25- to 44-year-olds (12 hours). The number fell further to 7 hours among 45- to 64-year-olds and to just 3 hours for people over 65.

Reading, by contrast, became more popular with age. The two youngest groups each read for only 3 hours a week, but this rose to 5 hours for middle-aged people and peaked at 8 hours among the oldest group, making it their most time-consuming activity of the three.

As for exercise, the youngest group spent 6 hours a week on physical activity, compared with 3 to 4 hours for the other age groups.`,
  },
  {
    id: "w103", chart: { type: "pie", title: "Household spending in Country D", unit: "%", labels: ["Food", "Housing", "Transport", "Health", "Other"], series: [{ name: "1990", values: [45, 20, 10, 5, 20] }, { name: "2020", values: [28, 30, 15, 9, 18] }] },
    prompt: "The pie charts show how average household spending in Country D was divided in 1990 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The two pie charts compare the proportions of household expenditure allocated to five categories in Country D in 1990 and 2020.

Overall, the share of spending on food fell substantially over the thirty years, while housing became the largest expense. Spending on transport and health also increased.

In 1990, food accounted for the largest portion of household budgets at 45%, more than twice the share spent on housing (20%). By 2020, however, the proportion spent on food had dropped to 28%, and housing had risen to 30%, overtaking food as the main category of expenditure.

The remaining categories were much smaller. Transport rose from 10% to 15%, and health spending almost doubled from 5% to 9%, although it remained the smallest category in both years. The share classified as "other" changed little, falling only slightly from 20% to 18%.

These changes suggest that, while families in Country D spent proportionally less on basic food, the costs of accommodation, travel and health care became more significant.`,
  },
  {
    id: "w104", chart: { type: "table", title: "Measles vaccination coverage among children (%)", unit: "%", labels: ["Region", "2005", "2015", "2025"], rows: [["North", "62", "78", "91"], ["South", "85", "88", "86"], ["East", "48", "70", "83"], ["West", "90", "93", "95"], ["Central", "71", "69", "80"]] },
    prompt: "The table shows the percentage of children vaccinated against measles in five regions of a country in 2005, 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The table shows the proportion of children who received the measles vaccine in five regions in 2005, 2015 and 2025.

Overall, coverage improved in most regions, and the differences between them became much smaller. The West had the highest rate throughout, while the East made the most progress.

In 2005, coverage varied widely, from 90% in the West to only 48% in the East. Over the next twenty years, the East's rate rose dramatically, by 35 percentage points, to reach 83%. The North also saw a significant increase, from 62% to 91%, overtaking the South by 2025.

The other regions showed less change. The West's already high coverage rose gradually to 95%. In contrast, the South's figure remained relatively stable, peaking at 88% in 2015 before dipping to 86%. The Central region was the only one to record a fall between 2005 and 2015, from 71% to 69%, although it recovered to 80% by 2025.

By the end of the period, all five regions had achieved coverage of at least 80%.`,
  },
  {
    id: "w105", chart: { type: "process", title: "How drinking water is treated", steps: ["Collection from reservoir", "Screening: large debris removed", "Coagulation: chemicals added", "Sedimentation: particles settle", "Filtration through sand and gravel", "Disinfection with chlorine", "Storage in covered tanks", "Distribution to homes"] },
    prompt: "The diagram shows the process by which drinking water is treated before it reaches homes. Summarise the information by selecting and reporting the main features.",
    sample: `The diagram illustrates the stages involved in treating water so that it is safe to drink.

Overall, the process consists of eight steps, beginning with the collection of water from a reservoir and ending with its distribution to households. The water is cleaned both physically and chemically along the way.

First, water is taken from a reservoir and passed through screens, which remove large debris such as leaves and plastic. Chemicals are then added in a stage called coagulation, causing small particles to stick together. These larger particles are heavy enough to sink to the bottom during sedimentation, after which the clearer water above is moved on.

Next, the water is filtered through layers of sand and gravel to remove any remaining fine particles. It is then disinfected with chlorine to kill bacteria and other harmful micro-organisms.

Finally, the treated water is stored in covered tanks to prevent contamination, before being distributed through pipes to homes.`,
  },
  {
    id: "w106", chart: { type: "bar", title: "Doctors per 10,000 people in five regions", unit: "doctors", labels: ["Region P", "Region Q", "Region R", "Region S", "Region T"], series: [{ name: "2005", values: [8, 15, 4, 11, 6] }, { name: "2025", values: [14, 18, 9, 10, 13] }] },
    prompt: "The bar chart shows the number of doctors per 10,000 people in five regions in 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The bar chart compares the number of doctors for every 10,000 people in five regions in 2005 and 2025.

Overall, the availability of doctors improved in four of the five regions, with Region Q having the most doctors in both years. Region S was the only area where the figure declined.

In 2005, Region Q had 15 doctors per 10,000 people, followed by Region S with 11. The remaining regions had far fewer, with Region R recording the lowest figure of just 4.

By 2025, the picture had changed considerably. The number of doctors in Region T more than doubled, from 6 to 13, and Region R also saw a significant rise to 9, although it remained the region with the fewest doctors. Region P increased from 8 to 14, overtaking Region S, whose figure fell slightly to 10. Region Q continued to lead, rising modestly to 18.

As a result, the gap between the best- and worst-served regions narrowed from 11 to 9 doctors per 10,000 people.`,
  },
  {
    id: "w107", chart: { type: "line", title: "Monthly visitors to a national park (thousands)", unit: "thousand", labels: ["Jan", "Mar", "May", "Jul", "Sep", "Nov"], series: [{ name: "2015", values: [12, 18, 30, 45, 28, 10] }, { name: "2025", values: [20, 25, 38, 41, 36, 22] }] },
    prompt: "The line graph shows the number of visitors to a national park in different months of 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The line graph compares the number of people who visited a national park at different times of the year in 2015 and 2025.

Overall, visitor numbers were higher in 2025 for most of the year, and the seasonal pattern became less extreme. In both years, the park was busiest in July.

In 2015, the number of visitors rose sharply from 12,000 in January to a peak of 45,000 in July, before falling steeply to just 10,000 in November. This shows a strong concentration of visitors in the summer months.

In 2025, the pattern was much more even. Visitor numbers started at 20,000 in January, climbed to 41,000 in July, which was slightly lower than the peak in 2015, and then declined more gradually to 22,000 in November. In September, for example, 36,000 people visited, compared with 28,000 ten years earlier.

In summary, while total visitor numbers grew, the park became less dependent on the summer peak.`,
  },
  {
    id: "w108", chart: { type: "bar", title: "Main causes of death in Country E (% of all deaths)", unit: "%", labels: ["Infectious", "Heart disease", "Cancer", "Injuries", "Other"], series: [{ name: "1980", values: [40, 18, 10, 12, 20] }, { name: "2020", values: [12, 31, 19, 9, 29] }] },
    prompt: "The bar chart shows the main causes of death in Country E as a percentage of all deaths in 1980 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The bar chart illustrates the proportion of deaths attributed to five causes in Country E in 1980 and 2020.

Overall, there was a major shift from infectious diseases to non-communicable diseases over the forty years. Infectious diseases were the leading cause of death in 1980, but heart disease had taken this position by 2020.

In 1980, infectious diseases accounted for 40% of all deaths, more than twice the share of heart disease (18%). By 2020, however, the figure for infectious diseases had fallen dramatically to 12%, while heart disease had risen to 31%, making it the single largest cause.

Cancer followed a similar upward trend, almost doubling from 10% to 19%. In contrast, the proportion of deaths caused by injuries decreased slightly from 12% to 9%. The category labelled "other" grew from 20% to 29%.

These figures reflect what is often called an epidemiological transition, as control of infections improved and chronic diseases became more common.`,
  },
];

// Task 2: sample = jawaban model lengkap; outline = kerangka band 7+ untuk dikembangkan sendiri.
export const IELTS_W2 = [
  {
    id: "w201", kind: "Opinion (agree/disagree)",
    prompt: "Some people believe that governments should spend more money on preventing illness than on treating people who are already ill. To what extent do you agree or disagree?",
    sample: `It is often argued that public health budgets should prioritise prevention over treatment. While I agree that prevention deserves far more investment than it currently receives, I believe it would be wrong to reduce funding for treatment, as both are essential parts of a fair health system.

There are strong reasons to increase spending on prevention. Many of the most common causes of death today, such as heart disease, diabetes and some cancers, are closely linked to lifestyle factors like smoking, poor diet and lack of exercise. Programmes that discourage smoking or make healthy food more affordable can prevent thousands of cases of disease at a fraction of the cost of treating them. Vaccination is another clear example: immunising a child against measles costs very little compared with hospital care for a child who becomes seriously ill. In the long run, therefore, prevention saves money and lives.

However, prevention cannot replace treatment. No matter how effective public health campaigns are, people will still have accidents, develop genetic conditions or fall ill for reasons beyond their control. A government that neglected hospitals in favour of prevention would be abandoning these patients, which would be both unethical and politically unacceptable. Furthermore, the benefits of prevention often take decades to appear, whereas the need for treatment is immediate.

In conclusion, I agree that governments should spend more on preventing illness, because it is cost-effective and reduces suffering. Nevertheless, this additional investment should not come at the expense of treatment. The ideal approach is to increase the overall health budget so that both prevention and care receive the resources they need.`,
  },
  {
    id: "w202", kind: "Discussion (both views + opinion)",
    prompt: "Some people think that the best way to reduce traffic accidents is to increase the minimum legal age for driving. Others believe that better driver training is more effective. Discuss both views and give your own opinion.",
    sample: `Road accidents kill and injure large numbers of young people every year, and there is disagreement about how best to address this problem. Some argue that the minimum driving age should be raised, while others favour improving driver education. In my view, better training is the more effective long-term solution, although age restrictions can play a supporting role.

Those who support raising the driving age point out that young drivers are involved in a disproportionate number of crashes. Research suggests that the part of the brain responsible for judging risk continues to develop into the mid-twenties, which may explain why teenagers are more likely to speed or take dangerous risks. Delaying the age at which people can drive would, in theory, keep the most risk-prone drivers off the roads.

On the other hand, many experts believe the problem is inexperience rather than age itself. A new driver of thirty is also more likely to have an accident than an experienced one. Comprehensive training, including practice in difficult conditions such as night-time and heavy rain, and education about the dangers of using a phone while driving, could make all new drivers safer. In addition, raising the driving age could cause hardship in rural areas where public transport is limited and young people depend on cars to reach school or work.

Personally, I believe that improving driver training, combined with a graduated licence system that restricts new drivers from carrying passengers or driving late at night for their first year, would be more effective than simply increasing the age limit. This approach addresses the real cause of accidents while still allowing young people independence.`,
  },
  {
    id: "w203", kind: "Problem & solution",
    prompt: "In many countries, the number of people who are overweight is increasing rapidly. What are the causes of this problem, and what measures could be taken to solve it?",
    sample: `Rising obesity rates have become a serious public health concern in both developed and developing nations. This essay will examine the main causes of this trend and suggest measures that governments and individuals could take to address it.

The first major cause is a change in diet. Processed foods and sugary drinks are now cheap, widely available and heavily advertised, particularly to children. These products are high in calories but low in nutrients, so people can consume far more energy than they need without feeling full. The second cause is a decline in physical activity. Many jobs are now office-based, people travel by car or motorbike rather than walking, and leisure time is increasingly spent in front of screens. Together, these changes mean that many people take in more energy than they use.

Several measures could help to reverse this trend. Governments could introduce taxes on sugary drinks and use the revenue to subsidise fruit and vegetables, making healthy choices more affordable. Restrictions on advertising unhealthy food to children, together with clear warning labels on packaging, would also help consumers make informed decisions. In addition, urban planning has a role: building safe pavements, cycle lanes and parks encourages people to be active as part of their daily routine. Schools are another important setting, since providing nutritious meals and daily physical education can establish healthy habits early in life.

In conclusion, obesity is caused mainly by unhealthy diets and sedentary lifestyles, which are themselves shaped by economic and environmental factors. Tackling the problem therefore requires coordinated action, including fiscal policies, regulation and investment in healthy environments, rather than relying solely on individual willpower.`,
  },
  {
    id: "w204", kind: "Advantages & disadvantages",
    prompt: "More and more people are using online consultations with doctors instead of visiting a clinic. Do the advantages of this development outweigh the disadvantages?",
    sample: `Online medical consultations have grown rapidly in recent years, especially since the pandemic. Although this trend has some drawbacks, I believe its advantages outweigh them, provided that it is used appropriately.

The main advantage of online consultations is convenience and access. Patients no longer need to travel long distances, take time off work or wait for hours in crowded clinics. This is particularly important for people living in remote areas, where the nearest specialist may be several hours away, and for those with mobility problems. Online services can also reduce the spread of infectious diseases, since patients with minor illnesses do not need to sit in waiting rooms with vulnerable people. Furthermore, follow-up appointments for chronic conditions, such as reviewing blood pressure readings, can often be carried out effectively by video.

Nevertheless, there are clear disadvantages. A doctor cannot physically examine a patient online, which may lead to incorrect diagnoses or delays in identifying serious conditions. There are also concerns about privacy and data security, as medical information transmitted over the internet could be hacked. In addition, older people and those on low incomes may lack the devices or digital skills needed to use these services, so they risk being left behind.

On balance, I believe the benefits are greater, because these problems can be managed. Online consultations should be used for suitable cases, such as minor illnesses and routine follow-ups, while patients who need examinations are referred to clinics. If governments also invest in digital literacy and secure systems, online healthcare can make medical services more accessible for everyone.`,
  },
  {
    id: "w205", kind: "Two-part question",
    prompt: "Many young people today are suffering from stress and anxiety. Why is this the case? What can be done to improve their mental health?",
    sample: `Mental health problems among young people appear to be increasing in many parts of the world. This essay will discuss some of the reasons for this and propose ways in which families, schools and governments can help.

One important reason is academic and economic pressure. Competition for university places and well-paid jobs has intensified, and many students feel that their future depends entirely on exam results. Long hours of study, combined with high expectations from parents, can leave little time for rest or hobbies. Another factor is social media. Although it allows young people to stay connected, it also exposes them to constant comparison with others' apparently perfect lives, as well as to online bullying. Excessive screen use late at night can also disrupt sleep, which is closely linked to emotional wellbeing.

Several steps could improve the situation. Schools could include mental health education in the curriculum, teaching students how to recognise signs of stress and where to find help. Providing trained counsellors in every school would ensure that support is available early, before problems become severe. Families also play a key role: parents who talk openly about feelings and set realistic expectations can reduce pressure on their children. At the national level, governments should make mental health services affordable and reduce the stigma that discourages many young people from seeking help.

In conclusion, the rise in stress and anxiety among young people is largely caused by academic pressure and the effects of social media. Addressing it requires a combination of education, accessible professional support and changes in attitudes at home and in society.`,
  },
  {
    id: "w206", kind: "Opinion (agree/disagree)",
    prompt: "University education should be free for all students. To what extent do you agree or disagree?",
    sample: `Whether university education should be free is a subject of intense debate. Although I recognise the arguments in favour, I disagree that it should be free for everyone, and I believe a system of targeted support is fairer and more sustainable.

Supporters of free higher education argue that it promotes equal opportunity. When fees are high, talented students from poor families may be unable to attend university, which wastes their potential and reinforces inequality. Moreover, society as a whole benefits from a highly educated workforce, since graduates contribute to economic growth, innovation and public services such as health care. From this perspective, education is a public good that should be funded by the state.

However, making university completely free has significant drawbacks. Higher education is expensive, and paying for it entirely through taxes means that people who never attend university, many of whom earn less than graduates, subsidise those who will later enjoy higher incomes. In addition, when funding is limited, free tuition may lead to overcrowded classes and lower quality, or force governments to restrict the number of places available.

In my opinion, a better approach is to combine moderate fees with generous scholarships and income-contingent loans. Students from low-income families would receive grants covering both tuition and living costs, while others would repay loans only once they earn above a certain salary. Scholarships such as Indonesia's LPDP show how public funds can be directed towards capable students who need support.

In conclusion, while access to university should not depend on family wealth, I believe free education for all is not the most effective way to achieve this goal.`,
  },
  { id: "w207", kind: "Opinion (agree/disagree)", prompt: "The best way to improve public health is to increase the number of sports facilities. To what extent do you agree or disagree?", outline: "Posisi: tidak sepenuhnya setuju.\nP1 (setuju sebagian): fasilitas olahraga mendorong aktivitas fisik → menekan obesitas & PTM; contoh taman kota/car free day.\nP2 (keberatan): fasilitas sering dipakai orang yang sudah aktif; faktor lain lebih besar — pola makan, rokok, sanitasi, akses layanan primer.\nP3 (alternatif): kebijakan gabungan — pajak gula, kawasan tanpa rokok, sekolah sehat, tata kota ramah pejalan kaki.\nKesimpulan: fasilitas olahraga berguna tetapi bukan cara terbaik; perlu strategi multisektor." },
  { id: "w208", kind: "Discussion (both views + opinion)", prompt: "Some people believe that unhealthy foods should be banned in schools, while others think children should learn to make their own choices. Discuss both views and give your opinion.", outline: "Pendahuluan: parafrase + opini (larangan di sekolah + edukasi gizi).\nView 1 (larangan): anak belum matang mengambil keputusan; sekolah tempat pembentukan kebiasaan; menekan obesitas anak.\nView 2 (kebebasan): belajar memilih penting untuk hidup dewasa; larangan bisa memicu anak membeli di luar gerbang.\nOpini: batasi makanan tidak sehat di kantin + kurikulum gizi + libatkan orang tua.\nKesimpulan." },
  { id: "w209", kind: "Problem & solution", prompt: "In many cities, air pollution has reached dangerous levels. What problems does this cause, and what solutions can you suggest?", outline: "Masalah: penyakit pernapasan (ISPA, asma), kardiovaskular, kematian dini; produktivitas turun; beban biaya kesehatan.\nSolusi pemerintah: transportasi publik, standar emisi kendaraan & industri, uji emisi, energi terbarukan, ruang hijau.\nSolusi individu: kurangi kendaraan pribadi, masker saat polusi tinggi, pantau indeks kualitas udara.\nContoh: hari bebas kendaraan, zona emisi rendah.\nKesimpulan: perlu kebijakan tegas + perubahan perilaku." },
  { id: "w210", kind: "Advantages & disadvantages", prompt: "An increasing number of students choose to study abroad. Do the advantages of this outweigh the disadvantages?", outline: "Opini: kelebihan lebih besar.\nKelebihan: kualitas pendidikan & riset, kemampuan bahasa, jejaring internasional, kemandirian, transfer pengetahuan saat kembali (contoh alumni beasiswa).\nKekurangan: biaya tinggi, culture shock & kesepian, brain drain.\nMitigasi: beasiswa dengan kewajiban kembali (LPDP), dukungan kampus untuk mahasiswa internasional.\nKesimpulan." },
  { id: "w211", kind: "Two-part question", prompt: "In some countries, people are living longer than ever before. What problems does this cause for individuals and society? How can these problems be solved?", outline: "Masalah: beban pensiun & layanan kesehatan, kekurangan tenaga kerja, penyakit kronis & demensia, kesepian lansia.\nSolusi: usia pensiun fleksibel, asuransi kesehatan & perawatan jangka panjang, layanan primer berbasis komunitas, gaya hidup sehat sejak muda, teknologi bantu.\nKesimpulan: harapan hidup panjang adalah keberhasilan; perlu persiapan sistem." },
  { id: "w212", kind: "Opinion (agree/disagree)", prompt: "Governments should make it illegal for people to smoke in all public places. To what extent do you agree or disagree?", outline: "Posisi: sangat setuju.\nArgumen 1: melindungi perokok pasif (anak, pekerja).\nArgumen 2: mengubah norma sosial, membantu perokok berhenti, menekan inisiasi remaja.\nKontra: kebebasan pribadi & dampak ekonomi warung/kafe → bantahan: kesehatan publik > kebebasan merugikan orang lain; bukti bisnis tetap berjalan.\nKesimpulan + saran penegakan hukum." },
  { id: "w213", kind: "Discussion (both views + opinion)", prompt: "Some people say that the main environmental problem of our time is the loss of particular species of plants and animals. Others say that there are more important environmental problems. Discuss both views and give your opinion.", outline: "View 1: hilangnya keanekaragaman hayati mengganggu ekosistem, pangan, obat-obatan.\nView 2: perubahan iklim & polusi lebih mendesak dan juga penyebab kepunahan.\nOpini: perubahan iklim akar masalah; keduanya saling terkait (One Health).\nKesimpulan." },
  { id: "w214", kind: "Two-part question", prompt: "Nowadays many people work long hours and have little free time. Why is this happening? What effects does it have on individuals and families?", outline: "Sebab: biaya hidup, persaingan kerja, teknologi membuat kerja tanpa batas waktu, budaya lembur.\nDampak individu: stres, burnout, kurang tidur, penyakit.\nDampak keluarga: waktu bersama berkurang, pengasuhan anak terganggu.\nKesimpulan + saran singkat (hak untuk disconnect, kerja fleksibel)." },
  { id: "w215", kind: "Advantages & disadvantages", prompt: "Some countries are encouraging people to use artificial intelligence to diagnose diseases. Do the advantages of this development outweigh the disadvantages?", outline: "Kelebihan: cepat, akurat untuk citra (rontgen, retina), membantu daerah kekurangan dokter, skrining massal.\nKekurangan: bias data, kesalahan tanpa akuntabilitas jelas, privasi, ketergantungan berlebih.\nOpini: lebih banyak manfaat bila AI sebagai alat bantu dokter, dengan regulasi & validasi lokal.\nKesimpulan." },
  { id: "w216", kind: "Opinion (agree/disagree)", prompt: "Some people believe that it is the responsibility of individuals, not governments, to look after their own health. To what extent do you agree or disagree?", outline: "Posisi: tidak setuju — tanggung jawab bersama.\nArgumen individu: pilihan gaya hidup memang personal.\nArgumen pemerintah: determinan sosial (pendapatan, lingkungan, pendidikan) di luar kendali individu; air bersih, vaksin, regulasi makanan butuh negara.\nContoh: JKN, cukai rokok.\nKesimpulan." },
];

// Speaking Part 1: topik ringan (±4–5 menit, 30 detik per jawaban)
export const IELTS_P1 = [
  { id: "p101", topic: "Work or Study", questions: ["Do you work or are you a student?", "What do you like most about your studies or job?", "Is there anything you would like to change about it?", "Do you plan to continue studying in the future?"] },
  { id: "p102", topic: "Hometown", questions: ["Where is your hometown?", "What do you like about living there?", "Has your hometown changed much in recent years?", "Would you recommend it to tourists? Why?"] },
  { id: "p103", topic: "Health & Exercise", questions: ["How do you usually keep fit?", "Did you do much sport when you were a child?", "Do you think people in your country are healthier than in the past?", "What is one healthy habit you would like to start?"] },
  { id: "p104", topic: "Food", questions: ["What kind of food do you like to eat?", "Do you prefer eating at home or in restaurants?", "Is there any food you disliked as a child but like now?", "Do you think it is important to eat breakfast?"] },
  { id: "p105", topic: "Sleep", questions: ["How many hours do you usually sleep?", "Do you ever take a nap during the day?", "What do you do if you can't fall asleep?", "Do you think people sleep less nowadays than in the past?"] },
  { id: "p106", topic: "Mobile Phones", questions: ["How often do you use your mobile phone?", "What do you mainly use it for?", "Could you live without a phone for a week?", "Do you think children should have smartphones?"] },
  { id: "p107", topic: "Weather", questions: ["What's the weather like where you live?", "What is your favourite kind of weather?", "Does the weather affect your mood?", "Has the weather in your country changed in recent years?"] },
  { id: "p108", topic: "Reading", questions: ["Do you like reading?", "What kinds of books do you read?", "Do you prefer printed books or e-books?", "Did your parents read to you when you were young?"] },
  { id: "p109", topic: "Transport", questions: ["How do you usually travel to work or school?", "Is public transport good in your city?", "Do you prefer travelling by car or by train?", "What would make you use public transport more often?"] },
  { id: "p110", topic: "Friends", questions: ["Do you prefer having a few close friends or many friends?", "How often do you meet your friends?", "What do you usually do together?", "Is it easy to make new friends as an adult?"] },
  { id: "p111", topic: "Music", questions: ["What kind of music do you enjoy?", "Do you listen to music while studying?", "Have you ever learned to play an instrument?", "Is traditional music still popular in your country?"] },
  { id: "p112", topic: "Holidays", questions: ["What do you usually do during holidays?", "Do you prefer relaxing or active holidays?", "Where did you go on your last holiday?", "Would you like to travel abroad in the future?"] },
];

// Speaking Part 2 (cue card: 1 menit persiapan, bicara 1–2 menit) + Part 3 (diskusi lanjutan)
export const IELTS_P2 = [
  { id: "p201", card: "Describe a time when you helped someone who was ill.", bullets: ["who the person was", "what was wrong with them", "what you did to help"], explain: "and explain how you felt about helping them.", p3: ["Who should be responsible for caring for elderly people: families or the government?", "Why do some people choose to become nurses or doctors?", "How has health care in your country changed in the last twenty years?"] },
  { id: "p202", card: "Describe a healthy habit you have.", bullets: ["what the habit is", "when you started it", "how often you do it"], explain: "and explain why you think it is good for you.", p3: ["Why do many people find it hard to change unhealthy habits?", "Should governments tax unhealthy food and drinks?", "How can schools encourage children to live healthily?"] },
  { id: "p203", card: "Describe a teacher who influenced you.", bullets: ["who the teacher was", "what subject they taught", "what they were like"], explain: "and explain how they influenced you.", p3: ["What qualities make a good teacher?", "Will technology replace teachers in the future?", "Should teachers be paid more?"] },
  { id: "p204", card: "Describe a place in your city where people go to relax.", bullets: ["where it is", "what people do there", "how often you go there"], explain: "and explain why it is a good place to relax.", p3: ["Why are green spaces important in cities?", "Do people today have less free time than in the past?", "How could cities be designed to be healthier?"] },
  { id: "p205", card: "Describe a goal you hope to achieve in the future.", bullets: ["what the goal is", "why you chose it", "what you are doing to achieve it"], explain: "and explain how you will feel when you achieve it.", p3: ["Is it important for young people to set goals?", "Why do some people give up on their goals?", "Do you think success depends more on hard work or luck?"] },
  { id: "p206", card: "Describe a piece of technology you find useful.", bullets: ["what it is", "when you got it", "what you use it for"], explain: "and explain why it is useful to you.", p3: ["How has technology changed the way people communicate?", "Are there any disadvantages to relying on technology?", "How might technology change health care in the future?"] },
  { id: "p207", card: "Describe a time when you learned something new.", bullets: ["what you learned", "when and where you learned it", "who taught you"], explain: "and explain how you felt about learning it.", p3: ["Is it easier for children or adults to learn new skills?", "What are the advantages of online learning?", "Should people keep learning throughout their lives?"] },
  { id: "p208", card: "Describe a problem in your community that you would like to solve.", bullets: ["what the problem is", "who it affects", "why it exists"], explain: "and explain how you would solve it.", p3: ["Whose responsibility is it to solve local problems?", "How can ordinary citizens influence government decisions?", "Why do some people not get involved in their community?"] },
  { id: "p209", card: "Describe a book or article you read that taught you something important.", bullets: ["what it was", "when you read it", "what it was about"], explain: "and explain what you learned from it.", p3: ["Do people read less nowadays?", "How can parents encourage children to read?", "Is it important to read news every day?"] },
  { id: "p210", card: "Describe a journey you remember well.", bullets: ["where you went", "how you travelled", "who you went with"], explain: "and explain why you remember it.", p3: ["Why do people enjoy travelling?", "What are the effects of tourism on local communities?", "Should flying be more expensive to protect the environment?"] },
  { id: "p211", card: "Describe a person you admire who works in health or science.", bullets: ["who the person is", "what they do", "how you know about them"], explain: "and explain why you admire them.", p3: ["Why are scientists important to society?", "Should governments spend more on scientific research?", "How can young people be encouraged to study science?"] },
  { id: "p212", card: "Describe an occasion when you had to wait a long time.", bullets: ["when and where it was", "what you were waiting for", "what you did while waiting"], explain: "and explain how you felt.", p3: ["Are people today less patient than in the past?", "How could waiting times in hospitals be reduced?", "Is patience an important quality for success?"] },
  { id: "p213", card: "Describe a successful project you worked on in a team.", bullets: ["what the project was", "who was in the team", "what your role was"], explain: "and explain why it was successful.", p3: ["What makes a good team leader?", "Is it better to work alone or in a team?", "How do schools teach teamwork?"] },
  { id: "p214", card: "Describe a website or app you use to learn English.", bullets: ["what it is", "how you found it", "how often you use it"], explain: "and explain how it helps you.", p3: ["Why is English so widely learned around the world?", "Will translation apps make learning languages unnecessary?", "What is the best age to start learning a foreign language?"] },
  { id: "p215", card: "Describe a traditional festival in your country.", bullets: ["what the festival is", "when it takes place", "what people do"], explain: "and explain why it is important to people.", p3: ["Why is it important to preserve traditions?", "How has globalisation affected local cultures?", "Should young people be required to learn about their cultural heritage?"] },
  { id: "p216", card: "Describe a time you received good advice.", bullets: ["what the advice was", "who gave it to you", "why they gave it"], explain: "and explain how it helped you.", p3: ["Who do young people usually ask for advice?", "Is advice from the internet reliable?", "Why do some people refuse to take advice?"] },
];

// IELTS Listening (format 4 bagian, 40 soal di tes asli). Naskah orisinal untuk latihan.
// Jenis soal: gap = isian (NO MORE THAN TWO WORDS AND/OR A NUMBER), mcq = pilihan ganda A–C.
// Speaker: W (wanita), M (pria), P (dosen/pembicara), N (narator)
export const IELTS_LISTENING = [
  {
    id: "il01", part: 1, title: "Part 1 · Joining a Sports Centre",
    script: `W: Good morning, Riverside Sports Centre. How can I help you?
M: Hi, I'd like to become a member, please.
W: Certainly. Can I take your name?
M: Yes, it's Daniel Brandon. That's B-R-A-N-D-O-N.
W: Thank you. And your address?
M: Flat 4, 27 Harbour Road.
W: Is that Harbour with a U?
M: Yes, the British spelling.
W: Lovely. And a contact number?
M: It's 07745 219 386.
W: Great. Now, we have three types of membership. Off-peak is 28 pounds a month and lets you use the gym before 4 pm on weekdays. Standard is 39 pounds and covers the gym at any time. And Premium is 52 pounds, which includes the swimming pool and all classes.
M: I mainly want to swim, so I suppose it has to be Premium.
W: That's right. There's also a one-off joining fee of 15 pounds, but it's waived if you sign up for twelve months.
M: I'll do twelve months then.
W: Perfect. Before you can use the gym, you'll need an induction session with one of our trainers. That lasts about forty-five minutes. Are evenings good for you?
M: Actually, Saturday mornings are better.
W: We have a slot at 9.30 this Saturday.
M: That's fine.
W: Please bring a towel and a padlock for the lockers. Oh, and one more thing. To collect your membership card, you'll need to show some photo ID, such as a passport or driving licence.
M: No problem. Is there parking?
W: Yes, parking is free for members, but please register your car at reception.`,
    questions: [
      { k: "gap", q: "Name: Daniel ______", a: "Brandon", e: "Nama dieja B-R-A-N-D-O-N." },
      { k: "gap", q: "Address: Flat 4, 27 ______ Road", a: "Harbour", alts: ["Harbor"], e: "Ejaan British dengan U: Harbour." },
      { k: "gap", q: "Premium membership costs £______ per month", a: "52", alts: ["fifty two", "fifty-two"], e: "Off-peak 28, Standard 39, Premium 52." },
      { k: "gap", q: "Premium includes the gym, all classes and the ______", a: "swimming pool", alts: ["pool"], e: "'includes the swimming pool and all classes'." },
      { k: "gap", q: "The joining fee is free for a contract of ______ months", a: "12", alts: ["twelve"], e: "Biaya pendaftaran dihapus untuk 12 bulan." },
      { k: "gap", q: "Induction day: ______ morning", a: "Saturday", e: "Pria memilih Saturday mornings." },
      { k: "gap", q: "Bring a towel and a ______", a: "padlock", e: "'Please bring a towel and a padlock'." },
      { k: "gap", q: "To collect the card, show photo ______", a: "ID", alts: ["identification"], e: "photo ID, misalnya paspor." },
    ],
  },
  {
    id: "il02", part: 1, title: "Part 1 · Booking a Health Screening",
    script: `M: Good afternoon, Greenfield Community Clinic.
W: Hello. I saw a poster about free health screenings for staff at local businesses. I'd like to book a group session.
M: Of course. What's the name of your company?
W: Lotus Printing.
M: And how many employees would attend?
W: Twenty-three.
M: Fine. The screening includes blood pressure, blood sugar and a short eye test. We used to offer cholesterol tests too, but that's now only available by referral from a doctor.
W: I see. Which days are available?
M: We do group sessions on Tuesdays and Thursdays. The earliest Thursday we have is the 14th of March.
W: The 14th would be good.
M: Could the staff avoid eating for about eight hours before? That's for the blood sugar test. They can drink water, of course.
W: So no breakfast. I'll tell them. Where exactly is the clinic? I know it's on Mill Street.
M: Yes, we're opposite the library, next to a bakery.
W: And who should I list as the contact person?
M: That would be our nurse coordinator, Mrs Okafor. O-K-A-F-O-R.
W: Thanks. Will staff receive their results on the day?
M: Most results are given immediately, but a written report is sent by email within five working days.
W: Wonderful. Is there any cost at all?
M: The screening is free, but we ask each company to pay a small administration fee of 30 pounds.`,
    questions: [
      { k: "gap", q: "Company name: ______ Printing", a: "Lotus", e: "Nama perusahaan: Lotus Printing." },
      { k: "gap", q: "Number of staff attending: ______", a: "23", alts: ["twenty three", "twenty-three"], e: "Twenty-three employees." },
      { k: "mcq", q: "Which test is NO LONGER part of the free screening?", o: ["Eye test", "Cholesterol test", "Blood sugar test"], a: 1, e: "Kolesterol kini hanya lewat rujukan dokter." },
      { k: "gap", q: "Date of session: Thursday ______ March", a: "14th", alts: ["14", "the 14th", "fourteenth"], e: "Thursday the 14th of March." },
      { k: "gap", q: "Staff should not eat for ______ hours beforehand", a: "8", alts: ["eight"], e: "Puasa sekitar delapan jam." },
      { k: "gap", q: "The clinic is opposite the ______", a: "library", e: "'opposite the library, next to a bakery'." },
      { k: "gap", q: "Contact: Mrs ______ (nurse coordinator)", a: "Okafor", e: "Dieja O-K-A-F-O-R." },
      { k: "gap", q: "Written report sent within ______ working days", a: "5", alts: ["five"], e: "Laporan tertulis via email dalam lima hari kerja." },
    ],
  },
  {
    id: "il03", part: 2, title: "Part 2 · Welcome to Coastal Heritage Park",
    script: `N: You will hear a guide talking to visitors at a heritage park.
P: Good morning, everyone, and welcome to Coastal Heritage Park. Before you set off, let me give you a quick overview. The park was opened in 1998 on the site of an old fishing village, and most of the buildings you'll see are original, although the lighthouse was rebuilt after a storm in 2005.
P: If you look at your map, we're standing at the main gate in the south. Directly ahead of you is the Visitor Centre, where you can watch a short film about the village. The film runs every half hour and lasts twelve minutes.
P: To the east of the Visitor Centre is the Net Shed. This is where fishermen used to repair their nets, and today it's our hands-on area for children. Just beyond it, along the shore, you'll find the Smokehouse. Please note it's closed this week for repairs to the roof.
P: Heading north along the cliff path, you'll reach the lighthouse. There are 112 steps to the top, so it's not suitable for everyone, but the view is spectacular. For safety reasons, children under eight aren't allowed to climb.
P: On the western side of the park is the Harbour Café. It serves local seafood, and if you show your entry ticket, you'll get ten percent off. Next to the café is the gift shop, which closes half an hour before the park.
P: A few practical points. The park closes at 5.30 today. First-aid staff wear green jackets, and if you lose a child, the meeting point is the flagpole outside the Visitor Centre. Finally, we're running a guided walk about local birds at 2 o'clock, starting from the lighthouse. It's free, but places are limited, so please sign up at the information desk.`,
    questions: [
      { k: "mcq", q: "Which building in the park is NOT original?", o: ["The Net Shed", "The lighthouse", "The Smokehouse"], a: 1, e: "Mercusuar dibangun ulang setelah badai 2005." },
      { k: "gap", q: "The film in the Visitor Centre lasts ______ minutes", a: "12", alts: ["twelve"], e: "'lasts twelve minutes'." },
      { k: "mcq", q: "What is the Net Shed used for today?", o: ["Repairing fishing nets", "Activities for children", "Selling local crafts"], a: 1, e: "Kini menjadi area hands-on untuk anak-anak." },
      { k: "mcq", q: "Why is the Smokehouse closed?", o: ["The roof is being repaired", "It is only open at weekends", "It is too dangerous for visitors"], a: 0, e: "Ditutup minggu ini untuk perbaikan atap." },
      { k: "gap", q: "Number of steps to the top of the lighthouse: ______", a: "112", alts: ["one hundred and twelve", "one hundred twelve"], e: "112 anak tangga." },
      { k: "gap", q: "Discount at the café with a ticket: ______ percent", a: "10", alts: ["ten"], e: "Diskon sepuluh persen." },
      { k: "gap", q: "Lost children meeting point: the ______", a: "flagpole", alts: ["flag pole"], e: "Titik temu: tiang bendera di luar Visitor Centre." },
      { k: "gap", q: "The bird walk starts from the ______", a: "lighthouse", e: "'starting from the lighthouse' pukul 2." },
    ],
  },
  {
    id: "il04", part: 2, title: "Part 2 · Volunteer Briefing: Mobile Health Unit",
    script: `N: You will hear a coordinator briefing new volunteers at a mobile health unit.
W: Hello, and thank you all for volunteering with the Mobile Health Unit. I'm Sarah, the volunteer coordinator. Let me explain what you'll be doing.
W: Our unit is a converted bus that visits six villages each week. Our main services are checking children's growth, giving vaccinations and offering advice on nutrition to mothers. Volunteers don't give any medical treatment, of course. Your job is mainly registration and helping families find the right station.
W: Each visit begins with registration at the front of the bus. You'll record each child's name, age and the village they live in, using a tablet. Please remember that the tablets must never leave the bus, as they contain private health information.
W: After registration, families move to the weighing station, where a nurse measures height and weight. Then, if a child is due for a vaccine, they go to the back of the bus.
W: Now, about timing. The bus leaves the depot at 7 am sharp, so please arrive by 6.45. We usually return around 3 in the afternoon. Lunch is provided by the village we're visiting, which is a lovely tradition, but do bring your own water bottle, as it gets extremely hot.
W: Regarding clothing, wear comfortable shoes and the blue T-shirt we'll give you today, so families can recognize you. Please don't wear any jewellery.
W: Finally, the most common problem volunteers face is not the work itself but communicating with families who speak only the local language. So in your first week, we'll pair you with an experienced volunteer who can translate. Any questions? No? Then let's collect your T-shirts.`,
    questions: [
      { k: "gap", q: "The unit visits ______ villages each week", a: "6", alts: ["six"], e: "'visits six villages each week'." },
      { k: "mcq", q: "What is the volunteers' main role?", o: ["Giving vaccinations", "Registration and guiding families", "Measuring children's height"], a: 1, e: "Tugas utama: registrasi dan mengarahkan keluarga." },
      { k: "gap", q: "Information is recorded on a ______", a: "tablet", e: "Data dicatat di tablet." },
      { k: "mcq", q: "Why must the tablets stay on the bus?", o: ["They are expensive", "They contain private information", "They need to be charged"], a: 1, e: "Berisi data kesehatan pribadi." },
      { k: "gap", q: "Volunteers should arrive by ______ am", a: "6.45", alts: ["6:45", "645", "quarter to seven"], e: "Bus berangkat 7.00, datang paling lambat 6.45." },
      { k: "gap", q: "Volunteers must bring their own ______", a: "water bottle", alts: ["water"], e: "Makan siang disediakan, botol minum bawa sendiri." },
      { k: "gap", q: "Volunteers wear a ______ T-shirt", a: "blue", e: "Kaus biru agar dikenali keluarga." },
      { k: "mcq", q: "What is the most common difficulty for volunteers?", o: ["The heat", "The long hours", "Language barriers"], a: 2, e: "Komunikasi dengan keluarga yang hanya berbahasa lokal." },
    ],
  },
  {
    id: "il05", part: 3, title: "Part 3 · Planning a Research Project on Sleep",
    script: `N: You will hear two students, Maya and Tom, discussing a research project with their tutor.
P: So, Maya and Tom, how is your project on student sleep going?
W: Quite well, I think. We decided to focus on first-year students, because they've just moved away from home and their routines change a lot.
M: We originally wanted to compare first-years with final-year students, but that would have doubled the work.
P: Sensible. How are you collecting data?
W: We're using a sleep diary for two weeks. Students write down when they go to bed, when they wake up and how rested they feel.
M: We did consider using fitness trackers, which would be more accurate, but they're too expensive for a student project.
P: True. What about the diaries? Students can forget to fill them in.
W: That was our main worry. So we're sending a short reminder by text message every morning.
P: Good. And how many participants do you have?
M: We hoped for fifty, but so far only thirty-two have signed up.
P: That's still enough for a pilot study. What have you found so far?
W: Well, the most surprising thing is that the students who go to bed latest aren't the most tired. The most tired are the ones whose bedtime changes the most from night to night.
P: Interesting, so irregularity matters more than lateness.
M: Exactly. Although we need to be careful, because our sample is small.
P: Absolutely. For the presentation, I'd suggest a line graph showing bedtimes over the two weeks. And make sure you include a section on limitations.
W: We were planning to put that at the end.
P: That's fine. When are you presenting?
M: Next Wednesday.
P: Then send me your slides by Monday, please.`,
    questions: [
      { k: "mcq", q: "Why did the students choose first-year students?", o: ["They are easier to contact", "Their routines change a lot", "They sleep the least"], a: 1, e: "Baru pindah dari rumah sehingga rutinitas berubah." },
      { k: "mcq", q: "Why did they not use fitness trackers?", o: ["They are inaccurate", "Students dislike wearing them", "They cost too much"], a: 2, e: "'too expensive for a student project'." },
      { k: "gap", q: "Data method: a ______ kept for two weeks", a: "sleep diary", alts: ["diary"], e: "Buku harian tidur (sleep diary)." },
      { k: "gap", q: "Participants receive a reminder by ______ every morning", a: "text message", alts: ["text", "sms"], e: "Pengingat via text message." },
      { k: "gap", q: "Number of participants so far: ______", a: "32", alts: ["thirty two", "thirty-two"], e: "Baru 32 dari target 50." },
      { k: "mcq", q: "What was the most surprising finding?", o: ["Late sleepers are the most tired", "Irregular bedtimes cause the most tiredness", "First-years sleep more than expected"], a: 1, e: "Ketidakteraturan jam tidur lebih berpengaruh." },
      { k: "gap", q: "The tutor suggests a ______ graph", a: "line", e: "'I'd suggest a line graph'." },
      { k: "gap", q: "Slides must be sent by ______", a: "Monday", e: "Kirim slide paling lambat Senin." },
    ],
  },
  {
    id: "il06", part: 3, title: "Part 3 · Seminar Prep: Urban Green Spaces",
    script: `N: You will hear two students, Aisha and Ben, preparing for a seminar on urban green spaces.
W: Ben, have you finished reading the article on parks and health?
M: Mostly. The main argument is that green spaces improve mental health more than physical health.
W: That's what I understood too. Though I thought the evidence for physical activity was weaker than they claimed.
M: Agreed. People living near parks don't necessarily exercise more. It's more about stress reduction.
W: What did you think of the study from Copenhagen they mentioned?
M: It was impressive because it followed nearly a million people over many years. But it only looked at childhood exposure to green space.
W: Right, so we can't say much about adults. Shall we divide the seminar? I could present the background and definitions.
M: Fine. I'll take the case studies. I was thinking of using the rooftop gardens in Singapore.
W: Good, but don't forget the cost. A lot of critics say rooftop gardens are only possible in wealthy cities.
M: Fair point. I'll add a slide on low-cost options, like community gardens on unused land.
W: And we need a discussion question at the end. How about asking whether developers should be required to include green space?
M: I like that. It's controversial, so people will have plenty to say.
W: Okay. One more thing: the handout. Should we print it or just share it online?
M: Online. The tutor said she wants to reduce paper this term.
W: Then I'll upload it to the course page on Thursday.`,
    questions: [
      { k: "mcq", q: "According to the article, green spaces mainly improve", o: ["mental health", "physical fitness", "air quality"], a: 0, e: "Argumen utama: kesehatan mental." },
      { k: "mcq", q: "What do the students think about the evidence for physical activity?", o: ["It is convincing", "It is weaker than claimed", "It was not discussed"], a: 1, e: "Aisha menganggap buktinya lebih lemah dari klaim." },
      { k: "mcq", q: "What is the limitation of the Copenhagen study?", o: ["The sample was too small", "It only looked at childhood exposure", "It did not last long enough"], a: 1, e: "Hanya meneliti paparan masa kanak-kanak." },
      { k: "gap", q: "Aisha will present the background and ______", a: "definitions", e: "'I could present the background and definitions'." },
      { k: "gap", q: "Ben's case study: rooftop gardens in ______", a: "Singapore", e: "Studi kasus taman atap Singapura." },
      { k: "gap", q: "Low-cost option: community gardens on ______ land", a: "unused", alts: ["empty", "vacant"], e: "'community gardens on unused land'." },
      { k: "mcq", q: "Why do they choose the final discussion question?", o: ["It is easy to answer", "It is controversial", "The tutor suggested it"], a: 1, e: "Kontroversial sehingga memancing diskusi." },
      { k: "gap", q: "The handout will be uploaded on ______", a: "Thursday", e: "Diunggah ke laman kuliah hari Kamis." },
    ],
  },
  {
    id: "il07", part: 4, title: "Part 4 · Lecture: The History of Handwashing in Hospitals",
    script: `N: You will hear a lecture on the history of handwashing in medicine.
P: Today I want to look at one of the simplest yet most important practices in medicine: handwashing. It may surprise you that for most of history, doctors did not wash their hands between patients.
P: Our story begins in Vienna in the 1840s with a Hungarian doctor named Ignaz Semmelweis. He worked in a hospital with two maternity wards. In the first ward, run by doctors and medical students, around ten percent of mothers died from a disease called childbed fever. In the second ward, run by midwives, the death rate was much lower.
P: Semmelweis noticed that the doctors often came straight from performing autopsies. He suspected that they carried what he called "cadaverous particles" on their hands. So he introduced a rule: everyone had to wash their hands in a chlorine solution before examining patients. Within months, the death rate in the first ward fell to around one percent.
P: You might expect him to have been celebrated. In fact, many senior doctors rejected his ideas. One reason was that the germ theory of disease had not yet been established, so there was no explanation of why handwashing worked. Another was that doctors were offended by the suggestion that they themselves were causing deaths.
P: It was only decades later, through the work of Louis Pasteur and Joseph Lister, that the scientific basis became clear. Lister, a surgeon in Glasgow, began using carbolic acid to clean wounds and instruments, and surgical infections dropped dramatically.
P: Today, hand hygiene is a cornerstone of infection control. The World Health Organization promotes "five moments" when health workers should clean their hands. Yet studies still show that compliance in many hospitals is below fifty percent. The barriers are often practical: busy staff, a lack of sinks, or skin irritation from frequent washing. Alcohol-based hand rub has helped, because it is faster than soap and water and can be placed right next to the bed.
P: The lesson from history is that evidence alone is not enough. Changing behavior requires convenience, leadership and constant reminders.`,
    questions: [
      { k: "gap", q: "Semmelweis worked in the city of ______", a: "Vienna", e: "Wina, 1840-an." },
      { k: "gap", q: "Death rate in the doctors' ward was about ______ percent", a: "10", alts: ["ten"], e: "Sekitar sepuluh persen ibu meninggal." },
      { k: "mcq", q: "Why did Semmelweis suspect the doctors?", o: ["They worked longer hours", "They came straight from autopsies", "They used dirty water"], a: 1, e: "Dokter datang langsung dari autopsi." },
      { k: "gap", q: "Hands were washed in a ______ solution", a: "chlorine", e: "Larutan klorin." },
      { k: "mcq", q: "One reason his ideas were rejected was that", o: ["germ theory did not yet exist", "chlorine was too expensive", "midwives disagreed with him"], a: 0, e: "Teori kuman belum mapan sehingga tak ada penjelasan." },
      { k: "gap", q: "Lister used ______ acid to clean wounds", a: "carbolic", e: "Asam karbolat (carbolic acid)." },
      { k: "gap", q: "Hand hygiene compliance in many hospitals is below ______ percent", a: "50", alts: ["fifty"], e: "Kepatuhan masih di bawah 50%." },
      { k: "mcq", q: "Why has alcohol-based hand rub helped?", o: ["It is cheaper than soap", "It is faster and can be kept by the bed", "It never irritates the skin"], a: 1, e: "Lebih cepat dan bisa ditaruh di samping tempat tidur." },
    ],
  },
  {
    id: "il08", part: 4, title: "Part 4 · Lecture: Fighting Dengue with Bacteria",
    script: `N: You will hear part of a lecture about a new method of controlling dengue fever.
P: Dengue fever infects hundreds of millions of people every year, mostly in tropical cities. It is spread by the Aedes aegypti mosquito. For decades, the main tools against dengue were insecticide spraying and removing standing water where mosquitoes breed. These methods help, but mosquitoes develop resistance to insecticides, and it's almost impossible to remove every container of water in a crowded city.
P: Today I'll describe a different approach that uses a natural bacterium called Wolbachia. Wolbachia lives inside many insect species, but not normally in Aedes aegypti. Scientists discovered that when this mosquito carries Wolbachia, the dengue virus has great difficulty multiplying inside it. As a result, the mosquito is far less able to pass the virus to people.
P: Importantly, this method does not aim to kill mosquitoes. Instead, researchers release mosquitoes carrying Wolbachia, which then breed with the local population. Because of the way the bacterium is passed from mother to offspring, after several months most of the local mosquitoes carry it. The effect is self-sustaining, so releases don't need to continue forever.
P: One of the most important trials took place in Yogyakarta, Indonesia. The city was divided into twenty-four areas. In half of them, Wolbachia mosquitoes were released; the other half served as a comparison. The results were striking: dengue cases were reduced by about seventy-seven percent in the treated areas, and hospital admissions for dengue fell even more.
P: Community acceptance was crucial. Before any releases, the team held meetings with residents, and families volunteered to keep small containers of mosquito eggs in their homes.
P: Of course, there are challenges. Producing large numbers of mosquitoes is costly, and scientists continue to monitor whether the virus could evolve to overcome the bacterium. But for now, Wolbachia offers a promising complement to traditional methods rather than a replacement for them.`,
    questions: [
      { k: "gap", q: "Dengue is spread by the ______ aegypti mosquito", a: "Aedes", e: "Nyamuk Aedes aegypti." },
      { k: "mcq", q: "What is one problem with traditional methods?", o: ["Mosquitoes become resistant to insecticides", "They harm other insects", "They are too slow to organize"], a: 0, e: "Nyamuk menjadi resisten terhadap insektisida." },
      { k: "gap", q: "Wolbachia is a natural ______", a: "bacterium", alts: ["bacteria"], e: "Wolbachia adalah bakteri alami." },
      { k: "mcq", q: "What is the aim of releasing Wolbachia mosquitoes?", o: ["To kill local mosquitoes", "To reduce the mosquitoes' ability to transmit dengue", "To make mosquitoes infertile"], a: 1, e: "Bukan membunuh nyamuk, tapi menekan kemampuan menularkan virus." },
      { k: "gap", q: "The Yogyakarta trial divided the city into ______ areas", a: "24", alts: ["twenty four", "twenty-four"], e: "Dua puluh empat area." },
      { k: "gap", q: "Dengue cases fell by about ______ percent", a: "77", alts: ["seventy seven", "seventy-seven"], e: "Turun sekitar 77%." },
      { k: "gap", q: "Families kept containers of mosquito ______ at home", a: "eggs", e: "Wadah kecil berisi telur nyamuk." },
      { k: "mcq", q: "The speaker's conclusion is that Wolbachia should", o: ["replace traditional methods", "be used alongside traditional methods", "only be used in Indonesia"], a: 1, e: "Pelengkap, bukan pengganti metode lama." },
    ],
  },
  {
    id: "il09", part: 1, title: "Part 1 · Renting a Student Room",
    script: `W: Hello, Eastgate Lettings, Priya speaking.
M: Hi. I'm calling about the room advertised near the university.
W: The one on Elm Close? It's still available. It's a single room in a shared house with three other students.
M: How much is the rent?
W: It's 410 pounds a month. That includes water and internet, but electricity is shared between the tenants.
M: Okay. Is there a deposit?
W: Yes, one month's rent, so 410 again. It's held by a government scheme, so it's protected.
M: Good. What's the room like?
W: It's on the top floor, quite bright, and it has a desk and a large wardrobe. The only thing is there's no washing machine in the house, but there's a launderette two minutes away.
M: That's fine. How far is it from campus?
W: About fifteen minutes on foot, or five by bike. There's a bike shed in the garden.
M: Great. Could I see it?
W: Of course. Would Friday afternoon suit you?
M: Friday's difficult. What about Saturday?
W: Saturday at 11 works. Can I have your name?
M: Kenji Watanabe. W-A-T-A-N-A-B-E.
W: And can you tell me what you're studying?
M: Nursing. I'm starting in September.
W: Lovely. Please bring a reference from a previous landlord or your college if you can.`,
    questions: [
      { k: "gap", q: "Street: ______ Close", a: "Elm", e: "Kamar di Elm Close." },
      { k: "gap", q: "Rent: £______ per month", a: "410", alts: ["four hundred and ten", "four hundred ten"], e: "410 pound per bulan." },
      { k: "gap", q: "Rent includes water and ______", a: "internet", alts: ["the internet", "wifi"], e: "Termasuk air dan internet; listrik dibagi." },
      { k: "mcq", q: "What does the house NOT have?", o: ["A bike shed", "A washing machine", "A desk in the room"], a: 1, e: "Tidak ada mesin cuci, ada launderette dekat." },
      { k: "gap", q: "Walking time to campus: ______ minutes", a: "15", alts: ["fifteen"], e: "Lima belas menit jalan kaki." },
      { k: "gap", q: "Viewing day: ______ at 11", a: "Saturday", e: "Jumat sulit, dipilih Sabtu pukul 11." },
      { k: "gap", q: "Name: Kenji ______", a: "Watanabe", e: "Dieja W-A-T-A-N-A-B-E." },
      { k: "gap", q: "Course: ______", a: "Nursing", e: "Kuliah keperawatan mulai September." },
    ],
  },
  {
    id: "il10", part: 4, title: "Part 4 · Lecture: Why Stunting Matters",
    script: `N: You will hear a lecture on childhood stunting.
P: In today's lecture, I'll discuss stunting, which is one of the most important indicators of child health in low- and middle-income countries. A child is considered stunted when their height is significantly below the average for their age, specifically more than two standard deviations below the international growth standard.
P: Stunting is not simply about being short. It reflects chronic undernutrition, usually during the first one thousand days of life, from conception to a child's second birthday. During this period, the brain and body develop extremely fast, and the damage caused by poor nutrition is largely irreversible.
P: The consequences are serious. Stunted children are more likely to fall ill, they tend to perform worse at school, and as adults they earn less on average. Economists estimate that stunting can reduce a country's economic output by several percent.
P: What causes it? Inadequate food is part of the story, but it's not the whole picture. Repeated infections, especially diarrhea, prevent children from absorbing nutrients. That's why clean water and sanitation are so important. In fact, some studies have found that ending open defecation in a community is associated with taller children, even without changes in diet. The mother's health matters too: a mother who is anemic or very young is more likely to have a baby with low birth weight.
P: So the solutions must be multisectoral. Health services can promote exclusive breastfeeding for six months and provide iron supplements for pregnant women. But agriculture, education and infrastructure all have a role. Indonesia, for example, has made stunting reduction a national priority and coordinates programs across many ministries, with village funds supporting local nutrition activities.
P: Finally, a word on measurement. Height must be measured accurately, which requires proper equipment and training. A measuring error of just one or two centimeters can change whether a child is classified as stunted.`,
    questions: [
      { k: "gap", q: "Stunted: height more than two standard ______ below the standard", a: "deviations", e: "Lebih dari dua simpangan baku (standard deviations)." },
      { k: "gap", q: "Critical period: the first ______ days of life", a: "1000", alts: ["one thousand", "thousand", "1,000"], e: "Seribu hari pertama kehidupan." },
      { k: "mcq", q: "Why is damage in this period serious?", o: ["It is largely irreversible", "It affects only height", "It is difficult to detect"], a: 0, e: "Kerusakannya sebagian besar tidak dapat dipulihkan." },
      { k: "mcq", q: "According to the lecture, stunted adults tend to", o: ["live in cities", "earn less", "have smaller families"], a: 1, e: "Saat dewasa rata-rata berpenghasilan lebih rendah." },
      { k: "gap", q: "Repeated infections, especially ______, prevent nutrient absorption", a: "diarrhea", alts: ["diarrhoea"], e: "Infeksi berulang terutama diare." },
      { k: "gap", q: "Recommended: exclusive breastfeeding for ______ months", a: "6", alts: ["six"], e: "ASI eksklusif enam bulan." },
      { k: "mcq", q: "What does the speaker say about Indonesia?", o: ["It relies only on the health ministry", "It coordinates programs across ministries", "It has eliminated stunting"], a: 1, e: "Program dikoordinasikan lintas kementerian, didukung dana desa." },
      { k: "gap", q: "A measuring error of one or two ______ can change the classification", a: "centimeters", alts: ["centimetres", "cm"], e: "Kesalahan 1–2 cm." },
    ],
  },
];

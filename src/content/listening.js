// Listening. Kode pembicara: W = wanita, M = pria, P = profesor pria, R = profesor wanita, N = narator.
// ITP Part A (dialog pendek): [id, skrip "W: ...|M: ...", pertanyaan, opsi, jawaban, penjelasan]
export const PART_A = [
  ["a01", "W: Are you going to the library tonight?|M: I'd go if I didn't have to work.", "What does the man mean?", ["He will go to the library tonight.", "He has to work, so he can't go.", "He works at the library.", "He doesn't like the library."], 1, "Kalimat pengandaian: 'I'd go if I didn't have to work' → kenyataannya ia harus bekerja."],
  ["a02", "M: This chemistry assignment is impossible.|W: Why don't you drop by Professor Lee's office hours?", "What does the woman suggest?", ["Dropping the course", "Visiting the professor for help", "Doing the assignment together", "Asking for an extension"], 1, "drop by = mampir; office hours = jam konsultasi."],
  ["a03", "W: I can't believe the test was postponed again.|M: Not again! I stayed up all night studying.", "What does the man imply?", ["He is happy about the delay.", "He is annoyed because he prepared for the test.", "He didn't study at all.", "He will take the test tomorrow."], 1, "'Not again!' menunjukkan kesal; ia sudah belajar semalaman."],
  ["a04", "M: Do you know where the biology lab is?|W: Beats me. I'm new here too.", "What does the woman mean?", ["The lab is nearby.", "She doesn't know where the lab is.", "She will show him the lab.", "The lab is closed."], 1, "Beats me = saya tidak tahu."],
  ["a05", "W: How was the concert last night?|M: I wish I had stayed home.", "What does the man mean?", ["He enjoyed the concert.", "He didn't enjoy the concert.", "He stayed home.", "He missed the concert."], 1, "Menyesal datang → konser tidak menyenangkan."],
  ["a06", "M: Could you lend me your notes from Monday's lecture?|W: Sure, but I'm afraid my handwriting is terrible.", "What does the woman imply?", ["She didn't attend the lecture.", "Her notes may be hard to read.", "She won't lend her notes.", "She typed her notes."], 1, "Tulisan tangannya jelek → sulit dibaca."],
  ["a07", "W: The bookstore is out of the textbook for our class.|M: You might try the library—they usually keep a copy on reserve.", "What does the man suggest?", ["Buying the book online", "Checking the library", "Sharing his book", "Dropping the class"], 1, "Saran mencoba perpustakaan."],
  ["a08", "M: Did you finish the reading for history?|W: I'm only halfway through, and it's due tomorrow.", "What does the woman mean?", ["She has finished the reading.", "She hasn't finished the reading yet.", "The reading is due next week.", "She didn't start the reading."], 1, "Baru setengah jalan."],
  ["a09", "W: I'm thinking about taking five classes next semester.|M: Are you sure you can handle that and your job?", "What does the man imply?", ["Five classes is a good idea.", "Five classes may be too much with her job.", "She should quit her job.", "He is taking five classes too."], 1, "Ia meragukan beban kerja tersebut."],
  ["a10", "M: The cafeteria food has really improved this year.|W: You can say that again!", "What does the woman mean?", ["She disagrees with the man.", "She agrees with the man.", "She didn't hear the man.", "She never eats in the cafeteria."], 1, "You can say that again = sangat setuju."],
  ["a11", "W: Excuse me, does this bus go downtown?|M: No, you'll need the number twelve. It stops right across the street.", "What will the woman probably do?", ["Wait for the same bus", "Cross the street to catch another bus", "Walk downtown", "Take a taxi"], 1, "Bus nomor 12 berhenti di seberang jalan."],
  ["a12", "M: I heard you got the scholarship!|W: Yes, and just in time. I was about to look for a second job.", "What does the woman imply?", ["She already has two jobs.", "The scholarship means she won't need another job.", "She didn't apply for the scholarship.", "She will start a second job soon."], 1, "Beasiswa datang tepat waktu sehingga tidak perlu kerja kedua."],
  ["a13", "W: Is it okay if I open the window?|M: Be my guest.", "What does the man mean?", ["She shouldn't open the window.", "She may open the window.", "He will open it himself.", "The window is broken."], 1, "Be my guest = silakan."],
  ["a14", "M: Professor Davis's lectures are so hard to follow.|W: That makes two of us.", "What does the woman mean?", ["She also finds the lectures difficult.", "She enjoys the lectures.", "She has never attended the lectures.", "She will explain the lectures to him."], 0, "That makes two of us = saya juga."],
  ["a15", "W: I'm going to buy that laptop we saw yesterday.|M: Shouldn't you wait until the sale next week?", "What does the man suggest?", ["Buying the laptop today", "Waiting for a lower price", "Buying a different brand", "Borrowing his laptop"], 1, "Menunggu diskon minggu depan."],
  ["a16", "M: Do you want to see a movie tonight?|W: I'd love to, but I have a paper due tomorrow morning.", "What will the woman probably do tonight?", ["Go to the movies", "Work on her paper", "Go to class", "Meet her professor"], 1, "Ia harus mengerjakan makalah."],
  ["a17", "W: Have you seen my calculator? I need it for the exam.|M: Didn't you lend it to Tom yesterday?", "What does the man imply?", ["He has the calculator.", "Tom may have the calculator.", "The calculator is broken.", "She doesn't need a calculator."], 1, "Ia mengingatkan kalkulator dipinjam Tom."],
  ["a18", "M: I'll never finish this project by Friday.|W: Why not ask for an extension?", "What does the woman suggest?", ["Working all weekend", "Asking for more time", "Giving up the project", "Getting help from a tutor"], 1, "extension = perpanjangan waktu."],
  ["a19", "W: The line at the registration office is so long.|M: It's always like this the first week of classes.", "What does the man mean?", ["The line is unusually long.", "Long lines are common at this time.", "The office is closed.", "Registration ended last week."], 1, "Antrean panjang selalu terjadi di minggu pertama."],
  ["a20", "M: How did you like the guest speaker?|W: I couldn't have asked for a better presentation.", "What does the woman mean?", ["The presentation was excellent.", "She didn't attend.", "The speaker was boring.", "She asked many questions."], 0, "couldn't have asked for better = sangat baik."],
  ["a21", "W: I'd like to return this sweater. It's too small.|M: Do you have the receipt?", "Where does this conversation probably take place?", ["At a library", "In a clothing store", "At a post office", "In a classroom"], 1, "Mengembalikan sweater, struk → toko pakaian."],
  ["a22", "M: My roommate plays loud music every night.|W: Have you tried talking to him about it?", "What does the woman suggest?", ["Moving out", "Discussing the problem with the roommate", "Complaining to the dean", "Buying headphones"], 1, "Saran berbicara langsung."],
  ["a23", "W: Are you coming to the study group tonight?|M: I wouldn't miss it for the world.", "What does the man mean?", ["He definitely will come.", "He can't come.", "He hasn't decided.", "He forgot about it."], 0, "wouldn't miss it = pasti datang."],
  ["a24", "M: The weather forecast says it might snow tomorrow.|W: Then I'd better leave for the airport early.", "What will the woman probably do?", ["Cancel her flight", "Leave early for the airport", "Stay home", "Check the forecast again"], 1, "had better leave early."],
  ["a25", "W: Did Sarah get the job at the museum?|M: She hasn't heard back yet, but the interview went well.", "What do we learn about Sarah?", ["She got the job.", "She is still waiting for an answer.", "She didn't apply.", "Her interview went badly."], 1, "Belum ada kabar."],
  ["a26", "M: I can't decide between economics and political science.|W: Why not take an introductory course in each first?", "What does the woman suggest?", ["Choosing economics", "Trying both subjects before deciding", "Asking his parents", "Taking a year off"], 1, "Mencoba kelas pengantar keduanya."],
  ["a27", "W: This coffee is cold.|M: Sorry, the machine has been acting up all morning.", "What does the man imply?", ["The coffee is supposed to be cold.", "The coffee machine isn't working properly.", "He made the coffee himself.", "The woman ordered iced coffee."], 1, "acting up = rusak/bermasalah."],
  ["a28", "M: Have you started packing for the field trip?|W: Packing? I thought it was next month!", "What had the woman assumed?", ["The trip was canceled.", "The trip was later than it is.", "She was not invited.", "She had already packed."], 1, "Ia mengira perjalanan bulan depan."],
  ["a29", "W: You look exhausted.|M: I pulled an all-nighter for my statistics exam.", "What does the man mean?", ["He slept well.", "He stayed up all night studying.", "He missed the exam.", "He works at night."], 1, "pull an all-nighter = begadang."],
  ["a30", "M: Is the swimming pool open on weekends?|W: Only on Saturdays during the winter.", "What does the woman mean?", ["The pool is open every weekend day.", "In winter the pool opens only on Saturdays.", "The pool is closed all winter.", "The pool is open only on Sundays."], 1, "Hanya Sabtu selama musim dingin."],
  ["a31", "W: Can you believe the price of these textbooks?|M: I know. They cost an arm and a leg.", "What does the man mean?", ["The textbooks are cheap.", "The textbooks are very expensive.", "He lost his textbooks.", "He hurt his arm."], 1, "cost an arm and a leg = sangat mahal."],
  ["a32", "M: Do you mind if I sit here?|W: Not at all.", "What does the woman mean?", ["He may sit there.", "The seat is taken.", "She minds a lot.", "She is leaving."], 0, "Not at all (tidak keberatan) → boleh."],
  ["a33", "W: Professor Kim canceled class today.|M: That's a first. She never misses class.", "What does the man imply?", ["Professor Kim often cancels class.", "Canceling class is unusual for Professor Kim.", "He is glad class was canceled.", "He didn't know Professor Kim."], 1, "That's a first = belum pernah terjadi."],
  ["a34", "M: I've been looking for an apartment near campus for weeks.|W: Have you checked the bulletin board in the student center?", "What does the woman suggest?", ["Living on campus", "Looking at notices in the student center", "Asking a real estate agent", "Moving in with her"], 1, "Memeriksa papan pengumuman."],
  ["a35", "W: I heard the math final is open-book.|M: That doesn't mean it'll be easy.", "What does the man mean?", ["The exam will be easy.", "An open-book exam can still be difficult.", "He has no books.", "The exam is canceled."], 1, "Open-book tidak berarti mudah."],
  ["a36", "M: Would you like to join us for lunch?|W: Thanks, but I've already eaten.", "What does the woman mean?", ["She will join them.", "She isn't hungry because she has eaten.", "She is too busy to eat.", "She doesn't like the restaurant."], 1, "Sudah makan."],
  ["a37", "W: The printer in the computer lab is out of paper again.|M: I'll let the lab assistant know.", "What will the man probably do?", ["Buy paper", "Tell the lab assistant", "Fix the printer himself", "Use another lab"], 1, "Memberi tahu asisten lab."],
  ["a38", "M: You're taking organic chemistry this semester? I heard it's really tough.|W: It's no picnic, but I'm managing.", "What does the woman mean?", ["The course is easy.", "The course is difficult, but she is doing okay.", "She dropped the course.", "She is going on a picnic."], 1, "no picnic = tidak mudah; managing = bisa mengatasi."],
  ["a39", "W: Did you remember to call the dentist?|M: Oh no, it completely slipped my mind.", "What does the man mean?", ["He called the dentist.", "He forgot to call.", "He has a dentist appointment today.", "He doesn't like the dentist."], 1, "slipped my mind = lupa."],
  ["a40", "M: I can't find a seat anywhere in the library.|W: It's always packed during finals week.", "What does the woman mean?", ["The library is usually empty.", "The library is crowded during exams.", "The library is closed for finals.", "He should study at home."], 1, "packed = penuh."],
];

// Percakapan panjang (ITP Part B / iBT Conversation) dan kuliah (ITP Part C / iBT Academic Talk)
export const LONG_LISTENING = [
  {
    id: "b01", part: "B", title: "Choosing a Research Topic",
    script: `M: Hi, Professor Allen. Do you have a minute?
R: Of course, Daniel. What can I do for you?
M: It's about the research paper for your environmental science class. I'm having trouble choosing a topic.
R: Well, what interests you?
M: I was thinking about climate change, but that seems too big.
R: You're right. Climate change is a huge subject. You need to narrow it down. Is there a particular effect that interests you?
M: Actually, I grew up near the coast, and I've seen the beaches getting smaller every year.
R: That's a great starting point. Coastal erosion is a specific, manageable topic. You could look at how rising sea levels and storms are affecting a particular beach.
M: That sounds good. Where should I start looking for sources?
R: Begin with the university's online database. Search for articles from the last ten years. And talk to the reference librarian on the second floor. She's very helpful.
M: Thanks. When is the proposal due again?
R: Next Friday. Just one page describing your topic and three possible sources.`,
    questions: [
      { q: "Why does the student go to see the professor?", o: ["To ask about his grade", "To get help choosing a research topic", "To turn in his paper", "To ask for a job"], a: 1, e: "Ia kesulitan memilih topik makalah." },
      { q: "What does the professor say about climate change as a topic?", o: ["It is too broad", "It is too difficult", "It is not related to the course", "It has been chosen by another student"], a: 0, e: "'Climate change is a huge subject. You need to narrow it down.'" },
      { q: "Why does the student mention growing up near the coast?", o: ["To explain his interest in coastal erosion", "To describe his vacation", "To complain about the weather", "To explain why he is late"], a: 0, e: "Pengalaman melihat pantai menyusut memicu minat topik erosi pantai." },
      { q: "What must the student submit next Friday?", o: ["The complete paper", "A one-page proposal with three sources", "A list of ten articles", "A presentation"], a: 1, e: "Proposal satu halaman + tiga sumber." },
    ],
  },
  {
    id: "b02", part: "B", title: "A Problem with Housing",
    script: `W: Hi, I'm here about my dorm room. I'm having a problem with the heating.
M: I'm sorry to hear that. What's the room number?
W: It's 314 in Baker Hall. The heater makes a loud noise all night, and the room never gets warm.
M: Have you reported it before?
W: Yes, I filled out a maintenance form two weeks ago, but nobody came.
M: Hmm, let me check the system. Oh, I see the problem. Your request was sent to the wrong building. I apologize.
W: That explains it. Is there any way it could be fixed soon? It's been really cold at night.
M: I'll mark it as urgent. A technician should be there tomorrow morning between nine and eleven. Will you be in your room?
W: I have a class at ten. Can they come in without me?
M: Yes, as long as you sign this permission form. In the meantime, I can lend you a portable heater.
W: That would be wonderful. Thank you so much.`,
    questions: [
      { q: "What is the woman's problem?", o: ["Her roommate is noisy", "The heater in her room isn't working properly", "She lost her room key", "Her room is too small"], a: 1, e: "Pemanas berisik dan ruangan tidak hangat." },
      { q: "Why wasn't the problem fixed earlier?", o: ["The technician was sick", "Her request was sent to the wrong building", "She never reported it", "The office was closed"], a: 1, e: "Permintaan terkirim ke gedung yang salah." },
      { q: "What will happen tomorrow morning?", o: ["The woman will move to a new room", "A technician will repair the heater", "The woman will fill out another form", "The building will be closed"], a: 1, e: "Teknisi datang jam 9–11." },
      { q: "What does the man offer to do?", o: ["Give her a refund", "Lend her a portable heater", "Change her class schedule", "Call her professor"], a: 1, e: "Meminjamkan pemanas portabel." },
    ],
  },
  {
    id: "b03", part: "B", title: "Joining the Debate Club",
    script: `M: Hey, Lisa. I saw your name on the debate club list. When did you join?
W: Just last week. I've always been nervous about speaking in public, so I thought it would be good practice.
M: Really? You always seem so confident in class.
W: That's because I prepare a lot. But speaking without notes terrifies me. In debate, you have to respond quickly to the other team's arguments.
M: How often does the club meet?
W: Twice a week, on Tuesdays and Thursdays in the evening. And there's a tournament at another university next month.
M: Are you going to compete?
W: I'm not sure yet. The coach said beginners can go as observers first. I think I'll do that so I can see how it works.
M: That sounds smart. Maybe I'll come to a meeting too. I need to improve my presentation skills for my business classes.
W: You should! The next meeting is on Thursday. They're discussing whether universities should require community service.`,
    questions: [
      { q: "Why did the woman join the debate club?", o: ["To meet new friends", "To become more comfortable speaking in public", "Because it is required for her major", "To travel to other universities"], a: 1, e: "Ia gugup berbicara di depan umum." },
      { q: "According to the woman, what is most difficult for her?", o: ["Preparing notes", "Speaking without notes and responding quickly", "Researching topics", "Attending evening meetings"], a: 1, e: "Berbicara tanpa catatan menakutkannya." },
      { q: "What will the woman probably do at the tournament?", o: ["Compete in every round", "Attend as an observer", "Coach the team", "Skip it entirely"], a: 1, e: "Pemula boleh ikut sebagai pengamat; ia memilih itu." },
      { q: "What will be discussed at the next meeting?", o: ["Whether universities should require community service", "How to win tournaments", "Business presentation skills", "The club's budget"], a: 0, e: "Topik pertemuan Kamis." },
    ],
  },
  {
    id: "c01", part: "C", title: "How Bees Make Honey",
    script: `P: Today I want to talk about one of nature's most efficient food producers: the honeybee. A single hive can produce more than 25 kilograms of honey in a season, but each bee contributes only a tiny amount—about one-twelfth of a teaspoon in its entire life.
P: The process begins when forager bees collect nectar, a sugary liquid, from flowers. They store the nectar in a special stomach, separate from the one they use for digestion. Back at the hive, the foragers pass the nectar to younger worker bees, who chew it and add enzymes. These enzymes break down complex sugars into simpler ones.
P: Next, the bees deposit the nectar into the cells of the honeycomb. At this point, the nectar is still very watery—about 70 percent water. To thicken it, the bees fan their wings rapidly, creating air currents that cause the water to evaporate. When the water content drops to around 18 percent, the honey is ready. The bees then seal each cell with a thin layer of wax.
P: Why do bees go to all this trouble? Honey is their food supply for the winter, when there are no flowers. Because of its low water content and high sugar level, honey resists bacteria and can last for an extremely long time. In fact, archaeologists have found jars of honey in ancient Egyptian tombs that were still edible.`,
    questions: [
      { q: "What is the main topic of the talk?", o: ["The life cycle of flowers", "The process by which bees produce honey", "Ancient Egyptian food", "Different types of bees"], a: 1, e: "Kuliah menjelaskan proses pembuatan madu." },
      { q: "According to the speaker, what do younger worker bees do with the nectar?", o: ["They fan it with their wings immediately", "They chew it and add enzymes", "They store it outside the hive", "They feed it to flowers"], a: 1, e: "Mengunyah dan menambah enzim." },
      { q: "Why do bees fan their wings over the honeycomb?", o: ["To keep the hive warm", "To help water evaporate from the nectar", "To communicate with other bees", "To scare away predators"], a: 1, e: "Menguapkan air dari nektar." },
      { q: "Why does the speaker mention ancient Egyptian tombs?", o: ["To show how long honey can last", "To describe Egyptian beekeeping methods", "To explain where bees came from", "To discuss ancient medicine"], a: 0, e: "Madu masih layak makan setelah ribuan tahun." },
    ],
  },
  {
    id: "c02", part: "C", title: "The Development of Photography",
    script: `R: Good morning. Today we'll look at the early history of photography. Although people had known for centuries that light passing through a small hole could project an image, no one had found a way to make that image permanent.
R: The first lasting photograph was made in France in the 1820s by Nicéphore Niépce. He coated a metal plate with a substance that hardened when exposed to light. The exposure took many hours, possibly even days, so the result was a blurry view from his window.
R: Niépce's partner, Louis Daguerre, continued the work after Niépce died. In 1839 Daguerre announced a process that produced sharp, detailed images on silver-coated copper plates. These "daguerreotypes" became enormously popular, especially for portraits. However, each daguerreotype was unique—it could not be copied.
R: At about the same time in England, William Henry Fox Talbot developed a different method. His process created a negative image on paper, from which any number of positive prints could be made. Talbot's images were less sharp than Daguerre's, but the ability to make copies turned out to be far more important for the future. Nearly all photography until the digital age was based on the negative-positive principle that Talbot introduced.`,
    questions: [
      { q: "What is the lecture mainly about?", o: ["How cameras work today", "The early inventors and processes of photography", "The life of Louis Daguerre", "Portrait painting in France"], a: 1, e: "Sejarah awal fotografi." },
      { q: "Why was Niépce's first photograph blurry?", o: ["His camera was broken", "The exposure took a very long time", "He used paper instead of metal", "It was taken at night"], a: 1, e: "Eksposur berjam-jam bahkan berhari-hari." },
      { q: "What was a disadvantage of daguerreotypes?", o: ["They were not detailed", "They could not be copied", "They were too expensive to view", "They faded within days"], a: 1, e: "Setiap daguerreotype unik, tidak bisa digandakan." },
      { q: "According to the professor, why was Talbot's method important for the future?", o: ["It produced sharper images", "It allowed many prints to be made from one negative", "It used no light", "It was faster than digital photography"], a: 1, e: "Prinsip negatif-positif memungkinkan banyak salinan." },
    ],
  },
  {
    id: "c03", part: "C", title: "Urban Heat Islands",
    script: `P: Have you ever noticed that cities feel hotter than the surrounding countryside, especially on summer evenings? This effect is called an urban heat island, and the temperature difference can be as much as several degrees Celsius.
P: There are a few main causes. First, cities are covered with materials like asphalt, concrete, and dark roofs. These surfaces absorb a great deal of sunlight during the day and release the heat slowly at night. In contrast, fields and forests reflect more sunlight and stay cooler.
P: Second, cities have fewer plants. Trees and other vegetation cool the air through a process called evapotranspiration—basically, they release water vapor, which absorbs heat. Third, cars, air conditioners, and factories all produce heat directly.
P: Urban heat islands are more than just uncomfortable. They increase energy use, because people run their air conditioners more, and they can be dangerous to elderly people during heat waves.
P: Fortunately, cities can reduce the effect. Planting trees along streets, creating parks, and installing so-called green roofs, which are covered with plants, all help. Some cities also require new buildings to use light-colored roofing materials that reflect sunlight instead of absorbing it.`,
    questions: [
      { q: "What is an urban heat island?", o: ["An island near a city", "A city area that is warmer than nearby rural areas", "A type of air conditioner", "A park in the center of a city"], a: 1, e: "Kota lebih panas dari pedesaan sekitarnya." },
      { q: "According to the lecture, why do asphalt and concrete raise city temperatures?", o: ["They produce electricity", "They absorb sunlight and release heat slowly", "They block the wind completely", "They contain water"], a: 1, e: "Menyerap panas siang hari, melepas perlahan malam hari." },
      { q: "How do trees help cool the air?", o: ["By releasing water vapor", "By producing shade only at night", "By absorbing car exhaust", "By reflecting all sunlight"], a: 0, e: "Evapotranspirasi melepaskan uap air." },
      { q: "Which solution is NOT mentioned by the professor?", o: ["Green roofs", "Light-colored roofing", "Planting trees", "Banning cars from cities"], a: 3, e: "Larangan mobil tidak disebut." },
    ],
  },
  {
    id: "c04", part: "C", title: "The Oral Tradition",
    script: `R: Before writing systems became widespread, how did societies preserve their history, laws, and stories? The answer is the oral tradition—knowledge passed from one generation to the next through speech.
R: In many cultures, specialists were responsible for remembering this information. In parts of West Africa, for example, storytellers called griots memorized the histories of families and kingdoms, sometimes going back many centuries. Griots performed at important events and often accompanied their stories with music.
R: You might think that information passed by word of mouth would change quickly, like a message in a children's game. But oral traditions used several techniques to keep stories stable. Many were told in verse, with rhythm and repetition that made them easier to remember. Fixed phrases were repeated throughout a story. The ancient Greek poems the Iliad and the Odyssey, for instance, contain many repeated descriptions, such as "rosy-fingered dawn," which helped performers recall long passages.
R: Of course, oral traditions did change over time. Performers adapted stories for different audiences. But researchers have found that some oral histories have preserved accurate information for remarkably long periods. Some Aboriginal Australian stories appear to describe changes in coastlines that occurred thousands of years ago, when sea levels were lower.`,
    questions: [
      { q: "What is the main topic of the lecture?", o: ["The invention of writing", "How societies preserved knowledge through speech", "The music of West Africa", "Ancient Greek theater"], a: 1, e: "Tradisi lisan." },
      { q: "What were griots responsible for?", o: ["Writing laws", "Memorizing and performing histories", "Teaching children to write", "Building musical instruments"], a: 1, e: "Menghafal dan menampilkan sejarah." },
      { q: "Why does the professor mention the phrase \"rosy-fingered dawn\"?", o: ["To show an example of a repeated phrase that aided memory", "To describe Greek weather", "To criticize Greek poetry", "To explain the meaning of dawn"], a: 0, e: "Frasa berulang membantu mengingat." },
      { q: "What does the professor suggest about some Aboriginal Australian stories?", o: ["They were recently invented", "They may preserve information from thousands of years ago", "They were copied from written records", "They describe ancient Greece"], a: 1, e: "Menggambarkan perubahan garis pantai ribuan tahun lalu." },
    ],
  },
  {
    id: "v01", part: "conv", title: "Library Late Fees",
    script: `W: Hi, I just tried to borrow a book, but the system says my account is blocked.
M: Let me take a look. Okay, it shows you have an overdue book from last month—a statistics textbook.
W: Really? I'm sure I returned it. I put it in the drop box outside the building.
M: Sometimes books from the drop box take a few days to be scanned. Do you remember the date?
W: It was right before the holiday break, around the twentieth.
M: The library was closed for two weeks then, so it may have been processed late. I'll check the shelf.
M: You're right—it's here, and it was checked in on the fifth. I'll remove the late fee since the delay was our fault.
W: Thank you! So can I borrow the book now?
M: Yes, your account is clear. Just remember that during breaks, it's better to return books at the front desk if you can.`,
    questions: [
      { q: "Why is the woman's account blocked?", o: ["She lost her student ID", "The system shows an overdue book", "She owes money for printing", "She has borrowed too many books"], a: 1, e: "Ada buku terlambat menurut sistem." },
      { q: "Why was the book processed late?", o: ["The woman returned it to the wrong library", "The library was closed during the break", "The book was damaged", "The scanner was broken"], a: 1, e: "Perpustakaan tutup dua minggu saat libur." },
      { q: "What does the man advise the woman to do in the future?", o: ["Pay fees online", "Return books at the front desk during breaks", "Borrow fewer books", "Renew books by phone"], a: 1, e: "Kembalikan di meja depan saat libur." },
    ],
  },
  {
    id: "v02", part: "conv", title: "Changing a Lab Section",
    script: `M: Excuse me, Professor Chen. I'm in your Tuesday biology lab, but I just got a part-time job that starts at two on Tuesdays.
R: I see. The Tuesday lab runs from one to four, so that would be a problem.
M: Exactly. Is there another section I could switch to?
R: There's a Thursday morning section, but I believe it's full. Let me check. Yes, it has twenty-four students, which is the maximum because of the number of microscopes.
M: Oh no. Is there anything else I can do?
R: Well, there's also a Wednesday evening section that a graduate assistant teaches. It covers exactly the same experiments.
M: That would work perfectly. How do I switch?
R: Fill out a section change form at the department office, and I'll sign it. Just make sure you do it by Friday, because that's the deadline for schedule changes.`,
    questions: [
      { q: "Why does the student want to change his lab section?", o: ["He doesn't like his lab partner", "He has a job that conflicts with the lab", "The lab is too difficult", "He wants a different professor"], a: 1, e: "Pekerjaan paruh waktu mulai jam dua hari Selasa." },
      { q: "Why is the Thursday section full?", o: ["It is the most popular time", "The number of microscopes limits the class size", "The professor wants small classes", "It is reserved for graduate students"], a: 1, e: "Maksimal 24 karena jumlah mikroskop." },
      { q: "What must the student do by Friday?", o: ["Quit his job", "Submit a section change form", "Talk to the graduate assistant", "Complete an experiment"], a: 1, e: "Batas perubahan jadwal hari Jumat." },
    ],
  },
  {
    id: "v03", part: "conv", title: "Planning a Study Abroad Semester",
    script: `W: Hi, I'm interested in studying abroad next spring. I'm not sure where to begin.
M: Great! Do you have a country in mind?
W: I'd like to go somewhere Spanish-speaking. I've taken three years of Spanish.
M: We have partner programs in Spain, Mexico, and Chile. With three years of Spanish, you could take regular classes taught in Spanish, not just language courses.
W: That's exciting. What about cost? I'm worried it will be too expensive.
M: For our exchange programs, you pay your normal tuition here, so the cost is about the same. You'd just need to cover your flight and living expenses. Living costs in Mexico and Chile are generally lower than here.
W: Oh, that's good to know. What's the application deadline?
M: October first for the spring semester. You'll need two recommendation letters and a short essay explaining your goals.
W: I'd better ask my professors soon, then.`,
    questions: [
      { q: "Why can the woman take regular classes taught in Spanish?", o: ["She was born in Spain", "She has studied Spanish for three years", "The classes are optional", "She passed a special exam"], a: 1, e: "Tiga tahun belajar bahasa Spanyol." },
      { q: "What does the man say about the cost of exchange programs?", o: ["They are much more expensive", "Students pay their normal tuition", "They are completely free", "Students must pay double tuition"], a: 1, e: "Membayar SPP normal di kampus asal." },
      { q: "What will the woman probably do next?", o: ["Book a flight", "Ask professors for recommendation letters", "Apply to a university in Chile directly", "Take another Spanish course"], a: 1, e: "'I'd better ask my professors soon.'" },
    ],
  },
  {
    id: "n01", part: "ann", title: "Library Renovation Notice",
    script: `N: Attention, students. Beginning next Monday, the second and third floors of the main library will be closed for renovation. The work is expected to last six weeks. During this time, books from those floors can be requested online and picked up at the front desk within twenty-four hours. Group study rooms will be temporarily moved to the student center, room 210. The first floor, including the computer lab and the café, will remain open with normal hours. We apologize for any inconvenience.`,
    questions: [
      { q: "What is the main purpose of the announcement?", o: ["To announce new library hours", "To inform students about a renovation and its effects", "To advertise the library café", "To introduce a new librarian"], a: 1, e: "Renovasi dan pengaturannya." },
      { q: "How can students get books from the closed floors?", o: ["Wait until the renovation ends", "Request them online and pick them up at the front desk", "Go to the student center", "Ask a professor"], a: 1, e: "Pesan online, ambil di meja depan." },
    ],
  },
  {
    id: "n02", part: "ann", title: "Career Fair",
    script: `N: Good morning, everyone. This is a reminder that the annual career fair will take place this Thursday from ten a.m. to three p.m. in the gymnasium. More than eighty companies will attend, including several that are hiring for summer internships. Students are encouraged to bring printed copies of their résumés. If you'd like feedback on your résumé before the fair, the career center is offering free fifteen-minute reviews on Tuesday and Wednesday afternoons. No appointment is necessary.`,
    questions: [
      { q: "What does the speaker encourage students to bring?", o: ["Their student ID only", "Printed copies of their résumés", "A laptop", "A letter from a professor"], a: 1, e: "Salinan cetak résumé." },
      { q: "What is offered on Tuesday and Wednesday afternoons?", o: ["Interviews with companies", "Free résumé reviews", "Internship applications", "A workshop on public speaking"], a: 1, e: "Review résumé gratis 15 menit." },
    ],
  },
  {
    id: "n03", part: "ann", title: "Change to Biology Lecture",
    script: `R: Before we begin, a quick announcement. Next week's lecture will not be held in this hall. Because of a scheduling conflict, we'll meet in the science building, room 105. Also, the deadline for your lab report has been moved from Monday to Wednesday, since several of you said the equipment was unavailable last week. Please note that this is the only extension I'll be giving this semester, so plan ahead for the next report.`,
    questions: [
      { q: "Why was the lab report deadline changed?", o: ["The professor will be away", "Equipment was unavailable to some students", "The exam was moved", "Students requested a longer report"], a: 1, e: "Peralatan tidak tersedia minggu lalu." },
      { q: "What does the professor imply about future deadlines?", o: ["They will also be extended", "They will not be extended", "They will be canceled", "They will be decided by students"], a: 1, e: "Ini satu-satunya perpanjangan semester ini." },
    ],
  },
  {
    id: "n04", part: "ann", title: "Campus Shuttle Update",
    script: `N: Attention, please. Due to road construction on Maple Avenue, the campus shuttle will follow a temporary route starting tomorrow. The stop in front of the art building will be closed. Instead, riders should use the new stop on Oak Street, about two minutes' walk away. Shuttles will run every ten minutes during the day and every twenty minutes after six p.m. Updated maps are available on the transportation website and at the information desk.`,
    questions: [
      { q: "Why is the shuttle route changing?", o: ["A new building is opening", "There is road construction", "The shuttle company changed", "Fewer students ride the shuttle"], a: 1, e: "Konstruksi jalan di Maple Avenue." },
      { q: "How often will the shuttle run after 6 p.m.?", o: ["Every five minutes", "Every ten minutes", "Every twenty minutes", "Once an hour"], a: 2, e: "Setiap 20 menit setelah jam 6 sore." },
    ],
  },
];

// iBT Listen and Choose a Response: [id, kalimat yang didengar (dengan kode pembicara), opsi, jawaban, penjelasan]
export const LCR = [
  ["l01", "W: Do you know when the library closes tonight?", ["It's on the second floor.", "I think it's open until ten.", "I returned the books yesterday.", "Yes, I read that book."], 1, "Pertanyaan 'when' → jawaban waktu."],
  ["l02", "M: Would you mind helping me move this table?", ["Not at all. Where should we put it?", "Yes, it's a nice table.", "I moved last year.", "The table is made of wood."], 0, "'Would you mind…' → 'Not at all' = bersedia."],
  ["l03", "W: I didn't see you in class this morning.", ["Class starts at nine.", "I had a doctor's appointment.", "The class is very interesting.", "I'll see you tomorrow morning."], 1, "Menjelaskan ketidakhadiran."],
  ["l04", "M: How did your presentation go?", ["It's due next week.", "Better than I expected, actually.", "I'm presenting on volcanoes.", "In room 204."], 1, "Menanyakan hasil presentasi."],
  ["l05", "W: Are you taking the bus or walking to the stadium?", ["The stadium is new.", "Probably walking, since it's so nice out.", "The game starts at seven.", "Yes, I am."], 1, "Pilihan → jawab salah satu."],
  ["l06", "M: The professor extended the deadline for our essay.", ["Great, now I have time to revise it.", "I wrote it in pen.", "The essay is about history.", "She teaches on Mondays."], 0, "Merespons kabar perpanjangan."],
  ["l07", "W: Why don't we study at the café instead of the library?", ["Because I studied yesterday.", "Sure, a change of scene would be nice.", "The library has many books.", "I don't drink coffee in the morning."], 1, "Menyetujui ajakan."],
  ["l08", "M: Have you met our new lab partner yet?", ["No, but I heard she's very organized.", "The lab is on the third floor.", "I prefer chemistry.", "We meet every Thursday."], 0, "Pertanyaan yes/no tentang orang."],
  ["l09", "W: I can't find my student ID anywhere.", ["Did you check your jacket pocket?", "My ID number is long.", "Student IDs are free.", "I found a good place to eat."], 0, "Membantu mencari."],
  ["l10", "M: Could you send me the notes from yesterday's lecture?", ["The lecture was long.", "Sure, I'll email them tonight.", "I didn't like the lecture hall.", "Yesterday was Tuesday."], 1, "Menyanggupi permintaan."],
  ["l11", "W: Is this seat taken?", ["No, go ahead.", "It's a comfortable seat.", "I took it yesterday.", "The seats are blue."], 0, "Menjawab boleh duduk."],
  ["l12", "M: What time does the shuttle leave for the airport?", ["Every hour on the hour.", "It's a large airport.", "I'm flying to Denver.", "The shuttle is free."], 0, "Pertanyaan waktu."],
  ["l13", "W: I'm thinking of changing my major to economics.", ["Really? What made you decide that?", "Economics is a subject.", "My major is history.", "The office closes at five."], 0, "Merespons dengan menanyakan alasan."],
  ["l14", "M: Did you get a chance to look at my résumé?", ["Yes, I made a few suggestions in the margins.", "I'm looking for a job too.", "Résumés should be one page.", "I don't have a chance."], 0, "Menjawab sudah memeriksa."],
  ["l15", "W: The heating in our dorm isn't working again.", ["You should report it to maintenance.", "It's a nice dorm.", "I live off campus.", "Winter is my favorite season."], 0, "Memberi saran solusi."],
  ["l16", "M: Where can I buy a parking permit?", ["At the campus security office.", "I parked near the gym.", "It costs too much.", "Permits are required."], 0, "Pertanyaan 'where'."],
  ["l17", "W: Do you want to join our study group for the final?", ["I'd love to. When do you meet?", "The final is difficult.", "I studied finance.", "Groups are small."], 0, "Menerima ajakan dan bertanya jadwal."],
  ["l18", "M: I'm sorry I'm late. The traffic was terrible.", ["Don't worry, we just started.", "Traffic lights are red.", "I drive to work.", "It's late at night."], 0, "Menanggapi permintaan maaf."],
  ["l19", "W: How long have you been working at the bookstore?", ["Since my first year.", "It closes at eight.", "I bought two books.", "The bookstore is big."], 0, "How long → durasi."],
  ["l20", "M: Wasn't the guest lecture fascinating?", ["Absolutely. I learned so much.", "The lecture hall is near.", "The guest arrived by train.", "I wasn't fascinating."], 0, "Negative question → setuju."],
  ["l21", "W: Should I print the report or just send it by email?", ["Email is fine—it saves paper.", "The report is long.", "I printed my photos.", "Send it yesterday."], 0, "Memilih salah satu opsi."],
  ["l22", "M: You look tired. Did you stay up late?", ["Yes, I was finishing my lab report.", "I'm wearing a jacket.", "I go to bed early.", "Tired people should sleep."], 0, "Konfirmasi dan alasan."],
  ["l23", "W: Who's in charge of organizing the welcome party?", ["I think it's the student council.", "The party was fun.", "At seven o'clock.", "In the main hall."], 0, "Who → orang/lembaga."],
  ["l24", "M: I heard the cafeteria is closed for repairs.", ["Then let's eat at the food court.", "I repaired my bike.", "The cafeteria serves pizza.", "It opens at seven."], 0, "Merespons dengan alternatif."],
  ["l25", "W: Could you tell me how to get to the Admissions Office?", ["Go straight and turn left at the fountain.", "Admissions are competitive.", "I was admitted last year.", "The office has a new director."], 0, "Memberi arah."],
  ["l26", "M: Are the tickets for the concert still available?", ["Only a few left, so you should hurry.", "The concert was great.", "Tickets are paper.", "I like classical music."], 0, "Ketersediaan tiket."],
  ["l27", "W: I failed my chemistry quiz.", ["Oh no. Maybe the tutoring center can help.", "Chemistry is a science.", "Quizzes are short.", "I passed my driving test."], 0, "Simpati dan saran."],
  ["l28", "M: When is the application due?", ["By the end of the month.", "It's a long application.", "I applied online.", "To the graduate school."], 0, "When → waktu."],
  ["l29", "W: Which textbook do we need for this course?", ["The one listed on the syllabus.", "Textbooks are heavy.", "I read it twice.", "The course is full."], 0, "Which → menunjuk satu."],
  ["l30", "M: Why is the gym so crowded today?", ["There's a basketball tournament.", "I go to the gym daily.", "The gym is open.", "It's a big gym."], 0, "Why → alasan."],
  ["l31", "W: Can I borrow your calculator for a minute?", ["Sure, here you go.", "Calculators are useful.", "I calculated it already.", "A minute is short."], 0, "Meminjamkan."],
  ["l32", "M: I don't think I can finish this project alone.", ["I can help you this weekend if you want.", "Projects are hard.", "I finished mine alone.", "Alone is a word."], 0, "Menawarkan bantuan."],
  ["l33", "W: Has the professor posted our grades yet?", ["Not yet. Maybe tomorrow.", "Grades are important.", "She posted a letter.", "The professor is tall."], 0, "Menjawab belum."],
  ["l34", "M: How about going hiking this Saturday?", ["Sounds great, as long as it doesn't rain.", "Saturday is a weekday.", "Hiking boots are expensive.", "I hiked last year."], 0, "Menerima ajakan dengan syarat."],
  ["l35", "W: The printer keeps jamming.", ["Let's try the one in the other lab.", "Printers print paper.", "I bought ink.", "Jam is sweet."], 0, "Solusi praktis."],
  ["l36", "M: Do you know if the museum is free for students?", ["Yes, just show your student card.", "The museum is old.", "I'm a student.", "Museums have art."], 0, "Menjawab info gratis."],
  ["l37", "W: I've been offered an internship in Seattle.", ["Congratulations! When do you start?", "Seattle is in Washington.", "I applied for one too.", "Internships are unpaid."], 0, "Selamat + pertanyaan lanjutan."],
  ["l38", "M: Didn't you say you'd bring the projector?", ["Oops, I completely forgot. I'll get it now.", "Projectors are bright.", "I said hello.", "The projector is new."], 0, "Mengakui lupa."],
  ["l39", "W: What did you think of the novel we read?", ["The ending surprised me.", "I read it at night.", "Novels are long.", "It costs ten dollars."], 0, "Pendapat tentang novel."],
  ["l40", "M: Is it going to be cold tomorrow?", ["The forecast says it'll be below freezing.", "I'm cold now.", "Tomorrow is Friday.", "Coats are warm."], 0, "Prakiraan cuaca."],
];

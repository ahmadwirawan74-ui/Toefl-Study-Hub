// Bacaan akademik (ITP Reading Comprehension & iBT Read an Academic Passage)
// t = tipe soal: main, detail, vocab, ref, infer, purpose, not, org
export const READING = [
  {
    id: "r01", title: "The Monarch Butterfly Migration", topic: "Biologi",
    text: `Each autumn, millions of monarch butterflies leave Canada and the northern United States and fly as far as 4,000 kilometers to the mountain forests of central Mexico. The journey is remarkable not only for its length but also because no single butterfly makes the round trip. The monarchs that arrive in Mexico have never been there before, yet they find the same small groups of trees that their great-grandparents used the previous winter.

The migrating generation is physically different from the summer generations. Summer monarchs live only two to six weeks, but the butterflies born in late summer enter a state called diapause, in which reproduction is delayed. This allows them to live for up to eight months, long enough to fly south, survive the winter, and begin the return trip in spring. As they travel north, they lay eggs on milkweed plants, and it is their descendants that complete the journey over several generations.

How the butterflies navigate has puzzled scientists for decades. Research suggests that monarchs use a "sun compass" located in their antennae and brains. Because the sun's position changes during the day, the insects must also have an internal clock that corrects for the time. On cloudy days, they may rely on the Earth's magnetic field as a backup.

Today the migration faces serious threats. Milkweed, the only plant on which monarch caterpillars can feed, has declined across much of North America as farmland and roadsides are cleared. Logging has also reduced the forests in Mexico where the butterflies spend the winter. Conservation groups now encourage people to plant milkweed in gardens, and parts of the wintering grounds have been declared protected areas.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["How monarch caterpillars feed on milkweed", "The long-distance migration of monarch butterflies and the threats to it", "The forests of central Mexico", "Why butterflies live for only a few weeks"], a: 1, t: "main", e: "Seluruh bacaan membahas migrasi monarch: perjalanan, generasi, navigasi, dan ancaman." },
      { q: "According to paragraph 1, what is unusual about the migration?", o: ["The butterflies fly only at night", "No individual butterfly completes the entire round trip", "The butterflies travel in pairs", "The journey takes several years"], a: 1, t: "detail", e: "Paragraf 1: 'no single butterfly makes the round trip'." },
      { q: "The word \"remarkable\" in paragraph 1 is closest in meaning to", o: ["dangerous", "extraordinary", "predictable", "brief"], a: 1, t: "vocab", e: "remarkable = luar biasa = extraordinary." },
      { q: "According to paragraph 2, diapause allows monarchs to", o: ["reproduce more quickly", "change color", "live much longer than summer monarchs", "fly at higher altitudes"], a: 2, t: "detail", e: "Diapause menunda reproduksi sehingga hidup hingga 8 bulan." },
      { q: "The word \"their\" in paragraph 2 refers to", o: ["milkweed plants", "the butterflies traveling north", "eggs", "summer generations"], a: 1, t: "ref", e: "'it is their descendants' = keturunan kupu-kupu yang bermigrasi ke utara." },
      { q: "It can be inferred from paragraph 3 that a sun compass alone would be unreliable because", o: ["the sun moves across the sky during the day", "butterflies cannot see the sun", "the sun is too bright", "the Earth's magnetic field interferes with it"], a: 0, t: "infer", e: "Karena posisi matahari berubah, perlu jam internal untuk koreksi." },
      { q: "What do monarchs possibly use on cloudy days?", o: ["The position of the moon", "Landmarks such as rivers", "The Earth's magnetic field", "The smell of milkweed"], a: 2, t: "detail", e: "Paragraf 3: magnetic field sebagai cadangan." },
      { q: "All of the following are mentioned as threats to the migration EXCEPT", o: ["the loss of milkweed", "logging in Mexico", "the clearing of roadsides", "attacks by predators"], a: 3, t: "not", e: "Predator tidak disebut." },
      { q: "Why does the author mention gardens in paragraph 4?", o: ["To describe where monarchs spend the winter", "To give an example of a conservation effort", "To explain how milkweed spreads", "To criticize farmers"], a: 1, t: "purpose", e: "Menanam milkweed di kebun adalah upaya konservasi." },
      { q: "How is the passage organized?", o: ["A problem is described, followed by several unrelated solutions", "A phenomenon is described, explained, and then its threats are discussed", "Two theories are compared and one is rejected", "Events are listed in reverse chronological order"], a: 1, t: "org", e: "Deskripsi → penjelasan (generasi, navigasi) → ancaman." },
    ],
  },
  {
    id: "r02", title: "Continental Drift", topic: "Geologi",
    text: `In 1912 the German scientist Alfred Wegener proposed that the continents had once been joined in a single landmass, which he called Pangaea, and had slowly drifted apart. Wegener was not the first to notice that the coastlines of South America and Africa seem to fit together like pieces of a puzzle, but he was the first to gather a wide range of evidence to support the idea.

Wegener pointed out that identical fossils of plants and animals had been found on continents now separated by oceans. For example, fossils of Mesosaurus, a small freshwater reptile, appear in both Brazil and southern Africa. Because the animal could not have swum across a salty ocean, Wegener argued that the two regions must once have been connected. He also noted that rock layers and mountain ranges on opposite sides of the Atlantic matched closely, and that evidence of ancient glaciers existed in places that are now tropical.

Despite this evidence, most geologists rejected the theory. Their main objection was that Wegener could not explain what force was strong enough to move entire continents. His suggestion that continents plowed through the ocean floor was physically impossible, and critics pointed this out repeatedly.

The situation changed in the 1950s and 1960s, when new technology allowed scientists to map the ocean floor. They discovered long underwater mountain ranges where new crust was forming and spreading outward. This process, known as seafloor spreading, provided the missing mechanism. The modern theory of plate tectonics holds that the Earth's outer shell is broken into large plates that move on the hotter, softer layer beneath. Wegener, who died in 1930 during an expedition in Greenland, did not live to see his central idea accepted.`,
    questions: [
      { q: "What is the main idea of the passage?", o: ["Wegener's theory was ignored because of a lack of fossils", "Wegener's idea of drifting continents was rejected at first but later supported by new evidence", "Seafloor spreading was discovered by Wegener", "South America and Africa were once a single country"], a: 1, t: "main", e: "Bacaan menelusuri usulan Wegener, penolakannya, dan penerimaannya kemudian." },
      { q: "According to paragraph 1, what was new about Wegener's work?", o: ["He noticed that the coastlines fit together", "He collected many kinds of evidence for the idea", "He named the oceans", "He measured the speed of the continents"], a: 1, t: "detail", e: "Ia bukan yang pertama melihat kecocokan pantai, tetapi yang pertama mengumpulkan beragam bukti." },
      { q: "Why does the author mention Mesosaurus?", o: ["To show that reptiles could swim across oceans", "To give an example of fossil evidence supporting continental drift", "To describe the climate of Brazil", "To explain how glaciers formed"], a: 1, t: "purpose", e: "Fosil reptil air tawar di dua benua mendukung gagasan benua dulu bersatu." },
      { q: "The word \"identical\" in paragraph 2 is closest in meaning to", o: ["ancient", "exactly alike", "unusual", "broken"], a: 1, t: "vocab", e: "identical = sama persis." },
      { q: "Which of the following is NOT mentioned as evidence Wegener used?", o: ["Matching rock layers", "Signs of glaciers in tropical regions", "Measurements of seafloor spreading", "Similar fossils on different continents"], a: 2, t: "not", e: "Seafloor spreading baru ditemukan 1950–60-an, setelah Wegener wafat." },
      { q: "According to paragraph 3, why did most geologists reject Wegener's theory?", o: ["He had no fossil evidence", "He could not explain what moved the continents", "His maps were inaccurate", "He refused to publish his data"], a: 1, t: "detail", e: "Keberatan utama: tidak ada mekanisme penggerak." },
      { q: "The word \"This\" in paragraph 4 refers to", o: ["mapping the ocean floor", "new crust forming and spreading outward", "the death of Wegener", "the Earth's outer shell"], a: 1, t: "ref", e: "'This process' = kerak baru terbentuk dan menyebar." },
      { q: "It can be inferred that seafloor spreading was important because it", o: ["proved that Pangaea never existed", "explained how continents could move", "showed that the continents were not moving", "replaced the theory of plate tectonics"], a: 1, t: "infer", e: "Disebut sebagai 'the missing mechanism'." },
      { q: "According to the passage, the Earth's plates move on", o: ["the ocean surface", "a hotter, softer layer beneath them", "underground rivers", "the frozen core"], a: 1, t: "detail", e: "Paragraf 4." },
      { q: "What can be inferred about Wegener from the last sentence?", o: ["He changed his mind about his theory", "He was never fully recognized during his lifetime", "He discovered seafloor spreading in Greenland", "He disagreed with plate tectonics"], a: 1, t: "infer", e: "Ia wafat 1930 sebelum gagasannya diterima." },
    ],
  },
  {
    id: "r03", title: "The Erie Canal", topic: "Sejarah",
    text: `In the early nineteenth century, moving goods across the eastern United States was slow and expensive. The Appalachian Mountains separated the farms of the Great Lakes region from the port cities of the Atlantic coast, and shipping a ton of flour overland from Buffalo to New York City could cost more than the flour itself. Many people dreamed of a waterway that would connect the Great Lakes to the Hudson River.

When New York governor DeWitt Clinton proposed building such a canal, critics called it "Clinton's Ditch" and predicted that it would fail. The planned route was more than 580 kilometers long, and the United States had few trained engineers. Nevertheless, construction began in 1817. Workers, many of them recent immigrants from Ireland, dug the channel largely by hand, using shovels, horses, and simple machines. Engineers learned on the job and invented new tools, such as a device for pulling tree stumps out of the ground.

The canal opened in 1825 and was an immediate success. Shipping costs fell by about 90 percent, and the time needed to move goods from Buffalo to New York City dropped from several weeks to about one week. Tolls collected from boats paid for the construction cost within a decade. Towns along the route, including Rochester and Syracuse, grew rapidly into cities.

The canal's greatest effect, however, was on New York City. Goods from the expanding western states now flowed through its harbor, and it soon became the busiest port in the country. By the late nineteenth century, railroads had replaced the canal as the main way to transport freight, but by then New York's position as the nation's commercial center was secure.`,
    questions: [
      { q: "What does the passage mainly discuss?", o: ["The life of DeWitt Clinton", "The construction and impact of the Erie Canal", "The history of railroads in the United States", "Irish immigration to America"], a: 1, t: "main", e: "Fokus pada pembangunan dan dampak Kanal Erie." },
      { q: "According to paragraph 1, why was a canal needed?", o: ["Farmers wanted to travel to Europe", "Overland transportation was slow and expensive", "The Hudson River often flooded", "The Great Lakes were drying up"], a: 1, t: "detail", e: "Transport darat lambat dan mahal karena pegunungan." },
      { q: "Why does the author mention flour in paragraph 1?", o: ["To show that the region produced little food", "To illustrate how costly overland shipping was", "To describe the diet of early settlers", "To explain why Buffalo was founded"], a: 1, t: "purpose", e: "Ongkos kirim bisa melebihi harga tepungnya." },
      { q: "The phrase \"Clinton's Ditch\" suggests that critics", o: ["admired the governor", "doubted the value of the project", "wanted the canal to be longer", "worked on the canal"], a: 1, t: "infer", e: "Julukan mengejek; kritikus memprediksi gagal." },
      { q: "The word \"Nevertheless\" in paragraph 2 indicates", o: ["a result", "a contrast with the difficulties just described", "an example", "a time sequence"], a: 1, t: "vocab", e: "Nevertheless = meskipun demikian." },
      { q: "According to paragraph 2, how was most of the canal dug?", o: ["With steam-powered machines", "Largely by hand with simple tools", "By the army", "With explosives"], a: 1, t: "detail", e: "'dug the channel largely by hand'." },
      { q: "All of the following resulted from the canal's opening EXCEPT", o: ["lower shipping costs", "faster delivery of goods", "the growth of towns along the route", "the immediate end of railroad construction"], a: 3, t: "not", e: "Justru rel kereta kemudian menggantikan kanal." },
      { q: "The word \"its\" in paragraph 4 refers to", o: ["the canal", "New York City", "the western states", "the country"], a: 1, t: "ref", e: "'its harbor' = pelabuhan New York City." },
      { q: "According to the passage, how long did it take for tolls to cover construction costs?", o: ["One year", "Less than ten years", "Fifty years", "The costs were never covered"], a: 1, t: "detail", e: "'within a decade'." },
      { q: "What can be inferred about the canal's importance after railroads became common?", o: ["New York City quickly lost its importance", "The canal had already helped establish New York's lasting economic position", "The canal was immediately closed", "Railroads followed a different route to the west"], a: 1, t: "infer", e: "Kalimat terakhir: posisi New York sudah aman." },
    ],
  },
  {
    id: "r04", title: "The Origins of Jazz", topic: "Seni & Musik",
    text: `Jazz is often described as America's most original contribution to music. It developed in the early twentieth century in New Orleans, a port city where many cultures met. African rhythms, European harmonies, and the musical traditions of the Caribbean all influenced the new style.

Several earlier forms of music contributed to jazz. The blues, which grew out of the work songs and spirituals of African Americans in the rural South, gave jazz its expressive "bent" notes and its emphasis on personal feeling. Ragtime, a popular piano style of the 1890s, contributed syncopation, a rhythm in which accents fall on beats that are normally weak. Brass bands, common at parades and funerals in New Orleans, provided the instruments—trumpets, clarinets, and trombones—that became central to early jazz groups.

What most clearly distinguished jazz from these earlier forms was improvisation. Instead of playing music exactly as written, jazz musicians created melodies spontaneously, often taking turns to play solos while the rest of the band continued the rhythm. Because much of the music was never written down, early jazz spread mainly through live performance and, later, through phonograph records.

During the 1920s, many musicians moved north to cities such as Chicago and New York in search of better opportunities. The trumpeter Louis Armstrong, who left New Orleans for Chicago in 1922, became one of the most influential figures in jazz history. His recordings showed that a solo could be the most important part of a performance rather than a short break between group passages. The popularity of jazz grew so quickly that the decade became known as the Jazz Age.`,
    questions: [
      { q: "What is the main topic of the passage?", o: ["The life of Louis Armstrong", "The development and features of early jazz", "Music education in New Orleans", "The decline of ragtime"], a: 1, t: "main", e: "Membahas asal-usul, pengaruh, ciri, dan penyebaran jazz awal." },
      { q: "According to paragraph 1, why did jazz develop in New Orleans?", o: ["It had the largest music school", "Many cultures came together there", "It was far from other cities", "The government supported musicians"], a: 1, t: "detail", e: "Kota pelabuhan tempat banyak budaya bertemu." },
      { q: "According to the passage, what did ragtime contribute to jazz?", o: ["Bent notes", "Syncopation", "Brass instruments", "Spirituals"], a: 1, t: "detail", e: "Ragtime → syncopation." },
      { q: "The word \"syncopation\" is defined as", o: ["a type of brass instrument", "a rhythm with accents on normally weak beats", "a slow, sad song", "music written for funerals"], a: 1, t: "vocab", e: "Didefinisikan langsung di paragraf 2." },
      { q: "Which of the following best describes improvisation as explained in paragraph 3?", o: ["Reading music very quickly", "Creating music spontaneously while performing", "Copying records exactly", "Playing without any rhythm"], a: 1, t: "detail", e: "Menciptakan melodi secara spontan." },
      { q: "The word \"spontaneously\" in paragraph 3 is closest in meaning to", o: ["carefully", "without planning", "loudly", "slowly"], a: 1, t: "vocab", e: "spontaneously = tanpa direncanakan." },
      { q: "It can be inferred from paragraph 3 that phonograph records were important because", o: ["they replaced live music completely", "much early jazz was not written down", "they were cheaper than sheet music in Europe", "musicians refused to perform live"], a: 1, t: "infer", e: "Karena tidak ditulis, penyebaran lewat pertunjukan dan rekaman." },
      { q: "Why did many musicians move north in the 1920s?", o: ["To escape the cold", "To find better opportunities", "To study classical music", "Because New Orleans banned jazz"], a: 1, t: "detail", e: "'in search of better opportunities'." },
      { q: "According to the passage, Louis Armstrong's recordings showed that", o: ["jazz should be played only in groups", "a solo could be the central part of a performance", "brass instruments were no longer necessary", "jazz was declining"], a: 1, t: "detail", e: "Paragraf 4." },
      { q: "The word \"His\" in paragraph 4 refers to", o: ["Chicago's", "Louis Armstrong's", "the decade's", "New Orleans'"], a: 1, t: "ref", e: "His recordings = rekaman Armstrong." },
    ],
  },
  {
    id: "r05", title: "Sleep and Memory", topic: "Psikologi",
    text: `For much of history, sleep was considered a passive state in which the brain simply rested. Research over the past several decades has shown that this view is incorrect. During sleep, the brain remains highly active, and one of its most important tasks appears to be strengthening memories formed during the day.

Sleep consists of repeating cycles, each lasting about 90 minutes. Each cycle includes stages of non-rapid eye movement (NREM) sleep and a stage of rapid eye movement (REM) sleep, during which most vivid dreaming occurs. Scientists believe that different stages support different kinds of memory. Deep NREM sleep seems especially important for factual information, such as vocabulary or historical dates, while REM sleep may help with skills and emotional memories.

In one well-known type of experiment, participants learn a list of word pairs in the evening and are tested the next morning. Those who sleep normally remember significantly more pairs than those who are kept awake, even when both groups are tested at the same time of day. Brain recordings suggest that during deep sleep the hippocampus, a region involved in forming new memories, "replays" the day's experiences and transfers them to the cortex for long-term storage.

These findings have practical implications for students. Staying up all night before an exam may provide extra hours for review, but it can prevent the brain from consolidating what was studied. Studying over several days, with normal sleep in between, generally leads to better results than a single long session. Even a short nap after learning has been shown to improve recall in some studies.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["The causes of dreams", "The role of sleep in strengthening memory", "How to fall asleep faster", "Differences between human and animal sleep"], a: 1, t: "main", e: "Fokus: sleep membantu konsolidasi memori." },
      { q: "According to paragraph 1, how did people traditionally view sleep?", o: ["As a time of intense brain activity", "As a passive state of rest", "As harmful to memory", "As a cause of illness"], a: 1, t: "detail", e: "'a passive state in which the brain simply rested'." },
      { q: "According to paragraph 2, how long does one sleep cycle last?", o: ["About 30 minutes", "About 90 minutes", "About three hours", "It varies from 5 to 10 hours"], a: 1, t: "detail", e: "'each lasting about 90 minutes'." },
      { q: "According to the passage, deep NREM sleep is especially important for", o: ["learning to ride a bicycle", "remembering facts such as vocabulary", "emotional memories only", "dreaming"], a: 1, t: "detail", e: "Paragraf 2." },
      { q: "Why does the author mention that both groups were tested at the same time of day?", o: ["To show that the test was unfair", "To rule out time of day as an explanation for the results", "To explain why participants were tired", "To describe the hippocampus"], a: 1, t: "purpose", e: "Menyingkirkan faktor jam tes sehingga perbedaan berasal dari tidur." },
      { q: "The word \"significantly\" in paragraph 3 is closest in meaning to", o: ["slightly", "noticeably", "occasionally", "accidentally"], a: 1, t: "vocab", e: "significantly = secara berarti/jelas." },
      { q: "According to paragraph 3, what does the hippocampus do during deep sleep?", o: ["It shuts down completely", "It replays experiences and transfers them to the cortex", "It produces dreams", "It erases unimportant memories"], a: 1, t: "detail", e: "'replays' dan memindahkan ke korteks." },
      { q: "The word \"it\" in paragraph 4 refers to", o: ["an exam", "staying up all night", "the brain", "review"], a: 1, t: "ref", e: "'it can prevent the brain…' = begadang semalaman." },
      { q: "Which of the following would the author most likely recommend to a student?", o: ["Study for one long session the night before the test", "Spread study over several days with normal sleep", "Avoid napping after studying", "Study only in the morning"], a: 1, t: "infer", e: "Paragraf 4 menyarankan belajar beberapa hari dengan tidur normal." },
      { q: "Which of the following is NOT mentioned in the passage?", o: ["REM sleep", "Naps", "Word-pair experiments", "Sleep medication"], a: 3, t: "not", e: "Obat tidur tidak disebut." },
    ],
  },
  {
    id: "r06", title: "The Dust Bowl", topic: "Lingkungan",
    text: `During the 1930s, a series of severe dust storms struck the southern Great Plains of the United States, a region that included parts of Kansas, Oklahoma, Texas, Colorado, and New Mexico. The storms carried away millions of tons of topsoil and turned once-productive farmland into a desert-like landscape. The affected area became known as the Dust Bowl.

The disaster had both natural and human causes. The Great Plains naturally experience cycles of wet and dry years. In the early twentieth century, a period of unusually high rainfall, combined with high wheat prices, encouraged farmers to plow millions of acres of native grassland. The deep roots of the prairie grasses had held the soil in place for thousands of years. When the grasses were removed and a long drought began in 1931, nothing remained to protect the dry, loose soil from the strong winds of the plains.

The storms caused enormous hardship. Dust entered homes through every crack, covered furniture, and killed livestock. Many people developed a lung illness known as "dust pneumonia." Crops failed year after year, and thousands of families lost their farms. Roughly 2.5 million people eventually left the Plains states, many traveling west to California in search of work.

The Dust Bowl led to major changes in agricultural policy. In 1935 the federal government created the Soil Conservation Service, which taught farmers techniques such as contour plowing, crop rotation, and planting rows of trees to break the wind. These methods reduced erosion significantly. Although droughts have returned to the region since then, none has caused damage on the scale of the 1930s.`,
    questions: [
      { q: "What is the main purpose of the passage?", o: ["To describe the causes, effects, and response to the Dust Bowl", "To argue that farming should be banned on the Great Plains", "To explain how wheat is grown", "To compare droughts in different countries"], a: 0, t: "main", e: "Penyebab, dampak, dan respons kebijakan." },
      { q: "According to paragraph 2, what encouraged farmers to plow the grasslands?", o: ["Government orders", "High rainfall and high wheat prices", "A shortage of land in the east", "New types of grass"], a: 1, t: "detail", e: "Curah hujan tinggi dan harga gandum tinggi." },
      { q: "According to the passage, why were prairie grasses important?", o: ["They provided food for farmers", "Their roots held the soil in place", "They increased rainfall", "They attracted wildlife"], a: 1, t: "detail", e: "Akar dalam menahan tanah." },
      { q: "The word \"loose\" in paragraph 2 is closest in meaning to", o: ["wet", "not firmly held together", "heavy", "fertile"], a: 1, t: "vocab", e: "loose = gembur, tidak padat." },
      { q: "All of the following are mentioned as effects of the storms EXCEPT", o: ["the death of livestock", "a lung illness", "people leaving the region", "a rise in wheat prices"], a: 3, t: "not", e: "Kenaikan harga gandum disebut sebagai penyebab sebelum bencana, bukan dampak." },
      { q: "The word \"Roughly\" in paragraph 3 is closest in meaning to", o: ["exactly", "approximately", "violently", "fewer than"], a: 1, t: "vocab", e: "roughly = kira-kira." },
      { q: "According to paragraph 4, what did the Soil Conservation Service do?", o: ["It bought farms from families", "It taught farmers methods to reduce erosion", "It moved people to California", "It banned wheat farming"], a: 1, t: "detail", e: "Mengajarkan contour plowing, rotasi tanaman, penahan angin." },
      { q: "The word \"which\" in paragraph 4 refers to", o: ["1935", "the federal government", "the Soil Conservation Service", "agricultural policy"], a: 2, t: "ref", e: "which taught farmers = Soil Conservation Service." },
      { q: "It can be inferred from the passage that the Dust Bowl", o: ["was caused only by bad weather", "might have been less severe if the grasslands had not been plowed", "affected only Kansas", "ended because farmers stopped growing crops"], a: 1, t: "infer", e: "Penghilangan rumput membuat tanah rentan." },
      { q: "What does the final sentence suggest?", o: ["Droughts no longer occur in the region", "Conservation methods have helped prevent a disaster of the same size", "The 1930s drought was the shortest on record", "Farmers have left the region completely"], a: 1, t: "infer", e: "Kekeringan kembali, tetapi kerusakan tidak sebesar 1930-an." },
    ],
  },
  {
    id: "r07", title: "Bioluminescence", topic: "Biologi",
    text: `Bioluminescence is the production of light by living organisms. Although a few land creatures, such as fireflies and certain fungi, can glow, the great majority of bioluminescent species live in the ocean. Scientists estimate that around three-quarters of animals in the deep sea produce their own light.

The light results from a chemical reaction. A molecule called luciferin reacts with oxygen, a process controlled by an enzyme called luciferase. The reaction releases energy in the form of light rather than heat, which is why bioluminescence is sometimes called "cold light." Most marine bioluminescence is blue or green, because these colors travel farthest through seawater.

Organisms use light for a variety of purposes. Some predators use it to attract prey. The anglerfish, for example, has a glowing lure that hangs in front of its mouth; small fish that approach the light are quickly eaten. Other animals use light for defense. Certain squid release a cloud of glowing fluid that confuses attackers, much as other squid release dark ink. Light can also serve as a form of camouflage. Many animals that live in the dim middle layers of the ocean have light-producing organs on their undersides. By matching the faint light coming from above, they avoid casting a shadow that predators below could see. This strategy is known as counter-illumination.

Bioluminescence also has uses for humans. Researchers have borrowed the genes responsible for light production to create tools that make cells visible under a microscope, allowing scientists to watch biological processes as they happen. Such tools have contributed to advances in the study of cancer and brain development.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["Fireflies and fungi", "The nature, functions, and uses of bioluminescence", "The dangers of the deep sea", "How squid produce ink"], a: 1, t: "main", e: "Definisi, mekanisme, fungsi, dan manfaat bagi manusia." },
      { q: "According to paragraph 1, where do most bioluminescent species live?", o: ["In forests", "In the ocean", "In caves", "In deserts"], a: 1, t: "detail", e: "'the great majority … live in the ocean'." },
      { q: "Why is bioluminescence called \"cold light\"?", o: ["It occurs only in cold water", "The reaction produces light rather than heat", "It is blue", "It lasts only a short time"], a: 1, t: "detail", e: "Energi dilepas sebagai cahaya, bukan panas." },
      { q: "According to the passage, why is most marine bioluminescence blue or green?", o: ["Those colors travel farthest in seawater", "Predators cannot see those colors", "Luciferin is blue", "Those colors require less oxygen"], a: 0, t: "detail", e: "Paragraf 2." },
      { q: "Why does the author mention the anglerfish?", o: ["To show how light is used to attract prey", "To describe a land animal", "To explain counter-illumination", "To give an example of defense"], a: 0, t: "purpose", e: "Umpan bercahaya menarik mangsa." },
      { q: "The word \"confuses\" in paragraph 3 is closest in meaning to", o: ["attracts", "bewilders", "injures", "feeds"], a: 1, t: "vocab", e: "confuse = membingungkan = bewilder." },
      { q: "According to paragraph 3, counter-illumination helps animals", o: ["find mates", "avoid casting a visible shadow", "attract prey from below", "communicate over long distances"], a: 1, t: "detail", e: "Mencocokkan cahaya dari atas agar tidak membentuk bayangan." },
      { q: "The word \"they\" in paragraph 3 refers to", o: ["predators", "animals in the middle layers of the ocean", "light-producing organs", "shadows"], a: 1, t: "ref", e: "they avoid casting a shadow = hewan di lapisan tengah." },
      { q: "It can be inferred from paragraph 4 that light-producing genes are useful to researchers because they", o: ["kill cancer cells", "make it possible to observe cells in action", "produce oxygen", "reduce the cost of microscopes"], a: 1, t: "infer", e: "Membuat sel terlihat sehingga proses dapat diamati." },
      { q: "Which of the following is NOT mentioned as a function of bioluminescence?", o: ["Attracting prey", "Defense", "Camouflage", "Keeping warm"], a: 3, t: "not", e: "Menghangatkan tubuh tidak disebut; justru 'cold light'." },
    ],
  },
  {
    id: "r08", title: "The Invention of Paper Money", topic: "Ekonomi",
    text: `For most of human history, trade depended on objects that had value in themselves, such as grain, cattle, or metal coins. Coins were convenient, but they had a serious disadvantage: large amounts were heavy and difficult to carry. The first society to solve this problem on a large scale was China.

During the Tang dynasty, in the ninth century, merchants began leaving their heavy coins with trusted dealers and receiving paper receipts in return. These receipts, sometimes called "flying money" because they could travel easily from place to place, could be exchanged for coins in another city. At first they were private arrangements between merchants rather than official currency.

By the early eleventh century, under the Song dynasty, the government recognized the advantages of paper and began issuing official notes. Printing technology, already well developed in China, made it possible to produce large numbers of notes with complex designs that were difficult to copy. The notes were initially backed by reserves of coins or precious metal, meaning that holders could, in theory, exchange them for something of fixed value.

Paper money created new problems, however. When governments needed funds, particularly during wars, they were tempted to print more notes than their reserves could support. As the supply of notes increased, each note bought less, a process now known as inflation. Later Chinese dynasties experienced periods of severe inflation, and at times paper money was abandoned altogether.

European travelers such as Marco Polo described Chinese paper money with amazement in the thirteenth century, but it was several hundred years before paper currency became common in Europe.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["The life of Marco Polo", "The early history of paper money in China", "The design of metal coins", "Trade routes between China and Europe"], a: 1, t: "main", e: "Fokus pada kemunculan dan masalah uang kertas di Tiongkok." },
      { q: "According to paragraph 1, what was a disadvantage of coins?", o: ["They were easy to copy", "Large amounts were heavy", "They had no value", "They were made of paper"], a: 1, t: "detail", e: "Berat dalam jumlah besar." },
      { q: "Why were the receipts called \"flying money\"?", o: ["They were made of feathers", "They could move easily between places", "They were printed by birds", "They quickly lost value"], a: 1, t: "detail", e: "'because they could travel easily from place to place'." },
      { q: "According to paragraph 2, the first receipts were", o: ["official government currency", "private arrangements between merchants", "made of metal", "used only in Europe"], a: 1, t: "detail", e: "Awalnya pengaturan pribadi antar pedagang." },
      { q: "The word \"issuing\" in paragraph 3 is closest in meaning to", o: ["destroying", "distributing officially", "collecting", "hiding"], a: 1, t: "vocab", e: "issue notes = menerbitkan uang." },
      { q: "According to paragraph 3, why was printing technology important?", o: ["It made notes cheap to destroy", "It allowed many detailed notes that were hard to copy", "It replaced coins entirely", "It was invented by Marco Polo"], a: 1, t: "detail", e: "Memproduksi banyak lembar dengan desain rumit." },
      { q: "The word \"they\" in paragraph 4 refers to", o: ["funds", "governments", "wars", "reserves"], a: 1, t: "ref", e: "they were tempted to print = pemerintah." },
      { q: "According to the passage, what causes inflation?", o: ["Printing more notes than reserves can support", "Using metal coins", "Trading with Europe", "Reducing the number of notes"], a: 0, t: "detail", e: "Paragraf 4." },
      { q: "It can be inferred that Marco Polo was amazed because", o: ["paper money was unfamiliar in Europe at the time", "he invented paper money", "Chinese coins were very large", "he disliked trade"], a: 0, t: "infer", e: "Uang kertas baru umum di Eropa ratusan tahun kemudian." },
      { q: "How does the author organize the discussion of paper money?", o: ["By comparing China and Europe point by point", "In chronological order, from its origins to its problems", "By listing advantages only", "From the present to the past"], a: 1, t: "org", e: "Tang → Song → masalah inflasi → pandangan Eropa." },
    ],
  },
];

// IELTS Academic Reading. Bacaan orisinal. Paragraf diberi huruf A, B, C… (dipisah baris kosong).
// k: tfng (TRUE/FALSE/NOT GIVEN), ynng (YES/NO/NOT GIVEN), head (pilih judul paragraf), gap (isian dari teks), mcq (A–D)
export const IELTS_READING = [
  {
    id: "ir01", title: "The Urban Heat Island",
    headings: ["Measuring the problem from above", "Why cities trap heat", "A danger to human health", "Cooling through colour", "The value of trees", "Costs and trade-offs of cooling", "A history of city planning", "Rural areas also warming"],
    text: `On a summer afternoon, the centre of a large city can be several degrees warmer than the surrounding countryside. This phenomenon, known as the urban heat island, was first described in the early nineteenth century by Luke Howard, an amateur meteorologist who noticed that London was consistently warmer than nearby villages. Today the effect is recognised in cities on every continent, and it is becoming more significant as urban populations grow and the global climate warms.

The causes are well understood. Natural surfaces such as soil and vegetation absorb sunlight but also release moisture, which cools the air as it evaporates. Cities replace these surfaces with asphalt, concrete and brick, materials that absorb large amounts of solar energy during the day and release it slowly at night. Tall buildings trap heat between them and reduce wind speeds, while cars, air conditioners and factories add waste heat directly to the air. As a result, the difference between urban and rural temperatures is often greatest after sunset.

This matters because heat is a serious threat to health. During heatwaves, death rates rise sharply, particularly among elderly people, young children and those with heart or lung conditions. Night-time temperatures are especially important: when the body cannot cool down during sleep, the strain accumulates over several days. Studies of past heatwaves in Europe have found that neighbourhoods with less vegetation recorded more heat-related deaths than greener districts in the same city.

One of the simplest responses is to change the colour of surfaces. Dark roofs can reach temperatures of over 80°C in direct sunlight, whereas roofs painted white or covered with reflective coatings may stay more than 30 degrees cooler. Several cities now require or subsidise "cool roofs" on new buildings. Similar materials are being tested on roads and pavements, although engineers caution that very bright surfaces can cause glare for drivers and pedestrians.

Trees and parks offer additional benefits. A mature tree can shade buildings and streets, and through a process called transpiration, it releases water vapour that cools the surrounding air. Research suggests that increasing tree cover in a neighbourhood by ten percent can lower local summer temperatures noticeably. Green spaces also absorb rainwater, reduce noise and provide places for people to exercise and relax, which explains why urban planners increasingly regard them as essential infrastructure rather than decoration.

Nevertheless, cooling cities is not free of difficulties. Trees need space, water and maintenance, and in dense older districts there may be little room to plant them. Green roofs are heavier than conventional roofs and may require structural reinforcement. There is also a risk that greening projects raise property values and rents, pushing out the low-income residents who were most exposed to heat in the first place. Planners therefore argue that cooling strategies should be designed together with housing policy.`,
    questions: [
      { k: "head", para: "B", a: 1, e: "Paragraf B menjelaskan penyebab kota memerangkap panas." },
      { k: "head", para: "C", a: 2, e: "Paragraf C: ancaman bagi kesehatan manusia." },
      { k: "head", para: "D", a: 3, e: "Paragraf D: mengubah warna permukaan (cool roofs)." },
      { k: "head", para: "E", a: 4, e: "Paragraf E: manfaat pohon dan taman." },
      { k: "head", para: "F", a: 5, e: "Paragraf F: biaya dan kompromi (trade-offs)." },
      { k: "tfng", q: "Luke Howard was a professional scientist employed by the government.", a: "F", e: "Ia disebut 'amateur meteorologist' — bertentangan." },
      { k: "tfng", q: "The temperature gap between cities and the countryside is often largest at night.", a: "T", e: "'often greatest after sunset'." },
      { k: "tfng", q: "Air conditioners are the largest single source of waste heat in cities.", a: "NG", e: "Disebut sebagai sumber panas, tetapi tidak dinyatakan yang terbesar." },
      { k: "tfng", q: "In European heatwaves, greener districts had fewer heat-related deaths.", a: "T", e: "Lingkungan yang lebih sedikit vegetasi mencatat lebih banyak kematian." },
      { k: "gap", q: "Very bright road surfaces may cause ______ for road users. (ONE WORD)", a: "glare", e: "'can cause glare for drivers and pedestrians'." },
      { k: "gap", q: "Trees cool the air through a process called ______. (ONE WORD)", a: "transpiration", e: "Transpirasi melepaskan uap air." },
      { k: "gap", q: "Green roofs may need structural ______ because of their weight. (ONE WORD)", a: "reinforcement", e: "'may require structural reinforcement'." },
      { k: "mcq", q: "What concern do planners raise about greening projects?", o: ["They use too much water", "They may push low-income residents out", "They increase noise levels", "They are unpopular with tourists"], a: 1, e: "Kenaikan harga properti/sewa bisa menggusur warga berpenghasilan rendah." },
    ],
  },
  {
    id: "ir02", title: "Sugar Taxes: Do They Work?",
    text: `Over the past decade, more than fifty countries and cities have introduced taxes on sugar-sweetened beverages. The logic is straightforward: if sugary drinks become more expensive, people will buy fewer of them, and rates of obesity, diabetes and tooth decay should eventually fall. Yet the policy remains controversial, and the debate reveals much about how governments attempt to change behaviour.

Supporters point to encouraging early evidence. In Mexico, which introduced a tax of roughly ten percent in 2014, purchases of taxed drinks fell by several percent in the first two years, with the largest reductions among poorer households. In the United Kingdom, the levy was designed differently: rather than taxing consumers directly, it charged manufacturers according to the sugar content of their products. Many companies responded by reformulating their drinks before the tax even came into force, removing large quantities of sugar from the national diet without consumers necessarily noticing.

In my view, this second approach is the more intelligent one. A tax that rewards companies for changing their recipes avoids the accusation that the government is simply punishing consumers. It also targets the supply of sugar rather than relying entirely on individual willpower, which public health research has repeatedly shown to be an unreliable basis for policy.

Critics raise several objections. The most common is that such taxes are regressive: because poorer families spend a larger share of their income on food and drink, they bear a heavier burden. This argument deserves to be taken seriously, but I believe it is overstated. The same households also suffer disproportionately from diet-related disease, so they stand to gain the most from reduced consumption. Moreover, if the revenue is spent on school meals or sports facilities, the overall effect can be progressive.

A second objection is that consumers will simply switch to other unhealthy products, such as sweets or untaxed fruit juices. Some substitution certainly occurs. However, it is unrealistic to expect any single measure to solve a problem as complex as obesity. Sugar taxes should be judged as one part of a wider strategy that includes clearer food labelling, restrictions on advertising to children and better access to fresh food.

Finally, opponents argue that it is too early to know whether these taxes reduce disease. This is partly true, since conditions like diabetes develop over many years. But waiting for perfect evidence before acting would mean waiting indefinitely. Governments routinely make decisions on the basis of the best available information, and the information available on sugar taxes is, on balance, positive.`,
    questions: [
      { k: "ynng", q: "The writer believes the UK approach is better than taxing consumers directly.", a: "Y", e: "'this second approach is the more intelligent one'." },
      { k: "ynng", q: "The writer thinks individual willpower is a reliable basis for health policy.", a: "N", e: "Ia menyebut willpower 'an unreliable basis for policy'." },
      { k: "ynng", q: "The writer considers the argument that sugar taxes are regressive to be completely without merit.", a: "N", e: "'deserves to be taken seriously, but... overstated' — tidak sepenuhnya tanpa dasar." },
      { k: "ynng", q: "The writer believes revenue from sugar taxes should be spent mainly on hospitals.", a: "NG", e: "Penulis mencontohkan makan siang sekolah dan fasilitas olahraga, bukan rumah sakit; tidak ada pendapat soal rumah sakit." },
      { k: "ynng", q: "The writer accepts that some consumers switch to other sugary products.", a: "Y", e: "'Some substitution certainly occurs.'" },
      { k: "ynng", q: "The writer thinks governments should wait for conclusive evidence before introducing sugar taxes.", a: "N", e: "'waiting for perfect evidence... would mean waiting indefinitely'." },
      { k: "gap", q: "Mexico's tax was introduced in ______. (A NUMBER)", a: "2014", e: "Tahun 2014." },
      { k: "gap", q: "In Mexico, the biggest reductions in purchases were among ______ households. (ONE WORD)", a: "poorer", alts: ["poor"], e: "'largest reductions among poorer households'." },
      { k: "gap", q: "Many UK companies changed their recipes, a process called ______. (ONE WORD)", a: "reformulating", alts: ["reformulation"], e: "Reformulasi produk sebelum pajak berlaku." },
      { k: "mcq", q: "According to the writer, why may sugar taxes be progressive overall?", o: ["Rich families pay more tax", "Revenue can fund school meals and sports", "Prices of fruit fall", "Companies lower their profits"], a: 1, e: "Jika pendapatan dipakai untuk makan sekolah/olahraga." },
      { k: "mcq", q: "What is the writer's overall attitude to sugar taxes?", o: ["Strongly opposed", "Neutral", "Cautiously supportive", "Uninterested"], a: 2, e: "Mendukung dengan mengakui keterbatasan — 'on balance, positive'." },
      { k: "mcq", q: "Which of the following does the writer mention as part of a wider strategy?", o: ["Banning all sweets", "Restrictions on advertising to children", "Free gym membership", "Higher income taxes"], a: 1, e: "Disebut pembatasan iklan ke anak, label, akses makanan segar." },
    ],
  },
  {
    id: "ir03", title: "Bamboo: Building Material of the Future?",
    headings: ["An ancient material rediscovered", "Remarkable growth", "Strength compared with steel", "Weaknesses that must be overcome", "Engineered bamboo products", "Environmental credentials examined", "Bamboo in the kitchen", "Prospects for the industry"],
    text: `For thousands of years, bamboo has been used across Asia, Africa and Latin America to build houses, bridges and scaffolding. In many places it was regarded as the material of the poor, gradually replaced by concrete and steel as incomes rose. Recently, however, architects and engineers have begun to look at bamboo again, attracted by its environmental advantages and by a new generation of processing techniques.

Bamboo is technically a grass, not a tree, and some species are among the fastest-growing plants on Earth, adding up to a metre in a single day under ideal conditions. A bamboo culm can reach its full height within a few months and be ready for construction in three to five years, compared with several decades for most timber trees. Because bamboo regrows from its root system after harvesting, plantations do not need to be replanted.

Its mechanical properties are impressive. Relative to its weight, bamboo has a tensile strength comparable to that of mild steel, meaning it resists being pulled apart extremely well. Its hollow, segmented structure also makes it flexible, which is why bamboo buildings have often survived earthquakes that destroyed heavier structures nearby.

Yet raw bamboo has serious limitations. Untreated culms are vulnerable to insects and fungi and may last only a few years outdoors. Bamboo also varies greatly in diameter and wall thickness, which makes it difficult for engineers to calculate loads precisely, and its round shape is awkward to join to other components. For these reasons, building codes in many countries do not yet recognise bamboo as a structural material.

To overcome these problems, manufacturers have developed engineered bamboo. Culms are split into strips, treated to remove sugars that attract insects, and then glued and pressed into beams, panels and boards of standard sizes. These products behave far more predictably than raw bamboo and can be used in much the same way as conventional timber. Engineered bamboo flooring is already widely sold in Europe and North America.

Bamboo is often described as carbon-negative, but the picture is more complicated. Growing bamboo absorbs carbon dioxide, yet processing it requires energy, and the adhesives used in engineered products are often derived from fossil fuels. Transporting bamboo from Asia to other continents adds further emissions. Life-cycle studies suggest that bamboo products can still compare favourably with steel and concrete, but only when they are produced and used relatively close to where the bamboo is grown.`,
    questions: [
      { k: "head", para: "A", a: 0, e: "Paragraf A: material kuno yang ditemukan kembali." },
      { k: "head", para: "B", a: 1, e: "Paragraf B: pertumbuhan yang luar biasa cepat." },
      { k: "head", para: "C", a: 2, e: "Paragraf C: kekuatan dibandingkan baja." },
      { k: "head", para: "D", a: 3, e: "Paragraf D: kelemahan yang harus diatasi." },
      { k: "head", para: "E", a: 4, e: "Paragraf E: produk bambu rekayasa." },
      { k: "head", para: "F", a: 5, e: "Paragraf F: klaim lingkungan diperiksa ulang." },
      { k: "tfng", q: "Bamboo is a type of tree.", a: "F", e: "'Bamboo is technically a grass, not a tree.'" },
      { k: "tfng", q: "Bamboo plantations must be replanted after each harvest.", a: "F", e: "Tumbuh kembali dari akar, tidak perlu ditanam ulang." },
      { k: "tfng", q: "Bamboo buildings have sometimes survived earthquakes better than heavier structures.", a: "T", e: "Fleksibel sehingga selamat dari gempa." },
      { k: "tfng", q: "Most architects now prefer bamboo to steel.", a: "NG", e: "Tidak disebutkan preferensi mayoritas arsitek." },
      { k: "gap", q: "Untreated bamboo is attacked by insects and ______. (ONE WORD)", a: "fungi", alts: ["fungus"], e: "'vulnerable to insects and fungi'." },
      { k: "gap", q: "In engineered bamboo, ______ are removed because they attract insects. (ONE WORD)", a: "sugars", alts: ["sugar"], e: "Gula dihilangkan." },
      { k: "mcq", q: "According to the passage, bamboo products are environmentally better than steel when", o: ["they use more adhesive", "they are produced and used near where bamboo grows", "they are exported to Europe", "they are left untreated"], a: 1, e: "Hanya bila diproduksi & dipakai dekat lokasi tumbuh." },
    ],
  },
  {
    id: "ir04", title: "Teenagers and the Science of Sleep",
    text: `Parents around the world complain that teenagers stay up late and are impossible to wake in the morning. For a long time, this behaviour was blamed on laziness or the attractions of television and, later, smartphones. Research over the past three decades, however, has shown that there is a biological explanation.

Human sleep is regulated partly by an internal body clock, known as the circadian rhythm, which is influenced by a hormone called melatonin. Melatonin levels rise in the evening, making us feel sleepy. During adolescence, the timing of melatonin release shifts later by as much as two hours. As a result, many teenagers genuinely do not feel tired until eleven o'clock at night or later, even if they are exhausted.

At the same time, teenagers still need around eight to ten hours of sleep per night, more than most adults. When school starts early, the combination of a late body clock and an early alarm produces chronic sleep deprivation. Surveys in several countries have found that a majority of secondary school students sleep less than the recommended amount on school nights.

The consequences extend beyond tiredness. Lack of sleep impairs memory and concentration, which are essential for learning. It has also been linked to poorer mental health, including higher rates of anxiety and depression, and to an increased risk of car accidents among young drivers. Some researchers believe that insufficient sleep may contribute to weight gain, because it affects the hormones that regulate appetite.

These findings have led some education authorities to experiment with later school start times. In one well-known study in the United States, two high schools in Seattle delayed their start time by almost an hour. Students obtained an average of thirty-four minutes more sleep per night, and their grades and attendance improved. Similar results have been reported elsewhere, although not every study has found academic benefits.

Changing school schedules is not simple. Later start times affect bus timetables, parents' working hours and after-school sports. Critics also argue that teenagers will simply go to bed even later. So far, however, the evidence suggests that most students use the extra time to sleep. Meanwhile, experts recommend that families limit the use of bright screens in the hour before bed, since light can further delay the release of melatonin.`,
    questions: [
      { k: "tfng", q: "Scientists now believe teenage sleep patterns are mainly caused by laziness.", a: "F", e: "Ada penjelasan biologis, bukan kemalasan." },
      { k: "tfng", q: "During adolescence, melatonin is released up to two hours later than before.", a: "T", e: "'shifts later by as much as two hours'." },
      { k: "tfng", q: "Teenagers need less sleep than adults.", a: "F", e: "8–10 jam, lebih banyak dari orang dewasa." },
      { k: "tfng", q: "Most secondary students in some countries sleep less than recommended on school nights.", a: "T", e: "'a majority... sleep less than the recommended amount'." },
      { k: "tfng", q: "Lack of sleep is the main cause of car accidents among young drivers.", a: "NG", e: "Hanya disebut meningkatkan risiko, bukan penyebab utama." },
      { k: "tfng", q: "Every study of later start times has shown better academic results.", a: "F", e: "'not every study has found academic benefits'." },
      { k: "gap", q: "The body clock is also called the ______ rhythm. (ONE WORD)", a: "circadian", e: "Ritme sirkadian." },
      { k: "gap", q: "Lack of sleep may cause weight gain by affecting hormones that control ______. (ONE WORD)", a: "appetite", e: "Hormon pengatur nafsu makan." },
      { k: "gap", q: "In the Seattle study, students gained ______ minutes of sleep per night. (A NUMBER)", a: "34", alts: ["thirty four", "thirty-four"], e: "Rata-rata 34 menit." },
      { k: "gap", q: "Experts advise limiting bright ______ before bed. (ONE WORD)", a: "screens", alts: ["screen"], e: "Batasi layar terang sejam sebelum tidur." },
      { k: "mcq", q: "Which is mentioned as a practical difficulty of later start times?", o: ["Higher teacher salaries", "Effects on bus timetables", "Shorter holidays", "Lack of classrooms"], a: 1, e: "Jadwal bus, jam kerja orang tua, olahraga." },
      { k: "mcq", q: "What is the main purpose of the passage?", o: ["To criticise teenagers' habits", "To explain the biology of teenage sleep and its implications", "To promote a sleep medicine", "To compare schools in different countries"], a: 1, e: "Menjelaskan dasar biologis dan implikasinya." },
    ],
  },
  {
    id: "ir05", title: "Rebuilding Coral Reefs",
    headings: ["The scale of the loss", "Gardening under the sea", "Breeding heat-resistant coral", "Using sound to attract fish", "Why restoration is not enough", "Tourism as a source of funds", "The role of local communities", "Coral as medicine"],
    text: `Coral reefs occupy a tiny fraction of the ocean floor but support around a quarter of all marine species and provide food and income for hundreds of millions of people. Over recent decades, reefs have suffered severe damage from pollution, overfishing and, above all, rising sea temperatures, which cause corals to expel the algae they depend on and turn white, a process known as bleaching. Some scientists estimate that half of the world's living coral has been lost since the 1950s.

In response, a growing movement is attempting to restore damaged reefs. The most common method resembles gardening. Divers collect small fragments of healthy coral and grow them in underwater nurseries, often on ropes or metal frames, where they are protected from predators. After several months, when the fragments have grown, they are attached to damaged areas of reef using cement or cable ties.

Other researchers are trying to make coral itself more resilient. Because some coral colonies survive bleaching events that kill their neighbours, scientists can select these individuals and breed them in laboratories, hoping to produce offspring that tolerate higher temperatures. This approach, sometimes called assisted evolution, is still experimental, and there are concerns about reducing the genetic diversity of reefs.

A more surprising technique involves sound. Healthy reefs are noisy places, full of the clicks and grunts of fish and shrimp. Experiments in Australia found that playing recordings of healthy reef sounds through underwater speakers attracted significantly more young fish to degraded reefs. Since fish help keep reefs clean by grazing on seaweed, their presence may help coral recover.

Despite these innovations, many marine biologists warn that restoration cannot keep pace with destruction. Even the largest projects cover only a few hectares, while bleaching events can affect thousands of square kilometres at once. Restored reefs are also vulnerable to the next heatwave. Without major reductions in greenhouse gas emissions, they argue, restoration will merely buy time.

Successful projects usually involve people who live near the reefs. In parts of Indonesia, fishing communities have been trained to run coral nurseries and monitor reef health, which provides them with income and encourages them to protect the reefs from destructive fishing practices. Researchers have found that projects led by local people tend to last longer than those run entirely by outside organisations.`,
    questions: [
      { k: "head", para: "A", a: 0, e: "Paragraf A: skala kerusakan/kehilangan." },
      { k: "head", para: "B", a: 1, e: "Paragraf B: 'berkebun' di bawah laut." },
      { k: "head", para: "C", a: 2, e: "Paragraf C: membiakkan karang tahan panas." },
      { k: "head", para: "D", a: 3, e: "Paragraf D: menggunakan suara untuk menarik ikan." },
      { k: "head", para: "E", a: 4, e: "Paragraf E: mengapa restorasi saja tidak cukup." },
      { k: "head", para: "F", a: 6, e: "Paragraf F: peran masyarakat lokal." },
      { k: "tfng", q: "Bleaching happens when corals lose the algae living inside them.", a: "T", e: "Karang mengeluarkan alga sehingga memutih." },
      { k: "tfng", q: "Coral fragments are usually attached to reefs within a week of collection.", a: "F", e: "Ditanam setelah beberapa bulan." },
      { k: "tfng", q: "Assisted evolution has already been used successfully on a large scale.", a: "F", e: "'still experimental'." },
      { k: "tfng", q: "The Australian sound experiments used recordings from Indonesian reefs.", a: "NG", e: "Asal rekaman tidak disebutkan." },
      { k: "gap", q: "Fish help reefs by grazing on ______. (ONE WORD)", a: "seaweed", e: "'grazing on seaweed'." },
      { k: "gap", q: "Even the largest restoration projects cover only a few ______. (ONE WORD)", a: "hectares", e: "Hanya beberapa hektar." },
      { k: "mcq", q: "What advantage of locally led projects is mentioned?", o: ["They are cheaper to start", "They tend to last longer", "They use more advanced technology", "They attract more tourists"], a: 1, e: "Proyek yang dipimpin warga lokal bertahan lebih lama." },
    ],
  },
  {
    id: "ir06", title: "The Rise of Telemedicine",
    text: `The idea of consulting a doctor without visiting a clinic is not new. In the early twentieth century, ships at sea used radio to obtain medical advice, and in the 1960s, space agencies monitored astronauts' heart rates from Earth. What has changed is scale. The spread of smartphones and fast internet, followed by the COVID-19 pandemic, transformed telemedicine from a niche service into a routine part of health care in many countries.

The benefits are clearest for people who live far from medical facilities. In an archipelago such as Indonesia, a specialist may be several hours away by boat. Video consultations allow village health workers to seek advice on difficult cases, and some programmes send images of skin conditions or eye examinations to specialists in distant cities. Patients avoid the cost and time of travel, which for the poorest families can amount to several days' income.

Telemedicine can also improve the management of chronic conditions. Patients with diabetes or high blood pressure can send readings from home devices, allowing nurses to adjust treatment between visits and identify warning signs early. Mental health services have proved particularly suited to remote delivery, since many consultations depend on conversation rather than physical examination, and some patients find it easier to speak openly from their own homes.

However, the technology has clear limitations. Many conditions cannot be diagnosed without touching the patient, listening to the chest or performing tests. Doctors also report that it is harder to notice subtle signs, such as a patient's general appearance or smell, over a video link. There is a risk that conditions will be missed or that patients will be asked to come in person anyway, doubling the burden on the system.

Equity is another concern. The people who would benefit most from telemedicine, such as elderly people and those in remote rural areas, are often the least likely to own smartphones or have reliable internet connections. Unless governments invest in connectivity and digital skills, telemedicine could widen rather than narrow health inequalities. Data security also requires attention, as medical records are valuable targets for criminals.

Most experts therefore see telemedicine as a complement to face-to-face care rather than a replacement for it. The challenge for health systems is to decide which services are best delivered remotely and to ensure that the convenience of technology does not come at the expense of quality or fairness.`,
    questions: [
      { k: "tfng", q: "Telemedicine was first developed during the COVID-19 pandemic.", a: "F", e: "Sudah ada sejak awal abad ke-20 (radio kapal)." },
      { k: "tfng", q: "In the 1960s, astronauts' heart rates were monitored from Earth.", a: "T", e: "Disebutkan langsung." },
      { k: "tfng", q: "Travel costs for the poorest families can equal several days' income.", a: "T", e: "'can amount to several days' income'." },
      { k: "tfng", q: "Mental health consultations are less effective online than in person.", a: "NG", e: "Disebut cocok, tetapi tidak dibandingkan efektivitasnya." },
      { k: "tfng", q: "Doctors find it equally easy to notice subtle signs over video.", a: "F", e: "'harder to notice subtle signs'." },
      { k: "gap", q: "Village health workers use ______ consultations to get advice on difficult cases. (ONE WORD)", a: "video", e: "Konsultasi video." },
      { k: "gap", q: "Patients with diabetes can send readings from home ______. (ONE WORD)", a: "devices", e: "'readings from home devices'." },
      { k: "gap", q: "Medical records are valuable targets for ______. (ONE WORD)", a: "criminals", e: "Keamanan data: target penjahat." },
      { k: "mcq", q: "Why might telemedicine widen health inequalities?", o: ["It is more expensive than clinics", "Those who need it most often lack devices or internet", "Doctors prefer urban patients", "It is only available in English"], a: 1, e: "Lansia dan warga terpencil sering tak punya ponsel/internet." },
      { k: "mcq", q: "What risk of remote diagnosis is mentioned?", o: ["Patients may need to visit anyway, doubling the burden", "Doctors may lose their licences", "Video calls are too short", "Patients refuse to pay"], a: 0, e: "Pasien diminta datang langsung juga — beban ganda." },
      { k: "mcq", q: "What is the main conclusion of the passage?", o: ["Telemedicine should replace clinics", "Telemedicine should complement face-to-face care", "Telemedicine has failed", "Telemedicine is only useful for mental health"], a: 1, e: "Pelengkap, bukan pengganti tatap muka." },
    ],
  },
];

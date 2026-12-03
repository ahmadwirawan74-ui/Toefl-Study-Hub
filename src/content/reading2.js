// Bacaan tambahan (ITP Reading & iBT Academic Passage)
export const READING2 = [
  {
    id: "r09", title: "Coral Bleaching", topic: "Kelautan",
    text: `Coral reefs cover less than one percent of the ocean floor, yet they support roughly a quarter of all marine species. Reefs are built by tiny animals called coral polyps, which secrete hard skeletons of calcium carbonate. Over thousands of years, these skeletons accumulate into enormous structures.

Most reef-building corals depend on a partnership with microscopic algae that live inside their tissues. The algae use sunlight to produce food through photosynthesis and share much of it with the coral. In return, the coral provides the algae with shelter and nutrients. The algae also give corals their bright colors.

When water becomes too warm, this partnership breaks down. Stressed corals expel the algae, and without them the coral tissue becomes transparent, revealing the white skeleton underneath. This process is known as bleaching. A bleached coral is not dead, but it is starving. If temperatures return to normal within a few weeks, the algae can recolonize the coral and it may recover. If the heat lasts longer, the coral is likely to die.

Bleaching events have become more frequent and more severe in recent decades as ocean temperatures have risen. Large bleaching events once occurred perhaps every 25 to 30 years; now they can happen every few years, leaving reefs little time to recover. Pollution and overfishing add further stress.

Scientists are exploring several responses. Some are breeding corals that tolerate higher temperatures, while others are growing coral fragments in underwater nurseries and transplanting them onto damaged reefs. Most researchers agree, however, that the long-term survival of reefs depends on limiting the warming of the oceans.`,
    questions: [
      { q: "What is the main topic of the passage?", o: ["How coral skeletons are formed", "The causes and effects of coral bleaching and possible responses", "The variety of species living on reefs", "The history of coral research"], a: 1, t: "main", e: "Bacaan menjelaskan kemitraan koral-alga, pemutihan, dan responsnya." },
      { q: "According to paragraph 1, coral reefs are significant because they", o: ["cover most of the ocean floor", "support about a quarter of marine species", "produce calcium for other animals", "grow very quickly"], a: 1, t: "detail", e: "'support roughly a quarter of all marine species'." },
      { q: "The word \"secrete\" in paragraph 1 is closest in meaning to", o: ["hide", "produce and release", "destroy", "absorb"], a: 1, t: "vocab", e: "secrete = mengeluarkan (zat)." },
      { q: "According to paragraph 2, what do the algae receive from the coral?", o: ["Sunlight", "Food", "Shelter and nutrients", "Color"], a: 2, t: "detail", e: "Koral memberi tempat tinggal dan nutrisi." },
      { q: "Why does a bleached coral appear white?", o: ["It is covered with salt", "Its transparent tissue reveals the skeleton", "The algae turn white", "It has died"], a: 1, t: "detail", e: "Jaringan menjadi transparan sehingga kerangka putih terlihat." },
      { q: "The word \"it\" in paragraph 3 (\"it may recover\") refers to", o: ["the algae", "the coral", "the temperature", "the skeleton"], a: 1, t: "ref", e: "Koral yang mungkin pulih." },
      { q: "It can be inferred from paragraph 3 that bleaching is", o: ["always fatal", "potentially reversible if conditions improve quickly", "caused by cold water", "beneficial to algae"], a: 1, t: "infer", e: "Bisa pulih bila suhu normal kembali dalam beberapa minggu." },
      { q: "According to paragraph 4, why are reefs now in greater danger?", o: ["Bleaching events occur more frequently", "Corals have stopped producing skeletons", "Algae have disappeared from the ocean", "Reefs are growing too large"], a: 0, t: "detail", e: "Peristiwa pemutihan makin sering." },
      { q: "All of the following are mentioned as responses EXCEPT", o: ["breeding heat-tolerant corals", "underwater nurseries", "transplanting coral fragments", "adding artificial algae"], a: 3, t: "not", e: "Alga buatan tidak disebut." },
      { q: "What does the author suggest in the final sentence?", o: ["Nurseries alone will save the reefs", "Controlling ocean warming is essential", "Research on reefs should stop", "Reefs will soon recover naturally"], a: 1, t: "infer", e: "Kelangsungan jangka panjang bergantung pada pembatasan pemanasan." },
    ],
  },
  {
    id: "r10", title: "The Silk Road", topic: "Sejarah",
    text: `The Silk Road was not a single road but a vast network of trade routes that connected China with Central Asia, the Middle East, and the Mediterranean world. It took its name from Chinese silk, a luxury product highly valued in Rome and elsewhere, but the routes carried far more than silk.

Merchants rarely traveled the entire distance. Instead, goods passed from trader to trader in a series of shorter journeys, with each merchant adding to the price. Caravans of camels crossed deserts and mountain passes, stopping at oasis cities such as Samarkand and Kashgar, which grew wealthy by providing food, water, and markets.

Westward-moving goods included silk, porcelain, tea, and paper, while horses, glassware, wool, and precious metals traveled east. Equally important was the exchange of ideas. Buddhism spread from India into China along these routes, and technologies such as papermaking gradually moved west. Mathematical knowledge, artistic styles, and new crops also crossed the continent.

The routes carried unwanted passengers as well. Historians believe that the plague known as the Black Death, which killed a large portion of Europe's population in the fourteenth century, spread partly along trade routes connecting Asia and Europe.

The importance of the overland routes declined after the fifteenth century, when European sailors developed sea routes to Asia. Ships could carry much larger cargoes at lower cost than camel caravans. Nevertheless, the Silk Road remains a powerful symbol of cultural exchange, and the term is still used today to describe projects that connect distant regions.`,
    questions: [
      { q: "What does the passage mainly discuss?", o: ["The production of silk in China", "The trade network known as the Silk Road and its effects", "The life of merchants in Samarkand", "The history of the Black Death"], a: 1, t: "main", e: "Fokus pada jaringan dagang dan dampaknya." },
      { q: "According to paragraph 1, why was the network called the Silk Road?", o: ["It was paved with silk", "Chinese silk was a highly valued product carried on it", "Only silk was traded", "Silk merchants built it"], a: 1, t: "detail", e: "Namanya dari sutra Tiongkok yang bernilai tinggi." },
      { q: "According to paragraph 2, how did most goods travel?", o: ["One merchant carried them the whole way", "They passed through many traders over shorter distances", "By sea", "By government messengers"], a: 1, t: "detail", e: "Berpindah dari pedagang ke pedagang." },
      { q: "Why does the author mention Samarkand and Kashgar?", o: ["As examples of oasis cities that prospered from trade", "As the starting points of the Silk Road", "To describe mountain passes", "To show where silk was made"], a: 0, t: "purpose", e: "Kota oasis yang makmur." },
      { q: "The word \"Equally\" in paragraph 3 indicates that the exchange of ideas was", o: ["less important than trade", "as important as the exchange of goods", "unimportant", "completely separate from trade"], a: 1, t: "vocab", e: "Sama pentingnya dengan barang." },
      { q: "According to paragraph 3, which of the following moved from India into China?", o: ["Papermaking", "Buddhism", "Glassware", "Horses"], a: 1, t: "detail", e: "Buddhisme menyebar dari India ke Tiongkok." },
      { q: "The phrase \"unwanted passengers\" in paragraph 4 refers to", o: ["thieves", "disease", "soldiers", "slaves"], a: 1, t: "ref", e: "Wabah (Black Death)." },
      { q: "According to paragraph 5, why did the overland routes decline?", o: ["The Black Death ended trade", "Sea routes became cheaper and could carry more", "China banned silk exports", "Camels became scarce"], a: 1, t: "detail", e: "Kapal membawa lebih banyak dengan biaya lebih rendah." },
      { q: "The word \"Nevertheless\" in paragraph 5 is closest in meaning to", o: ["Therefore", "In spite of that", "For example", "Finally"], a: 1, t: "vocab", e: "Meskipun demikian." },
      { q: "Which of the following is NOT mentioned as a westward-moving good?", o: ["Silk", "Porcelain", "Wool", "Tea"], a: 2, t: "not", e: "Wol bergerak ke timur." },
    ],
  },
  {
    id: "r11", title: "Gutenberg and the Printing Press", topic: "Teknologi",
    text: `Before the middle of the fifteenth century, books in Europe were copied by hand, usually by monks or professional scribes. Producing a single book could take months, and as a result books were rare and expensive. Most people never owned one.

Around 1450, Johannes Gutenberg, a goldsmith from Mainz in present-day Germany, developed a printing system that transformed the production of books. Printing itself was not new; it had been practiced in East Asia for centuries, and movable type had been invented in China and Korea. Gutenberg's achievement was to combine several innovations into an efficient process suited to European alphabets.

His system used individual metal letters cast in a hand mold, which allowed large numbers of identical pieces of type to be produced quickly. He also developed an oil-based ink that stuck well to metal and adapted a screw press, similar to those used for making wine, to press paper evenly against the inked type. With this method, a small team could produce hundreds of copies of a page.

The effects were dramatic. By 1500, printing presses were operating in more than 200 European cities, and millions of books had been printed. Prices fell, and literacy gradually increased. Scientists could share their findings more quickly and accurately, since every copy of a printed text was the same. Some historians argue that printing helped make possible the scientific revolution and the religious reforms of the sixteenth century.

Not everyone welcomed the new technology. Some scribes lost their livelihoods, and authorities worried that printing would spread ideas they considered dangerous. Their fears were not unfounded: printed pamphlets became a powerful tool for spreading new political and religious ideas.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["The life of monks in medieval Europe", "Gutenberg's printing system and its impact", "The invention of paper in China", "Wine-making technology"], a: 1, t: "main", e: "Sistem cetak Gutenberg dan dampaknya." },
      { q: "According to paragraph 1, why were books expensive before 1450?", o: ["Paper was not available", "They were copied by hand, which took a long time", "Only kings could buy them", "They were imported from Asia"], a: 1, t: "detail", e: "Disalin tangan berbulan-bulan." },
      { q: "According to paragraph 2, what was Gutenberg's main achievement?", o: ["Inventing printing", "Inventing movable type", "Combining several innovations into an efficient system", "Building the first library"], a: 2, t: "detail", e: "Menggabungkan beberapa inovasi." },
      { q: "Why does the author mention East Asia in paragraph 2?", o: ["To show that printing existed before Gutenberg", "To explain where Gutenberg studied", "To describe Asian alphabets", "To criticize Gutenberg"], a: 0, t: "purpose", e: "Percetakan sudah ada lebih dulu di Asia Timur." },
      { q: "The word \"identical\" in paragraph 3 is closest in meaning to", o: ["different", "exactly the same", "heavy", "decorated"], a: 1, t: "vocab", e: "identical = sama persis." },
      { q: "According to paragraph 3, the screw press was adapted from", o: ["goldsmith tools", "wine-making equipment", "Korean machines", "weaving looms"], a: 1, t: "detail", e: "Mirip alat pembuat anggur." },
      { q: "According to paragraph 4, how did printing help scientists?", o: ["It paid them higher salaries", "Every copy of a text was the same, so findings spread accurately", "It replaced experiments", "It allowed them to work in monasteries"], a: 1, t: "detail", e: "Salinan identik → akurat." },
      { q: "The word \"Their\" in paragraph 5 refers to", o: ["scribes'", "authorities'", "historians'", "scientists'"], a: 1, t: "ref", e: "Kekhawatiran pihak berwenang." },
      { q: "It can be inferred from paragraph 5 that some authorities", o: ["supported all new ideas", "tried to control what was printed", "worked as printers", "wanted more scribes"], a: 1, t: "infer", e: "Mereka khawatir ide berbahaya menyebar." },
      { q: "Which of the following is NOT mentioned as an effect of printing?", o: ["Lower book prices", "Increased literacy", "Faster sharing of scientific findings", "The end of handwriting"], a: 3, t: "not", e: "Tulisan tangan tidak berakhir." },
    ],
  },
  {
    id: "r12", title: "The Hawaiian Islands", topic: "Geologi",
    text: `The Hawaiian Islands lie in the middle of the Pacific Ocean, thousands of kilometers from the nearest continent. Unlike most volcanoes, which form near the edges of tectonic plates, the Hawaiian volcanoes rise from the middle of the Pacific Plate. Geologists explain their origin with the idea of a hot spot.

A hot spot is a place where an unusually hot plume of material rises from deep within the Earth's mantle. As the plume nears the surface, it melts rock and produces magma, which erupts on the seafloor. Over hundreds of thousands of years, repeated eruptions build a volcano tall enough to break the surface of the ocean and form an island.

The hot spot itself stays in roughly the same position, but the Pacific Plate moves slowly northwest, at a rate of several centimeters per year. As the plate moves, each volcano is carried away from the hot spot, and its supply of magma is cut off. A new volcano then begins to form over the hot spot. The result is a chain of islands that become progressively older toward the northwest.

This pattern can be seen clearly in the islands' geology. The Big Island of Hawaii, at the southeastern end of the chain, is the youngest and still has active volcanoes. Kauai, farther northwest, is several million years old and has been deeply carved by erosion. Beyond Kauai, older volcanoes have been worn down below sea level.

The process continues today. About 35 kilometers off the southeast coast of the Big Island, a new undersea volcano called Kamaʻehuakanaloa (formerly Loihi) is growing. Scientists estimate that it may reach the surface in tens of thousands of years.`,
    questions: [
      { q: "What is the main purpose of the passage?", o: ["To describe tourist attractions in Hawaii", "To explain how the Hawaiian Islands formed", "To compare Hawaii with other islands", "To warn about volcanic eruptions"], a: 1, t: "main", e: "Menjelaskan pembentukan kepulauan lewat hot spot." },
      { q: "According to paragraph 1, what is unusual about the Hawaiian volcanoes?", o: ["They are the tallest in the world", "They form in the middle of a plate", "They never erupt", "They are made of ice"], a: 1, t: "detail", e: "Terbentuk di tengah lempeng." },
      { q: "According to paragraph 2, a hot spot is", o: ["a hot area on the ocean surface", "a place where hot material rises from the mantle", "the edge of a tectonic plate", "an active island"], a: 1, t: "detail", e: "Tempat naiknya material panas dari mantel." },
      { q: "The word \"repeated\" in paragraph 2 is closest in meaning to", o: ["occurring again and again", "powerful", "sudden", "rare"], a: 0, t: "vocab", e: "repeated = berulang." },
      { q: "According to paragraph 3, why does a volcano stop growing?", o: ["The ocean cools it", "The plate carries it away from the hot spot", "The hot spot moves away", "Erosion destroys it"], a: 1, t: "detail", e: "Lempeng membawanya menjauh." },
      { q: "The word \"its\" in paragraph 3 refers to", o: ["the plate's", "each volcano's", "the hot spot's", "the island chain's"], a: 1, t: "ref", e: "Pasokan magma gunung itu." },
      { q: "According to paragraph 4, which island is the youngest?", o: ["Kauai", "The Big Island of Hawaii", "The islands beyond Kauai", "All are the same age"], a: 1, t: "detail", e: "Big Island paling muda." },
      { q: "It can be inferred that islands farther northwest are", o: ["more volcanically active", "older and more eroded", "higher above sea level", "closer to the hot spot"], a: 1, t: "infer", e: "Makin ke barat laut makin tua dan tererosi." },
      { q: "Why does the author mention Kamaʻehuakanaloa?", o: ["To show that the process is still continuing", "To describe a famous beach", "To explain erosion", "To give an example of an extinct volcano"], a: 0, t: "purpose", e: "Gunung bawah laut yang masih tumbuh." },
      { q: "How is the information in the passage organized?", o: ["A process is explained and supported with evidence", "Two opposing theories are compared", "Events are described in reverse order", "A problem is followed by solutions"], a: 0, t: "org", e: "Proses → bukti di pulau → proses masih berlanjut." },
    ],
  },
  {
    id: "r13", title: "How Salmon Find Their Way Home", topic: "Biologi",
    text: `Pacific salmon have one of the most remarkable life cycles in the animal world. They hatch in freshwater streams, migrate to the ocean, and spend several years feeding and growing there. Then, when they are ready to reproduce, most return to the very stream where they were born, sometimes traveling more than a thousand kilometers. After spawning, they die.

How salmon navigate such great distances has long fascinated scientists. Research suggests that they rely on different senses at different stages of the journey. In the open ocean, salmon appear to use the Earth's magnetic field. Experiments have shown that young salmon respond to magnetic conditions similar to those found at different locations in the ocean, which suggests that they inherit a kind of magnetic map.

Once salmon reach the coast and enter freshwater, their sense of smell takes over. Each stream has a distinctive chemical signature, shaped by the soil, plants, and rocks in the area. Young salmon appear to memorize this scent before they leave for the sea. Years later, they follow the familiar odor upstream, choosing the correct branch at each fork in the river. In one classic experiment, salmon whose sense of smell had been blocked were much less successful at finding their home streams.

The journey upstream is exhausting. Salmon stop eating once they enter freshwater and must swim against strong currents, leap waterfalls, and avoid predators such as bears and eagles. Dams create additional obstacles, and many rivers now have fish ladders—a series of small pools that allow salmon to climb past the barriers.

The salmon's return also benefits the surrounding ecosystem. Their bodies bring nutrients from the ocean into forests, where they feed animals and fertilize the soil.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["The diet of salmon in the ocean", "How salmon navigate back to their birthplace and the challenges they face", "The construction of dams", "Bears that hunt salmon"], a: 1, t: "main", e: "Navigasi dan perjalanan pulang salmon." },
      { q: "According to paragraph 1, what happens after salmon spawn?", o: ["They return to the ocean", "They die", "They migrate to another stream", "They hibernate"], a: 1, t: "detail", e: "Setelah bertelur, mati." },
      { q: "According to paragraph 2, salmon use the Earth's magnetic field mainly", o: ["in streams", "in the open ocean", "while spawning", "when avoiding predators"], a: 1, t: "detail", e: "Di laut lepas." },
      { q: "The word \"inherit\" in paragraph 2 is closest in meaning to", o: ["learn from parents by watching", "are born with", "lose", "create"], a: 1, t: "vocab", e: "inherit = mewarisi (bawaan lahir)." },
      { q: "According to paragraph 3, each stream has a distinctive", o: ["temperature", "chemical signature", "color", "sound"], a: 1, t: "detail", e: "Tanda kimia khas." },
      { q: "Why does the author mention the experiment in paragraph 3?", o: ["To show that smell is important for finding home streams", "To explain how dams work", "To describe salmon diets", "To show that salmon are blind"], a: 0, t: "purpose", e: "Salmon tanpa penciuman lebih sulit menemukan sungai asal." },
      { q: "The word \"they\" in paragraph 3 (\"they follow the familiar odor\") refers to", o: ["streams", "salmon", "scientists", "rocks"], a: 1, t: "ref", e: "Salmon." },
      { q: "According to paragraph 4, fish ladders are designed to", o: ["feed salmon", "help salmon pass dams", "protect salmon from bears", "measure salmon populations"], a: 1, t: "detail", e: "Membantu melewati bendungan." },
      { q: "Which of the following is NOT mentioned as a difficulty salmon face upstream?", o: ["Strong currents", "Predators", "Waterfalls", "Lack of oxygen"], a: 3, t: "not", e: "Kekurangan oksigen tidak disebut." },
      { q: "What can be inferred from the final paragraph?", o: ["Salmon harm forest ecosystems", "Salmon transfer ocean nutrients to land ecosystems", "Forests provide food for salmon", "Bears no longer eat salmon"], a: 1, t: "infer", e: "Tubuh salmon membawa nutrien laut ke hutan." },
    ],
  },
  {
    id: "r14", title: "The Harlem Renaissance", topic: "Seni & Sastra",
    text: `During the 1920s, the Harlem neighborhood of New York City became the center of an extraordinary flowering of African American art, literature, and music. This movement, later called the Harlem Renaissance, grew out of the Great Migration, in which hundreds of thousands of African Americans moved from the rural South to cities in the North in search of better jobs and greater freedom.

Harlem attracted writers, painters, musicians, and intellectuals from across the country and the Caribbean. Poets such as Langston Hughes celebrated everyday Black life and drew on the rhythms of jazz and the blues. Novelists including Zora Neale Hurston recorded the speech and folklore of Southern communities. Painters like Aaron Douglas developed a bold visual style that combined modern design with African themes.

Music was at the heart of the movement. Jazz clubs and theaters in Harlem drew large audiences, both Black and white, and performers such as Duke Ellington became nationally famous. Through radio and records, the music of Harlem reached listeners far beyond New York.

The movement was also shaped by a desire to challenge negative stereotypes. Many artists and thinkers believed that cultural achievement could change public attitudes and strengthen the demand for civil rights. Magazines and newspapers published by African American organizations gave young writers a place to publish their work and debate ideas.

The Great Depression, which began in 1929, brought hard times to Harlem, and the movement gradually lost its momentum during the 1930s. Its influence, however, proved lasting. The works of the Harlem Renaissance became part of the American literary canon, and the movement inspired later generations of artists and the civil rights activists of the 1950s and 1960s.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["The history of jazz clubs", "A cultural movement centered in Harlem in the 1920s", "The life of Langston Hughes", "The Great Depression in New York"], a: 1, t: "main", e: "Gerakan budaya Harlem Renaissance." },
      { q: "According to paragraph 1, the Harlem Renaissance grew out of", o: ["the Great Depression", "the Great Migration", "a government program", "World War II"], a: 1, t: "detail", e: "Lahir dari Great Migration." },
      { q: "According to paragraph 2, Zora Neale Hurston is known for", o: ["painting murals", "recording the speech and folklore of Southern communities", "leading a jazz band", "publishing magazines"], a: 1, t: "detail", e: "Mencatat tuturan dan cerita rakyat Selatan." },
      { q: "The word \"bold\" in paragraph 2 is closest in meaning to", o: ["striking", "faded", "traditional", "tiny"], a: 0, t: "vocab", e: "bold = mencolok, berani." },
      { q: "Why does the author mention radio and records in paragraph 3?", o: ["To explain how Harlem's music spread widely", "To criticize technology", "To describe Duke Ellington's childhood", "To show that clubs closed"], a: 0, t: "purpose", e: "Musik Harlem menjangkau pendengar jauh." },
      { q: "According to paragraph 4, many artists believed that cultural achievement could", o: ["make them wealthy", "change public attitudes and support civil rights", "end the Great Migration", "replace politics"], a: 1, t: "detail", e: "Mengubah sikap publik dan memperkuat tuntutan hak sipil." },
      { q: "The word \"Its\" in paragraph 5 refers to", o: ["the Great Depression's", "the movement's", "Harlem's", "the canon's"], a: 1, t: "ref", e: "Pengaruh gerakan." },
      { q: "According to paragraph 5, why did the movement lose momentum?", o: ["Artists moved to Europe", "The Great Depression brought hard times", "Jazz became unpopular", "The government banned it"], a: 1, t: "detail", e: "Depresi Besar." },
      { q: "It can be inferred that the Harlem Renaissance", o: ["had little lasting effect", "influenced the civil rights movement", "was limited to music", "was supported mainly by Southern farmers"], a: 1, t: "infer", e: "Menginspirasi aktivis hak sipil." },
      { q: "Which of the following is NOT mentioned as part of the movement?", o: ["Poetry", "Painting", "Film directing", "Music"], a: 2, t: "not", e: "Penyutradaraan film tidak disebut." },
    ],
  },
  {
    id: "r15", title: "Vertical Farming", topic: "Pertanian",
    text: `By 2050, the world's population is expected to approach ten billion, and a growing share of people will live in cities. Feeding them will require producing more food without destroying more forests or using more scarce water. One proposed solution is vertical farming: growing crops in stacked layers inside buildings.

Most vertical farms do not use soil. Instead, plants grow in nutrient-rich water (hydroponics) or are sprayed with a fine nutrient mist (aeroponics). Light comes from energy-efficient LED lamps that can be adjusted to the wavelengths plants use most effectively. Sensors and computers monitor temperature, humidity, and nutrient levels around the clock.

Supporters point to several advantages. Because conditions are controlled, crops can be grown all year regardless of weather. Vertical farms use far less water than traditional fields, since water is recycled rather than lost to evaporation or runoff. Pesticides are rarely needed in a sealed indoor environment. And because farms can be located in or near cities, fresh produce travels shorter distances to consumers.

Critics, however, highlight the drawbacks. Artificial lighting and climate control consume large amounts of electricity, which can make vertical farming expensive and, depending on the energy source, not necessarily better for the climate. So far, the method works best for leafy greens and herbs, which grow quickly and are light; staple crops such as wheat and rice require too much space and light to be grown profitably indoors. Several high-profile vertical farming companies have closed because of high costs.

Most experts see vertical farming not as a replacement for traditional agriculture but as a complement to it. As LED technology improves and renewable energy becomes cheaper, its role may grow.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["The history of agriculture", "The advantages and limitations of vertical farming", "How LED lamps are made", "Population growth in cities"], a: 1, t: "main", e: "Kelebihan dan keterbatasan vertical farming." },
      { q: "According to paragraph 2, hydroponics involves growing plants", o: ["in sand", "in nutrient-rich water", "on rooftops", "in the dark"], a: 1, t: "detail", e: "Dalam air kaya nutrisi." },
      { q: "The word \"monitor\" in paragraph 2 is closest in meaning to", o: ["observe and check", "increase", "ignore", "replace"], a: 0, t: "vocab", e: "monitor = memantau." },
      { q: "According to paragraph 3, why do vertical farms use less water?", o: ["Plants need less water indoors", "Water is recycled", "They use seawater", "They grow only cacti"], a: 1, t: "detail", e: "Air didaur ulang." },
      { q: "Which of the following is NOT mentioned as an advantage?", o: ["Year-round production", "Less water use", "Lower electricity costs", "Shorter transport distances"], a: 2, t: "not", e: "Justru listriknya mahal." },
      { q: "According to paragraph 4, which crops are best suited to vertical farming?", o: ["Wheat and rice", "Leafy greens and herbs", "Fruit trees", "Potatoes"], a: 1, t: "detail", e: "Sayuran daun dan herba." },
      { q: "The word \"which\" in paragraph 4 (\"which grow quickly\") refers to", o: ["staple crops", "leafy greens and herbs", "companies", "lights"], a: 1, t: "ref", e: "Sayuran daun dan herba." },
      { q: "Why does the author mention companies that have closed?", o: ["To show that high costs are a real challenge", "To praise their technology", "To explain hydroponics", "To compare cities"], a: 0, t: "purpose", e: "Biaya tinggi adalah tantangan nyata." },
      { q: "It can be inferred that vertical farming's climate benefit depends partly on", o: ["the source of electricity", "the color of the buildings", "the number of workers", "the type of soil"], a: 0, t: "infer", e: "Tergantung sumber energi." },
      { q: "What is the author's overall view?", o: ["Vertical farming will soon replace traditional farming", "Vertical farming is a useful complement with growing potential", "Vertical farming is a complete failure", "Vertical farming should be banned"], a: 1, t: "infer", e: "Pelengkap yang perannya bisa tumbuh." },
    ],
  },
  {
    id: "r16", title: "How Children Learn Language", topic: "Psikologi & Bahasa",
    text: `Children around the world learn to speak their native language with remarkable speed and without formal instruction. By the age of five, most children have mastered the basic grammar of their language and know thousands of words. How they accomplish this has been one of the central questions of linguistics and psychology.

Language development follows a similar sequence across cultures. In the first months of life, babies coo and then begin to babble, repeating syllables such as "ba-ba" or "da-da." Around their first birthday, many produce their first recognizable words. Between eighteen months and two years, vocabulary often grows rapidly, and children begin to combine words into short phrases such as "more milk."

As children start to form sentences, they make revealing errors. An English-speaking child might say "I goed" or "two mouses." These mistakes are interesting because children have probably never heard adults say them. Instead, the errors suggest that children are discovering rules, such as adding "-ed" for the past tense, and then applying them too broadly. This process is called overregularization.

Researchers disagree about how much of this ability is innate. The linguist Noam Chomsky argued that humans are born with a mental capacity specifically designed for language, which explains why children learn so quickly from limited input. Other researchers emphasize the role of experience, pointing out that children hear millions of words in their early years and are skilled at detecting statistical patterns in speech.

Most scientists now agree that both biology and environment matter. Studies show that children whose caregivers talk with them frequently tend to develop larger vocabularies, which highlights the importance of conversation in early childhood.`,
    questions: [
      { q: "What is the main topic of the passage?", o: ["How adults learn foreign languages", "How young children acquire their first language", "The life of Noam Chomsky", "Differences between English and other languages"], a: 1, t: "main", e: "Pemerolehan bahasa pertama pada anak." },
      { q: "According to paragraph 1, by age five most children", o: ["can read and write", "have mastered basic grammar", "speak two languages", "stop learning new words"], a: 1, t: "detail", e: "Menguasai tata bahasa dasar." },
      { q: "According to paragraph 2, babbling involves", o: ["forming complete sentences", "repeating syllables", "reading books", "crying"], a: 1, t: "detail", e: "Mengulang suku kata." },
      { q: "Why does the author mention \"I goed\" and \"two mouses\"?", o: ["As examples of errors that show children are learning rules", "To show that children copy adults exactly", "To criticize parents", "To describe babbling"], a: 0, t: "purpose", e: "Contoh overregularization." },
      { q: "The word \"revealing\" in paragraph 3 is closest in meaning to", o: ["informative", "embarrassing", "rare", "careless"], a: 0, t: "vocab", e: "revealing = mengungkapkan sesuatu." },
      { q: "According to paragraph 3, overregularization means", o: ["using rules too widely", "learning too many words", "speaking too quickly", "refusing to speak"], a: 0, t: "detail", e: "Menerapkan aturan terlalu luas." },
      { q: "According to paragraph 4, Chomsky believed that", o: ["language is learned only from experience", "humans are born with a capacity for language", "children learn slowly", "grammar is not important"], a: 1, t: "detail", e: "Manusia lahir dengan kapasitas bahasa." },
      { q: "The word \"which\" in paragraph 4 (\"which explains why\") refers to", o: ["limited input", "an innate mental capacity for language", "experience", "statistical patterns"], a: 1, t: "ref", e: "Kapasitas mental bawaan." },
      { q: "It can be inferred from paragraph 5 that parents can support language development by", o: ["avoiding conversation", "talking with their children often", "teaching grammar rules formally", "using only simple words"], a: 1, t: "infer", e: "Sering mengajak bicara." },
      { q: "How does the author present the debate in paragraph 4?", o: ["By presenting two viewpoints", "By listing historical dates", "By describing an experiment step by step", "By rejecting both views"], a: 0, t: "org", e: "Dua sudut pandang: bawaan vs pengalaman." },
    ],
  },
];

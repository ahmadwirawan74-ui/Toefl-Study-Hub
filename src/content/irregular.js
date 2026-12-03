// Kata kerja tak beraturan: V1|V2|V3|arti. Bentuk alternatif dipisah "/".
export const IRREGULAR_RAW = `
arise|arose|arisen|muncul, timbul
awake|awoke|awoken|bangun
be|was/were|been|adalah, berada
bear|bore|borne/born|menanggung; melahirkan
beat|beat|beaten|memukul; mengalahkan
become|became|become|menjadi
begin|began|begun|memulai
bend|bent|bent|membengkokkan
bet|bet|bet|bertaruh
bind|bound|bound|mengikat
bite|bit|bitten|menggigit
bleed|bled|bled|berdarah
blow|blew|blown|meniup
break|broke|broken|memecahkan
breed|bred|bred|mengembangbiakkan
bring|brought|brought|membawa
broadcast|broadcast|broadcast|menyiarkan
build|built|built|membangun
burn|burned/burnt|burned/burnt|membakar
burst|burst|burst|meledak
buy|bought|bought|membeli
cast|cast|cast|melempar; memerankan
catch|caught|caught|menangkap
choose|chose|chosen|memilih
cling|clung|clung|berpegang erat
come|came|come|datang
cost|cost|cost|berharga, menghabiskan biaya
creep|crept|crept|merayap
cut|cut|cut|memotong
deal|dealt|dealt|menangani
dig|dug|dug|menggali
do|did|done|melakukan
draw|drew|drawn|menggambar; menarik
dream|dreamed/dreamt|dreamed/dreamt|bermimpi
drink|drank|drunk|minum
drive|drove|driven|mengemudi
dwell|dwelt/dwelled|dwelt/dwelled|tinggal, berdiam
eat|ate|eaten|makan
fall|fell|fallen|jatuh
feed|fed|fed|memberi makan
feel|felt|felt|merasa
fight|fought|fought|berkelahi, berjuang
find|found|found|menemukan
flee|fled|fled|melarikan diri
fling|flung|flung|melemparkan
fly|flew|flown|terbang
forbid|forbade|forbidden|melarang
forecast|forecast|forecast|meramalkan
foresee|foresaw|foreseen|meramalkan
forget|forgot|forgotten|lupa
forgive|forgave|forgiven|memaafkan
freeze|froze|frozen|membeku
get|got|got/gotten|mendapat
give|gave|given|memberi
go|went|gone|pergi
grind|ground|ground|menggiling
grow|grew|grown|tumbuh
hang|hung|hung|menggantung
have|had|had|mempunyai
hear|heard|heard|mendengar
hide|hid|hidden|bersembunyi
hit|hit|hit|memukul
hold|held|held|memegang
hurt|hurt|hurt|melukai
keep|kept|kept|menyimpan, menjaga
kneel|knelt/kneeled|knelt/kneeled|berlutut
know|knew|known|mengetahui
lay|laid|laid|meletakkan
lead|led|led|memimpin
lean|leaned/leant|leaned/leant|bersandar
leap|leaped/leapt|leaped/leapt|melompat
learn|learned/learnt|learned/learnt|belajar
leave|left|left|meninggalkan
lend|lent|lent|meminjamkan
let|let|let|membiarkan
lie|lay|lain|berbaring
light|lit/lighted|lit/lighted|menyalakan
lose|lost|lost|kehilangan
make|made|made|membuat
mean|meant|meant|bermaksud
meet|met|met|bertemu
mislead|misled|misled|menyesatkan
mistake|mistook|mistaken|salah mengira
misunderstand|misunderstood|misunderstood|salah paham
overcome|overcame|overcome|mengatasi
overtake|overtook|overtaken|menyalip
pay|paid|paid|membayar
prove|proved|proven/proved|membuktikan
put|put|put|meletakkan
quit|quit|quit|berhenti
read|read|read|membaca
rid|rid|rid|menyingkirkan
ride|rode|ridden|mengendarai
ring|rang|rung|berdering
rise|rose|risen|naik, terbit
run|ran|run|berlari
say|said|said|berkata
see|saw|seen|melihat
seek|sought|sought|mencari
sell|sold|sold|menjual
send|sent|sent|mengirim
set|set|set|mengatur, menetapkan
sew|sewed|sewn/sewed|menjahit
shake|shook|shaken|menggoyang
shed|shed|shed|melepaskan, merontokkan
shine|shone|shone|bersinar
shoot|shot|shot|menembak
show|showed|shown|menunjukkan
shrink|shrank|shrunk|menyusut
shut|shut|shut|menutup
sing|sang|sung|bernyanyi
sink|sank|sunk|tenggelam
sit|sat|sat|duduk
sleep|slept|slept|tidur
slide|slid|slid|meluncur
sling|slung|slung|menyandang
smell|smelled/smelt|smelled/smelt|mencium bau
speak|spoke|spoken|berbicara
speed|sped|sped|melaju
spell|spelled/spelt|spelled/spelt|mengeja
spend|spent|spent|menghabiskan
spill|spilled/spilt|spilled/spilt|menumpahkan
spin|spun|spun|berputar
spit|spat/spit|spat/spit|meludah
split|split|split|membelah
spoil|spoiled/spoilt|spoiled/spoilt|merusak, memanjakan
spread|spread|spread|menyebarkan
spring|sprang|sprung|melompat, memancar
stand|stood|stood|berdiri
steal|stole|stolen|mencuri
stick|stuck|stuck|menempel
sting|stung|stung|menyengat
stink|stank|stunk|berbau busuk
strike|struck|struck|memukul; mogok
string|strung|strung|merangkai
strive|strove|striven|berusaha keras
swear|swore|sworn|bersumpah
sweep|swept|swept|menyapu
swell|swelled|swollen|membengkak
swim|swam|swum|berenang
swing|swung|swung|berayun
take|took|taken|mengambil
teach|taught|taught|mengajar
tear|tore|torn|merobek
tell|told|told|memberi tahu
think|thought|thought|berpikir
throw|threw|thrown|melempar
thrust|thrust|thrust|mendorong
tread|trod|trodden|menginjak
undergo|underwent|undergone|mengalami
understand|understood|understood|memahami
undertake|undertook|undertaken|melaksanakan
upset|upset|upset|membuat kecewa
wake|woke|woken|bangun
wear|wore|worn|memakai
weave|wove|woven|menenun
weep|wept|wept|menangis
win|won|won|menang
wind|wound|wound|memutar, melilit
withdraw|withdrew|withdrawn|menarik (mundur)
withstand|withstood|withstood|menahan
wring|wrung|wrung|memeras
write|wrote|written|menulis
`;

export function parseIrregular() {
  const out = [];
  for (const raw of IRREGULAR_RAW.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const [v1, v2, v3, m] = line.split("|");
    const pattern = v1 === v2.split("/")[0] && v2.split("/")[0] === v3.split("/")[0] ? "AAA" : v2.split("/")[0] === v3.split("/")[0] ? "ABB" : v1 === v3.split("/")[0] ? "ABA" : "ABC";
    out.push({ id: "ir:" + v1, v1, v2, v3, m, pattern });
  }
  return out;
}

# المرحلة 8: برومبتات الذكاء الاصطناعي لكل مشهد

## اقرأ هذا أولًا

- **الفيديو النهائي لم يُصنع بصور مولّدة.** كل لقطة مرسومة بالكود كرسوم متجهة، والأسباب في `08_assembly_and_qa.md`.
- **هذه البرومبتات بديل جاهز** لمن يريد إعادة إنتاج لقطات بأدوات توليد الصور والفيديو، أو يعمل الصورة المصغرة.
- **مكتوبة بالإنجليزية** لأن أدوات التوليد تفهمها أفضل، وتطابق الهوية في `03_style_guide.md`.

### القواعد

1. **لا نص داخل الصور.** كل النصوص العربية تُضاف في المونتاج، والبرومبت السلبي يمنع الحروف.
2. **ابدأ بـ `[STYLE]`** في كل برومبت، ثم ورقة الشخصية عند ظهورها.
3. **ثبات الشخصيات:** ولّد ورقة كل شخصية مرة واحدة، واستعملها مرجعًا في كل لقطة، وثبّت الـ seed قدر الإمكان.
4. **لا ملامح حقيقية.** الشخصيات عامة، ولا تستعمل صور أشخاص حقيقيين كمرجع.
5. **قبل النوم:** لا دم، ولا سلاح مصوَّب، ولا وجوه مرعوبة، ولا إضاءة صارخة.
6. **المقاس:** 16:9 بدقة 1920×1080 أو أعلى. للفيديو، ولّد الإطار الأول صورة، ثم حرّكه ببرومبت `Motion` في مقاطع من 5 إلى 10 ثوانٍ.

---

## دليل الأسلوب

### `[STYLE]`
```text
2D semi-realistic animated illustration for adults, calm cinematic storytelling, flat clean shapes with soft
cel shading on one side of faces and bodies, no harsh outlines, warm low-key lighting, gentle film grain,
Upper Egypt in the late 1990s (sugarcane fields, palm trees, rocky mountains, the Nile, mud-brick houses),
muted palette: night navy #0B1020 to #1B2A4A, cliff blue-grey #1C2230, dark cane green #10241C,
river blue #1D3550, fire amber #F2A33A and #FFD27A, wood brown #6B4A2E, cream #F3E9D6,
bedtime-friendly mood, quiet, safe, no gore, no visible violence, 16:9, empty space for captions
```

### `[NEGATIVE]` (مع كل برومبت)
```text
text, letters, arabic script, words, captions, logo, watermark, signature, blood, gore, injury, weapon aimed,
gun pointed at anyone, muzzle flash, explosion, screaming faces, horror, jump scare, neon, harsh flash,
photo-realistic faces, real person likeness, extra fingers, deformed hands, cluttered background
```

### `Motion` (للفيديو)
```text
very slow camera push-in, subtle breathing and blinking, gentle fire flicker, slow smoke rising,
soft water shimmer, sugarcane swaying in light wind, no fast moves, no shake, no flashes, 24-30 fps
```

## أوراق الشخصيات

```text
[OFFICER] Egyptian police detective, 35, light moustache, short black hair, calm determined eyes,
classic beige shirt by day; brown jacket over the beige shirt at night, dark trousers
[FUGITIVE] Upper-Egyptian man, 45, dark brown skin, irregular black beard, white turban, worn grey galabeya,
heavy build, sharp brows, tired but dignified, holds himself still and calm
[UNCLE] thin rural man, 30, light moustache, striped grey-green galabeya
[BOY1] Egyptian boy, 7, short black hair, light blue galabeya, big curious eyes
[SISTER] Egyptian girl, 15, modest long purple dress, dark purple headscarf, gentle face
[FATHER] tired Egyptian man, 38, moustache, dark circles under the eyes, beige galabeya
[KIDNAPPER] harsh-faced man, 35, dark turban, black galabeya, moustache, stern brows (no weapon in hand)
[BOY2] Egyptian boy, 7, red winter sweater, dark trousers, short hair
[DETECTIVES] 1990s Egyptian plain-clothes detectives, olive jackets, grey trousers
```

---

## المشاهد

### s01 · المفاجأة
```text
[STYLE] Night in Upper-Egyptian sugarcane fields, a small campfire in a clearing, a folded dark-red blanket on
the ground beside the fire, [FUGITIVE] standing calmly on the right, [OFFICER] approaching from the left in
silhouette, full moon over rocky mountains, stars, warm firelight on faces, wide shot
```
- **لقطات إضافية:** منظر من فوق للنيل بين الحقول بالليل. قرب على عينين الظابط في ضوء النار. قرب على إيد بترتعش فوق البطانية.
- **Motion:** دفع بطيء ناحية البطانية، ولهب يتراقص، وقصب يتمايل.

### العنوان
```text
[STYLE] Large full moon above dark rocky mountains, a band of sugarcane silhouettes in the foreground,
calm starry sky, centered empty space for a title
```

### s02 · مطاريد الجبل
```text
[STYLE] Rocky mountains of Upper Egypt at dusk, purple and orange sky, tiny distant silhouettes of men
walking along a ridge; then the same mountains at night with a lone [FUGITIVE] by a small fire
```
- **لقطة إضافية:** خريطة مصر مرسومة بسيطة (بحر، وسيناء، والنيل) مع دبوس على أسيوط، من غير أي كتابة.

### s03 · المطاردة
```text
[STYLE] Bright noon, dirt road between tall sugarcane fields, an old 1990s police pickup with plain-clothes
[DETECTIVES] in the back, ahead a rider on a brown horse — [UNCLE] with [BOY1] sitting behind him, a rifle
slung on his back (not aimed), dust in the air, wide shot
```
- **لقطات إضافية:** [OFFICER] يرفع إيده يوقف المخبرين. [BOY1] واقف لوحده على حافة القصب.

### s04 · الطفل البريء
```text
[STYLE] Police station corridor in the 1990s, pale green walls, wooden doors, [BOY1] sitting alone on a long
wooden bench swinging his legs, [OFFICER] standing nearby looking at him with compassion, soft daylight
```
- **لقطات إضافية:** صورتان قديمتان على مكتب خشب. [SISTER] تمسك إيد [BOY1]. الاثنان ماشيين للبيت في الغروب بين النخل.

### s05 · المكالمة الغامضة
```text
[STYLE] Split composition: left, a daytime police office with an old black rotary phone and a tea glass,
[OFFICER] holding the receiver, surprised; right, a dark cave lit by a lantern, [FUGITIVE] holding an old receiver
```
- **لقطة إضافية:** نتيجة حيط وشجرة بتفقد ورقها (مرور الشهور).

### s06 · بلاغ الساعة اتنين بالليل
```text
[STYLE] Freezing winter night outside a small police station, fog, a warm lamp over the door; inside, the night
office with a wall clock near half past two, [FATHER] entering, worried, [OFFICER] at his desk
```

### s07 · الحقيقة المخفية (فلاش باك)
```text
[STYLE] Warm flashback tint, Nile riverbank at night, small campfire, [FATHER] and two uncles sitting on a log,
[BOY2] playing near the water, a felucca with a white sail approaching with [KIDNAPPER] standing in it
```
- **لقطات إضافية:** إيد بتقدّم كوباية شاي. كوباية واقعة على الرمل والشاي بيتسكب. الفلوكة بتبعد في الشبورة و[BOY2] قاعد فيها.

### s08 · سباق مع الزمن
```text
[STYLE] Night riverbank, three village mediators in galabeyas facing [KIDNAPPER] beside a moored felucca,
one mediator offers a rifle lying flat across both hands (not aimed), calm and tense
```
- **لقطات إضافية:** إيد واقفة فوق خريطة مرسومة للنيل والحقول. [FATHER] قاعد على دكة قدام القسم في البرد والبخار طالع من نَفَسه.

### s09 · عودة مطرود الجبل
```text
[STYLE] Night, [OFFICER] walking alone through tall sugarcane holding a flashlight, soft beam of light ahead,
moon above, quiet; far away a tiny campfire glows between the stalks
```
- **لقطة إضافية:** البوكس بالكشافات على طريق ضلمة بين القصب.

### s10 · رد الجميل
```text
[STYLE] Close-up inside an opened dark-red blanket: [BOY2] sleeping peacefully, warm firelight on his face,
safe and calm; then [OFFICER] holding the sleeping boy wrapped in the blanket, [FUGITIVE] watching quietly
```
- **لقطة إضافية:** [FUGITIVE] بيبعد في فلوكة في شبورة الفجر، والظابط واقف على الشط شايل الطفل.

### s11 · الرسالة
```text
[STYLE] Dawn over a small police station in Upper Egypt, pink and orange sky, [FATHER] holding [BOY2] close,
[OFFICER] standing nearby smiling softly; then a calm sunrise over the Nile with a felucca
```

### s12 · سؤال الختام
```text
[STYLE] A dark office desk lit by a warm lamp, an old rotary phone and a tea glass with steam, through the
window a dark field with a tiny campfire far away, contemplative, empty space for a question at the bottom
```

### بطاقة الختام
```text
[STYLE] Night sky with stars and a full moon over dark mountains and sugarcane, a tiny campfire in the
distance, large empty centered space for title and credits
```

## الصورة المصغرة (Thumbnail)

```text
[STYLE] Dramatic but calm composition: [FUGITIVE] in the foreground right, lit by a campfire, looking at the
viewer; [OFFICER] on the left kneeling by a dark-red blanket next to the fire, a glimpse of a sleeping child's
face; night sky, moon, sugarcane; strong readable silhouettes; empty space at the top left for big Arabic text
```
- **النص يُضاف في المونتاج:** «المجرم اللي أنقذ الطفل!» بخط Cairo عريض، أبيض بحدّ كهرماني.

# المرحلة 8: برومبتات الذكاء الاصطناعي لكل مشهد

## اقرأ هذا أولًا

- **الفيديو النهائي لم يُصنع بصور مولّدة.** رُسمت كل لقطة بالكود كرسوم متجهة (SVG)، والأسباب في `08_assembly_and_qa.md`.
- **هذه البرومبتات بديل جاهز** لمن يريد إعادة إنتاج اللقطات أو أجزاء منها بأدوات توليد الصور والفيديو، أو يعمل صورة مصغرة.
- **كُتبت لتطابق الهوية البصرية نفسها:** الألوان والشخصيات والأماكن الموصوفة في `03_style_guide.md` و`04_storyboard.md`.

### القواعد

1. **لا نص داخل الصور.** كل النصوص العربية (اللافتات، والفقاعات، والأختام، والأرقام) تُضاف في المونتاج. لذلك كل برومبت يطلب مساحة فارغة للنص، والبرومبت السلبي يمنع الحروف.
2. **ابدأ بدليل الأسلوب `[STYLE]`** في كل برومبت، ثم ورقة الشخصية (`[WAEL]` و`[MAHER]` وغيرها) عند ظهورها.
3. **ثبات الشخصيات:**
   - ولّد ورقة كل شخصية مرة واحدة.
   - استعملها مرجعًا (character / image reference) في كل لقطة.
   - ثبّت الـ seed قدر الإمكان.
4. **لا ملامح حقيقية.** الشخصيات كاريكاتيرية عامة، حتى لو القصة فيها أسماء حقيقية. لا تستعمل صور أشخاص حقيقيين كمرجع.
5. **المقاس:** 16:9، و1920×1080 أو أعلى ثم تصغير.
6. **الفيديو:** ولّد الإطار الأول (والأخير إن أمكن) كصورة، ثم استعمل برومبت `Motion` لتحريكها في مقاطع من 5 إلى 10 ثوانٍ.

---

## دليل الأسلوب العام

### `[STYLE]` للمشاهد الليلية (أغلب الفيديو)
```text
Flat 2D vector illustration, playful true-crime motion-graphics style, clean geometric shapes, no outlines,
soft long shadows, subtle film-grain texture, gentle dark radial vignette, light humorous tone with suspense,
limited palette: night navy #0B1020 and #141B33 background, slate #1E2A4A, steel blue #2C3E66,
mist #8C9BB5, cream #F6EEDF, sodium street-light amber #FFD27A and #F2A33A, gold #F2C14E,
alert red #E63946, money green #3FAE6A, neon magenta #FF3D8B and neon cyan #2BD9E8 used sparingly;
warm light sources glow softly; generous empty space for on-screen text; 16:9 widescreen, 1920x1080
```

### `[STYLE-DAWN]` لمشاهد السوق فجرًا (s11–s13)
```text
[STYLE] but at foggy dawn: cool grey-blue sky #9FB3C8 fading to pale #D8E1EA near the ground,
soft layered fog bands, muted wood browns #7A5534, low contrast, quiet tension
```

### `[NEG]` البرومبت السلبي العام (يُستعمل مع كل صورة)
```text
text, letters, words, numbers, captions, subtitles, Arabic script, English text, typography, signage text,
license plates, watermark, logo, signature, brand names, car brand badges, casino names,
photorealistic, photograph, 3D render, CGI, glossy plastic, anime, chibi, horror, gore, blood,
drug use, smoking, joints, syringes, powder lines, drug paraphernalia, guns pointed at people, violence,
real people, celebrity likeness, police insignia of real agencies, cluttered background, oversaturated colors,
harsh black outlines, color banding, extra fingers, deformed hands, distorted face, extra limbs, blurry,
low resolution, jpeg artifacts
```

> عند كل لقطة: إذا وُجد سطر `+NEG`، أضفه إلى `[NEG]`.

---

## أوراق الشخصيات (تُولَّد مرة واحدة)

### `[WAEL]` وائل، الظابط الوسيم
```text
[STYLE] Character sheet, front and three-quarter views, of a slim handsome young Egyptian police detective
in plain clothes, late twenties, swept-up black quiff hairstyle, light stubble, strong eyebrows, warm skin
#D9A27A, light-brown jacket #9C6B43 over a white shirt, navy trousers, confident friendly smile, simple
rounded cartoon proportions, neutral background, no text
```

### `[MAHER]` ماهر، المخبر
```text
[STYLE] Character sheet of a wiry middle-aged Egyptian informant officer, grey flat cap #3C3A33, thick black
moustache, olive jacket #5B5A4E over a beige shirt, lively expressive face, energetic posture, simple
rounded cartoon proportions, neutral background, no text
```

### `[DRIVER]` سوّاق التاكسي
```text
[STYLE] Character sheet of a heavy-set kind Egyptian taxi driver in his forties, short greying hair,
moustache, blue checked shirt #4E79A7, dark trousers, honest worried face, simple cartoon proportions,
no text
```

### `[POOR]` الراجل الغلبان (الزبون)
```text
[STYLE] Character sheet of a thin modest Egyptian man in a grey striped galabeya #9A9682, moustache,
thin dark hair, ordinary unremarkable look, simple cartoon proportions, no text
```

### `[DEALER]` التاجر الإسكندراني («الحوت»)
```text
[STYLE] Character sheet of a big heavy-set bald man in his fifties, dark glasses, thick moustache, gold chain,
black suit #151821 over a burgundy shirt #7A2E3B, smug confident expression, cartoonish not menacing,
no text
```
**`[WHALE]` الرمز:** `[STYLE] A big friendly-looking steel-blue whale silhouette swimming in dark navy water, simple flat shapes, no text`

### `[SOURCE]` المصدر السرّي
```text
[STYLE] Character sheet of an elegant glamorous woman in a modest knee-length red evening dress #9E1F35,
long wavy dark hair, small gold earrings, poised and composed, respectful non-sexualised depiction,
simple cartoon proportions, no text
```

### `[OFFICERS]` الظباط
```text
[STYLE] Group of plain-clothes detectives in navy and grey jackets #2E3A4E, short dark hair, some with stubble,
calm alert postures, generic faces, no badges, no text
```

### شخصيات صغيرة
- `[BARAGIL]` تاجر البراجيل: `[STYLE] A street dealer in a brown shirt with hard eyebrows and stubble, arms crossed, suspicious squint, no text`
- `[ATTENDANT]` عامل البنزينة: `[STYLE] A petrol-station attendant in a blue uniform and red cap, friendly, holding an air hose, no text`
- `[INFORMANT]` المخبر في المكتب: `[STYLE] A middle-aged man with a moustache in a brown jacket leaning in through an office door, no text`

---

## الأماكن (مراجع ثابتة)

| الرمز | البرومبت |
|---|---|
| `[OFFICE-NIGHT]` | `[STYLE] Small police detective office at night: wooden desk with empty folders and a desk lamp, window on the right with distant city lights, door on the left, round wall clock, warm lamp light against navy shadows, no text` |
| `[GIZA-MAP]` | `[STYLE] Simplified flat map of a city district at night seen from above, dark navy blocks, soft streets, a river band, three empty round markers for labels, no text, no real map data` |
| `[GAS-STATION]` | `[STYLE] Small petrol station at night under a canopy with sodium lights, two pumps, a white taxi parked by the air pump, empty forecourt, no brand, no text` |
| `[BUILDING]` | `[STYLE] Modest four-storey Egyptian apartment building at night, a few lit windows, a street lamp, a white taxi waiting at the entrance, no text` |
| `[CORKBOARD]` | `[STYLE] Cork investigation board with blank polaroid photos, red pins and red strings, blank paper notes, warm lamp light, no text` |
| `[MARKET-DAWN]` | `[STYLE-DAWN] Three small wooden huts at the edge of an empty street market before opening, crates and folded stalls, fog drifting low, no people yet, no text` |
| `[CASINO-FRONT]` | `[STYLE] Night facade of a 1990s nightclub on a long boulevard, a blank glowing neon sign frame in magenta, cyan neon line over the door, palm trees, warm windows, pyramids faintly on the horizon, no text` |
| `[CASINO-IN]` | `[STYLE] Dim lounge interior with round tables and small lamps, purple-navy walls, soft magenta and cyan light beams from above, a stage band of light, no text` |
| `[CHECKPOINT]` | `[STYLE] Night road checkpoint: orange traffic cones, a lamp post, a line of cars stopped with headlights on, plain-clothes officers waving a car over, no insignia, no text` |
| `[MAZE-TOP]` | `[STYLE] Top-down view of a tangle of narrow dark alleys around a wide main boulevard at night, street lamps as small glowing dots, flat geometric blocks, two pyramids at the right edge, no text` |
| `[SIDE-STREET]` | `[STYLE] Dark narrow side street at night with a single street lamp cone, old walls, a parked dark luxury saloon without any badge, quiet, no text` |
| `[RING]` | `[STYLE] Simple boxing ring with red ropes under a spotlight on dark navy, empty corners, no text` |

---

## البرومبتات لكل مشهد

### s01: الوسامة مشكلة (0:00–0:12)
**01A**
```text
[STYLE] Bold empty title backplate: dark navy with a soft spotlight in the centre and shattered-glass shards
flying outward, space for large words added in edit
```
**01B**
```text
[STYLE] [WAEL] half-body portrait, gentle smile, a soft golden halo glow behind his head, an empty file folder
floating beside him, space for a name card under him
```
**Motion**
```text
Glass shatters outward on the first beat; words drop in one by one; the camera pushes in to Wael, who blinks
and smiles; a gold star glints next to his name card.
```

### s02: ظابط مكشوف (0:12–0:31)
**02A**
```text
[STYLE] Narrow working-class street at night; [WAEL] approaches a [BARAGIL] dealer who points at him and
laughs, a red alert badge shape above Wael's head (text added in edit), speech-bubble space above the dealer
```
**02B**
```text
[STYLE] [GIZA-MAP] with two green markers on upscale districts and one red marker on a working-class area,
a small Wael token moving between them
```
**Motion**
```text
The dealer spots him instantly and waves him off; the map slides in; green ticks pop on the upscale areas;
the red marker shakes and gets a big red stamp.
```

### s03: البلاغ الغريب (0:32–0:49)
**03A**
```text
[STYLE] [OFFICE-NIGHT] [WAEL] slumped at the desk, chin on hand, bored; a wall calendar and an empty case
counter (numbers added in edit)
```
**03B**
```text
[STYLE] [OFFICE-NIGHT] the door opens and [INFORMANT] leans in, speech-bubble space beside him; through the
window a white taxi waits outside
```
**Motion**
```text
Clock hands spin; Wael sighs; the door swings open with a knock; the camera pushes in to the bubble; a riser
builds to the title.
```

### بطاقة العنوان (0:49–0:53)
```text
[STYLE] Night wall of blue tiles with an empty neon sign frame glowing magenta and cyan, a few sparks,
space for the title in the centre
```
**Motion:** `The neon frame flickers on with a hum and a hit; light pulses once; hold.`

### s04: الزبون المحترم (0:53–1:12)
**04A**
```text
[STYLE] [DRIVER] sitting across [WAEL]'s desk, telling a story with open hands, space for a speech label
```
**04B**
```text
[STYLE] Night street outside [BUILDING]: [POOR] loads four black garbage bags into the boot of a white taxi
while [DRIVER] waits at the wheel
```
**04C**
```text
[STYLE] [GIZA-MAP] a white taxi travelling along a cyan route from a house icon to a crowded-area icon
```
**Motion**
```text
Calendar pages flip twice; bags drop into the boot one by one; the taxi drives the route; banknotes pass
from hand to hand; the customer walks off.
```

### s05: صدمة البنزينة (1:13–1:36)
**05A**
```text
[STYLE] [GAS-STATION] the taxi's rear tyre visibly flat; [DRIVER] crouching beside it; the customer walking
toward a small restroom door in the background
```
**05B**
```text
[STYLE] Close view into an open car boot: black garbage bags slightly open revealing green wrapped bricks
bound with wide tape and cement sacks, dramatic top light, red danger glow
+NEG: drug use, people consuming
```
**Motion**
```text
Three week cards stack; the tyre sags with a hiss; the boot lid swings up; the camera snaps in on the bags;
a heartbeat starts.
```

### s06: ليلة من غير نوم (1:37–1:51)
**06A**
```text
[STYLE] [GAS-STATION] [DRIVER] slamming the boot shut, eyes wide, while [ATTENDANT] inflates the tyre,
speech-bubble space beside the driver
```
**06B**
```text
[STYLE] Dark bedroom, [DRIVER] lying awake in bed staring at the ceiling, a clock on the wall, cold moonlight
```
**06C**
```text
[STYLE] Morning street: [DRIVER] running toward a plain government building, blank sign panel above the gate
```
**Motion:** `Boot slams; tyre hisses; the taxi drives off under street lamps; the clock ticks all night; sunrise; he runs.`

### s07: الراجل الغلبان (1:52–2:08)
```text
[STYLE] [CORKBOARD] with a blank photo of [POOR] in the centre, a pinned house photo and a child's drawing,
red strings, space for a red stamp; [WAEL] and [DRIVER] studying it
```
**Motion:** `Wael's eyes light up; the taxi drives past the building; notes pin onto the board; a red stamp hits the photo.`

### s08: الكمين (2:09–2:23)
```text
[STYLE] Early morning in front of [BUILDING]: the white taxi waits, [POOR] steps out carrying the first black
bag, and [OFFICERS] close in from both sides and from behind a parked car
```
**Motion:** `A warrant paper slides in and gets approved; morning light rises; officers spring out in a closing ring.`

### s09: المخزن (2:24–2:34)
```text
[STYLE] Inside a small flat: stacked green wrapped bricks, a wooden crate of brown bricks, and an open suitcase
full of cash on the floor, an officer's torch beam sweeping across, space for three counters
+NEG: drug use, people consuming
```
**Motion:** `The door bursts open; the torch reveals each pile in turn with a hit; counters roll up.`

### s10: الاعتراف (2:35–3:03)
**10A**
```text
[STYLE] Interrogation corner: [POOR] sitting on a chair talking with open hands, [OFFICERS] listening,
a desk lamp, space for speech labels
```
**10B**
```text
[STYLE] Split map: left a working-class market with three wooden huts, right a coastline city with a whale
symbol, linked by a road to a neon nightclub on a boulevard
```
**Motion:** `Labels pop as he confesses; the board splits into two leads; a clock shows a quarter hour; the whale swims away to Alexandria.`

### s11: استحالة أمنية (3:04–3:28)
**11A**
```text
[STYLE] Crowded street market in daylight with women selling vegetables and fish, flat anonymous figures,
a red warning glow over the crowd
```
**11B**
```text
[STYLE] Three round agency badges (blank, no insignia) joining together with a handshake line, navy background
```
**Motion:** `The market fills; a red stamp lands; a single bullet icon is crossed out; three badges slide together; the scene fades to night and a dawn clock.`

### s12: الفجر والشبورة (3:29–3:48)
```text
[STYLE-DAWN] [MARKET-DAWN] plain-clothes officers crouched behind crates in the fog; a small three-quarter-ton
lorry pulling in; two boys whistling; two men tossing black bags from a hut
```
**Motion:** `Fog drifts; officers spread silently; the lorry rolls in; kids whistle; bags fly onto the lorry one by one.`

### s13: اصبروا… واضبط! (3:48–4:06)
```text
[STYLE-DAWN] [MARKET-DAWN] officers surging in from every side around the lorry and the huts, the driver and
helper with hands up, piles of black bags counted on the ground, space for large numbers
```
**Motion:** `A hush, then the signal: officers rush in; padlocks click; bags stack into rows; the counter climbs; the stamp lands.`

### s14: الحوت الكبير (4:07–4:35)
**14A:** `[STYLE] [WHALE] gliding through dark water past a coastline silhouette, space for a label`
**14B**
```text
[STYLE] [CASINO-IN] [SOURCE] seated at a lounge table, composed and polite, a blank secret-file card beside her
```
**Motion:** `The whale swims in; a sealed red stamp hits a file; she sits down; the camera drifts across the lounge.`

### s15: شهر من السهر (4:36–4:59)
```text
[STYLE] [CASINO-IN] [DEALER] laughing and gesturing proudly beside [SOURCE] at a lounge table with drinks
replaced by tea glasses, a wall calendar with Thursdays circled (no numbers)
+NEG: alcohol, cigarettes
```
**Motion:** `Calendar Thursdays tick off; he leans back boasting; two cartons appear in a bubble; a price arrow rises between two city icons.`

### s16: شهادة تاجر (5:00–5:18)
**16A:** `[STYLE] [CASINO-IN] [DEALER] frowning, waving his hand dismissively, speech-bubble space`
**16B:** `[STYLE] [CHECKPOINT] officers inspecting cars at night under a lamp, calm and orderly`
**Motion:** `A question bubble; a glitch for the curse; the checkpoint slides in; a price chart line climbs.`

### s17: ساعة الصفر (5:19–5:45)
```text
[STYLE] [CASINO-IN] two plain-clothes officers seated at a back table pretending to be customers; [SOURCE]
handing a briefcase to [DEALER], who opens it and looks at the cash
```
**Motion:** `A Thursday moon card; a question mark over the car; the briefcase passes inside; the lid opens; cash glows.`

### s18: التاكسي (5:46–6:12)
```text
[STYLE] [CASINO-FRONT] [DEALER] stepping out and waving at an approaching white taxi; [OFFICERS] rushing out of
the door behind him; motion lines
```
**Motion:** `He waves; a taxi horn; officers sprint and grab him; the money is taken; the taxi leaves; a car key with a remote spins into close-up.`

### s19: تيت تيت (6:13–6:40)
**19A:** `[STYLE] [MAZE-TOP] a small car with a headlight beam crawling through the alleys, a cyan dashed route behind it, a clock icon in the corner`
**19B:** `[STYLE] Close-up of a hand pressing a black car-key remote with radio waves, silhouettes of dark parked cars around`
**19C:** `[STYLE] [SIDE-STREET] [WAEL] and [MAHER] under the lamp; the parked saloon flashes its lights`
**Motion**
```text
The car loops the alleys for three hours; presses, nothing; everyone gives up and a report folder closes;
a side street lights up; one press — beep, beep — headlights flash; spotlight; they jump.
```

### s20: رقصة ماهر (6:43–7:05)
**20A:** `[STYLE] [OFFICE-NIGHT] [WAEL] laughing hard, eyes squinted, shoulders shaking`
**20B:** `[STYLE] [SIDE-STREET] [MAHER] dancing and jumping for joy beside the saloon; [WAEL] raising a hand telling him to wait; musical notes`
**20C:** `[STYLE] Rear view of the saloon with its boot open, packed with green wrapped bricks, torch beams, a soft green glow`
**Motion:** `Laughter bursts; a hard cut to the dance; two speech bubbles; the boot lid swings up; bricks light up.`

### s21: الضربة القاضية (7:07–7:33)
**21A**
```text
[STYLE] [DEALER] with his crown falling off, handcuffs closing on his wrists, a judge's gavel and a bank icon
beside him, space for a red stamp
```
**21B:** `[STYLE] A golden balance scale on a plaque in soft light, space for a rule written in the edit`
**21C:** `[STYLE] [RING] a small dealer figure in one corner and a big shield-shaped "law" badge (blank) in the other`
**Motion:** `Calendar days count to thirty; the crown flies; cuffs click; the gavel strikes; money flies to the bank; round one, round two… knockout punch, flash.`

### s22: الختام (7:34–7:46)
```text
[STYLE] Clean navy end panel with a microphone icon and three round icons for like, subscribe-with-bell and
comment, space for the credit and a question card
```
**Motion:** `The microphone pops; credits slide in; like, bell and comment pop in turn; the question card rises.`

### بطاقة الختام (7:47–7:55)
```text
[STYLE] Blue-tile wall with an empty cyan neon frame, space for the title, credit line and disclaimer
```
**Motion:** `The frame draws on; the neon flickers to life; slow hold; fade out on the last chord.`

---

## نصوص الشاشة (تُضاف في المونتاج)

- تُكتب بخط Cairo للعناوين وTajawal للنص الثانوي، بالألوان المحددة في `03_style_guide.md`.
- القائمة الكاملة مع التوقيتات في `04_storyboard.md`.
- لا تُكتب أبدًا داخل البرومبت.

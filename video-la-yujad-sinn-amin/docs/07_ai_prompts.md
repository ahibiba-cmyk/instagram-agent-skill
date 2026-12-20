# المرحلة 8: برومبتات الذكاء الاصطناعي لكل مشهد

## اقرأ هذا أولًا

- **الفيديو النهائي لم يُصنع بصور مولّدة.** رُسمت كل لقطة بالكود كرسوم متجهة (SVG)، والأسباب في `08_assembly_and_qa.md`.
- **هذه البرومبتات بديل جاهز** لمن يريد إعادة إنتاج اللقطات أو أجزاء منها بأدوات توليد الصور والفيديو.
- **كُتبت لتطابق الهوية البصرية نفسها:** الألوان نفسها، والشخصيات نفسها، والتكوين نفسه الموصوف في `04_storyboard.md`.

### القواعد

1. **لا نص داخل الصور.** كل النصوص العربية تُضاف في المونتاج. لذلك كل برومبت يطلب مساحة فارغة للنص، والبرومبت السلبي يمنع الحروف.
2. **ابدأ بدليل الأسلوب `[STYLE]`** في كل برومبت، ثم ورقة الشخصية `[ADAM]` و`[MOTHER]` وغيرها عند ظهورها.
3. **ثبات الشخصيات:**
   - ولّد ورقة كل شخصية مرة واحدة.
   - استعملها مرجعًا (character / image reference) في كل لقطة.
   - ثبّت الـ seed قدر الإمكان.
4. **المقاس:** 16:9، و1920×1080 أو أعلى ثم تصغير.
5. **الفيديو:** ولّد الإطار الأول (والأخير إن أمكن) كصورة، ثم استعمل برومبت `Motion` لتحريكها في مقاطع من 5 إلى 10 ثوانٍ.

---

## دليل الأسلوب العام

### `[STYLE]` للمشاهد الداكنة
```text
Flat 2D vector illustration, documentary motion-graphics style, clean geometric shapes, no outlines,
soft long shadows, subtle paper-grain texture, gentle dark radial vignette, calm and serious mood,
limited palette: deep navy #0E1A2B background, slate #223652, steel blue #34507A, mist #93A1B5,
cream #F5EEDF, warm amber #F4A836, gold #F2C14E, coral red #E8553E, teal #2EC4A6,
character blue #2F6FA8, plum #8E5A72; warm light sources glow softly; generous empty space for
on-screen text; 16:9 widescreen composition, 1920x1080
```

### `[STYLE-PAPER]` لمشاهد الخطوات العملية (s12–s13)
```text
Flat 2D vector infographic on warm cream paper background #F4EBDD with a faint navy dot grid,
rounded white cards with very soft shadows, simple line icons with rounded caps (7 px strokes),
navy #0E1A2B lines, teal #1E9C84 for positive, coral #E8553E for negative, amber #F4A836 accents,
clean, calm, friendly, lots of empty space for text, 16:9 widescreen, 1920x1080
```

### `[NEG]` البرومبت السلبي العام (يُستعمل مع كل صورة)
```text
text, letters, words, numbers, captions, subtitles, Arabic script, English text, typography, watermark,
logo, signature, brand names, school logos, photorealistic, photograph, 3D render, CGI, glossy plastic,
anime, chibi, exaggerated cartoon proportions, horror, gore, blood, syringe, needle, powder, smoke,
cigarette, alcohol bottle, branded pills, drug paraphernalia, weapons, police, handcuffs, real people,
celebrity likeness, cluttered background, neon, oversaturated colors, harsh black outlines,
color banding, extra fingers, deformed hands, distorted face, extra limbs, blurry, low resolution,
jpeg artifacts
```

> عند كل لقطة: إذا وُجد سطر `+NEG`، أضفه إلى `[NEG]`.

---

## أوراق الشخصيات (تُولَّد مرة واحدة)

### `[ADAM]` آدم، 14 عامًا (شخصية مركّبة غير حقيقية)
```text
[STYLE] Character turnaround sheet of a 14-year-old boy named Adam: round face, warm tan skin #D9A07A,
short dark brown hair #2A1E17 with a soft fringe, small dot eyes with white highlights, light blush on
cheeks, simple curved mouth; blue hoodie #2F6FA8 with darker hood and pocket #265B8C and two cream
drawstrings, navy trousers #22324A, cream sneakers; front view, three-quarter view, side view, sitting
on a bed holding a phone with both hands; three expressions: neutral, gentle smile, worried; plain
navy background, consistent proportions, no text
```

### `[MOTHER]` الأم
```text
[STYLE] Character sheet of a kind Arab mother in her early forties: plum hijab #8E5A72 with a darker
band #734660, plum-grey abaya #4F4466, warm skin #E3B48E, soft brows, calm attentive eyes, gentle
smile; poses: sitting beside a bed leaning slightly forward, standing in a doorway, sleeping (head on
pillow); same flat vector style as Adam, plain navy background, no text
```

### `[FATHER]` الأب
```text
[STYLE] Character sheet of an Arab father in his mid forties: short grey-black hair, neat moustache,
warm skin #BF845D, steel-blue sweater #34507A; poses: asleep on a pillow (eyes closed, peaceful),
bust portrait looking attentive; same flat vector style, plain navy background, no text
```

### `[CLASSMATE]` الزميل (بلا وجه عمدًا)
```text
[STYLE] A faceless hooded teenage silhouette in dark violet #3B3047, the hood opening completely dark
#1A1422 so no face is visible, neutral standing pose, simple rounded shapes, not menacing, no text
+NEG: visible face, eyes, mask, weapon, menacing pose
```

---

## الأماكن (مراجع ثابتة)

| الرمز | البرومبت |
|---|---|
| `[BEDROOM-NIGHT]` | `[STYLE] Teen bedroom at night, side view: bed with blue blanket centred, wooden headboard, window with full moon and small stars, bedside table with digital clock and small lamp (off), framed picture on wall, cool navy moonlight, quiet, empty bed, no text` |
| `[BEDROOM-WARM]` | `[BEDROOM-NIGHT] but the bedside lamp is on, warm amber glow filling the room, door slightly open with warm light from the hallway, cozy and safe mood` |
| `[SCHOOL]` | `[STYLE] Prestigious school building, symmetrical, triangular pediment, rows of lit windows, three gold stars above, golden fence with closed gate, two round trees, navy night sky, no text, no logo` |
| `[HOUSE-CUT]` | `[STYLE] Cutaway family house with four rooms in a 2x2 grid under a pitched roof, rooms dark, ready to light up one by one, navy background, no text` |
| `[STREET]` | `[STYLE] Empty city street at night, three tall street lamps with warm light cones, distant building windows, no people, wide shot, no text` |
| `[PAPER]` | `[STYLE-PAPER] Empty cream paper board with faint dot grid and soft vignette, no objects, no text` |

---

## البرومبتات لكل مشهد

### s01: رسالة الثانية فجرًا (0:00–0:17)
**01A. الساعة**
```text
[STYLE] Extreme close-up of a bedside digital alarm clock in a dark bedroom, its display glowing
orange-red with abstract segment shapes only (time added in edit), moonlight rim light, deep shadows,
quiet tension
```
**01B. آدم والهاتف**
```text
[STYLE] [BEDROOM-NIGHT] [ADAM] sitting up in bed under the blue blanket, holding a smartphone at chest
height with both hands, the screen lighting his face with warm gold light, worried neutral expression,
empty space above-right for a message bubble added in edit
```
**01C. الوالدان نائمان**
```text
[STYLE] Circular iris inset on dark navy showing [FATHER] and [MOTHER] asleep side by side under a
blanket in the next room, peaceful closed eyes, cool dim light
```
**Motion**
```text
Slow pull-back from the clock to reveal the boy in bed; the phone vibrates twice and lights up his face;
dust motes drift; gentle push-in, then the camera dives into the glowing phone screen. Calm, no text.
```

### s02 وبطاقة العنوان: السؤال (0:17–0:36)
**02A**
```text
[STYLE] Two flat simplified parent busts side by side, [MOTHER] in plum hijab and [FATHER] in steel-blue
sweater, looking up thoughtfully, two small amber question-mark icons floating above them, large empty
space in the upper half for a headline
```
**02B**
```text
[STYLE] Minimal horizontal age ruler across the frame with evenly spaced cream tick marks (no numbers),
a small amber location-pin marker hovering above it, dark navy background, clean infographic look
```
**02C. خلفية العنوان**
```text
[STYLE] Empty dark navy title backplate, a thin hand-drawn gold circle in the centre and a short coral
underline, soft vignette, lots of empty space for the Arabic title added in edit
```
**Motion**
```text
Parents breathe subtly while question marks bob; the ruler draws on from right to left; the marker
slides back and forth searching, never settling; everything collapses to the centre into the gold circle.
```

### s03: الافتراض الخاطئ (0:36–1:06)
**03A**
```text
[STYLE] Horizontal age ruler split into two bars: the left part coral red, the right part teal; a small
warning-triangle icon above the red part and a shield icon above the teal part, empty space above
```
**03B**
```text
[STYLE] The whole ruler flooded with coral red, a blank tilted coral rubber-stamp shape resting on it,
dark navy background, empty space for text
```
**03C**
```text
[STYLE] A single closed door icon in the centre of a dark navy frame, then a row of four circular line
icon badges: a person, a generic capsule, a party popper, a smartphone; the smartphone softly glowing
gold while the other three are dimmed
+NEG: realistic pills, pill bottle label
```
**Motion**
```text
The ruler draws on, splits red and teal; a stamp lands with a small shake; red floods across the ruler;
a closed door fades in and out; four icons pop in one by one and only the phone stays lit.
```

### s04: آدم والحلقة المفتوحة (1:06–1:32)
**04A**
```text
[STYLE] [ADAM] standing, full body, front view, under a soft teal spotlight pool on a dark navy stage,
calm slight smile, positioned right of centre, empty left half for a profile card added in edit
```
**04B**
```text
[STYLE] Three slightly tilted cards in a row each showing a large question-mark icon, the third card
coral red, a gold padlock icon below them, [ADAM] fading into shadow on the right
```
**04C**
```text
[STYLE] Three translucent glass cards floating in a row on dark navy, covered in fine white crack lines,
about to shatter, cool reflections
```
**Motion**
```text
Adam blinks and breathes; a profile card slides in and three check marks tick on; a trust bar fills;
three month cards flip in, the third turns red; a padlock pops; the glass cards crack and shatter outward.
```

### s05: الوهم الأول، المدرسة الغالية تحمي (1:32–2:07)
**05A**
```text
[STYLE] [SCHOOL] with a stack-of-coins icon badge and a crown icon badge floating at either side,
elegant, reassuring, empty space above for a headline
```
**05B**
```text
[STYLE] Close view of the golden school gate, closed; a small coral warning-triangle icon slipping
between the bars, the school behind it calm and unaware
```
**05C**
```text
[STYLE] Top-down architectural blueprint of a school interior, cream line drawing on dark navy,
thin coral-red lines quietly spreading through the corridors, small green check marks above the rooms
```
**Motion**
```text
The school builds up piece by piece and icons float around it; the warning icon taps the gate, then
slips through; the camera pushes through the front door and the building flattens into a blueprint;
red lines spread silently; green check marks pop above every room.
```

### s06: الوهم الثاني، المظاهر تطمئن (2:07–2:41)
**06A**
```text
[STYLE] [HOUSE-CUT] with the rooms lit warm gold one by one, each showing a simple line icon: a crescent
moon, a bed, two people, a heart; empty left third for a checklist added in edit
```
**06B**
```text
[STYLE] A semicircular reassurance gauge in teal, filled about three quarters and stalled, beside the
lit house, dark navy background
```
**06C**
```text
[STYLE] Framed portrait of [ADAM] smiling, with a long dark silhouette of him stretching behind the
frame, suggesting a hidden second life; mysterious but not frightening
```
**06D**
```text
[STYLE] Simple line chart in cream on dark navy running flat, then suddenly dropping; a gold magnifier
circle highlighting the drop point
```
**Motion**
```text
Rooms light up one by one; the gauge climbs and stalls short of full; the portrait's shadow grows
behind it; a flat line runs then drops, and a gold circle snaps onto the drop.
```

### s07: آدم، بداية التغيّر (2:41–3:13)
**07A**
```text
[STYLE] [ADAM] standing in a small dim bedroom next to a night window, tired eyes, slightly hunched,
empty left half for a list added in edit
```
**07B**
```text
[STYLE] A closed bedroom door with a thin warm strip of light underneath and faint sound-wave arcs
behind it; [MOTHER] in the lower-left foreground watching, a small eye icon above her
```
**07C**
```text
[STYLE] A dark ink-like stain slowly spreading around the closed door and swallowing the light,
ominous but restrained
```
**Motion**
```text
A list builds item by item; the door swings shut on Adam; muffled sound waves pulse behind it; the
mother notices; a speech bubble cracks; a dark stain grows around the door; hard cut.
```

### s08: الوهم الثالث، الخطر يأتي من الشارع (3:13–3:43)
**08A**
```text
[STYLE] [STREET], cinematic wide shot, empty space in the upper third for a headline
```
**08B**
```text
[STYLE] Network diagram on dark navy: a circular portrait badge of [ADAM] in the centre connected by thin
coral lines to four line-icon nodes: a school desk, a sports club, a party popper, a group-chat phone;
three blank speech-bubble shapes sitting on the lines
```
**Motion**
```text
A large coral X pops over the empty street; the scene clears to Adam's badge; lines branch out to four
nodes one by one; blank speech bubbles pop onto the lines and the lines glow red.
```

### s09: الدومينو (3:43–4:07)
**09A**
```text
[STYLE] Four tall cream domino tiles standing in a row on a thin horizon line, dark navy background,
the first tile beginning to tip, gold rim light
```
**09B**
```text
[STYLE] Three innocent-looking circular line-icon badges: a generic capsule, a plain drink bottle, a
small pocket pouch, with a watchful eye icon above them, calm and quiet
+NEG: realistic pills, labels, liquid pouring
```
**09C**
```text
[STYLE] A single thin gold sound-wave line across a dark navy frame, very quiet, vast negative space
```
**Motion**
```text
The dominoes fall in a chain from right to left, each landing with a small bounce; a red warning sign
appears with one camera shake, then dissolves; innocent icons pop softly; the wave line ripples gently.
```

### s10: عالَمان، لماذا يصعب الاكتشاف؟ (4:07–4:48)
**10A**
```text
[STYLE] Vertical split screen: the right half a lit blue panel with house and school icons, the left
half dark with phone, group-chat and message icons; [ADAM] standing exactly on the dividing line, half
in light and half in shadow
```
**10B**
```text
[STYLE] Balance-scale line icon in cream on dark navy, the right pan holding a gavel icon and hanging
lower, the left pan holding a small warning icon
```
**10C**
```text
[STYLE] [MOTHER] and [FATHER] in the lower-right foreground, [ADAM] small in the distance walking away
into darkness, a dotted path stretching between them
```
**10D**
```text
[STYLE] A simple house icon glowing warm gold like a refuge, centred on dark navy (second frame: the
same house as a cold cream outline with an empty speech bubble inside)
```
**Motion**
```text
A magnifier searches the dark; the screen splits and the lit half slides in; icons pop on both sides;
the scale tips; Adam recedes while the dotted path stretches; the glowing house cools into a cold outline; silence.
```

### s11: آدم، الكشف (4:48–5:31)
**11A**
```text
[STYLE] [BEDROOM-WARM] [MOTHER] sitting gently beside [ADAM] on the bed, both calm, the mother leaning
slightly toward him, an empty speech-bubble shape above her, intimate and safe
```
**11B**
```text
[STYLE] Circular flashback inset with cool desaturated tones: the faceless hooded [CLASSMATE] sitting
at the next school desk beside [ADAM]
```
**11C**
```text
[STYLE] A mother's hand gently stopping the third domino from falling; the first two tiles already
tipped against it; cream tiles on dark navy
```
**11D**
```text
[STYLE] A long straight road converging to a glowing warm horizon at night, [MOTHER] and [ADAM] walking
side by side seen from behind, a small teal stethoscope badge floating at the side
```
**Motion**
```text
The mother enters and sits beside him; a long silent pause with a slow push-in; a circular flashback
opens and closes; dominoes tip and her hand stops the third; the scene opens onto a road and they walk
toward the warm horizon.
```

### s12: الخطوتان ١–٢ (5:31–6:08)
**12A**
```text
[STYLE-PAPER] Two large line icons side by side: a coral crossed-out magnifying glass and a teal speech
bubble with a check mark; three blank rounded white chips below
```
**12B**
```text
[STYLE-PAPER] A teal house outline with a small ear icon inside, centred, calm
```
**12C**
```text
[STYLE-PAPER] Six rounded white cards in a 3x2 grid, each with one simple line icon: crescent moon,
fork and spoon, open book, wallet, two people, mood face; three cards outlined in coral as if lit together
```
**Motion**
```text
A circular reveal opens the paper board; icons pop with a small overshoot; chips pop one by one; a curve
draws itself; the six cards appear, one lights up alone, then several light up together.
```

### s13: الخطوات ٣–٥ (6:08–6:44)
**13A**
```text
[STYLE-PAPER] A white profile card with a person icon and a location-pin icon, minimal UI card look
```
**13B**
```text
[STYLE-PAPER] A wrapped gift-box line icon with a small coral warning badge; beside it a thin coral
path line that starts as a single dot and winds far into the distance
```
**13C**
```text
[STYLE-PAPER] Three coral crossed-out icons in a row (shouting mouth, pointing finger, megaphone), and
below them three teal help badges (stethoscope, heart inside a head outline, shield), a teal life-buoy
icon in the centre
```
**Motion**
```text
Numbered step badges pop in; the profile card slides up; the gift pops with a warning badge; the path
draws itself from a dot into a long road; three crosses stamp in; help badges rise; the life-buoy pops
and the camera dives into it.
```

### s14: الخاتمة (6:44–7:30)
**14A**
```text
[STYLE] A full-length coral-red age ruler on dark navy, below it a house icon and a school icon, each
with a small coral cross badge, empty space above for the headline
```
**14B**
```text
[STYLE] [MOTHER] and [FATHER] in the lower right watching attentively, [ADAM] standing at the left,
three small blank gold pill-shaped badges between them, warm rim light
```
**14C**
```text
[STYLE] Horizontal age ruler with a tiny [ADAM] walking along it and growing from a small child to a
teen, a gold eye-shaped badge above him that becomes a heart
```
**14D**
```text
[STYLE] Two roads diverging from the bottom centre toward the horizon, one leading to a warm glowing
sunrise and the other fading into darkness, night sky, wide cinematic composition
```
**Motion**
```text
The red ruler slams in; the house's shield shakes and cracks; the parents appear and badges pop; Adam
grows along the ruler while the eye turns into a heart; a calendar pops; the warm bedroom returns; two
roads draw outward and diverge toward the light.
```

### بطاقة الختام (7:30–7:37)
```text
[STYLE] Empty dark navy backplate with soft vignette and a short coral underline in the upper middle,
generous space for the title and lines added in edit
```
**Motion**
```text
Very slow linear push-in; everything fades out on the last chord.
```

---

## نصوص الشاشة (تُضاف في المونتاج)

- تُكتب بخط Cairo للعناوين وTajawal للنص الثانوي، بالألوان المحددة في `03_style_guide.md`.
- القائمة الكاملة مع التوقيتات في `04_storyboard.md`.
- لا تُكتب أبدًا داخل البرومبت.

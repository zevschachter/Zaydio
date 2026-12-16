# Hindi keyword map

Phrase clusters for the Hindi pages under `/hi/`. Each page targets one primary
Devanagari phrase, with the Hinglish (romanized) and English variants Indian
parents also type.

**These are starting hypotheses, not measured volumes.** After launch, check
them in Google Search Console (Performance → filter pages by `/hi/`, then look
at Queries) and in Google Trends with the region set to India. Expect Hinglish
and English queries to outnumber Devanagari ones for many topics. Revisit this
file in the monthly Search Console routine (`docs/GSC-MONTHLY-RITUAL.md`) and
move phrases between pages when the data says so.

How the phrases are used on each page:
- Devanagari: in the `<title>`, the H1 and the body text
- Hinglish: in H2s and the FAQ questions (and the FAQPage JSON-LD)
- English terms: kept as-is where parents use them (playschool, screen time, ABC)

## Guide pages (live now)

### /hi/bacchon-ko-english-sikhane-wale-gaane/
- Primary: बच्चों को इंग्लिश सिखाने वाले गाने
- Devanagari: बच्चों को अंग्रेज़ी कैसे सिखाएं, इंग्लिश गाने बच्चों के लिए, दूसरी भाषा
- Hinglish: bacchon ko english kaise sikhaye, english sikhane wale gaane, bachon ke english gaane
- English: english songs for kids, english rhymes for toddlers, bilingual baby India

### /hi/abc-song-bacchon-ke-liye/
- Primary: ABC Song बच्चों के लिए
- Devanagari: बच्चों को अक्षर कैसे सिखाएं, ए बी सी गाना, अंग्रेज़ी वर्णमाला
- Hinglish: abc song bacchon ke liye, bachche ko abc kaise sikhaye, nursery admission ki taiyari
- English: abc song for kids, alphabet song, phonics for toddlers, english medium school preparation

### /hi/lori-sone-ke-gaane/
- Primary: बच्चों को सुलाने के लिए लोरी
- Devanagari: लोरी गाने, सोने के गाने, बच्चे को जल्दी कैसे सुलाएं
- Hinglish: lori songs, bacche ko sulane ke gaane, sone ki routine, baby ko kaise sulaye
- English: lullaby for baby, english lullabies, bedtime routine toddler

### /hi/screen-time-bacchon-ke-liye/
- Primary: बच्चों का स्क्रीन टाइम
- Devanagari: बच्चों के लिए कितना स्क्रीन टाइम सही है, बच्चे और मोबाइल
- Hinglish: bacche ka mobile kaise chhudaye, screen time kitna hona chahiye, bachche ko phone ki aadat
- English: screen time for kids, WHO screen time guidelines, toddler screen time

## Routines series (scheduled, Dec 18–20, 2026)

| Page | Primary (Devanagari) | Hinglish | English |
| --- | --- | --- | --- |
| /hi/blog/bacchon-ki-routine-ke-gaane/ | बच्चों की दिनचर्या के गाने | bacchon ki routine ke gaane | toddler routine songs |
| /hi/blog/subah-ki-routine-bacchon-ke-gaane/ | सुबह की routine के गाने | subah ki routine, bacchon ko school ke liye taiyar karna | morning routine songs |
| /hi/blog/khana-khilane-ke-gaane/ | खाना खिलाने के गाने | bacchon ko khana kaise khilaye, bachcha khana nahi khata | picky eater, mealtime songs |
| /hi/blog/nahane-aur-brush-karne-ke-gaane/ | नहाने और ब्रश करने के गाने | brush karne ka gaana, bacche ko nahlana | tooth brushing song, bath time songs |
| /hi/blog/khilone-samethne-ka-gaana/ | खिलौने समेटने का गाना | bacchon se khilone kaise samatwaye | clean up song |
| /hi/blog/bacchon-ke-transition-gaane/ | बदलाव के पलों के गाने | bacche ka phone kaise chhudaye, park se ghar aana | transition songs |

## Notes

- Zaydio's songs are in English. Every Hindi page says so plainly; don't chase
  queries like "hindi rhymes" or "hindi lori" with pages that imply otherwise.
- The guide pages declare `hreflang` alternates to the closest English and
  Spanish posts (second-language songs, alphabet songs, bedtime songs, screen
  time). If Search Console reports hreflang errors for these, drop those
  alternates rather than forcing them.
- Once `/hi/music.html` exists, switch the guide pages' Music links to it.

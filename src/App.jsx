import { useEffect, useMemo, useRef, useState } from "react"
import "./App.css"

const DISTRICTS = [
  "Ampara", "Anuradhapura", "Badulla", "Batticaloa", "Colombo", "Galle", "Gampaha",
  "Hambantota", "Jaffna", "Kalutara", "Kandy", "Kegalle", "Kilinochchi", "Kurunegala",
  "Mannar", "Matale", "Matara", "Monaragala", "Mullaitivu", "Nuwara Eliya", "Polonnaruwa",
  "Puttalam", "Ratnapura", "Trincomalee", "Vavuniya"
]

const A = (name, type, best, note) => ({ name, type, best, note })

// Core attraction names are intentionally real, stable places. Variable items such as
// opening hours, ticket prices, room rates and tour availability are never invented.
const DISTRICT_DATA = {
  Ampara: {
    tag: "East coast, wildlife & ancient heritage", attractions: [
      A("Arugam Bay", "Beach / Surf", "Early morning or sunset", "A major east-coast surf destination."),
      A("Kumana National Park", "Wildlife", "Early morning", "Known for birdlife and wetland habitats."),
      A("Lahugala Kitulana National Park", "Wildlife", "Morning / late afternoon", "Known for elephants and reservoirs."),
      A("Deegawapiya", "Heritage", "Morning", "Ancient Buddhist pilgrimage site in the Eastern Province."),
      A("Okanda Devalaya", "Culture / Pilgrimage", "Daytime", "Historic pilgrimage site near the east coast.")
    ]
  },
  Anuradhapura: {
    tag: "Sacred city, ancient stupas & archaeology", attractions: [
      A("Sri Maha Bodhi", "Sacred heritage", "Morning", "Ancient sacred Bodhi tree and major pilgrimage site."),
      A("Ruwanwelisaya", "Stupa / Heritage", "Morning or evening", "One of the major stupas of the sacred city."),
      A("Jetavanaramaya", "Ancient monument", "Morning", "Large ancient stupa within the archaeological city."),
      A("Isurumuniya Vihara", "Temple / Heritage", "Morning", "Historic rock temple and archaeological site."),
      A("Mihintale", "Heritage / Viewpoint", "Early morning or evening", "Historic Buddhist pilgrimage complex on a hill.")
    ]
  },
  Badulla: {
    tag: "Tea country, waterfalls & mountain scenery", attractions: [
      A("Ella", "Hill country", "Full day", "Hill-country base for hiking, rail scenery and tea landscapes."),
      A("Nine Arch Bridge", "Landmark / Photography", "Morning", "Iconic railway bridge near Ella."),
      A("Dunhinda Falls", "Waterfall", "Morning", "Major waterfall near Badulla."),
      A("Dowa Rock Temple", "Heritage", "Morning", "Rock temple and historic Buddhist site."),
      A("Lipton's Seat", "Viewpoint / Tea", "Early morning", "Highland viewpoint associated with tea country.")
    ]
  },
  Batticaloa: {
    tag: "Lagoon, beaches & eastern culture", attractions: [
      A("Batticaloa Fort", "Heritage", "Morning", "Historic fort beside the lagoon."),
      A("Kallady Bridge", "Landmark / Lagoon", "Sunset", "Recognizable bridge and lagoon viewpoint."),
      A("Kallady Beach", "Beach", "Morning or sunset", "Coastal stop close to Batticaloa town."),
      A("Pasikuda Beach", "Beach / Relaxation", "Morning to sunset", "East-coast beach known for calm shallow waters."),
      A("Batticaloa Lighthouse", "Landmark", "Late afternoon", "Historic lighthouse area on the eastern coast.")
    ]
  },
  Colombo: {
    tag: "Capital city, coast, food & modern life", attractions: [
      A("Galle Face Green", "Seafront", "Sunset", "Seafront promenade for sunset, snacks and city views."),
      A("Pettah Market", "Market / Local life", "Morning", "Busy market district for street-level city exploration."),
      A("Colombo National Museum", "Museum / Heritage", "Morning or afternoon", "Major museum covering Sri Lankan history and culture."),
      A("Gangaramaya Temple", "Temple / Culture", "Morning or afternoon", "Prominent temple and museum complex in Colombo."),
      A("Viharamahadevi Park", "Park", "Morning or evening", "Large central green space near key city landmarks.")
    ]
  },
  Galle: {
    tag: "Fort heritage, beaches & southern coast", attractions: [
      A("Galle Fort", "World Heritage / Heritage", "Late afternoon to sunset", "Historic fortified city with ramparts, lanes and ocean views."),
      A("Galle Lighthouse", "Landmark", "Sunset", "Iconic lighthouse inside the fort."),
      A("Dutch Hospital", "Heritage / Dining", "Evening", "Restored historic precinct with restaurants and shops."),
      A("Jungle Beach", "Beach", "Morning or sunset", "Small beach near Rumassala / Unawatuna."),
      A("Japanese Peace Pagoda", "Viewpoint / Heritage", "Sunset", "Peace pagoda overlooking the southern coast.")
    ]
  },
  Gampaha: {
    tag: "Wetlands, temples, coast & gateway experiences", attractions: [
      A("Negombo", "Coast / City", "Sunset", "Coastal city close to the international airport."),
      A("Muthurajawela Wetland", "Nature / Wetland", "Morning", "Large coastal wetland ecosystem near Colombo."),
      A("Negombo Lagoon", "Lagoon", "Morning or sunset", "Lagoon landscape with fishing and boat experiences."),
      A("Kelaniya Raja Maha Vihara", "Temple / Heritage", "Morning", "Historic Buddhist temple near Colombo."),
      A("Henarathgoda Botanical Garden", "Garden", "Morning", "Historic botanical garden in Gampaha district.")
    ]
  },
  Hambantota: {
    tag: "Wildlife, dry-zone coast & national parks", attractions: [
      A("Yala National Park", "Wildlife", "Early morning", "National park known for elephants, leopards and birdlife."),
      A("Bundala National Park", "Wildlife / Wetland", "Early morning", "Important wetland and migratory bird habitat."),
      A("Mirijjawila Botanical Garden", "Garden", "Morning", "Botanical garden near Hambantota."),
      A("Hambantota Salt Pans", "Landscape / Local industry", "Morning", "Coastal salt-production landscape."),
      A("Kirinda Temple", "Heritage / Coast", "Sunset", "Temple and coastal viewpoint near Yala.")
    ]
  },
  Jaffna: {
    tag: "Northern culture, temples & islands", attractions: [
      A("Jaffna Fort", "Heritage", "Morning or sunset", "Historic fort beside the Jaffna lagoon."),
      A("Nallur Kandaswamy Kovil", "Temple / Culture", "Check local temple schedule", "Major Hindu cultural landmark in Jaffna."),
      A("Casuarina Beach", "Beach", "Morning", "Northern beach with shallow water and casuarina trees."),
      A("Point Pedro", "Coast / Landmark", "Sunset", "Northern coastal point and town."),
      A("Delft Island", "Island / Heritage", "Full day", "Island experience with distinctive dry-zone landscapes and heritage.")
    ]
  },
  Kalutara: {
    tag: "West coast beaches, rivers & temples", attractions: [
      A("Kalutara Bodhiya", "Temple / Heritage", "Morning", "Major Buddhist pilgrimage site."),
      A("Richmond Castle", "Heritage", "Morning", "Historic mansion and architectural landmark near Kalutara."),
      A("Kalutara Beach", "Beach", "Sunset", "West-coast beach close to town."),
      A("Beruwala", "Coast / Local life", "Sunset", "Historic coastal town and fishing harbour area."),
      A("Bentota", "Beach / River", "Full day", "Beach and river-based experiences on the southwest coast.")
    ]
  },
  Kandy: {
    tag: "Sacred heritage, hills, lake & culture", attractions: [
      A("Temple of the Sacred Tooth Relic", "Sacred heritage", "Check local schedule", "Major Buddhist pilgrimage site in the hill capital."),
      A("Kandy Lake", "Scenic / City", "Evening", "Central lake beside the historic city."),
      A("Royal Botanic Gardens Peradeniya", "Garden", "Morning", "Large botanical gardens with extensive plant collections."),
      A("Bahirawakanda Temple", "Temple / Viewpoint", "Sunset", "Hilltop temple with city views."),
      A("Kandy Cultural Dance", "Culture", "Evening", "Traditional performance experience; schedule should be checked live.")
    ]
  },
  Kegalle: {
    tag: "Green hills, elephants & forest escapes", attractions: [
      A("Pinnawala Elephant Orphanage", "Wildlife / Visitor centre", "Morning", "Long-running elephant care and visitor attraction."),
      A("Pinnawala Open Zoo", "Wildlife", "Morning or afternoon", "Wildlife attraction in the Pinnawala area."),
      A("Belilena Cave", "Archaeology / Cave", "Daytime", "Important prehistoric cave site near Kitulgala area."),
      A("Kitulgala", "Adventure / Nature", "Full day", "Base for rainforest and river adventure activities."),
      A("Bopath Ella", "Waterfall", "Daytime", "Waterfall area on the boundary of the Sabaragamuwa region.")
    ]
  },
  Kilinochchi: {
    tag: "Northern landscapes, lagoons & remembrance sites", attractions: [
      A("Kilinochchi War Memorial", "Memorial / Landmark", "Daytime", "Northern landmark; visit respectfully and follow local guidance."),
      A("Iranamadu Tank", "Landscape / Reservoir", "Sunset", "Large reservoir and surrounding landscape."),
      A("Elephant Pass", "Landmark / History", "Daytime", "Strategic northern corridor with historical significance."),
      A("Kilinochchi Public Library", "Civic / Culture", "Daytime", "Local civic and cultural landmark."),
      A("Pooneryn", "Coast / Lagoon", "Sunset", "Northern coastal and lagoon landscapes.")
    ]
  },
  Kurunegala: {
    tag: "Rock hills, ancient capitals & local life", attractions: [
      A("Athugala Rock", "Viewpoint / Landmark", "Sunset", "Iconic rock overlooking Kurunegala."),
      A("Yapahuwa Rock Fortress", "Heritage", "Morning", "Ancient rock fortress and former royal capital."),
      A("Ridi Viharaya", "Temple / Heritage", "Morning", "Historic Buddhist temple complex in the Kurunegala area."),
      A("Panduwasnuwara Kingdom", "Archaeology", "Morning", "Ancient royal and archaeological site."),
      A("Arankele Forest Monastery", "Heritage / Nature", "Morning", "Forest monastery and archaeological remains.")
    ]
  },
  Mannar: {
    tag: "Island heritage, lagoons & birdlife", attractions: [
      A("Mannar Fort", "Heritage", "Morning or sunset", "Historic fort on Mannar Island."),
      A("Baobab Tree", "Natural landmark", "Daytime", "Distinctive old baobab tree on Mannar Island."),
      A("Madhu Church", "Pilgrimage / Heritage", "Daytime", "Major Catholic pilgrimage destination in the north."),
      A("Talaimannar", "Coast / Railway", "Sunset", "Island-end coastal landscape and railway heritage."),
      A("Mannar Bird Sanctuary", "Wildlife", "Early morning", "Important northern wetland and bird habitat.")
    ]
  },
  Matale: {
    tag: "Caves, spice gardens & cultural triangle", attractions: [
      A("Dambulla Cave Temple", "World Heritage / Heritage", "Morning", "Historic cave-temple complex with religious art."),
      A("Sigiriya Rock Fortress", "World Heritage / Heritage", "Early morning", "Ancient rock fortress and landscaped archaeological site."),
      A("Pidurangala Rock", "Hike / Viewpoint", "Sunrise", "Popular viewpoint facing Sigiriya Rock."),
      A("Aluvihare Rock Temple", "Heritage", "Morning", "Historic Buddhist temple and cave complex."),
      A("Sembuwatta Lake", "Nature / Lake", "Daytime", "Highland lake and recreation area near Elkaduwa.")
    ]
  },
  Matara: {
    tag: "South coast beaches, forts & marine life", attractions: [
      A("Mirissa Beach", "Beach", "Sunset", "Popular south-coast beach."),
      A("Mirissa Whale Watching", "Marine wildlife", "Morning", "Boat-based whale watching; operator and sea conditions vary."),
      A("Dondra Head Lighthouse", "Landmark / Coast", "Sunset", "Southern coastal lighthouse and viewpoint."),
      A("Matara Fort", "Heritage", "Late afternoon", "Historic fort area in Matara town."),
      A("Polhena Beach", "Beach / Snorkelling", "Morning", "Popular coastal beach near Matara.")
    ]
  },
  Monaragala: {
    tag: "Wildlife, ancient sites & dry-zone adventure", attractions: [
      A("Gal Oya National Park", "Wildlife", "Early morning", "National park known for lake and wildlife experiences."),
      A("Buduruwagala", "Heritage", "Morning", "Rock-carved Buddhist images in a forest setting."),
      A("Maligavila", "Heritage", "Morning", "Historic Buddhist image site."),
      A("Kataragama", "Pilgrimage / Culture", "Evening", "Major multi-faith pilgrimage town on the southern edge of the district."),
      A("Yudaganawa Rajamaha Viharaya", "Heritage", "Morning", "Historic Buddhist site in the dry zone.")
    ]
  },
  Mullaitivu: {
    tag: "Northern coast, lagoons & quiet landscapes", attractions: [
      A("Mullaitivu Beach", "Beach", "Sunset", "Northern coastal landscape."),
      A("Nayaru Lagoon", "Lagoon / Nature", "Morning or sunset", "Northern lagoon and coastal ecosystem."),
      A("Chundikulam National Park", "Wildlife", "Early morning", "Northern protected coastal and wetland landscape."),
      A("Mullaitivu Lighthouse area", "Coast / Landmark", "Sunset", "Coastal landmark area; check local access."),
      A("Nanthi Kadal Lagoon", "Lagoon / Landscape", "Sunset", "Large northern lagoon and surrounding landscape.")
    ]
  },
  "Nuwara Eliya": {
    tag: "Tea country, lakes & cool hills", attractions: [
      A("Gregory Lake", "Lake / Park", "Evening", "Central lake and recreation area."),
      A("Horton Plains National Park", "Wildlife / Hike", "Early morning", "Highland protected area known for World's End and Baker's Falls."),
      A("Pedro Tea Factory", "Tea / Heritage", "Morning", "Tea-country experience near Nuwara Eliya."),
      A("Lover's Leap Waterfall", "Waterfall", "Daytime", "Scenic waterfall and walking experience."),
      A("Hakgala Botanical Garden", "Garden", "Morning", "Botanical garden in the highlands.")
    ]
  },
  Polonnaruwa: {
    tag: "Ancient city, temples & dry-zone lakes", attractions: [
      A("Ancient City of Polonnaruwa", "World Heritage / Archaeology", "Early morning", "Major medieval capital and archaeological complex."),
      A("Gal Vihara", "Heritage", "Morning", "Famous rock-carved Buddhist images in Polonnaruwa."),
      A("Parakrama Samudra", "Reservoir / Landscape", "Sunset", "Historic irrigation reservoir and landscape."),
      A("Polonnaruwa Vatadage", "Heritage", "Morning", "Circular relic house in the ancient city."),
      A("Minneriya National Park", "Wildlife", "Early morning / afternoon", "National park known for elephants and dry-zone wildlife.")
    ]
  },
  Puttalam: {
    tag: "Lagoon, beaches, wildlife & islands", attractions: [
      A("Kalpitiya", "Coast / Lagoon", "Sunset", "Coastal peninsula with lagoon and marine experiences."),
      A("Kalpitiya Beach", "Beach", "Sunset", "West-coast beach destination."),
      A("Wilpattu National Park", "Wildlife", "Early morning", "Large national park known for wildlife and natural lakes."),
      A("Anawilundawa Wetland Sanctuary", "Wetland / Wildlife", "Morning", "Important wetland and bird habitat."),
      A("Munneswaram Temple", "Temple / Heritage", "Morning", "Historic Hindu temple complex near Chilaw.")
    ]
  },
  Ratnapura: {
    tag: "Gem country, rainforests & waterfalls", attractions: [
      A("Sinharaja Forest Reserve", "World Heritage / Rainforest", "Early morning", "Biodiversity hotspot and protected rainforest."),
      A("Udawalawe National Park", "Wildlife", "Early morning", "National park known for elephants and open landscapes."),
      A("Bopath Ella", "Waterfall", "Daytime", "Popular waterfall near Kuruwita."),
      A("Maha Saman Devalaya", "Heritage / Pilgrimage", "Morning", "Major regional shrine in Ratnapura."),
      A("National Gem and Jewellery Authority Museum", "Museum / Gems", "Daytime", "Gem and jewellery-related visitor experience in Ratnapura.")
    ]
  },
  Trincomalee: {
    tag: "Harbour, temples, beaches & marine life", attractions: [
      A("Koneswaram Temple", "Temple / Heritage", "Morning or sunset", "Historic Hindu temple overlooking the harbour."),
      A("Fort Frederick", "Heritage", "Morning", "Historic fort area in Trincomalee."),
      A("Nilaveli Beach", "Beach", "Morning or sunset", "Major east-coast beach near Trincomalee."),
      A("Pigeon Island National Park", "Marine / Wildlife", "Morning", "Marine national park and snorkelling destination; conditions vary."),
      A("Marble Beach", "Beach", "Daytime", "Coastal beach area near Trincomalee.")
    ]
  },
  Vavuniya: {
    tag: "Northern heritage, temples & local life", attractions: [
      A("Vavuniya Archaeological Museum", "Museum / Archaeology", "Daytime", "Regional museum with archaeological heritage."),
      A("Madukanda Vihara", "Temple / Heritage", "Daytime", "Historic temple site in the Vavuniya area."),
      A("Kandasamy Kovil", "Temple / Culture", "Check local schedule", "Prominent Hindu temple in Vavuniya town."),
      A("Vavuniya Park", "Park / Local life", "Evening", "Town-centre green space for a relaxed stop."),
      A("Isinbassagala Ruwangiri Rajamaha Viharaya", "Heritage / Viewpoint", "Daytime", "Temple and rocky landscape near the Vavuniya region.")
    ]
  }
}

const DESTINATION_FALLBACKS = {
  Sigiriya: "https://images.unsplash.com/photo-1612862862126-865765df2ded?w=1400&q=85",
  Ella: "https://images.unsplash.com/photo-1574611122955-5baa61496637?w=1400&q=85",
  Kandy: "https://images.unsplash.com/photo-1665849050430-5e8c16bacf7e?w=1400&q=85",
  Colombo: "https://images.unsplash.com/photo-1708574138991-73b6cf07d614?w=1400&q=85",
  Galle: "https://images.unsplash.com/photo-1579989197111-928f586796a3?w=1400&q=85",
  Mirissa: "https://images.unsplash.com/photo-1668912321650-9c5452a1d960?w=1400&q=85",
  "Nuwara Eliya": "https://images.unsplash.com/photo-1559038298-ef4eecdfdbb3?w=1400&q=85",
  Anuradhapura: "https://images.unsplash.com/photo-1712746547176-3a4812c63da8?w=1400&q=85",
  Polonnaruwa: "https://images.unsplash.com/photo-1709729508706-87741ec2d50a?w=1400&q=85",
  Dambulla: "https://images.unsplash.com/photo-1656497107500-a2bc32cbe7d4?w=1400&q=85",
}

const PLACE_ALIASES = {
  ella: "Badulla",
  "nine arch bridge": "Badulla",
  "little adam's peak": "Badulla",
  sigiriya: "Matale",
  pidurangala: "Matale",
  dambulla: "Matale",
  mirissa: "Matara",
  "galle fort": "Galle",
  negombo: "Gampaha",
  bentota: "Kalutara",
  arugam: "Ampara",
  "arugam bay": "Ampara",
  pasikuda: "Batticaloa",
  nilaveli: "Trincomalee",
  wilpattu: "Puttalam",
  yala: "Hambantota",
  sinharaja: "Ratnapura",
  pinnawala: "Kegalle",
  kitulgala: "Kegalle",
  kataragama: "Monaragala",
  "horton plains": "Nuwara Eliya",
  anuradhapura: "Anuradhapura",
  polonnaruwa: "Polonnaruwa",
  jaffna: "Jaffna",
  vavuniya: "Vavuniya",
  batticaloa: "Batticaloa",
  trincomalee: "Trincomalee",
  colombo: "Colombo",
  kandy: "Kandy",
  galle: "Galle",
}

const HERO_QUERIES = [
  ["Sigiriya Rock Fortress Sri Lanka", "Sigiriya Rock", DESTINATION_FALLBACKS.Sigiriya],
  ["Ella Nine Arch Bridge Sri Lanka", "Ella Highlands", DESTINATION_FALLBACKS.Ella],
  ["Galle Fort Sri Lanka", "Galle Fort", DESTINATION_FALLBACKS.Galle],
  ["Mirissa Beach Sri Lanka", "Mirissa Coast", DESTINATION_FALLBACKS.Mirissa],
  ["Temple of the Sacred Tooth Relic Kandy Sri Lanka", "Kandy", DESTINATION_FALLBACKS.Kandy],
  ["Jaffna Fort Sri Lanka", "Jaffna", ""],
  ["Pasikuda Beach Batticaloa Sri Lanka", "Batticaloa Coast", ""],
  ["Horton Plains Sri Lanka", "Nuwara Eliya", DESTINATION_FALLBACKS["Nuwara Eliya"]],
]

const STYLES = [
  ["couple", "❤️", "Couple / Romantic"], ["honeymoon", "💍", "Honeymoon"], ["friends", "🧑‍🤝‍🧑", "Friends"],
  ["family", "👨‍👩‍👧‍👦", "Family"], ["kids", "🧸", "Family with Kids"], ["solo", "🎒", "Solo"],
  ["business", "💼", "Business / Office"], ["photography", "📸", "Photography"], ["adventure", "🏔️", "Adventure"],
  ["beach", "🏖️", "Beach & Relaxation"], ["food", "🍛", "Food & Local Experiences"], ["culture", "🏛️", "Culture & Heritage"],
  ["nature", "🌿", "Nature & Wildlife"], ["nightlife", "🌙", "Nightlife"]
]

const EMERGENCY = [
  ["Police emergency", "119", "https://www.police.lk/?page_id=1334"],
  ["Police information", "118", "https://www.police.lk/?page_id=1334"],
  ["Ambulance", "1990", "https://www.1990.lk/"],
  ["Fire & rescue", "110", "https://www.srilanka.travel/emergency-services"],
  ["Tourism hotline", "1912", "https://www.srilanka.travel/contact-details"],
  ["Tourist Police", "011-2421052", "https://www.police.lk/?page_id=1301"],
  ["Disaster Management", "117", "https://www.dmc.gov.lk/"]
]

function mapsUrl(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place}, Sri Lanka`)}`
}
function hotelUrl(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`hotels in ${place}, Sri Lanka`)}`
}
function foodUrl(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`restaurants in ${place}, Sri Lanka`)}`
}
function videoUrl(place) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${place} Sri Lanka travel`)}`
}

async function findCommonsImage(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url&iiurlwidth=1200&format=json&origin=*`
  const response = await fetch(url)
  if (!response.ok) throw new Error("image request failed")
  const json = await response.json()
  const pages = Object.values(json?.query?.pages || {})
  const preferred = pages.find(p => p.imageinfo?.[0]?.thumburl && !/logo|map|flag|icon|diagram/i.test(p.title))
  return preferred?.imageinfo?.[0]?.thumburl || preferred?.imageinfo?.[0]?.url || ""
}

function RealImage({ query, fallback, alt }) {
  const [src, setSrc] = useState(fallback || "")
  const [loaded, setLoaded] = useState(Boolean(fallback))

  useEffect(() => {
    let alive = true
    const key = `lv-image-${query}`
    const cached = sessionStorage.getItem(key)
    if (cached) {
      setSrc(cached)
      setLoaded(true)
      return () => { alive = false }
    }
    findCommonsImage(query).then(image => {
      if (!alive || !image) return
      sessionStorage.setItem(key, image)
      setSrc(image)
      setLoaded(true)
    }).catch(() => {})
    return () => { alive = false }
  }, [query])

  return src ? (
    <img className={loaded ? "real-image loaded" : "real-image"} src={src} alt={alt} loading="lazy" onError={() => setSrc(fallback || "")} />
  ) : <div className="image-empty">Real photo loading…</div>
}

function speak(text, lang = "en-US") {
  if (!("speechSynthesis" in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = lang
  utterance.rate = 0.98
  utterance.pitch = 1
  window.speechSynthesis.speak(utterance)
}

function makeReply(text, destination) {
  const q = text.toLowerCase()
  if (/^(hi|hello|hey|vanakkam|வணக்கம்)\b/i.test(text.trim())) {
    return "Hi! I’m LankaVoya AI. Tell me any Sri Lankan place, how many days you have, your budget, or the kind of trip you want. I can help with places, stays, food and a day-by-day plan."
  }
  if (q.includes("emergency") || q.includes("police") || q.includes("ambulance")) {
    return "For an emergency in Sri Lanka: Police 119, Ambulance 1990, Fire and Rescue 110, and Tourism Hotline 1912."
  }
  if (q.includes("hotel") || q.includes("stay") || q.includes("room")) {
    return `I can help you find stays in ${destination || "your destination"}. I will open a live map search so you see current hotel names, ratings, availability and prices instead of invented room data.`
  }
  if (q.includes("food") || q.includes("restaurant") || q.includes("eat")) {
    return `For food in ${destination || "Sri Lanka"}, I can open a live restaurant search. That keeps the names, ratings and opening status current rather than using fake restaurant data.`
  }
  if (q.includes("sri lanka") && (q.includes("place") || q.includes("visit") || q.includes("tourist"))) {
    return "Sri Lanka has 25 administrative districts. Tell me a district or city such as Colombo, Kandy, Jaffna, Vavuniya, Ella, Galle or Trincomalee, and I’ll show real places for that area."
  }
  const match = DISTRICTS.find(d => q.includes(d.toLowerCase()))
  if (match) {
    const places = DISTRICT_DATA[match].attractions.slice(0, 5).map(x => x.name).join(", ")
    return `${match} has real places including ${places}. Tell me your days and budget and I’ll build the route around them.`
  }
  if (q.includes("budget")) return "Tell me the destination, number of days and LKR budget. I’ll calculate a daily target and use real attraction names. Hotel and restaurant prices are linked to live searches because they change."
  return "I can help with any of Sri Lanka’s 25 districts. Say a place like Vavuniya, Colombo or Kandy, or say something like ‘3 days in Vavuniya for a couple with LKR 30,000’."
}

function resolveDestination(value) {
  const q = value.trim().toLowerCase()
  if (!q) return ""
  const exact = DISTRICTS.find(d => d.toLowerCase() === q)
  if (exact) return exact
  const alias = Object.entries(PLACE_ALIASES).find(([key]) => q === key || q.includes(key))
  return alias?.[1] || ""
}

function NumberField({ label, value, setValue, min, max, step = 1, suffix }) {
  const n = Number(value) || 0
  const change = delta => {
    const next = Math.min(max, Math.max(min, n + delta))
    setValue(next)
  }
  return (
    <div className="number-field">
      <div className="number-label">{label}</div>
      <div className="number-control">
        <button type="button" aria-label={`Decrease ${label}`} onClick={() => change(-step)}>−</button>
        <input aria-label={label} type="number" min={min} max={max} step={step} value={value} onChange={e => setValue(e.target.value)} />
        <button type="button" aria-label={`Increase ${label}`} onClick={() => change(step)}>+</button>
      </div>
      {suffix && <small>{suffix}</small>}
    </div>
  )
}

function HeroGallery() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setActive(v => (v + 1) % HERO_QUERIES.length), 5000)
    return () => window.clearInterval(id)
  }, [])
  return (
    <div className="hero-photo">
      {HERO_QUERIES.map(([query, label, fallback], index) => (
        <div key={query} className={`hero-slide ${active === index ? "is-active" : ""}`}>
          <RealImage query={query} fallback={fallback} alt={`${label}, Sri Lanka`} />
        </div>
      ))}
      <div className="hero-overlay" />
      <div className="hero-chip">🇱🇰 <b>Sri Lanka</b></div>
      <div className="hero-copy-card"><small>REAL PLACES · REAL JOURNEYS</small><b>{HERO_QUERIES[active][1]} · Plan smarter.</b></div>
      <div className="route-dots">{HERO_QUERIES.map((_, i) => <button type="button" key={i} aria-label={`Show slide ${i + 1}`} className={active === i ? "active" : ""} onClick={() => setActive(i)} />)}</div>
      <div className="hero-shimmer" />
    </div>
  )
}

function App() {
  const [active, setActive] = useState("Explore")
  const [destination, setDestination] = useState("")
  const [days, setDays] = useState(3)
  const [budget, setBudget] = useState(45000)
  const [styles, setStyles] = useState(["couple"])
  const [trip, setTrip] = useState(null)
  const [destinationSearch, setDestinationSearch] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [voiceOpen, setVoiceOpen] = useState(false)
  const [chatInput, setChatInput] = useState("")
  const [messages, setMessages] = useState([{ role: "ai", text: "Hi! I’m LankaVoya AI. Ask me about any place in Sri Lanka." }])
  const [voiceMessages, setVoiceMessages] = useState([{ role: "ai", text: "Hi! I’m ready. Tap Start speaking and talk naturally." }])
  const [listening, setListening] = useState(false)
  const recognitionRef = useRef(null)

  const suggestions = useMemo(() => {
    const q = destination.toLowerCase().trim()
    return DISTRICTS.filter(d => !q || d.toLowerCase().includes(q)).slice(0, 10)
  }, [destination])

  useEffect(() => {
    const close = event => {
      if (!event.target.closest(".destination-field")) setShowSuggestions(false)
    }
    document.addEventListener("mousedown", close)
    return () => document.removeEventListener("mousedown", close)
  }, [])

  const visibleDistricts = useMemo(() => {
    const q = destinationSearch.toLowerCase().trim()
    return DISTRICTS.filter(d => !q || d.toLowerCase().includes(q))
  }, [destinationSearch])

  const selectedDistrict = useMemo(() => {
    return resolveDestination(destination) || DISTRICTS.find(d => d.toLowerCase().includes(destination.trim().toLowerCase())) || ""
  }, [destination])

  const data = selectedDistrict ? DISTRICT_DATA[selectedDistrict] : null

  function goTo(id, tab) {
    if (tab) setActive(tab)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  function toggleStyle(id) {
    setStyles(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id])
  }

  function selectDestination(name) {
    setDestination(name)
    setShowSuggestions(false)
    goTo("planner", "Plan Trip")
  }

  function generateTrip(event) {
    event?.preventDefault()
    const district = resolveDestination(destination)
    const typedPlace = destination.trim()
    if (!typedPlace) {
      alert("Please enter a Sri Lankan district, city, attraction or place.")
      return
    }
    const safeDays = Math.max(1, Math.min(30, Number(days) || 1))
    const safeBudget = Math.max(0, Number(budget) || 0)
    setShowSuggestions(false)
    setTrip({
      district: district || typedPlace,
      resolvedDistrict: district || "",
      days: safeDays,
      budget: safeBudget,
      styles: styles.length ? styles : ["solo"]
    })
    setTimeout(() => goTo("journey"), 60)
  }

  function sendChat(text = chatInput) {
    const clean = text.trim()
    if (!clean) return
    const reply = makeReply(clean, selectedDistrict || destination)
    setMessages(current => [...current, { role: "user", text: clean }, { role: "ai", text: reply }])
    setChatInput("")
    speak(reply)
  }

  function startVoice() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      const text = "Voice recognition is not available in this browser. Please use Chrome or another browser with Web Speech support."
      setVoiceMessages(current => [...current, { role: "ai", text }])
      speak(text)
      return
    }
    const recognition = new SpeechRecognition()
    recognition.lang = "en-US"
    recognition.maxAlternatives = 3
    recognition.interimResults = true
    recognition.continuous = false
    recognition.onstart = () => setListening(true)
    recognition.onresult = event => {
      let transcript = ""
      for (let i = event.resultIndex; i < event.results.length; i++) transcript += event.results[i][0].transcript
      if (event.results[event.results.length - 1].isFinal) {
        const reply = makeReply(transcript, selectedDistrict || destination)
        setVoiceMessages(current => [...current, { role: "heard", text: transcript }, { role: "ai", text: reply }])
        const district = resolveDestination(transcript)
        if (district) setDestination(district)
        speak(reply)
      }
    }
    recognition.onerror = () => setListening(false)
    recognition.onend = () => setListening(false)
    recognitionRef.current = recognition
    recognition.start()
  }

  function stopVoice() {
    recognitionRef.current?.stop()
    setListening(false)
  }

  const itinerary = trip ? Array.from({ length: trip.days }, (_, index) => {
    const day = index + 1
    const districtData = trip.resolvedDistrict ? DISTRICT_DATA[trip.resolvedDistrict] : null
    const attraction = districtData
      ? districtData.attractions[index % districtData.attractions.length]
      : {
          name: day === 1 ? `Arrival & explore ${trip.district}` : `Explore ${trip.district}`,
          type: "Live place search",
          best: day === 1 ? "Morning to evening" : "Daytime",
          note: `Use the live Maps link to find verified attractions, restaurants and stays around ${trip.district}.`
        }
    const phase = day === 1 ? "Arrival & first look" : day === trip.days ? "Signature experience & departure" : index % 2 ? "Nature, culture & local life" : "Signature highlights"
    return { day, phase, attraction }
  }) : []

  return (
    <div className="app">
      <nav className="navbar">
        <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <span className="brand-mark">LV</span>
          <span><b>LankaVoya</b><small>AI TRAVEL COMPANION</small></span>
        </button>
        <div className="nav-links">
          {["Explore", "Plan Trip", "Destinations", "About"].map(item => (
            <button key={item} className={`nav-link ${active === item ? "active" : ""}`} onClick={() => goTo(item === "Plan Trip" ? "planner" : item === "Destinations" ? "destinations" : item === "About" ? "about" : "top", item)}>{item}</button>
          ))}
        </div>
        <button className="nav-ai-btn" onClick={() => setChatOpen(true)}>✦ Ask LankaVoya</button>
      </nav>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow"><i /> REAL SRI LANKA · AI TRAVEL PLANNER</span>
            <h1>Discover Sri Lanka.<br /><span>Travel smarter.</span></h1>
            <p>Real destinations, real places, live map links and a personal AI companion for your journey.</p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => goTo("planner", "Plan Trip")}>✦ Start Exploring <b>→</b></button>
              <button className="secondary-btn" onClick={() => setVoiceOpen(true)}>🎙️ Talk to AI</button>
            </div>
            <div className="hero-proof"><strong>25 districts</strong><span>•</span><strong>Real attractions</strong><span>•</span><strong>Live maps</strong></div>
          </div>

          <div className="hero-media">
            <HeroGallery />
            <button className="float-card ai-float" onClick={() => setChatOpen(true)}>✦ <span><small>LankaVoya AI</small><b>Ready to plan</b></span><em /></button>
            <button className="float-card voice-float" onClick={() => setVoiceOpen(true)}>🎙️ <span><small>Voice Assistant</small><b>Talk naturally</b></span></button>
            <div className="hero-map-line line-a" />
            <div className="hero-map-line line-b" />
          </div>
        </section>

        <section className="planner-section" id="planner">
          <div className="section-top"><div><span className="section-label">YOUR JOURNEY STARTS HERE</span><h2>Where do you want to go?</h2><p>Select any of Sri Lanka’s 25 administrative districts. No fake place names.</p></div><span className="smart-badge">✦ Real-place planning</span></div>
          <form className="planner-card" onSubmit={generateTrip}>
            <div className="destination-field">
              <label className="field-label">Where are you going?</label>
              <div className="destination-input-wrap">
                <span>📍</span>
                <input
                  value={destination}
                  onChange={e => { setDestination(e.target.value); setShowSuggestions(true) }}
                  onFocus={() => setShowSuggestions(true)}
                  onKeyDown={e => {
                    if (e.key === "Escape") setShowSuggestions(false)
                    if (e.key === "Enter" && suggestions[0] && showSuggestions) {
                      e.preventDefault()
                      selectDestination(suggestions[0])
                    }
                  }}
                  placeholder="Type any district, city or place — Colombo, Vavuniya, Ella, Galle Fort…"
                  autoComplete="off"
                />
                {destination && <button type="button" className="clear-input" onClick={() => { setDestination(""); setShowSuggestions(false) }}>×</button>}
              </div>
              {showSuggestions && destination.trim() && suggestions.length > 0 && (
                <div className="suggestions" role="listbox">
                  {suggestions.map(item => (
                    <button type="button" key={item} onMouseDown={e => e.preventDefault()} onClick={() => selectDestination(item)}>
                      <span>📍</span><span><b>{item}</b><small>{DISTRICT_DATA[item].tag}</small></span>
                    </button>
                  ))}
                </div>
              )}
              {showSuggestions && destination.trim() && suggestions.length === 0 && (
                <div className="suggestions suggestions-empty">
                  <div><span>🔎</span><span><b>Keep typing — custom places are supported.</b><small>Examples: Galle Fort, Nine Arch Bridge, Jaffna Fort, your hotel or a city.</small></span></div>
                </div>
              )}
            </div>

            <div className="form-grid">
              <NumberField label="How many days?" value={days} setValue={setDays} min={1} max={30} suffix="1–30 days" />
              <NumberField label="Your total budget" value={budget} setValue={setBudget} min={0} max={10000000} step={1000} suffix="LKR · use + / − or type" />
            </div>

            <div className="field-label style-title">What kind of trip is this?</div>
            <div className="style-grid">{STYLES.map(([id, icon, label]) => <button type="button" key={id} className={`style-chip ${styles.includes(id) ? "selected" : ""}`} onClick={() => toggleStyle(id)}><span>{icon}</span>{label}</button>)}</div>

            <div className="planner-footer"><div><small>Budget target</small><strong>≈ LKR {Math.round((Number(budget) || 0) / Math.max(1, Number(days) || 1)).toLocaleString()} / day</strong></div><button className="primary-btn" type="submit">✦ Build my real journey <b>→</b></button></div>
          </form>
        </section>

        {trip && (
          <section className="journey-section" id="journey">
            <div className="journey-head"><div><span className="section-label">YOUR AI-GENERATED JOURNEY</span><h2>{trip.days}-day {trip.district} journey</h2><p>Built from real attraction names. Opening times, tickets, rooms and restaurant prices are linked to live sources instead of invented values.</p></div><button className="secondary-btn" onClick={() => setTrip(null)}>↻ Start over</button></div>
            <div className="summary-grid"><div><small>DESTINATION</small><b>📍 {trip.district}</b></div><div><small>DURATION</small><b>🗓️ {trip.days} Days</b></div><div><small>BUDGET</small><b>💰 LKR {Number(trip.budget).toLocaleString()}</b></div><div><small>DAILY TARGET</small><b>≈ LKR {Math.round(trip.budget / trip.days).toLocaleString()}</b></div></div>

            <div className="journey-layout">
              <div className="day-list">
                {itinerary.map(item => <article className="day-card" key={item.day}><div className="day-number">{String(item.day).padStart(2, "0")}</div><div><span>DAY {String(item.day).padStart(2, "0")} · {item.phase}</span><h3>{item.attraction.name}</h3><p>{item.attraction.note}</p><div className="day-meta"><b>{item.attraction.type}</b><em>Best: {item.attraction.best}</em></div></div><a href={mapsUrl(item.attraction.name)} target="_blank" rel="noreferrer">↗</a></article>)}
              </div>
              <aside className="journey-side">
                <div className="live-map-card"><iframe title={`Live map of ${trip.district}`} src={`https://www.google.com/maps?q=${encodeURIComponent(`${trip.district}, Sri Lanka`)}&output=embed`} loading="lazy" /></div>
                <div className="live-actions"><a href={mapsUrl(trip.district)} target="_blank" rel="noreferrer">🗺 Open live map</a><a href={videoUrl(trip.district)} target="_blank" rel="noreferrer">▶ Real travel videos</a></div>
              </aside>
            </div>

            <div className="travel-tools"><div><span>🏨</span><div><b>Where to stay</b><small>Live hotels, guesthouses & room prices</small></div><a href={hotelUrl(trip.district)} target="_blank" rel="noreferrer">Find stays ↗</a></div><div><span>🍛</span><div><b>Where to eat</b><small>Live restaurants, ratings & opening status</small></div><a href={foodUrl(trip.district)} target="_blank" rel="noreferrer">Find food ↗</a></div><div><span>🚨</span><div><b>Emergency help</b><small>Official Sri Lanka emergency contacts</small></div><button type="button" onClick={() => goTo("emergency")}>View numbers ↗</button></div></div>
          </section>
        )}

        <section className="districts-section" id="destinations">
          <div className="section-top"><div><span className="section-label">25 DISTRICTS · REAL PLACES</span><h2>Explore the whole island.</h2><p>Search a district, open its real attraction list, view it on Maps, or send it to the planner.</p></div><div className="island-search">⌕<input value={destinationSearch} onChange={e => setDestinationSearch(e.target.value)} placeholder="Search district…" /></div></div>
          <div className="district-grid">
            {visibleDistricts.map(district => <article className="district-card" key={district} onClick={() => selectDestination(district)}><div className="district-image"><RealImage query={`${district} District Sri Lanka`} fallback={DESTINATION_FALLBACKS[district]} alt={`${district} District, Sri Lanka`} /><div className="district-shade" /></div><div className="district-content"><span>🇱🇰 {DISTRICT_DATA[district].tag}</span><h3>{district}</h3><small>{DISTRICT_DATA[district].attractions.length} featured real places</small><button type="button" onClick={e => { e.stopPropagation(); selectDestination(district) }}>Plan →</button></div></article>)}
          </div>
        </section>

        {selectedDistrict && (
          <section className="attractions-section" id="places">
            <div className="section-top"><div><span className="section-label">REAL PLACES IN {selectedDistrict.toUpperCase()}</span><h2>{selectedDistrict} highlights.</h2><p>Every attraction below is a named real place. Tap a card for live Maps or a real travel-video search.</p></div><a className="secondary-btn link-btn" href={mapsUrl(selectedDistrict)} target="_blank" rel="noreferrer">Open all on Maps ↗</a></div>
            <div className="attraction-grid">{data.attractions.map(place => <article className="attraction-card" key={place.name}><div className="attraction-image"><RealImage query={`${place.name}, ${selectedDistrict}, Sri Lanka`} alt={`${place.name}, Sri Lanka`} /><div className="image-label">REAL PLACE</div></div><div className="attraction-body"><small>{place.type}</small><h3>{place.name}</h3><p>{place.note}</p><div className="attraction-meta"><span>🕒 {place.best}</span><span>📍 {selectedDistrict}</span></div><div className="card-links"><a href={mapsUrl(place.name)} target="_blank" rel="noreferrer">View location ↗</a><a href={videoUrl(place.name)} target="_blank" rel="noreferrer">Watch videos ▶</a></div></div></article>)}</div>
          </section>
        )}

        <section className="emergency-section" id="emergency">
          <div><span className="section-label">SAFETY FIRST</span><h2>Emergency & visitor help.</h2><p>These numbers come from official Sri Lankan tourism / police sources. Save them before you travel.</p></div>
          <div className="emergency-grid">{EMERGENCY.map(([name, number, link]) => <a key={name} href={link} target="_blank" rel="noreferrer"><span>{name}</span><b>{number}</b><em>↗</em></a>)}</div>
        </section>

        <section className="about-section" id="about"><span className="section-label">ABOUT LANKAVOYA</span><h2>Beautiful UI. Honest travel data.</h2><p>LankaVoya does not pretend that changing hotel prices, room availability, restaurant hours or ticket fees are fixed. Those are opened through live searches so the traveller can verify them before booking.</p><div className="about-pills"><span>25 districts</span><span>Real attraction names</span><span>Live Maps</span><span>Voice conversation</span><span>Speech replies</span><span>Responsive UI</span></div></section>
      </main>

      <footer><div className="footer-brand"><span className="brand-mark">LV</span><span><b>LankaVoya</b><small>AI TRAVEL COMPANION</small></span></div><p>Intelligent journeys. Authentic Sri Lanka.</p><span>© 2026 LankaVoya AI</span></footer>

      {chatOpen && <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setChatOpen(false)}><div className="chat-panel"><header><div><b>✦ LankaVoya AI</b><small>Text conversation · real Sri Lankan travel help</small></div><button onClick={() => setChatOpen(false)}>×</button></header><div className="chat-messages">{messages.map((m, i) => <div key={i} className={m.role}>{m.text}</div>)}</div><div className="chat-suggestions"><button onClick={() => sendChat("Hi")}>Hi 👋</button><button onClick={() => sendChat("What places can I visit in Sri Lanka?")}>Sri Lanka places</button><button onClick={() => sendChat("What places are in Vavuniya?")}>Vavuniya</button><button onClick={() => sendChat("Find hotels")}>Hotels</button></div><div className="chat-input"><input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()} placeholder="Ask about any place…" /><button onClick={() => sendChat()}>→</button></div><div className="chat-bottom"><button onClick={() => { setChatOpen(false); setVoiceOpen(true) }}>🎙️ Continue with voice</button></div></div></div>}

      {voiceOpen && <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setVoiceOpen(false)}><div className="voice-panel"><button className="close" onClick={() => { stopVoice(); setVoiceOpen(false) }}>×</button><div className={`voice-orb ${listening ? "listening" : ""}`}><span>🎙️</span></div><span className="section-label">VOICE CONVERSATION</span><h2>Talk to LankaVoya.</h2><p>Say “Hi”, ask for places, hotels, food, a district or a trip plan. The assistant answers and speaks back.</p><div className="voice-messages">{voiceMessages.map((m, i) => <div key={i} className={m.role}>{m.text}</div>)}</div><div className="voice-buttons">{listening ? <button className="primary-btn" onClick={stopVoice}>■ Stop listening</button> : <button className="primary-btn" onClick={startVoice}>🎙️ Start speaking</button>}<button className="secondary-btn" onClick={() => { setVoiceOpen(false); setChatOpen(true) }}>Open text chat</button></div><small className="voice-note">Voice recognition uses your browser’s Web Speech API. Speech replies use your device’s available voice.</small></div></div>}
    </div>
  )
}

export default App

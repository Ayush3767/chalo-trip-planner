/* Chalo trip planner - destination data.
   Places, food, stays, petrol rates and mapped road distances.
   Prices are indicative 2026-27 estimates in INR, not live rates. */

/* Chalo trip planner - curated destination data.
   All prices are indicative 2026 estimates in INR, not live rates. */

const ORIGIN = { name: "Bengaluru", code: "BLR", lat: 12.972, lon: 77.594 };

const DESTINATIONS = [
  {
    id: "hampi", name: "Hampi", state: "Karnataka", code: "HMP",
    lat: 15.335, lon: 76.46, tier: 1, air: false, airNote: "Hubli, 160 km",
    blurb: "Boulder fields, ruined empires, and the cheapest sunsets in India.",
    aka: ["hampe", "vijayanagara", "ruins", "boulders"],
    slow: { n: "Hippie Island slow afternoon", note: "Hammocks, banana pancakes, nothing else." },
    places: [
      { n: "Virupaksha Temple", a: "Hampi Bazaar", note: "Still a working temple. The elephant walks to the river at 8am.", cost: 0, t: 0 },
      { n: "Vittala Temple", a: "East of the bazaar", note: "Stone chariot and the musical pillars. Go at opening.", cost: 40, t: 0 },
      { n: "Hemakuta Hill", a: "Above Hampi Bazaar", note: "Fifteen minute climb, the classic sunset spot.", cost: 0, t: 2 },
      { n: "Matanga Hill", a: "Centre of the ruins", note: "Highest point around. Up before 6am for sunrise.", cost: 0, t: 0 },
      { n: "Lotus Mahal and Elephant Stables", a: "Zenana enclosure", note: "Royal quarters, best before the heat lands.", cost: 30, t: 1 },
      { n: "Anegundi", a: "Across the Tungabhadra", note: "Older than Hampi and almost empty. Coracle across.", cost: 60, t: 1 },
      { n: "Hippie Island", a: "Virupapur Gaddi", note: "Cafes, hammocks, paddy fields. Slower side of the river.", cost: 0, t: 1 },
      { n: "Tungabhadra coracle ride", a: "Below the bazaar ghats", note: "Round bamboo boats, twenty minutes.", cost: 150, t: 2 }
    ],
    foods: [
      { n: "Jolada rotti with ennegayi", w: "Thali places on the bazaar road", price: 120, veg: true },
      { n: "Akki rotti and chutney", w: "Breakfast stalls, Hampi Bazaar", price: 80, veg: true },
      { n: "Banana pancake", w: "Hippie Island cafes", price: 90, veg: true },
      { n: "Tender coconut", w: "Anywhere on the bazaar road", price: 40, veg: true },
      { n: "Filter coffee", w: "Hotels near the bus stand", price: 25, veg: true }
    ],
    tips: [
      "One ASI ticket covers the Vittala complex and the Zenana enclosure on the same day.",
      "Coracles are cheaper at Anegundi than below Hampi Bazaar.",
      "Overnight buses from Bengaluru save a night of stay."
    ]
  },
  {
    id: "goa", name: "Goa", state: "Goa", code: "GOA",
    lat: 15.491, lon: 73.827, tier: 2,
    blurb: "Portuguese lanes, fish curry rice, and beaches that start where the road ends.",
    aka: ["panjim", "panaji", "anjuna", "palolem", "north goa", "south goa", "beach"],
    slow: { n: "Beach time", note: "Pick a shack, stay until the light goes." },
    places: [
      { n: "Fontainhas", a: "Panaji", note: "Mustard and blue Latin quarter. Walk it before 8am.", cost: 0, t: 0 },
      { n: "Basilica of Bom Jesus", a: "Old Goa", note: "Baroque church from 1605, a UNESCO site.", cost: 0, t: 0 },
      { n: "Anjuna Beach", a: "North Goa", note: "Rocky cove, flea market on Wednesdays.", cost: 0, t: 1 },
      { n: "Chapora Fort", a: "Above Vagator", note: "Ramparts over the river mouth. Stay for sunset.", cost: 0, t: 2 },
      { n: "Fort Aguada", a: "Sinquerim", note: "Seventeenth century fort and lighthouse.", cost: 50, t: 1 },
      { n: "Divar Island ferry", a: "Old Goa jetty", note: "River ferry with scooters on board. Almost free.", cost: 10, t: 1 },
      { n: "Palolem Beach", a: "South Goa", note: "Calm crescent. A long ride, worth the early start.", cost: 0, t: 0 },
      { n: "Dudhsagar Falls", a: "Kulem", note: "Jeep from Kulem, seasonal and crowded.", cost: 400, t: 0 }
    ],
    foods: [
      { n: "Fish curry rice", w: "Local khanaval canteens", price: 220, veg: false },
      { n: "Prawn balchao", w: "Goan kitchens, with poi", price: 300, veg: false },
      { n: "Poi with choris pao", w: "Any bakery, breakfast", price: 120, veg: false },
      { n: "Bebinca", w: "Bakeries in Panaji", price: 100, veg: true },
      { n: "Chicken xacuti", w: "Mid-range Goan restaurants", price: 280, veg: false }
    ],
    tips: [
      "Scooter rental beats taxis the moment there are two of you.",
      "North Goa shacks cost less a street back from the sand.",
      "The Mandovi ferry skips the long bridge ride to Divar."
    ]
  },
  {
    id: "udaipur", name: "Udaipur", state: "Rajasthan", code: "UDR",
    lat: 24.585, lon: 73.712, tier: 2,
    blurb: "A lake city built for walking slowly and eating ghee-heavy food.",
    aka: ["lake city", "mewar", "city of lakes", "rajasthan lake"],
    slow: { n: "Rooftop chai", note: "Any rooftop facing the lake. Cheapest hour of the day." },
    places: [
      { n: "City Palace", a: "Lake Pichola", note: "Lakeside palace, two hours, go at opening.", cost: 400, t: 0 },
      { n: "Lake Pichola boat", a: "Rameshwar Ghat", note: "Sunset boat past the island palaces.", cost: 500, t: 2 },
      { n: "Jagdish Temple", a: "Old city", note: "Indo-Aryan temple from 1651. Free.", cost: 0, t: 0 },
      { n: "Bagore ki Haveli", a: "Gangaur Ghat", note: "Dharohar folk dance at 7pm.", cost: 150, t: 2 },
      { n: "Sajjangarh Monsoon Palace", a: "Hill above the city", note: "Sunset over the Aravallis.", cost: 250, t: 2 },
      { n: "Fateh Sagar Lake", a: "North of the old city", note: "Evening walk and kulfi at the ghats.", cost: 0, t: 1 },
      { n: "Ambrai Ghat", a: "Hanuman Ghat side", note: "The free view of the palace across the water.", cost: 0, t: 1 },
      { n: "Karni Mata ropeway", a: "Near the lake", note: "Quick ride for a city panorama.", cost: 150, t: 0 }
    ],
    foods: [
      { n: "Dal baati churma", w: "Anywhere in the old city", price: 200, veg: true },
      { n: "Gatte ki sabzi", w: "Local thali places", price: 180, veg: true },
      { n: "Pyaaz kachori", w: "Sweet and snack shops", price: 40, veg: true },
      { n: "Mewari thali", w: "Thali restaurants near Jagdish", price: 250, veg: true },
      { n: "Masala chai", w: "Street stalls", price: 20, veg: true }
    ],
    tips: [
      "Sleep in the old city: everything worth seeing is a walk away.",
      "The free ghat view beats the boat if the budget is tight.",
      "Thalis are unlimited. One big lunch can carry the day."
    ]
  },
  {
    id: "jaipur", name: "Jaipur", state: "Rajasthan", code: "JAI",
    lat: 26.912, lon: 75.787, tier: 2,
    blurb: "Pink walls, forts on ridges, and a bazaar for everything.",
    aka: ["pink city", "amber", "amer", "rajasthan capital"],
    slow: { n: "Bazaar wander", note: "Johari and Bapu Bazaar, with no shopping list." },
    places: [
      { n: "Amber Fort", a: "Amer", note: "Hill fort with the Sheesh Mahal. Bus 5 from the old city.", cost: 200, t: 0 },
      { n: "Hawa Mahal", a: "Badi Choupad", note: "Best photographed from the chai shop opposite.", cost: 200, t: 0 },
      { n: "City Palace", a: "Old city", note: "Courtyards and the silver urns.", cost: 200, t: 0 },
      { n: "Jantar Mantar", a: "Next to City Palace", note: "Eighteenth century astronomical instruments.", cost: 200, t: 1 },
      { n: "Nahargarh Fort", a: "Ridge above the city", note: "The whole city at sunset.", cost: 200, t: 2 },
      { n: "Panna Meena ka Kund", a: "Amer", note: "Symmetrical stepwell, fifteen minutes.", cost: 0, t: 1 },
      { n: "Johari Bazaar", a: "Old city", note: "Jewellery lanes, best after 6pm.", cost: 0, t: 2 },
      { n: "Albert Hall Museum", a: "Ram Niwas Garden", note: "Indo-Saracenic museum, lit up at night.", cost: 150, t: 1 }
    ],
    foods: [
      { n: "Pyaaz kachori", w: "Rawat or any sweet shop", price: 40, veg: true },
      { n: "Dal baati churma", w: "Thali places in the old city", price: 200, veg: true },
      { n: "Lassi at Lassiwala", w: "MI Road", price: 60, veg: true },
      { n: "Mirchi vada", w: "Evening stalls", price: 40, veg: true },
      { n: "Ghewar", w: "Sweet shops, winter best", price: 90, veg: true }
    ],
    tips: [
      "A composite ticket covers Amber, Nahargarh, Jantar Mantar and more for less.",
      "Local buses to Amber cost a fraction of the auto fare.",
      "Stay in the old city, walk to half the list."
    ]
  },
  {
    id: "varanasi", name: "Varanasi", state: "Uttar Pradesh", code: "VNS",
    lat: 25.317, lon: 82.973, tier: 1,
    blurb: "Ghats, aarti, and the cheapest good food in the country.",
    aka: ["banaras", "benares", "kashi", "banares", "ganga ghat"],
    slow: { n: "Ghat sit", note: "Pick a step, watch the river, drink chai." },
    places: [
      { n: "Dashashwamedh Ghat aarti", a: "Main ghat", note: "Starts around 6:45pm. Arrive early for the steps.", cost: 0, t: 2 },
      { n: "Sunrise boat ride", a: "Assi Ghat", note: "Ninety minutes downstream. Shared boats are cheapest.", cost: 200, t: 0 },
      { n: "Kashi Vishwanath", a: "Old city", note: "New corridor. Phones stay outside.", cost: 0, t: 0 },
      { n: "Sarnath", a: "10km out", note: "Where Buddha gave his first sermon. Museum is extra.", cost: 50, t: 1 },
      { n: "Manikarnika Ghat", a: "Old city", note: "Cremation ghat. Watch from a distance, no photos.", cost: 0, t: 0 },
      { n: "Ramnagar Fort", a: "Across the river", note: "Dusty museum, good river view.", cost: 150, t: 1 },
      { n: "Banaras Hindu University", a: "South of the city", note: "Quiet campus with a temple inside.", cost: 0, t: 1 },
      { n: "Blue Lassi lane", a: "Near Manikarnika", note: "The famous lassi shop, walls covered in notes.", cost: 80, t: 1 }
    ],
    foods: [
      { n: "Kachori sabzi", w: "Morning stalls, anywhere in the old city", price: 40, veg: true },
      { n: "Blue Lassi", w: "Lane near Manikarnika", price: 80, veg: true },
      { n: "Banarasi paan", w: "Any paan stall", price: 20, veg: true },
      { n: "Thandai", w: "Old city lanes", price: 40, veg: true },
      { n: "Malaiyo", w: "Winter only, morning stalls", price: 50, veg: true }
    ],
    tips: [
      "Walk the ghats from Assi to Manikarnika, it costs nothing and is the whole point.",
      "Shared boats at sunrise cost a fifth of a private one.",
      "Eat where the locals queue, the food is cheaper and better."
    ]
  },
  {
    id: "rishikesh", name: "Rishikesh", state: "Uttarakhand", code: "RSH",
    lat: 30.087, lon: 78.267, tier: 2,
    blurb: "River, bridges, and a town that is vegetarian by law.",
    aka: ["yoga", "ganga", "uttarakhand river", "rafting"],
    slow: { n: "Cafe by the Ganga", note: "Tapovan has a dozen. All similar, all slow." },
    places: [
      { n: "Triveni Ghat aarti", a: "Rishikesh town", note: "Evening aarti on the Ganga.", cost: 0, t: 2 },
      { n: "Laxman Jhula", a: "Tapovan side", note: "Suspension bridge, cafes on both banks.", cost: 0, t: 0 },
      { n: "Beatles Ashram", a: "Chaurasi Kutia forest", note: "Graffiti-covered ashram in the trees.", cost: 150, t: 1 },
      { n: "White water rafting", a: "Shivpuri stretch", note: "Sixteen kilometres, half a day.", cost: 800, t: 0 },
      { n: "Neer Garh Waterfall", a: "6km from town", note: "Short trek, cold water.", cost: 50, t: 1 },
      { n: "Kunjapuri sunrise", a: "Hill temple", note: "Leave at 4:30am for the Himalaya view.", cost: 0, t: 0 },
      { n: "Parmarth Niketan", a: "Swargashram", note: "Ashram with its own evening aarti.", cost: 0, t: 2 },
      { n: "Ram Jhula", a: "Swargashram side", note: "Walk across at dusk.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Aloo puri thali", w: "Small dhabas near Triveni Ghat", price: 100, veg: true },
      { n: "Chotiwala thali", w: "Ram Jhula", price: 180, veg: true },
      { n: "Kafuli with mandua roti", w: "Garhwali kitchens", price: 180, veg: true },
      { n: "Fresh lime soda", w: "Ganga view cafes", price: 80, veg: true },
      { n: "Rabri", w: "Sweet shops in town", price: 60, veg: true }
    ],
    tips: [
      "Rafting is half price if you book at the camp in Tapovan, not online.",
      "The whole town is vegetarian and alcohol free, so budget less than you think.",
      "Local buses to Kunjapuri are rare. Share a jeep."
    ]
  },
  {
    id: "kochi", name: "Fort Kochi", state: "Kerala", code: "COK",
    lat: 9.965, lon: 76.242, tier: 2,
    blurb: "Fishing nets, spice lanes, and the best fish curry in the south.",
    aka: ["cochin", "fort kochi", "ernakulam", "kerala port"],
    slow: { n: "Spice lane wander", note: "Mattancherry lanes, buy nothing." },
    places: [
      { n: "Chinese fishing nets", a: "Harbour mouth", note: "Cantilevered nets, best at sunset.", cost: 0, t: 2 },
      { n: "St Francis Church", a: "Fort Kochi", note: "Oldest European church in India.", cost: 0, t: 0 },
      { n: "Mattancherry Palace", a: "Mattancherry", note: "Portuguese-built, murals inside.", cost: 10, t: 0 },
      { n: "Jew Town and Paradesi Synagogue", a: "Mattancherry", note: "Spice shops in narrow lanes.", cost: 10, t: 1 },
      { n: "Kathakali performance", a: "Fort Kochi", note: "Makeup demo at 5pm, show at 6.", cost: 300, t: 2 },
      { n: "Fort Kochi beach", a: "Beach road", note: "Watch the nets come up.", cost: 0, t: 1 },
      { n: "Ernakulam ferry", a: "Customs jetty", note: "Cheap ferry across the harbour.", cost: 10, t: 0 },
      { n: "Dutch Cemetery", a: "Fort Kochi", note: "Quiet, walled, from 1724.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Kerala fish curry", w: "Small mess halls", price: 220, veg: false },
      { n: "Appam with stew", w: "Breakfast places", price: 120, veg: true },
      { n: "Karimeen pollichathu", w: "Mid-range Kerala restaurants", price: 450, veg: false },
      { n: "Banana chips", w: "Shops in Mattancherry", price: 60, veg: true },
      { n: "Filter coffee", w: "Any tea shop", price: 30, veg: true }
    ],
    tips: [
      "The public ferry to Ernakulam costs less than a coffee.",
      "Fort Kochi is flat and small. Walk or rent a cycle.",
      "Fish is priced by weight. Ask before they cook it."
    ]
  },
  {
    id: "puducherry", name: "Puducherry", state: "Puducherry", code: "PNY",
    lat: 11.941, lon: 79.808, tier: 2, air: false, airNote: "Chennai, 150 km",
    blurb: "French quarter, Tamil coast, and a promenade with no cars after six.",
    aka: ["pondicherry", "pondy", "auroville", "french quarter"],
    slow: { n: "Cycle White Town", note: "Rent a cycle, ride to the sea." },
    places: [
      { n: "Promenade Beach", a: "Goubert Avenue", note: "Cars banned after 6pm, everyone walks.", cost: 0, t: 2 },
      { n: "French Quarter", a: "White Town", note: "Mustard and white villas. Cycle it.", cost: 0, t: 0 },
      { n: "Matrimandir viewpoint", a: "Auroville", note: "Book a viewing pass a day ahead.", cost: 0, t: 0 },
      { n: "Sri Aurobindo Ashram", a: "White Town", note: "Silent courtyard, fifteen minutes.", cost: 0, t: 0 },
      { n: "Paradise Beach", a: "Chunnambar boat house", note: "Ferry across the backwater.", cost: 300, t: 0 },
      { n: "Basilica of the Sacred Heart", a: "South Boulevard", note: "Gothic, Sunday mass at 6am.", cost: 0, t: 1 },
      { n: "Auro Beach", a: "6km north", note: "Surf school, quiet on weekdays.", cost: 0, t: 1 },
      { n: "Botanical Garden", a: "Near the bus stand", note: "Old French garden, cheap and shaded.", cost: 10, t: 1 }
    ],
    foods: [
      { n: "Pongal and filter coffee", w: "Morning mess halls", price: 80, veg: true },
      { n: "Baguette sandwich", w: "Bakeries in White Town", price: 150, veg: true },
      { n: "Fish moilee", w: "Creole kitchens", price: 300, veg: false },
      { n: "Prawn curry with rice", w: "White Town restaurants", price: 350, veg: false },
      { n: "Sorbet", w: "Cafes on Suffren Street", price: 100, veg: true }
    ],
    tips: [
      "A cycle for the day costs less than four auto rides.",
      "Auroville is a bus ride away, not a taxi.",
      "Breakfast in White Town is where the money goes. Eat like a local instead."
    ]
  },
  {
    id: "mysuru", name: "Mysuru", state: "Karnataka", code: "MYS",
    lat: 12.295, lon: 76.639, tier: 1, air: false, airNote: "Bengaluru, 145 km",
    blurb: "The easiest weekend from Bengaluru: palace, market, dosa.",
    aka: ["mysore", "mysur", "palace city"],
    slow: { n: "Market browse", note: "Devaraja Market, flowers and fruit." },
    places: [
      { n: "Mysore Palace", a: "City centre", note: "Sunday nights the whole facade is lit.", cost: 100, t: 0 },
      { n: "Chamundi Hill", a: "13km", note: "A thousand steps or a city bus. Big Nandi at the top.", cost: 0, t: 0 },
      { n: "Devaraja Market", a: "Sayyaji Rao Road", note: "Flowers, kumkum, banana bunches.", cost: 0, t: 0 },
      { n: "Brindavan Gardens", a: "KRS Dam", note: "Musical fountain at 6:30pm.", cost: 50, t: 2 },
      { n: "St Philomena's Church", a: "Ashoka Road", note: "Neo-gothic twin spires.", cost: 0, t: 1 },
      { n: "Mysore Zoo", a: "Indira Nagar", note: "One of the oldest zoos in the country.", cost: 100, t: 0 },
      { n: "Srirangapatna", a: "15km north", note: "Tipu Sultan's island fort.", cost: 50, t: 1 },
      { n: "Karanji Lake", a: "Near the zoo", note: "Bird walk in the morning.", cost: 50, t: 0 }
    ],
    foods: [
      { n: "Mysore masala dosa", w: "Anywhere, breakfast", price: 80, veg: true },
      { n: "Mysore pak", w: "Sweet shops near the palace", price: 60, veg: true },
      { n: "Idli vada", w: "Corner hotels", price: 50, veg: true },
      { n: "Filter coffee", w: "Everywhere", price: 25, veg: true },
      { n: "Holige", w: "Sweet shops", price: 50, veg: true }
    ],
    tips: [
      "Trains from Bengaluru take two hours and cost less than the bus.",
      "The palace is free to walk around the grounds.",
      "Two days is enough. Anything more and you are sitting in cafes."
    ]
  },
  {
    id: "gokarna", name: "Gokarna", state: "Karnataka", code: "GOK",
    lat: 14.549, lon: 74.318, tier: 1, air: false, airNote: "Dabolim, 145 km",
    blurb: "Five beaches in a row, no roads between four of them.",
    aka: ["om beach", "kudle", "karnataka coast"],
    slow: { n: "Shack lunch", note: "Kudle, fish or veg, sit it out." },
    places: [
      { n: "Mahabaleshwar Temple", a: "Town", note: "Ancient Shiva temple, shoes outside.", cost: 0, t: 0 },
      { n: "Om Beach", a: "4km from town", note: "Two coves shaped like an Om. Shacks at the south end.", cost: 0, t: 1 },
      { n: "Kudle Beach", a: "20 min walk", note: "Best sunset, cheapest shacks.", cost: 0, t: 2 },
      { n: "Half Moon Beach", a: "Cliff path from Om", note: "No road in. Walk or boat.", cost: 0, t: 1 },
      { n: "Paradise Beach", a: "Furthest cove", note: "Walk the cliffs, boat back.", cost: 200, t: 0 },
      { n: "Mirjan Fort", a: "20km north", note: "Laterite fort in the trees.", cost: 0, t: 1 },
      { n: "Yana Caves", a: "50km inland", note: "Two black rock towers. Long ride.", cost: 0, t: 0 },
      { n: "Kudle sunset point", a: "Kudle Beach", note: "Rocks at the north end.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Neer dosa with fish curry", w: "Beach shacks", price: 180, veg: false },
      { n: "Gokarna veg thali", w: "Town hotels", price: 150, veg: true },
      { n: "Fresh banana chips", w: "Fried to order in town", price: 40, veg: true },
      { n: "Tender coconut", w: "Everywhere", price: 40, veg: true },
      { n: "Filter coffee", w: "Bus stand hotels", price: 25, veg: true }
    ],
    tips: [
      "The cliff walk between beaches is free and better than the boat.",
      "Sleep in a Kudle shack: cheaper than Om and a nicer beach.",
      "Buses from Bengaluru run overnight, which saves a night's rent."
    ]
  },
  {
    id: "munnar", name: "Munnar", state: "Kerala", code: "MNR",
    lat: 10.089, lon: 77.06, tier: 2, air: false, airNote: "Kochi, 110 km", rail: false, railNote: "Aluva, 110 km",
    blurb: "Tea hills, cold mornings, and roads that fold into each other.",
    aka: ["idukki", "tea hills", "kerala hills"],
    slow: { n: "Tea shop stop", note: "One cup, one view, an hour gone." },
    places: [
      { n: "Kolukkumalai sunrise", a: "Jeep from Munnar", note: "Highest tea estate in the world. Leave at 4am.", cost: 800, t: 0 },
      { n: "Eravikulam National Park", a: "13km", note: "Nilgiri tahr. Book the slot online.", cost: 200, t: 0 },
      { n: "Mattupetty Dam", a: "13km", note: "Boating and picnic lawns.", cost: 100, t: 1 },
      { n: "Top Station", a: "32km", note: "Valley view on the Tamil Nadu border.", cost: 50, t: 1 },
      { n: "Tea Museum", a: "Munnar town", note: "Old rolling machines and a tasting.", cost: 150, t: 1 },
      { n: "Attukal Waterfalls", a: "9km", note: "Roadside stop, best after rain.", cost: 0, t: 0 },
      { n: "Echo Point", a: "On the way to Top Station", note: "Cheesy, but the lake is lovely.", cost: 20, t: 1 }
    ],
    foods: [
      { n: "Kerala sadya thali", w: "Town restaurants", price: 150, veg: true },
      { n: "Appam with stew", w: "Breakfast places", price: 120, veg: true },
      { n: "Parotta with beef fry", w: "Roadside thattukada", price: 180, veg: false },
      { n: "Banana fritters", w: "Tea stalls", price: 40, veg: true },
      { n: "Factory tea", w: "Tea Museum", price: 30, veg: true }
    ],
    tips: [
      "Share the Kolukkumalai jeep. It is the single biggest line in the budget.",
      "KSRTC buses reach most viewpoints for a tenth of a taxi.",
      "Two nights is plenty. The hills are cold, pack a jacket."
    ]
  },
  {
    id: "darjeeling", name: "Darjeeling", state: "West Bengal", code: "DJR",
    lat: 27.041, lon: 88.266, tier: 2, air: false, airNote: "Bagdogra, 65 km",
    blurb: "Toy train, tea gardens, and Kanchenjunga at dawn.",
    aka: ["darjiling", "tea garden", "toy train", "west bengal hills"],
    slow: { n: "Mall Road walk", note: "Chowrasta loop, no cars." },
    places: [
      { n: "Tiger Hill", a: "11km", note: "Sunrise over Kanchenjunga. Leave at 4am.", cost: 50, t: 0 },
      { n: "Darjeeling Himalayan Railway", a: "Town station", note: "Toy train joyride to Ghum.", cost: 1000, t: 0 },
      { n: "Happy Valley Tea Estate", a: "2km", note: "Plucking and processing tour.", cost: 100, t: 1 },
      { n: "Peace Pagoda", a: "West of town", note: "Japanese-built, views over the ridge.", cost: 0, t: 1 },
      { n: "Chowrasta and Mall Road", a: "Town centre", note: "Evening promenade, no cars.", cost: 0, t: 2 },
      { n: "Himalayan Mountaineering Institute", a: "Jawahar Parbat", note: "Everest exhibits, plus the zoo next door.", cost: 100, t: 0 },
      { n: "Batasia Loop", a: "3km", note: "Spiral railway garden and war memorial.", cost: 20, t: 1 },
      { n: "Glenary's", a: "Nehru Road", note: "Bakery since 1910. Coffee with a view.", cost: 150, t: 2 }
    ],
    foods: [
      { n: "Steamed momos", w: "Tibetan stalls, Chowk Bazaar", price: 80, veg: true },
      { n: "Thukpa", w: "Any Tibetan kitchen", price: 120, veg: true },
      { n: "First flush tea", w: "Tea rooms and estates", price: 60, veg: true },
      { n: "Sel roti", w: "Street stalls, mornings", price: 40, veg: true },
      { n: "Aloo dum", w: "Chowk Bazaar stalls", price: 80, veg: true }
    ],
    tips: [
      "Share a jeep to Tiger Hill, the taxi rate is per vehicle.",
      "Skip the full toy train if money is tight, the Batasia Loop is nearly the same view.",
      "The town is walkable. You do not need a taxi inside Darjeeling."
    ]
  },
  {
    id: "jodhpur", name: "Jodhpur", state: "Rajasthan", code: "JDH",
    lat: 26.238, lon: 73.024, tier: 2,
    aka: ["blue city", "marwar"],
    coverage: "thin",
    blurb: "A fort on a cliff, a blue town under it, and the best street food in Rajasthan.",
    slow: { n: "Blue lanes wander", note: "Narrow lanes below the fort, no map, no hurry." },
    places: [
      { n: "Mehrangarh Fort", a: "Above the old city", note: "Ramparts you can walk for an hour. Audio guide is worth it.", cost: 200, t: 0 },
      { n: "Jaswant Thada", a: "Below the fort", note: "White marble cenotaphs, quiet lake view.", cost: 50, t: 1 },
      { n: "Toorji ka Jhalra", a: "Old city", note: "Stepwell with a cafe on the rim.", cost: 0, t: 2 },
      { n: "Clock Tower market", a: "Sardar Market", note: "Mirchi vada and makhaniya lassi at the gate.", cost: 0, t: 2 },
      { n: "Rao Jodha desert park", a: "Next to the fort", note: "Rock and scrub walk with a guide.", cost: 100, t: 0 }
    ],
    foods: [
      { n: "Mirchi vada", w: "Sardar Market stalls", price: 40, veg: true },
      { n: "Makhaniya lassi", w: "Clock tower, Shri Mishrilal", price: 60, veg: true },
      { n: "Dal baati churma", w: "Thali houses in the old city", price: 180, veg: true },
      { n: "Pyaaz kachori", w: "Sweet shops on Nai Sarak", price: 30, veg: true }
    ],
    tips: [
      "The fort ticket includes the museum. Keep the whole morning for it.",
      "Sardar Market is cheapest just before closing."
    ]
  },
  {
    id: "jaisalmer", name: "Jaisalmer", state: "Rajasthan", code: "JSM",
    lat: 26.916, lon: 70.908, tier: 2,
    aka: ["golden city", "sonar quila"],
    coverage: "thin",
    blurb: "A living fort the colour of wheat, and a desert that starts at the edge of town.",
    slow: { n: "Rooftop sunset", note: "Every haveli has one. Pick the cheapest." },
    places: [
      { n: "Jaisalmer Fort", a: "Town centre", note: "People still live inside. Go in the morning before the heat.", cost: 0, t: 0 },
      { n: "Patwon ki Haveli", a: "Old city lanes", note: "Five merchant houses, carved sandstone balconies.", cost: 100, t: 0 },
      { n: "Gadisar Lake", a: "South of the fort", note: "Boats, birds, and the old gate at sunset.", cost: 0, t: 2 },
      { n: "Sam sand dunes", a: "40km west", note: "Camel ride and a night sky. Share a jeep to keep it cheap.", cost: 400, t: 2 },
      { n: "Bada Bagh", a: "6km north", note: "Royal cenotaphs on a ridge, empty in the afternoon.", cost: 100, t: 1 }
    ],
    foods: [
      { n: "Ker sangri", w: "Thali places in the fort", price: 160, veg: true },
      { n: "Dal baati", w: "Family thali houses", price: 170, veg: true },
      { n: "Kulfi", w: "Gadisar lake carts", price: 40, veg: true }
    ],
    tips: [
      "Sleep in a haveli inside the fort for the cheapest rooms.",
      "The desert camp packages are marked up. Book the jeep and stay separately."
    ]
  },
  {
    id: "pushkar", name: "Pushkar", state: "Rajasthan", code: "PSK",
    lat: 26.489, lon: 74.551, tier: 1, air: false, airNote: "Jaipur, 145 km",
    aka: ["pushkar lake", "brahma temple"],
    coverage: "thin",
    blurb: "A holy lake, a camel fair, and cafes that never close.",
    places: [
      { n: "Pushkar Lake ghats", a: "Town centre", note: "52 ghats. Walk them early, before the touts wake up.", cost: 0, t: 0 },
      { n: "Brahma Temple", a: "Near the lake", note: "One of very few Brahma temples anywhere.", cost: 0, t: 0 },
      { n: "Savitri Temple", a: "Hill above town", note: "Ropeway or a 20 minute climb. Whole lake below.", cost: 0, t: 2 },
      { n: "Camel ride to the dunes", a: "Edge of town", note: "Hour long loop, agree the price first.", cost: 400, t: 2 }
    ],
    foods: [
      { n: "Malpua", w: "Sweet stalls near the lake", price: 50, veg: true },
      { n: "Dal baati thali", w: "Sadar Bazaar", price: 170, veg: true },
      { n: "Israeli shakshuka", w: "Cafes off the main bazaar", price: 180, veg: true }
    ],
    tips: [
      "Pushkar is vegetarian and alcohol free by law. No eggs in the old town either.",
      "Photographing the ghats can cost money. Ask before you lift the camera."
    ]
  },
  {
    id: "agra", name: "Agra", state: "Uttar Pradesh", code: "AGR",
    lat: 27.176, lon: 78.008, tier: 2,
    aka: ["taj mahal", "taj"],
    coverage: "thin",
    blurb: "One building everyone knows, and two forts most people skip.",
    places: [
      { n: "Taj Mahal", a: "South bank of the Yamuna", note: "At sunrise, from the east gate. Tickets online skip the queue.", cost: 1100, t: 0 },
      { n: "Agra Fort", a: "2km from the Taj", note: "Mughal red sandstone. The view of the Taj from Musamman Burj.", cost: 650, t: 1 },
      { n: "Mehtab Bagh", a: "Across the river", note: "The postcard view of the Taj at sunset.", cost: 300, t: 2 },
      { n: "Itmad-ud-Daulah", a: "North bank", note: "The baby Taj. Almost empty on weekdays.", cost: 310, t: 1 }
    ],
    foods: [
      { n: "Petha", w: "Panchhi shops, Sadar Bazaar", price: 60, veg: true },
      { n: "Bedai and jalebi", w: "Breakfast stalls, Kinari Bazaar", price: 60, veg: true },
      { n: "Mughlai korma", w: "Sadar Bazaar restaurants", price: 250, veg: false }
    ],
    tips: [
      "The Taj is closed on Fridays. Everything else is open.",
      "Agra is a day trip from Delhi by train, but one night makes it calm."
    ]
  },
  {
    id: "lucknow", name: "Lucknow", state: "Uttar Pradesh", code: "LKO",
    lat: 26.847, lon: 80.947, tier: 2,
    aka: ["nawabs", "awadh"],
    coverage: "thin",
    blurb: "Kebabs, biryani and a whole city that eats better than it dresses.",
    places: [
      { n: "Bara Imambara", a: "Old city", note: "The labyrinth upstairs is the point. Guide optional.", cost: 50, t: 0 },
      { n: "Rumi Darwaza", a: "Next door", note: "The 18 metre gate. Best at night with the lights on.", cost: 0, t: 2 },
      { n: "Chota Imambara", a: "Husainabad", note: "Chandeliers and a clock tower next door.", cost: 50, t: 1 },
      { n: "Hazratganj", a: "Centre", note: "Colonial arcades, bookshops, coffee.", cost: 0, t: 2 },
      { n: "British Residency", a: "North of the centre", note: "Ruined 1857 compound, overgrown and quiet.", cost: 25, t: 1 }
    ],
    foods: [
      { n: "Galouti kebab", w: "Tunday Kababi, Aminabad", price: 120, veg: false },
      { n: "Lucknowi biryani", w: "Awadh restaurants", price: 220, veg: false },
      { n: "Basket chaat", w: "Royal Cafe, Hazratganj", price: 90, veg: true },
      { n: "Makhan malai", w: "Winter mornings only, Chowk", price: 60, veg: true }
    ],
    tips: [
      "Aminabad in the evening is the whole food scene in one lane.",
      "Tunday Kababi has three branches. The Aminabad one is the original."
    ]
  },
  {
    id: "amritsar", name: "Amritsar", state: "Punjab", code: "ASR",
    lat: 31.634, lon: 74.872, tier: 1,
    aka: ["golden temple", "harmandir sahib"],
    coverage: "thin",
    blurb: "The Golden Temple at 4am, and a langar that feeds a lakh people a day.",
    slow: { n: "Langar shift", note: "Sit and roll rotis for twenty minutes. Anyone can." },
    places: [
      { n: "Golden Temple", a: "Old city", note: "Go twice: 4am for the palki, and after dark.", cost: 0, t: 0 },
      { n: "Jallianwala Bagh", a: "400m from the temple", note: "The bullet-marked wall. Free, sobering.", cost: 0, t: 1 },
      { n: "Wagah border", a: "30km west", note: "Beating retreat at 4:30pm. Share a taxi, leave by 2pm.", cost: 0, t: 2 },
      { n: "Partition Museum", a: "Town Hall", note: "Small, well made, an hour.", cost: 150, t: 1 },
      { n: "Hall Bazaar", a: "Between temple and station", note: "Phulkari, papad, jutti shops.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Langar at the temple", w: "Golden Temple", price: 0, veg: true },
      { n: "Amritsari kulcha", w: "Kulcha Land, Ranjit Avenue", price: 90, veg: true },
      { n: "Fish tikka", w: "Makhan Fish, Majitha Road", price: 250, veg: false },
      { n: "Lassi", w: "Ahuja, near the temple", price: 70, veg: true }
    ],
    tips: [
      "The temple runs free rooms for pilgrims. Book online ahead.",
      "Shoes and bags go in the free counters. Keep cash light."
    ]
  },
  {
    id: "shimla", name: "Shimla", state: "Himachal Pradesh", code: "SML",
    lat: 31.104, lon: 77.173, tier: 2, air: false, airNote: "Chandigarh, 115 km",
    aka: ["simla", "mall road"],
    coverage: "thin",
    blurb: "Raj-era hills, a car-free Mall Road, and a toy train that takes all day.",
    places: [
      { n: "The Ridge and Mall Road", a: "Centre", note: "No cars. Walk the whole length in an evening.", cost: 0, t: 2 },
      { n: "Jakhoo Temple", a: "Above the Ridge", note: "45 minute climb or the ropeway. Monkeys mean business.", cost: 0, t: 0 },
      { n: "Kalka-Shimla toy train", a: "From Kalka", note: "Five hours of viaducts and tunnels. Book a window seat.", cost: 300, t: 0 },
      { n: "Viceregal Lodge", a: "Observatory Hill", note: "Where the Partition was decided. Guided tours only.", cost: 100, t: 1 },
      { n: "Kufri", a: "16km", note: "Day trip for the pony rides and the view. Ski in January.", cost: 0, t: 0 }
    ],
    foods: [
      { n: "Chana madra", w: "Himachali dhabas", price: 150, veg: true },
      { n: "Siddu", w: "Bakeries on the Mall", price: 70, veg: true },
      { n: "Trout", w: "Restaurants off the Ridge", price: 350, veg: false }
    ],
    tips: [
      "The toy train sells out. Book on IRCTC a week ahead.",
      "Mall Road hotels cost double. Stay two lanes below it."
    ]
  },
  {
    id: "manali", name: "Manali", state: "Himachal Pradesh", code: "MNL",
    lat: 32.240, lon: 77.188, tier: 2, air: false, airNote: "Bhuntar, 50 km", rail: false, railNote: "Joginder Nagar, 160 km",
    aka: ["old manali", "solang", "kullu"],
    coverage: "thin",
    blurb: "Cold air, deodar forest, and a valley that keeps going past the town.",
    places: [
      { n: "Old Manali", a: "Across the bridge", note: "Cafes, orchards, cheaper rooms than the town.", cost: 0, t: 2 },
      { n: "Hadimba Temple", a: "Old Manali", note: "Wooden pagoda in a cedar grove.", cost: 0, t: 0 },
      { n: "Solang Valley", a: "14km", note: "Paragliding and snow in winter. Bus up, walk down.", cost: 0, t: 0 },
      { n: "Jogini Falls", a: "Walk from Vashisht", note: "An hour up through the village.", cost: 0, t: 1 },
      { n: "Vashisht hot springs", a: "3km", note: "Free baths, separate blocks.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Siddu with ghee", w: "Old Manali bakeries", price: 80, veg: true },
      { n: "Trout tawa fry", w: "Riverside kitchens", price: 400, veg: false },
      { n: "Apple pie", w: "Old Manali cafes", price: 120, veg: true }
    ],
    tips: [
      "Buses from Delhi run overnight and save a hotel night.",
      "Everything in the valley is a shared taxi away. Fix the fare first."
    ]
  },
  {
    id: "dharamshala", name: "Dharamshala", state: "Himachal Pradesh", code: "DHS",
    lat: 32.219, lon: 76.323, tier: 2,
    aka: ["mcleod ganj", "mc leod ganj", "dharamsala", "dalai lama", "tibet"],
    coverage: "thin",
    blurb: "Tibet in exile: monasteries, momos and a mountain wall behind it.",
    slow: { n: "Monastery afternoon", note: "Sit in on a debate session at Namgyal." },
    places: [
      { n: "Tsuglagkhang complex", a: "McLeod Ganj", note: "The Dalai Lama's temple. Check if he is in town.", cost: 0, t: 0 },
      { n: "Bhagsu waterfall", a: "2km walk", note: "Cafe strip at the top, cold pool below.", cost: 0, t: 1 },
      { n: "Triund trek", a: "9km up", note: "Day hike or camp. The Dhauladhar wall the whole way.", cost: 0, t: 0 },
      { n: "Norbulingka Institute", a: "Sidhbari", note: "Tibetan craft workshops and gardens.", cost: 100, t: 1 },
      { n: "Namgyal Monastery", a: "McLeod Ganj", note: "Morning prayers around 6am, anyone can sit.", cost: 0, t: 0 }
    ],
    foods: [
      { n: "Momo", w: "Tibetan kitchens, Bhagsu road", price: 90, veg: true },
      { n: "Thukpa", w: "McLeod Ganj cafes", price: 120, veg: true },
      { n: "Butter tea", w: "Monastery cafes", price: 40, veg: true }
    ],
    tips: [
      "McLeod Ganj is the upper town. Buses stop in lower Dharamshala.",
      "Triund has no shops past the halfway tea stall. Carry water."
    ]
  },
  {
    id: "leh", name: "Leh", state: "Ladakh", code: "LEH",
    lat: 34.152, lon: 77.577, tier: 2, rail: false, railNote: "Jammu, 700 km",
    aka: ["ladakh", "leh ladakh", "nubra", "pangong"],
    coverage: "thin",
    blurb: "High desert, thin air, and monasteries on rocks above empty valleys.",
    places: [
      { n: "Leh Palace", a: "Above the old town", note: "Nine storeys of ruin and a view over everything.", cost: 50, t: 0 },
      { n: "Thiksey Monastery", a: "19km", note: "Morning prayers at 6am, the big Buddha below.", cost: 50, t: 0 },
      { n: "Pangong Lake", a: "220km, overnight", note: "Two days with a shared taxi. Permits needed.", cost: 500, t: 0 },
      { n: "Nubra Valley", a: "120km over Khardung La", note: "Sand dunes at Hunder, double humped camels.", cost: 500, t: 0 },
      { n: "Shanti Stupa", a: "Leh", note: "Sunset over the town and the Zanskar range.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Thukpa", w: "Tibetan kitchens in the old town", price: 150, veg: true },
      { n: "Momo", w: "Changspa road cafes", price: 120, veg: true },
      { n: "Butter tea", w: "Anywhere", price: 40, veg: true }
    ],
    tips: [
      "Give yourself two days at Leh to acclimatise before any high pass.",
      "Inner line permits for Pangong and Nubra are done online now, one day ahead."
    ]
  }
,
  {
    id: "srinagar", name: "Srinagar", state: "Jammu and Kashmir", code: "SXR",
    lat: 34.084, lon: 74.797, tier: 2,
    aka: ["kashmir", "dal lake", "houseboat", "gulmarg"],
    coverage: "thin",
    blurb: "A lake with houseboats on it, chinar trees, and Mughal gardens.",
    places: [
      { n: "Dal Lake shikara", a: "Ghat 9 or Nehru Park", note: "One hour at sunrise is the price worth paying.", cost: 600, t: 0 },
      { n: "Mughal gardens", a: "Nishat and Shalimar", note: "One ticket each. Chinar leaves in October.", cost: 24, t: 1 },
      { n: "Old city and Jamia Masjid", a: "Downtown", note: "Wooden mosque, 378 pillars, no nails.", cost: 0, t: 0 },
      { n: "Gulmarg", a: "50km", note: "Gondola to phase two if the weather is clear.", cost: 800, t: 0 },
      { n: "Hazratbal", a: "Lake shore", note: "White marble shrine facing the water.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Wazwan, a full trami", w: "Wazwan kitchens, share one between four", price: 900, veg: false },
      { n: "Kashmiri kahwa", w: "Anywhere, morning", price: 60, veg: true },
      { n: "Harissa", w: "Old city, winter mornings", price: 120, veg: false },
      { n: "Girda with butter", w: "Bakeries in the old city", price: 40, veg: true }
    ],
    tips: [
      "Houseboats are priced per boat, not per person. Bargain, then check the bathroom.",
      "Check the advisory before you book. Some months are quiet for a reason."
    ]
  },
  {
    id: "haridwar", name: "Haridwar", state: "Uttarakhand", code: "HRD",
    lat: 29.945, lon: 78.164, tier: 1, air: false, airNote: "Dehradun, 40 km",
    aka: ["har ki pauri", "ganga aarti", "haridvara"],
    coverage: "thin",
    blurb: "The Ganga comes out of the hills here, and the evening aarti is the whole town.",
    places: [
      { n: "Har ki Pauri", a: "Ghat on the Ganga", note: "Aarti at sunset, 6pm winter and 7pm summer. Get there early.", cost: 0, t: 2 },
      { n: "Mansa Devi", a: "Hill above town", note: "Ropeway up, walk down.", cost: 200, t: 0 },
      { n: "Chandi Devi", a: "Neel Parvat", note: "Second ropeway, longer queue on weekends.", cost: 200, t: 1 },
      { n: "Rajaji tiger reserve", a: "Edge of town", note: "Morning jeep safari, book a day ahead.", cost: 1500, t: 0 }
    ],
    foods: [
      { n: "Chotiwala thali", w: "Near Har ki Pauri", price: 150, veg: true },
      { n: "Kachori sabzi", w: "Morning stalls, Upper Road", price: 50, veg: true },
      { n: "Rabri", w: "Sweet shops on Jwalapur road", price: 60, veg: true }
    ],
    tips: [
      "Haridwar is vegetarian and dry, like Rishikesh.",
      "Combine with Rishikesh, 45 minutes away, on one trip."
    ]
  },
  {
    id: "nainital", name: "Nainital", state: "Uttarakhand", code: "NTL",
    lat: 29.391, lon: 79.454, tier: 2, air: false, airNote: "Pantnagar, 70 km",
    aka: ["naini lake", "kumaon"],
    coverage: "thin",
    blurb: "A lake in a bowl of hills, boats in the morning and candles on the water at night.",
    places: [
      { n: "Naini Lake", a: "Town centre", note: "Row yourself across for half the price of the motor boat.", cost: 200, t: 0 },
      { n: "Snow View Point", a: "Ropeway from the Mall", note: "Himalayan panorama on a clear morning.", cost: 250, t: 0 },
      { n: "Naina Devi Temple", a: "North end of the lake", note: "Small, busy, right on the water.", cost: 0, t: 1 },
      { n: "Tiffin Top", a: "4km pony track", note: "Walk it, skip the pony. View over the whole lake.", cost: 0, t: 1 },
      { n: "Mall Road", a: "Lake edge", note: "Evening walk, momos, candles.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Bhatt ki churkani", w: "Kumaoni restaurants", price: 180, veg: true },
      { n: "Aloo ke gutke", w: "Mall Road stalls", price: 80, veg: true },
      { n: "Bal mithai", w: "Sweet shops", price: 60, veg: true }
    ],
    tips: [
      "The lake is 2km around. Everything worth doing is on that loop.",
      "Weekend hotel prices triple. Midweek is a different town."
    ]
  },
  {
    id: "kolkata", name: "Kolkata", state: "West Bengal", code: "CCU",
    lat: 22.573, lon: 88.364, tier: 2,
    aka: ["calcutta", "bengal", "durga puja"],
    coverage: "thin",
    blurb: "Trams, coffee houses, and the cheapest big-city food in India.",
    slow: { n: "Coffee House hour", note: "College Street, cold coffee, no hurry.", note: "Sit with a cold coffee and argue about nothing." },
    places: [
      { n: "Victoria Memorial", a: "Maidan", note: "Museum inside, gardens outside. Closed Mondays.", cost: 500, t: 0 },
      { n: "Howrah Bridge and flower market", a: "Howrah side", note: "Mullick Ghat at 5am is the real sight.", cost: 0, t: 0 },
      { n: "College Street", a: "North of the centre", note: "Book stalls, Coffee House, Indian Coffee House queues.", cost: 0, t: 1 },
      { n: "Kumartuli", a: "North Kolkata", note: "Where the Durga idols are made. Best in September.", cost: 0, t: 1 },
      { n: "Dakshineswar and Belur Math", a: "North, on the river", note: "Ferry across, both in one morning.", cost: 0, t: 0 },
      { n: "Park Street", a: "Centre", note: "Colonial restaurants and the old bars.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Kathi roll", w: "Nizam's, New Market", price: 90, veg: false },
      { n: "Kosha mangsho", w: "Bhojohori Manna", price: 280, veg: false },
      { n: "Puchka", w: "Street carts, anywhere", price: 30, veg: true },
      { n: "Mishti doi", w: "Sweet shops, Bikram Chandra", price: 40, veg: true },
      { n: "Fish thali", w: "Bijoli Grill or a para hotel", price: 300, veg: false }
    ],
    tips: [
      "Metro is one line of the city and costs almost nothing.",
      "Taxi drivers will not use the meter. Use the app cabs."
    ]
  },
  {
    id: "gangtok", name: "Gangtok", state: "Sikkim", code: "GTK",
    lat: 27.339, lon: 88.606, tier: 2, air: false, airNote: "Bagdogra, 125 km", rail: false, railNote: "New Jalpaiguri, 125 km",
    aka: ["sikkim", "mg marg", "tsomgo"],
    coverage: "thin",
    blurb: "A hill town with clean streets, monastery views and a lake above the clouds.",
    places: [
      { n: "MG Marg", a: "Centre", note: "Paved, car free, no plastic. Evening walk.", cost: 0, t: 2 },
      { n: "Rumtek Monastery", a: "24km", note: "The big Karma Kagyu seat. Shared taxi from the taxi stand.", cost: 20, t: 0 },
      { n: "Tsomgo Lake", a: "40km, permits", note: "3,780m. Go early, it clouds over by noon.", cost: 100, t: 0 },
      { n: "Nathu La", a: "56km", note: "Indo-China border pass. Extra permit, Indians only.", cost: 200, t: 0 },
      { n: "Ropeway", a: "Deorali", note: "Fifteen minutes over the whole valley.", cost: 120, t: 1 }
    ],
    foods: [
      { n: "Momo", w: "MG Marg stalls", price: 90, veg: true },
      { n: "Gundruk soup", w: "Sikkimese kitchens", price: 120, veg: true },
      { n: "Phagshapa", w: "Local restaurants", price: 250, veg: false }
    ],
    tips: [
      "Tsomgo and Nathu La need a permit and a registered taxi. Your hotel arranges both.",
      "Alcohol is cheap here. Sikkim taxes it low."
    ]
  },
  {
    id: "shillong", name: "Shillong", state: "Meghalaya", code: "SHL",
    lat: 25.578, lon: 91.893, tier: 2, rail: false, railNote: "Guwahati, 100 km",
    aka: ["scotland of the east", "meghalaya", "cherrapunji", "sohra", "mawlynnong"],
    coverage: "thin",
    blurb: "Pine hills, live music, and waterfalls an hour out of town.",
    places: [
      { n: "Umiam Lake", a: "15km on the Guwahati road", note: "Stop on the way in. Kayaks and viewpoints.", cost: 0, t: 1 },
      { n: "Elephant Falls", a: "12km", note: "Three tiers of steps down. Slippery after rain.", cost: 20, t: 0 },
      { n: "Laitlum Canyons", a: "25km", note: "Grass plateau over a canyon. Windy and empty.", cost: 0, t: 0 },
      { n: "Cherrapunji and Nohkalikai", a: "54km", note: "Day trip. The fourth highest waterfall drop in the world.", cost: 30, t: 0 },
      { n: "Police Bazaar", a: "Centre", note: "The one busy square. Momos and music shops.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Jadoh", w: "Khasi kitchens, Police Bazaar", price: 120, veg: false },
      { n: "Dohneiiong", w: "Local restaurants", price: 200, veg: false },
      { n: "Pork momo", w: "Street stalls", price: 100, veg: false },
      { n: "Sohra salad", w: "Market stalls", price: 60, veg: true }
    ],
    tips: [
      "Cherrapunji gets the most rain on earth. Carry a shell, not an umbrella.",
      "Shared sumos from Police Bazaar are the cheap way to every viewpoint."
    ]
  },
  {
    id: "puri", name: "Puri", state: "Odisha", code: "PUR",
    lat: 19.813, lon: 85.831, tier: 1, air: false, airNote: "Bhubaneswar, 60 km",
    aka: ["jagannath", "konark", "odisha", "rath yatra"],
    coverage: "thin",
    blurb: "Beach town, Jagannath temple, and the Black Pagoda an hour up the coast.",
    places: [
      { n: "Jagannath Temple", a: "Town centre", note: "Non-Hindus cannot enter. The roof view from Raghunandan library instead.", cost: 0, t: 0 },
      { n: "Puri beach", a: "East end of town", note: "Wide, warm, and the sunrise side.", cost: 0, t: 0 },
      { n: "Konark Sun Temple", a: "35km", note: "Stone chariot wheels. Best in early light.", cost: 40, t: 0 },
      { n: "Chandrabhaga beach", a: "3km past Konark", note: "Quieter than Puri. Combine with the temple.", cost: 0, t: 1 },
      { n: "Raghurajpur craft village", a: "12km", note: "Pattachitra painters, every house a studio.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Mahaprasad", w: "Anand Bazaar inside the temple", price: 60, veg: true },
      { n: "Dalma", w: "Odia thali houses", price: 100, veg: true },
      { n: "Chhena poda", w: "Sweet shops", price: 50, veg: true },
      { n: "Fish besara", w: "Beach road restaurants", price: 220, veg: false }
    ],
    tips: [
      "Rath Yatra in June or July fills the town completely. Book beds weeks ahead.",
      "Konark and Puri sit on one bus line. Do both in a day."
    ]
  },
  {
    id: "kaziranga", name: "Kaziranga", state: "Assam", code: "KZR",
    lat: 26.577, lon: 93.171, tier: 2, air: false, airNote: "Jorhat, 90 km", rail: false, railNote: "Furkating, 75 km",
    aka: ["assam", "rhino", "one horned rhino"],
    coverage: "thin",
    blurb: "Tall elephant grass, and two thirds of the world's one-horned rhinos in it.",
    places: [
      { n: "Central range jeep safari", a: "Kohora gate", note: "Book the 7:30am slot. Rhinos guaranteed, tigers not.", cost: 2000, t: 0 },
      { n: "Western range safari", a: "Bagori gate", note: "Better for elephants and swamp deer.", cost: 2000, t: 0 },
      { n: "Elephant back safari", a: "Central range", note: "5am, one hour, expensive. Book a day ahead.", cost: 1800, t: 0 },
      { n: "Tea garden walk", a: "Anywhere around Kohora", note: "Ask at the estate gate. Often free.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Assam thali", w: "Kohora roadside dhabas", price: 150, veg: true },
      { n: "Fish tenga", w: "Local kitchens", price: 220, veg: false },
      { n: "Assam tea", w: "Any tea garden stall", price: 20, veg: true }
    ],
    tips: [
      "Safari permits are limited per slot and sell out. Book online or through your hotel.",
      "The park closes for the monsoon, roughly May to October."
    ]
  },
  {
    id: "bodhgaya", name: "Bodh Gaya", state: "Bihar", code: "BGY",
    lat: 24.696, lon: 84.991, tier: 1,
    aka: ["bodhgaya", "mahabodhi", "buddha", "gaya"],
    coverage: "thin",
    blurb: "The tree the Buddha sat under, and monasteries from half of Asia around it.",
    places: [
      { n: "Mahabodhi Temple", a: "Centre", note: "The Bodhi tree and the diamond throne. Free, phones off.", cost: 0, t: 0 },
      { n: "Monastery circuit", a: "Walkable ring", note: "Thai, Bhutanese, Japanese, Tibetan. All free.", cost: 0, t: 1 },
      { n: "Great Buddha statue", a: "1km", note: "25m tall, in a garden.", cost: 20, t: 1 },
      { n: "Vipassana session", a: "Mahabodhi grounds", note: "Ten day courses exist, but an evening sit is open to anyone.", cost: 0, t: 2 },
      { n: "Dungeshwari caves", a: "12km", note: "Where he starved before the tree. Rough road.", cost: 0, t: 0 }
    ],
    foods: [
      { n: "Tibetan thukpa", w: "Tibetan monastery kitchens", price: 120, veg: true },
      { n: "Litti chokha", w: "Bihar stalls near the temple", price: 60, veg: true },
      { n: "Simple thali", w: "Guest house kitchens", price: 100, veg: true }
    ],
    tips: [
      "Most monasteries take guests for very little. A good way to stay a week.",
      "Gaya town has the railway station. Auto to Bodh Gaya is 30 minutes."
    ]
  },
  {
    id: "khajuraho", name: "Khajuraho", state: "Madhya Pradesh", code: "HJR",
    lat: 24.852, lon: 79.922, tier: 1,
    aka: ["chandela", "temple sculptures", "madhya pradesh"],
    coverage: "thin",
    blurb: "A thousand years of stone carving in one walled meadow.",
    places: [
      { n: "Western group of temples", a: "Main enclosure", note: "Kandariya Mahadev is the one. Two hours minimum.", cost: 40, t: 0 },
      { n: "Light and sound show", a: "Western group", note: "English show at 7:30pm in season.", cost: 250, t: 2 },
      { n: "Eastern group", a: "Near the village", note: "Jain temples, almost nobody there.", cost: 0, t: 1 },
      { n: "Raneh Falls", a: "20km", note: "Canyon of pink and grey rock. Dry by April.", cost: 200, t: 0 }
    ],
    foods: [
      { n: "Dal bafla", w: "MP thali houses", price: 160, veg: true },
      { n: "Poha jalebi", w: "Morning stalls in the village", price: 50, veg: true }
    ],
    tips: [
      "The village is tiny. Everything is a walk or a cycle ride.",
      "Khajuraho airport has very few flights. The train from Jhansi is reliable."
    ]
  }
,
  {
    id: "mumbai", name: "Mumbai", state: "Maharashtra", code: "BOM",
    lat: 19.076, lon: 72.877, tier: 3,
    aka: ["bombay", "maximum city", "bandra", "colaba"],
    coverage: "thin",
    blurb: "Sea on three sides, local trains, and food from every corner of the country.",
    slow: { n: "Marine Drive sit", note: "Get a bhutta and watch the queue of cars at dusk." },
    places: [
      { n: "Gateway of India and Colaba", a: "South Mumbai", note: "Walk the causeway, then the back lanes for the buildings.", cost: 0, t: 0 },
      { n: "Elephanta Caves", a: "Ferry from Gateway", note: "Hour each way. Closed Mondays.", cost: 600, t: 0 },
      { n: "Marine Drive", a: "South", note: "Sunset to lights on. Free, and the whole city is there.", cost: 0, t: 2 },
      { n: "Dharavi walk", a: "Mahim", note: "Reality tours run by residents, money stays local.", cost: 1000, t: 1 },
      { n: "Bandra and Bandstand", a: "North", note: "Cafe strip, sea wall, the fort at Land's End.", cost: 0, t: 2 },
      { n: "Siddhivinayak and Dadar flower market", a: "Dadar", note: "Market at 4am is a different planet.", cost: 0, t: 0 }
    ],
    foods: [
      { n: "Vada pav", w: "Any street corner, Ashok at Dadar", price: 25, veg: true },
      { n: "Bombay sandwich", w: "Churchgate stalls", price: 60, veg: true },
      { n: "Biryani", w: "Bademiya, Colaba", price: 300, veg: false },
      { n: "Pav bhaji", w: "Sardar, Tardeo", price: 140, veg: true },
      { n: "Filter coffee and toast", w: "Irani cafes, Kyani", price: 90, veg: true }
    ],
    tips: [
      "Local trains are the cheapest and fastest way across. Avoid 8 to 11am and 5 to 8pm.",
      "Mumbai hotels cost double what the rest of the country does. Look at hostels in Colaba."
    ]
  },
  {
    id: "aurangabad", name: "Ajanta and Ellora", state: "Maharashtra", code: "AUR",
    lat: 19.876, lon: 75.343, tier: 1,
    aka: ["ellora", "ajanta", "aurangabad", "caves"],
    coverage: "thin",
    blurb: "Caves cut into basalt by hand over eight hundred years, in the middle of nowhere.",
    places: [
      { n: "Ellora caves", a: "30km from Aurangabad", note: "34 caves, three faiths. Cave 16 is the whole reason to come.", cost: 40, t: 0 },
      { n: "Ajanta caves", a: "105km", note: "Buddhist paintings. Closed Mondays. Leave at 7am.", cost: 40, t: 0 },
      { n: "Bibi ka Maqbara", a: "Aurangabad", note: "The poor man's Taj. Quiet, cheap, no queue.", cost: 25, t: 1 },
      { n: "Daulatabad fort", a: "On the Ellora road", note: "Spiral climb through pitch dark passages.", cost: 25, t: 1 }
    ],
    foods: [
      { n: "Naan qalia", w: "Old city, Aurangabad", price: 200, veg: false },
      { n: "Thalipeeth", w: "Marathi thali houses", price: 80, veg: true },
      { n: "Misal pav", w: "Breakfast joints", price: 70, veg: true }
    ],
    tips: [
      "Ajanta and Ellora are on different days, not the same one.",
      "Carry a torch for Ellora. Phone lights are not enough."
    ]
  },
  {
    id: "mahabaleshwar", name: "Mahabaleshwar", state: "Maharashtra", code: "MBL",
    lat: 17.923, lon: 73.658, tier: 2, air: false, airNote: "Pune, 120 km", rail: false, railNote: "Satara, 60 km",
    aka: ["panchgani", "mahabaleswar", "western ghats"],
    coverage: "thin",
    blurb: "Strawberries, mist and valley views from every second bend.",
    places: [
      { n: "Arthur's Seat", a: "12km, via Old Mahabaleshwar", note: "The sharpest drop in the ghats.", cost: 20, t: 0 },
      { n: "Pratapgad fort", a: "24km", note: "Where Shivaji met Afzal Khan. Walk the ramparts.", cost: 30, t: 0 },
      { n: "Mapro Garden", a: "Gureghar", note: "Free entry, strawberry cream, a zoo of tourists.", cost: 0, t: 1 },
      { n: "Venna Lake", a: "Town", note: "Boats and corn. The one evening thing to do.", cost: 200, t: 2 },
      { n: "Strawberry farms", a: "On the Panchgani road", note: "Pick your own in season, December to April.", cost: 100, t: 1 }
    ],
    foods: [
      { n: "Strawberries with cream", w: "Mapro or any farm stall", price: 120, veg: true },
      { n: "Chikki", w: "Panchgani shops", price: 60, veg: true },
      { n: "Pithla bhakri", w: "Local thali places", price: 130, veg: true }
    ],
    tips: [
      "Buses from Pune take four hours and cost a fraction of a taxi.",
      "The point viewpoints are all a shared taxi loop. Do it in one morning."
    ]
  },
  {
    id: "kutch", name: "Rann of Kutch", state: "Gujarat", code: "BHJ",
    lat: 23.242, lon: 69.666, tier: 2,
    aka: ["bhuj", "kutch", "white desert", "rann utsav"],
    coverage: "thin",
    blurb: "A salt desert that turns white under a full moon, and craft villages around it.",
    places: [
      { n: "White Rann", a: "80km from Bhuj", note: "Go at full moon. Entry closes at 11pm.", cost: 100, t: 2 },
      { n: "Kalo Dungar", a: "Near Dhordo", note: "The highest point in Kutch. View of the whole salt flat.", cost: 0, t: 0 },
      { n: "Nirona village", a: "40km from Bhuj", note: "Rogan art, copper bells. Watch it being made.", cost: 0, t: 1 },
      { n: "Bhuj Aina Mahal", a: "Bhuj town", note: "Mirror palace, half restored after the earthquake.", cost: 50, t: 1 },
      { n: "Rann Utsav tents", a: "Dhordo", note: "The festival tent city, November to February.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Bajra rotla with garlic chutney", w: "Village dhabas", price: 100, veg: true },
      { n: "Gujarati thali", w: "Bhuj restaurants", price: 220, veg: true },
      { n: "Dabeli", w: "Bhuj street stalls", price: 40, veg: true }
    ],
    tips: [
      "The salt flat is only white from November to February. After that it is mud.",
      "Permits are needed for some border areas. Your hotel arranges them free."
    ]
  },
  {
    id: "diu", name: "Diu", state: "Diu", code: "DIU",
    lat: 20.714, lon: 70.987, tier: 1, rail: false, railNote: "Veraval, 90 km",
    aka: ["diu island", "daman"],
    coverage: "thin",
    blurb: "A small island of Portuguese forts, empty beaches and very cheap drink.",
    places: [
      { n: "Diu Fort", a: "West end", note: "Huge, crumbling, sea on three sides.", cost: 0, t: 0 },
      { n: "Nagoa beach", a: "East of town", note: "The swimming one. Hoka trees the whole way.", cost: 0, t: 1 },
      { n: "St Paul's Church", a: "Town", note: "Still in use, white and blue.", cost: 0, t: 1 },
      { n: "Ghoghla beach", a: "North", note: "Water sports, quieter mornings.", cost: 0, t: 2 },
      { n: "Naida caves", a: "Near the fort", note: "Hand cut cave, five minutes inside.", cost: 0, t: 0 }
    ],
    foods: [
      { n: "Gujarati thali", w: "Town restaurants", price: 200, veg: true },
      { n: "Portuguese fish curry", w: "Beach shacks", price: 300, veg: false },
      { n: "Prawn balchao", w: "Old town kitchens", price: 350, veg: false }
    ],
    tips: [
      "Diu is a dry state technically, but the licences flow. Cheap alcohol is the local economy.",
      "Scooters are the way around the island. 400 a day."
    ]
  },
  {
    id: "hyderabad", name: "Hyderabad", state: "Telangana", code: "HYD",
    lat: 17.385, lon: 78.487, tier: 2,
    aka: ["hyd", "charminar", "biryani", "secunderabad"],
    coverage: "thin",
    blurb: "Old city mosques, pearl shops and a biryani worth the trip alone.",
    places: [
      { n: "Charminar and Laad Bazaar", a: "Old city", note: "Climb the minaret early, then the bangle lanes.", cost: 50, t: 0 },
      { n: "Golconda Fort", a: "11km", note: "Sound and light show at 6:30pm. The acoustics demo at the gate.", cost: 25, t: 2 },
      { n: "Qutb Shahi tombs", a: "Near Golconda", note: "Restored domes, almost empty.", cost: 25, t: 1 },
      { n: "Chowmahalla Palace", a: "Old city", note: "Nizam's palace and the chandelier hall.", cost: 100, t: 1 },
      { n: "Hussain Sagar", a: "Centre", note: "Boat to the Buddha statue, evening breeze.", cost: 100, t: 2 }
    ],
    foods: [
      { n: "Hyderabadi biryani", w: "Shah Ghouse or Paradise", price: 300, veg: false },
      { n: "Haleem", w: "Old city, Ramadan especially", price: 180, veg: false },
      { n: "Irani chai and osmania biscuit", w: "Nimrah cafe, Charminar", price: 50, veg: true },
      { n: "Mirchi ka salan", w: "Biryani houses", price: 100, veg: true }
    ],
    tips: [
      "The old city is a morning place. Everything shuts by 9pm except food.",
      "Metro covers the new city. Old city needs autos or the MMTS train."
    ]
  },
  {
    id: "visakhapatnam", name: "Visakhapatnam", state: "Andhra Pradesh", code: "VTZ",
    lat: 17.687, lon: 83.218, tier: 1,
    aka: ["vizag", "visakha", "arakku", "andhra"],
    coverage: "thin",
    blurb: "A working port with a coastline that gets wild the moment you leave town.",
    places: [
      { n: "RK Beach and submarine museum", a: "Beach road", note: "An actual decommissioned sub you can walk through.", cost: 40, t: 1 },
      { n: "Kailasagiri", a: "Hill above the bay", note: "Ropeway up, whole bay below.", cost: 100, t: 2 },
      { n: "Borra caves", a: "90km, in the hills", note: "Limestone caves with a lit path. Long day trip.", cost: 60, t: 0 },
      { n: "Araku valley", a: "115km by train", note: "Coffee plantations and a toy train through tunnels.", cost: 0, t: 0 },
      { n: "Yarada beach", a: "15km", note: "The quiet one. No shacks, bring water.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Andhra fish pulusu", w: "Beach road restaurants", price: 280, veg: false },
      { n: "Gongura pachadi with rice", w: "Andhra meals places", price: 150, veg: true },
      { n: "Punugulu", w: "Street stalls, evening", price: 40, veg: true }
    ],
    tips: [
      "The Araku train leaves early and returns late. It is the trip, not the destination.",
      "Andhra food is genuinely hot. Ask for less chilli the first time."
    ]
  },
  {
    id: "tirupati", name: "Tirupati", state: "Andhra Pradesh", code: "TIR",
    lat: 13.628, lon: 79.419, tier: 1,
    aka: ["tirumala", "balaji", "venkateswara", "tirupathi"],
    coverage: "thin",
    blurb: "The busiest temple in the world, on a hill, with its own queue economy.",
    places: [
      { n: "Tirumala temple", a: "22km up the hill", note: "Book a darshan slot online. Walk-in queues run 6 hours.", cost: 300, t: 0 },
      { n: "Sri Venkateswara museum", a: "Tirumala", note: "Temple history and the old ornaments.", cost: 0, t: 1 },
      { n: "Kapila Theertham", a: "Foot of the hill", note: "Waterfall temple. Quiet on weekdays.", cost: 0, t: 1 },
      { n: "Chandragiri fort", a: "12km", note: "Vijayanagara palace, mostly empty.", cost: 25, t: 1 }
    ],
    foods: [
      { n: "Temple laddu", w: "Counter outside the temple", price: 50, veg: true },
      { n: "Andhra thali", w: "Tirupati town hotels", price: 150, veg: true },
      { n: "Pulihora", w: "Temple canteens", price: 40, veg: true }
    ],
    tips: [
      "Book darshan on the TTD site the day slots open. It is the difference between two hours and eight.",
      "Head and shoulders must be covered. No phones inside."
    ]
  },
  {
    id: "ooty", name: "Ooty", state: "Tamil Nadu", code: "OOT",
    lat: 11.410, lon: 76.695, tier: 2, air: false, airNote: "Coimbatore, 90 km", rail: false, railNote: "Mettupalayam, 50 km",
    aka: ["udhagamandalam", "udhagamandalam", "nilgiris", "ootacamund"],
    coverage: "thin",
    blurb: "Tea gardens, a toy train, and the coldest nights in the south.",
    places: [
      { n: "Nilgiri mountain railway", a: "Mettupalayam to Ooty", note: "Steam engine, five hours up. Book on IRCTC early.", cost: 300, t: 0 },
      { n: "Botanical Gardens", a: "Town", note: "The 20 million year old fossil tree.", cost: 100, t: 0 },
      { n: "Doddabetta peak", a: "10km", note: "Highest in the Nilgiris. Go before 9am for the view.", cost: 50, t: 0 },
      { n: "Ooty Lake", a: "Town", note: "Boats and a badly maintained park. Skip if short on time.", cost: 100, t: 2 },
      { n: "Tea factory", a: "On the Coonoor road", note: "See the leaf become tea, buy at the gate.", cost: 50, t: 1 }
    ],
    foods: [
      { n: "Varkey and tea", w: "Bakeries on Charing Cross", price: 60, veg: true },
      { n: "Nilgiri tea", w: "Any tea shop", price: 20, veg: true },
      { n: "Homemade chocolate", w: "King's Cliff shops", price: 150, veg: true }
    ],
    tips: [
      "Ooty town is crowded and loud. Coonoor, 20km down, is the better base.",
      "The toy train sells out weeks ahead in season. Bus up, train down is the trick."
    ]
  },
  {
    id: "kodaikanal", name: "Kodaikanal", state: "Tamil Nadu", code: "KOD",
    lat: 10.238, lon: 77.489, tier: 2, air: false, airNote: "Madurai, 120 km",
    aka: ["kodai", "princess of hill stations", "palani hills"],
    coverage: "thin",
    blurb: "A star shaped lake in a forest, and mist that arrives at four every afternoon.",
    places: [
      { n: "Kodai Lake", a: "Centre", note: "5km loop. Cycle it, walk it, or row it.", cost: 100, t: 0 },
      { n: "Coaker's Walk", a: "Edge of the lake", note: "1km cliff path. Best at 6am before the clouds.", cost: 20, t: 0 },
      { n: "Pillar Rocks", a: "7km", note: "Three granite towers. Viewpoint is 20 rupees.", cost: 20, t: 1 },
      { n: "Dolphin's Nose", a: "8km, walk the last 2km", note: "Flat rock over the valley, waterfall below.", cost: 0, t: 0 },
      { n: "Bryant Park", a: "Lake edge", note: "Botanical garden, best in April for the flowers.", cost: 50, t: 1 }
    ],
    foods: [
      { n: "Hot homemade chocolate", w: "Shops on PT Road", price: 60, veg: true },
      { n: "Cheese omelette and toast", w: "Bakeries near the lake", price: 120, veg: false },
      { n: "Fresh carrots and hill vegetables", w: "Daily market", price: 40, veg: true }
    ],
    tips: [
      "The lake is the town. Everything else is a shared taxi away.",
      "Buses from Madurai take four hours on a very winding road. Take the tablets."
    ]
  }
,
  {
    id: "mahabalipuram", name: "Mahabalipuram", state: "Tamil Nadu", code: "MHM",
    lat: 12.620, lon: 80.194, tier: 1, air: false, airNote: "Chennai, 55 km",
    aka: ["mamallapuram", "mahabalipuram", "shore temple", "mahabs"],
    coverage: "thin",
    blurb: "Pallava stone carving on the beach, an hour out of Chennai.",
    places: [
      { n: "Shore Temple", a: "Sea front", note: "One of the oldest stone temples in the south. Sunrise.", cost: 40, t: 0 },
      { n: "Pancha Rathas", a: "South end", note: "Five chariots cut from single rocks.", cost: 40, t: 0 },
      { n: "Arjuna's Penance", a: "Main hill", note: "The giant bas relief. Best light late afternoon.", cost: 0, t: 1 },
      { n: "Krishna's Butterball", a: "Town", note: "A boulder that should not be standing. It is.", cost: 0, t: 1 },
      { n: "Covelong beach", a: "15km north", note: "Surf lessons and a fishing village.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Prawn fry", w: "Beach road shacks", price: 300, veg: false },
      { n: "Filter coffee", w: "Anywhere", price: 25, veg: true },
      { n: "Idli podi", w: "Breakfast stalls", price: 50, veg: true }
    ],
    tips: [
      "One ticket covers the Shore Temple, Pancha Rathas and the hill on the same day.",
      "Chennai to Mahabs is a 90 minute bus from Guindy for 40 rupees."
    ]
  },
  {
    id: "madurai", name: "Madurai", state: "Tamil Nadu", code: "IXM",
    lat: 9.925, lon: 78.119, tier: 1,
    aka: ["meenakshi", "temple city", "madura"],
    coverage: "thin",
    blurb: "A temple the size of a town, and a city that has never really slept.",
    places: [
      { n: "Meenakshi Amman Temple", a: "Old city", note: "Four gopurams, thousand pillar hall. Free, no phones.", cost: 0, t: 0 },
      { n: "Temple art museum", a: "Inside the temple", note: "Small, cool, an hour of carving history.", cost: 50, t: 1 },
      { n: "Thirumalai Nayakkar Mahal", a: "1km east", note: "Courtyard palace, light and sound show at night.", cost: 50, t: 2 },
      { n: "Gandhi museum", a: "Town", note: "In the old palace. The blood stained dhoti is here.", cost: 20, t: 1 },
      { n: "Alagar Kovil", a: "20km", note: "Hill temple, monkeys, and a walk up.", cost: 0, t: 0 }
    ],
    foods: [
      { n: "Jigarthanda", w: "Near the temple, evening", price: 50, veg: true },
      { n: "Kari dosa", w: "Konar Mess", price: 150, veg: false },
      { n: "Paruthi paal", w: "Street stalls", price: 40, veg: true },
      { n: "Banana buns", w: "Bakeries, evening", price: 20, veg: true }
    ],
    tips: [
      "The temple opens at 5am and the queue is nothing then.",
      "Madurai is the airport for Rameswaram and Kodaikanal. It is a useful hub."
    ]
  },
  {
    id: "rameswaram", name: "Rameswaram", state: "Tamil Nadu", code: "RMM",
    lat: 9.288, lon: 79.313, tier: 1, air: false, airNote: "Madurai, 170 km",
    aka: ["rameshwaram", "dhanushkodi", "pamban"],
    coverage: "thin",
    blurb: "An island temple town, a bridge over the sea, and the end of the country.",
    places: [
      { n: "Ramanathaswamy Temple", a: "Town", note: "The longest corridor in India. 22 wells to bathe in.", cost: 0, t: 0 },
      { n: "Dhanushkodi", a: "18km", note: "The ghost town destroyed in 1964. Land ends here.", cost: 0, t: 0 },
      { n: "Pamban bridge", a: "On the way in", note: "The old rail bridge opens for ships. Stand and watch.", cost: 0, t: 1 },
      { n: "Agnitheertham", a: "East shore", note: "Sea bathing spot, right by the temple.", cost: 0, t: 1 },
      { n: "Kothandaramaswamy temple", a: "On the Dhanushkodi road", note: "The only structure that survived the cyclone.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Fish curry rice", w: "Town messes", price: 180, veg: false },
      { n: "Vegetarian thali", w: "Temple side hotels", price: 120, veg: true },
      { n: "Kothu parotta", w: "Evening stalls", price: 110, veg: false }
    ],
    tips: [
      "The island is dry and vegetarian near the temple. Fish is further out.",
      "Dhanushkodi is a shared jeep from town. Agree the fare and the return time."
    ]
  },
  {
    id: "kanyakumari", name: "Kanyakumari", state: "Tamil Nadu", code: "KKM",
    lat: 8.084, lon: 77.549, tier: 1, air: false, airNote: "Thiruvananthapuram, 90 km",
    aka: ["cape comorin", "kumari", "vivekananda rock"],
    coverage: "thin",
    blurb: "Three seas meeting at the last rock of India, and a very good sunrise.",
    places: [
      { n: "Vivekananda Rock", a: "Ferry from the shore", note: "Ferry queues are long by 9am. Go at 7.", cost: 50, t: 0 },
      { n: "Thiruvalluvar statue", a: "Next to the rock", note: "133 feet, one for each chapter of the Kural.", cost: 0, t: 0 },
      { n: "Kumari Amman temple", a: "Shore", note: "On the water, at the confluence.", cost: 0, t: 0 },
      { n: "Sunrise and sunset point", a: "Town", note: "Both from the same town. That is the whole draw.", cost: 0, t: 2 },
      { n: "Padmanabhapuram palace", a: "35km, in Kerala", note: "Wooden Travancore palace, cool and empty.", cost: 100, t: 1 }
    ],
    foods: [
      { n: "Banana chips", w: "Shops on the main road", price: 80, veg: true },
      { n: "Kerala fish moilee", w: "Restaurants near the shore", price: 280, veg: false },
      { n: "Pazham pori", w: "Evening stalls", price: 30, veg: true }
    ],
    tips: [
      "The town is small and the hotels are basic. Two nights is plenty.",
      "It is the last stop on the Kerala and Tamil railway lines. Trains are the way in."
    ]
  },
  {
    id: "coorg", name: "Coorg", state: "Karnataka", code: "COG",
    lat: 12.424, lon: 75.738, tier: 2, air: false, airNote: "Mangaluru, 135 km", rail: false, railNote: "Mysuru, 120 km",
    aka: ["kodagu", "madikeri", "coffee", "scotland of india"],
    coverage: "thin",
    blurb: "Coffee estates, waterfalls and homestays that feed you like family.",
    places: [
      { n: "Abbey Falls", a: "8km from Madikeri", note: "Short walk from the road. Best just after the rains.", cost: 30, t: 0 },
      { n: "Raja's Seat", a: "Madikeri", note: "Garden on a ridge. Sunset crowd, worth it.", cost: 10, t: 2 },
      { n: "Dubare elephant camp", a: "Near Kushalnagar", note: "Forest department camp. Bathing the elephants at 9am.", cost: 300, t: 0 },
      { n: "Namdroling monastery", a: "Bylakuppe", note: "Golden temple, huge, and the monks are friendly.", cost: 0, t: 1 },
      { n: "Coffee estate walk", a: "Any homestay", note: "Most homestays will walk you through their own estate.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Pandi curry", w: "Kodava homestays", price: 300, veg: false },
      { n: "Kadambuttu with chicken", w: "Kodava kitchens", price: 250, veg: false },
      { n: "Coorg filter coffee", w: "Any estate homestay", price: 30, veg: true }
    ],
    tips: [
      "A homestay with meals included is cheaper than a hotel plus restaurants.",
      "You need a vehicle or a very patient bus habit. Everything is 20km apart."
    ]
  },
  {
    id: "chikmagalur", name: "Chikmagalur", state: "Karnataka", code: "CKM",
    lat: 13.316, lon: 75.772, tier: 1, air: false, airNote: "Mangaluru, 150 km", rail: false, railNote: "Kadur, 40 km",
    aka: ["chikkamagaluru", "mullayanagiri", "kemmangundi", "coffee"],
    coverage: "thin",
    blurb: "The highest peak in Karnataka, and coffee everywhere you look.",
    places: [
      { n: "Mullayanagiri peak", a: "22km", note: "Highest in Karnataka. Drive to the base, walk the last km.", cost: 20, t: 0 },
      { n: "Baba Budangiri", a: "Beyond Mullayanagiri", note: "Caves and a shrine. Combine with the peak.", cost: 0, t: 0 },
      { n: "Hebbe Falls", a: "Kemmangundi", note: "Jeep from Kemmangundi, then a walk. Closed in heavy rain.", cost: 400, t: 1 },
      { n: "Hirekolale Lake", a: "10km", note: "Sunset lake with the hills behind it.", cost: 0, t: 2 },
      { n: "Coffee curing workshop", a: "Town", note: "Small units let you watch the drying floors.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Akki rotti with chutney", w: "Local dhabas", price: 80, veg: true },
      { n: "Filter coffee", w: "Estate homestays", price: 25, veg: true },
      { n: "Neer dosa with chicken", w: "Town restaurants", price: 220, veg: false }
    ],
    tips: [
      "Homestays on the estates are the whole point. Book one with meals.",
      "The ghat road from Bengaluru is six hours. Leave at 5am."
    ]
  },
  {
    id: "udupi", name: "Udupi", state: "Karnataka", code: "UDP",
    lat: 13.341, lon: 74.742, tier: 1, air: false, airNote: "Mangaluru, 55 km",
    aka: ["manipal", "malpe", "udipi", "temple food"],
    coverage: "thin",
    blurb: "The temple town that invented a whole school of vegetarian cooking.",
    places: [
      { n: "Krishna Temple", a: "Town centre", note: "The kitchen feeds thousands a day. See the golden chariot.", cost: 0, t: 0 },
      { n: "Malpe beach", a: "6km", note: "Wide, clean, and the ferry to St Mary's leaves from here.", cost: 0, t: 1 },
      { n: "St Mary's Island", a: "Ferry from Malpe", note: "Basalt columns on the beach. Last ferry back at 5pm.", cost: 300, t: 0 },
      { n: "Kaup lighthouse", a: "12km south", note: "Climb it, then the rocks below.", cost: 20, t: 2 },
      { n: "Malpe fish market", a: "Harbour", note: "Morning auction, 6am. Not for the squeamish.", cost: 0, t: 0 }
    ],
    foods: [
      { n: "Udupi thali", w: "Mitra Samaj or Diana", price: 120, veg: true },
      { n: "Masala dosa", w: "Anywhere in town", price: 60, veg: true },
      { n: "Goli baje", w: "Evening stalls", price: 40, veg: true },
      { n: "Neer dosa with fish curry", w: "Coastal messes", price: 200, veg: false }
    ],
    tips: [
      "Udupi food is vegetarian and cheap. The fish is in the coastal villages.",
      "St Mary's ferry is weather dependent. Check in the morning."
    ]
  },
  {
    id: "alappuzha", name: "Alappuzha", state: "Kerala", code: "ALP",
    lat: 9.498, lon: 76.338, tier: 2, air: false, airNote: "Kochi, 85 km",
    aka: ["alleppey", "alappuzha", "houseboat", "backwaters", "alappey"],
    coverage: "thin",
    blurb: "Backwaters, houseboats and a beach that nobody mentions.",
    places: [
      { n: "Backwater houseboat", a: "Punnamada jetty", note: "Day cruise is half the price of an overnight. Do that.", cost: 3000, t: 0 },
      { n: "Village canoe ride", a: "Kainakary", note: "Small canals the houseboats cannot enter. Better.", cost: 800, t: 0 },
      { n: "Alappuzha beach and pier", a: "Town", note: "150 year old pier into the sea.", cost: 0, t: 2 },
      { n: "Marari beach", a: "11km", note: "Empty sand, fishing boats, no shacks.", cost: 0, t: 1 },
      { n: "Toddy shop lunch", a: "On the Kuttanad road", note: "Toddy and karimeen. A Kerala institution.", cost: 300, t: 1 }
    ],
    foods: [
      { n: "Karimeen pollichathu", w: "Toddy shops", price: 350, veg: false },
      { n: "Kappa and meen curry", w: "Village toddy shops", price: 200, veg: false },
      { n: "Puttu and kadala", w: "Breakfast places", price: 60, veg: true }
    ],
    tips: [
      "Book a houseboat direct with the owner, not through an agent. Half the price.",
      "The overnight houseboats run the engine till 5:30pm and stop. A day cruise sees more."
    ]
  },
  {
    id: "varkala", name: "Varkala", state: "Kerala", code: "VRK",
    lat: 8.734, lon: 76.706, tier: 2, air: false, airNote: "Thiruvananthapuram, 50 km",
    aka: ["varkala cliff", "papanasam", "kerala beach"],
    coverage: "thin",
    blurb: "A red cliff over the sea, with cafes on the edge and a temple at the bottom.",
    places: [
      { n: "Varkala cliff", a: "North cliff", note: "The whole strip. Walk it at sunset, eat on it after.", cost: 0, t: 2 },
      { n: "Papanasam beach", a: "Below the cliff", note: "Holy bathing beach. Currents are strong.", cost: 0, t: 0 },
      { n: "Janardanaswamy temple", a: "Cliff top", note: "2,000 years old, right above the water.", cost: 0, t: 0 },
      { n: "Kappil backwaters", a: "8km north", note: "Where the lake meets the sea. Boats and empty sand.", cost: 0, t: 1 },
      { n: "Sivagiri mutt", a: "3km", note: "Sree Narayana Guru's ashram. Quiet and cool.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Kerala fish thali", w: "Cliff restaurants", price: 250, veg: false },
      { n: "Banana fritters", w: "Shacks", price: 40, veg: true },
      { n: "Appam with stew", w: "Breakfast places on the cliff", price: 120, veg: true }
    ],
    tips: [
      "North cliff is the backpacker strip, south cliff is quieter and cheaper.",
      "The sea here has a nasty undercurrent. Swim where the lifeguards are."
    ]
  },
  {
    id: "portblair", name: "Port Blair", state: "Andaman and Nicobar", code: "IXZ",
    lat: 11.623, lon: 92.726, tier: 2, road: false,
    aka: ["andaman", "havelock", "swaraj dweep", "cellular jail", "andamans"],
    coverage: "thin",
    blurb: "Islands with water so clear it looks edited, two hours from Chennai by air.",
    places: [
      { n: "Cellular Jail", a: "Port Blair", note: "The light and sound show at 6pm is the thing.", cost: 100, t: 2 },
      { n: "Radhanagar beach", a: "Havelock, ferry", note: "The famous one. Ferry from Port Blair at 6:30am.", cost: 1200, t: 0 },
      { n: "Ross Island", a: "Boat from Aberdeen jetty", note: "British ruins under jungle, deer everywhere.", cost: 500, t: 0 },
      { n: "Neil Island", a: "Ferry", note: "Quieter than Havelock, better for snorkelling on a budget.", cost: 1000, t: 0 },
      { n: "Corbyn's Cove", a: "8km", note: "Closest beach to town. Fine for an hour.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Fish curry rice", w: "Local messes in Aberdeen", price: 200, veg: false },
      { n: "Coconut prawn curry", w: "Havelock beach shacks", price: 350, veg: false },
      { n: "Fresh fruit", w: "Aberdeen market", price: 80, veg: true }
    ],
    tips: [
      "Ferries to Havelock sell out. Book online as soon as your dates are fixed.",
      "Everything costs more here than the mainland. Budget for it."
    ]
  },
  {
    id: "ujjain", name: "Ujjain", state: "Madhya Pradesh", code: "UJN",
    lat: 23.176, lon: 75.788, tier: 1, air: false, airNote: "Indore, 55 km",
    blurb: "One of the twelve jyotirlingas, a working observatory, and a bazaar of poha, jalebi and sev.",
    aka: ["mahakal", "mahakaleshwar", "ujjan", "avanti", "shipra", "ujjain junction", "simhastha", "malwa", "bhasma aarti"],
    slow: { n: "Ram Ghat at dusk", note: "Steps on the Shipra while the lamps go in. Nothing else to do." },
    places: [
      { n: "Mahakaleshwar darshan", a: "Old city, by the Shipra", note: "Go at opening. The 4am Bhasma Aarti is a separate pass, booked on the temple's own site.", cost: 0, t: 0 },
      { n: "Sandipani Ashram", a: "Shipra, near Ram Ghat", note: "Where Krishna and Sudama are said to have studied. Quiet, free, a short walk from the ghats.", cost: 0, t: 0 },
      { n: "Mangalnath Temple", a: "6km from the temple", note: "Above the Shipra, and the point Indian astronomy puts the birthplace of Mars. Free.", cost: 0, t: 0 },
      { n: "Kal Bhairav Temple", a: "Bhairavgarh, 5km out", note: "Liquor is the offering here, and none is sold nearby, so carry your own. Free entry.", cost: 0, t: 1 },
      { n: "Vedh Shala (Jantar Mantar)", a: "Jayasinghpura, 5km", note: "A 1733 observatory whose instruments still work. About 40 rupees, closes around 5:30pm.", cost: 40, t: 1 },
      { n: "Bhartrihari Caves", a: "Shipra bank, north of the temple", note: "Rock-cut caves above the river, a short climb. Ten minutes is enough.", cost: 0, t: 1 },
      { n: "Mahakal Lok corridor", a: "Next to the temple", note: "Free walk of a few hundred metres, lit after dark, open till about 10pm.", cost: 0, t: 2 },
      { n: "Harsiddhi Temple", a: "Old city", note: "The lamp tower is lit at dusk. A few minutes from the Mahakal gates.", cost: 0, t: 2 },
      { n: "Ram Ghat aarti", a: "Shipra, old city", note: "Evening lamps on the river steps. Free, and the calmest hour in the city.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Poha jalebi", w: "Morning stalls at Patni Bazaar and Kanthal", price: 40, veg: true },
      { n: "Ujjaini sev", w: "Namkeen shops in the old city", price: 30, veg: true },
      { n: "Kulfi", w: "Chhatri Chowk, in the evening", price: 40, veg: true },
      { n: "Rabdi", w: "Sweet shops at Freeganj", price: 60, veg: true },
      { n: "Dal bafla", w: "Malwa thali places near the temple", price: 180, veg: true }
    ],
    tips: [
      "The Bhasma Aarti pass is booked on shrimahakaleshwar.mp.gov.in: the month's quota opens on the 1st, and the tatkal quota at 8am the day before. Regular darshan needs no pass.",
      "Phones, leather and bags stay in the lockers outside Mahakaleshwar. Leave them at the hotel and save the queue.",
      "Walk Mahakal Lok on the way out of darshan rather than as a separate trip, and go after dark when it is lit.",
      "Kal Bhairav is 5km out and nothing is sold near it, so buy your offering in the city first.",
      "Weekday mornings are the calmest darshan. Sunday and festival queues run for hours.",
      "Ujjain is about 55km from Indore, an hour by road, so an Indore flight plus a taxi works. Ujjain Junction also has direct trains."
    ]
  },
  {
    id: "ayodhya", name: "Ayodhya", state: "Uttar Pradesh", code: "AYJ",
    lat: 26.799, lon: 82.204, tier: 1,
    blurb: "Ram's birthplace: the new temple, a hilltop Hanuman, and a river that fills at dusk.",
    aka: ["ram mandir", "ram mandir ayodhya", "ram janmabhoomi", "ramjanmabhoomi", "ram lalla", "faizabad", "saryu", "ayodhya dham", "ajodhya", "saket"],
    slow: { n: "Saryu at dusk", note: "Sit on the steps at Ram Ki Paidi while the lamps go in. Free, and the calmest hour in town." },
    places: [
      { n: "Ram Mandir darshan", a: "Ram Janmabhoomi, old town", note: "Free, no ticket. Open 7am to 8:30pm with a lunch break. Phones, leather and bags stay in the lockers outside.", cost: 0, t: 0 },
      { n: "Hanuman Garhi", a: "Hilltop, 500m from the temple", note: "Most people start the day here, then walk down to Ram Lalla. Free, and the steps are steep.", cost: 0, t: 0 },
      { n: "Surya Kund", a: "North edge of the old town", note: "The old bathing tank, quiet in the morning. Five minutes on foot.", cost: 0, t: 0 },
      { n: "Kanak Bhawan", a: "Old town, 750m from the temple", note: "Golden-crowned Ram and Sita, given by Kaikeyi in the story. Open mornings and again from about 4:30pm.", cost: 0, t: 1 },
      { n: "Dashrath Mahal", a: "Old town, by Kanak Bhawan", note: "Ram's childhood home in the story, still a working temple. Free.", cost: 0, t: 1 },
      { n: "Nageshwarnath Temple", a: "West of the old town", note: "Ayodhya's oldest Shiva temple, said to be built by Kush. Free, and almost empty on weekdays.", cost: 0, t: 1 },
      { n: "Saryu aarti at Ram Ki Paidi", a: "Naya Ghat, 2km from the temple", note: "Lamps on the river at dusk, about 6pm in winter and 6:30pm in summer. Free; be there 45 minutes early for a step.", cost: 0, t: 2 },
      { n: "Guptar Ghat", a: "4km south on the Saryu", note: "Where Ram is said to have left his body. Empty at sunset, and a good place to sit.", cost: 0, t: 2 },
      { n: "Lata Mangeshkar Chowk", a: "Ram Path, 2km from the temple", note: "The veena fountain on the new Ram Path. Lit after dark, and worth the walk.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Kachori-sabzi", w: "Morning stalls at Naya Ghat and the temple market", price: 50, veg: true },
      { n: "Ram Prasad laddoo", w: "Sweet shops on Ram Path", price: 80, veg: true },
      { n: "Khoya peda", w: "Halwai shops in the old town", price: 60, veg: true },
      { n: "Sattvic thali", w: "Dharamshala canteens and small restaurants", price: 150, veg: true },
      { n: "Dahi-jalebi", w: "Breakfast carts near the bus stand", price: 50, veg: true }
    ],
    tips: [
      "Darshan at Ram Mandir is free and needs no ticket. The Mangal (4:30am), Shringar (6:30am) and Shayan (9:30pm) aartis need a free pass, booked on the temple trust's own site, srjbtkshetra.org.",
      "Sugam Darshan passes go up to 90 days ahead on that same site. The trust authorises nobody else, so a paid darshan from an agent is a markup on a free thing.",
      "Phones, leather and bags are not allowed inside Ram Mandir. Lockers sit outside the gate; leaving it all at the hotel is quicker.",
      "Walk it in this order: Hanuman Garhi, then Ram Lalla, then Kanak Bhawan, then Ram Ki Paidi for the evening aarti. Everything is inside two kilometres.",
      "The evening aarti is at about 6pm from November to February and 6:30pm from March to October. It is free and it is busy.",
      "Ayodhya Dham Junction is a 15 minute walk from the temple gate, so the train works as well as the flight. Direct IndiGo flights from Bengaluru take about 2h35m and run daily.",
      "Free meals are served at the temple trust's kitchen near the Ram Mandir, and at several dharamshalas. Nobody will ask you to pay."
    ]
  }

];

/* Where to stay: named areas, never named properties. [area, what is there, suits, note, price factor against the budget's nightly rate] */
const STAYS = {
  hampi: [["Hampi Bazaar side", "Small family guesthouses in the village lanes", "Walkers who want the temples at the door", "Walk to Virupaksha and Hemakuta. Very limited rooms, so confirm what is open before you go.", 1.0], ["Anegundi", "Village homestays across the river", "Quiet, slower stays", "Across the Tungabhadra from the main ruins; crossings depend on the river.", 1.0], ["Kamalapur and Hospet", "Hotels and resorts", "Families, anyone arriving late", "Kamalapur is a few km from the ruins, Hospet about 13 km. You will need an auto each day.", 1.15]],
  goa: [["Panaji and Fontainhas", "Heritage guesthouses, city hotels, hostels", "Short trips and first visits", "Central: Old Goa and the Divar ferry are close, beaches need a ride.", 1.0], ["Anjuna and Vagator", "Hostels, beach guesthouses, boutique stays", "Friends, nightlife", "Near Anjuna Beach and Chapora Fort. About 20 km from Panaji.", 1.0], ["Calangute and Candolim", "Hotels and resorts", "Families who want a busy beach", "Close to Fort Aguada.", 1.2], ["Palolem", "Beach huts and guesthouses", "Slow beach days", "Far south, around 70 km from Panaji. Not worth it on a very short trip with North Goa plans.", 1.0]],
  udaipur: [["Lal Ghat and Jagdish Temple lanes", "Haveli guesthouses and hostels, many with lake view roofs", "First visits, walkers", "Walk to City Palace, the temple and the boat ghats.", 1.0], ["Hanuman Ghat", "Quieter lake-facing guesthouses and heritage hotels", "Couples", "A footbridge from the old city, next to Ambrai Ghat.", 1.15], ["Fateh Sagar side", "Modern hotels", "Families, anyone driving", "Easier parking; a short ride to the old city.", 1.0]],
  jaipur: [["Bani Park", "Heritage-style hotels and guesthouses", "Calm nights, train arrivals", "Near the railway station, a short ride to the old city.", 1.0], ["MI Road and C-Scheme", "City hotels, some hostels", "Food and easy transport", "Central, close to Albert Hall and the old city.", 1.1], ["Old city near Hawa Mahal", "Havelis and budget guesthouses", "Being in the bazaars", "Walk to Hawa Mahal, City Palace and Johari Bazaar. Noisy.", 1.0], ["Amer road", "Heritage and resort hotels", "A quieter splurge", "Close to Amber Fort, away from the city's evenings.", 1.3]],
  varanasi: [["Assi Ghat", "Guesthouses, hostels, small hotels", "Calmer ghat life, students, longer stays", "Where the sunrise boat starts. A ride or long ghat walk to the main aarti.", 1.0], ["Dashashwamedh and Godowlia lanes", "Old guesthouses deep in the lanes", "Being at the centre of it", "Walk to the aarti and Kashi Vishwanath. No cars reach the door.", 1.0], ["Cantonment", "Larger hotels", "Families, comfort, early trains", "Near Varanasi Junction, a ride of several km to the ghats.", 1.2]],
  rishikesh: [["Tapovan", "Hostels, cafes with rooms, yoga stays", "Backpackers, friends", "By Laxman Jhula, handy for rafting pickups.", 1.0], ["Swargashram", "Ashrams and simple guesthouses", "Quiet, yoga and aarti", "By Ram Jhula and Parmarth Niketan. Little vehicle access.", 0.9], ["Rishikesh town", "Plain hotels", "One night, late bus or train", "Near Triveni Ghat and the bus stand.", 1.0]],
  kochi: [["Fort Kochi", "Homestays and heritage hotels", "Nearly everyone", "Walk to the fishing nets, St Francis Church and the beach.", 1.0], ["Mattancherry", "Smaller homestays", "A quieter, local feel", "Near the palace and Jew Town.", 0.9], ["Ernakulam", "City hotels", "Early trains and flights", "Across the water; ferry or road to Fort Kochi. Not worth it for a short sightseeing trip.", 0.95]],
  puducherry: [["White Town", "Heritage houses and boutique hotels", "Couples, walkers", "Walk to the promenade and the ashram.", 1.25], ["Heritage Town and Mission Street", "Guesthouses, hostels, mid-range hotels", "Value, central", "A short walk to White Town.", 1.0], ["Auroville side", "Guesthouses in the greenery", "Quiet, longer stays", "About 10 km out. You will want a scooter.", 0.95]],
  mysuru: [["Near the palace and Sayyaji Rao Road", "Lodges and city hotels", "Short trips", "Walk to the palace and Devaraja Market.", 1.0], ["Gokulam", "Guesthouses and yoga stays", "Longer, quieter stays", "A short ride north of the centre.", 0.95], ["Nazarbad and Chamundi foothills", "Larger hotels", "Families, anyone driving", "Close to the zoo and Karanji Lake.", 1.2]],
  gokarna: [["Gokarna town", "Guesthouses and lodges", "Temple visits, late arrivals", "By Mahabaleshwar Temple; beaches are a walk or auto away.", 1.0], ["Kudle Beach", "Huts and beach stays", "Friends, sunsets", "Walkable from town.", 1.1], ["Om Beach", "Beach huts and a few resorts", "Beach-first trips", "About 4 km from town; start of the walk to Half Moon.", 1.15]],
  munnar: [["Munnar town", "Lodges and budget hotels", "Bus arrivals, value", "Easy for jeeps and buses; less of a view.", 0.9], ["Chithirapuram and Pallivasal", "Tea-view resorts and homestays", "Couples, families", "Around 10 km south of town. Needs a car or autos.", 1.15], ["Chinnakanal", "Hill resorts", "A slow splurge", "About 20 km out. Too far for a one-night visit.", 1.3]],
  darjeeling: [["Chowrasta and Mall Road", "Heritage hotels and guesthouses", "First visits", "Walk to Glenary's and the viewpoints. Steep lanes.", 1.15], ["Gandhi Road area", "Hostels and budget guesthouses", "Backpackers", "A walk down from Chowrasta.", 0.9], ["Near Ghoom", "Quieter homestays", "Longer stays", "About 7 km out, near Batasia Loop. Handier for Tiger Hill, far from the evenings.", 0.95]],
  jodhpur: [["Old city near Clock Tower", "Haveli guesthouses and hostels", "First visits", "Walk to Sardar Market and Toorji ka Jhalra.", 1.0], ["Navchokiya blue lanes", "Family guesthouses under the fort", "Quiet, photos", "Uphill walk to Mehrangarh.", 0.95], ["Ratanada and Circuit House Road", "Hotels", "Families, anyone driving", "A ride to the old city, near the airport.", 1.2]],
  jaisalmer: [["Inside the fort", "Small old guesthouses", "The setting", "Walkable, but the fort's drainage is under strain; many travellers stay just outside.", 1.1], ["Below the fort", "Haveli hotels and hostels", "Most people", "Walk to the fort and Patwon ki Haveli.", 1.0], ["Sam dunes", "Desert camps", "One night under the sky", "About 40 km out. Take it as one night, not your base.", 1.4]],
  pushkar: [["Near the lake ghats", "Guesthouses and hostels", "Most people", "Walk to the Brahma Temple and ghats.", 1.0], ["Edge of town", "Garden guesthouses and resort camps", "Quiet, families", "A short ride or walk in.", 1.15]],
  agra: [["Taj Ganj", "Budget guesthouses and hostels", "Sunrise at the Taj", "Walk to the Taj gates.", 0.85], ["Fatehabad Road", "Mid-range and large hotels", "Families, comfort", "A short ride to the Taj.", 1.15], ["Sadar Bazaar and Cantonment", "City hotels", "Food, train arrivals", "Near Agra Cantt station.", 1.0]],
  lucknow: [["Hazratganj", "City hotels", "First visits, food", "Central; a ride to the Imambaras.", 1.1], ["Charbagh", "Station lodges and hotels", "One night between trains", "By the main station. Busy.", 0.85], ["Gomti Nagar", "Modern business hotels", "Comfort", "Well away from the old city sights.", 1.2]],
  amritsar: [["Around the Golden Temple", "Guesthouses, hotels, pilgrim lodgings", "Nearly everyone", "Walk to the temple, Jallianwala Bagh and Partition Museum.", 1.0], ["Near the railway station", "Budget lodges and hotels", "Late or early trains", "A short ride to the temple.", 0.9], ["Ranjit Avenue", "Newer hotels", "Quiet comfort", "A ride of a few km to the old city.", 1.2]],
  shimla: [["Mall Road and The Ridge", "Heritage and view hotels", "Short trips", "Walkable; cars are barred from the Mall.", 1.2], ["Near the bus stand and Lower Bazaar", "Budget lodges", "Value", "Uphill walk to the Ridge.", 0.9], ["Chhota Shimla and Kasumpti", "Guesthouses and homestays", "Quiet, anyone driving", "A few km from the Ridge.", 1.0]],
  manali: [["Old Manali", "Guesthouses, hostels, cafe stays", "Backpackers, friends", "By Hadimba Temple.", 0.9], ["Mall Road and Aleo", "Hotels", "Families, late buses", "Near the bus stand.", 1.1], ["Vashisht", "Guesthouses near the springs", "Quiet and cheap", "Across the river, about 3 km.", 0.9]],
  dharamshala: [["McLeod Ganj", "Hostels, guesthouses, hotels", "Most people", "Walk to the Tsuglagkhang and Namgyal.", 1.0], ["Dharamkot", "Backpacker rooms and homestays", "Long, slow stays, Triund walkers", "Uphill from McLeod Ganj, start of the Triund path.", 0.85], ["Lower Dharamshala", "Town hotels", "Bus arrivals", "A ride down from McLeod Ganj. Not handy for a short visit.", 1.0]],
  leh: [["Changspa", "Guesthouses and hostels", "Backpackers", "Walk to Shanti Stupa.", 0.9], ["Fort Road and Main Bazaar", "Hotels", "First visits", "Walk to the market and Leh Palace. Rest a day here for the altitude.", 1.15], ["Upper Leh and Karzoo", "Family homestays", "Quiet", "A walk or short taxi to the bazaar.", 1.0]],
  srinagar: [["Dal Lake houseboats", "Moored houseboats", "One memorable night", "Reached by shikara from the Boulevard ghats. Agree what is included first.", 1.2], ["Boulevard Road", "Lake-facing hotels", "Couples, families", "Handy for shikaras and the Mughal gardens.", 1.2], ["Rajbagh", "Guesthouses and city hotels", "Value, central", "Near the Jhelum, a ride to Dal.", 1.0]],
  haridwar: [["Near Har ki Pauri", "Lodges, dharamshalas, hotels", "The aarti", "Walk to the ghat. Crowded on festival days.", 1.0], ["Station Road", "Budget hotels", "Late or early travel", "Near the station and bus stand.", 0.9]],
  nainital: [["Mallital", "Hotels around the Mall's north end", "Most people", "Near Naina Devi and the ropeway.", 1.1], ["Tallital", "Budget hotels near the bus stand", "Bus arrivals, value", "At the south end of the lake.", 0.9], ["Ayarpatta hill", "Quieter heritage stays", "Couples", "Uphill from the lake, towards Tiffin Top.", 1.25]],
  kolkata: [["Park Street and Esplanade", "Hotels of every kind", "First visits", "Central, near Victoria Memorial.", 1.15], ["Sudder Street", "Backpacker lodges", "Tight budgets", "A walk from Park Street.", 0.85], ["Salt Lake", "Business hotels", "Work trips, quiet", "Far from the old sights. Skip for a short visit.", 1.1]],
  gangtok: [["MG Marg", "Hotels around the pedestrian street", "Short trips", "Walk to food and the market.", 1.15], ["Development Area", "Guesthouses and mid-range hotels", "Value", "A walk or short taxi to MG Marg.", 1.0], ["Tadong", "Cheaper town lodges", "Longer budget stays", "A few km below the centre.", 0.85]],
  shillong: [["Police Bazaar", "Hotels and lodges", "Short trips, shared taxis", "Central and busy.", 1.0], ["Laitumkhrah", "Guesthouses and homestays", "Cafes, quieter nights", "A short ride from Police Bazaar.", 1.0]],
  puri: [["Sea Beach Road", "Beach hotels", "Families", "Short ride to the temple.", 1.1], ["Chakratirtha Road", "Guesthouses and budget hotels", "Backpackers", "The quieter eastern end of the beach.", 0.9], ["Near Grand Road", "Pilgrim lodges", "Temple visits", "Walk to Jagannath Temple.", 0.9]],
  kaziranga: [["Kohora", "Tourist lodges, homestays, resorts", "Most people", "By the central range safari gate.", 1.0], ["Bagori", "Homestays and small resorts", "Western range safaris", "Near the western gate. Check the park season before booking.", 1.0]],
  bodhgaya: [["Around the Mahabodhi temple", "Guesthouses and hotels", "Most people", "Walk to the temple and monasteries.", 1.0], ["Monastery guesthouses", "Simple rooms run by monasteries", "Retreats and tight budgets", "Rules and curfews vary; ask first.", 0.8]],
  khajuraho: [["Near the western temples", "Guesthouses and hotels", "Most people", "Walk to the main temple group and the evening show.", 1.0], ["Jain temple side", "Smaller stays near the eastern group", "Quiet", "A short ride from the western temples.", 0.9], ["Airport and Rajnagar road", "Larger hotels and resorts", "A splurge, anyone with a car", "A ride from the temples.", 1.2]],
  mumbai: [["Colaba and Fort", "Old hotels and hostels", "First visits", "Walk to the Gateway and Elephanta ferry.", 1.2], ["Bandra", "Boutique stays and guesthouses", "Food and nights out", "About 15 km north of Colaba.", 1.2], ["Dadar", "Mid-range hotels and lodges", "Value, train links", "In between the two, by Siddhivinayak.", 0.85], ["Andheri", "Airport-side hotels", "Early flights", "Far from South Mumbai sights. Skip for a short visit.", 0.95]],
  aurangabad: [["Aurangabad station area", "Budget and mid-range hotels", "Most people", "Base for both cave sites; Ellora about 30 km, Ajanta about 100 km.", 0.9], ["CIDCO and Jalna Road", "Business hotels", "Comfort", "Near the airport.", 1.2], ["Near Ellora", "A few small stays", "Seeing Ellora at opening", "Far from Ajanta.", 1.0]],
  mahabaleshwar: [["Market area", "Hotels and lodges", "No car", "Walk to food and taxis.", 1.0], ["Old Mahabaleshwar and valley roads", "Resorts", "Couples, views", "Needs a vehicle.", 1.25], ["Panchgani", "Guesthouses and resorts", "A quieter base", "About 18 km away, near the strawberry farms.", 1.05]],
  kutch: [["Bhuj town", "Hotels and guesthouses", "Value, a base for day trips", "About 80 km from the White Rann.", 0.8], ["Dhordo", "Tent city and resort huts", "A night on the White Rann", "Mostly in the winter festival season. Tents cost far more in peak weeks.", 1.6], ["Hodka", "Village mud-hut stays", "Craft villages, quiet", "Short drive from Dhordo.", 1.2]],
  diu: [["Diu town", "Guesthouses and hotels", "Most people", "Walk to the fort and St Paul's.", 1.0], ["Nagoa beach", "Beach resorts and hotels", "Beach days", "Around 7 km from town.", 1.2]],
  hyderabad: [["Abids and Nampally", "Budget and mid-range hotels", "Old city sights, trains", "Short ride to Charminar.", 0.9], ["Banjara Hills", "Upmarket hotels", "Comfort, food", "A ride to Golconda and the old city.", 1.3], ["Gachibowli and Hitech City", "Business hotels", "Work trips", "Far from Charminar. Skip for sightseeing.", 1.15]],
  visakhapatnam: [["RK Beach and Beach Road", "Sea-facing hotels", "Most people", "By the submarine museum.", 1.1], ["Dwaraka Nagar", "City hotels and lodges", "Value, transport", "Near the main bus stand.", 0.9], ["Araku valley", "Hill stays", "A night after Borra caves", "About 115 km out. Not your base on a short trip.", 1.0]],
  tirupati: [["Near the station and bus stand", "Lodges and hotels", "Short visits", "Buses up to Tirumala leave from here.", 1.0], ["Tirumala hill", "Temple trust rooms", "Early darshan", "Booked through the temple trust, TTD. Plan well ahead.", 0.8]],
  ooty: [["Charing Cross and town centre", "Hotels and lodges", "No car", "Near the Botanical Gardens.", 1.0], ["Fern Hill", "Heritage and resort stays", "A splurge", "A short drive from town.", 1.3], ["Coonoor", "Guesthouses and homestays", "Quiet, the toy train", "About 19 km away. Better with two or more nights.", 1.1]],
  kodaikanal: [["Near the lake", "Hotels", "Short trips", "Walk to Coaker's Walk and Bryant Park.", 1.15], ["Anna Salai and bus stand", "Budget lodges and hostels", "Value", "A walk to the lake.", 0.85], ["Vattakanal", "Backpacker homestays", "Friends, walkers", "Around 5 km out, near Dolphin's Nose.", 0.9]],
  mahabalipuram: [["Othavadai Street", "Guesthouses and hostels", "Walkers, cafes", "Near the Shore Temple.", 0.9], ["East Coast Road", "Beach resorts", "Families, a splurge", "Needs a vehicle or auto.", 1.4]],
  madurai: [["Around Meenakshi Temple", "Lodges and hotels", "Most people", "Walk to the temple and the palace.", 1.0], ["Station area (Town Hall Road)", "Budget hotels", "Late trains", "A short walk to the temple.", 0.85]],
  rameswaram: [["Near the temple", "Lodges and hotels", "Most people", "Walk to the temple and Agnitheertham.", 1.0], ["Near the bus stand and station", "Budget lodges", "Late arrivals", "A short auto ride to the temple.", 0.9]],
  kanyakumari: [["Near the ferry jetty", "Lodges and hotels", "Sunrise and the rock", "Walk to the ferry and temple.", 1.0], ["Station side of town", "Quieter hotels", "Families", "A short walk to the shore.", 0.95]],
  coorg: [["Madikeri", "Town hotels and homestays", "No car", "Near Raja's Seat and Abbey Falls.", 0.9], ["Estate homestays around Madikeri", "Coffee estate homestays, often with meals", "Couples, families", "Needs your own vehicle.", 1.15], ["Kushalnagar", "Hotels and resorts", "Dubare and Bylakuppe", "About 30 km east of Madikeri.", 1.0]],
  chikmagalur: [["Chikmagalur town", "Hotels and lodges", "No car, value", "Base for jeeps to the peaks.", 0.9], ["Estate homestays on the Mullayanagiri road", "Coffee estate stays", "Couples, groups", "Needs a vehicle.", 1.3]],
  udupi: [["Near the Krishna Temple", "Lodges and hotels", "Temple visits", "Central.", 0.9], ["Malpe", "Beach stays and resorts", "Beach days", "About 6 km out, by the island ferry.", 1.2]],
  alappuzha: [["Town and beach side", "Homestays and hostels", "Value", "Near the pier and bus stand.", 0.85], ["Punnamada", "Lakeside resorts", "A splurge", "By the houseboat jetty.", 1.3], ["Marari", "Beach homestays and resorts", "Slow beach days", "About 11 km north. Skip on a one-night visit.", 1.25]],
  varkala: [["North Cliff", "Guesthouses, hostels, cliff cafes with rooms", "Most people", "Sea above the beach.", 1.1], ["South Cliff and Odayam", "Quieter homestays and resorts", "Couples", "A walk or auto to the busy stretch.", 1.1], ["Varkala town near the station", "Lodges", "Late trains", "About 3 km from the cliff.", 0.8]],
  portblair: [["Aberdeen Bazaar and town", "Hotels and guesthouses", "Arrival and departure nights", "Near Cellular Jail and the jetty.", 1.0], ["Havelock (Swaraj Dweep)", "Beach resorts and huts", "Radhanagar beach", "A ferry away. Worth it with two or more nights.", 1.3], ["Neil (Shaheed Dweep)", "Small beach stays", "Quiet", "A ferry away. Skip on a short trip.", 1.1]],
  ujjain: [["Old city around the Mahakal gates", "Dharamshalas, small hotels, guesthouses", "Darshan at dawn, walkers", "Walk to the temple and Mahakal Lok. The lanes are narrow and most doors are reached on foot.", 0.9], ["Freeganj and Dewas Road", "City hotels and lodges", "Families, anyone driving", "A short auto ride from the temple, with easier parking and wider roads.", 1.1], ["Near Ujjain Junction", "Budget lodges and hotels", "Late trains, one-night stops", "About 2km from the temple, and autos are easy to find at any hour.", 0.9]],
  ayodhya: [["Ram Path and the temple lanes", "Guesthouses, dharamshalas and small hotels", "Darshan at dawn, walkers", "The temple, Hanuman Garhi and Kanak Bhawan are all on foot from here. Rooms are plain and fill weeks ahead around festivals.", 0.9], ["Faizabad side and Civil Lines", "City hotels and guest houses", "Families, anyone driving", "About 6km from the temple, with parking, wider roads and the better restaurants.", 1.1], ["Near Ayodhya Dham Junction", "Budget lodges and newer hotels", "Late trains, one-night stops", "A 15 minute walk to the temple gate, and the easiest way in if you come by train.", 1.0]],
};

/* Fares and distances are worked out from published numbers, not hand-set rates.
   Road distance: the driving distance between the two places in km.
   Fuel: state petrol rates on 2 January 2027.
   Train: Indian Railways Mail/Express fare table in force from 26 December 2025. */
const FUEL_DATE = "2 January 2027";
const FUEL = {
  "Karnataka": 111.79, "Goa": 104.13, "Rajasthan": 112.31, "Uttar Pradesh": 101.67,
  "Uttarakhand": 102.16, "Kerala": 113.74, "Puducherry": 103.37, "West Bengal": 114.28,
  "Punjab": 105.56, "Himachal Pradesh": 108.64, "Jammu and Kashmir": 106.35, "Ladakh": 106.35,
  "Sikkim": 110.95, "Meghalaya": 101.92, "Odisha": 110.32, "Assam": 106.76, "Bihar": 115.06,
  "Madhya Pradesh": 115.85, "Maharashtra": 111.78, "Gujarat": 101.83, "Diu": 99.50,
  "Telangana": 117.06, "Andhra Pradesh": 117.73, "Tamil Nadu": 108.95, "Andaman and Nicobar": 88.66
};

const ROAD_IDS = ["hampi", "goa", "udaipur", "jaipur", "varanasi", "rishikesh", "kochi", "puducherry", "mysuru", "gokarna", "munnar", "darjeeling", "jodhpur", "jaisalmer", "pushkar", "agra", "lucknow", "amritsar", "shimla", "manali", "dharamshala", "leh", "srinagar", "haridwar", "nainital", "kolkata", "gangtok", "shillong", "puri", "kaziranga", "bodhgaya", "khajuraho", "mumbai", "aurangabad", "mahabaleshwar", "kutch", "diu", "hyderabad", "visakhapatnam", "tirupati", "ooty", "kodaikanal", "mahabalipuram", "madurai", "rameswaram", "kanyakumari", "coorg", "chikmagalur", "udupi", "alappuzha", "varkala", "portblair", "ujjain", "ayodhya"];
const ROAD_KM = [
  [0,339,603,1623,1847,1813,2270,507,337,143,485,430,2429,1867,2093,1828,1975,1887,2473,2400,2566,2539,2988,2802,2250,2211,1881,2484,2537,1477,2785,1997,1612,984,925,782,1773,1715,566,1012,259,296,413,326,419,551,640,255,237,403,557,664,4093,1358,1886],
  [338,0,353,1315,1539,1692,1962,722,611,394,306,775,2313,1559,1785,1520,1667,1740,2165,2091,2258,2231,2679,2494,1942,2002,1781,2385,2437,1377,2684,1794,1491,676,617,504,1465,1407,370,912,448,546,758,585,765,896,985,437,292,393,784,893,3993,1050,1690],
  [602,353,0,1224,1551,1759,1974,772,937,658,143,861,2446,1468,1695,1503,1679,1807,2177,2103,2270,2243,2691,2506,1954,2014,2140,2519,2796,1722,2991,1994,1558,538,635,377,1375,1317,683,1257,787,810,1021,926,1028,1160,1249,495,441,308,828,937,4352,1062,1827],
  [1626,1319,1235,0,393,1132,911,2010,1916,1682,1420,2064,1820,250,531,277,616,912,961,973,1140,1132,1561,1354,892,951,1803,1892,2293,1740,2364,1376,777,701,728,913,568,618,1234,1686,1753,1834,2046,1890,2053,2184,2273,1725,1580,1576,2072,2181,3967,388,1050],
  [1845,1538,1541,393,0,834,535,2229,2094,1901,1658,2283,1476,328,610,142,239,572,653,580,747,720,1168,983,515,574,1505,1548,1950,1678,2021,1078,624,1140,955,1268,848,1012,1357,1727,1884,2054,2265,2042,2272,2403,2493,1945,1799,1813,2292,2401,3642,486,703],
  [1814,1618,1755,1135,832,0,829,2294,1977,1967,1827,2243,708,1160,1442,974,593,297,1183,1103,1266,1239,1687,1522,814,715,676,780,1181,910,1252,249,400,1508,1176,1529,1680,1695,1225,1082,1773,2119,2225,1869,2232,2356,2453,2012,1889,1982,2357,2466,2840,988,209],
  [2266,1959,1962,911,535,825,0,2650,2514,2322,2079,2704,1428,794,985,677,396,524,449,303,466,439,887,759,20,253,1496,1500,1901,1730,1972,1069,771,1561,1376,1689,1371,1535,1741,1919,2305,2474,2686,2384,2693,2824,2914,2366,2220,2234,2712,2822,3593,907,660],
  [474,724,772,2007,2232,2294,2654,0,559,331,640,132,2805,2251,2478,2212,2359,2368,2857,2784,2951,2924,3372,3186,2635,2694,2257,2860,2913,1853,3161,2373,2093,1368,1309,1166,2157,2100,1047,1388,636,273,234,635,281,494,307,355,518,465,56,164,4469,1742,2367],
  [333,618,937,1919,2065,1980,2488,557,0,453,820,481,2377,2163,2390,2046,2079,2054,2691,2618,2785,2758,3206,3020,2469,2377,1828,2431,2485,1424,2732,1945,1779,1280,1230,1116,2069,2011,757,959,225,435,385,95,325,420,623,564,571,737,608,592,4040,1571,2049],
  [146,396,659,1679,1904,1966,2326,331,455,0,480,327,2570,1923,2150,1884,2031,2040,2529,2456,2623,2596,3044,2858,2307,2366,2022,2625,2679,1618,2926,2143,1765,1040,981,838,1829,1772,719,1153,401,156,329,467,360,541,581,118,187,305,394,503,4234,1414,2039],
  [489,306,142,1420,1661,1823,2084,639,824,480,0,728,2511,1664,1891,1642,1789,1872,2287,2214,2381,2354,2802,2616,2065,2124,2073,2583,2729,1669,2977,2058,1623,676,749,504,1570,1513,652,1204,685,635,753,813,916,1047,1137,363,308,176,695,804,4285,1172,1899],
  [432,777,866,2061,2285,2241,2708,133,483,327,735,0,2729,2305,2531,2266,2413,2315,2911,2837,3004,2977,3425,3240,2688,2639,2181,2783,2837,1777,3085,2297,2041,1422,1363,1219,2211,2153,995,1312,559,254,103,559,193,367,358,450,514,560,155,244,4393,1796,2315],
  [2374,2312,2442,1820,1473,706,1430,2822,2390,2518,2514,2746,0,1801,2084,1616,1235,907,1793,1713,1875,1848,2297,2132,1415,1278,629,99,580,1042,651,588,1088,2196,1864,2217,2322,2380,1937,1430,2186,2670,2712,2282,2674,2778,2931,2646,2538,2669,2872,2954,2272,1694,769],
  [1872,1564,1481,249,328,1161,798,2255,2161,1928,1666,2309,1803,0,285,210,566,899,715,819,968,886,1389,1108,778,901,1832,1875,2277,1939,2348,1405,869,947,979,1159,563,796,1485,1885,1999,2080,2291,2135,2298,2430,2519,1971,1826,1821,2318,2427,3969,616,1031],
  [2098,1791,1707,530,610,1443,986,2482,2388,2154,1893,2536,2085,281,0,492,848,1181,826,964,1079,997,1500,1218,966,1059,2114,2157,2559,2221,2629,1687,1151,1173,1231,1386,754,1022,1798,2167,2225,2306,2518,2362,2525,2656,2745,2198,2052,2048,2544,2654,4251,898,1313],
  [1799,1492,1514,277,141,974,675,2183,2074,1856,1612,2237,1616,211,493,0,379,712,732,720,887,902,1308,1124,655,715,1645,1688,2090,1791,2161,1218,720,980,909,1192,732,896,1338,1737,1865,2008,2219,2023,2226,2357,2447,1899,1754,1767,2246,2355,3782,467,845],
  [1971,1664,1667,616,238,593,392,2355,2065,2027,1784,2409,1235,566,849,381,0,331,661,571,729,702,1150,990,373,358,1264,1308,1709,1498,1780,837,411,1266,1081,1394,1087,1240,1314,1514,1862,2179,2391,1957,2398,2529,2619,2071,1925,1939,2417,2527,3401,612,465],
  [1887,1690,1827,911,571,293,523,2367,2049,2040,1899,2316,906,899,1182,713,333,0,891,811,973,946,1394,1230,508,391,961,978,1379,1196,1450,552,328,1440,1209,1558,1419,1471,1298,1376,1846,2192,2298,1941,2305,2429,2526,2085,1961,2055,2430,2539,3071,812,137],
  [2466,2158,2161,958,639,1181,450,2849,2714,2522,2279,2903,1792,708,823,730,659,888,0,335,395,200,817,399,428,666,1852,1865,2266,2086,2337,1425,1068,1629,1576,1841,1210,1478,1978,2171,2505,2674,2886,2663,2893,3024,3113,2565,2420,2434,2912,3021,3958,1107,1023],
  [2393,2085,2088,963,570,1097,299,2776,2641,2449,2206,2830,1708,814,958,713,563,803,331,0,235,315,656,647,311,541,1767,1780,2181,2002,2252,1340,1006,1688,1503,1816,1344,1662,1905,2075,2432,2601,2812,2590,2819,2951,3040,2492,2347,2361,2839,2948,3873,1034,942],
  [2548,2241,2244,1119,726,1252,455,2932,2797,2604,2361,2986,1863,963,1079,868,719,959,393,233,0,229,421,694,466,697,1923,1936,2337,2157,2408,1496,1162,1843,1658,1971,1465,1733,2060,2231,2587,2757,2968,2745,2975,3106,3196,2648,2502,2516,2995,3104,4029,1189,1105],
  [2534,2227,2230,1121,712,1234,437,2918,2783,2591,2347,2972,1845,871,986,892,705,941,201,233,230,0,652,388,448,679,1905,1917,2319,2139,2390,1478,1148,1792,1644,1957,1373,1641,2046,2217,2573,2743,2954,2731,2961,3092,3182,2634,2489,2502,2981,3090,4011,1175,1078],
  [2969,2661,2664,1539,1146,1673,876,3352,3217,3025,2782,3406,2284,1384,1499,1289,1139,1380,813,654,421,649,0,416,887,1118,2343,2356,2758,2578,2828,1916,1582,2264,2079,2392,1885,2154,2481,2651,3008,3177,3388,3166,3395,3527,3616,3068,2923,2937,3415,3524,4450,1610,1526],
  [2921,2614,2617,1477,1100,1642,881,3305,3170,2978,2734,3359,2253,1227,1342,1248,1115,1349,534,772,773,521,417,0,892,1127,2312,2325,2726,2547,2797,1885,1524,2148,2032,2345,1729,1997,2434,2627,2961,3130,3341,3119,3348,3480,3569,3021,2876,2890,3368,3477,4418,1563,1361],
  [2246,1939,1942,892,515,808,22,2630,2495,2303,2059,2684,1411,774,966,657,376,506,428,315,477,450,898,770,0,235,1478,1483,1884,1713,1955,1052,754,1542,1356,1669,1351,1515,1724,1902,2286,2455,2666,2367,2673,2804,2894,2346,2201,2214,2693,2802,3576,887,645],
  [2213,1989,1992,941,565,713,253,2680,2376,2352,2109,2642,1277,869,1060,707,358,393,666,532,695,668,1116,1004,238,0,1383,1349,1751,1618,1822,956,655,1591,1406,1719,1413,1565,1624,1803,2172,2504,2624,2268,2631,2755,2852,2396,2250,2264,2742,2852,3443,937,507],
  [1825,1782,2132,1827,1523,698,1521,2273,1841,1969,2074,2197,636,1851,2134,1666,1285,989,1875,1795,1957,1930,2379,2214,1506,1407,0,690,662,493,910,495,1084,1886,1554,1907,2371,2281,1430,881,1637,2121,2163,1733,2126,2229,2382,2097,1989,2100,2324,2405,2218,1600,878],
  [2430,2386,2515,1893,1546,779,1503,2877,2445,2574,2587,2801,99,1874,2156,1688,1307,979,1866,1785,1948,1921,2369,2204,1487,1350,684,0,614,1097,685,643,1160,2268,1936,2289,2394,2453,2009,1485,2241,2726,2767,2337,2730,2833,2986,2701,2594,2705,2928,3010,2306,1766,841],
  [2482,2439,2789,2294,1947,1180,1904,2930,2498,2626,2731,2853,578,2275,2557,2089,1709,1381,2267,2186,2349,2322,2770,2606,1889,1751,663,614,0,1150,255,1031,1561,2543,2211,2563,2795,2854,2087,1538,2294,2778,2820,2390,2782,2885,3038,2754,2646,2757,2980,3062,1785,2168,1243],
  [1426,1382,1719,1745,1762,937,1760,1873,1441,1570,1675,1797,1043,1942,2224,1792,1524,1228,2114,2034,2197,2170,2618,2453,1745,1646,495,1097,1151,0,1398,708,1123,1649,1317,1627,2064,2044,1030,481,1237,1722,1764,1333,1726,1829,1982,1697,1590,1701,1924,2006,2706,1363,1112],
  [2729,2686,2987,2365,2018,1251,1975,3177,2745,2873,2978,3101,649,2346,2628,2160,1780,1452,2338,2258,2420,2393,2841,2677,1960,1822,910,685,255,1397,0,1102,1632,2741,2408,2761,2866,2925,2334,1785,2541,3025,3067,2637,3030,3133,3286,3001,2893,3004,3228,3309,1693,2239,1313],
  [1945,1789,1988,1377,1073,248,1071,2380,1948,2138,2060,2303,581,1401,1684,1216,835,552,1425,1345,1507,1480,1929,1764,1056,956,472,644,1031,733,1102,0,634,1742,1410,1762,1921,1937,1414,1121,1744,2290,2270,1840,2232,2335,2488,2183,2060,2161,2430,2512,2636,1229,436],
  [1613,1416,1553,777,624,399,786,2093,1775,1765,1625,2042,1086,871,1153,721,446,329,1109,1059,1178,1151,1599,1438,770,653,1061,1159,1560,1120,1631,634,0,1200,975,1328,1341,1338,1024,1189,1571,1917,2024,1667,2031,2155,2251,1810,1687,1780,2155,2265,3225,616,370],
  [982,675,542,699,1140,1511,1563,1366,1272,1039,680,1420,2198,943,1170,978,1267,1440,1630,1692,1859,1832,2280,2022,1543,1603,1892,2270,2548,1651,2743,1746,1200,0,330,220,850,792,703,1275,1109,1191,1402,1246,1409,1541,1630,1082,937,844,1429,1538,4104,638,1581],
  [922,614,625,738,957,1185,1380,1305,1211,978,747,1359,1872,988,1269,938,1085,1210,1583,1509,1676,1649,2097,1912,1360,1420,1566,1944,2222,1325,2417,1420,970,333,0,353,949,891,538,1069,1025,1130,1341,1183,1348,1480,1569,1021,876,902,1368,1477,3778,468,1249],
  [781,504,368,904,1344,1525,1767,1165,1101,838,504,1219,2213,1148,1374,1182,1472,1546,1834,1896,2063,2036,2484,2226,1747,1807,1906,2285,2562,1619,2757,1760,1306,217,343,0,1054,996,582,1154,938,990,1201,1075,1208,1339,1429,819,655,659,1228,1337,4118,771,1601],
  [1792,1485,1401,568,847,1692,1371,2176,2082,1848,1587,2230,2322,560,753,731,1085,1418,1213,1351,1466,1383,1887,1605,1351,1421,2363,2395,2796,2114,2867,1936,1338,867,930,1080,0,481,1492,2002,1919,2000,2212,2056,2219,2350,2440,1892,1746,1742,2238,2348,4488,795,1551],
  [1720,1413,1329,619,1014,1697,1540,2104,2010,1776,1515,2158,2385,796,1022,898,1245,1477,1482,1670,1735,1653,2156,1875,1520,1580,2283,2457,2859,2042,2930,1899,1343,795,858,1008,451,0,1420,1930,1847,1928,2140,1984,2147,2278,2367,1820,1674,1670,2166,2276,4495,723,1610],
  [566,370,675,1228,1335,1224,1758,1046,760,719,652,995,1931,1479,1795,1316,1324,1298,1961,1887,2054,2027,2475,2289,1738,1622,1430,2003,2086,1026,2333,1412,1024,706,532,580,1475,1417,0,561,551,871,977,680,984,1109,1205,764,641,742,1109,1218,3642,840,1298],
  [958,914,1251,1646,1714,1087,1920,1405,973,1101,1206,1329,1432,1842,2124,1693,1501,1364,2160,2069,2228,2201,2649,2489,1905,1788,884,1486,1540,480,1788,1098,1176,1286,1067,1159,2015,1958,562,0,769,1253,1295,865,1258,1361,1514,1229,1121,1232,1456,1537,3096,1264,1337],
  [241,445,785,1746,1860,1777,2283,641,226,385,680,564,2174,1991,2217,1841,1877,1851,2486,2412,2579,2552,3000,2815,2263,2175,1626,2228,2282,1222,2530,1742,1577,1108,1025,936,1897,1839,551,757,0,537,531,175,501,604,749,496,467,647,691,773,3838,1366,1845],
  [299,548,812,1832,2056,2119,2479,279,438,156,636,248,2723,2076,2302,2037,2184,2193,2682,2609,2775,2748,3197,3011,2459,2519,2175,2778,2831,1771,3079,2296,1918,1193,1134,991,1982,1924,872,1306,553,0,256,514,288,469,509,274,343,461,330,439,4387,1567,2191],
  [413,757,1021,2041,2265,2222,2688,235,388,329,904,103,2696,2285,2512,2246,2393,2296,2891,2818,2985,2958,3406,3220,2669,2619,2148,2750,2804,1743,3051,2264,2021,1402,1343,1200,2191,2133,975,1278,526,256,0,470,126,298,337,447,516,587,267,305,4359,1776,2298],
  [324,588,907,1889,2018,1872,2403,651,96,468,790,575,2269,2134,2360,1998,1972,1946,2643,2570,2737,2710,3158,2972,2387,2270,1721,2323,2377,1317,2625,1837,1671,1251,1183,1079,2040,1982,683,852,174,529,479,0,419,522,662,579,562,728,701,685,3933,1523,1941],
  [421,765,1029,2049,2273,2230,2696,282,327,361,912,193,2670,2293,2520,2254,2401,2304,2899,2826,2993,2966,3414,3228,2677,2627,2122,2725,2778,1718,3026,2238,2029,1410,1351,1208,2199,2141,983,1253,500,289,126,409,0,173,240,479,548,667,279,264,4334,1784,2305],
  [553,897,1161,2181,2405,2354,2828,466,425,541,1044,367,2774,2425,2652,2386,2533,2428,3031,2958,3125,3098,3546,3360,2809,2752,2226,2828,2882,1822,3130,2342,2154,1542,1483,1340,2331,2273,1107,1357,604,469,334,513,173,0,300,659,795,847,411,361,4438,1916,2429],
  [641,985,1249,2269,2493,2450,2916,293,628,581,1132,355,2913,2513,2740,2474,2621,2524,3119,3046,3213,3186,3634,3448,2897,2847,2365,2968,3022,1961,3269,2481,2249,1630,1571,1428,2419,2361,1203,1496,744,509,336,693,267,300,0,699,768,759,238,133,4577,2004,2525],
  [258,441,495,1724,1949,2011,2371,356,566,118,363,446,2649,1968,2195,1929,2076,2085,2574,2501,2668,2641,3089,2903,2352,2411,2101,2704,2758,1697,3005,2188,1811,1085,1026,819,1875,1817,764,1232,512,274,447,578,479,659,699,0,148,189,413,522,4313,1459,2084],
  [237,293,440,1576,1801,1888,2223,509,572,178,308,505,2542,1820,2047,1781,1928,1962,2426,2353,2520,2493,2941,2755,2204,2263,1994,2596,2650,1590,2898,2065,1687,937,878,659,1727,1669,641,1125,467,334,506,561,538,795,759,157,0,166,572,681,4206,1312,1961],
  [416,344,307,1575,1817,1978,2239,465,751,306,176,554,2666,1820,2046,1797,1944,2027,2442,2369,2536,2509,2957,2771,2220,2279,2098,2700,2754,1694,3002,2166,1778,841,904,659,1726,1668,742,1229,637,461,579,740,666,846,767,189,167,0,521,630,4310,1327,2054],
  [558,786,828,2070,2294,2357,2717,56,610,394,696,155,2856,2314,2541,2275,2422,2431,2920,2847,3013,2986,3435,3249,2697,2757,2308,2910,2964,1904,3212,2424,2156,1431,1372,1229,2220,2162,1110,1439,686,329,265,686,279,439,251,412,581,522,0,109,4520,1805,2429],
  [664,895,937,2179,2403,2466,2826,164,593,503,805,244,2937,2423,2649,2384,2531,2540,3029,2956,3122,3095,3544,3358,2806,2866,2389,2991,3045,1984,3292,2505,2265,1540,1481,1338,2329,2271,1219,1519,767,438,304,675,264,388,131,521,690,631,109,0,4600,1914,2538],
  [4038,3994,4345,3987,3640,2873,3597,4485,4053,4182,4287,4409,2271,3968,4250,3782,3402,3073,3960,3879,4042,4015,4463,4298,3581,3444,2219,2307,1785,2705,1692,2658,3254,4098,3766,4119,4488,4493,3642,3093,3850,4334,4376,3945,4338,4441,4594,4309,4202,4313,4536,4618,0,3812,2935],
  [1358,1051,1054,390,487,985,909,1742,1602,1415,1171,1796,1693,617,899,467,614,812,1112,1039,1206,1179,1627,1441,890,949,1602,1766,2167,1361,2238,1229,616,637,468,781,778,720,865,1307,1392,1567,1778,1550,1785,1916,2006,1458,1313,1326,1805,1914,3820,0,951],
  [1886,1690,1827,1050,703,209,660,2367,2049,2039,1899,2315,769,1031,1313,845,465,137,1023,942,1105,1078,1526,1361,645,507,878,841,1243,1112,1313,436,370,1581,1249,1601,1551,1610,1298,1337,1845,2191,2298,1941,2305,2429,2525,2084,1961,2054,2429,2538,2935,951,0]
];
const ROAD_MIN = [
  [0,255,462,1183,1336,1372,1635,439,276,119,372,415,1800,1353,1505,1359,1421,1409,1753,1719,1865,1865,2192,2072,1612,1682,1374,1831,1842,1077,2017,1459,1227,727,673,596,1356,1234,459,743,197,243,371,250,341,465,514,203,188,331,476,588,3223,1001,1404],
  [256,0,284,963,1116,1223,1415,616,486,295,234,658,1722,1133,1285,1139,1201,1260,1533,1499,1645,1645,1972,1852,1392,1486,1310,1760,1778,1012,1952,1330,1078,507,453,388,1136,1014,311,679,330,419,614,446,584,708,757,347,225,299,661,778,3159,781,1258],
  [467,285,0,920,1126,1273,1424,728,728,506,142,813,1793,1089,1242,1118,1211,1310,1543,1509,1654,1655,1981,1861,1401,1496,1554,1831,2022,1275,2166,1436,1128,419,471,313,1093,971,529,941,594,630,825,701,795,920,968,431,396,271,776,893,3403,791,1314],
  [1186,965,922,0,289,804,671,1546,1429,1225,1052,1588,1318,182,381,202,458,656,688,727,873,857,1200,1045,648,743,1286,1356,1635,1285,1691,977,565,515,568,680,476,440,945,1262,1273,1349,1544,1389,1514,1638,1687,1277,1155,1181,1591,1708,3108,294,752],
  [1329,1108,1118,287,0,598,385,1690,1562,1368,1199,1732,1080,245,443,111,172,417,473,439,585,585,912,794,362,457,1081,1118,1397,1247,1453,771,458,780,683,933,669,723,1008,1264,1384,1492,1687,1510,1657,1782,1830,1421,1298,1327,1735,1851,2877,336,514],
  [1363,1217,1273,803,593,0,593,1768,1479,1447,1318,1760,530,838,1036,705,421,213,818,744,895,896,1222,1134,570,524,489,568,847,671,903,180,297,1045,825,1111,1262,1196,920,937,1305,1571,1715,1401,1685,1779,1858,1502,1403,1447,1813,1930,2311,717,150],
  [1622,1401,1411,667,382,584,0,1983,1855,1661,1492,2025,1061,589,726,493,310,403,353,263,413,414,741,664,23,247,1067,1099,1378,1249,1434,757,573,1073,976,1226,1031,1062,1296,1405,1677,1785,1980,1777,1950,2075,2123,1714,1591,1620,2028,2144,2858,629,503],
  [443,616,736,1544,1697,1776,1996,0,484,327,617,140,2142,1714,1866,1719,1782,1813,2114,2080,2225,2226,2553,2433,1972,2067,1717,2174,2185,1419,2359,1801,1631,1088,1034,957,1717,1595,863,1086,540,300,289,535,295,464,295,366,475,470,54,171,3566,1362,1810],
  [275,496,726,1438,1561,1491,1860,477,0,376,636,453,1785,1607,1760,1584,1589,1528,1979,1944,2090,2090,2417,2297,1837,1802,1359,1816,1827,1062,2001,1444,1346,982,924,860,1611,1488,591,728,196,375,379,95,281,346,461,460,452,595,514,547,3208,1230,1520],
  [121,294,501,1223,1375,1454,1674,327,377,0,401,377,1914,1392,1544,1398,1460,1491,1793,1758,1904,1904,2231,2111,1651,1746,1488,1946,1957,1191,2131,1560,1309,766,713,636,1395,1273,541,858,312,130,349,364,347,501,520,89,151,253,372,489,3338,1040,1488],
  [376,233,139,1054,1207,1317,1506,607,636,397,0,692,1838,1223,1376,1229,1292,1354,1624,1590,1735,1736,2063,1943,1482,1577,1521,1875,1990,1224,2164,1481,1172,553,547,399,1227,1104,519,891,522,525,732,610,703,828,876,310,275,149,655,771,3371,872,1359],
  [419,660,825,1588,1741,1770,2040,140,451,377,706,0,2109,1757,1910,1763,1826,1807,2158,2124,2269,2270,2597,2477,2016,2081,1683,2140,2152,1386,2326,1768,1625,1132,1078,1001,1761,1639,857,1052,506,299,151,501,214,385,363,454,525,558,167,253,3533,1406,1801],
  [1777,1727,1790,1313,1075,525,1064,2130,1768,1894,1836,2106,0,1319,1517,1186,903,661,1296,1223,1373,1374,1701,1613,1041,963,496,84,421,789,478,442,814,1562,1342,1628,1744,1706,1436,1065,1594,2018,2048,1690,1998,2080,2179,1971,1873,1964,2167,2254,1902,1239,568],
  [1354,1133,1091,181,246,844,606,1715,1598,1394,1221,1757,1326,0,210,153,417,663,514,606,738,684,1065,872,583,702,1326,1364,1643,1415,1699,1017,643,684,747,849,456,569,1123,1392,1442,1518,1713,1557,1682,1807,1855,1446,1323,1349,1760,1876,3123,459,758],
  [1509,1288,1246,380,444,1041,740,1870,1753,1548,1375,1912,1523,207,0,351,614,860,587,710,811,757,1138,944,717,838,1524,1561,1840,1612,1896,1214,840,839,912,1004,587,724,1305,1590,1597,1673,1867,1712,1837,1962,2010,1601,1478,1504,1915,2031,3320,656,956],
  [1361,1140,1121,202,112,709,496,1722,1595,1400,1231,1764,1191,155,352,0,282,528,525,550,696,694,1023,882,473,567,1192,1229,1508,1325,1564,882,553,714,715,878,585,638,1041,1302,1417,1524,1719,1543,1689,1814,1862,1453,1330,1360,1767,1883,2988,369,625],
  [1414,1193,1203,458,172,428,321,1774,1571,1453,1283,1817,910,417,615,284,0,246,463,418,565,565,892,781,298,319,910,947,1226,1092,1283,601,324,865,768,1017,842,854,1011,1130,1397,1577,1772,1493,1742,1867,1915,1505,1383,1412,1819,1936,2707,421,341],
  [1399,1253,1309,655,417,212,409,1805,1515,1483,1355,1796,666,662,860,529,245,0,639,565,716,716,1043,955,386,321,695,704,983,878,1039,386,233,1034,856,1140,1086,1048,956,1054,1342,1607,1752,1438,1721,1815,1895,1538,1439,1483,1850,1966,2463,592,100],
  [1746,1525,1535,686,471,819,356,2106,1979,1785,1615,2149,1302,511,588,521,465,639,0,257,321,210,649,388,343,566,1301,1340,1619,1483,1675,992,784,1148,1100,1313,896,1033,1425,1590,1801,1909,2104,1927,2074,2199,2247,1837,1715,1744,2151,2268,3099,753,735],
  [1705,1484,1494,718,431,747,262,2066,1938,1744,1575,2108,1230,598,708,543,416,567,255,0,244,287,571,548,256,480,1229,1268,1547,1411,1603,920,732,1156,1059,1309,1015,1145,1384,1541,1760,1868,2063,1886,2033,2158,2206,1797,1674,1703,2111,2227,3027,712,662],
  [1862,1641,1651,874,588,903,419,2222,2095,1901,1731,2265,1387,743,820,699,572,723,317,246,0,291,328,607,413,637,1386,1424,1703,1568,1760,1077,889,1313,1216,1465,1128,1266,1540,1698,1917,2025,2220,2043,2190,2315,2363,1953,1831,1860,2267,2384,3184,869,812],
  [1868,1647,1656,853,594,910,425,2228,2101,1907,1737,2270,1393,678,755,687,578,730,206,294,288,0,615,393,419,643,1392,1431,1710,1574,1766,1083,894,1315,1221,1471,1063,1200,1546,1703,1923,2031,2226,2048,2195,2320,2368,1959,1836,1866,2273,2389,3190,875,813],
  [2189,1968,1978,1201,915,1230,746,2549,2422,2228,2058,2591,1714,1070,1147,1026,899,1050,644,573,327,617,0,337,739,964,1713,1751,2030,1895,2086,1403,1216,1640,1542,1792,1455,1592,1867,2024,2244,2352,2547,2370,2517,2641,2690,2280,2158,2187,2594,2711,3510,1196,1140],
  [2138,1917,1926,1116,866,1208,737,2498,2371,2177,2007,2540,1691,941,1018,951,856,1028,447,632,617,467,336,0,731,955,1690,1729,2008,1872,2064,1381,1176,1578,1491,1741,1326,1464,1816,1982,2193,2301,2496,2318,2465,2590,2638,2229,2106,2136,2543,2659,3488,1145,1051],
  [1601,1380,1389,645,360,565,27,1961,1834,1640,1470,2003,1042,567,704,471,288,384,340,255,405,406,733,656,0,228,1048,1080,1359,1230,1415,739,554,1051,954,1204,1010,1040,1277,1386,1656,1764,1959,1759,1928,2053,2101,1692,1569,1599,2006,2122,2839,608,480],
  [1676,1477,1487,742,457,527,256,2058,1792,1737,1567,2072,970,693,830,568,318,325,565,483,634,635,961,881,233,0,1009,1008,1287,1191,1343,700,509,1149,1052,1301,1126,1137,1232,1341,1618,1861,2028,1714,1998,2091,2171,1789,1667,1696,2103,2220,2767,705,402],
  [1355,1306,1548,1309,1099,512,1099,1708,1346,1472,1518,1684,497,1344,1542,1210,927,720,1324,1250,1401,1401,1728,1640,1076,1030,0,528,486,367,660,372,793,1320,1100,1386,1768,1638,1049,643,1172,1596,1626,1268,1576,1658,1757,1549,1451,1544,1745,1832,1867,1173,634],
  [1813,1764,1828,1351,1113,563,1102,2166,1804,1930,1873,2142,84,1357,1555,1224,940,699,1334,1261,1411,1412,1739,1650,1079,1001,532,0,439,825,496,478,852,1600,1380,1666,1782,1744,1473,1101,1630,2054,2084,1726,2034,2116,2215,2007,1910,2002,2203,2290,1920,1277,606],
  [1823,1774,2016,1630,1392,842,1381,2176,1814,1940,1987,2152,424,1636,1834,1503,1219,978,1613,1540,1690,1691,2018,1929,1358,1280,491,440,0,835,181,746,1131,1788,1568,1854,2061,2023,1517,1111,1640,2064,2094,1736,2044,2126,2225,2017,1920,2012,2213,2300,1548,1556,885],
  [1068,1019,1277,1284,1252,665,1252,1421,1058,1185,1231,1397,799,1412,1610,1313,1080,873,1477,1403,1554,1554,1881,1793,1229,1183,373,831,842,0,1016,526,843,1147,927,1192,1587,1465,762,355,884,1309,1339,980,1289,1371,1470,1261,1164,1257,1458,1545,2223,1001,816],
  [1997,1948,2163,1686,1448,898,1437,2350,1988,2114,2161,2327,480,1692,1890,1559,1275,1034,1669,1596,1746,1747,2074,1985,1414,1336,665,495,181,1009,0,802,1187,1935,1715,2001,2117,2079,1691,1285,1814,2238,2269,1910,2219,2300,2400,2191,2094,2187,2387,2474,1466,1612,941],
  [1458,1329,1435,976,766,179,766,1812,1450,1560,1481,1789,444,1011,1208,877,594,385,991,917,1068,1068,1395,1307,743,697,348,481,749,529,805,0,460,1207,987,1273,1435,1369,1038,805,1276,1684,1731,1372,1681,1763,1862,1614,1516,1590,1850,1937,2170,889,310],
  [1219,1073,1129,564,465,297,581,1624,1335,1303,1174,1616,818,640,838,541,326,233,786,732,883,884,1211,1105,558,507,770,855,1134,847,1191,461,0,869,681,966,1032,957,775,879,1161,1427,1571,1257,1541,1635,1714,1357,1259,1303,1669,1786,2592,456,290],
  [729,508,416,514,780,1065,1079,1090,973,768,551,1132,1586,684,836,712,865,1042,1147,1163,1309,1309,1636,1504,1056,1150,1346,1623,1814,1174,1958,1229,877,0,232,174,687,565,529,939,817,893,1087,932,1057,1182,1230,821,698,680,1135,1251,3195,478,1086],
  [677,456,471,567,692,844,991,1037,920,716,550,1079,1364,744,908,714,777,856,1109,1075,1220,1221,1548,1428,967,1062,1125,1402,1593,953,1737,1007,691,231,0,286,759,637,409,789,751,840,1035,877,1004,1129,1178,768,645,679,1082,1198,2974,357,866],
  [592,384,304,676,942,1129,1241,953,848,632,391,995,1649,846,998,874,1027,1140,1309,1325,1471,1471,1798,1666,1218,1312,1410,1687,1878,1192,2022,1292,975,175,288,0,849,727,449,859,692,756,951,808,920,1045,1093,669,542,520,998,1114,3259,608,1152],
  [1340,1119,1077,469,672,1263,1047,1700,1583,1379,1206,1743,1751,455,586,585,842,1088,897,1019,1120,1066,1448,1254,1024,1127,1746,1789,2068,1569,2124,1436,1024,669,744,834,0,384,1136,1516,1428,1503,1698,1543,1668,1793,1841,1431,1309,1335,1745,1862,3548,643,1183],
  [1236,1015,973,439,724,1199,1068,1596,1479,1275,1102,1639,1714,569,721,637,855,1051,1032,1153,1255,1201,1582,1389,1045,1140,1637,1751,2030,1465,2086,1359,960,566,640,730,387,0,1032,1412,1324,1399,1594,1439,1564,1689,1737,1327,1205,1231,1641,1758,3486,539,1145],
  [458,312,530,949,1011,929,1310,864,594,542,521,855,1430,1126,1303,1034,1027,966,1429,1394,1540,1540,1867,1747,1287,1240,1059,1468,1527,761,1701,1038,784,529,400,448,1154,1032,0,428,416,666,811,530,781,874,954,597,498,573,909,1025,2908,680,961],
  [737,688,946,1264,1270,936,1412,1090,728,854,901,1066,1082,1392,1590,1293,1133,1052,1592,1548,1695,1695,2022,1911,1389,1337,656,1114,1125,359,1299,809,878,941,783,861,1542,1420,431,0,554,978,1008,650,958,1040,1139,931,834,926,1127,1214,2506,980,1031],
  [201,332,595,1274,1387,1317,1686,545,196,318,522,521,1610,1444,1596,1410,1415,1354,1804,1770,1916,1916,2243,2123,1663,1628,1185,1642,1653,887,1827,1269,1172,818,750,699,1447,1325,417,554,0,442,463,144,415,496,594,402,358,496,582,669,3034,1056,1347],
  [246,419,626,1347,1500,1579,1799,283,376,130,528,296,2039,1517,1669,1523,1585,1616,1917,1883,2029,2029,2356,2236,1776,1870,1613,2070,2082,1316,2256,1685,1434,891,837,760,1520,1398,666,982,436,0,272,427,270,424,443,216,278,380,320,437,3463,1165,1612],
  [371,612,819,1541,1693,1722,1992,290,374,349,730,151,2053,1710,1862,1716,1778,1760,2111,2076,2222,2222,2549,2429,1969,2033,1627,2085,2096,1330,2270,1712,1578,1085,1031,954,1714,1591,810,996,450,271,0,435,157,327,318,436,498,594,306,350,3477,1359,1757],
  [251,453,701,1395,1512,1420,1805,541,96,368,611,517,1713,1565,1717,1534,1517,1457,1929,1895,2040,2041,2368,2248,1782,1730,1287,1744,1756,990,1930,1372,1275,939,874,820,1568,1446,537,656,143,440,443,0,346,428,536,452,428,571,578,611,3137,1180,1443],
  [342,584,791,1512,1665,1694,1963,296,280,348,701,214,2012,1681,1834,1687,1750,1731,2082,2048,2193,2194,2521,2401,1940,2004,1586,2043,2054,1288,2228,1671,1549,1056,1002,925,1685,1562,781,955,409,270,157,340,0,173,196,435,497,598,299,271,3435,1330,1726],
  [468,709,916,1637,1790,1782,2089,462,348,500,826,385,2095,1807,1959,1813,1875,1820,2207,2173,2319,2319,2646,2526,2066,2093,1669,2127,2138,1372,2312,1754,1637,1181,1127,1050,1810,1688,870,1038,492,422,327,423,173,0,253,587,642,750,408,361,3519,1455,1820],
  [529,771,978,1699,1852,1881,2150,294,462,535,888,363,2199,1868,2021,1874,1937,1918,2269,2235,2380,2381,2707,2587,2127,2191,1773,2230,2241,1476,2416,1858,1736,1243,1189,1112,1872,1749,968,1142,596,457,331,535,207,252,0,622,683,755,241,136,3622,1517,1899],
  [205,347,433,1275,1428,1507,1727,368,460,89,314,453,1986,1444,1597,1450,1513,1544,1845,1811,1956,1957,2284,2164,1703,1798,1561,2018,2029,1263,2203,1613,1362,819,765,672,1448,1326,594,930,395,217,436,448,434,588,607,0,132,166,416,533,3410,1093,1543],
  [190,227,396,1155,1308,1410,1607,472,450,147,277,522,1891,1325,1477,1330,1393,1447,1725,1691,1836,1837,2164,2044,1583,1678,1466,1923,1934,1168,2108,1516,1265,699,645,550,1328,1206,497,835,357,275,494,424,492,642,665,138,0,143,517,634,3315,973,1444],
  [330,301,273,1187,1340,1450,1639,462,591,253,154,548,1971,1356,1509,1362,1425,1487,1757,1723,1868,1869,2196,2076,1615,1710,1548,2005,2017,1251,2191,1591,1305,687,680,532,1360,1237,572,917,493,381,588,564,598,752,750,166,145,0,511,627,3398,1005,1488],
  [483,660,783,1588,1741,1819,2039,54,519,370,664,166,2177,1757,1910,1763,1826,1857,2158,2124,2269,2270,2597,2477,2016,2111,1751,2208,2219,1454,2393,1836,1675,1132,1078,1001,1761,1638,907,1120,574,342,305,569,299,410,241,413,519,516,0,118,3600,1406,1855],
  [591,772,895,1700,1853,1932,2152,167,546,483,776,252,2261,1869,2022,1875,1938,1969,2270,2236,2381,2382,2709,2589,2128,2223,1835,2292,2303,1538,2478,1920,1787,1244,1190,1113,1873,1751,1019,1204,658,454,349,606,271,363,136,525,631,628,114,0,3684,1518,1971],
  [3203,3154,3396,3110,2872,2322,2861,3556,3194,3320,3367,3533,1904,3116,3314,2983,2699,2458,3093,3020,3170,3171,3498,3409,2838,2760,1871,1919,1549,2215,1467,2192,2611,3168,2948,3234,3541,3487,2897,2491,3020,3444,3475,3116,3425,3507,3606,3397,3300,3393,3593,3681,0,3022,2365],
  [996,775,785,296,338,718,637,1357,1233,1035,866,1399,1245,460,658,361,423,593,756,721,867,867,1194,1074,614,708,1174,1283,1562,1002,1618,891,457,470,350,600,661,539,678,980,1055,1159,1354,1180,1324,1449,1497,1087,965,994,1402,1518,3022,0,689],
  [1404,1258,1314,752,514,150,503,1810,1520,1488,1359,1801,568,758,956,625,341,100,735,662,812,813,1140,1051,480,402,634,606,885,816,941,310,290,1086,866,1152,1183,1145,961,1031,1347,1612,1757,1443,1726,1820,1899,1543,1444,1488,1855,1971,2365,689,0]
];
const ROAD_VIA = {"hampi":["NH48","NH50"],"goa":["NH48","NH748AA"],"udaipur":["NH48","NH50","NH561A"],"jaipur":["NH48","NH50","NH561A"],"varanasi":["NH44","NH30"],"rishikesh":["NH50","NH561A","NH52"],"kochi":["NH44","NH544H","NH544"],"puducherry":["NH75","NE7","SH4"],"mysuru":["NH275"],"gokarna":["NH48","NH766E"],"munnar":["NH44","NH544H","SH87"],"darjeeling":["NH16"],"jodhpur":["NH48","NH50","NH561A"],"jaisalmer":["NH48","NH50","NH561A"],"pushkar":["NH48","NH50","NH561A"],"agra":["NH50","NH561A","NH52"],"lucknow":["NH44","NH34"],"amritsar":["NH50","NH561A","NH52"],"shimla":["NH50","NH561A","NE-4"],"manali":["NH50","NH561A","NE-4"],"dharamshala":["NH50","NH561A","NE-4"],"leh":["NH50","NE-4"],"srinagar":["NH50","NH561A","NE-4"],"haridwar":["NH50","NH561A","NH52"],"nainital":["NH44","NH34"],"kolkata":["NH16"],"gangtok":["NH16"],"shillong":["NH16"],"puri":["NH16"],"kaziranga":["NH16"],"bodhgaya":["NH16","NH30","NH326"],"khajuraho":["NH44"],"mumbai":["NH48","NH50","NH561A"],"aurangabad":["NH48","NH50","NH52"],"mahabaleshwar":["NH48"],"kutch":["NH48","NH50","NH561A"],"diu":["NH48","NH50","NH561A"],"hyderabad":["NH44","SH9"],"visakhapatnam":["NH16"],"tirupati":["NH75","NE7","NH42"],"ooty":["NH275","NH766","NH181"],"kodaikanal":["NH44","NH544H","NH381A"],"mahabalipuram":["NH75","NE7","NH132B"],"madurai":["NH44"],"rameswaram":["NH44","NH536","NH87"],"kanyakumari":["NH44"],"coorg":["NH275"],"chikmagalur":["NH48","NH73","SH-07"],"udupi":["NH48","NH73","SH27"],"alappuzha":["NH544H","NH544","NH66"],"varkala":["NH44"],"ujjain":["NH48","NH50","NH561A"],"ayodhya":["NH44","NH30"]};

if (typeof module !== "undefined") module.exports = { ORIGIN, DESTINATIONS, STAYS, FUEL, ROAD_IDS, ROAD_KM, ROAD_MIN, ROAD_VIA };

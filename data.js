/* Chalo trip planner - destination data.
   Places, food, stays, petrol rates and mapped road distances.
   Prices are indicative 2026-27 estimates in INR, not live rates. */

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
    id: "diu", name: "Diu", state: "Dadra and Nagar Haveli and Daman and Diu", code: "DIU",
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
  },
  {
    id: "mathura", name: "Mathura", state: "Uttar Pradesh", code: "MTH",
    lat: 27.4924, lon: 77.6737, tier: 1, air: false, airNote: "Agra, 60 km",
    blurb: "Krishna's birthplace: a working temple town with Vrindavan's lanes next door.",
    aka: ["vrindavan", "mathura vrindavan", "krishna janmabhoomi", "banke bihari", "braj", "gokul"],
    slow: { n: "Yamuna at Vishram Ghat", note: "Sit on the steps after the evening aarti. Boats, chai, nothing louder." },
    places: [
      { n: "Krishna Janmabhoomi", a: "Mathura, by the mosque", note: "The prison-cell shrine beside the Shahi Eidgah mosque. Free, with a security check and lockers for phones.", cost: 0, t: 0 },
      { n: "Dwarkadhish Temple", a: "Mathura, old town", note: "The town's richest temple, open early and again in the evening. Free.", cost: 0, t: 0 },
      { n: "Banke Bihari Temple", a: "Vrindavan", note: "The busiest temple in Braj. Go at the morning shringar and keep hold of your bag.", cost: 0, t: 1 },
      { n: "ISKCON Vrindavan", a: "Vrindavan, Raman Reti", note: "Calm courtyard, and a cheap prasad thali at lunchtime.", cost: 0, t: 1 },
      { n: "Prem Mandir", a: "Vrindavan, Chhatikara road", note: "White marble, lit after dark, fountain show in the evening. Free.", cost: 0, t: 2 },
      { n: "Vishram Ghat aarti", a: "Mathura, on the Yamuna", note: "Evening lamps on the river. Free, and the calmest hour in town.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Kachori-jalebi", w: "Morning stalls near Holi Gate", price: 40, veg: true },
      { n: "Mathura peda", w: "Brijwasi and the sweet shops at Holi Gate", price: 30, veg: true },
      { n: "Thandai", w: "Vrindavan lanes, all day", price: 40, veg: true },
      { n: "Bedai with aloo", w: "Breakfast carts in the old town", price: 50, veg: true }
    ],
    tips: [
      "Mathura and Vrindavan are 12km apart. Sleep in one and auto between them rather than moving hotels.",
      "Banke Bihari has no fixed darshan window: the curtain closes and opens all morning, so go early and be patient.",
      "Holi and Janmashtami turn the whole of Braj into a crush. Book weeks ahead, or pick another week."
    ]
  },
  {
    id: "prayagraj", name: "Prayagraj", state: "Uttar Pradesh", code: "IXD",
    lat: 25.4358, lon: 81.8463, tier: 1,
    blurb: "The Sangam, a fort on the river, and the city that hosts the Kumbh.",
    aka: ["allahabad", "sangam", "triveni", "kumbh", "prayag", "sangam city"],
    slow: { n: "Boat at the Sangam", note: "An hour where the Ganga and Yamuna meet. Fix the fare before you sit down." },
    places: [
      { n: "Triveni Sangam boat", a: "Saraswati Ghat", note: "The confluence, reached by boat. Agree the price first; the ride is the point.", cost: 200, t: 0 },
      { n: "Khusro Bagh", a: "Near the junction", note: "Mughal tombs in a walled garden. Free, and empty in the morning.", cost: 0, t: 0 },
      { n: "Allahabad Fort and Akshayavat", a: "By the Sangam", note: "Akbar's fort. The Patalpuri temple inside is army-run and opens on and off.", cost: 0, t: 1 },
      { n: "Anand Bhavan", a: "Civil Lines", note: "Nehru's family home, now a museum with Jawahar Planetarium next door. Closed Mondays.", cost: 50, t: 1 },
      { n: "All Saints' Cathedral", a: "Civil Lines", note: "Brick Gothic, still in use, and cool inside at midday.", cost: 0, t: 1 },
      { n: "Saraswati Ghat aarti", a: "On the Yamuna", note: "Evening lamps on the water, far quieter than Varanasi's.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Kachori-sabzi", w: "Breakfast stalls in the old city", price: 40, veg: true },
      { n: "Neta ji ki chaat", w: "Civil Lines", price: 60, veg: true },
      { n: "Loknath lassi", w: "Loknath, near the crossing", price: 40, veg: true },
      { n: "Amrood (guava)", w: "Winter carts, everywhere", price: 30, veg: true }
    ],
    tips: [
      "Sangam boats are cheapest at dawn, and the fare is negotiable before you board, not after.",
      "Kumbh years double every room rate in the city. Check the calendar before you plan around it.",
      "The fort's inner temple is controlled by the army and shuts without notice; go early if it is the reason you came."
    ]
  },
  {
    id: "kushinagar", name: "Kushinagar", state: "Uttar Pradesh", code: "KSN",
    lat: 26.7412, lon: 83.8889, tier: 1, air: false, airNote: "Gorakhpur, 50 km",
    blurb: "Where the Buddha died: a reclining statue, a brick stupa, and monasteries from half of Asia.",
    aka: ["kushinara", "parinirvana", "kushinagar", "buddha death place", "mahaparinirvana"],
    slow: { n: "Evening chanting", note: "Sit at the back of any monastery hall. Nobody will move you on." },
    places: [
      { n: "Mahaparinirvana Temple", a: "Kushinagar", note: "The long reclining Buddha in a small stone hall. Shoes off, and it is busiest at dawn.", cost: 25, t: 0 },
      { n: "Ramabhar Stupa", a: "1.5km away", note: "The brick mound where the cremation is said to have happened. Free, and best at sunrise.", cost: 25, t: 0 },
      { n: "Matha Kuar Shrine", a: "Kushinagar", note: "A small shrine with a seated Buddha in blue stone. Free.", cost: 0, t: 1 },
      { n: "The monastery row", a: "Around the temple", note: "Thai, Burmese, Tibetan, Chinese and Japanese monasteries, all within a kilometre. Walk it.", cost: 0, t: 1 },
      { n: "Kushinagar Museum", a: "Near the stupa", note: "Local finds and sculpture. Small, and closed on some weekdays.", cost: 10, t: 1 },
      { n: "Thai temple grounds at dusk", a: "Monastery row", note: "Gardens and chanting as the light goes.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Thali at a monastery guesthouse", w: "Monastery row", price: 80, veg: true },
      { n: "Kachori", w: "Kushinagar town", price: 30, veg: true },
      { n: "Chai and samosa", w: "Stalls by the temple gate", price: 20, veg: true },
      { n: "Veg thali", w: "Town restaurants", price: 120, veg: true }
    ],
    tips: [
      "The temple and the stupa are 1.5km apart and a cycle rickshaw does the loop for about 100 rupees.",
      "Several monasteries take guests for a donation, but ask a day ahead and keep the rules they give you.",
      "Gorakhpur, 50km away, is the rail and air base for Kushinagar."
    ]
  },
  {
    id: "mussoorie", name: "Mussoorie", state: "Uttarakhand", code: "MSU",
    lat: 30.4598, lon: 78.0644, tier: 2, air: false, airNote: "Dehradun, 35 km",
    blurb: "A Mall Road ridge, a waterfall below it, and the Doon valley spread out under both.",
    aka: ["mussoorie", "landour", "mall road", "queen of hills", "kempty falls", "dehradun hills"],
    slow: { n: "Camel's Back Road at dusk", note: "The flat walk along the ridge with the valley on one side. Free." },
    places: [
      { n: "Gun Hill", a: "Above the Mall", note: "Ropeway up, or a steep walk. The whole Doon valley on a clear day.", cost: 50, t: 0 },
      { n: "Kempty Falls", a: "15km from town", note: "Touristy and loud by noon. Go before nine, and take the lower pool.", cost: 40, t: 0 },
      { n: "Landour and Chaar Dukan", a: "3km above the Mall", note: "Ruskin Bond's hill. A bakery, a church and almost no traffic.", cost: 0, t: 1 },
      { n: "George Everest House", a: "Hathi Paon, 6km", note: "The ruined house of the surveyor of Everest. Views and nothing else.", cost: 0, t: 1 },
      { n: "Company Garden", a: "Mall Road end", note: "Small, shaded, and a shortcut back to the Mall.", cost: 30, t: 1 },
      { n: "Mall Road", a: "The Ridge", note: "Cars are barred, so it is a walk. Crowded on weekends.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Bun omelette", w: "Chaar Dukan, Landour", price: 60, veg: false },
      { n: "Maggi at a Mall Road cafe", w: "Mall Road", price: 80, veg: true },
      { n: "Pakoras with chai", w: "Anywhere on the Mall", price: 50, veg: true },
      { n: "Garhwali thali", w: "Small restaurants off the Mall", price: 180, veg: true }
    ],
    tips: [
      "Cars are not allowed on the Mall. Park at Picture Palace or Library and walk.",
      "Landour is the quiet half: three kilometres up, cooler, and a different town.",
      "Weekend rooms cost nearly double; Sunday to Thursday is the better deal."
    ]
  },
  {
    id: "kedarnath", name: "Kedarnath", state: "Uttarakhand", code: "KDR",
    lat: 30.7346, lon: 79.0669, tier: 2, air: false, airNote: "Dehradun, 250 km", rail: false, railNote: "Rishikesh, 210 km",
    blurb: "The hardest of the four dhams to reach: a 16km climb to a stone temple under snow.",
    aka: ["kedar", "kedarnath temple", "chardham", "jyotirlinga", "gaurikund"],
    slow: { n: "Sit by the Mandakini", note: "The river runs cold and loud past the temple. Ten minutes there resets everything." },
    places: [
      { n: "Kedarnath Temple", a: "Kedarnath", note: "The stone jyotirlinga, rebuilt after the 2013 flood. Opens around dawn and closes for the afternoon.", cost: 0, t: 0 },
      { n: "The climb from Gaurikund", a: "16km", note: "On foot, on a pony, or by helicopter. The trek is the day.", cost: 0, t: 0 },
      { n: "Shankaracharya Samadhi", a: "Behind the temple", note: "The tomb of the philosopher who set up the four dhams. Free.", cost: 0, t: 1 },
      { n: "Bhairavnath Temple", a: "Above the village", note: "Said to guard the valley. A short, steep walk and a wide view.", cost: 0, t: 1 },
      { n: "Gandhi Sarovar (Chorabari Tal)", a: "3km up", note: "A glacial lake where Gandhi's ashes were immersed. A rough path, and only in good weather.", cost: 0, t: 2 },
      { n: "Evening aarti", a: "Kedarnath temple", note: "Lamps and chanting with the mountain behind. Free, and cold.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Maggi and rajma chawal", w: "Tent stalls near the temple", price: 100, veg: true },
      { n: "Aloo puri", w: "Dhabas on the climb", price: 80, veg: true },
      { n: "Khichdi at a dharamshala", w: "Kedarnath village", price: 60, veg: true },
      { n: "Tea", w: "Every 500 metres on the path", price: 20, veg: true }
    ],
    tips: [
      "The temple opens around late April and closes in November after Diwali. The dates shift each year, so check them before booking anything.",
      "There is no road. It is 16km on foot from Gaurikund, or a pony or helicopter, and altitude is what makes it hard rather than distance.",
      "Rooms near the temple are basic and very cold, power is rationed, and there is no mobile signal in the valley. Carry cash."
    ]
  },
  {
    id: "badrinath", name: "Badrinath", state: "Uttarakhand", code: "BDN",
    lat: 30.7433, lon: 79.4938, tier: 2, air: false, airNote: "Dehradun, 320 km", rail: false, railNote: "Rishikesh, 295 km",
    blurb: "Vishnu's dham above the Alaknanda, with the hot springs at the temple door.",
    aka: ["badri", "badrinath temple", "chardham", "tapt kund", "mana village"],
    slow: { n: "The Alaknanda at dusk", note: "Sit on the rocks below the temple while the aarti starts. Freezing, and worth it." },
    places: [
      { n: "Badrinath Temple", a: "Badrinath", note: "The black stone Vishnu. Opens around dawn, shuts for the afternoon, opens again in the evening.", cost: 0, t: 0 },
      { n: "Tapt Kund", a: "Below the temple", note: "Hot sulphur springs right beside the river. Men and women have separate pools.", cost: 0, t: 0 },
      { n: "Neelkanth viewpoint", a: "Above the town", note: "The peak that shows the way to the temple on a clear morning.", cost: 0, t: 0 },
      { n: "Mana Village", a: "3km up the valley", note: "The last village before the border. Vyas Gufa and a cave with a Ganesh rock. ID checks on the way.", cost: 0, t: 1 },
      { n: "Charan Paduka", a: "A short climb", note: "Footprint rock and a wide valley view. Steep for ten minutes.", cost: 0, t: 1 },
      { n: "Evening aarti", a: "Badrinath temple", note: "The lamp ceremony at dusk, with the whole town in it.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Aloo ke gutke", w: "Small eateries on the temple road", price: 60, veg: true },
      { n: "Rajma chawal", w: "Dhabas in the town", price: 120, veg: true },
      { n: "Jalebi", w: "Sweet shops by the temple", price: 40, veg: true },
      { n: "Tea", w: "Everywhere", price: 20, veg: true }
    ],
    tips: [
      "The temple opens around late April and shuts for winter around November, when the deity moves down to Joshimath.",
      "Tapt Kund is hot and the Alaknanda is freezing. Most people do the hot spring first and skip the river.",
      "Mana, 3km up, is the last village before the border and needs a photo ID on the way."
    ]
  },
  {
    id: "auli", name: "Auli", state: "Uttarakhand", code: "AUL",
    lat: 30.5286, lon: 79.5669, tier: 2, air: false, airNote: "Dehradun, 290 km", rail: false, railNote: "Rishikesh, 250 km",
    blurb: "Ski slopes above Joshimath, with Nanda Devi filling the end of the valley.",
    aka: ["auli", "skiing", "joshimath", "gurso bugyal", "nanda devi", "ski resort"],
    slow: { n: "The meadow at Gurso", note: "A three kilometre walk to open grass with the big peaks in front of you." },
    places: [
      { n: "Auli slopes", a: "Auli top", note: "Skiing from January to March, and a meadow walk the rest of the year.", cost: 0, t: 0 },
      { n: "Gurso Bugyal", a: "3km walk", note: "High meadow, no trees, and Nanda Devi on the skyline.", cost: 0, t: 0 },
      { n: "Joshimath ropeway", a: "From Joshimath", note: "One of the longest cable cars in Asia. Runs in good weather only.", cost: 1000, t: 1 },
      { n: "Nanda Devi viewpoint", a: "Auli", note: "The best light is early morning, before the haze builds.", cost: 0, t: 1 },
      { n: "Trishul and Dronagiri views", a: "Auli ridge", note: "The other two peaks of the skyline. Same walk, different angle.", cost: 0, t: 2 },
      { n: "The artificial lake", a: "Auli", note: "A short walk, and the snow-making reservoir for the slopes.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Maggi", w: "Slope cafes", price: 80, veg: true },
      { n: "Rajma chawal", w: "Guesthouse kitchens", price: 120, veg: true },
      { n: "Thali", w: "Joshimath restaurants", price: 150, veg: true },
      { n: "Tea", w: "Everywhere", price: 20, veg: true }
    ],
    tips: [
      "Skiing runs January to March. Outside those months the slopes are a walk, not a ski trip.",
      "The cable car from Joshimath is the easy way up, and it closes in bad weather without much warning.",
      "Auli sits around 2,500 to 3,000 metres. Give the first day to acclimatising before you climb anything."
    ]
  },
  {
    id: "jimcorbett", name: "Jim Corbett", state: "Uttarakhand", code: "CBT",
    lat: 29.53, lon: 78.7747, tier: 2, air: false, airNote: "Pantnagar, 80 km",
    blurb: "Tiger country on the Ramganga, and the oldest national park in India.",
    aka: ["corbett", "jim corbett", "ramnagar", "dhikala", "tiger reserve", "corbett park"],
    slow: { n: "The Ramganga at dusk", note: "Sit by the river outside the park and listen. No vehicles after dark." },
    places: [
      { n: "Dhikala zone safari", a: "Dhikala, inside the park", note: "The best grassland in the park, and the hardest permit to get.", cost: 2000, t: 0 },
      { n: "Bijrani zone safari", a: "Near Ramnagar", note: "The easiest zone to book and the closest to town. Morning jeeps leave before dawn.", cost: 1800, t: 0 },
      { n: "Corbett Museum", a: "Kaladhungi", note: "Corbett's own house, with his books and letters. Small and quiet.", cost: 100, t: 1 },
      { n: "Corbett Falls", a: "Kaladhungi road", note: "A short walk from the car park, best just after the monsoon.", cost: 100, t: 1 },
      { n: "Garjiya Devi Temple", a: "On the Kosi", note: "A rock temple in the river bed. Free, and busy at weekends.", cost: 0, t: 1 },
      { n: "Ramganga river walk", a: "Outside the park boundary", note: "Gravel banks, mahseer, and no one else.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Kumaoni thali", w: "Ramnagar restaurants", price: 180, veg: true },
      { n: "Bhatt ki churkani", w: "Local kitchens", price: 150, veg: true },
      { n: "Maggi by the river", w: "Riverside shacks", price: 80, veg: true },
      { n: "Chai", w: "Everywhere", price: 20, veg: true }
    ],
    tips: [
      "Safari permits are sold online and sell out weeks ahead. Dhikala needs booking months out and comes with a rest house bed.",
      "The park closes from mid-June to mid-November for the monsoon, so check the season before you book.",
      "Ramnagar is the rail head and the permit office. Stay there if you are doing more than one safari."
    ]
  },
  {
    id: "kausani", name: "Kausani", state: "Uttarakhand", code: "KAU",
    lat: 29.8436, lon: 79.5969, tier: 1, air: false, airNote: "Pantnagar, 180 km", rail: false, railNote: "Kathgodam, 140 km",
    blurb: "A ridge with the whole Nanda Devi range in front of it and nothing else to do.",
    aka: ["kausani", "nanda devi view", "anasakti ashram", "almora hills", "baijnath"],
    slow: { n: "The ridge at sunset", note: "Find a bench, watch the range go pink, then go and eat." },
    places: [
      { n: "Kausani ridge", a: "The town's north edge", note: "The 300km panorama of the Nanda Devi range. Free, and clearest at dawn.", cost: 0, t: 2 },
      { n: "Anasakti Ashram", a: "Kausani", note: "Where Gandhi wrote his Gita commentary. Quiet rooms, a small museum, free.", cost: 0, t: 0 },
      { n: "Tea estate walk", a: "Kausani", note: "The town's own small tea garden, with a tasting room.", cost: 30, t: 0 },
      { n: "Baijnath Temple", a: "16km away", note: "A 12th century stone temple by the Gomti. Free, and beautifully carved.", cost: 0, t: 1 },
      { n: "Rudradhari Falls", a: "10km, near Kantali", note: "A short walk through terraced fields to a cave and a waterfall.", cost: 0, t: 1 },
      { n: "Someshwar", a: "20km", note: "A small temple town on the Kosi, good for a slow drive.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Kumaoni thali", w: "Family-run restaurants", price: 150, veg: true },
      { n: "Bhatt ki churkani", w: "Local kitchens", price: 120, veg: true },
      { n: "Bal mithai", w: "Sweet shops in the bazaar", price: 40, veg: true },
      { n: "Local tea", w: "The estate tasting room", price: 60, veg: true }
    ],
    tips: [
      "The mountain view needs a clear morning. October to December is the best window, and the monsoon hides everything.",
      "There is very little to do after dark, which is the whole point of the place.",
      "Kathgodam, 140km away, is the nearest railway station; the drive up takes about five hours."
    ]
  },
  {
    id: "delhi", name: "Delhi", state: "Delhi", code: "DEL",
    lat: 28.6139, lon: 77.209, tier: 2,
    blurb: "Seven cities stacked on each other: Mughal tombs, Lutyens' avenues, and the best cheap food in the north.",
    aka: ["new delhi", "dilli", "old delhi", "chandni chowk", "ncr", "delhi ncr"],
    slow: { n: "Lodhi Garden", note: "Tombs, trees and runners at dawn. The quietest hour in central Delhi." },
    places: [
      { n: "Red Fort", a: "Old Delhi", note: "Closed Mondays. The Mughal apartments behind the walls are the good part.", cost: 35, t: 0 },
      { n: "Qutub Minar", a: "Mehrauli", note: "The 73m tower and the iron pillar that never rusts. Open daily.", cost: 35, t: 0 },
      { n: "Humayun's Tomb", a: "Nizamuddin", note: "The tomb that taught the Taj its proportions. Calm early.", cost: 35, t: 0 },
      { n: "Jama Masjid", a: "Old Delhi", note: "Free to enter, camera fee extra, and the minaret is a separate ticket.", cost: 0, t: 1 },
      { n: "Chandni Chowk", a: "Old Delhi", note: "The food lanes and the spice market. Go on foot, before the heat.", cost: 0, t: 1 },
      { n: "India Gate and Kartavya Path", a: "Central Delhi", note: "The long walk up to Rashtrapati Bhavan. Free, and best after dark.", cost: 0, t: 2 },
      { n: "Hauz Khas ruins", a: "South Delhi", note: "A madrasa and a lake behind the village, with cafes around it.", cost: 0, t: 2 },
      { n: "Nizamuddin Dargah", a: "Nizamuddin", note: "Qawwali on Thursday evenings. Free; cover your head.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Paratha", w: "Paranthe Wali Gali, Chandni Chowk", price: 80, veg: true },
      { n: "Nihari and kebabs", w: "Karim's, Jama Masjid", price: 350, veg: false },
      { n: "Chaat", w: "Bittoo Tikki Wala and street carts", price: 60, veg: true },
      { n: "Butter chicken", w: "Moti Mahal, Daryaganj", price: 450, veg: false },
      { n: "Chole bhature", w: "Sitaram Diwan Chand, Paharganj", price: 90, veg: true }
    ],
    tips: [
      "The Metro is the only sane way across the city. A day pass pays for itself after about three rides.",
      "Red Fort, Qutub Minar and Humayun's Tomb each cost about 35 rupees for Indians, and Red Fort is shut on Mondays.",
      "Chandni Chowk is best on foot from about 9am, before the crowds and the heat arrive.",
      "Old Delhi's food is cheap and mostly vegetarian outside Karim's. Carry small cash."
    ]
  },
  {
    id: "bikaner", name: "Bikaner", state: "Rajasthan", code: "BKN",
    lat: 28.0229, lon: 73.3119, tier: 1, air: false, airNote: "Jodhpur, 245 km",
    blurb: "A walled desert city of red sandstone, a fort that was never taken, and a temple full of rats.",
    aka: ["bikaner", "junagarh", "karni mata", "deshnok", "bikaneri bhujia"],
    slow: { n: "Kote Gate bazaar", note: "Namkeen shops, spice, and the whole town shopping at dusk." },
    places: [
      { n: "Junagarh Fort", a: "Centre of the old city", note: "The only major fort in Rajasthan never captured. The palace interiors are the reason to come.", cost: 50, t: 0 },
      { n: "Karni Mata Temple", a: "Deshnok, 30km", note: "The rat temple. Shoes off, walk carefully, and the rats are considered lucky.", cost: 0, t: 0 },
      { n: "Rampuria Havelis", a: "Old city lanes", note: "Red sandstone merchant houses, still lived in. Free to walk past.", cost: 0, t: 1 },
      { n: "Camel Research Centre", a: "Jodhpur road, 8km", note: "Camels, calves, and a small museum. Quiet in the afternoon.", cost: 100, t: 1 },
      { n: "Lalgarh Palace", a: "North of town", note: "Part palace, part hotel, part museum. The peacock courtyard is free to walk.", cost: 50, t: 1 },
      { n: "Gajner Lake", a: "30km, Gajner", note: "A lake palace with sandgrouse and nilgai at dusk.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Bikaneri bhujia", w: "Namkeen shops around Kote Gate", price: 40, veg: true },
      { n: "Kachori", w: "Morning stalls in the old city", price: 30, veg: true },
      { n: "Rasgulla", w: "Chhotu Motu, Kote Gate", price: 40, veg: true },
      { n: "Dal baati churma", w: "Thali restaurants", price: 180, veg: true }
    ],
    tips: [
      "Deshnok is 30km out and there is no shade: go early, and take your shoes off at the gate, not before.",
      "Junagarh has an audio guide that is worth the extra rupees; the palace is confusing without it.",
      "Bikaner summers are brutal. November to February is the only sensible window."
    ]
  },
  {
    id: "mountabu", name: "Mount Abu", state: "Rajasthan", code: "MTB",
    lat: 24.5925, lon: 72.7156, tier: 2, air: false, airNote: "Udaipur, 165 km", rail: false, railNote: "Abu Road, 28 km",
    blurb: "Rajasthan's only hill station: a marble temple in the woods and a lake at the top.",
    aka: ["mount abu", "abu", "dilwara", "guru shikhar", "nakki lake", "sirohi"],
    slow: { n: "Nakki Lake at dusk", note: "Walk the rim once, then sit. Boats stop and the lights come on." },
    places: [
      { n: "Dilwara Temples", a: "3km from the lake", note: "The finest marble carving in India. Free, no leather, no cameras, and a short daily window.", cost: 0, t: 0 },
      { n: "Nakki Lake", a: "Town centre", note: "Boats, a path around the water, and the bazaar at one end.", cost: 0, t: 0 },
      { n: "Guru Shikhar", a: "15km, the highest point", note: "The Aravalli's top. A drive and a short climb to the temple.", cost: 0, t: 1 },
      { n: "Achalgarh Fort", a: "8km", note: "Ruined fort walls, a lake, and carved Jain figures in the rock.", cost: 0, t: 1 },
      { n: "Brahma Kumaris Peace Park", a: "Pandav Bhawan", note: "Gardens and a meditation hall run by the Brahma Kumaris. Free.", cost: 0, t: 1 },
      { n: "Sunset Point", a: "West of the lake", note: "Crowded, and still the best place to end the day.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Dal baati churma", w: "Rajasthani thali places in the bazaar", price: 180, veg: true },
      { n: "Gatte ki sabzi", w: "Local restaurants", price: 150, veg: true },
      { n: "Kachori", w: "Bazaar stalls", price: 30, veg: true },
      { n: "Rabdi", w: "Sweet shops by the lake", price: 60, veg: true }
    ],
    tips: [
      "Abu Road, 28km below, is the railhead. Shared jeeps and buses run up the hill.",
      "Dilwara is a working Jain temple: no leather, no cameras, and only a couple of hours open each day.",
      "Weekends bring crowds up from Ahmedabad and Mumbai. Midweek is a different place."
    ]
  },
  {
    id: "ranthambore", name: "Ranthambore", state: "Rajasthan", code: "RNT",
    lat: 26.0173, lon: 76.5026, tier: 2, air: false, airNote: "Jaipur, 180 km",
    blurb: "The best chance of seeing a tiger in India, with a fort on top of the park.",
    aka: ["ranthambore", "sawai madhopur", "tiger safari", "ranthambore fort", "tiger reserve"],
    slow: { n: "The park gate at dawn", note: "Jeeps queue in the dark, then the forest opens. Nothing else happens until it does." },
    places: [
      { n: "Morning zone safari", a: "Zone 1 to 5", note: "The core zones have the lakes and most of the sightings. Book the 6am slot.", cost: 1800, t: 0 },
      { n: "Padam Talao", a: "Inside the park", note: "The big lake with the Jogi Mahal on its bank. Reached on the safari, not on foot.", cost: 0, t: 0 },
      { n: "Ranthambore Fort", a: "Above the park", note: "A UNESCO fort with a Ganesh temple inside. Steep, and open to anyone.", cost: 0, t: 1 },
      { n: "Trinetra Ganesh Temple", a: "Inside the fort", note: "Busy with locals on Tuesdays and Wednesdays.", cost: 0, t: 1 },
      { n: "Kachida Valley", a: "Park edge", note: "Rocky country where the tigers move between valleys. A buffer zone, cheaper to book.", cost: 1500, t: 2 },
      { n: "Sawai Madhopur bazaar", a: "Town", note: "The town the park belongs to: cheap food and jeep talk.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Rajasthani thali", w: "Sawai Madhopur restaurants", price: 180, veg: true },
      { n: "Laal maas", w: "Hotel restaurants", price: 350, veg: false },
      { n: "Kachori", w: "Town stalls", price: 30, veg: true },
      { n: "Chai", w: "Everywhere, from 5am", price: 20, veg: true }
    ],
    tips: [
      "Safari permits are sold online by the forest department, 90 days ahead, and the core zones go in minutes.",
      "The park is shut from 1 July to 30 September for the monsoon.",
      "A shared canter costs far less than a private jeep and sees the same animals. Zone 1 to 5 are the ones worth booking."
    ]
  },
  {
    id: "bundi", name: "Bundi", state: "Rajasthan", code: "BND",
    lat: 25.4305, lon: 75.6499, tier: 1, air: false, airNote: "Jaipur, 210 km",
    blurb: "A forgotten stepwell town with the best murals in Rajasthan and almost nobody in them.",
    aka: ["bundi", "taragarh", "raniji ki baori", "bundi paintings", "kota", "chitrashala"],
    slow: { n: "The stepwell steps", note: "Raniji ki Baori has 46 metres of carved levels. Sit at the bottom and look up." },
    places: [
      { n: "Taragarh Fort", a: "Above the town", note: "A steep climb to the ramparts, with the whole town and the lake under you.", cost: 0, t: 0 },
      { n: "Raniji ki Baori", a: "Old town", note: "The best of Bundi's stepwells, carved on every level.", cost: 25, t: 0 },
      { n: "Bundi Palace and Chitrashala", a: "Below the fort", note: "The murals are the reason people come. Small rooms, extraordinary colour.", cost: 50, t: 1 },
      { n: "Sukh Mahal", a: "By the lake", note: "A small lake palace where Kipling is said to have written. Quiet garden.", cost: 0, t: 1 },
      { n: "Nawal Sagar", a: "Town centre", note: "The square lake with half-submerged temples, seen from the palace.", cost: 0, t: 2 },
      { n: "Jait Sagar", a: "North of town", note: "Lotus, birds, and a drive around the water at dusk.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Dal baati churma", w: "Old town thali places", price: 150, veg: true },
      { n: "Kachori", w: "Morning stalls near the palace", price: 30, veg: true },
      { n: "Ghevar", w: "Sweet shops, in season", price: 50, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Taragarh is a climb, not a walk. Start before eight, and take water.",
      "The Chitrashala murals are best in mid-morning light; the caretaker will open the rooms for a tip.",
      "Bundi is 35km from Kota, so pair it with a Kota train rather than treating it as a destination on its own."
    ]
  },
  {
    id: "chittorgarh", name: "Chittorgarh", state: "Rajasthan", code: "CTG",
    lat: 24.8887, lon: 74.6269, tier: 1,
    blurb: "The fort that fell three times, and the towers still standing over the plains.",
    aka: ["chittorgarh", "chittor", "vijay stambh", "padmini palace", "mewar", "kirti stambh"],
    slow: { n: "The fort wall at sunset", note: "Stand on the ramparts and watch the plains go orange. Nothing is lit, nobody sells anything." },
    places: [
      { n: "Vijay Stambh", a: "Inside the fort", note: "Nine storeys of carved victory tower. Climb it if your knees allow.", cost: 40, t: 0 },
      { n: "Rana Kumbha Palace", a: "Inside the fort", note: "The ruins where the Rajput story actually happened. Free to wander.", cost: 0, t: 0 },
      { n: "Padmini Palace", a: "Inside the fort", note: "The water palace in the middle of its own tank. The reflection is the photograph.", cost: 0, t: 1 },
      { n: "Kirti Stambh", a: "Inside the fort", note: "A Jain tower, older and quieter than the Vijay Stambh.", cost: 0, t: 1 },
      { n: "Gaumukh Reservoir", a: "Fort edge", note: "A spring feeding a tank on the cliff, with the plains below.", cost: 0, t: 2 },
      { n: "Kalika Mata Temple", a: "Inside the fort", note: "An eighth century sun temple turned mother goddess shrine. Busy at dusk.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Dal baati churma", w: "Town thali restaurants", price: 160, veg: true },
      { n: "Kachori", w: "Morning stalls below the fort road", price: 30, veg: true },
      { n: "Mirchi vada", w: "Street carts", price: 40, veg: true },
      { n: "Rabdi", w: "Sweet shops in town", price: 50, veg: true }
    ],
    tips: [
      "The fort is 5km up and covers about 700 acres. Hire an auto inside rather than walking the whole thing.",
      "Udaipur, 115km away, is the nearest airport; the drive is under three hours.",
      "Summers are punishing here. Go between November and February."
    ]
  },
  {
    id: "ahmedabad", name: "Ahmedabad", state: "Gujarat", code: "AMD",
    lat: 23.0225, lon: 72.5714, tier: 2,
    blurb: "A walled city of pols and stepwells, and the best street food in the west.",
    aka: ["ahmedabad", "amdavad", "ad x", "sabarmati", "pols", "gujarat"],
    slow: { n: "Manek Chowk after nine", note: "The jewellery market turns into a food square. Sit anywhere with a crowd." },
    places: [
      { n: "Sabarmati Ashram", a: "Sabarmati", note: "Gandhi's home for years. Free, and the museum is genuinely good.", cost: 0, t: 0 },
      { n: "Adalaj Stepwell", a: "18km north", note: "Five storeys of carved stone going down to the water. Free.", cost: 0, t: 0 },
      { n: "Jama Masjid", a: "Old city", note: "Yellow sandstone, 15th century, still a working mosque.", cost: 0, t: 0 },
      { n: "Bhadra Fort and Teen Darwaza", a: "Old city", note: "The fort that the walled city grew around, and the triple gateway market.", cost: 0, t: 1 },
      { n: "Hutheesing Jain Temple", a: "Shahibaug", note: "White marble, carved, and rarely busy.", cost: 0, t: 1 },
      { n: "Calico Museum of Textiles", a: "Shahibaug", note: "One of the best textile collections in the world. Free but needs a booking, closed Wednesdays.", cost: 0, t: 1 },
      { n: "Sabarmati Riverfront", a: "Along the river", note: "The promenade the city rebuilt its evenings around.", cost: 0, t: 2 },
      { n: "Manek Chowk", a: "Old city", note: "Jewellery by day, street food after 9pm. The best hour of the trip.", cost: 0, t: 2 },
      { n: "Kankaria Lake", a: "South east", note: "A circular lake with a toy train and a night market. Good with kids.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Dhokla", w: "Any farsan shop", price: 40, veg: true },
      { n: "Fafda and jalebi", w: "Sunday morning farsan shops", price: 60, veg: true },
      { n: "Gujarati thali", w: "Thali restaurants in the old city", price: 250, veg: true },
      { n: "Kulfi", w: "Manek Chowk, after 9pm", price: 50, veg: true },
      { n: "Bhajiya", w: "Evening carts", price: 50, veg: true }
    ],
    tips: [
      "Manek Chowk is a jewellery market by day and a street-food square after 9pm. Go late, not at dinner time.",
      "The pol walk in the old city is best with a map from the municipal heritage house, or a guide.",
      "Gujarat is a dry state. Alcohol needs a permit, and tourists can apply online."
    ]
  },
  {
    id: "somnath", name: "Somnath", state: "Gujarat", code: "SMN",
    lat: 20.888, lon: 70.4012, tier: 1, air: false, airNote: "Diu, 90 km",
    blurb: "The first of the twelve jyotirlingas, rebuilt six times, with the sea behind it.",
    aka: ["somnath", "jyotirlinga", "prabhas patan", "somnath temple", "veraval"],
    slow: { n: "The temple beach", note: "The Arabian Sea runs right up to the temple wall. Sit on the sand at dusk." },
    places: [
      { n: "Somnath Temple", a: "Prabhas Patan", note: "Phones and bags stay outside in free lockers. Open from early morning to late evening.", cost: 0, t: 0 },
      { n: "Triveni Sangam ghat", a: "Behind the temple", note: "Where three rivers are said to meet the sea. A short walk from the temple.", cost: 0, t: 0 },
      { n: "Bhalka Tirth", a: "5km, Veraval road", note: "Where Krishna is said to have been struck by the arrow. A small temple and a tank.", cost: 0, t: 1 },
      { n: "Prabhas Patan Museum", a: "Near the temple", note: "Fragments of the older temples, some from before the 11th century.", cost: 10, t: 1 },
      { n: "Somnath beach", a: "Beside the temple", note: "Wide, windy, and right against the temple wall.", cost: 0, t: 2 },
      { n: "Light and sound show", a: "Temple complex", note: "The temple's own story after dark. Cheap, and outdoors.", cost: 100, t: 2 }
    ],
    foods: [
      { n: "Gujarati thali", w: "Prabhas Patan restaurants", price: 150, veg: true },
      { n: "Khaman", w: "Farsan shops", price: 40, veg: true },
      { n: "Fafda", w: "Morning shops near the temple", price: 40, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Phones and bags are not allowed inside the temple. Lockers are free and the queue is quicker without a bag.",
      "The evening aarti and the light show both happen after sunset, and both are worth staying for.",
      "Veraval, 7km away, is the railhead for Somnath and the road to Diu."
    ]
  },
  {
    id: "dwarka", name: "Dwarka", state: "Gujarat", code: "DWK",
    lat: 22.2394, lon: 68.9678, tier: 1, air: false, airNote: "Jamnagar, 130 km",
    blurb: "Krishna's city on the edge of the Arabian Sea, with a temple that barely closes.",
    aka: ["dwarka", "dwaraka", "dwarkadhish", "bet dwarka", "gomti ghat", "nageshwar"],
    slow: { n: "Gomti Ghat", note: "Steps down to the river mouth where it meets the sea. Busiest at the evening aarti." },
    places: [
      { n: "Dwarkadhish Temple", a: "Old town", note: "The main shrine, open through most of the day with short breaks. Phones outside.", cost: 0, t: 0 },
      { n: "Bet Dwarka", a: "Ferry from Okha", note: "An island temple said to be Krishna's own house. Ferry plus a short drive.", cost: 30, t: 1 },
      { n: "Nageshwar Jyotirlinga", a: "16km from town", note: "One of the twelve jyotirlingas, with a large statue of Shiva outside.", cost: 0, t: 1 },
      { n: "Rukmini Devi Temple", a: "12km", note: "Older than the main temple and much quieter, with fine carving.", cost: 0, t: 1 },
      { n: "Gomti Ghat", a: "Below the temple", note: "The river mouth, the steps, and the evening aarti.", cost: 0, t: 2 },
      { n: "Sudama Setu and the lighthouse", a: "Old town", note: "A pedestrian bridge over the Gomti and a small lighthouse beyond it.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Gujarati thali", w: "Restaurants near the temple", price: 150, veg: true },
      { n: "Khaman", w: "Farsan shops", price: 40, veg: true },
      { n: "Dabeli", w: "Street carts", price: 30, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Bet Dwarka needs a ferry and a short drive. Go in the morning, before the wind makes the crossing rough.",
      "Nageshwar is 16km out and usually done in the same loop as Bet Dwarka.",
      "The main temple is open almost all day, unlike most temples in the south, so you can fit it around the coast."
    ]
  },
  {
    id: "gir", name: "Gir", state: "Gujarat", code: "GIR",
    lat: 21.1244, lon: 70.7966, tier: 2, air: false, airNote: "Diu, 100 km", rail: false, railNote: "Veraval, 45 km",
    blurb: "The last wild Asiatic lions, in dry teak forest with herders living inside it.",
    aka: ["gir", "sasan gir", "asiatic lion", "gir national park", "junagadh", "devalia"],
    slow: { n: "The forest edge at dusk", note: "Sit outside the gate after the jeeps come back and listen. No night driving." },
    places: [
      { n: "Gir safari", a: "Sasan Gir gate", note: "Six hour-long slots a day, three morning and three afternoon. Morning sees more.", cost: 1800, t: 0 },
      { n: "Devalia enclosure", a: "12km from Sasan", note: "A fenced interpretation zone, cheaper and easier than the core safari.", cost: 300, t: 1 },
      { n: "Junagadh and Uparkot Fort", a: "60km", note: "Buddhist caves, a stepwell and a fort wall worth the detour.", cost: 100, t: 1 },
      { n: "Kamleshwar Dam", a: "Inside the park", note: "The marsh where the crocodiles are. Seen on the safari route.", cost: 0, t: 2 },
      { n: "Maldhari village walk", a: "Around Sasan", note: "The herders who share the forest with the lions. A guide is essential.", cost: 500, t: 2 },
      { n: "Sasan village bazaar", a: "Sasan Gir", note: "Small, dusty, and the only place to eat after a safari.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Gujarati thali", w: "Sasan Gir restaurants", price: 180, veg: true },
      { n: "Bajra rotla with garlic chutney", w: "Local kitchens", price: 80, veg: true },
      { n: "Chaas", w: "Everywhere", price: 30, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Safari permits go online 90 days ahead and sell out. The park is closed from mid-June to mid-October.",
      "Sasan Gir is the base village and the permit office, and the only place with a choice of rooms.",
      "Lions are likeliest on the first morning slot. Book that one even if it costs more."
    ]
  },
  {
    id: "kevadia", name: "Statue of Unity", state: "Gujarat", code: "KVD",
    lat: 21.8335, lon: 73.7191, tier: 2, air: false, airNote: "Vadodara, 90 km",
    blurb: "The world's tallest statue, with a valley of dams and a greenhouse the size of a stadium under it.",
    aka: ["statue of unity", "kevadia", "ekta nagar", "sardar patel", "narmada", "sardar sarovar"],
    slow: { n: "The dam viewpoint at dusk", note: "The reservoir goes quiet and the statue lights up across the water." },
    places: [
      { n: "Statue of Unity viewing gallery", a: "Ekta Nagar", note: "The lift to the 153m gallery. Book the slot online; weekends sell out.", cost: 350, t: 0 },
      { n: "Valley of Flowers", a: "Beside the statue", note: "A landscaped walk along the river, included with the main ticket.", cost: 0, t: 0 },
      { n: "Sardar Sarovar Dam viewpoint", a: "3km", note: "The dam itself, and the river below it.", cost: 0, t: 1 },
      { n: "Cactus Garden", a: "Near the dam", note: "A small garden of desert plants, and a good place to wait for the shuttle.", cost: 0, t: 1 },
      { n: "Jungle Safari", a: "Ekta Nagar", note: "A fenced safari with lions, tigers and bears. Not a real forest, but good with children.", cost: 200, t: 1 },
      { n: "Ekta cruise and laser show", a: "Riverfront", note: "A short boat ride, and a projection show on the statue after dark.", cost: 300, t: 2 }
    ],
    foods: [
      { n: "Gujarati thali", w: "Ekta Nagar food court", price: 200, veg: true },
      { n: "Khaman", w: "Farsan counters", price: 40, veg: true },
      { n: "Dabeli", w: "Carts near the entrance", price: 30, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Book the viewing gallery online. The lift slots go first, and weekends are worse.",
      "The site is enormous: shuttle buses connect the statue, the dam, the gardens and the safari.",
      "Ekta Nagar station is at the site, so the train drops you at the gate."
    ]
  },
  {
    id: "silvassa", name: "Silvassa", state: "Dadra and Nagar Haveli and Daman and Diu", code: "SLV",
    lat: 20.2738, lon: 73.0169, tier: 1, air: false, airNote: "Mumbai, 170 km", rail: false, railNote: "Vapi, 20 km",
    blurb: "A small tribal union territory of rivers, gardens and resorts, an hour inland from the coast.",
    aka: ["silvassa", "dadra and nagar haveli", "dnh", "vasona", "khanvel", "damanganga"],
    slow: { n: "Vanganga Lake", note: "A Japanese-style garden around a small lake, empty on weekday evenings." },
    places: [
      { n: "Vanganga Lake garden", a: "Silvassa town", note: "Bridges, lawns and a boating pond. Free, and best before dark.", cost: 0, t: 0 },
      { n: "Damanganga garden", a: "Town edge", note: "A small park by the river, with the water flowing over a weir.", cost: 10, t: 0 },
      { n: "Tribal Museum", a: "Silvassa", note: "Warli and Dhodia material, small but well kept. Closed some weekdays.", cost: 0, t: 1 },
      { n: "Vasona lion safari", a: "10km", note: "A fenced safari in a wooded park. Short, and fine with kids.", cost: 50, t: 1 },
      { n: "Hirwa Van garden", a: "On the Vapi road", note: "A garden with a musical fountain in the evening.", cost: 20, t: 1 },
      { n: "Khanvel riverside", a: "20km", note: "The river at Khanvel, where the resorts are, and where the town goes at weekends.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Gujarati thali", w: "Town restaurants", price: 150, veg: true },
      { n: "Dabeli", w: "Street carts", price: 30, veg: true },
      { n: "Fish thali", w: "Riverside resorts", price: 250, veg: false },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Silvassa is a weekend trip from Mumbai or Surat, and almost everyone there is on holiday.",
      "Vapi, 20km away, is the railhead. Autos and shared buses run from the station.",
      "Most stays are resorts with pools; there is very little town-centre lodging."
    ]
  },
  {
    id: "pune", name: "Pune", state: "Maharashtra", code: "PNQ",
    lat: 18.5204, lon: 73.8567, tier: 2,
    blurb: "Student city, Maratha capital, and the best place in Maharashtra to eat.",
    aka: ["pune", "poona", "shaniwar wada", "sinhagad", "koregaon park", "puneri"],
    slow: { n: "Parvati Hill at sunset", note: "A short climb from the city to the temple terrace. The whole town goes orange." },
    places: [
      { n: "Shaniwar Wada", a: "Old city", note: "The Peshwa palace gate and the walls behind it. The evening light show is a separate ticket.", cost: 25, t: 0 },
      { n: "Sinhagad Fort", a: "25km, off the Pune-Satara road", note: "A drive up and a short climb, with kanda bhaji stalls at the top. Go early.", cost: 0, t: 0 },
      { n: "Dagadusheth Halwai Ganpati", a: "Budhwar Peth", note: "The city's best loved Ganpati, gold-plated and always busy.", cost: 0, t: 0 },
      { n: "Aga Khan Palace", a: "Yerwada", note: "Where Gandhi was held in 1942. Calm gardens and a small museum.", cost: 50, t: 1 },
      { n: "Pataleshwar Caves", a: "Shivajinagar", note: "An eighth century rock-cut temple in the middle of the city. Free.", cost: 0, t: 1 },
      { n: "Osho Garden and Koregaon Park", a: "Koregaon Park", note: "A quiet garden beside the ashram, then the cafes around it.", cost: 0, t: 1 },
      { n: "Parvati Hill", a: "Parvati", note: "Sunset over the city from the temple terrace. Free.", cost: 0, t: 2 },
      { n: "Saras Baug", a: "Swargate", note: "A lake, a Ganpati temple, and street food at the gate.", cost: 0, t: 2 },
      { n: "FC Road", a: "Deccan", note: "The student stretch: bookshops, cafes and cheap food till late.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Misal pav", w: "Bedekar, and the old city misal places", price: 80, veg: true },
      { n: "Vada pav", w: "Any street cart", price: 20, veg: true },
      { n: "Sabudana khichdi", w: "Breakfast places on FC Road", price: 60, veg: true },
      { n: "Mastani", w: "Sujata Mastani", price: 60, veg: true },
      { n: "Puneri thali", w: "Thali restaurants in the old city", price: 200, veg: true }
    ],
    tips: [
      "Pune traffic is the enemy. The Metro between Pimpri, the centre and Swargate saves an hour a day.",
      "Sinhagad is a 25km drive and a short climb; go before nine for the view and the kanda bhaji.",
      "The city empties in the monsoon holidays and fills in winter, so room rates move with the colleges."
    ]
  },
  {
    id: "nashik", name: "Nashik", state: "Maharashtra", code: "ISK",
    lat: 19.9975, lon: 73.7898, tier: 1,
    blurb: "Vineyards, a river lined with temples, and the wine capital of India.",
    aka: ["nashik", "panchvati", "sula", "vineyard", "godavari", "trimbakeshwar", "nasik"],
    slow: { n: "The Godavari ghats", note: "Steps down to the river in the middle of town, busiest at the evening aarti." },
    places: [
      { n: "Kalaram Temple", a: "Panchvati", note: "Black stone Ram temple, and the heart of old Nashik. Free.", cost: 0, t: 0 },
      { n: "Pandavleni Caves", a: "8km, on the Trimbak road", note: "Twenty-four rock-cut Buddhist caves in a hillside. Free, and a short climb.", cost: 0, t: 0 },
      { n: "Sula Vineyards", a: "Gangapur road, 15km", note: "Tastings, tours and a terrace over the vines. Book the tasting first.", cost: 500, t: 1 },
      { n: "Trimbakeshwar Temple", a: "30km", note: "One of the twelve jyotirlingas, at the source of the Godavari. Phones stay outside.", cost: 0, t: 1 },
      { n: "Coin Museum", a: "College road", note: "The Indian Institute for Research in Numismatic Studies. Small and odd, closed Sundays.", cost: 50, t: 1 },
      { n: "Godavari aarti", a: "Ramkund ghats", note: "Lamps on the river in the evening. Free, and short.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Misal pav", w: "Old Nashik misal houses", price: 80, veg: true },
      { n: "Sabudana vada", w: "Street stalls near the ghats", price: 50, veg: true },
      { n: "Maharashtrian thali", w: "Restaurants in Panchvati", price: 180, veg: true },
      { n: "Wine tasting", w: "Sula and the Gangapur road wineries", price: 500, veg: true }
    ],
    tips: [
      "The vineyards are 15km out towards Gangapur. Book a tasting before you go; walk-ins wait.",
      "Trimbakeshwar needs half a day of its own, and phones and cameras are not allowed inside.",
      "Nashik hosts the Kumbh Mela. In those years every room in town is booked, so check the dates."
    ]
  },
  {
    id: "shirdi", name: "Shirdi", state: "Maharashtra", code: "SAG",
    lat: 19.7645, lon: 74.4762, tier: 1,
    blurb: "Sai Baba's village: one temple, one queue, and everything else built around it.",
    aka: ["shirdi", "sai baba", "sai mandir", "dwarkamai", "rahata", "shirdi temple"],
    slow: { n: "The temple forecourt", note: "Sit on the steps after the evening aarti while the crowd drains away." },
    places: [
      { n: "Sai Baba Samadhi Mandir", a: "Shirdi", note: "The main shrine and the reason everyone is here. Free darshan, long queue.", cost: 0, t: 0 },
      { n: "Gurusthan", a: "Beside the mandir", note: "The neem tree where Sai Baba was first seen. A short stop.", cost: 0, t: 0 },
      { n: "Dwarkamai", a: "Shirdi", note: "The mosque where he lived, with the dhuni still burning.", cost: 0, t: 1 },
      { n: "Chavadi", a: "Shirdi", note: "Where he slept on alternate nights. Two minutes from Dwarkamai.", cost: 0, t: 1 },
      { n: "Khandoba Mandir", a: "Shirdi", note: "The small temple where his story in the village begins.", cost: 0, t: 1 },
      { n: "Shani Shingnapur", a: "70km", note: "The village with no doors, built around a black stone shrine. A morning detour.", cost: 0, t: 2 },
      { n: "Evening aarti", a: "Samadhi Mandir", note: "The big one. Get there early and expect to stand.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Prasad thali", w: "Trust canteens near the temple", price: 80, veg: true },
      { n: "Misal pav", w: "Restaurants on the temple road", price: 80, veg: true },
      { n: "Puri bhaji", w: "Breakfast places near the gate", price: 60, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The main darshan is free but the queue can run for hours. Paid passes are sold at the trust counter and are worth it at weekends.",
      "Phones and cameras stay outside the samadhi mandir. Lockers are cheap and everywhere.",
      "Shani Shingnapur, 70km away, is usually done as a morning detour on the way in or out."
    ]
  },
  {
    id: "kolhapur", name: "Kolhapur", state: "Maharashtra", code: "KLH",
    lat: 16.705, lon: 74.2433, tier: 1,
    blurb: "A temple town with a wrestler's culture and the spiciest food in Maharashtra.",
    aka: ["kolhapur", "mahalaxmi", "ambabai", "panhala", "kolhapuri", "jyotiba"],
    slow: { n: "Rankala Lake", note: "The old lake at the town's edge, with food stalls and a long promenade." },
    places: [
      { n: "Mahalaxmi Temple", a: "Old town", note: "The Ambabai shrine the city is built around. Free, and busy at dawn.", cost: 0, t: 0 },
      { n: "Jyotiba Temple", a: "20km, Wadi Ratnagiri", note: "A hill temple painted in pink powder after every full moon. Free.", cost: 0, t: 0 },
      { n: "New Palace Museum", a: "Kolhapur", note: "The Chhatrapati's palace, with a collection of arms, clothes and a stuffed tiger.", cost: 50, t: 1 },
      { n: "Panhala Fort", a: "20km", note: "The hill fort where Shivaji held out. Walls, a view, and a small town inside.", cost: 0, t: 1 },
      { n: "Bhavani Mandap", a: "Old town", note: "The old wrestling arena and shrine in the middle of the market.", cost: 0, t: 1 },
      { n: "Rankala Lake", a: "West of town", note: "Evening walk, street food, and the sunset over the water.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Kolhapuri misal", w: "Misal houses in the old town", price: 90, veg: true },
      { n: "Tambda rassa", w: "Kolhapuri thali places", price: 150, veg: false },
      { n: "Pandhra rassa", w: "Same places, the mild one", price: 120, veg: false },
      { n: "Kolhapuri gul (jaggery)", w: "Sweet shops", price: 50, veg: true }
    ],
    tips: [
      "Kolhapuri food is genuinely hot. Ask for less spice the first time, and mean it.",
      "Panhala is 20km and worth the drive for the fort walls and the view down to the plain.",
      "The chappals are cheaper in the small workshops than in the showrooms on the main road."
    ]
  },
  {
    id: "alibaug", name: "Alibaug", state: "Maharashtra", code: "ALB",
    lat: 18.6414, lon: 72.8722, tier: 2, air: false, airNote: "Mumbai, 95 km", rail: false, railNote: "Pen, 30 km",
    blurb: "The beach town Mumbai drives to on a Sunday, a ferry ride from the Gateway.",
    aka: ["alibaug", "alibag", "kashid", "murud janjira", "nagaon", "mumbai beach"],
    slow: { n: "The beach at Nagaon", note: "Wide sand, a few shacks, and the city an hour and a half behind you." },
    places: [
      { n: "Alibaug beach and Kolaba Fort", a: "Alibaug", note: "The fort sits in the sea and is walkable only at low tide. Check the tide table.", cost: 0, t: 0 },
      { n: "Murud-Janjira Fort", a: "45km south", note: "An island fort the Marathas never took. Boat from Rajapuri jetty.", cost: 50, t: 1 },
      { n: "Kashid beach", a: "30km south", note: "Casuarina and white sand, and the quietest of the beaches here.", cost: 0, t: 1 },
      { n: "Kanakeshwar temple", a: "12km", note: "A hill temple with a long flight of steps and a view of the coast.", cost: 0, t: 1 },
      { n: "Nagaon beach", a: "8km", note: "Water sports and shacks, and the easiest swim of the lot.", cost: 0, t: 2 },
      { n: "Revdanda fort", a: "20km", note: "A Portuguese fort ruin at the river mouth, with almost nobody there.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Seafood thali", w: "Koli restaurants near the beaches", price: 350, veg: false },
      { n: "Bombil fry", w: "Beach shacks", price: 200, veg: false },
      { n: "Solkadhi", w: "Any coastal restaurant", price: 50, veg: true },
      { n: "Vada pav", w: "Roadside carts", price: 20, veg: true }
    ],
    tips: [
      "Kolaba Fort is only reachable on foot at low tide. Check the tide table before you walk out, not after.",
      "The RoRo ferry from Bhaucha Dhakka in Mumbai skips the four hour drive and takes an hour.",
      "Weekends triple room rates here. Midweek it is half the price and empty."
    ]
  },
  {
    id: "lonavala", name: "Lonavala", state: "Maharashtra", code: "LNV",
    lat: 18.7546, lon: 73.4062, tier: 2, air: false, airNote: "Pune, 65 km",
    blurb: "A hill town between Mumbai and Pune, with waterfalls in the monsoon and chikki in every shop.",
    aka: ["lonavala", "khandala", "bhushi dam", "tiger point", "karla", "lonavla"],
    slow: { n: "The valley from Tiger Point", note: "The escarpment drops away and the whole Konkan is under you on a clear day." },
    places: [
      { n: "Bhushi Dam", a: "6km", note: "The step dam everyone wades on in the monsoon. Closed when the water is high.", cost: 0, t: 0 },
      { n: "Karla Caves", a: "10km", note: "A rock-cut chaitya hall from the second century, with the original wooden ribs still in place.", cost: 25, t: 0 },
      { n: "Lohagad Fort", a: "20km, near Malavli", note: "An easy climb to a fort with four gates and a plateau on top.", cost: 0, t: 1 },
      { n: "Rajmachi viewpoint", a: "15km", note: "Twin forts across a valley, and a walk that takes most of a day if you do it properly.", cost: 0, t: 1 },
      { n: "Tiger Point", a: "8km", note: "The sunset spot. Crowded, and still the best view in town.", cost: 0, t: 2 },
      { n: "Tungarli Lake", a: "3km", note: "A small lake with a path around it, quieter than the market.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Chikki", w: "The shops on the main road", price: 60, veg: true },
      { n: "Vada pav", w: "Street carts", price: 25, veg: true },
      { n: "Bhutta (roasted corn)", w: "Roadside, in the monsoon", price: 40, veg: true },
      { n: "Thali", w: "Restaurants off the main road", price: 180, veg: true }
    ],
    tips: [
      "The monsoon is the reason to come and also when the dam and the waterfalls are dangerous. Obey the closures.",
      "Karla and Bhaja caves are both within 12km and make a good morning away from the crowds.",
      "It is 65km from Pune and 90 from Mumbai. The train is easier than driving on a Sunday."
    ]
  },
  {
    id: "tadoba", name: "Tadoba", state: "Maharashtra", code: "TDB",
    lat: 20.2474, lon: 79.3475, tier: 2, air: false, airNote: "Nagpur, 150 km", rail: false, railNote: "Chandrapur, 45 km",
    blurb: "Maharashtra's tiger forest: drier, dustier and far less crowded than Ranthambore.",
    aka: ["tadoba", "tadoba andhari", "chandrapur", "tiger safari", "moharli", "tiger reserve"],
    slow: { n: "The buffer forest at dusk", note: "Sit outside the gate after the jeeps come in. Langurs, peacocks, and quiet." },
    places: [
      { n: "Core zone safari", a: "Moharli gate", note: "The main gate and the best odds. Book the 6am slot months ahead.", cost: 1800, t: 0 },
      { n: "Tadoba lake", a: "Inside the park", note: "The lake the reserve is named after. Seen from the safari, not on foot.", cost: 0, t: 0 },
      { n: "Kolara buffer safari", a: "Kolara gate", note: "Cheaper permits and fewer jeeps, with the same forest.", cost: 1500, t: 1 },
      { n: "Chandrapur fort", a: "45km", note: "A Gond fort and old town, worth an hour on the way in.", cost: 0, t: 1 },
      { n: "Moharli village", a: "At the gate", note: "The village that lives off the park. Tea, jeeps, and the permit office.", cost: 0, t: 2 },
      { n: "Irai dam", a: "20km", note: "Water, birds, and a quiet drive at the end of the day.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Maharashtrian thali", w: "Moharli restaurants", price: 150, veg: true },
      { n: "Poha", w: "Morning stalls", price: 40, veg: true },
      { n: "Chicken curry", w: "Village eateries", price: 250, veg: false },
      { n: "Chai", w: "Everywhere, from 5am", price: 15, veg: true }
    ],
    tips: [
      "Permits go online 90 days ahead and the core zone books out first.",
      "The park closes in the monsoon, roughly July to September.",
      "Moharli is the main gate village and has most of the lodging; the other gates are quieter and cheaper."
    ]
  },
  {
    id: "bhopal", name: "Bhopal", state: "Madhya Pradesh", code: "BHO",
    lat: 23.2599, lon: 77.4126, tier: 2,
    blurb: "A lake city of begums, with a mosque that looks like it is floating on the water.",
    aka: ["bhopal", "upper lake", "taj-ul-masajid", "bhojtal", "begum", "bhojpur"],
    slow: { n: "Bhojtal at dusk", note: "The top of the upper lake, where the town comes to walk and the light goes off the water." },
    places: [
      { n: "Taj-ul-Masajid", a: "Old city", note: "One of the largest mosques in India, with a pink facade and a courtyard that swallows crowds.", cost: 0, t: 0 },
      { n: "Bhimbetka rock shelters", a: "45km south", note: "Stone age paintings in a rock formation, a UNESCO site. Go early, it is hot and shadeless.", cost: 600, t: 0 },
      { n: "Sanchi Stupa", a: "46km", note: "The original Buddhist stupa, with its gateways intact. A separate morning from Bhimbetka.", cost: 300, t: 1 },
      { n: "Madhya Pradesh Tribal Museum", a: "Shyamla Hills", note: "The best museum in the state: reconstructed tribal houses you can walk into.", cost: 10, t: 1 },
      { n: "Bharat Bhavan", a: "Shyamla Hills", note: "A arts complex with galleries, a theatre and a terrace over the lake.", cost: 0, t: 1 },
      { n: "Upper Lake boat club", a: "Bhojtal", note: "Boats, the lake, and the sunset over the water.", cost: 100, t: 2 },
      { n: "Gohar Mahal", a: "Old city", note: "A begum's palace on the lake, half restored and usually empty.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Poha jalebi", w: "Morning stalls in the old city", price: 40, veg: true },
      { n: "Seekh kebab", w: "Old city, near the mosque", price: 200, veg: false },
      { n: "Biryani", w: "Old city restaurants", price: 180, veg: false },
      { n: "Mawa bati", w: "Sweet shops in the new market", price: 50, veg: true }
    ],
    tips: [
      "Bhimbetka and Sanchi are both day trips and both UNESCO sites. Do them on separate mornings, not one long day.",
      "The Tribal Museum costs almost nothing and is the single best thing to do in the city.",
      "The old city around Taj-ul-Masajid is where the food is, and it is best after dark."
    ]
  },
  {
    id: "indore", name: "Indore", state: "Madhya Pradesh", code: "IDR",
    lat: 22.7196, lon: 75.8577, tier: 2,
    blurb: "The cleanest city in India, and the best street food in central India.",
    aka: ["indore", "sarafa", "chappan dukan", "rajwada", "malwa", "indori"],
    slow: { n: "Sarafa after nine", note: "The jewellery market becomes a food street. Start at one end and work down." },
    places: [
      { n: "Rajwada Palace", a: "Old city", note: "The Holkar palace, seven storeys of it, right in the middle of the market.", cost: 50, t: 0 },
      { n: "Khajrana Ganesh Temple", a: "Khajrana", note: "The city's most visited temple, busy every evening.", cost: 0, t: 0 },
      { n: "Lal Bagh Palace", a: "Vijay Nagar side", note: "The Holkars' last palace: ballroom, billiard room, and a lot of marble.", cost: 50, t: 1 },
      { n: "Patalpani Falls", a: "35km", note: "A monsoon waterfall in the hills, with a train line running past it.", cost: 0, t: 1 },
      { n: "Annapurna Temple", a: "Annapurna road", note: "A large temple complex with a silver door. Free.", cost: 0, t: 1 },
      { n: "Sarafa Bazaar", a: "Old city", note: "Jewellery by day, street food from about 9pm. The reason people come to Indore.", cost: 0, t: 2 },
      { n: "Chappan Dukan", a: "New Palasia", note: "Fifty-six shops of snacks, open all day. The daytime version of Sarafa.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Poha jalebi", w: "Everywhere, from 7am", price: 40, veg: true },
      { n: "Sev with dahi", w: "Sarafa and Chappan Dukan", price: 40, veg: true },
      { n: "Bhutte ka kees", w: "Street stalls, in season", price: 60, veg: true },
      { n: "Garadu", w: "Winter street stalls", price: 60, veg: true },
      { n: "Jalebi with rabdi", w: "Sarafa Bazaar, after 9pm", price: 60, veg: true }
    ],
    tips: [
      "Sarafa is a jewellery market by day and a food street after 9pm. Go hungry, and go late.",
      "Chappan Dukan is the daytime version, near the college, and easier with children.",
      "Indore is the base for both Omkareshwar and Maheshwar, each about two hours out."
    ]
  },
  {
    id: "pachmarhi", name: "Pachmarhi", state: "Madhya Pradesh", code: "PCH",
    lat: 22.4676, lon: 78.4337, tier: 1, air: false, airNote: "Bhopal, 195 km", rail: false, railNote: "Pipariya, 47 km",
    blurb: "The only hill station in Madhya Pradesh: waterfalls, caves and a plateau in the Satpura.",
    aka: ["pachmarhi", "panchmarhi", "satpura", "bee falls", "dhoopgarh", "hill station mp"],
    slow: { n: "Dhoopgarh at sunset", note: "The highest point in the state, and the sun goes down over four ranges." },
    places: [
      { n: "Bee Falls", a: "5km from town", note: "The main waterfall, with a pool below. Busy at weekends and slippery after rain.", cost: 0, t: 0 },
      { n: "Apsara Vihar", a: "2km walk from the falls road", note: "A smaller pool and falls, reached on foot. Much quieter.", cost: 0, t: 0 },
      { n: "Jata Shankar cave", a: "3km", note: "A natural cave shrine with a spring inside. Steep steps down.", cost: 0, t: 1 },
      { n: "Pandav Caves", a: "Town edge", note: "Rock-cut cells said to be the Pandavas' exile home. Five minutes from the road.", cost: 0, t: 1 },
      { n: "Handi Khoh", a: "4km", note: "A sheer ravine with a view straight down. The best short stop in the hills.", cost: 0, t: 1 },
      { n: "Dhoopgarh", a: "8km", note: "The highest point in Madhya Pradesh, and the sunset everyone drives up for.", cost: 0, t: 2 },
      { n: "Satpura tiger reserve safari", a: "Madhai gate", note: "Boat and jeep safaris in the Satpura. A separate day from the hill sights.", cost: 1500, t: 0 }
    ],
    foods: [
      { n: "Poha", w: "Town eateries", price: 40, veg: true },
      { n: "Thali", w: "Restaurants in the main market", price: 150, veg: true },
      { n: "Maggi", w: "Stalls at the falls", price: 60, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Private cars are not allowed on some forest roads. Hire a local jeep for the day.",
      "Dhoopgarh is the sunset point and the highest spot in the state; go an hour before.",
      "Pipariya, 47km below, is the railhead; the drive up takes about an hour and a half."
    ]
  },
  {
    id: "bandhavgarh", name: "Bandhavgarh", state: "Madhya Pradesh", code: "BDG",
    lat: 23.6975, lon: 81.0302, tier: 2, air: false, airNote: "Jabalpur, 165 km", rail: false, railNote: "Umaria, 35 km",
    blurb: "The highest density of tigers in India, under a fort on a cliff.",
    aka: ["bandhavgarh", "tala zone", "umaria", "tiger safari", "bandhavgarh fort", "tiger reserve"],
    slow: { n: "The jungle edge at dusk", note: "Sit outside the gate after the evening jeeps. Alarm calls carry a long way." },
    places: [
      { n: "Tala zone safari", a: "Tala gate", note: "The oldest and best zone, with the fort on the cliff above it. Books out first.", cost: 2000, t: 0 },
      { n: "Magadhi zone safari", a: "Magadhi gate", note: "The newer core zone, and the easiest to get a permit for.", cost: 1800, t: 1 },
      { n: "Bandhavgarh fort", a: "Above Tala", note: "A 10th century fort inside the park, seen from the safari route. Climbing it needs permission.", cost: 0, t: 2 },
      { n: "Shesh Shaiya", a: "Near Tala", note: "A huge reclining Vishnu carved in the rock, with the stream running over it.", cost: 0, t: 2 },
      { n: "Village walk", a: "Tala village", note: "The villages at the gate live off the park. A guide will take you round.", cost: 300, t: 2 },
      { n: "Bandhavgarh museum", a: "Tala", note: "Small, with the park's history and the maharajas' hunting records.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Thali", w: "Tala village restaurants", price: 180, veg: true },
      { n: "Poha", w: "Morning stalls", price: 40, veg: true },
      { n: "Chicken curry", w: "Village eateries", price: 250, veg: false },
      { n: "Chai", w: "Everywhere, from 5am", price: 15, veg: true }
    ],
    tips: [
      "Tala zone permits go 90 days ahead and sell out within minutes. Book the morning slot, not the afternoon.",
      "The park is closed from July to September for the monsoon.",
      "Umaria, 35km away, is the railhead. Jabalpur is the nearest airport, three hours off."
    ]
  },
  {
    id: "gwalior", name: "Gwalior", state: "Madhya Pradesh", code: "GWL",
    lat: 26.2183, lon: 78.1828, tier: 1,
    blurb: "A hill fort of palaces and a city of music, on the road between Delhi and Agra.",
    aka: ["gwalior", "gwalior fort", "jai vilas", "tansen", "scindia", "gwalior fort palace"],
    slow: { n: "The fort wall at sunset", note: "The blue tiles and the city spread below. The light show is a separate ticket." },
    places: [
      { n: "Gwalior Fort", a: "On the hill", note: "The Man Mandir palace inside is the thing: blue tile, courtyards, and a dungeon below.", cost: 75, t: 0 },
      { n: "Sas-Bahu temples", a: "Inside the fort", note: "Two carved temples, a thousand years old, and usually empty.", cost: 0, t: 0 },
      { n: "Jai Vilas Palace", a: "Lashkar", note: "The Scindia palace, with two chandeliers and a silver model train that served dinner.", cost: 100, t: 1 },
      { n: "Tansen's tomb", a: "Hazira", note: "The musician's grave, in a garden with a small music festival every December.", cost: 0, t: 1 },
      { n: "Sun Temple", a: "Morar", note: "A 20th century copy of Konark, built by the Scindias.", cost: 0, t: 1 },
      { n: "Fort light and sound show", a: "Man Mandir", note: "The fort's history told after dark, in the palace courtyard.", cost: 200, t: 2 }
    ],
    foods: [
      { n: "Kachori", w: "Morning stalls in Lashkar", price: 30, veg: true },
      { n: "Bedai", w: "Breakfast places in the old city", price: 50, veg: true },
      { n: "Poha", w: "Everywhere", price: 40, veg: true },
      { n: "Gwalior gud (jaggery)", w: "Sweet shops", price: 50, veg: true }
    ],
    tips: [
      "The fort is 3km up a hill road. Autos and shared buses run from the town, and the walk is steep.",
      "Jai Vilas closes one day a week, usually Monday, and the chandeliers are the reason to go.",
      "Gwalior sits on the Delhi-Chennai line and the Agra road, so it splits a long journey well."
    ]
  },
  {
    id: "maheshwar", name: "Maheshwar", state: "Madhya Pradesh", code: "MHS",
    lat: 22.1762, lon: 75.5872, tier: 1, air: false, airNote: "Indore, 90 km", rail: false, railNote: "Indore, 90 km",
    blurb: "A river town of ghats, temples and handloom workshops, with the Narmada at the door.",
    aka: ["maheshwar", "ahilyabai", "narmada", "maheshwari saree", "sahastradhara", "maheshwar fort"],
    slow: { n: "The ghats at dusk", note: "Steps down to the Narmada, lamps going in, and the fort wall behind you." },
    places: [
      { n: "Maheshwar Fort and Rajrajeshwar temple", a: "Above the ghats", note: "Ahilyabai's fort, with a working temple inside. Free.", cost: 0, t: 0 },
      { n: "Narmada ghats", a: "Below the fort", note: "Long flights of steps, bathing, boats, and the evening aarti.", cost: 0, t: 0 },
      { n: "Maheshwari weaving workshops", a: "Old town lanes", note: "Handlooms in people's front rooms. Buy from the weaver, not the showroom.", cost: 0, t: 1 },
      { n: "Sahastradhara", a: "5km", note: "A spring that falls into the Narmada in a thousand streams. Best in the monsoon.", cost: 0, t: 1 },
      { n: "Ahilya Fort", a: "Above the ghats", note: "The fort's upper terraces, now a hotel, with a view up the river.", cost: 0, t: 1 },
      { n: "Evening aarti", a: "On the ghats", note: "Lamps on the river at dusk, with the whole town on the steps.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Poha", w: "Town eateries", price: 40, veg: true },
      { n: "Malwi thali", w: "Restaurants near the ghats", price: 150, veg: true },
      { n: "Kulfi", w: "Stalls by the fort gate", price: 40, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The ghats are best at the evening aarti. The fort closes for the afternoon.",
      "Maheshwari sarees are cheaper at the weaving workshops than in Indore's shops.",
      "Sahastradhara is 5km out and needs a car or an auto; there is nothing else on that road."
    ]
  },
  {
    id: "jabalpur", name: "Jabalpur", state: "Madhya Pradesh", code: "JLR",
    lat: 23.1815, lon: 79.9864, tier: 1,
    blurb: "Marble rocks over the Narmada, and a river you can raft in the right season.",
    aka: ["jabalpur", "bhedaghat", "dhuandhar", "marble rocks", "narmada", "jabalipuram"],
    slow: { n: "The Narmada at Bhedaghat", note: "Sit on the rocks where the river comes through the gorge. The boats go quiet at dusk." },
    places: [
      { n: "Bhedaghat marble rocks", a: "20km", note: "A boat ride through a gorge of white and grey marble. Fix the fare at the jetty.", cost: 200, t: 0 },
      { n: "Dhuandhar Falls", a: "Bhedaghat", note: "The Narmada dropping into a cloud of spray. Next to the boat jetty.", cost: 0, t: 0 },
      { n: "Chausath Yogini Temple", a: "Bhedaghat", note: "A circular 10th century temple on a hill above the falls.", cost: 0, t: 1 },
      { n: "Rani Durgavati Museum", a: "City", note: "Gond and Kalachuri sculpture, and a gallery on the Rani herself. Closed Mondays.", cost: 20, t: 1 },
      { n: "Madan Mahal Fort", a: "City", note: "A small Gond fort on a rock, with the city under it.", cost: 0, t: 2 },
      { n: "Balancing Rock", a: "Madan Mahal", note: "A boulder the size of a house on a base smaller than itself.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Poha", w: "Morning stalls", price: 40, veg: true },
      { n: "Dal bafla", w: "Malwi thali places", price: 150, veg: true },
      { n: "Kulfi", w: "Street carts", price: 40, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The marble rocks boat ride is best in winter when the water is clear and low.",
      "Bhedaghat is 20km out; autos will wait, or agree a return time.",
      "Dhuandhar is at the same spot as the boats, so do both in one trip."
    ]
  },
  {
    id: "omkareshwar", name: "Omkareshwar", state: "Madhya Pradesh", code: "OMK",
    lat: 22.2456, lon: 76.1506, tier: 1, air: false, airNote: "Indore, 77 km", rail: false, railNote: "Omkareshwar Road, 12 km",
    blurb: "A jyotirlinga on an island shaped like Om, reached by a bridge and a long walk.",
    aka: ["omkareshwar", "jyotirlinga", "omkar mandhata", "narmada", "island temple", "mandhata"],
    slow: { n: "The Narmada from the island", note: "The river runs on both sides of the island. Sit on the north bank at dusk." },
    places: [
      { n: "Omkar Mandhata temple", a: "On the island", note: "The jyotirlinga. Free, busy, and no phones inside.", cost: 0, t: 0 },
      { n: "The footbridge", a: "From the mainland", note: "The walk onto the island over the Narmada. Shops all the way.", cost: 0, t: 0 },
      { n: "Mamleshwar temple", a: "Mainland side", note: "The other half of the jyotirlinga, and the quieter of the two.", cost: 0, t: 1 },
      { n: "Parikrama path", a: "Around the island", note: "A 7km circuit of steps and paths around Mandhata. Start early.", cost: 0, t: 1 },
      { n: "Boat ride", a: "Island ghats", note: "A short loop on the Narmada, with the island from the water.", cost: 100, t: 2 },
      { n: "Evening aarti", a: "On the ghats", note: "Lamps on the river at dusk. Free, and short.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Poha", w: "Shops on the bridge road", price: 40, veg: true },
      { n: "Thali", w: "Island restaurants", price: 150, veg: true },
      { n: "Kachori", w: "Morning stalls", price: 30, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The island is reached on foot over a bridge. Leave the car on the mainland side.",
      "The parikrama is 7km of steps and paths. Do it in the morning, not at noon.",
      "Indore, 77km away, is the nearest airport; Omkareshwar Road station is 12km out."
    ]
  },
  {
    id: "orchha", name: "Orchha", state: "Madhya Pradesh", code: "ORC",
    lat: 25.3519, lon: 78.6405, tier: 1, air: false, airNote: "Gwalior, 120 km", rail: false, railNote: "Jhansi, 18 km",
    blurb: "A Bundela capital of palaces and cenotaphs on the Betwa, with almost nobody in them.",
    aka: ["orchha", "betwa", "jhansi", "bundela", "chhatris", "orchha fort"],
    slow: { n: "The chhatris on the Betwa", note: "Cenotaphs along the river, lit at dusk, with nobody else there." },
    places: [
      { n: "Jehangir Mahal", a: "Inside the fort", note: "The palace Jahangir was given, and the best building in town. Courtyards on courtyards.", cost: 0, t: 0 },
      { n: "Raja Mahal", a: "Inside the fort", note: "The older palace, with murals of Bundela court life still on the walls.", cost: 0, t: 0 },
      { n: "Ram Raja Temple", a: "Orchha village", note: "The only place Ram is worshipped as a king, with a guard of honour. Free.", cost: 0, t: 1 },
      { n: "Laxminarayan Temple", a: "Village edge", note: "A fort-like temple with paintings across the ceiling.", cost: 0, t: 1 },
      { n: "Betwa rafting or boat", a: "Below the chhatris", note: "A short raft in the season, or a boat at sunset.", cost: 800, t: 1 },
      { n: "The chhatris", a: "On the Betwa", note: "Cenotaphs of the Bundela kings along the river. Best at sunset.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Poha", w: "Village eateries", price: 40, veg: true },
      { n: "Dal bafla", w: "Small restaurants near the fort", price: 150, veg: true },
      { n: "Kulfi", w: "Stalls by the fort gate", price: 40, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The monuments are all in one village. Walk it, or hire a cycle for the day.",
      "Jhansi, 18km away, is the railhead, and Gwalior the nearest airport.",
      "The Betwa is good for a raft in the monsoon season, and a boat at sunset any time."
    ]
  },
  {
    id: "chitrakote", name: "Chitrakote Falls", state: "Chhattisgarh", code: "CKR",
    lat: 19.205, lon: 81.7, tier: 1, air: false, airNote: "Jagdalpur, 40 km", rail: false, railNote: "Jagdalpur, 40 km",
    blurb: "The widest waterfall in India, on the Indravati, in the middle of Bastar.",
    aka: ["chitrakote", "chitrakot", "bastar", "jagdalpur", "indravati", "chitrakote falls"],
    slow: { n: "The falls at sunset", note: "The whole river goes over in one curtain. In the evening the light comes through the spray." },
    places: [
      { n: "Chitrakote falls", a: "40km from Jagdalpur", note: "Widest in the country in the monsoon, and swimmable-looking but not safe.", cost: 0, t: 0 },
      { n: "Tirathgarh falls", a: "35km", note: "A stepped fall in the Kanger valley, with steps down to the pools.", cost: 0, t: 1 },
      { n: "Kutumsar caves", a: "Kanger valley", note: "Limestone caves with stalactites. A guide and a torch are compulsory.", cost: 100, t: 1 },
      { n: "Bastar Tribal Museum", a: "Jagdalpur", note: "Dhokra metal, tribal houses and instruments. Small and good.", cost: 0, t: 1 },
      { n: "Indravati boat ride", a: "Below the falls", note: "A short boat under the falls when the water allows.", cost: 100, t: 2 },
      { n: "Bastar Dussehra ground", a: "Jagdalpur", note: "The 75-day festival ground. Empty most of the year, extraordinary in October.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Rice and fish curry", w: "Jagdalpur eateries", price: 150, veg: false },
      { n: "Poha", w: "Morning stalls", price: 40, veg: true },
      { n: "Chila", w: "Local breakfast places", price: 40, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The falls are widest just after the monsoon. October to February is the window.",
      "Jagdalpur, 40km away, is the base for Bastar and the nearest airport.",
      "Kutumsar caves need a guide and a torch, and are shut in the monsoon."
    ]
  },
  {
    id: "raipur", name: "Raipur", state: "Chhattisgarh", code: "RPR",
    lat: 21.2514, lon: 81.6296, tier: 1,
    blurb: "A plain, practical city that most people pass through on the way to Bastar.",
    aka: ["raipur", "chhattisgarh", "naya raipur", "atari", "sirpur"],
    slow: { n: "Telibandha lake", note: "The city's evening walk, with the whole town out and food carts at the gate." },
    places: [
      { n: "Sirpur", a: "80km", note: "Buddhist and Hindu temple ruins on the Mahanadi, from the 6th century. The real reason to stop here.", cost: 0, t: 0 },
      { n: "Mahant Ghasidas Museum", a: "City", note: "Sculpture, tribal material and a natural history gallery. Closed Mondays.", cost: 0, t: 1 },
      { n: "Purkhouti Muktangan", a: "Naya Raipur", note: "An open air museum of Chhattisgarhi village life, built in miniature.", cost: 0, t: 1 },
      { n: "Nandan Van zoo", a: "Naya Raipur", note: "A large zoo and safari park. Good with children, hot at midday.", cost: 50, t: 1 },
      { n: "Rajiv Smriti Van", a: "City", note: "A memorial park with a lake, and the city's quietest hour.", cost: 0, t: 2 },
      { n: "Telibandha lake", a: "City centre", note: "The evening promenade, with street food at the gate.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Chila", w: "Breakfast stalls", price: 40, veg: true },
      { n: "Faraa", w: "Local eateries", price: 50, veg: true },
      { n: "Aamat", w: "Chhattisgarhi restaurants", price: 80, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Raipur is a stopover, not a destination. Sirpur's temples, 80km away, are the real draw.",
      "The airport is 15km out, and the trains are the better way on to Bastar.",
      "Chhattisgarhi food is rice-heavy and mild. Try aamat once."
    ]
  },
  {
    id: "ranchi", name: "Ranchi", state: "Jharkhand", code: "IXR",
    lat: 23.3441, lon: 85.3096, tier: 1,
    blurb: "Waterfalls, a plateau at 650 metres, and the base for the state's forests.",
    aka: ["ranchi", "hundru", "dassam", "patratu", "chhota nagpur", "jharkhand"],
    slow: { n: "Ranchi lake at dusk", note: "A small lake in the middle of town with a path round it and almost nobody on it." },
    places: [
      { n: "Dassam Falls", a: "40km", note: "The Kanchi river going over a ledge in ten streams. Best just after the monsoon.", cost: 0, t: 0 },
      { n: "Hundru Falls", a: "45km", note: "The Subarnarekha dropping 98 metres. Steps down, and slippery.", cost: 0, t: 0 },
      { n: "Patratu Valley", a: "35km", note: "The road itself is the attraction: switchbacks over a reservoir.", cost: 0, t: 1 },
      { n: "Jagannath Temple", a: "Dhurwa", note: "A copy of the Puri temple, built by the local royal family.", cost: 0, t: 1 },
      { n: "Rock Garden", a: "Kanke road", note: "Small, shaded, and good with children.", cost: 20, t: 2 },
      { n: "Ranchi Lake", a: "City centre", note: "The evening walk, with food carts at the gate.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Litti chokha", w: "Street carts and small eateries", price: 60, veg: true },
      { n: "Dhuska", w: "Breakfast stalls", price: 40, veg: true },
      { n: "Thekua", w: "Sweet shops", price: 30, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The waterfalls are at their best just after the monsoon, and genuinely dangerous in full flow.",
      "Patratu is a drive, not a walk. Half a day with a car.",
      "Ranchi is the base for Netarhat and Betla, both a long drive out."
    ]
  },
  {
    id: "netarhat", name: "Netarhat", state: "Jharkhand", code: "NTH",
    lat: 23.4814, lon: 84.2681, tier: 1, air: false, airNote: "Ranchi, 155 km", rail: false, railNote: "Ranchi, 155 km",
    blurb: "The queen of Chhota Nagpur: a plateau of pines with a sunrise over four hundred kilometres.",
    aka: ["netarhat", "chhota nagpur", "magnolia point", "pine forest", "pat region"],
    slow: { n: "The pine walk", note: "A path through planted pines at the edge of the plateau. Cold mornings, no shops." },
    places: [
      { n: "Netarhat sunrise point", a: "Town edge", note: "The plateau drops away and you can see for a hundred kilometres on a clear morning.", cost: 0, t: 0 },
      { n: "Lower Ghaghri falls", a: "10km", note: "A tall fall in the forest, reached by a rough road and a short walk.", cost: 0, t: 1 },
      { n: "Upper Ghaghri falls", a: "8km", note: "The smaller of the two, and easier to reach.", cost: 0, t: 1 },
      { n: "Pine forest", a: "Around the town", note: "Planted pines on the plateau edge. Free, and quiet all day.", cost: 0, t: 1 },
      { n: "Magnolia Point", a: "2km", note: "The sunset point, and the best place to end the day.", cost: 0, t: 2 },
      { n: "Koel river view", a: "On the Ranchi road", note: "The river far below the plateau, seen from the road.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Dhuska", w: "Town eateries", price: 40, veg: true },
      { n: "Litti", w: "Small stalls", price: 50, veg: true },
      { n: "Maggi", w: "Stalls at the points", price: 60, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The sunrise point needs a 5am start. The hotel will arrange a jeep.",
      "It is a small hill town with a handful of rooms, so book ahead in season.",
      "Ranchi, 155km away, is the airport and the railhead. The drive takes about four hours."
    ]
  },
  {
    id: "deoghar", name: "Deoghar", state: "Jharkhand", code: "DGH",
    lat: 24.4823, lon: 86.6993, tier: 1,
    blurb: "One of the twelve jyotirlingas, in a temple town that fills to bursting for Shravan.",
    aka: ["deoghar", "baidyanath", "baba dham", "shravan", "satsang", "baba baidyanath"],
    slow: { n: "The temple lane at dawn", note: "Before the queue forms, the lane is just shops and bells." },
    places: [
      { n: "Baidyanath Temple", a: "Deoghar", note: "The jyotirlinga. Phones and leather outside, and the queue moves early.", cost: 0, t: 0 },
      { n: "Trikut hills ropeway", a: "20km", note: "A cable car up to a hill temple, with the plains below.", cost: 200, t: 0 },
      { n: "Satsang Ashram", a: "Deoghar", note: "The ashram that made the town famous. Quiet gardens, free to walk.", cost: 0, t: 1 },
      { n: "Naulakha Temple", a: "Deoghar", note: "A white temple said to have cost nine lakh rupees in 1940.", cost: 0, t: 1 },
      { n: "Tapovan", a: "10km", note: "Caves and a spring where the Pandavas are said to have bathed.", cost: 0, t: 1 },
      { n: "Basukinath", a: "45km", note: "The second temple of the Shravan pilgrimage, quieter than Baidyanath.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Litti chokha", w: "Temple lane stalls", price: 60, veg: true },
      { n: "Peda", w: "Sweet shops near the temple", price: 40, veg: true },
      { n: "Kachori", w: "Morning stalls", price: 30, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "In Shravan, July to August, the town is jammed with kanwarias walking to the temple. Book early or avoid it.",
      "Phones, leather and bags stay outside the temple. Lockers are at the gate.",
      "Deoghar has an airport with flights from Kolkata and Delhi, and a railway station in town."
    ]
  },
  {
    id: "patna", name: "Patna", state: "Bihar", code: "PAT",
    lat: 25.5941, lon: 85.1376, tier: 1,
    blurb: "A river city with 2,500 years under it, and very little of it on show.",
    aka: ["patna", "patliputra", "ganga", "bihar", "golghar", "nalanda"],
    slow: { n: "Gandhi Ghat at dusk", note: "The Ganga is a kilometre wide here. Sit on the steps and watch it go." },
    places: [
      { n: "Golghar", a: "Gandhi Maidan", note: "The 1786 granary with a spiral stair and the best view of the river.", cost: 20, t: 0 },
      { n: "Nalanda ruins", a: "90km", note: "The oldest university in the world, in brick. A long half day from Patna.", cost: 0, t: 0 },
      { n: "Bihar Museum", a: "Bailey road", note: "The best museum in eastern India, and the reason to give Patna a day.", cost: 100, t: 1 },
      { n: "Patna Museum", a: "Budh marg", note: "The old colonial museum, with the Didarganj Yakshi inside.", cost: 20, t: 1 },
      { n: "Takht Sri Patna Sahib", a: "Old city", note: "The gurdwara where Guru Gobind Singh was born. Free, and the langar is open to all.", cost: 0, t: 1 },
      { n: "Gandhi Ghat", a: "On the Ganga", note: "Steps down to the river, and a boat if you want one at sunset.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Litti chokha", w: "Street carts everywhere", price: 60, veg: true },
      { n: "Sattu paratha", w: "Breakfast stalls", price: 50, veg: true },
      { n: "Khaja", w: "Sweet shops in the old city", price: 40, veg: true },
      { n: "Thekua", w: "Sweet shops", price: 30, veg: true }
    ],
    tips: [
      "The Bihar Museum is worth half a day on its own, and costs almost nothing.",
      "Nalanda and Rajgir are 90km out. Stay in Rajgir rather than doing it as a day trip.",
      "The Ganga at Gandhi Ghat is the evening; the boatmen will find you."
    ]
  },
  {
    id: "rajgir", name: "Rajgir", state: "Bihar", code: "RJG",
    lat: 25.0278, lon: 85.4204, tier: 1, air: false, airNote: "Patna, 100 km",
    blurb: "Buddhist hills, a ropeway, and hot springs at the bottom of them.",
    aka: ["rajgir", "rajgriha", "nalanda", "griddhakuta", "vishwa shanti stupa", "bihar"],
    slow: { n: "The hot springs", note: "The town's springs run hot all year and locals bathe at dawn. Free." },
    places: [
      { n: "Vishwa Shanti Stupa", a: "Ratnagiri hill", note: "The ropeway up to the white stupa, with the valley on both sides.", cost: 100, t: 0 },
      { n: "Griddhakuta hill", a: "Rajgir", note: "Where the Buddha preached the Lotus Sutra. A climb, and a small shrine at the top.", cost: 0, t: 0 },
      { n: "Nalanda ruins", a: "12km", note: "The brick university, with its monasteries and stupas. Two hours minimum.", cost: 300, t: 1 },
      { n: "Nalanda museum", a: "Beside the ruins", note: "Bronzes and sculpture from the site. Closed Fridays.", cost: 0, t: 1 },
      { n: "Hot springs", a: "Town centre", note: "Several pools at different temperatures, all free.", cost: 0, t: 1 },
      { n: "Venu Vana", a: "Rajgir", note: "The bamboo grove where the Buddha taught. Quiet, and half overgrown.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Litti", w: "Town stalls", price: 50, veg: true },
      { n: "Khaja", w: "Sweet shops", price: 40, veg: true },
      { n: "Thali", w: "Restaurants near the bus stand", price: 120, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The ropeway runs up to the stupa and is the easiest way up the hill. It closes in bad weather.",
      "Nalanda is 12km away and the ruins need two hours. Do it in the morning.",
      "The hot springs are free and genuinely hot. Locals bathe at dawn."
    ]
  },
  {
    id: "vaishali", name: "Vaishali", state: "Bihar", code: "VSH",
    lat: 25.6866, lon: 85.1325, tier: 1, air: false, airNote: "Patna, 55 km",
    blurb: "Where the Buddha preached his last sermon, and where the world's first republic ran.",
    aka: ["vaishali", "licchavi", "ashokan pillar", "ambapali", "bihar ruins"],
    slow: { n: "The relic stupa", note: "A brick mound in a field with a fence around it. Nobody else, most days." },
    places: [
      { n: "Ashokan pillar and stupa", a: "Vaishali", note: "The lion capital still on its pillar, in a small fenced park.", cost: 25, t: 0 },
      { n: "Relic stupa", a: "Vaishali", note: "Where the Buddha's ashes were enshrined. A plain brick mound, and free.", cost: 0, t: 0 },
      { n: "Vishwa Shanti Stupa", a: "Vaishali", note: "The Japanese-built stupa, the newest and best-kept thing here.", cost: 0, t: 1 },
      { n: "Abhishek Pushkarini", a: "Vaishali", note: "The coronation tank, with steps on all sides.", cost: 0, t: 1 },
      { n: "Vaishali museum", a: "Near the pillar", note: "Small, with seals and figurines from the republic's diggings.", cost: 5, t: 1 },
      { n: "Bawan Pokhar temples", a: "Vaishali", note: "A cluster of old temples around a tank, still in use.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Litti", w: "Village stalls", price: 50, veg: true },
      { n: "Khaja", w: "Sweet shops on the Patna road", price: 40, veg: true },
      { n: "Thali", w: "Small eateries", price: 120, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Vaishali is small. Half a day covers it and it pairs easily with Patna.",
      "The Japanese stupa is the newest thing here and has the best view over the fields.",
      "There is almost nowhere to stay. Most people come out from Patna and go back."
    ]
  },
  {
    id: "sundarbans", name: "Sundarbans", state: "West Bengal", code: "SDB",
    lat: 21.9497, lon: 88.9, tier: 2, air: false, airNote: "Kolkata, 110 km", rail: false, railNote: "Canning, 50 km",
    blurb: "Mangrove channels, a tiger you will almost certainly not see, and villages that live with the tide.",
    aka: ["sundarbans", "sundarban", "gadkhali", "mangroves", "tiger reserve", "bon bibi"],
    slow: { n: "The boat at dawn", note: "The channels are flat and brown and completely silent apart from the birds." },
    places: [
      { n: "Boat safari", a: "From Gadkhali or the lodge", note: "The only way in. Permits and a guide are booked with the boat.", cost: 1500, t: 0 },
      { n: "Sajnekhali watchtower", a: "Inside the reserve", note: "The main watchtower, with mudflats and crocodiles below.", cost: 0, t: 1 },
      { n: "Dobanki canopy walk", a: "Inside the reserve", note: "A raised walkway through the mangroves. The best short stop on the boat route.", cost: 0, t: 1 },
      { n: "Sudhanyakhali watchtower", a: "Inside the reserve", note: "The other big watchtower, over a freshwater pond.", cost: 0, t: 1 },
      { n: "Village walk", a: "Dayapur or Bali", note: "Fishing villages, a school, and the embankment that holds the tide back.", cost: 0, t: 2 },
      { n: "Bon Bibi temple", a: "Near the villages", note: "The shrine to the forest goddess that both Hindus and Muslims here pray to.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Rice and fish curry", w: "Lodge kitchens and village eateries", price: 150, veg: false },
      { n: "Prawn curry", w: "Lodges, on request", price: 300, veg: false },
      { n: "Chingri malai", w: "Bengali restaurants on the way in", price: 350, veg: false },
      { n: "Chai", w: "Village stalls", price: 15, veg: true }
    ],
    tips: [
      "Everything is by boat, and the boat, permit and guide are booked through the lodge. Sort it before you arrive.",
      "The park shuts for parts of the monsoon, and the tiger is almost never seen. Go for the forest, not the cat.",
      "Gadkhali is the last road point. The boat starts from there and the drive from Kolkata is about three hours."
    ]
  },
  {
    id: "shantiniketan", name: "Shantiniketan", state: "West Bengal", code: "SNK",
    lat: 23.6781, lon: 87.6813, tier: 1, air: false, airNote: "Kolkata, 165 km",
    blurb: "Tagore's university town, with red-earth paths and a festival that empties the city into it.",
    aka: ["shantiniketan", "santiniketan", "bolpur", "tagore", "visva bharati", "poush mela"],
    slow: { n: "The red-earth paths", note: "The campus roads are unpaved and shaded, and nobody is in a hurry." },
    places: [
      { n: "Visva Bharati campus", a: "Shantiniketan", note: "Tagore's university. Open to walk, with the classrooms under the trees.", cost: 0, t: 0 },
      { n: "Tagore's house (Uttarayan)", a: "Campus", note: "The house he lived and died in, kept as a museum. Closed on some weekdays.", cost: 50, t: 1 },
      { n: "Kala Bhavana", a: "Campus", note: "The art school, with murals by Nandalal Bose and Ramkinkar Baij around it.", cost: 0, t: 1 },
      { n: "Amar Kutir", a: "On the Kopai", note: "The handicraft cooperative on the river bank. Leather, batik and cane.", cost: 0, t: 1 },
      { n: "Poush Mela ground", a: "Shantiniketan", note: "The fairground for the December festival. Empty most of the year, and enormous in Poush.", cost: 0, t: 2 },
      { n: "Kopai river", a: "Near Amar Kutir", note: "The shallow river Tagore wrote about. Good at sunset, and good for a walk.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Bengali thali", w: "Restaurants near the campus", price: 150, veg: false },
      { n: "Mishti doi", w: "Sweet shops in Bolpur", price: 30, veg: true },
      { n: "Sandesh", w: "Sweet shops", price: 40, veg: true },
      { n: "Chai", w: "Stalls on the campus road", price: 15, veg: true }
    ],
    tips: [
      "Poush Mela in late December is the big event. Book months ahead or come a different week.",
      "The campus is a working university, not a museum. Keep to the roads and the houses that are open.",
      "Bolpur is the railway station, 3km away, with autos into Shantiniketan."
    ]
  },
  {
    id: "kalimpong", name: "Kalimpong", state: "West Bengal", code: "KPG",
    lat: 27.066, lon: 88.4695, tier: 2, air: false, airNote: "Bagdogra, 80 km",
    blurb: "A quieter hill town than Darjeeling, with monasteries, nurseries and Kanchenjunga on a clear day.",
    aka: ["kalimpong", "durpin", "deolo", "orchid nursery", "kanchenjunga view", "kalimpong hills"],
    slow: { n: "Deolo Hill at dawn", note: "The ridge above town, with Kanchenjunga on one side and the Teesta on the other." },
    places: [
      { n: "Deolo Hill", a: "Above town", note: "The sunrise point and the highest spot around. A shared jeep goes up at 5am.", cost: 0, t: 0 },
      { n: "Durpin Monastery", a: "Durpin hill", note: "A Tibetan monastery with a view over the whole town.", cost: 0, t: 1 },
      { n: "Orchid and cactus nurseries", a: "Around town", note: "Kalimpong's trade for a century. Cheap plants, and they will pack them.", cost: 0, t: 1 },
      { n: "Mangal Dham", a: "Town", note: "A large white temple with a garden, and almost no visitors.", cost: 0, t: 1 },
      { n: "Kalimpong market", a: "Town centre", note: "Two floors of vegetables, dried fish and hill produce. Best before noon.", cost: 0, t: 2 },
      { n: "Rishi Road", a: "Above the market", note: "The old British bungalow road, now guesthouses with gardens.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Momos", w: "Stalls around the market", price: 60, veg: true },
      { n: "Thukpa", w: "Tibetan eateries", price: 80, veg: true },
      { n: "Sel roti", w: "Morning stalls", price: 30, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Deolo is the sunrise point. Shared jeeps go up early and come back after an hour.",
      "The nurseries are the town's real trade. Orchids and cactus are far cheaper here than in Darjeeling.",
      "Bagdogra, 80km away, is the airport. Shared jeeps run from Siliguri, about three hours."
    ]
  },
  {
    id: "digha", name: "Digha", state: "West Bengal", code: "DIG",
    lat: 21.6271, lon: 87.5092, tier: 1, air: false, airNote: "Kolkata, 185 km",
    blurb: "Bengal's beach: a long flat sand, a promenade, and fried fish on the way back.",
    aka: ["digha", "new digha", "talsari", "shankarpur", "beach bengal", "digha beach"],
    slow: { n: "The promenade at sunset", note: "The whole town walks the sea wall at dusk. Fried fish and ice cream on the way." },
    places: [
      { n: "Digha beach", a: "Old Digha", note: "Wide, flat and crowded. The shelf drops fast, so stay shallow.", cost: 0, t: 0 },
      { n: "Marine Aquarium", a: "New Digha", note: "Small, and good with children on a hot afternoon.", cost: 50, t: 1 },
      { n: "Amarabati Park", a: "New Digha", note: "Shaded gardens with a lake, right by the beach.", cost: 20, t: 1 },
      { n: "Talsari beach", a: "10km", note: "The quieter beach at the Odisha border, with red crabs and casuarina.", cost: 0, t: 1 },
      { n: "New Digha promenade", a: "New Digha", note: "The sea wall walk, and where the town's evenings happen.", cost: 0, t: 2 },
      { n: "Shankarpur fishing harbour", a: "12km", note: "Boats coming in, and the fish market that goes with them.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Fried fish", w: "Beach stalls", price: 150, veg: false },
      { n: "Crab curry", w: "Bengali restaurants", price: 300, veg: false },
      { n: "Bengali thali", w: "Restaurants in New Digha", price: 150, veg: false },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The sea is dangerous here: the shelf drops fast and there are no lifeguards. Stay in the shallows.",
      "New Digha is cleaner than old Digha, and both are packed at weekends.",
      "The train from Howrah takes about three hours, and the station is at the edge of town."
    ]
  },
  {
    id: "pelling", name: "Pelling", state: "Sikkim", code: "PLG",
    lat: 27.3, lon: 88.2333, tier: 2, air: false, airNote: "Bagdogra, 130 km", rail: false, railNote: "New Jalpaiguri, 125 km",
    blurb: "Kanchenjunga from a ridge, with a ruined palace and a monastery above the town.",
    aka: ["pelling", "pemayangtse", "kanchenjunga", "yuksom", "west sikkim", "rabdentse"],
    slow: { n: "The ridge at dawn", note: "Kanchenjunga turns pink before the sun reaches the town. Free, and worth the alarm." },
    places: [
      { n: "Pemayangtse Monastery", a: "Above the town", note: "The oldest monastery in Sikkim, with a wooden model of the heavenly palace inside.", cost: 20, t: 0 },
      { n: "Rabdentse ruins", a: "2km walk", note: "The old royal capital, now a ruin on a ridge. A walk through forest to reach it.", cost: 0, t: 1 },
      { n: "Khecheopalri lake", a: "30km", note: "A sacred lake where leaves are said never to float. A short walk from the road.", cost: 0, t: 1 },
      { n: "Sangachoeling Monastery", a: "A 45 minute walk", note: "The second oldest monastery, up through the forest. Quiet and mostly empty.", cost: 0, t: 1 },
      { n: "Pelling skywalk", a: "Town edge", note: "A glass walkway over the ridge with the valley below.", cost: 50, t: 2 },
      { n: "Rimbi falls", a: "12km", note: "A roadside waterfall with a small park around it.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Momos", w: "Town eateries", price: 60, veg: true },
      { n: "Gundruk soup", w: "Local kitchens", price: 80, veg: true },
      { n: "Thukpa", w: "Tibetan eateries", price: 90, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Kanchenjunga is clearest at dawn between October and December.",
      "Yuksom, the old capital and the start of the Kanchenjunga trek, is an hour further and worth a night.",
      "Shared jeeps from Siliguri take about five hours, and the last stretch is slow."
    ]
  },
  {
    id: "lachung", name: "Lachung", state: "Sikkim", code: "LCH",
    lat: 27.6897, lon: 88.7444, tier: 2, air: false, airNote: "Bagdogra, 200 km", rail: false, railNote: "New Jalpaiguri, 195 km",
    blurb: "A wooden village high in the Lachung valley, with rhododendrons below and snow within reach.",
    aka: ["lachung", "yumthang", "north sikkim", "zero point", "lachen", "yumthang valley"],
    slow: { n: "The village at dusk", note: "Wooden houses, woodsmoke and a river running through the middle of it." },
    places: [
      { n: "Yumthang valley", a: "25km", note: "The valley of flowers, best in April and May for rhododendrons, and snow in winter.", cost: 0, t: 0 },
      { n: "Hot springs at Yumthang", a: "At the valley", note: "A small pool by the river, and the only warm thing at 3,500m.", cost: 0, t: 0 },
      { n: "Zero Point", a: "Further up the valley", note: "The road ends at the snow line. Closed in deep winter.", cost: 0, t: 1 },
      { n: "Lachung Monastery", a: "In the village", note: "A small Nyingma monastery above the houses.", cost: 0, t: 1 },
      { n: "Naga falls", a: "On the road in", note: "A roadside fall between Chungthang and Lachung.", cost: 0, t: 2 },
      { n: "Bhim nala falls", a: "On the road in", note: "The other roadside stop, with tea stalls in summer.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Momos", w: "Homestay kitchens", price: 70, veg: true },
      { n: "Gundruk", w: "Homestay kitchens", price: 80, veg: true },
      { n: "Thukpa", w: "Village eateries", price: 90, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Outsiders need an inner line permit for north Sikkim. The tour operator arranges it with the booking.",
      "Yumthang is best in April and May for the rhododendrons, and in January and February for snow.",
      "It sits around 2,700 metres and is cold year round. Carry layers even in summer."
    ]
  },
  {
    id: "guwahati", name: "Guwahati", state: "Assam", code: "GAU",
    lat: 26.1445, lon: 91.7362, tier: 1,
    blurb: "The gateway to the northeast: a temple on a hill, a river island, and the best food in Assam.",
    aka: ["guwahati", "kamakhya", "brahmaputra", "assam", "paltan bazaar", "gauhati"],
    slow: { n: "The Brahmaputra at dusk", note: "The river is a kilometre wide here. Sit on the bank at Uzan Bazaar and watch it go." },
    places: [
      { n: "Kamakhya Temple", a: "Nilachal hill", note: "The big Shakti temple above the river. Queues are long, mornings shorter.", cost: 0, t: 0 },
      { n: "Umananda Temple", a: "Peacock island, by ferry", note: "A small island temple in the middle of the Brahmaputra. Ferry from Uzan Bazaar.", cost: 30, t: 1 },
      { n: "Assam State Museum", a: "Ganga Path", note: "Sculpture, tribal material and the state's history. Closed Mondays.", cost: 20, t: 1 },
      { n: "Srimanta Sankaradeva Kalakshetra", a: "Panjabari", note: "A cultural complex with reconstructed Assamese villages.", cost: 0, t: 1 },
      { n: "Fancy Bazaar and Paltan Bazaar", a: "Old city", note: "Assam silk, tea, and everything else, in two long streets.", cost: 0, t: 2 },
      { n: "Brahmaputra sunset cruise", a: "Uzan Bazaar jetty", note: "An hour on the river as the sun goes down.", cost: 500, t: 2 }
    ],
    foods: [
      { n: "Masor tenga", w: "Assamese restaurants in the old city", price: 200, veg: false },
      { n: "Khar", w: "Assamese thali places", price: 150, veg: true },
      { n: "Pitha", w: "Morning stalls", price: 40, veg: true },
      { n: "Assam tea", w: "Tea stalls everywhere", price: 30, veg: true }
    ],
    tips: [
      "Kamakhya is busiest at Ambubachi in June, when the queue runs for hours. Any other month is easier.",
      "The Brahmaputra cruises leave from Uzan Bazaar around sunset. Book at the jetty in the afternoon.",
      "Guwahati is the air and rail hub for the whole northeast, so it is the natural first and last stop."
    ]
  },
  {
    id: "majuli", name: "Majuli", state: "Assam", code: "MJI",
    lat: 26.95, lon: 94.1667, tier: 1, air: false, airNote: "Jorhat, 20 km", rail: false, railNote: "Jorhat, 20 km",
    blurb: "The largest river island in the world, with monasteries, mask makers and almost no traffic.",
    aka: ["majuli", "majuli island", "satra", "jorhat", "brahmaputra island", "kamalabari"],
    slow: { n: "The island road", note: "Flat, empty, and lined with water on both sides. A bicycle is the right speed." },
    places: [
      { n: "Kamalabari Satra", a: "Majuli", note: "The best known of the island's monasteries, with chanting in the morning.", cost: 0, t: 0 },
      { n: "The Brahmaputra ferry", a: "Nimati Ghat to Kamalabari", note: "An hour on the river, with the island coming up out of the water.", cost: 20, t: 0 },
      { n: "Samaguri Satra mask workshop", a: "Majuli", note: "Where the island's masks are made, by hand, by one family. A small donation.", cost: 100, t: 1 },
      { n: "Auniati Satra", a: "Majuli", note: "The oldest satra, with a museum of Assamese artefacts.", cost: 0, t: 1 },
      { n: "Mishing village walk", a: "Along the river", note: "Stilt houses, weaving, and rice beer if you are offered it.", cost: 0, t: 1 },
      { n: "The island's western tip", a: "Near Kamalabari", note: "Where the sun sets over the Brahmaputra. Free.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Apong (rice beer)", w: "Mishing villages", price: 50, veg: true },
      { n: "Fish curry", w: "Island eateries", price: 150, veg: false },
      { n: "Pitha", w: "Morning stalls near the ghat", price: 40, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The ferry from Nimati Ghat near Jorhat is the way in, and it takes about an hour.",
      "Ferries stop at dusk and slow down in the monsoon. Check the last crossing before you go.",
      "Hire a bicycle or a scooter on the island. There is almost no traffic and the roads are flat."
    ]
  },
  {
    id: "manas", name: "Manas", state: "Assam", code: "MNS",
    lat: 26.7167, lon: 91.0, tier: 2, air: false, airNote: "Guwahati, 175 km",
    blurb: "A tiger reserve and a UNESCO site on the Bhutan border, with almost no visitors.",
    aka: ["manas", "manas national park", "barpeta", "assam tiger", "bodo", "manas tiger reserve"],
    slow: { n: "The Manas river", note: "The river that names the park, running out of Bhutan. Cold, clear, and empty." },
    places: [
      { n: "Jeep safari", a: "Bansbari range", note: "The main range, with grassland, rhinos and tigers. Morning is the slot.", cost: 1500, t: 0 },
      { n: "Boat safari", a: "On the Manas", note: "A slow drift down the river, with birds and the Bhutan hills ahead.", cost: 1000, t: 1 },
      { n: "Manas Maozigendri ecocamp", a: "Near the gate", note: "A community-run camp with guides from the villages. Worth using.", cost: 0, t: 1 },
      { n: "Bansbari gate", a: "Park entrance", note: "The forest office, the permits and the start of the tracks.", cost: 0, t: 1 },
      { n: "The Bhutan foothills", a: "Park boundary", note: "The park runs into Bhutan. The hills are visible from the river.", cost: 0, t: 2 },
      { n: "Village walk", a: "Around Bansbari", note: "Bodo villages at the park edge, and the fields between them.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Fish curry", w: "Village eateries near the gate", price: 150, veg: false },
      { n: "Rice beer", w: "Bodo village homes", price: 50, veg: true },
      { n: "Pitha", w: "Morning stalls", price: 40, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Permits come from the forest office at Barpeta Road or at Mothanguri, and the park is closed in the monsoon.",
      "It is genuinely quiet. Some days you will be the only jeep on the track.",
      "Barpeta Road, 40km away, is the railhead and the last place with proper shops."
    ]
  },
  {
    id: "sohra", name: "Sohra (Cherrapunji)", state: "Meghalaya", code: "CHR",
    lat: 25.2702, lon: 91.7323, tier: 1, air: false, airNote: "Shillong, 55 km",
    blurb: "The wettest place on earth, with living root bridges and waterfalls off the plateau edge.",
    aka: ["cherrapunji", "sohra", "cherrapunjee", "root bridge", "nohkalikai", "mawsmai", "meghalaya"],
    slow: { n: "The plateau edge", note: "The land stops and the plain starts, a kilometre below. Clouds come up the cliff in the afternoon." },
    places: [
      { n: "Nohkalikai Falls", a: "7km from Sohra", note: "India's tallest plunge waterfall, straight off the plateau. Best in the monsoon.", cost: 30, t: 0 },
      { n: "Double decker root bridge", a: "Nongriat, a long descent", note: "3,500 steps down and back. The bridge is grown, not built, and worth every step.", cost: 0, t: 0 },
      { n: "Mawsmai Caves", a: "6km", note: "Limestone caves with a lit path through them. A short stop.", cost: 30, t: 1 },
      { n: "Seven Sisters Falls", a: "On the Shillong road", note: "Seven streams in the monsoon, one in winter. Best from June to September.", cost: 0, t: 1 },
      { n: "Wei Sawdong Falls", a: "Near Sohra", note: "A three-tier fall with a rough path down. Quieter than Nohkalikai.", cost: 0, t: 1 },
      { n: "Sohra market", a: "Town", note: "The local market, with dried fish and Khasi produce.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Jadoh", w: "Khasi eateries in Sohra", price: 120, veg: false },
      { n: "Doh khleh", w: "Local kitchens", price: 150, veg: false },
      { n: "Momos", w: "Stalls near the caves", price: 60, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The double decker root bridge is 3,500 steps down and the same back up. Start early, take water, and skip it if it is raining hard.",
      "In the monsoon the falls are enormous and the trails are genuinely slippery.",
      "Shillong, 55km away, is the airport and the usual base. Shared taxis run both ways."
    ]
  },
  {
    id: "dawki", name: "Dawki", state: "Meghalaya", code: "DWI",
    lat: 25.1856, lon: 92.0236, tier: 1, air: false, airNote: "Shillong, 80 km",
    blurb: "A river so clear the boats look like they are floating on air, on the Bangladesh border.",
    aka: ["dawki", "umngot", "shnongpdeng", "mawlynnong", "india bangladesh border", "umngot river"],
    slow: { n: "The Umngot in the morning", note: "Before the boats start, the water is glass and you can see every stone on the bottom." },
    places: [
      { n: "Umngot river boat ride", a: "Dawki", note: "The clearest water in India. Boats are cheapest early, before the day trippers.", cost: 500, t: 0 },
      { n: "Shnongpdeng", a: "7km upriver", note: "The quieter stretch, with camping and swimming in the same water.", cost: 0, t: 1 },
      { n: "Mawlynnong village", a: "30km", note: "The cleanest village in Asia, with a sky walk over the plain.", cost: 0, t: 1 },
      { n: "Riwai living root bridge", a: "Near Mawlynnong", note: "The easiest root bridge to reach, a short walk from the road.", cost: 0, t: 1 },
      { n: "Dawki suspension bridge", a: "Town", note: "The old bridge over the Umngot, with the border post beside it.", cost: 0, t: 2 },
      { n: "Tamabil border haat", a: "At the border", note: "The weekly market where traders cross from Bangladesh. Check the day.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Momos", w: "Stalls by the river", price: 60, veg: true },
      { n: "Jadoh", w: "Khasi eateries", price: 120, veg: false },
      { n: "Fish curry", w: "Riverside shacks", price: 150, veg: false },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The water is clearest between November and February, and boats are cheapest in the morning.",
      "Shnongpdeng, 7km upriver, is quieter than Dawki town and has the better camping.",
      "Mawlynnong is 30km away and usually done on the same loop. Start early to fit both."
    ]
  },
  {
    id: "tawang", name: "Tawang", state: "Arunachal Pradesh", code: "TAW",
    lat: 27.5859, lon: 91.8594, tier: 2, air: false, airNote: "Guwahati, 450 km", air: false, airNote: "Guwahati, 450 km", rail: false, railNote: "Guwahati, 450 km",
    blurb: "A monastery at 3,000 metres, a lake above it, and a road that takes two days to reach.",
    aka: ["tawang", "tawang monastery", "arunachal", "sela pass", "bumla", "madhuri lake"],
    slow: { n: "The monastery courtyard", note: "The largest monastery in India, and the town moves around it. Quiet at first light." },
    places: [
      { n: "Tawang Monastery", a: "Tawang", note: "The second largest in the world after Lhasa, and the centre of the town.", cost: 0, t: 0 },
      { n: "Sela Pass", a: "On the road in", note: "4,200 metres, a frozen lake, and the gate between two worlds. Closes in heavy snow.", cost: 0, t: 0 },
      { n: "Madhuri Lake (Sangetsar)", a: "35km", note: "A lake with dead trees standing in it, at 3,700 metres.", cost: 0, t: 1 },
      { n: "Nuranang Falls", a: "On the road in", note: "A tall fall beside the road at Jang. A short stop.", cost: 0, t: 1 },
      { n: "Tawang War Memorial", a: "Tawang", note: "The 1962 war memorial, with a small museum and the names on the wall.", cost: 0, t: 1 },
      { n: "Bumla Pass", a: "37km, with a permit", note: "The border pass with China. Indians need a permit and a guide.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Momos", w: "Town eateries", price: 70, veg: true },
      { n: "Thukpa", w: "Tibetan kitchens", price: 90, veg: true },
      { n: "Butter tea", w: "Monastery tea shops", price: 30, veg: true },
      { n: "Rice with dal", w: "Small restaurants", price: 100, veg: true }
    ],
    tips: [
      "Indians need an inner line permit and foreigners a protected area permit. Get it in Guwahati or Tezpur before you set out.",
      "Sela Pass sits at 4,200 metres and shuts in heavy snow. Check the road status before leaving Dirang.",
      "The drive from Guwahati is two days with a night at Dirang or Bomdila. Do not try it in one."
    ]
  },
  {
    id: "ziro", name: "Ziro", state: "Arunachal Pradesh", code: "ZRO",
    lat: 27.5921, lon: 93.8375, tier: 1, air: false, airNote: "Guwahati, 450 km", rail: false, railNote: "Naharlagun, 100 km",
    blurb: "A valley of rice fields and Apatani villages, with pine hills all around it.",
    aka: ["ziro", "ziro valley", "apatani", "arunachal", "hapoli", "ziro music festival"],
    slow: { n: "The rice fields", note: "Flat paddy between pine hills, worked by hand, with fish in the water." },
    places: [
      { n: "Apatani villages", a: "Hong, Hija, Bamin", note: "Large villages of bamboo houses, with the tribe's own council and rules.", cost: 0, t: 0 },
      { n: "Rice field walk", a: "Across the valley", note: "Paths between the paddies. Best in the planting season, May to June.", cost: 0, t: 0 },
      { n: "Talley Valley Wildlife Sanctuary", a: "30km", note: "Cloud forest and orchids. Needs a permit and a guide.", cost: 0, t: 1 },
      { n: "Meghna Cave Temple", a: "Near Ziro", note: "A small cave temple on a hill, with a view over the valley.", cost: 0, t: 1 },
      { n: "Kile Pakho viewpoint", a: "Ridge above Hapoli", note: "The whole valley in one look, best in the late afternoon.", cost: 0, t: 2 },
      { n: "Ziro music festival ground", a: "Hapoli", note: "Empty most of the year. In September it is the biggest thing in the state.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Apong (rice beer)", w: "Village homes", price: 50, veg: true },
      { n: "Bamboo shoot curry", w: "Apatani kitchens", price: 120, veg: true },
      { n: "Momos", w: "Hapoli eateries", price: 60, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "An inner line permit is needed, as for all of Arunachal Pradesh.",
      "The Ziro music festival in September fills every room in the valley. Book months ahead.",
      "Naharlagun, 100km away, is the railhead, and Itanagar is the airport."
    ]
  },
  {
    id: "kohima", name: "Kohima", state: "Nagaland", code: "KOH",
    lat: 25.6751, lon: 94.1086, tier: 1, air: false, airNote: "Dimapur, 70 km",
    blurb: "A hill capital of terraced villages, war cemeteries and the Hornbill festival.",
    aka: ["kohima", "nagaland", "hornbill", "kisama", "dimapur", "naga"],
    slow: { n: "The war cemetery", note: "Terraces of graves on a hillside, kept immaculately, with the town below." },
    places: [
      { n: "Kisama heritage village", a: "12km", note: "The festival ground with a morung from each Naga tribe. Empty and open the rest of the year.", cost: 0, t: 0 },
      { n: "Kohima War Cemetery", a: "Town centre", note: "The 1944 battlefield cemetery, kept by the Commonwealth commission. Free.", cost: 0, t: 1 },
      { n: "Nagaland State Museum", a: "Kohima", note: "Tribal dress, log drums and the state's history. Closed Sundays and Mondays.", cost: 20, t: 1 },
      { n: "Kohima village", a: "Above the town", note: "One of the largest villages in Asia, with carved gates and the old morungs.", cost: 0, t: 1 },
      { n: "Dzükou valley trailhead", a: "Viswema", note: "The trek starts here. A full day up and back, and needs a guide.", cost: 0, t: 0 },
      { n: "Mao market", a: "Mao gate", note: "The market on the Manipur road, where the hill produce comes through.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Smoked pork with bamboo shoot", w: "Naga kitchens in the town", price: 250, veg: false },
      { n: "Axone (fermented soybean) curry", w: "Local eateries", price: 200, veg: false },
      { n: "Rice beer", w: "Village homes", price: 50, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The Hornbill festival runs 1 to 10 December at Kisama and fills every room in the state.",
      "Dzükou valley is a full day trek and needs a guide and permission from the village council.",
      "Dimapur, 70km below, is the railhead and the airport. Shared taxis run up."
    ]
  },
  {
    id: "mokokchung", name: "Mokokchung", state: "Nagaland", code: "MKK",
    lat: 26.3248, lon: 94.5187, tier: 1, air: false, airNote: "Jorhat, 130 km",
    blurb: "Ao Naga country: hill towns, log drums, and a culture that keeps its own calendar.",
    aka: ["mokokchung", "ao naga", "nagaland", "longkhum", "ungma", "mokokchung town"],
    slow: { n: "The ridge above town", note: "The Ao hills run away in every direction. Tea stalls, and nothing else." },
    places: [
      { n: "Ungma village", a: "5km", note: "One of the oldest Ao villages, with the morungs and the log drum still in place.", cost: 0, t: 0 },
      { n: "Longkhum village", a: "18km", note: "A hill village with a view over the whole Ao range, and an old stone fort.", cost: 0, t: 1 },
      { n: "Mokokchung town viewpoint", a: "Town", note: "The town spills down a ridge. Best at dusk.", cost: 0, t: 2 },
      { n: "Ao log drum", a: "Ungma and Longkhum", note: "The carved drums used to call the village. Ask before you photograph them.", cost: 0, t: 1 },
      { n: "Japukong range", a: "Around the town", note: "The ridge line the district is built on, with terraced fields below.", cost: 0, t: 2 },
      { n: "Mokokchung market", a: "Town", note: "Local produce, smoked meat and Naga chilli.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Smoked pork", w: "Town eateries", price: 250, veg: false },
      { n: "Bamboo shoot curry", w: "Local kitchens", price: 150, veg: false },
      { n: "Rice beer", w: "Village homes", price: 50, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Moatsu in May and Tsungremong in December are the big Ao festivals. Both are worth planning around.",
      "Village visits should be arranged through the village council. Ask at your guesthouse.",
      "Jorhat, 130km away, is the railhead. The road over the hills takes about four hours."
    ]
  },
  {
    id: "imphal", name: "Imphal", state: "Manipur", code: "IMF",
    lat: 24.817, lon: 93.9368, tier: 1,
    blurb: "A valley of polo, Ras Leela and the women's market, ringed by hills.",
    aka: ["imphal", "manipur", "ima keithel", "loktak", "kangla", "manipur capital"],
    slow: { n: "Ima Keithel", note: "Three thousand women running the market, in rows, since the 16th century." },
    places: [
      { n: "Kangla Fort", a: "Imphal", note: "The old royal fort, now a park with the palace ruins and the coronation hall.", cost: 0, t: 0 },
      { n: "Ima Keithel", a: "Imphal", note: "The women's market, run entirely by women. Everything from fish to textiles.", cost: 0, t: 1 },
      { n: "Shri Govindajee Temple", a: "Imphal", note: "The Vaishnavite temple of the Manipuri kings, with the Ras Leela dance performed nearby.", cost: 0, t: 1 },
      { n: "Loktak lake", a: "45km", note: "The floating lake, with the world's only floating national park in it.", cost: 0, t: 1 },
      { n: "Keibul Lamjao National Park", a: "On Loktak", note: "Floating grass islands, and the sangai deer that lives only here.", cost: 0, t: 1 },
      { n: "Second World War cemeteries", a: "Imphal", note: "The 1944 battlefields are all around the valley, with two cemeteries in town.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Eromba", w: "Manipuri eateries", price: 80, veg: false },
      { n: "Chamthong", w: "Local kitchens", price: 100, veg: false },
      { n: "Singju", w: "Street stalls", price: 50, veg: true },
      { n: "Chak-hao kheer", w: "Sweet shops", price: 60, veg: true }
    ],
    tips: [
      "Check the current travel advisory before booking. The state has had periods of unrest and curfews.",
      "Ima Keithel is the best market in the northeast, and it is run entirely by women.",
      "Loktak is 45km out and deserves a full day, not an afternoon."
    ]
  },
  {
    id: "loktak", name: "Loktak Lake", state: "Manipur", code: "LKT",
    lat: 24.55, lon: 93.8, tier: 1, air: false, airNote: "Imphal, 45 km", rail: false, railNote: "Imphal, 45 km",
    blurb: "A lake of floating islands, and the only floating national park in the world.",
    aka: ["loktak", "loktak lake", "keibul lamjao", "phumdi", "moirang", "sendra"],
    slow: { n: "The lake at sunset", note: "The phumdi drift and the fishermen pole between them. Nothing else moves." },
    places: [
      { n: "Loktak boat ride", a: "Sendra or Moirang", note: "An hour between the floating islands. Fix the fare at the jetty.", cost: 500, t: 0 },
      { n: "Keibul Lamjao National Park", a: "On the lake", note: "The floating park, and the only home of the sangai deer.", cost: 0, t: 1 },
      { n: "Sendra island", a: "On the lake", note: "A hillock with a tourist lodge and the best view of the water.", cost: 0, t: 1 },
      { n: "Phumdi walk", a: "Around the shore", note: "The floating mats of weed and soil the lake is made of. Walk the edge at Moirang.", cost: 0, t: 1 },
      { n: "Moirang INA Museum", a: "Moirang", note: "Where the Indian National Army first raised its flag. Small, and moving.", cost: 0, t: 1 },
      { n: "The lake's fishing villages", a: "Shore villages", note: "Houses on stilts and fish traps. Ask before you photograph.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Ngari fish curry", w: "Shore eateries", price: 150, veg: false },
      { n: "Eromba", w: "Local kitchens", price: 80, veg: false },
      { n: "Rice", w: "Village eateries", price: 80, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Boats and guides are arranged at Sendra or Moirang. Agree the route and the price first.",
      "The park is the world's only floating national park, and the sangai lives nowhere else.",
      "Imphal, 45km away, is the airport and the base for the valley."
    ]
  },
  {
    id: "aizawl", name: "Aizawl", state: "Mizoram", code: "AJL",
    lat: 23.7271, lon: 92.7176, tier: 1,
    blurb: "A city built along a ridge, where the church choirs are better than the roads.",
    aka: ["aizawl", "mizoram", "durtlang", "reiek", "mizo", "aizawl city"],
    slow: { n: "The ridge road at dusk", note: "The town runs along one spine with the valley on both sides. The whole thing lights up." },
    places: [
      { n: "Durtlang hills viewpoint", a: "North of town", note: "The ridge above Aizawl, with the city spread along its spine.", cost: 0, t: 0 },
      { n: "Reiek peak", a: "30km", note: "The day hike from town, with a Mizo heritage village at the base.", cost: 0, t: 0 },
      { n: "Mizoram State Museum", a: "Aizawl", note: "Mizo dress, weaving and the state's history. Small and free.", cost: 20, t: 1 },
      { n: "Solomon's Temple", a: "Aizawl", note: "A large church built on a hill, with a view over the valley.", cost: 0, t: 1 },
      { n: "Vantawng Falls", a: "130km", note: "The highest fall in the state. A full day out, and only in the monsoon.", cost: 0, t: 1 },
      { n: "Bara Bazar", a: "Town centre", note: "The main market, with produce from the hills and the border trade.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Bai", w: "Mizo eateries", price: 100, veg: false },
      { n: "Vawksa rep (smoked pork)", w: "Local kitchens", price: 250, veg: false },
      { n: "Sanpiau", w: "Street stalls", price: 40, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Aizawl is built along a single ridge. Everything is either up or down, and nothing is far.",
      "Sunday is dry and quiet: almost everything is shut, including most transport.",
      "Reiek, 30km out, is the easy hill day, with the heritage village at the base."
    ]
  },
  {
    id: "reiek", name: "Reiek", state: "Mizoram", code: "REK",
    lat: 23.6833, lon: 92.6, tier: 1, air: false, airNote: "Aizawl, 30 km", rail: false, railNote: "Aizawl, 30 km", coverage: "thin",
    blurb: "A Mizo heritage village and a peak, half an hour from Aizawl.",
    aka: ["reiek", "reiek tlang", "mizo village", "aizawl day trip", "reiek peak"],
    slow: { n: "The heritage village", note: "Reconstructed Mizo houses on the slope, with the old tools still in them." },
    places: [
      { n: "Reiek peak trek", a: "From the village", note: "Two hours up and back, with the whole of Mizoram and Bangladesh on a clear day.", cost: 0, t: 0 },
      { n: "Heritage village", a: "Base of the peak", note: "A reconstruction of a traditional Mizo village, with a caretaker who explains it.", cost: 50, t: 1 },
      { n: "Reiek village walk", a: "Reiek", note: "A small hillside village with a church and a school and not much else.", cost: 0, t: 1 },
      { n: "The viewpoint", a: "Above the village", note: "The ridge looks straight down into the plains of Bangladesh.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Bai", w: "Village eateries", price: 100, veg: false },
      { n: "Rice with dal", w: "Small kitchens", price: 80, veg: true },
      { n: "Chai", w: "One or two stalls", price: 15, veg: true }
    ],
    tips: [
      "The peak is a two hour walk up and back, and the heritage village is at the base.",
      "Go in the morning. The clouds come in over the ridge by afternoon.",
      "Aizawl, 30km away, is the base and the airport."
    ]
  },
  {
    id: "agartala", name: "Agartala", state: "Tripura", code: "IXA",
    lat: 23.8315, lon: 91.2868, tier: 1,
    blurb: "A small royal capital with a palace, a lake, and a border you can walk up to.",
    aka: ["agartala", "tripura", "ujjayanta palace", "neermahal", "unakoti", "tripura sundari"],
    slow: { n: "The palace gardens", note: "The Ujjayanta lawns at dusk, with the whole town walking through them." },
    places: [
      { n: "Ujjayanta Palace", a: "Agartala", note: "The royal palace, now the state museum. The lawns are free and the museum is cheap.", cost: 20, t: 0 },
      { n: "Neermahal", a: "55km, Melaghar", note: "The water palace in the middle of Rudrasagar lake, reached by boat.", cost: 0, t: 1 },
      { n: "Tripura Sundari Temple", a: "55km, Udaipur", note: "One of the 51 Shakti peethas, in a small temple town.", cost: 0, t: 1 },
      { n: "Jagannath Temple", a: "Agartala", note: "A 19th century temple with a tall gateway, in the middle of town.", cost: 0, t: 1 },
      { n: "Unakoti", a: "175km", note: "Huge rock-cut carvings in a forest. A full day out and the best thing in the state.", cost: 0, t: 1 },
      { n: "Heritage Park", a: "Agartala", note: "A park on the edge of town with models of the state's monuments.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Mui borok", w: "Tripuri kitchens", price: 150, veg: false },
      { n: "Berma", w: "Local eateries", price: 60, veg: false },
      { n: "Chakhwi", w: "Tripuri restaurants", price: 120, veg: false },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Neermahal is 55km away and needs a boat across Rudrasagar. Boats stop before dark.",
      "Unakoti's rock carvings are 175km out and take a whole day. Start at dawn.",
      "Agartala has an airport and a rail link to Assam, so it works as a gateway to Tripura."
    ]
  },
  {
    id: "neermahal", name: "Neermahal", state: "Tripura", code: "NRM",
    lat: 23.4833, lon: 91.3333, tier: 1, air: false, airNote: "Agartala, 55 km", rail: false, railNote: "Agartala, 55 km", coverage: "thin",
    blurb: "A water palace in the middle of a lake, built by a maharaja who liked to arrive by boat.",
    aka: ["neermahal", "rudrasagar", "water palace", "tripura", "melaghar", "neer mahal"],
    slow: { n: "The lake at dusk", note: "The palace lights come on across the water and the fishermen come in." },
    places: [
      { n: "Neermahal palace", a: "In Rudrasagar lake", note: "The maharaja's water palace, half of it in Mughal style and half in Hindu. Reached by boat.", cost: 50, t: 0 },
      { n: "Rudrasagar boat ride", a: "Rajghat jetty", note: "The crossing to the palace, and a loop of the lake if you ask.", cost: 200, t: 0 },
      { n: "Melaghar town", a: "Melaghar", note: "The small town at the jetty, with the market and the tea stalls.", cost: 0, t: 1 },
      { n: "Bird watching", a: "On the lake", note: "Winter brings migratory birds to the shallows.", cost: 0, t: 1 },
      { n: "The lake shore", a: "Around Rudrasagar", note: "Villages, fishing nets and the palace from a distance.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Fish curry", w: "Melaghar eateries", price: 150, veg: false },
      { n: "Rice with vegetables", w: "Small kitchens", price: 80, veg: true },
      { n: "Chai", w: "Stalls at the jetty", price: 15, veg: true }
    ],
    tips: [
      "The palace is reached by boat from the Rajghat jetty at Melaghar, and boats stop before dark.",
      "The palace closes for the afternoon, so go in the morning or after three.",
      "Agartala, 55km away, is the base and the airport."
    ]
  },
  {
    id: "bhubaneswar", name: "Bhubaneswar", state: "Odisha", code: "BBI",
    lat: 20.2961, lon: 85.8245, tier: 1,
    blurb: "A thousand temples, most of them still in use, in a city that mostly walks past them.",
    aka: ["bhubaneswar", "lingaraj", "odisha", "khandagiri", "temple city", "ekamra"],
    slow: { n: "The temple cluster at dusk", note: "Lingaraj, Mukteshwar and Rajarani within a kilometre, with the bells going off one after another." },
    places: [
      { n: "Lingaraj Temple", a: "Old town", note: "The city's great Shiva temple, 11th century and still the centre of it. Non-Hindus cannot go inside.", cost: 0, t: 0 },
      { n: "Mukteshwar Temple", a: "Old town", note: "The small jewel of the group, with a carved archway. Free, and open to everyone.", cost: 0, t: 0 },
      { n: "Udayagiri and Khandagiri caves", a: "6km", note: "Jain rock-cut cells on two hills, with the Hathigumpha inscription.", cost: 25, t: 1 },
      { n: "Odisha State Museum", a: "Kalpana square", note: "Sculpture, palm-leaf manuscripts and a good tribal gallery.", cost: 20, t: 1 },
      { n: "Dhauli", a: "8km", note: "The rock edict where Ashoka is said to have renounced war, with a white peace pagoda above it.", cost: 0, t: 1 },
      { n: "Rajarani Temple", a: "Old town", note: "The carved temple with no deity in it, so everyone can walk round.", cost: 0, t: 1 },
      { n: "Nandankanan zoo", a: "20km", note: "A large zoo and botanical garden, with white tigers. Good with children.", cost: 50, t: 1 },
      { n: "Ekamra Haat", a: "City centre", note: "The state handicrafts market, with handloom and silver.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Dalma", w: "Odia thali places in the old town", price: 80, veg: true },
      { n: "Pakhala", w: "Summer lunch places", price: 60, veg: true },
      { n: "Chhena poda", w: "Sweet shops everywhere", price: 60, veg: true },
      { n: "Rasagola", w: "Sweet shops", price: 30, veg: true }
    ],
    tips: [
      "The old temple cluster is walkable: Lingaraj, Mukteshwar and Rajarani are all within a kilometre.",
      "Non-Hindus cannot enter Lingaraj. Mukteshwar, Rajarani and the caves are open to everyone.",
      "Puri and Konark are both day trips from here, in opposite directions."
    ]
  },
  {
    id: "konark", name: "Konark", state: "Odisha", code: "KNK",
    lat: 19.8876, lon: 86.0945, tier: 1, air: false, airNote: "Bhubaneswar, 65 km",
    blurb: "The Sun Temple: a stone chariot with 24 carved wheels, standing in the sand by the sea.",
    aka: ["konark", "sun temple", "konark temple", "chandrabhaga", "odisha", "black pagoda"],
    slow: { n: "The temple at opening", note: "Get there at seven, before the buses. The wheels are best in low light." },
    places: [
      { n: "Sun Temple", a: "Konark", note: "A UNESCO site, built as a chariot for the sun god. Walk the whole platform, not just the front.", cost: 600, t: 0 },
      { n: "Chandrabhaga beach", a: "3km", note: "The beach beside the temple, where the Chandrabhaga river meets the sea.", cost: 0, t: 0 },
      { n: "Konark museum", a: "Beside the temple", note: "The fallen sculpture from the temple, kept in a small gallery. Closed Fridays.", cost: 10, t: 1 },
      { n: "Ramachandi temple", a: "8km", note: "A small temple at the river mouth, with a quiet beach.", cost: 0, t: 1 },
      { n: "Marine drive to Puri", a: "The coast road", note: "The road runs along the beach the whole way to Puri.", cost: 0, t: 2 },
      { n: "Konark dance festival ground", a: "Konark", note: "The open air stage. Empty most of the year, and full in early December.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Dalma", w: "Odia eateries near the temple", price: 80, veg: true },
      { n: "Fish curry", w: "Beach shacks", price: 150, veg: false },
      { n: "Chhena poda", w: "Sweet shops on the temple road", price: 60, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "One ticket covers the temple and the museum next door. The museum closes on Fridays.",
      "Non-Hindus cannot enter the inner sanctum, but the whole exterior and the wheels are open.",
      "The Konark dance festival in early December is the best week to come, and the busiest."
    ]
  },
  {
    id: "chilika", name: "Chilika", state: "Odisha", code: "CHL",
    lat: 19.7167, lon: 85.3167, tier: 1, air: false, airNote: "Bhubaneswar, 100 km", rail: false, railNote: "Balugaon, 20 km",
    blurb: "Asia's largest brackish lagoon, with dolphins, islands and a winter full of birds.",
    aka: ["chilika", "chilika lake", "satapada", "dolphin", "mangalajodi", "odisha lake", "chilka"],
    slow: { n: "The lagoon at dawn", note: "Flat water, fishing boats going out, and the birds still on the mudflats." },
    places: [
      { n: "Satapada dolphin boat", a: "Satapada jetty", note: "Boats out to the dolphin zone at the lagoon mouth. Early morning, and never guaranteed.", cost: 800, t: 0 },
      { n: "Mangalajodi bird walk", a: "Mangalajodi", note: "A community-run boat through the reeds, with over 200,000 birds in winter.", cost: 500, t: 0 },
      { n: "Kalijai temple", a: "On an island", note: "The lagoon's island temple, reached by boat, and the reason for the January festival.", cost: 0, t: 1 },
      { n: "Nalabana sanctuary", a: "Middle of the lagoon", note: "The island sanctuary, closed to visitors in nesting season and open in winter.", cost: 0, t: 1 },
      { n: "Rajhans island", a: "Near Satapada", note: "A sand island at the lagoon mouth, with the sea on the other side.", cost: 0, t: 1 },
      { n: "Barkul", a: "On the western shore", note: "The other main jetty, quieter, with the OTDC hotel on the water.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Crab curry", w: "Satapada eateries", price: 300, veg: false },
      { n: "Prawn curry", w: "Lagoonside restaurants", price: 250, veg: false },
      { n: "Fish thali", w: "Local kitchens", price: 180, veg: false },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Dolphins are best at Satapada in the early morning, and sightings are never guaranteed.",
      "Mangalajodi from November to February is the bird place: 200,000 birds and a community-run boat.",
      "Balugaon, 20km away, is the railhead, on the Bhubaneswar-Chennai line."
    ]
  },
  {
    id: "vijayawada", name: "Vijayawada", state: "Andhra Pradesh", code: "VGA",
    lat: 16.5062, lon: 80.648, tier: 1,
    blurb: "A river city with the biggest rock-cut cave in the south, an hour from Amaravati.",
    aka: ["vijayawada", "bezawada", "kanaka durga", "undavalli", "andhra", "amaravati"],
    slow: { n: "Prakasam Barrage at dusk", note: "The Krishna goes over the barrage and the whole city walks the bank at sunset." },
    places: [
      { n: "Kanaka Durga Temple", a: "Indrakeeladri hill", note: "The city's temple, on the hill above the river. Free, busy at weekends.", cost: 0, t: 0 },
      { n: "Undavalli caves", a: "6km", note: "A four-storey rock-cut cave temple from the 4th century, and almost nobody goes.", cost: 0, t: 1 },
      { n: "Amaravati stupa", a: "35km", note: "The reconstructed stupa and museum of the Satavahana capital.", cost: 0, t: 1 },
      { n: "Bhavani Island", a: "In the Krishna", note: "A river island with gardens and boats, reached by a short ferry.", cost: 0, t: 1 },
      { n: "Kondapalli fort", a: "20km", note: "A hill fort with a view over the plain, and the toy-making village at its foot.", cost: 0, t: 1 },
      { n: "Prakasam Barrage", a: "City", note: "The barrage across the Krishna, and the evening promenade.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Andhra thali", w: "Meals places in the city", price: 150, veg: true },
      { n: "Pulihora", w: "Temple stalls and eateries", price: 60, veg: true },
      { n: "Pesarattu", w: "Breakfast places", price: 50, veg: true },
      { n: "Gongura pachadi with rice", w: "Andhra restaurants", price: 80, veg: true }
    ],
    tips: [
      "Undavalli is a four-storey cave temple and almost nobody visits. It is the best thing in the city.",
      "Amaravati, 35km away, has the reconstructed stupa and the site museum.",
      "The barrage at sunset is where the city goes in the evening."
    ]
  },
  {
    id: "srisailam", name: "Srisailam", state: "Andhra Pradesh", code: "SRL",
    lat: 16.0739, lon: 78.8686, tier: 1, air: false, airNote: "Hyderabad, 210 km", rail: false, railNote: "Markapur, 85 km",
    blurb: "A jyotirlinga in a forest gorge on the Krishna, inside a tiger reserve.",
    aka: ["srisailam", "mallikarjuna", "jyotirlinga", "krishna river", "nallamala", "srisailam dam"],
    slow: { n: "Pathala Ganga", note: "Steps down to the Krishna below the temple, with the gorge on both sides." },
    places: [
      { n: "Mallikarjuna Temple", a: "Srisailam", note: "One of the twelve jyotirlingas, and one of the Shakti peethas. Phones and leather outside.", cost: 0, t: 0 },
      { n: "Bhramaramba Temple", a: "Beside the main temple", note: "The Shakti shrine in the same complex, visited with the jyotirlinga.", cost: 0, t: 1 },
      { n: "Srisailam dam", a: "5km", note: "One of the largest dams in the country, across the Krishna gorge.", cost: 0, t: 2 },
      { n: "Pathala Ganga", a: "Below the temple", note: "Steps or a ropeway down to the river. The ghats are where the bathing happens.", cost: 0, t: 2 },
      { n: "Sakshi Ganapati", a: "3km", note: "The temple you are meant to visit before the main darshan.", cost: 0, t: 1 },
      { n: "Akkamahadevi caves", a: "20km", note: "Caves in the Nallamala hills, reached by boat across the reservoir in season.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Andhra thali", w: "Temple town restaurants", price: 150, veg: true },
      { n: "Pulihora", w: "Temple stalls", price: 50, veg: true },
      { n: "Idli", w: "Morning eateries", price: 30, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The temple sits inside a tiger reserve, and the forest road closes at night. Plan your arrival in daylight.",
      "Pathala Ganga is a steep walk down, or a ropeway. The climb back is the hard part.",
      "Phones, cameras and leather stay outside the temple."
    ]
  },
  {
    id: "gandikota", name: "Gandikota", state: "Andhra Pradesh", code: "GDK",
    lat: 14.8147, lon: 78.2861, tier: 1, air: false, airNote: "Bengaluru, 300 km", rail: false, railNote: "Kadapa, 80 km",
    blurb: "The Grand Canyon of India: a gorge on the Penna, with a fort on the rim.",
    aka: ["gandikota", "gandikota canyon", "penna", "kadapa", "grand canyon of india"],
    slow: { n: "The gorge at sunset", note: "The rock goes red and the river is a thin line 300 metres below." },
    places: [
      { n: "Gandikota fort", a: "Gandikota", note: "A 13th century fort on the rim of the gorge, with walls and a granary.", cost: 0, t: 0 },
      { n: "Penna gorge viewpoint", a: "Fort edge", note: "The canyon itself. Best at sunrise and sunset, and there is no shade at midday.", cost: 0, t: 0 },
      { n: "Madhavaraya temple", a: "Inside the fort", note: "A small carved temple in the fort, still standing.", cost: 0, t: 1 },
      { n: "Granary and jail", a: "Inside the fort", note: "The fort's storage and prison, cut into the rock.", cost: 0, t: 1 },
      { n: "Mylavaram dam", a: "10km", note: "The dam that made the gorge, with water on one side and rock on the other.", cost: 0, t: 1 },
      { n: "The gorge trail", a: "Below the fort", note: "A rough path along the rim. Take water and do not go near the edge.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Andhra thali", w: "The one restaurant at the site", price: 120, veg: true },
      { n: "Idli", w: "Kadapa road eateries", price: 30, veg: true },
      { n: "Rice and curry", w: "Village eateries", price: 100, veg: true },
      { n: "Chai", w: "One or two stalls", price: 15, veg: true }
    ],
    tips: [
      "The canyon is best at sunrise and sunset. There is no shade and no water at midday.",
      "There is one AP tourism hotel at the site. Book ahead, or come out from Kadapa.",
      "Kadapa, 80km away, is the railhead and the last proper town."
    ]
  },
  {
    id: "lepakshi", name: "Lepakshi", state: "Andhra Pradesh", code: "LPK",
    lat: 13.8025, lon: 77.6053, tier: 1, air: false, airNote: "Bengaluru, 120 km", rail: false, railNote: "Hindupur, 40 km",
    blurb: "A Vijayanagara temple with the finest sculpture in Andhra, in a village of weavers.",
    aka: ["lepakshi", "veerabhadra temple", "hanging pillar", "hindupur", "andhra temple"],
    slow: { n: "The temple courtyard", note: "Carved pillars, painted ceilings, and a village that goes on around it." },
    places: [
      { n: "Veerabhadra Temple", a: "Lepakshi", note: "A 16th century Vijayanagara temple, free, with sculpture on every surface.", cost: 0, t: 0 },
      { n: "The hanging pillar", a: "Inside the temple", note: "A pillar that rests on nothing, or nearly nothing. A guide will show you with a cloth.", cost: 0, t: 1 },
      { n: "The Nandi statue", a: "On the road in", note: "One of the largest Nandi monoliths in India, in a field on its own.", cost: 0, t: 1 },
      { n: "Ceiling paintings", a: "Inside the temple", note: "Vijayanagara frescoes, faded but intact, in the mandapa.", cost: 0, t: 1 },
      { n: "Kalyana mandapa", a: "Temple complex", note: "The unfinished marriage hall, with carved pillars and no roof.", cost: 0, t: 1 },
      { n: "Village weaving", a: "Lepakshi", note: "The village works in cotton and silk. Buy at the loom, not the shop.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Andhra meals", w: "The one or two eateries near the temple", price: 120, veg: true },
      { n: "Idli", w: "Morning stalls on the Hindupur road", price: 30, veg: true },
      { n: "Chai", w: "Stalls by the temple gate", price: 15, veg: true }
    ],
    tips: [
      "The temple is free. The hanging pillar and the ceiling paintings are the reason to come.",
      "It is 120km from Bengaluru, so an easy day trip by car.",
      "Hindupur, 40km away, is the railhead."
    ]
  },
  {
    id: "warangal", name: "Warangal", state: "Telangana", code: "WGL",
    lat: 17.9689, lon: 79.5941, tier: 1, air: false, airNote: "Hyderabad, 150 km",
    blurb: "A Kakatiya capital of carved stone gateways and a fort, an hour and a half from Hyderabad.",
    aka: ["warangal", "kakatiya", "thousand pillar temple", "ramappa", "hanamkonda"],
    slow: { n: "The fort gateways", note: "Four carved stone gateways standing in fields, with nothing else around them." },
    places: [
      { n: "Thousand Pillar Temple", a: "Hanamkonda", note: "A Kakatiya temple with a star-shaped plan. Free, and still in use.", cost: 0, t: 0 },
      { n: "Warangal Fort", a: "5km", note: "The fort ruins and the four carved gateways standing in the fields.", cost: 0, t: 0 },
      { n: "Ramappa Temple", a: "70km", note: "A UNESCO site, and the finest Kakatiya building. The carvings are worth the drive.", cost: 0, t: 1 },
      { n: "Bhadrakali Temple", a: "Warangal", note: "A hilltop temple above a lake, on the edge of the city.", cost: 0, t: 1 },
      { n: "Pakhal lake", a: "50km", note: "A Kakatiya reservoir in the forest, with a small wildlife sanctuary around it.", cost: 0, t: 1 },
      { n: "Laknavaram lake", a: "60km", note: "A lake with a hanging bridge across it, and boats.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Telangana thali", w: "Meals places in the city", price: 150, veg: true },
      { n: "Sarva pindi", w: "Breakfast stalls", price: 60, veg: true },
      { n: "Jonna rotte", w: "Local eateries", price: 50, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Ramappa is a UNESCO site 70km out, and the carving is better than anything in the city. Give it a morning.",
      "The fort's stone gateways are the photograph, and they are free.",
      "Hyderabad, 150km away, is the airport. Trains run to Warangal all day."
    ]
  },
  {
    id: "badami", name: "Badami", state: "Karnataka", code: "BDM",
    lat: 15.9149, lon: 75.6769, tier: 1, air: false, airNote: "Hubli, 105 km",
    blurb: "Red sandstone caves above a tank, and the first great Chalukya capital.",
    aka: ["badami", "pattadakal", "aihole", "chalukya", "cave temples", "badami caves"],
    slow: { n: "Agastya lake at dusk", note: "The tank below the caves, with the temples on the far bank and nobody in the water." },
    places: [
      { n: "Badami caves", a: "Above the tank", note: "Four rock-cut caves, the best of them the third, with Vishnu on the ceiling.", cost: 25, t: 0 },
      { n: "Agastya lake", a: "Below the caves", note: "The tank the town is built around, with temples on the far side.", cost: 0, t: 0 },
      { n: "Bhutanatha temples", a: "Far bank of the lake", note: "Small temples at the water, reached on a walk around the tank.", cost: 0, t: 1 },
      { n: "Pattadakal", a: "22km", note: "A UNESCO site of Chalukya temples, with a Papanatha and a Virupaksha temple side by side.", cost: 25, t: 1 },
      { n: "Aihole", a: "45km", note: "The cradle of Indian temple architecture, with over a hundred temples in a village.", cost: 25, t: 1 },
      { n: "Badami fort", a: "Above the caves", note: "A climb to the fort walls and the old watchtowers.", cost: 0, t: 1 }
    ],
    foods: [
      { n: "Jolada rotti", w: "North Karnataka eateries", price: 80, veg: true },
      { n: "North Karnataka thali", w: "Small restaurants in town", price: 150, veg: true },
      { n: "Kachori", w: "Morning stalls", price: 30, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The caves and the lake are one morning. Pattadakal and Aihole need a car and a full day.",
      "The steps up to the caves are steep and there is no shade. Go before ten.",
      "Badami has a railway station on the Hubli line, so it is reachable without a car."
    ]
  },
  {
    id: "kabini", name: "Kabini", state: "Karnataka", code: "KBN",
    lat: 11.9333, lon: 76.3167, tier: 2, air: false, airNote: "Mysuru, 80 km", rail: false, railNote: "Mysuru, 80 km",
    blurb: "A river forest full of elephants, and the best safari in Karnataka.",
    aka: ["kabini", "nagarhole", "rajiv gandhi national park", "elephant safari", "mysuru forest", "kabini river"],
    slow: { n: "The Kabini backwaters", note: "The river widens into a lake, and the elephants come down to it in the evening." },
    places: [
      { n: "Kabini safari", a: "Nagarhole range", note: "Jeep safaris into Nagarhole, with elephant, gaur and the odd tiger. Book through the lodge.", cost: 1800, t: 0 },
      { n: "Boat safari", a: "Kabini river", note: "A slow boat on the backwaters, best for birds and elephants at the water.", cost: 1000, t: 1 },
      { n: "Nagarhole range", a: "The park", note: "The forest itself: teak, bamboo and the river running through it.", cost: 0, t: 1 },
      { n: "Elephant camp", a: "Near the park", note: "The forest department's camp, with rescued elephants. Check the timings.", cost: 0, t: 2 },
      { n: "Kabini backwaters", a: "At the dam", note: "The river at its widest, with the forest on both banks.", cost: 0, t: 2 },
      { n: "Tribal village walk", a: "Around the park", note: "The Jenu Kuruba villages at the forest edge. A guide is essential.", cost: 300, t: 2 }
    ],
    foods: [
      { n: "Coorgi pork", w: "Lodge kitchens and local restaurants", price: 300, veg: false },
      { n: "Akki rotti", w: "Karnataka eateries", price: 80, veg: true },
      { n: "Bamboo shoot curry", w: "Local kitchens", price: 150, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Safaris are booked through the lodges and the forest department, months ahead in season.",
      "The park closes in the monsoon. February to May is the best window for animals at the water.",
      "Mysuru, 80km away, is the railhead and the airport."
    ]
  },
  {
    id: "wayanad", name: "Wayanad", state: "Kerala", code: "WYD",
    lat: 11.6854, lon: 76.132, tier: 1, air: false, airNote: "Kozhikode, 100 km",
    blurb: "Coffee hills, a cave with stone age art, and elephants in the forest below it.",
    aka: ["wayanad", "kalpetta", "edakkal", "chembra", "sulthan bathery", "kerala hills", "wayanad wildlife"],
    slow: { n: "A coffee estate road", note: "The district is all shade and coffee. Any estate road at four in the afternoon is the trip." },
    places: [
      { n: "Edakkal caves", a: "12km from Sultan Bathery", note: "Neolithic carvings in a cave reached by a climb between two rocks. Get there at opening.", cost: 50, t: 0 },
      { n: "Chembra peak", a: "Near Meppadi", note: "The district's highest point, with a heart-shaped lake on the way. Needs a forest permit.", cost: 0, t: 0 },
      { n: "Soochipara falls", a: "Near Meppadi", note: "A three-tier fall with a pool. A short walk down, and a longer one back.", cost: 50, t: 1 },
      { n: "Banasura Sagar dam", a: "25km", note: "The largest earth dam in India, with the hills behind it and boats on the water.", cost: 0, t: 1 },
      { n: "Kuruva island", a: "Near Mananthavady", note: "A bamboo island in the Kabini, reached by boat. Closed in the monsoon.", cost: 0, t: 1 },
      { n: "Wayanad wildlife sanctuary", a: "Muthanga or Tholpetty", note: "Elephants and gaur, on a jeep safari. Morning slots are better.", cost: 300, t: 1 }
    ],
    foods: [
      { n: "Kerala sadya", w: "Thali places in Kalpetta", price: 150, veg: true },
      { n: "Puttu and kadala", w: "Breakfast places", price: 60, veg: true },
      { n: "Appam with stew", w: "Small restaurants", price: 80, veg: true },
      { n: "Filter coffee", w: "Everywhere", price: 25, veg: true }
    ],
    tips: [
      "Chembra peak needs a forest permit and closes one day a week. Check before you drive up.",
      "The district is big: Kalpetta, Sultan Bathery and Mananthavady are an hour apart. Pick a side to stay on.",
      "Kozhikode, 100km away, is the nearest airport; the drive up takes about three hours."
    ]
  },
  {
    id: "thekkady", name: "Thekkady", state: "Kerala", code: "TKD",
    lat: 9.6036, lon: 77.1597, tier: 2, air: false, airNote: "Madurai, 145 km",
    blurb: "Periyar: a lake in a spice forest, with boats, elephants and cardamom in the air.",
    aka: ["thekkady", "periyar", "kumily", "spice plantation", "periyar tiger reserve", "idukki"],
    slow: { n: "The spice town at dusk", note: "Kumily smells of cardamom and pepper all day. Walk the market at closing time." },
    places: [
      { n: "Periyar boat safari", a: "Thekkady lake", note: "The lake inside the reserve, with elephants and gaur on the shore. Book ahead.", cost: 500, t: 0 },
      { n: "Periyar tiger trail", a: "Into the reserve", note: "A guided overnight or day trek with forest guards. Booked through the reserve office.", cost: 1500, t: 0 },
      { n: "Spice plantation walk", a: "Around Kumily", note: "Cardamom, pepper, cinnamon and vanilla, with a guide who grows them.", cost: 300, t: 1 },
      { n: "Bamboo rafting", a: "Inside the reserve", note: "A day on rafts across the lake, with a guard and a packed lunch.", cost: 1000, t: 1 },
      { n: "Mangala Devi temple", a: "12km, in the reserve", note: "An old temple on the Kerala-Tamil Nadu border, reached through the forest.", cost: 0, t: 1 },
      { n: "Kumily market", a: "Kumily", note: "Spices, tea and chocolate, at the gate of the park.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Kerala sadya", w: "Thali places in Kumily", price: 180, veg: true },
      { n: "Appam with stew", w: "Small restaurants", price: 90, veg: true },
      { n: "Karimeen fry", w: "Kerala restaurants", price: 300, veg: false },
      { n: "Filter coffee", w: "Everywhere", price: 25, veg: true }
    ],
    tips: [
      "The boat safari needs booking in advance, and the first boat at dawn is the one to take.",
      "The reserve closes for a period after the monsoon. Check the season before you plan around it.",
      "Kumily is the town at the gate and has all the lodging. Thekkady itself is just the park."
    ]
  },
  {
    id: "kovalam", name: "Kovalam", state: "Kerala", code: "KVL",
    lat: 8.3988, lon: 76.9781, tier: 2, air: false, airNote: "Thiruvananthapuram, 15 km",
    blurb: "Three crescent beaches and a lighthouse, fifteen minutes from the airport.",
    aka: ["kovalam", "lighthouse beach", "hawah beach", "trivandrum beach", "kerala beach", "samudra"],
    slow: { n: "Lighthouse beach at sunset", note: "The bay fills with people, the fishermen pull nets, and the light goes off the water." },
    places: [
      { n: "Lighthouse beach", a: "Kovalam", note: "The main crescent, with the lighthouse at one end and cafes along the sand.", cost: 0, t: 0 },
      { n: "Hawah beach", a: "Between the beaches", note: "The middle beach, quieter than Lighthouse and better for swimming.", cost: 0, t: 1 },
      { n: "Samudra beach", a: "North end", note: "The quietest of the three, with the fishing boats pulled up.", cost: 0, t: 1 },
      { n: "Vizhinjam rock-cut cave", a: "2km", note: "A small 18th century cave temple with a carved facade.", cost: 0, t: 1 },
      { n: "The lighthouse", a: "Lighthouse beach", note: "Climb it for the view back over the three bays. Closed at midday.", cost: 25, t: 1 },
      { n: "Poovar backwaters", a: "15km", note: "Where the backwater meets the sea, with boat rides through the mangroves.", cost: 500, t: 2 }
    ],
    foods: [
      { n: "Karimeen fry", w: "Beach restaurants", price: 300, veg: false },
      { n: "Kerala fish curry", w: "Local eateries", price: 250, veg: false },
      { n: "Appam", w: "Breakfast places", price: 60, veg: true },
      { n: "Tender coconut", w: "Everywhere on the beach", price: 40, veg: true }
    ],
    tips: [
      "The three beaches are different: Lighthouse is the busiest, Samudra the quietest.",
      "Swim only where it is flagged. The undertow here is real and there are drownings every year.",
      "Thiruvananthapuram airport is 15km away, which makes this the easiest beach in India to reach."
    ]
  },
  {
    id: "chennai", name: "Chennai", state: "Tamil Nadu", code: "MAA",
    lat: 13.0827, lon: 80.2707, tier: 2,
    blurb: "A beach city of temples, filter coffee and the best dosa in the country.",
    aka: ["chennai", "madras", "marina beach", "mylapore", "kapaleeshwarar", "tamil nadu capital"],
    slow: { n: "Mylapore at dawn", note: "The temple, the market and the coffee stalls all open at the same time. Go before seven." },
    places: [
      { n: "Kapaleeshwarar Temple", a: "Mylapore", note: "The colourful Dravidian temple at the centre of the old city. Free, mornings are best.", cost: 0, t: 0 },
      { n: "Marina Beach", a: "Along the coast", note: "One of the longest urban beaches in the world. For the walk, not the swim.", cost: 0, t: 0 },
      { n: "Government Museum", a: "Egmore", note: "The bronze gallery is the best in the south. Closed Fridays.", cost: 250, t: 0 },
      { n: "Fort St George", a: "Fort area", note: "The first British fort in India, now the state secretariat with a museum inside.", cost: 25, t: 1 },
      { n: "San Thome Basilica", a: "Mylapore", note: "Built over the tomb of St Thomas, and still a working church.", cost: 0, t: 1 },
      { n: "DakshinaChitra", a: "25km, on the ECR", note: "An open air museum of south Indian houses, rebuilt from four states.", cost: 120, t: 1 },
      { n: "Elliot's Beach", a: "Besant Nagar", note: "The quieter beach, with the Ashtalakshmi temple at one end.", cost: 0, t: 2 },
      { n: "Mylapore food walk", a: "Mylapore", note: "Filter coffee, sundal, and the sweet shops around the temple.", cost: 0, t: 2 },
      { n: "Kalakshetra", a: "Thiruvanmiyur", note: "The dance school in a banyan grove. Performances in season.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Dosa", w: "Murugan Idli Shop and the Mylapore places", price: 60, veg: true },
      { n: "Filter coffee", w: "Anywhere with a davara set", price: 25, veg: true },
      { n: "Idli", w: "Breakfast places, from 6am", price: 30, veg: true },
      { n: "Chettinad chicken", w: "Chettinad restaurants", price: 300, veg: false },
      { n: "Sundal", w: "Beach carts", price: 30, veg: true }
    ],
    tips: [
      "Marina Beach is for the walk, not the swim. The current is dangerous and people drown.",
      "Mylapore before seven is the best of the city: temple, market and coffee in one hour.",
      "The Metro and the suburban trains beat the traffic. Autos will quote high; use the meter or an app."
    ]
  },
  {
    id: "thanjavur", name: "Thanjavur", state: "Tamil Nadu", code: "TJ",
    lat: 10.787, lon: 79.1378, tier: 1, air: false, airNote: "Tiruchirappalli, 60 km",
    blurb: "The Chola capital, with a temple tower that was the tallest thing in India for a thousand years.",
    aka: ["thanjavur", "tanjore", "brihadeeswarar", "big temple", "chola", "thanjai"],
    slow: { n: "The Big Temple at opening", note: "The tower is 66 metres and the shadow never falls on the ground. Go at six, before the buses." },
    places: [
      { n: "Brihadeeswarar Temple", a: "Thanjavur", note: "The Big Temple, a UNESCO site, built in 1010. Free, and the whole compound is worth an hour.", cost: 0, t: 0 },
      { n: "Thanjavur Palace", a: "Town centre", note: "The Maratha palace, with a bell tower you can climb and a hall of sculpture.", cost: 50, t: 1 },
      { n: "Saraswathi Mahal Library", a: "Inside the palace", note: "Palm-leaf manuscripts, and one of the oldest libraries in Asia.", cost: 0, t: 1 },
      { n: "Art Gallery", a: "Inside the palace", note: "Chola bronzes that most museums would trade a wing for.", cost: 0, t: 1 },
      { n: "Schwartz Church", a: "Town", note: "A small 18th century church built by a Danish missionary, still in use.", cost: 0, t: 1 },
      { n: "Sivaganga park", a: "Beside the temple", note: "The tank and gardens next to the Big Temple, good at dusk.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Thanjavur thali", w: "Meals places near the temple", price: 150, veg: true },
      { n: "Dosa", w: "Breakfast places", price: 60, veg: true },
      { n: "Filter coffee", w: "Everywhere", price: 25, veg: true },
      { n: "Sweet pongal", w: "Temple prasadam stalls", price: 50, veg: true }
    ],
    tips: [
      "The Big Temple is free and best at opening, before the heat and the tour buses.",
      "The palace art gallery has Chola bronzes that are worth the trip on their own.",
      "Thanjavur is the base for Darasuram and Gangaikonda Cholapuram, the other two Chola temples."
    ]
  },
  {
    id: "yercaud", name: "Yercaud", state: "Tamil Nadu", code: "YCD",
    lat: 11.7753, lon: 78.2098, tier: 1, air: false, airNote: "Salem, 35 km", rail: false, railNote: "Salem, 35 km",
    blurb: "A small hill station in the Shevaroys, with coffee, oranges and a lake in the middle.",
    aka: ["yercaud", "shevaroy", "salem hills", "yercaud lake", "tamil nadu hills", "shevaroy hills"],
    slow: { n: "The lake at dusk", note: "A small lake with a path round it and boats tied up. The town walks it once and goes home." },
    places: [
      { n: "Yercaud lake", a: "Town centre", note: "The lake the town is built around, with a garden and boats.", cost: 0, t: 0 },
      { n: "Coffee estate walk", a: "Around town", note: "The hills are coffee and oranges. Any estate road works, but ask first.", cost: 0, t: 0 },
      { n: "Pagoda Point", a: "5km", note: "A viewpoint with stacked stones and a temple, over the Salem plain.", cost: 0, t: 1 },
      { n: "Killiyur Falls", a: "3km", note: "A small fall that runs in the monsoon and dries up after.", cost: 0, t: 1 },
      { n: "Botanical garden", a: "Town", note: "An old hill garden with orchids and a small zoo.", cost: 20, t: 1 },
      { n: "Lady's Seat", a: "2km", note: "The sunset viewpoint over the ghat road.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Dosa", w: "Town eateries", price: 50, veg: true },
      { n: "Filter coffee", w: "Everywhere", price: 25, veg: true },
      { n: "Hot bajji", w: "Stalls near the lake", price: 40, veg: true },
      { n: "Thali", w: "Small restaurants", price: 150, veg: true }
    ],
    tips: [
      "It is 35km up from Salem on 20 hairpin bends. The drive is half the trip.",
      "The lake and the viewpoints are the whole town. Two days is plenty.",
      "Weekends bring Salem up the hill. Midweek it is empty."
    ]
  },
  {
    id: "agatti", name: "Agatti", state: "Lakshadweep", code: "AGX",
    lat: 10.85, lon: 72.1833, tier: 2, road: false,
    blurb: "A coral atoll with a runway down the middle and water you can see straight through.",
    aka: ["agatti", "lakshadweep", "agatti island", "bangaram", "coral island", "lakshadweep islands"],
    slow: { n: "The lagoon at noon", note: "Knee deep, warm, and the colour of a swimming pool. There is nothing else to do." },
    places: [
      { n: "Agatti lagoon", a: "Western shore", note: "The reef lagoon, shallow for hundreds of metres. Free, and the whole point of the island.", cost: 0, t: 0 },
      { n: "House reef snorkelling", a: "Off the beach", note: "Coral and reef fish a few metres out. Gear from the guesthouse.", cost: 500, t: 0 },
      { n: "Bangaram island", a: "A boat ride away", note: "The neighbouring atoll, with one resort and almost nobody else.", cost: 0, t: 1 },
      { n: "Kalpitti island", a: "South tip", note: "A sand spit you can wade to at low tide.", cost: 0, t: 1 },
      { n: "Agatti village", a: "Island", note: "The one village: a mosque, a school, and tuna boats.", cost: 0, t: 1 },
      { n: "Western shore at sunset", a: "Island", note: "The sun goes into the sea with nothing in the way.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Tuna curry", w: "Guesthouse kitchens", price: 200, veg: false },
      { n: "Coconut rice", w: "Local kitchens", price: 100, veg: true },
      { n: "Grilled fish", w: "Guesthouses, on request", price: 300, veg: false },
      { n: "Tender coconut", w: "Island stalls", price: 40, veg: true }
    ],
    tips: [
      "Entry needs a permit from the Lakshadweep administration. The guesthouse or operator arranges it, and nothing happens without it.",
      "Flights are from Kochi and run on limited days. Alcohol is not allowed on the islands.",
      "Bangaram is a boat ride away and needs its own booking and its own permit."
    ]
  },
  {
    id: "gulmarg", name: "Gulmarg", state: "Jammu and Kashmir", code: "GLM",
    lat: 34.0484, lon: 74.3805, tier: 2, air: false, airNote: "Srinagar, 55 km",
    blurb: "A meadow at 2,700 metres with a gondola, and the best powder skiing in the Himalayas.",
    aka: ["gulmarg", "gondola", "skiing", "kashmir", "gulmarg gondola", "apharwat"],
    slow: { n: "The meadow in the evening", note: "The day trippers go and the meadow goes back to horses and quiet." },
    places: [
      { n: "Gulmarg gondola", a: "Gulmarg", note: "Two stages up, the second to Apharwat at 3,980 metres. Weather dependent.", cost: 900, t: 0 },
      { n: "Gulmarg meadow", a: "Town", note: "The open meadow the town is built around, with horses and the gondola above it.", cost: 0, t: 0 },
      { n: "Apharwat peak", a: "Top of the gondola", note: "Snow most of the year, and the start of the ski runs in winter.", cost: 0, t: 1 },
      { n: "Alpather lake", a: "A trek from the top", note: "A high lake, frozen until late spring. A full day on foot.", cost: 0, t: 1 },
      { n: "St Mary's church", a: "Gulmarg", note: "A small stone church from the British years, still standing in the meadow.", cost: 0, t: 1 },
      { n: "Seven Springs", a: "2km", note: "A cluster of springs in the woods, on the walk down from the meadow.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Rogan josh", w: "Kashmiri restaurants in the town", price: 350, veg: false },
      { n: "Harissa", w: "Winter mornings, local kitchens", price: 200, veg: false },
      { n: "Kahwa", w: "Everywhere", price: 40, veg: true },
      { n: "Gushtaba", w: "Kashmiri wazwan places", price: 400, veg: false }
    ],
    tips: [
      "The gondola runs in two stages, and the second one to Apharwat closes in bad weather without notice.",
      "Ski season is January to March. The meadow is at its best from June to September.",
      "Srinagar, 55km away, is the airport. The drive up takes about two hours."
    ]
  },
  {
    id: "pahalgam", name: "Pahalgam", state: "Jammu and Kashmir", code: "PHG",
    lat: 34.0161, lon: 75.315, tier: 2, air: false, airNote: "Srinagar, 90 km",
    blurb: "A valley town on the Lidder, with pony trails to meadows and a glacier road.",
    aka: ["pahalgam", "lidder", "betaab valley", "aru valley", "chandanwari", "kashmir"],
    slow: { n: "The Lidder riverside", note: "The river runs through the town. Sit on a rock and let it be loud." },
    places: [
      { n: "Betaab valley", a: "15km", note: "A meadow between two mountains, named after the film shot there. Entry fee at the gate.", cost: 0, t: 0 },
      { n: "Baisaran meadow", a: "A pony ride up", note: "The meadow above the town, reached on a pony or on foot. Fix the price first.", cost: 0, t: 0 },
      { n: "Aru valley", a: "12km", note: "A smaller valley with a river, and the start of several treks.", cost: 0, t: 1 },
      { n: "Chandanwari", a: "16km", note: "The end of the road and the start of the Amarnath yatra in season.", cost: 0, t: 1 },
      { n: "Mamaleshwar temple", a: "3km", note: "A small Shiva temple where the Lidder comes out of the hills.", cost: 0, t: 1 },
      { n: "The Lidder at dusk", a: "Town", note: "The river, the bridge, and the town's whole evening.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Rogan josh", w: "Kashmiri restaurants", price: 350, veg: false },
      { n: "Trout", w: "Riverside restaurants", price: 400, veg: false },
      { n: "Kahwa", w: "Everywhere", price: 40, veg: true },
      { n: "Harissa", w: "Winter mornings", price: 200, veg: false }
    ],
    tips: [
      "Betaab, Aru and Chandanwari are three separate valleys. A taxi for the day covers all three.",
      "Baisaran is a pony ride up, and the pony men negotiate hard. Agree the price and the time before you get on.",
      "The Amarnath yatra runs from Chandanwari in season and closes the road to everyone else."
    ]
  },
  {
    id: "jammu", name: "Jammu", state: "Jammu and Kashmir", code: "IXJ",
    lat: 32.7266, lon: 74.857, tier: 1,
    blurb: "The winter capital, a temple town on a hill, and the railhead for the valley.",
    aka: ["jammu", "vaishno devi", "katra", "raghunath temple", "jammu tawi"],
    slow: { n: "The Tawi at dusk", note: "The river below the old town, with the temples on the far bank." },
    places: [
      { n: "Raghunath Temple", a: "Jammu", note: "A large complex of temples in the middle of the old town. Free.", cost: 0, t: 0 },
      { n: "Vaishno Devi", a: "Katra, 45km", note: "The cave shrine above Katra, a 13km climb from the town. Yatra slips from the shrine board.", cost: 0, t: 0 },
      { n: "Bahu Fort", a: "Above the Tawi", note: "A fort and a garden, with the temple inside it.", cost: 0, t: 1 },
      { n: "Mubarak Mandi Palace", a: "Old city", note: "The Dogra royal palace, partly restored, with a courtyard and a museum.", cost: 0, t: 1 },
      { n: "Amar Mahal Palace", a: "Jammu", note: "A small palace museum with a good art collection. Closed Mondays.", cost: 20, t: 1 },
      { n: "Purmandal", a: "40km", note: "A cluster of old temples on the Devika, quieter than anything in town.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Rajma chawal", w: "Local eateries in the old town", price: 120, veg: true },
      { n: "Kaladi", w: "Dairy shops", price: 80, veg: true },
      { n: "Ambal", w: "Sweet shops", price: 60, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Vaishno Devi is 45km away at Katra, and the climb is 13km. Most people give it a separate day.",
      "Jammu is the railhead for the valley. The road to Srinagar is long and weather dependent.",
      "Summers here hit 40 degrees. The valley is where everyone goes to escape it."
    ]
  },
  {
    id: "nubra", name: "Nubra Valley", state: "Ladakh", code: "NBR",
    lat: 34.6833, lon: 77.5667, tier: 2, air: false, airNote: "Leh, 120 km",
    blurb: "Sand dunes at 3,000 metres, double-humped camels, and a road over the highest pass.",
    aka: ["nubra", "nubra valley", "hunder", "diskit", "khardung la", "ladakh", "turtuk"],
    slow: { n: "The dunes at Hunder", note: "Cold desert sand, a river, and camels walking across it at sunset." },
    places: [
      { n: "Khardung La", a: "On the road in", note: "5,359 metres, and the pass everyone photographs. Do not run around at the top.", cost: 0, t: 0 },
      { n: "Diskit Monastery", a: "Diskit", note: "The oldest monastery in the valley, with a 32 metre Maitreya statue below it.", cost: 0, t: 1 },
      { n: "Turtuk village", a: "90km from Diskit", note: "The last village before the border, Balti-speaking, with apricot orchards.", cost: 0, t: 1 },
      { n: "Hunder dunes", a: "Hunder", note: "Cold desert dunes with double-humped camels. Rides cost extra.", cost: 0, t: 2 },
      { n: "Sumur", a: "Nubra valley", note: "A village with a small monastery and the road to Panamik.", cost: 0, t: 1 },
      { n: "Panamik hot springs", a: "Near the border road", note: "Hot sulphur springs in a cold desert. Basic baths, and free.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Thukpa", w: "Guesthouse kitchens", price: 120, veg: true },
      { n: "Momos", w: "Small eateries in Diskit", price: 90, veg: true },
      { n: "Butter tea", w: "Everywhere", price: 30, veg: true },
      { n: "Apricot jam", w: "Turtuk and Panamik", price: 80, veg: true }
    ],
    tips: [
      "The road crosses Khardung La at 5,359 metres. Go slowly, drink water, and do not sleep at the top.",
      "An inner line permit is needed for Nubra and for Turtuk. Leh arranges them in a day.",
      "Leh, 120km away, is the airport and the base. Give yourself two days in Leh to acclimatise first."
    ]
  },
  {
    id: "pangong", name: "Pangong Lake", state: "Ladakh", code: "PNG",
    lat: 33.75, lon: 78.65, tier: 2, air: false, airNote: "Leh, 220 km", coverage: "thin",
    blurb: "A lake that changes colour all day, at 4,300 metres, with half of it in China.",
    aka: ["pangong", "pangong tso", "spangmik", "ladakh lake", "three idiots lake", "pangong lake"],
    slow: { n: "The lake at dawn", note: "It goes from grey to turquoise in about twenty minutes. Free, and cold." },
    places: [
      { n: "Pangong lake", a: "Spangmik", note: "The lake itself, 134km long and half in Tibet. The colour changes through the day.", cost: 0, t: 0 },
      { n: "Chang La", a: "On the road in", note: "5,360 metres, the third highest motorable pass, and the gate to the lake.", cost: 0, t: 0 },
      { n: "Spangmik village", a: "Lake shore", note: "The village where most people stay, a few hundred metres from the water.", cost: 0, t: 1 },
      { n: "Man and Merak", a: "Along the shore", note: "Two smaller villages further along, with homestays and fewer people.", cost: 0, t: 1 },
      { n: "Sunset at the lake", a: "Spangmik", note: "The water goes dark and the mountains go pink. Nothing else happens.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Thukpa", w: "Camp kitchens", price: 120, veg: true },
      { n: "Momos", w: "Small eateries", price: 90, veg: true },
      { n: "Maggi", w: "Stalls at the lake", price: 80, veg: true },
      { n: "Butter tea", w: "Everywhere", price: 30, veg: true }
    ],
    tips: [
      "An inner line permit is needed, and the drive from Leh is five hours over Chang La.",
      "Most people stay one night at Spangmik. It is 4,300 metres and cold even in summer.",
      "The lake is at its best at dawn and dusk for colour. Midday it is flat and white."
    ]
  },
  {
    id: "kasol", name: "Kasol", state: "Himachal Pradesh", code: "KSL",
    lat: 32.0106, lon: 77.3144, tier: 1, air: false, airNote: "Bhuntar, 30 km",
    blurb: "A Parvati valley village of cafes and pine, and the trailhead for Kheerganga.",
    aka: ["kasol", "parvati valley", "kheerganga", "manikaran", "tosh", "himachal"],
    slow: { n: "The Parvati river", note: "The river runs through the village. Sit on the rocks at the bend and stay there." },
    places: [
      { n: "Kasol riverside", a: "Kasol", note: "The river bank the village is built along, with cafes above it.", cost: 0, t: 0 },
      { n: "Kheerganga trek", a: "From Barshaini", note: "12km up to a meadow with hot springs. Start early, and there are camps at the top.", cost: 0, t: 0 },
      { n: "Manikaran", a: "5km", note: "Hot springs and a gurdwara that feeds anyone who comes. Free.", cost: 0, t: 1 },
      { n: "Tosh village", a: "20km", note: "A village at the end of the road above the valley, with guesthouses and nothing else.", cost: 0, t: 1 },
      { n: "Chalal village", a: "A short walk", note: "A quieter village across the river from Kasol, twenty minutes on foot.", cost: 0, t: 1 },
      { n: "Parvati river walk", a: "Along the valley", note: "The path up the valley towards Barshaini, with the river the whole way.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Shakshuka", w: "The Israeli cafes in Kasol", price: 200, veg: true },
      { n: "Hummus", w: "Cafes in Kasol", price: 180, veg: true },
      { n: "Maggi", w: "Every stall on the trail", price: 80, veg: true },
      { n: "Chai", w: "Everywhere", price: 20, veg: true }
    ],
    tips: [
      "The Kheerganga trek is 12km up and takes most of a day. There are camps at the top, so you do not have to come down the same day.",
      "Manikaran's hot springs are free, and the gurdwara langar feeds anyone who walks in.",
      "Bhuntar, 30km away, is the airport. Buses come up the valley from there."
    ]
  },
  {
    id: "spiti", name: "Spiti Valley", state: "Himachal Pradesh", code: "SPT",
    lat: 32.2464, lon: 78.0719, tier: 2, air: false, airNote: "Shimla, 245 km", rail: false, railNote: "Shimla, 245 km",
    blurb: "A cold desert at 4,000 metres, with monasteries on cliffs and villages built of mud.",
    aka: ["spiti", "kaza", "key monastery", "chandratal", "tabo", "spiti valley", "cold desert"],
    slow: { n: "The valley from Key", note: "The Spiti river, the fields, and the monastery above it. Nothing green for miles except the barley." },
    places: [
      { n: "Key Monastery", a: "Near Kaza", note: "The monastery on the hill above the river, the picture of Spiti. Free, and the monks will show you round.", cost: 0, t: 0 },
      { n: "Chandratal lake", a: "Over Kunzum La", note: "The moon lake, at 4,300 metres. Open June to October, and cold at any time.", cost: 0, t: 1 },
      { n: "Tabo monastery", a: "Tabo", note: "A thousand years old, with frescoes that are still intact. The oldest working monastery in the valley.", cost: 0, t: 1 },
      { n: "Dhankar monastery", a: "Dhankar", note: "A monastery on a cliff above the confluence of two rivers, with the old village behind it.", cost: 0, t: 1 },
      { n: "Pin valley", a: "Across the river", note: "The green side of Spiti, with the national park and snow leopards in winter.", cost: 0, t: 1 },
      { n: "Hikkim post office", a: "Near Komic", note: "The highest post office in the world, at 4,440 metres. Send yourself a card.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Thukpa", w: "Guesthouses and small eateries", price: 120, veg: true },
      { n: "Momos", w: "Kaza eateries", price: 90, veg: true },
      { n: "Seabuckthorn tea", w: "Local cafes", price: 40, veg: true },
      { n: "Butter tea", w: "Monasteries and homes", price: 30, veg: true }
    ],
    tips: [
      "The road over Kunzum La is open June to October. The Manali side is shorter, the Shimla side gentler.",
      "Kaza is the base and everything else is a drive from it. Nothing is close.",
      "Acclimatise at Kalpa or Tabo before going higher. Spiti is above 3,500 metres everywhere."
    ]
  },
  {
    id: "dalhousie", name: "Dalhousie", state: "Himachal Pradesh", code: "DLH",
    lat: 32.5387, lon: 75.9707, tier: 2, air: false, airNote: "Pathankot, 80 km", rail: false, railNote: "Pathankot, 80 km",
    blurb: "A small colonial hill town on five hills, with the Punjab plain spread out below.",
    aka: ["dalhousie", "khajjiar", "chamba", "kalatop", "himachal hill station"],
    slow: { n: "The Mall at dusk", note: "The old British promenade, with the plain far below and the lights coming on." },
    places: [
      { n: "Khajjiar", a: "22km", note: "A meadow with a lake in the middle, ringed by deodar. The reason people come.", cost: 0, t: 0 },
      { n: "Kalatop sanctuary", a: "10km", note: "A forest walk with a permit from the range office. Deodar and, if you are lucky, a bear.", cost: 0, t: 1 },
      { n: "Dainkund peak", a: "10km", note: "The highest point around, with the air force station and the whole range in view.", cost: 0, t: 1 },
      { n: "St John's church", a: "Dalhousie", note: "A stone church from the 1860s, still in use, with a view of the valley.", cost: 0, t: 1 },
      { n: "Panchpula", a: "3km", note: "A stream and a small waterfall, with the walk up from the town.", cost: 0, t: 2 },
      { n: "Subhash Baoli", a: "2km", note: "A spring where Subhash Chandra Bose is said to have stayed. Quiet, and a short walk.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Madra", w: "Himachali restaurants", price: 150, veg: true },
      { n: "Siddu", w: "Local eateries", price: 60, veg: true },
      { n: "Rajma chawal", w: "Small restaurants", price: 120, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Khajjiar is 22km and the meadow is the point. Go early, before the day buses.",
      "Kalatop needs a permit from the forest range office, and the walk is the best thing here.",
      "Pathankot, 80km below, is the railhead. The drive up takes about three hours."
    ]
  },
  {
    id: "birbilling", name: "Bir-Billing", state: "Himachal Pradesh", code: "BIR",
    lat: 32.0417, lon: 76.7183, tier: 1, air: false, airNote: "Dharamshala, 70 km", rail: false, railNote: "Ahju, 3 km",
    blurb: "One of the best paragliding sites in the world, above a Tibetan colony.",
    aka: ["bir", "billing", "paragliding", "bir billing", "tibetan colony", "himachal"],
    slow: { n: "The landing field at sunset", note: "Gliders come down out of the sky one after another while the tea stalls pack up." },
    places: [
      { n: "Billing take-off", a: "14km up", note: "The launch site at 2,400 metres, with the Kangra valley below. A taxi up in the morning.", cost: 0, t: 0 },
      { n: "Tibetan colony monastery", a: "Bir", note: "The colony the village is built around, with a monastery and carpet workshops.", cost: 0, t: 1 },
      { n: "Deer Park Institute", a: "Bir", note: "A study centre in the colony, with courses and a library. Quiet gardens.", cost: 0, t: 1 },
      { n: "Bir landing field", a: "Bir", note: "Where every flight ends, and where the cafes are.", cost: 0, t: 1 },
      { n: "Tea gardens", a: "Around Bir", note: "The Kangra valley grows tea, and the gardens are walkable.", cost: 0, t: 2 },
      { n: "Sunset at the landing field", a: "Bir", note: "Gliders coming down until the light goes.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Momos", w: "Tibetan colony eateries", price: 70, veg: true },
      { n: "Thukpa", w: "Colony kitchens", price: 90, veg: true },
      { n: "Tibetan bread", w: "Colony bakeries", price: 50, veg: true },
      { n: "Chai", w: "Everywhere", price: 20, veg: true }
    ],
    tips: [
      "Paragliding is weather dependent. Book a certified pilot, and the season is March to June and September to November.",
      "Billing is the take-off and Bir the landing, 14km apart. Taxis go up in the morning and wait.",
      "Dharamshala, 70km away, is the nearest airport."
    ]
  },
  {
    id: "patiala", name: "Patiala", state: "Punjab", code: "PTL",
    lat: 30.3398, lon: 76.3869, tier: 1, air: false, airNote: "Chandigarh, 65 km",
    blurb: "A princely city of palaces, gardens and the biggest lassi in Punjab.",
    aka: ["patiala", "qila mubarak", "baradari", "punjab", "patiala peg", "sheesh mahal"],
    slow: { n: "Baradari Gardens", note: "The old royal gardens, with the palace at one end and nobody at the other." },
    places: [
      { n: "Qila Mubarak", a: "Old city", note: "The Sikh royal fort, partly restored, with the palace and the armoury inside.", cost: 0, t: 0 },
      { n: "Sheesh Mahal", a: "Old city", note: "The mirror palace, now a museum with paintings and a medal collection.", cost: 0, t: 1 },
      { n: "Baradari Gardens", a: "Town", note: "The royal gardens, with the palace and the trees the city is proud of.", cost: 0, t: 1 },
      { n: "Moti Bagh Palace", a: "Town", note: "The last of the royal palaces, now a university. The gardens are open.", cost: 0, t: 1 },
      { n: "Gurdwara Dukhniwaran", a: "Town", note: "The city's main gurdwara, with a langar open all day.", cost: 0, t: 1 },
      { n: "The old city bazaars", a: "Old city", note: "Jutti shops, parathas and the lassi places.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Lassi", w: "The old city lassi shops", price: 60, veg: true },
      { n: "Chole kulche", w: "Street carts", price: 80, veg: true },
      { n: "Paratha", w: "Breakfast dhabas", price: 60, veg: true },
      { n: "Jalebi", w: "Sweet shops", price: 50, veg: true }
    ],
    tips: [
      "Qila Mubarak is under restoration in parts. Check what is open before you plan the day around it.",
      "The lassi here comes in steel jugs and is a meal on its own. One between two.",
      "Chandigarh, 65km away, is the airport and the railhead."
    ]
  },
  {
    id: "chandigarh", name: "Chandigarh", state: "Chandigarh", code: "IXC",
    lat: 30.7333, lon: 76.7794, tier: 2,
    blurb: "Le Corbusier's grid city: a rock garden, a lake, and roads that actually work.",
    aka: ["chandigarh", "sukhna lake", "rock garden", "sector 17", "le corbusier", "city beautiful"],
    slow: { n: "Sukhna Lake at dusk", note: "The whole city walks the lake wall in the evening. Migratory birds in winter." },
    places: [
      { n: "Rock Garden", a: "Sector 1", note: "Nek Chand's garden built from industrial waste. The best thing in the city.", cost: 30, t: 0 },
      { n: "Sukhna Lake", a: "Sector 1", note: "The lake at the foot of the Shivaliks, with a walk all the way round.", cost: 0, t: 2 },
      { n: "Capitol Complex", a: "Sector 1", note: "Le Corbusier's government buildings, a UNESCO site. Tours need booking.", cost: 0, t: 1 },
      { n: "Government Museum", a: "Sector 10", note: "Gandhara sculpture and a good natural history gallery. Closed Mondays.", cost: 10, t: 1 },
      { n: "Rose Garden", a: "Sector 16", note: "One of the largest rose gardens in Asia, best in February and March.", cost: 0, t: 1 },
      { n: "Sector 17 plaza", a: "Sector 17", note: "The city's centre: shops, food, and the pedestrian square.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Chole bhature", w: "Sector 17 and the old sector markets", price: 80, veg: true },
      { n: "Lassi", w: "Dairy shops in the sectors", price: 60, veg: true },
      { n: "Amritsari kulcha", w: "Sector 22 market", price: 70, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "The Rock Garden is made of industrial waste and is genuinely unlike anything else in India.",
      "Sukhna Lake at sunset is where the city goes, and the birds come in winter.",
      "Chandigarh is the base for Kasauli, Morni Hills and Patiala, all within 90 minutes."
    ]
  },
  {
    id: "kurukshetra", name: "Kurukshetra", state: "Haryana", code: "KKT",
    lat: 29.9695, lon: 76.8783, tier: 1, air: false, airNote: "Chandigarh, 90 km",
    blurb: "The battlefield of the Mahabharata, with a lake and a museum that takes it seriously.",
    aka: ["kurukshetra", "brahma sarovar", "jyotisar", "haryana", "mahabharata", "thanesar"],
    slow: { n: "Brahma Sarovar at dusk", note: "One of the largest tanks in India, with the temples around it and the birds over it." },
    places: [
      { n: "Brahma Sarovar", a: "Kurukshetra", note: "The great tank, with temples and ghats around it. Free, and best at sunset.", cost: 0, t: 0 },
      { n: "Jyotisar", a: "5km", note: "The banyan tree where the Gita is said to have been spoken, with a light show in the evening.", cost: 0, t: 1 },
      { n: "Krishna Museum", a: "Kurukshetra", note: "A museum of Krishna in art, across two buildings. Closed Mondays.", cost: 20, t: 1 },
      { n: "Sheikh Chilli's tomb", a: "Thanesar", note: "A Mughal tomb and madrasa complex, with a garden, and almost nobody there.", cost: 0, t: 1 },
      { n: "Sannihit Sarovar", a: "Kurukshetra", note: "The second tank, where the eclipse bathing happens.", cost: 0, t: 2 },
      { n: "Bhishma Kund", a: "Narkatari", note: "Where Bhishma is said to have asked for water. A small tank and a temple.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Kachori", w: "Morning stalls near the sarovar", price: 30, veg: true },
      { n: "Lassi", w: "Dairy shops", price: 40, veg: true },
      { n: "Chole", w: "Street carts", price: 60, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "Brahma Sarovar draws hundreds of thousands at a solar eclipse. Check the calendar if you want it quiet.",
      "Jyotisar is 5km out, and the evening light and sound show is the reason to go late.",
      "It is on the GT road, 160km from Delhi and 90 from Chandigarh, so it splits a drive well."
    ]
  },
  {
    id: "morni", name: "Morni Hills", state: "Haryana", code: "MRN",
    lat: 30.6833, lon: 77.1, tier: 1, air: false, airNote: "Chandigarh, 45 km", rail: false, railNote: "Kalka, 40 km", coverage: "thin",
    blurb: "Haryana's only hill station: two lakes, a fort, and a quiet road up.",
    aka: ["morni", "morni hills", "haryana hills", "tikkar tal", "panchkula"],
    slow: { n: "Tikkar Tal", note: "Two small lakes in the hills, with a road between them and almost nobody on it." },
    places: [
      { n: "Tikkar Tal", a: "Morni", note: "The pair of lakes the hills are known for. Walking, and a few boats.", cost: 0, t: 0 },
      { n: "The ridge walk", a: "Above the town", note: "A track along the ridge with the plains on one side and the hills on the other.", cost: 0, t: 0 },
      { n: "Morni fort", a: "Morni", note: "A small ruined fort above the town, with a view over the plains.", cost: 0, t: 1 },
      { n: "Adventure park", a: "Near Tikkar Tal", note: "Ziplines and rope courses run by the tourism department.", cost: 0, t: 1 },
      { n: "Sunset point", a: "On the ridge", note: "The plains go orange and the lights of Panchkula come on.", cost: 0, t: 2 }
    ],
    foods: [
      { n: "Paratha", w: "Roadside dhabas", price: 50, veg: true },
      { n: "Maggi", w: "Stalls at the lakes", price: 60, veg: true },
      { n: "Rajma chawal", w: "Small eateries", price: 120, veg: true },
      { n: "Chai", w: "Everywhere", price: 15, veg: true }
    ],
    tips: [
      "It is 45km from Chandigarh and the closest hills to Delhi.",
      "The road up is narrow and single track in places. Go on a weekday.",
      "There are very few places to stay. Most people come up for the day."
    ]
  }

];

if (typeof module !== "undefined") module.exports = { ORIGIN, DESTINATIONS };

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
  mathura: [["Mathura, around Holi Gate", "Dharamshalas, lodges and small hotels", "Temple visits, tight budgets", "Walk to Krishna Janmabhoomi and Vishram Ghat. The lanes are narrow and busy.", 0.85], ["Vrindavan, near Banke Bihari", "Guesthouses and ashram stays", "Being inside the temple lanes", "12km from Mathura, so this is a different base, not a suburb.", 0.9], ["Mathura, on the highway side", "Mid-range hotels with parking", "Families, anyone driving", "Easier parking and quieter nights, a short ride from the ghats.", 1.15]],
  prayagraj: [["Civil Lines", "City hotels and guesthouses", "Most people", "Central, near the museum, the cathedral and the better food.", 1.0], ["Around Prayagraj Junction", "Budget hotels and lodges", "Late trains", "A short ride to the Sangam.", 0.85], ["Daraganj, by the river", "Dharamshalas and simple lodges", "Dawn at the Sangam", "Walk to the ghats. Very basic rooms.", 0.8]],
  kushinagar: [["Near the Mahaparinirvana temple", "Monastery guesthouses and small hotels", "Pilgrims, early walks", "Everything worth seeing is within a kilometre on foot.", 0.85], ["Kushinagar town", "Budget hotels", "Families, anyone driving", "A short auto ride from the temple, with easier parking.", 0.9]],
  mussoorie: [["The Mall and Picture Palace end", "Hotels of every price", "First visits, walkers", "The Mall and the ropeway are at the door.", 1.1], ["Landour", "Heritage guesthouses and homestays", "Quiet, longer stays", "Uphill 3km, cooler, and the best bakery in the hills.", 1.2], ["Library Bazaar and Kulri", "Budget lodges and guesthouses", "Tight budgets", "The cheaper end of the Mall, still walkable to everything.", 0.9]],
  kedarnath: [["Beside the temple", "Basic guesthouses and dharamshalas", "Darshan at dawn", "All on foot, no cars, and cold at night even in summer.", 1.0], ["Gaurikund", "Lodges at the road head", "Starting the climb early", "The road ends here; the trek or pony starts from this point.", 0.9]],
  badrinath: [["Badrinath town, by the temple", "Guesthouses, dharamshalas and trust hotels", "Darshan and aarti", "All on foot, and rooms are basic.", 0.95], ["Joshimath", "Hotels and lodges", "A base for Auli and the dham", "45km down the valley, warmer, with better rooms.", 0.9]],
  auli: [["Auli top, near the slopes", "Ski resorts and guesthouses", "Skiers, views", "Walk to the slopes. Cold, quiet, and not much food.", 1.2], ["Joshimath", "Hotels and homestays", "Value, warmer nights", "The ropeway starts here, 15km below Auli.", 0.85]],
  jimcorbett: [["Ramnagar", "Hotels and guesthouses", "Safari mornings, permits", "The park gates are 10 to 30km out, so mornings start early.", 0.9], ["Forest rest houses (Dhikala, Bijrani)", "Forest department rest houses", "Being inside the park", "Booked through the forest department, months ahead, and worth it once.", 1.0], ["Marchula and Mohan", "Riverside resorts", "Families, a slow weekend", "On the Ramganga, half an hour from the gates.", 1.3]],
  kausani: [["On the ridge, facing Nanda Devi", "Guesthouses and small hotels", "The view", "Ask for a north-facing room; that is what you came for.", 0.9], ["Kausani town", "Budget lodges and homestays", "Value", "A short walk up to the ridge.", 0.8]],
  delhi: [["Paharganj", "Hostels, guesthouses and budget hotels", "Backpackers, train arrivals", "Walk to New Delhi station and the Metro. Loud, cheap, and central.", 0.8], ["Karol Bagh and Rajendra Place", "Mid-range hotels", "Families, value", "Metro connected, better rooms for the money.", 1.0], ["South Delhi: Hauz Khas and Saket", "Boutique hotels and hostels", "Longer stays, food", "Quieter and greener, further from Old Delhi.", 1.2]],
  bikaner: [["Old city near Kote Gate", "Haveli guesthouses and hotels", "First visits", "Walk to the bazaar and Junagarh Fort.", 1.0], ["Civil Lines and the station", "City hotels", "Train arrivals, anyone driving", "Wider roads and parking, a short ride to the fort.", 0.95]],
  mountabu: [["Nakki Lake area", "Hotels and guesthouses", "Most people", "Walk to the lake, the bazaar and the sunset point.", 1.1], ["Near Dilwara and the Abu Road side", "Budget lodges and dharamshalas", "Value, quieter nights", "A short ride from the lake.", 0.85]],
  ranthambore: [["Sawai Madhopur town", "Hotels and guesthouses", "Value, safari mornings", "The park gates are about 10km out.", 0.9], ["Near the park gates at Sherpur", "Resorts and tented camps", "Wildlife-first stays", "Closer to the gates, and much more expensive.", 1.4]],
  bundi: [["Near the palace and the stepwells", "Haveli guesthouses", "Walkers", "Everything worth seeing is within a kilometre.", 0.9], ["Kota road and the station", "Budget hotels", "Late trains", "A short auto ride into the old town.", 0.85]],
  chittorgarh: [["Chittorgarh town", "Budget hotels and lodges", "Most people", "The fort road starts from town.", 0.85], ["Near the fort gate", "Guesthouses", "Early fort mornings", "A few basic stays up the hill.", 0.9]],
  ahmedabad: [["Old city, around Manek Chowk", "Havelis and guesthouses", "Food, walkers", "Walk to the pols, the market and the Jama Masjid.", 0.9], ["Navrangpura and CG Road", "City hotels", "Comfort, business", "Central, with restaurants and the Metro.", 1.15], ["Sabarmati", "Mid-range hotels", "Ashram visits, early trains", "By the ashram and the riverfront.", 1.0]],
  somnath: [["Temple area, Prabhas Patan", "Dharamshalas and trust guesthouses", "Darshan at dawn", "Walk to the temple and the sea.", 0.8], ["Somnath beach road", "Hotels", "Families", "Sea-facing rooms, a short ride from the temple.", 1.1]],
  dwarka: [["Around the temple", "Dharamshalas and budget hotels", "Pilgrims", "Walk to the temple and Gomti Ghat.", 0.8], ["Beach road", "Hotels and guesthouses", "Families", "Sea views, a short ride from the temple.", 1.1]],
  gir: [["Sasan Gir village", "Guesthouses and resorts", "Safaris", "The gate is at the edge of the village.", 1.0], ["Devalia and Talala", "Rural homestays", "Quiet, families", "Closer to the interpretation zone, further from the gate.", 0.9]],
  kevadia: [["Ekta Nagar", "Hotels and a tent city", "Two days at the site", "Walk or shuttle to everything.", 1.2], ["Kevadia village and Rajpipla", "Guesthouses", "Value", "A short drive from the gates.", 0.85]],
  silvassa: [["Silvassa town", "Small hotels and guesthouses", "Value", "Near the lake garden and the museum.", 0.9], ["Khanvel and Dudhni", "Riverside resorts", "Families, weekends", "20km out, quieter, with the river at the door.", 1.2]],
  pune: [["Koregaon Park and Kalyani Nagar", "Boutique hotels and hostels", "Food, nights out", "Cafes and bars within walking distance.", 1.2], ["Deccan and FC Road", "Guesthouses and city hotels", "Students, value", "Central, near the university and the old city.", 0.95], ["Around the station and Camp", "Budget hotels", "Train arrivals", "Walk to MG Road and the Camp bazaar.", 0.85]],
  nashik: [["Panchvati and the ghats", "Lodges and dharamshalas", "Temples, value", "Walk to Kalaram and the river.", 0.8], ["College Road and Gangapur Road", "City hotels", "Comfort, food", "Central, with restaurants and the wine route out of town.", 1.1]],
  shirdi: [["Around the temple", "Trust guesthouses, dharamshalas and hotels", "Darshan", "Walk to the queue. Rooms are plain and there are hundreds of them.", 0.85], ["Shirdi outskirts", "Mid-range hotels", "Families, comfort", "Quieter, with parking and shuttle buses into the temple area.", 1.1]],
  kolhapur: [["Around Mahalaxmi temple", "Lodges and budget hotels", "Temple visits", "Walk to the temple and the old market.", 0.8], ["Rajarampuri and the station", "City hotels", "Comfort, trains", "Central, with the restaurants the town is proud of.", 1.0]],
  alibaug: [["Alibaug town and beach", "Guesthouses and villas", "Most people", "Walk to the beach and the fort.", 1.1], ["Kashid and Murud", "Beach resorts and homestays", "Quiet beach days", "30 to 45km south, cheaper and emptier midweek.", 1.0]],
  lonavala: [["Near the market and the station", "Hotels and guesthouses", "No car", "Walk to the market, the chikki shops and the taxis.", 1.0], ["Khandala and Tungarli", "Resorts and villas", "Couples, weekends", "Valley views, and you need a car.", 1.25]],
  tadoba: [["Moharli", "Lodges and homestays", "Safari mornings", "The main gate is at the village edge.", 0.95], ["Kolara and Navegaon gates", "Forest rest houses and camps", "Quieter gates", "Further out, fewer jeeps, cheaper permits.", 1.0]],
  bhopal: [["Old city and the lake", "Guesthouses and hotels", "Sights, food", "Walk to Taj-ul-Masajid and the lake.", 0.9], ["New Market and MP Nagar", "City hotels", "Comfort, trains", "Central, near the restaurants and the station.", 1.1]],
  indore: [["Vijay Nagar", "City hotels and hostels", "Value, food", "Chappan Dukan is here.", 1.0], ["Old city around Rajwada", "Guesthouses and budget hotels", "Sights, Sarafa at night", "Walk to the palace and the night market.", 0.9]],
  pachmarhi: [["Pachmarhi town", "Hotels and guesthouses", "Most people", "Walk to the market and the caves.", 1.0], ["On the falls road", "Resorts and camps", "Quiet, families", "A short drive from town, with trees around.", 1.15]],
  bandhavgarh: [["Tala village", "Lodges and homestays", "Tala zone safaris", "The gate is a short drive from the village.", 1.1], ["On the Umaria road", "Resorts", "Families, value", "Cheaper, further from the gate.", 1.0]],
  gwalior: [["Lashkar and the old city", "Budget hotels and lodges", "Sights, food", "Walk to Tansen's tomb and the markets.", 0.85], ["City centre and the station", "City hotels", "Comfort, trains", "A short ride to the fort road.", 1.0]],
  maheshwar: [["Near the fort and ghats", "Guesthouses and heritage hotels", "Riverside mornings", "Walk to the ghats and the fort.", 1.0], ["Town side", "Budget lodges", "Value", "A short walk from the ghats.", 0.85]],
  jabalpur: [["Civil Lines and Napier Town", "City hotels", "Comfort", "Central, near the restaurants.", 1.0], ["Bhedaghat", "Small guesthouses", "Early boat rides", "A short walk to the jetty and the falls.", 0.9]],
  omkareshwar: [["Island side near the temple", "Dharamshalas and guesthouses", "Darshan at dawn", "Walk to the temple and the ghats.", 0.8], ["Mainland, by the bridge", "Hotels and lodges", "Families, parking", "A short walk over the bridge to the island.", 0.95]],
  orchha: [["Orchha village", "Guesthouses and homestays", "Monuments on foot", "Everything is within a kilometre.", 0.9], ["Jhansi", "City hotels", "Trains, comfort", "18km away, with better rooms and restaurants.", 1.0]],
  chitrakote: [["Jagdalpur", "Hotels and guesthouses", "Bastar base", "The falls are 40km out.", 0.9], ["Near the falls", "Small resorts and huts", "Sunset at the falls", "A handful of places, and basic.", 1.0]],
  raipur: [["City centre and Pandri", "City hotels", "Comfort, transport", "Central, with restaurants and the bus stand.", 1.0], ["Near the airport", "Business hotels", "Early flights", "A short ride to the terminal.", 1.05]],
  ranchi: [["City centre and Lalpur", "City hotels", "Comfort", "Central, near the restaurants.", 1.0], ["Near the station", "Budget hotels", "Trains", "A short ride to the centre.", 0.85]],
  netarhat: [["Netarhat town", "Government guesthouses and small hotels", "Sunrise, quiet", "Walk to the points. Only a few rooms in town.", 0.9]],
  deoghar: [["Around the temple", "Dharamshalas and budget hotels", "Darshan", "Walk to the temple queue.", 0.8], ["Station road", "Hotels", "Families", "A short ride to the temple.", 1.0]],
  patna: [["Fraser Road and the station", "City hotels", "Trains, value", "Central, near the restaurants.", 0.95], ["Boring Road", "Mid-range hotels", "Comfort", "Quieter, a short ride from the centre.", 1.1]],
  rajgir: [["Rajgir town", "Hotels and guesthouses", "Ruins and hills", "Walk to the springs and the ropeway.", 0.9], ["Near Nalanda", "Small guesthouses", "Early ruins", "12km out, and basic.", 0.85]],
  vaishali: [["Vaishali village", "One or two guesthouses", "A quiet night", "Basic, and the ruins are on foot.", 0.8], ["Patna", "City hotels", "Comfort", "55km, and a proper base.", 1.0]],
  sundarbans: [["Gadkhali and Dayapur", "Lodges and homestays", "Boat safaris", "Boats leave from the jetty at the lodge.", 1.1], ["Sajnekhali", "Forest department cottages", "Being inside the reserve", "Basic, and booked through the forest office.", 1.0]],
  shantiniketan: [["Near the campus", "Guesthouses and homestays", "Most people", "Walk to Visva Bharati and the mela ground.", 0.95], ["Bolpur town", "Hotels", "Trains, value", "A short ride from the campus.", 1.0]],
  kalimpong: [["Town centre near the market", "Hotels and guesthouses", "Walkers", "Walk to the market and the monasteries.", 1.0], ["Deolo and upper Kalimpong", "Homestays and resorts", "Views, quiet", "Higher up, with Kanchenjunga on a clear morning.", 1.15]],
  digha: [["New Digha", "Hotels and guesthouses", "Families", "Walk to the promenade and the beach.", 1.0], ["Old Digha", "Budget hotels", "Value", "Cheaper, busier, and closer to the market.", 0.85]],
  pelling: [["Upper Pelling ridge", "Hotels and homestays", "The mountain view", "Ask for a Kanchenjunga-facing room.", 1.1], ["Pelling bazaar", "Budget hotels", "Value", "Walk to the market and the monastery road.", 0.9]],
  lachung: [["Lachung village", "Guesthouses and homestays", "Valley trips", "Most packages here are full board.", 1.1]],
  guwahati: [["Paltan Bazaar and Fancy Bazaar", "Budget hotels and guesthouses", "Transport, markets", "Walk to the river and the bus stands.", 0.9], ["Zoo Road and GS Road", "City hotels", "Comfort, food", "Central, with the restaurants the city is proud of.", 1.1]],
  majuli: [["Kamalabari", "Guesthouses and satra rooms", "Most people", "Near the ferry ghat and the satras.", 0.85], ["Mishing villages", "Homestays", "Village life", "Basic, with meals included.", 0.9]],
  manas: [["Bansbari and Mothanguri", "Forest lodges and homestays", "Safaris", "The gate is at the lodge.", 0.95], ["Barpeta Road", "Budget hotels", "Trains", "40km from the gate.", 0.85]],
  sohra: [["Sohra town", "Guesthouses and homestays", "Most people", "Walk to the market and the caves.", 0.95], ["On the falls road", "Homestays", "Quiet, views", "A short drive from town, with the cliff at the door.", 1.0]],
  dawki: [["Dawki town", "Guesthouses", "Boats, border", "Walk to the river.", 0.9], ["Shnongpdeng", "Riverside camps", "Quiet, camping", "Right on the water, basic.", 1.0]],
  tawang: [["Tawang town", "Hotels and guesthouses", "Most people", "Walk to the monastery and the market.", 1.0], ["Dirang and Bomdila", "Hotels", "Breaking the drive", "Halfway stops on the road in.", 0.9]],
  ziro: [["Hapoli and Old Ziro", "Homestays and guesthouses", "Villages, festival", "Basic rooms, meals on request.", 0.9]],
  kohima: [["Kohima town", "Hotels and guesthouses", "Most people", "Walk to the war cemetery and the market.", 1.0], ["Kisama", "Homestays", "Hornbill festival", "At the festival ground.", 1.1]],
  mokokchung: [["Mokokchung town", "Hotels and guesthouses", "Most people", "Walk to the market and the churches.", 0.9]],
  imphal: [["Imphal city centre", "Hotels and guesthouses", "Most people", "Walk to Kangla and Ima Keithel.", 1.0]],
  loktak: [["Sendra", "Tourist lodge and homestays", "Lake views", "Boats leave from the jetty below.", 0.9], ["Moirang", "Guesthouses", "Museum, value", "A short drive to the lake.", 0.85]],
  aizawl: [["Aizawl centre", "Hotels and guesthouses", "Most people", "Walk to Bara Bazar and the museum.", 1.0]],
  reiek: [["Reiek village", "One guesthouse", "Sunrise", "Basic, and book ahead.", 0.85], ["Aizawl", "Hotels", "Comfort", "30km, and a proper base.", 1.0]],
  agartala: [["Agartala centre", "Hotels and guesthouses", "Most people", "Walk to the palace and the lake.", 1.0]],
  neermahal: [["Melaghar", "Small guesthouses", "The palace early", "Basic rooms near the jetty.", 0.85], ["Agartala", "Hotels", "Comfort", "55km, and a proper base.", 1.0]],
  bhubaneswar: [["Old town near Lingaraj", "Guesthouses and budget hotels", "Temples", "Walk to the temple cluster.", 0.85], ["Jaydev Vihar and Patia", "City hotels", "Comfort", "The newer part of town, with restaurants.", 1.1]],
  konark: [["Konark village", "Guesthouses and lodges", "Early temple", "Walk to the temple gate.", 0.9], ["Chandrabhaga beach", "Small resorts", "Beach, quiet", "A short drive from the temple.", 1.0]],
  chilika: [["Satapada", "Lodges and homestays", "Dolphins", "Boats leave from the jetty.", 0.95], ["Barkul", "OTDC and private hotels", "Lake views", "The other main jetty, quieter.", 1.0]],
  vijayawada: [["City centre and Benz Circle", "City hotels", "Comfort", "Central, with the restaurants.", 1.0], ["Near the temple", "Budget hotels", "Darshan", "Walk to Kanaka Durga.", 0.85]],
  srisailam: [["Temple area", "Trust guesthouses and dharamshalas", "Darshan", "Walk to the temple.", 0.8], ["Srisailam town", "Hotels", "Families", "A short drive from the temple.", 1.0]],
  gandikota: [["Gandikota", "AP tourism hotel and a few tents", "Sunrise at the gorge", "The only rooms at the site.", 0.95], ["Kadapa", "Hotels", "Value", "80km, and a proper base.", 0.9]],
  lepakshi: [["Hindupur", "Budget hotels", "A base", "40km from the temple.", 0.85], ["Bengaluru", "City hotels", "Comfort", "A day trip from the city.", 1.0]],
  warangal: [["Warangal city", "Hotels and guesthouses", "Most people", "Walk to the fort and the temple.", 0.95], ["Hanamkonda", "Budget hotels", "Value", "A short ride from the fort.", 0.85]],
  badami: [["Badami town", "Guesthouses and hotels", "Caves, value", "Walk to the caves and the lake.", 0.85], ["On the Pattadakal road", "Small resorts", "Quiet", "A short drive from both sites.", 1.0]],
  kabini: [["On the Kabini river", "Jungle lodges and resorts", "Safaris", "Boats and jeeps leave from the lodges.", 1.3], ["H D Kote", "Guesthouses", "Value", "A short drive from the gates.", 0.9]],
  wayanad: [["Kalpetta", "Hotels and homestays", "Base for the district", "Central, with the sights spread around it.", 0.9], ["Vythiri and Meppadi", "Resorts and estate stays", "Quiet, views", "In the hills, with the falls and the peaks nearby.", 1.2]],
  thekkady: [["Kumily", "Hotels and homestays", "Most people", "Walk to the park gate.", 0.95], ["Inside the reserve", "Forest department cottages", "Being in the forest", "Booked through the forest office.", 1.1]],
  kovalam: [["Lighthouse beach", "Guesthouses and small hotels", "Beach, cafes", "Walk to the lighthouse and the restaurants.", 1.0], ["Samudra beach", "Resorts", "Quiet, families", "The northern beach, much calmer.", 1.2]],
  chennai: [["Mylapore", "Guesthouses and hotels", "Temples, food", "Walk to Kapaleeshwarar and the market.", 0.95], ["T Nagar and Nungambakkam", "City hotels", "Shopping, comfort", "Central, with restaurants.", 1.1], ["Besant Nagar", "Guesthouses", "Beach, quiet", "Elliot's Beach at the door.", 1.05]],
  thanjavur: [["Near the Big Temple", "Hotels and guesthouses", "Temple visits", "Walk to the temple and the palace.", 0.9], ["City centre", "Hotels", "Comfort", "Central, with the restaurants.", 1.0]],
  yercaud: [["Around the lake", "Hotels and guesthouses", "Walkers", "Walk to the lake and the gardens.", 1.0], ["On the ghat road", "Resorts", "Views, quiet", "A short drive from town.", 1.15]],
  agatti: [["Agatti", "Government guesthouse and a few private stays", "The lagoon", "Limited rooms, booked through the administration or an operator.", 1.2], ["Bangaram", "One resort", "Isolation", "A boat ride from Agatti, and expensive.", 1.6]],
  gulmarg: [["Gulmarg meadow", "Hotels and guesthouses", "The meadow, skiing", "Walk to the gondola.", 1.2], ["Tangmarg", "Budget hotels", "Value", "13km below, on the road up.", 0.85]],
  pahalgam: [["Pahalgam town", "Hotels and guesthouses", "Most people", "Walk to the river and the market.", 1.1], ["Aru valley", "Guesthouses and camps", "Quiet, trekking", "12km up, and basic.", 1.0]],
  jammu: [["Jammu city", "City hotels", "Trains, comfort", "Central, with restaurants.", 1.0], ["Katra", "Hotels and guesthouses", "Vaishno Devi", "At the start of the climb.", 0.95]],
  nubra: [["Hunder and Diskit", "Guesthouses and camps", "Dunes, monasteries", "Basic, with meals on request.", 1.1], ["Turtuk", "Homestays", "The last village", "Very basic, and the best hospitality in the valley.", 0.95]],
  pangong: [["Spangmik", "Camps and homestays", "The lake", "Seasonal, and very cold at night.", 1.2], ["Leh", "Hotels", "Comfort", "A very long day trip, or a base.", 1.0]],
  kasol: [["Kasol", "Guesthouses and hostels", "Most people", "Walk to the river and the cafes.", 0.9], ["Tosh and Chalal", "Guesthouses", "Quiet, trekking", "A walk or a short drive from Kasol.", 0.95]],
  spiti: [["Kaza", "Guesthouses and homestays", "Base for the valley", "Basic, and the only real town.", 1.0], ["Tabo and Dhankar", "Homestays and monastery guesthouses", "Quiet, old monasteries", "Very basic, with meals.", 0.9]],
  dalhousie: [["Dalhousie town", "Hotels and guesthouses", "Walkers", "Walk to the churches and the viewpoints.", 1.05], ["Khajjiar", "Resorts and huts", "The meadow", "22km out, and quiet.", 1.1]],
  birbilling: [["Bir", "Guesthouses and hostels", "Flying, cafes", "Walk to the landing field.", 0.9], ["Billing", "Camps and guesthouses", "Early flights", "At the take-off, and basic.", 1.0]],
  patiala: [["City centre", "Hotels and guesthouses", "Most people", "Walk to the Qila and the gardens.", 0.95]],
  chandigarh: [["Sector 17 and 22", "City hotels", "Central", "Walk to the plaza and the gardens.", 1.05], ["Sector 35 and 43", "Guesthouses", "Value", "Quieter, a short ride from the centre.", 0.9]],
  kurukshetra: [["Town centre", "Hotels and dharamshalas", "Most people", "Walk to the sarovars.", 0.85]],
  morni: [["Morni village", "A few guesthouses", "Quiet nights", "Basic, and limited.", 0.9]],
};

/* Fares and distances are worked out from published numbers, not hand-set rates.
   Road distance: the driving distance between the two places in km.
   Fuel: state petrol rates on 2 January 2027.
   Train: Indian Railways Mail/Express fare table in force from 26 December 2025. */
const FUEL_DATE = "2 January 2027";
const FUEL = {
  "Karnataka": 111.79,
  "Goa": 104.13,
  "Rajasthan": 112.31,
  "Uttar Pradesh": 101.67,
  "Uttarakhand": 102.16,
  "Kerala": 113.74,
  "Puducherry": 103.37,
  "West Bengal": 114.28,
  "Punjab": 105.56,
  "Himachal Pradesh": 108.64,
  "Jammu and Kashmir": 106.35,
  "Ladakh": 106.35,
  "Sikkim": 110.95,
  "Meghalaya": 101.92,
  "Odisha": 110.32,
  "Assam": 106.76,
  "Bihar": 115.06,
  "Madhya Pradesh": 115.85,
  "Maharashtra": 111.78,
  "Gujarat": 101.83,
  "Telangana": 117.06,
  "Andhra Pradesh": 117.73,
  "Tamil Nadu": 108.95,
  "Andaman and Nicobar": 88.66,
  "Arunachal Pradesh": 99.69,
  "Chandigarh": 101.51,
  "Chhattisgarh": 109.73,
  "Dadra and Nagar Haveli and Daman and Diu": 99.50,
  "Delhi": 102.12,
  "Haryana": 103.32,
  "Jharkhand": 105.43,
  "Manipur": 106.87,
  "Mizoram": 106.81,
  "Nagaland": 103.67,
  "Tripura": 96.70,
  "Lakshadweep": 113.74
};

const ROAD_IDS = ["hampi", "goa", "udaipur", "jaipur", "varanasi", "rishikesh", "kochi", "puducherry", "mysuru", "gokarna", "munnar", "darjeeling", "jodhpur", "jaisalmer", "pushkar", "agra", "lucknow", "amritsar", "shimla", "manali", "dharamshala", "leh", "srinagar", "haridwar", "nainital", "kolkata", "gangtok", "shillong", "puri", "kaziranga", "bodhgaya", "khajuraho", "mumbai", "aurangabad", "mahabaleshwar", "kutch", "diu", "hyderabad", "visakhapatnam", "tirupati", "ooty", "kodaikanal", "mahabalipuram", "madurai", "rameswaram", "kanyakumari", "coorg", "chikmagalur", "udupi", "alappuzha", "varkala", "portblair", "ujjain", "ayodhya", "mathura", "prayagraj", "kushinagar", "mussoorie", "kedarnath", "badrinath", "auli", "jimcorbett", "kausani", "delhi", "bikaner", "mountabu", "ranthambore", "bundi", "chittorgarh", "ahmedabad", "somnath", "dwarka", "gir", "kevadia", "silvassa", "pune", "nashik", "shirdi", "kolhapur", "alibaug", "lonavala", "tadoba", "bhopal", "indore", "pachmarhi", "bandhavgarh", "gwalior", "maheshwar", "jabalpur", "omkareshwar", "orchha", "chitrakote", "raipur", "ranchi", "netarhat", "deoghar", "patna", "rajgir", "vaishali", "sundarbans", "shantiniketan", "kalimpong", "digha", "pelling", "lachung", "guwahati", "majuli", "manas", "sohra", "dawki", "tawang", "ziro", "kohima", "mokokchung", "imphal", "loktak", "aizawl", "reiek", "agartala", "neermahal", "bhubaneswar", "konark", "chilika", "vijayawada", "srisailam", "gandikota", "lepakshi", "warangal", "badami", "kabini", "wayanad", "thekkady", "kovalam", "chennai", "thanjavur", "yercaud", "agatti", "gulmarg", "pahalgam", "jammu", "nubra", "pangong", "kasol", "spiti", "dalhousie", "birbilling", "patiala", "chandigarh", "kurukshetra", "morni"];
const ROAD_KM = [
  [0,339,603,1623,1847,1813,2270,507,337,143,485,430,2429,1867,2093,1828,1975,1887,2473,2400,2566,2539,2988,2802,2250,2211,1881,2484,2537,1477,2785,1997,1612,984,925,782,1773,1715,566,1012,259,296,413,326,419,551,640,255,237,403,557,664,4093,1358,1887,1957,1718,2017,2286,2524,2608,2578,2266,2299,2030,2077,1649,1735,1643,1586,1425,1779,1821,1710,1285,1105,838,971,899,612,977,901,1035,1439,1303,1337,1545,1782,1234,1366,1245,1672,1126,1314,1837,1821,2075,2044,2075,2052,1980,1953,2435,1730,2492,2553,2631,2937,2588,2465,2457,3060,3019,2830,2956,2772,2763,2583,2566,2297,2279,1442,1485,1360,670,460,278,113,727,451,208,270,496,694,328,367,181,,2851,2788,2600,3114,3024,2548,2825,2577,2527,2267,2299,2204,2306],
  [338,0,353,1315,1539,1692,1962,722,611,394,306,775,2313,1559,1785,1520,1667,1740,2165,2091,2258,2231,2679,2494,1942,2002,1781,2385,2437,1377,2684,1794,1491,676,617,504,1465,1407,370,912,448,546,758,585,765,896,985,437,292,393,784,893,3993,1050,1765,1649,1596,1896,1977,2216,2300,2270,1958,2138,1722,1769,1341,1427,1335,1278,1117,1471,1513,1402,977,797,530,663,591,362,669,593,839,1131,995,1094,1424,1549,926,1245,937,1471,906,1118,1658,1624,1974,1847,1853,1856,1880,1853,2337,1629,2393,2454,2531,2836,2487,2365,2356,2959,2918,2729,2856,2671,2662,2482,2466,2196,2178,1342,1384,1259,570,363,277,277,531,143,459,521,841,1039,565,712,526,,2543,2480,2292,2806,2716,2240,2516,2269,2219,1959,1991,1896,1998],
  [602,353,0,1224,1551,1759,1974,772,937,658,143,861,2446,1468,1695,1503,1679,1807,2177,2103,2270,2243,2691,2506,1954,2014,2140,2519,2796,1722,2991,1994,1558,538,635,377,1375,1317,683,1257,787,810,1021,926,1028,1160,1249,495,441,308,828,937,4352,1062,1833,1661,1664,1963,1989,2228,2312,2282,1970,2150,1734,1678,1250,1439,1347,1348,1027,1381,1422,1311,929,690,481,675,603,221,493,505,1034,1198,1007,1161,1491,1616,938,1312,969,1538,1230,1309,1850,1816,2103,1991,2056,2001,2239,2165,2470,1975,2527,2588,2825,3254,2743,2724,2716,3168,3191,3089,3204,3031,3022,2842,2825,2556,2537,1688,1730,1605,908,702,616,582,855,252,621,608,896,993,904,976,790,,2555,2492,2304,2818,2728,2252,2528,2281,2231,1971,2003,1908,2010],
  [1626,1319,1235,0,393,1132,911,2010,1916,1682,1420,2064,1820,250,531,277,616,912,961,973,1140,1132,1561,1354,892,951,1803,1892,2293,1740,2364,1376,777,701,728,913,568,618,1234,1686,1753,1834,2046,1890,2053,2184,2273,1725,1580,1576,2072,2181,3967,388,1050,599,1007,1239,927,1165,1249,1220,907,1087,672,480,160,438,266,112,255,682,697,612,402,554,831,652,737,1059,788,768,1032,575,436,790,1001,646,454,842,496,614,1369,1150,1546,1396,1602,1373,1438,1383,1909,1690,1844,1902,1900,1961,2198,2627,2116,2339,2330,2541,2564,2527,2577,2645,2636,2456,2440,2170,2152,1705,1748,1754,1495,1431,1582,1606,1274,1229,1747,1809,2129,2327,1870,2000,1814,,1403,1340,1152,1687,1598,1121,1396,1129,1100,834,872,810,900],
  [1845,1538,1541,393,0,834,535,2229,2094,1901,1658,2283,1476,328,610,142,239,572,653,580,747,720,1168,983,515,574,1505,1548,1950,1678,2021,1078,624,1140,955,1268,848,1012,1357,1727,1884,2054,2265,2042,2272,2403,2493,1945,1799,1813,2292,2401,3642,486,707,222,713,895,550,788,872,843,530,710,295,335,488,194,217,304,649,1076,1035,1007,770,993,1145,958,945,1350,1227,1158,1103,586,544,806,847,332,637,793,631,465,1440,1145,1249,1206,1304,1077,1140,1088,1611,1392,1500,1604,1557,1618,1855,2284,1773,1995,2022,2198,2221,2183,2234,2318,2371,2158,2142,1873,1854,1643,1686,1740,1620,1554,1695,1825,1376,1448,1966,2028,2349,2546,1992,2219,2034,,1033,969,781,1295,1205,729,1004,759,708,449,480,417,507],
  [1814,1618,1755,1135,832,0,829,2294,1977,1967,1827,2243,708,1160,1442,974,593,297,1183,1103,1266,1239,1687,1522,814,715,676,780,1181,910,1252,249,400,1508,1176,1529,1680,1695,1225,1082,1773,2119,2225,1869,2232,2356,2453,2012,1889,1982,2357,2466,2840,988,211,654,123,255,888,1020,1044,1014,762,803,786,1163,1292,813,894,1024,1369,1759,1801,1690,1290,1490,1411,1357,1284,1583,1581,1466,887,747,945,703,350,584,1032,460,964,521,923,635,420,377,475,246,311,256,782,563,732,775,788,850,1087,1516,1005,1227,1204,1430,1452,1415,1465,1519,1510,1330,1313,1044,1025,855,911,1036,1417,1454,1609,1718,1174,1605,2032,2094,2309,2507,1812,2131,1994,,1572,1508,1320,1814,1724,1248,1503,1298,1227,989,1008,888,1007],
  [2266,1959,1962,911,535,825,0,2650,2514,2322,2079,2704,1428,794,985,677,396,524,449,303,466,439,887,759,20,253,1496,1500,1901,1730,1972,1069,771,1561,1376,1689,1371,1535,1741,1919,2305,2474,2686,2384,2693,2824,2914,2366,2220,2234,2712,2822,3593,907,658,374,715,847,71,247,297,268,158,278,247,654,1023,600,697,811,1209,1599,1557,1530,1191,1414,1566,1379,1366,1771,1648,1579,1402,1006,964,1119,952,514,1057,986,1052,648,1625,1337,1239,1197,1295,1038,1131,1048,1602,1383,1452,1595,1508,1570,1807,2235,1725,1947,1974,2149,2172,2135,2185,2270,2322,2149,2133,1864,1845,1675,1730,1856,1932,1975,2116,2246,1689,1869,2387,2449,2770,2967,2327,2640,2455,,808,745,557,1013,924,448,645,508,426,254,208,177,171],
  [474,724,772,2007,2232,2294,2654,0,559,331,640,132,2805,2251,2478,2212,2359,2368,2857,2784,2951,2924,3372,3186,2635,2694,2257,2860,2913,1853,3161,2373,2093,1368,1309,1166,2157,2100,1047,1388,636,273,234,635,281,494,307,355,518,465,56,164,4469,1742,2368,2342,2199,2498,2670,2908,2992,2963,2650,2780,2415,2461,2033,2120,2027,1970,1809,2164,2205,2094,1670,1489,1222,1356,1283,996,1361,1285,1514,1823,1687,1818,2026,2241,1619,1847,1629,2152,1502,1773,2213,2225,2451,2483,2451,2514,2356,2329,2811,2106,2868,2929,3007,3313,2964,2842,2833,3436,3395,3206,3333,3148,3139,2959,2942,2673,2655,1818,1861,1736,1046,950,774,620,1189,835,338,252,162,216,679,468,373,,3236,3172,2984,3499,3409,2933,3209,2962,2911,2652,2684,2588,2690],
  [333,618,937,1919,2065,1980,2488,557,0,453,820,481,2377,2163,2390,2046,2079,2054,2691,2618,2785,2758,3206,3020,2469,2377,1828,2431,2485,1424,2732,1945,1779,1280,1230,1116,2069,2011,757,959,225,435,385,95,325,420,623,564,571,737,608,592,4040,1571,2053,2136,1884,2184,2504,2742,2676,2646,2443,2466,2248,2373,1945,1954,1861,1882,1721,2075,2117,2006,1581,1401,1134,1268,1195,946,1273,1197,1130,1593,1516,1504,1678,1949,1511,1533,1456,1838,1073,1345,1784,1796,2022,2054,2022,2085,1927,1901,2383,1677,2439,2500,2578,2884,2535,2413,2404,3007,2966,2777,2904,2719,2710,2530,2513,2244,2226,1390,1432,1307,617,591,429,382,806,747,518,534,443,677,166,180,241,,3069,3006,2818,3332,3243,2766,3043,2795,2745,2486,2517,2422,2524],
  [146,396,659,1679,1904,1966,2326,331,455,0,480,327,2570,1923,2150,1884,2031,2040,2529,2456,2623,2596,3044,2858,2307,2366,2022,2625,2679,1618,2926,2143,1765,1040,981,838,1829,1772,719,1153,401,156,329,467,360,541,581,118,187,305,394,503,4234,1414,2040,2014,1871,2170,2342,2580,2664,2635,2322,2452,2087,2133,1705,1792,1699,1642,1481,1836,1877,1766,1342,1161,894,1028,955,668,1033,957,1188,1495,1359,1490,1698,1913,1291,1519,1301,1824,1255,1467,2008,1974,2216,2197,2203,2205,2121,2094,2577,1871,2633,2694,2772,3078,2729,2607,2598,3201,3160,2971,3098,2913,2904,2724,2707,2438,2420,1584,1626,1501,811,601,418,252,880,507,66,130,451,559,469,414,258,,2908,2844,2656,3171,3081,2605,2881,2634,2583,2324,2356,2260,2362],
  [489,306,142,1420,1661,1823,2084,639,824,480,0,728,2511,1664,1891,1642,1789,1872,2287,2214,2381,2354,2802,2616,2065,2124,2073,2583,2729,1669,2977,2058,1623,676,749,504,1570,1513,652,1204,685,635,753,813,916,1047,1137,363,308,176,695,804,4285,1172,1897,1772,1728,2027,2100,2338,2422,2392,2080,2260,1844,1874,1446,1550,1457,1400,1223,1577,1618,1507,1099,886,591,786,713,334,632,653,1048,1262,1117,1225,1555,1681,1048,1377,1068,1602,1188,1374,1914,1880,2167,2055,2121,2065,2172,2145,2535,1922,2591,2653,2823,3129,2808,2657,2649,3233,3210,3022,3148,2963,2954,2775,2758,2489,2470,1634,1677,1552,862,655,570,469,813,251,489,475,764,861,815,863,678,,2665,2602,2414,2928,2839,2362,2639,2391,2341,2082,2113,2018,2120],
  [432,777,866,2061,2285,2241,2708,133,483,327,735,0,2729,2305,2531,2266,2413,2315,2911,2837,3004,2977,3425,3240,2688,2639,2181,2783,2837,1777,3085,2297,2041,1422,1363,1219,2211,2153,995,1312,559,254,103,559,193,367,358,450,514,560,155,244,4393,1796,2315,2395,2146,2446,2723,2962,3046,3016,2704,2728,2468,2515,2087,2173,2081,2024,1863,2217,2259,2148,1723,1542,1276,1409,1336,1049,1415,1338,1439,1877,1741,1765,1987,2210,1672,1795,1683,2100,1426,1697,2137,2149,2375,2407,2375,2438,2280,2253,2735,2030,2792,2853,2931,3237,2888,2765,2757,3360,3318,3130,3256,3072,3063,2883,2866,2597,2578,1742,1785,1660,970,875,699,545,1114,889,422,337,83,277,602,352,296,,3289,3226,3038,3552,3462,2986,3262,3015,2965,2705,2737,2641,2744],
  [2374,2312,2442,1820,1473,706,1430,2822,2390,2518,2514,2746,0,1801,2084,1616,1235,907,1793,1713,1875,1848,2297,2132,1415,1278,629,99,580,1042,651,588,1088,2196,1864,2217,2322,2380,1937,1430,2186,2670,2712,2282,2674,2778,2931,2646,2538,2669,2872,2954,2272,1694,770,1282,830,584,1489,1620,1577,1547,1335,1366,1396,1766,1977,1498,1579,1709,2054,2444,2486,2375,2036,2178,2099,2045,1971,2271,2269,2154,1572,1453,1633,1390,1038,1262,1720,1147,1652,1229,1492,1203,732,838,533,469,510,461,736,504,51,778,67,168,485,914,403,626,653,828,851,814,864,949,1001,954,968,636,659,987,1042,1168,1759,2010,2153,2301,1793,2292,2583,2645,2787,2984,2225,2553,2485,,2181,2118,1930,2423,2333,1857,2113,1907,1836,1598,1618,1498,1617],
  [1872,1564,1481,249,328,1161,798,2255,2161,1928,1666,2309,1803,0,285,210,566,899,715,819,968,886,1389,1108,778,901,1832,1875,2277,1939,2348,1405,869,947,979,1159,563,796,1485,1885,1999,2080,2291,2135,2298,2430,2519,1971,1826,1821,2318,2427,3969,616,1034,549,1040,1222,850,1089,1173,1143,857,1037,591,239,259,420,335,306,442,860,750,790,641,799,1077,898,982,1305,1034,1014,1231,714,673,934,1093,643,705,982,760,706,1569,1349,1576,1533,1631,1404,1467,1415,1938,1719,1827,1931,1884,1945,2182,2611,2100,2322,2349,2525,2548,2510,2561,2645,2698,2485,2469,2200,2181,1904,1947,1953,1748,1682,1828,1852,1505,1475,1993,2055,2375,2573,2116,2246,2060,,1157,1094,906,1516,1426,950,1243,883,929,643,719,650,746],
  [2098,1791,1707,530,610,1443,986,2482,2388,2154,1893,2536,2085,281,0,492,848,1181,826,964,1079,997,1500,1218,966,1059,2114,2157,2559,2221,2629,1687,1151,1173,1231,1386,754,1022,1798,2167,2225,2306,2518,2362,2525,2656,2745,2198,2052,2048,2544,2654,4251,898,1315,831,1322,1504,1038,1276,1360,1331,1015,1195,779,330,540,702,617,588,669,982,941,1017,867,1026,1303,1124,1209,1531,1260,1240,1513,996,955,1216,1374,925,986,1264,1042,988,1851,1631,1858,1815,1913,1686,1749,1697,2220,2001,2109,2213,2166,2227,2464,2893,2382,2604,2631,2807,2829,2792,2842,2927,2979,2767,2751,2482,2463,2186,2229,2235,2034,1983,2054,2078,1787,1701,2219,2281,2601,2799,2342,2472,2287,,1268,1205,1017,1627,1537,1061,1388,994,1040,792,864,838,898],
  [1799,1492,1514,277,141,974,675,2183,2074,1856,1612,2237,1616,211,493,0,379,712,732,720,887,902,1308,1124,655,715,1645,1688,2090,1791,2161,1218,720,980,909,1192,732,896,1338,1737,1865,2008,2219,2023,2226,2357,2447,1899,1754,1767,2246,2355,3782,467,847,362,853,1036,690,929,1012,983,671,850,435,252,372,276,186,207,533,960,919,891,665,832,1110,931,900,1338,1067,1047,1083,565,524,786,944,457,591,833,612,557,1420,1201,1389,1346,1444,1218,1281,1228,1751,1532,1640,1744,1697,1758,1995,2424,1913,2135,2162,2338,2361,2323,2374,2459,2511,2299,2282,2013,1994,1756,1799,1804,1599,1535,1675,1779,1356,1402,1920,1982,2303,2501,1972,2173,1988,,1173,1110,922,1435,1345,869,1144,899,848,555,620,558,647],
  [1971,1664,1667,616,238,593,392,2355,2065,2027,1784,2409,1235,566,849,381,0,331,661,571,729,702,1150,990,373,358,1264,1308,1709,1498,1780,837,411,1266,1081,1394,1087,1240,1314,1514,1862,2179,2391,1957,2398,2529,2619,2071,1925,1939,2417,2527,3401,612,466,59,472,655,454,692,665,635,360,476,203,570,727,305,402,516,914,1304,1273,1235,896,1119,1271,1084,1071,1476,1353,1284,983,572,669,677,676,119,762,580,757,252,1220,932,1008,965,1063,837,900,847,1371,1151,1259,1363,1316,1377,1614,2043,1532,1754,1782,1957,1980,1942,1993,2078,2130,1918,1901,1632,1614,1443,1499,1527,1505,1542,1698,1807,1262,1574,2092,2154,2475,2672,1900,2220,2160,,1039,976,788,1277,1187,711,993,765,690,456,462,372,474],
  [1887,1690,1827,911,571,293,523,2367,2049,2040,1899,2316,906,899,1182,713,333,0,891,811,973,946,1394,1230,508,391,961,978,1379,1196,1450,552,328,1440,1209,1558,1419,1471,1298,1376,1846,2192,2298,1941,2305,2429,2526,2085,1961,2055,2430,2539,3071,812,136,379,207,325,582,714,690,660,437,480,494,863,1067,589,670,800,1145,1535,1577,1466,1127,1350,1440,1274,1261,1656,1512,1474,959,615,865,676,451,353,952,543,884,320,1082,794,705,663,748,502,606,513,1068,849,929,1061,986,1047,1284,1713,1202,1425,1452,1627,1650,1612,1663,1748,1800,1615,1599,1329,1311,1141,1196,1322,1489,1526,1682,1791,1246,1677,2104,2166,2382,2579,1884,2204,2067,,1279,1216,1028,1521,1431,955,1210,1005,934,696,716,596,714],
  [2466,2158,2161,958,639,1181,450,2849,2714,2522,2279,2903,1792,708,823,730,659,888,0,335,395,200,817,399,428,666,1852,1865,2266,2086,2337,1425,1068,1629,1576,1841,1210,1478,1978,2171,2505,2674,2886,2663,2893,3024,3113,2565,2420,2434,2912,3021,3958,1107,1023,602,1071,1212,436,675,759,729,564,740,475,494,966,800,896,920,1124,1438,1396,1473,1323,1482,1765,1579,1566,1970,1716,1696,1640,1206,1164,1334,1335,776,1257,1237,1252,910,1877,1589,1596,1553,1651,1394,1487,1404,1958,1739,1816,1951,1873,1934,2171,2600,2089,2311,2339,2514,2537,2499,2550,2635,2687,2505,2489,2220,2201,2031,2087,2212,2240,2174,2315,2446,1997,2069,2587,2649,2969,3167,2612,2840,2654,,448,385,197,943,853,377,751,198,254,255,229,299,273],
  [2393,2085,2088,963,570,1097,299,2776,2641,2449,2206,2830,1708,814,958,713,563,803,331,0,235,315,656,647,311,541,1767,1780,2181,2002,2252,1340,1006,1688,1503,1816,1344,1662,1905,2075,2432,2601,2812,2590,2819,2951,3040,2492,2347,2361,2839,2948,3873,1034,938,506,986,1127,286,524,608,579,447,589,366,628,1072,726,823,874,1219,1726,1531,1656,1317,1540,1692,1506,1493,1897,1774,1706,1544,1133,1091,1237,1223,680,1184,1141,1178,813,1781,1493,1511,1468,1566,1309,1403,1319,1874,1654,1732,1866,1788,1850,2087,2516,2005,2227,2254,2430,2452,2415,2465,2550,2602,2421,2404,2135,2117,1946,2002,2128,2066,2101,2242,2373,1823,1995,2513,2576,2896,3094,2539,2767,2581,,696,633,445,783,693,217,425,384,196,166,111,190,118],
  [2548,2241,2244,1119,726,1252,455,2932,2797,2604,2361,2986,1863,963,1079,868,719,959,393,233,0,229,421,694,466,697,1923,1936,2337,2157,2408,1496,1162,1843,1658,1971,1465,1733,2060,2231,2587,2757,2968,2745,2975,3106,3196,2648,2502,2516,2995,3104,4029,1189,1094,662,1142,1283,442,680,764,735,603,745,522,749,1221,882,979,1030,1379,1693,1651,1728,1473,1696,1848,1661,1648,2053,1930,1861,1700,1289,1247,1393,1379,836,1340,1297,1334,969,1937,1648,1667,1624,1722,1465,1558,1475,2029,1810,1887,2022,1944,2005,2242,2671,2160,2383,2410,2585,2608,2570,2621,2706,2758,2577,2560,2291,2272,2102,2158,2283,2222,2257,2398,2528,1979,2151,2669,2731,3052,3249,2695,2922,2737,,743,680,492,548,458,78,189,432,169,320,255,346,274],
  [2534,2227,2230,1121,712,1234,437,2918,2783,2591,2347,2972,1845,871,986,892,705,941,201,233,230,0,652,388,448,679,1905,1917,2319,2139,2390,1478,1148,1792,1644,1957,1373,1641,2046,2217,2573,2743,2954,2731,2961,3092,3182,2634,2489,2502,2981,3090,4011,1175,1076,648,1123,1264,423,662,746,716,585,727,508,656,1129,868,965,1016,1287,1600,1559,1635,1459,1644,1834,1648,1635,2039,1879,1859,1686,1275,1233,1379,1365,822,1326,1283,1320,955,1923,1634,1648,1606,1704,1447,1540,1457,2011,1792,1869,2004,1926,1987,2224,2653,2142,2364,2391,2567,2590,2552,2603,2688,2740,2558,2542,2272,2254,2084,2139,2265,2208,2243,2384,2514,1965,2137,2655,2717,3038,3236,2681,2908,2723,,438,375,191,778,688,212,594,118,65,293,241,332,255],
  [2969,2661,2664,1539,1146,1673,876,3352,3217,3025,2782,3406,2284,1384,1499,1289,1139,1380,813,654,421,649,0,416,887,1118,2343,2356,2758,2578,2828,1916,1582,2264,2079,2392,1885,2154,2481,2651,3008,3177,3388,3166,3395,3527,3616,3068,2923,2937,3415,3524,4450,1610,1514,1082,1562,1703,862,1101,1184,1155,1023,1166,942,1169,1642,1302,1399,1450,1800,2113,2072,2148,1893,2116,2268,2082,2069,2473,2351,2282,2120,1709,1667,1814,1799,1256,1760,1717,1754,1390,2357,2069,2087,2045,2143,1885,1979,1896,2450,2231,2308,2442,2365,2426,2663,3092,2581,2803,2830,3006,3028,2991,3041,3126,3178,2997,2980,2711,2693,2522,2578,2704,2643,2677,2818,2949,2399,2572,3090,3152,3472,3670,3115,3343,3157,,458,510,745,128,190,499,543,852,589,741,676,766,694],
  [2921,2614,2617,1477,1100,1642,881,3305,3170,2978,2734,3359,2253,1227,1342,1248,1115,1349,534,772,773,521,417,0,892,1127,2312,2325,2726,2547,2797,1885,1524,2148,2032,2345,1729,1997,2434,2627,2961,3130,3341,3119,3348,3480,3569,3021,2876,2890,3368,3477,4418,1563,1483,1058,1531,1672,868,1106,1190,1160,1029,1171,936,1012,1485,1255,1352,1439,1643,1957,1915,1992,1846,2001,2221,2035,2022,2426,2235,2215,2096,1662,1620,1789,1791,1232,1713,1693,1707,1365,2333,2044,2056,2014,2112,1854,1948,1864,2419,2199,2277,2411,2333,2395,2632,3061,2550,2772,2799,2975,2997,2960,3010,3095,3147,2966,2949,2680,2662,2491,2547,2673,2696,2630,2771,2902,2453,2524,3042,3105,3425,3623,3068,3295,3110,,51,98,326,543,607,800,895,448,574,715,676,759,711],
  [2246,1939,1942,892,515,808,22,2630,2495,2303,2059,2684,1411,774,966,657,376,506,428,315,477,450,898,770,0,235,1478,1483,1884,1713,1955,1052,754,1542,1356,1669,1351,1515,1724,1902,2286,2455,2666,2367,2673,2804,2894,2346,2201,2214,2693,2802,3576,887,641,354,697,830,81,268,321,291,141,336,227,634,1003,580,677,791,1189,1579,1537,1510,1171,1394,1546,1360,1347,1751,1628,1560,1385,987,945,1102,934,495,1038,968,1032,628,1608,1320,1222,1180,1278,1020,1114,1031,1585,1366,1435,1578,1491,1552,1789,2218,1707,1930,1957,2132,2155,2117,2168,2253,2305,2132,2115,1846,1828,1658,1713,1839,1915,1955,2096,2226,1672,1849,2367,2429,2750,2948,2310,2620,2435,,820,757,568,1025,935,459,655,520,438,233,220,157,218],
  [2213,1989,1992,941,565,713,253,2680,2376,2352,2109,2642,1277,869,1060,707,358,393,666,532,695,668,1116,1004,238,0,1383,1349,1751,1618,1822,956,655,1591,1406,1719,1413,1565,1624,1803,2172,2504,2624,2268,2631,2755,2852,2396,2250,2264,2742,2852,3443,937,508,346,602,697,312,306,325,296,106,115,278,728,1053,630,727,841,1239,1629,1599,1560,1221,1444,1596,1409,1396,1801,1678,1609,1286,941,994,1003,839,499,1087,869,1082,588,1509,1221,1127,1085,1131,886,990,896,1490,1270,1301,1482,1358,1419,1656,2085,1574,1796,1823,1999,2022,1984,2035,2120,2172,2037,2020,1751,1733,1562,1618,1744,1816,1853,2008,2117,1573,1899,2417,2479,2708,2906,2211,2530,2393,,1054,991,803,1243,1153,677,886,780,656,471,437,370,436],
  [1825,1782,2132,1827,1523,698,1521,2273,1841,1969,2074,2197,636,1851,2134,1666,1285,989,1875,1795,1957,1930,2379,2214,1506,1407,0,690,662,493,910,495,1084,1886,1554,1907,2371,2281,1430,881,1637,2121,2163,1733,2126,2229,2382,2097,1989,2100,2324,2405,2218,1600,903,1345,815,802,1580,1711,1735,1706,1453,1495,1478,1855,1983,1505,1586,1716,1950,2345,2386,2275,1868,1868,1789,1735,1662,1961,1959,1844,1214,1420,1561,1317,1071,1275,1613,1111,1542,1213,1013,829,399,553,353,605,528,610,105,163,642,181,699,760,756,1062,765,590,582,1184,1143,955,1081,896,887,707,691,422,403,438,494,619,1210,1461,1604,1752,1359,1824,2034,2096,2238,2436,1676,2004,1936,,2263,2200,2012,2505,2415,1939,2195,1989,1918,1680,1700,1580,1699],
  [2430,2386,2515,1893,1546,779,1503,2877,2445,2574,2587,2801,99,1874,2156,1688,1307,979,1866,1785,1948,1921,2369,2204,1487,1350,684,0,614,1097,685,643,1160,2268,1936,2289,2394,2453,2009,1485,2241,2726,2767,2337,2730,2833,2986,2701,2594,2705,2928,3010,2306,1766,843,1354,902,656,1562,1693,1649,1619,1408,1439,1469,1838,2049,1571,1652,1781,2126,2517,2558,2447,2108,2250,2171,2117,2044,2343,2341,2226,1644,1525,1705,1462,1110,1335,1792,1219,1724,1302,1564,1276,787,903,588,542,565,534,791,560,74,833,118,116,519,948,437,659,686,862,885,847,898,983,1035,987,1002,679,702,1042,1098,1223,1815,2065,2208,2357,1865,2365,2638,2700,2842,3040,2280,2608,2540,,2254,2191,2002,2496,2406,1930,2185,1980,1909,1671,1690,1570,1689],
  [2482,2439,2789,2294,1947,1180,1904,2930,2498,2626,2731,2853,578,2275,2557,2089,1709,1381,2267,2186,2349,2322,2770,2606,1889,1751,663,614,0,1150,255,1031,1561,2543,2211,2563,2795,2854,2087,1538,2294,2778,2820,2390,2782,2885,3038,2754,2646,2757,2980,3062,1785,2168,1244,1755,1303,1058,1963,2094,2050,2021,1809,1840,1870,2239,2450,1972,2053,2183,2527,2918,2959,2849,2509,2524,2445,2391,2318,2618,2615,2500,1871,1927,2106,1864,1511,1736,2194,1621,2126,1703,1669,1486,1055,1210,843,943,953,935,735,771,565,837,622,683,102,407,240,53,80,530,489,372,468,463,454,375,390,295,341,1094,1150,1276,1867,2118,2261,2409,2015,2480,2691,2753,2894,3092,2332,2660,2593,,2655,2592,2404,2897,2807,2331,2586,2381,2310,2072,2091,1971,2090],
  [1426,1382,1719,1745,1762,937,1760,1873,1441,1570,1675,1797,1043,1942,2224,1792,1524,1228,2114,2034,2197,2170,2618,2453,1745,1646,495,1097,1151,0,1398,708,1123,1649,1317,1627,2064,2044,1030,481,1237,1722,1764,1333,1726,1829,1982,1697,1590,1701,1924,2006,2706,1363,1142,1585,1054,1047,1819,1950,1974,1945,1693,1734,1717,2010,1843,1507,1608,1690,1714,2108,2150,2039,1631,1631,1552,1498,1425,1596,1722,1607,977,1228,1324,1135,937,1338,1376,889,1306,1216,664,593,505,606,688,818,741,836,594,567,1049,343,1105,1166,1245,1550,1201,1079,1070,1673,1632,1443,1570,1385,1376,1196,1180,910,892,61,34,60,811,1061,1204,1353,959,1424,1634,1696,1838,2036,1276,1604,1536,,2503,2439,2251,2744,2655,2179,2434,2229,2157,1920,1939,1819,1938],
  [2729,2686,2987,2365,2018,1251,1975,3177,2745,2873,2978,3101,649,2346,2628,2160,1780,1452,2338,2258,2420,2393,2841,2677,1960,1822,910,685,255,1397,0,1102,1632,2741,2408,2761,2866,2925,2334,1785,2541,3025,3067,2637,3030,3133,3286,3001,2893,3004,3228,3309,1693,2239,1315,1826,1374,1129,2034,2165,2121,2092,1880,1911,1941,2310,2521,2043,2124,2254,2599,2989,3030,2920,2580,2722,2643,2589,2516,2816,2813,2698,2118,1998,2177,1935,1582,1807,2265,1692,2197,1774,1917,1733,1182,1362,935,1014,1024,1006,982,906,636,1085,693,754,193,152,296,301,328,376,293,235,213,370,422,517,552,543,589,1342,1398,1523,2114,2365,2508,2656,2263,2728,2938,3000,3142,3339,2580,2908,2840,,2726,2663,2475,2968,2878,2402,2657,2452,2381,2143,2162,2042,2161],
  [1945,1789,1988,1377,1073,248,1071,2380,1948,2138,2060,2303,581,1401,1684,1216,835,552,1425,1345,1507,1480,1929,1764,1056,956,472,644,1031,733,1102,0,634,1742,1410,1762,1921,1937,1414,1121,1744,2290,2270,1840,2232,2335,2488,2183,2060,2161,2430,2512,2636,1229,438,895,365,350,1130,1261,1285,1256,1003,1045,1028,1405,1533,1055,1136,1266,1610,2001,2042,1931,1523,1724,1645,1590,1517,1817,1815,1699,1049,988,1178,936,584,825,1266,693,1198,763,956,680,216,261,231,116,79,135,578,359,596,571,653,714,936,1365,854,1008,1000,1279,1302,1265,1315,1314,1305,1125,1109,840,821,678,734,860,1337,1580,1724,1872,1270,1838,2203,2265,2344,2542,1782,2110,2043,,1813,1750,1562,2055,1965,1489,1744,1539,1468,1230,1250,1130,1248],
  [1613,1416,1553,777,624,399,786,2093,1775,1765,1625,2042,1086,871,1153,721,446,329,1109,1059,1178,1151,1599,1438,770,653,1061,1159,1560,1120,1631,634,0,1200,975,1328,1341,1338,1024,1189,1571,1917,2024,1667,2031,2155,2251,1810,1687,1780,2155,2265,3225,616,369,506,256,558,845,976,951,922,718,741,651,958,934,455,536,666,1011,1402,1443,1332,993,1109,1210,1034,1082,1382,1273,1265,685,375,625,437,245,281,712,258,644,174,896,607,697,641,860,631,696,641,1167,948,1110,1094,1167,1228,1465,1894,1383,1606,1589,1808,1831,1793,1844,1903,1894,1714,1698,1429,1410,1085,1128,1154,1215,1252,1407,1516,972,1403,1830,1892,2107,2305,1610,1930,1793,,1487,1424,1236,1726,1636,1160,1459,1213,1139,903,911,821,963],
  [982,675,542,699,1140,1511,1563,1366,1272,1039,680,1420,2198,943,1170,978,1267,1440,1630,1692,1859,1832,2280,2022,1543,1603,1892,2270,2548,1651,2743,1746,1200,0,330,220,850,792,703,1275,1109,1191,1402,1246,1409,1541,1630,1082,937,844,1429,1538,4104,638,1584,1250,1415,1715,1578,1817,1900,1871,1558,1738,1323,1153,725,1028,936,823,502,856,897,786,404,165,145,167,242,373,95,82,856,830,583,878,1243,1235,514,1064,577,1202,1155,1061,1601,1567,1855,1743,1808,1753,1991,1916,2222,1815,2279,2340,2577,3006,2495,2476,2468,2920,2943,2841,2956,2782,2773,2593,2577,2308,2289,1616,1659,1622,988,887,939,963,847,585,1103,1166,1486,1684,1226,1356,1171,,2072,2008,1820,2407,2317,1841,2117,1798,1820,1560,1592,1496,1598],
  [922,614,625,738,957,1185,1380,1305,1211,978,747,1359,1872,988,1269,938,1085,1210,1583,1509,1676,1649,2097,1912,1360,1420,1566,1944,2222,1325,2417,1420,970,333,0,353,949,891,538,1069,1025,1130,1341,1183,1348,1480,1569,1021,876,902,1368,1477,3778,468,1258,1067,1089,1389,1395,1634,1718,1688,1376,1556,1140,1252,824,845,753,696,601,955,996,885,407,314,235,181,108,434,366,290,530,601,413,564,917,1019,344,738,342,941,831,735,1275,1241,1529,1417,1482,1427,1665,1590,1896,1489,1953,2014,2251,2680,2169,2150,2142,2594,2617,2515,2630,2456,2447,2267,2251,1982,1963,1290,1333,1338,799,745,836,902,579,524,1043,1105,1425,1623,1144,1296,1110,,1961,1898,1710,2224,2134,1658,1934,1687,1637,1377,1409,1314,1416],
  [781,504,368,904,1344,1525,1767,1165,1101,838,504,1219,2213,1148,1374,1182,1472,1546,1834,1896,2063,2036,2484,2226,1747,1807,1906,2285,2562,1619,2757,1760,1306,217,343,0,1054,996,582,1154,938,990,1201,1075,1208,1339,1429,819,655,659,1228,1337,4118,771,1599,1454,1430,1729,1782,2021,2105,2075,1763,1943,1527,1358,930,1232,1140,1027,706,1060,1102,991,608,369,117,357,311,176,173,184,859,937,715,900,1257,1321,647,1078,678,1277,1057,1075,1616,1582,1869,1757,1822,1767,2005,1931,2237,1829,2293,2354,2591,3020,2509,2490,2482,2934,2957,2855,2970,2797,2788,2608,2591,2322,2304,1584,1626,1501,867,766,768,761,726,360,902,964,1285,1483,1055,1155,970,,2276,2213,2025,2611,2521,2045,2321,2002,2024,1764,1796,1700,1803],
  [1792,1485,1401,568,847,1692,1371,2176,2082,1848,1587,2230,2322,560,753,731,1085,1418,1213,1351,1466,1383,1887,1605,1351,1421,2363,2395,2796,2114,2867,1936,1338,867,930,1080,0,481,1492,2002,1919,2000,2212,2056,2219,2350,2440,1892,1746,1742,2238,2348,4488,795,1553,1068,1568,1742,1423,1662,1745,1716,1377,1557,1141,737,446,939,827,672,405,442,401,437,566,720,997,818,903,1225,954,935,1359,1048,794,1164,1468,1163,779,1290,871,1174,1743,1524,2025,1851,2162,1924,1999,1934,2470,2250,2346,2278,2403,2464,2701,3130,2619,2841,2869,3044,3067,3029,3080,3165,3217,3017,3000,2731,2713,2079,2122,2128,1733,1677,1748,1772,1512,1395,1913,1975,2296,2493,2036,2166,1981,,1655,1592,1403,2014,1924,1448,1774,1381,1427,1179,1251,1223,1285],
  [1720,1413,1329,619,1014,1697,1540,2104,2010,1776,1515,2158,2385,796,1022,898,1245,1477,1482,1670,1735,1653,2156,1875,1520,1580,2283,2457,2859,2042,2930,1899,1343,795,858,1008,451,0,1420,1930,1847,1928,2140,1984,2147,2278,2367,1820,1674,1670,2166,2276,4495,723,1616,1227,1573,1805,1556,1794,1878,1848,1536,1716,1300,1006,578,1005,913,728,359,83,316,77,494,648,925,746,831,1153,882,862,1287,976,722,1092,1396,1212,707,1218,799,1179,1671,1452,1953,1779,2125,1896,1962,1906,2382,2213,2409,2206,2466,2527,2764,3193,2682,2904,2859,3107,3130,3092,3143,3173,3164,2984,2968,2699,2680,2007,2050,2056,1660,1605,1676,1700,1440,1323,1841,1903,2223,2421,1964,2094,1909,,1924,1861,1673,2283,2193,1717,2095,1650,1696,1448,1569,1474,1576],
  [566,370,675,1228,1335,1224,1758,1046,760,719,652,995,1931,1479,1795,1316,1324,1298,1961,1887,2054,2027,2475,2289,1738,1622,1430,2003,2086,1026,2333,1412,1024,706,532,580,1475,1417,0,561,551,871,977,680,984,1109,1205,764,641,742,1109,1218,3642,840,1298,1380,1129,1429,1773,2012,1921,1891,1687,1711,1518,1564,1351,1223,1131,1154,1127,1481,1523,1412,946,807,560,673,601,549,700,623,458,863,785,748,956,1193,780,778,726,1083,524,736,1276,1242,1530,1466,1472,1474,1529,1502,1955,1278,2011,2073,2180,2486,2137,2014,2005,2608,2567,2379,2505,2320,2311,2131,2115,1846,1827,991,1034,908,274,207,361,470,149,411,784,846,1061,1259,623,883,746,,2339,2276,2088,2602,2512,2036,2312,2065,2015,1755,1787,1691,1793],
  [958,914,1251,1646,1714,1087,1920,1405,973,1101,1206,1329,1432,1842,2124,1693,1501,1364,2160,2069,2228,2201,2649,2489,1905,1788,884,1486,1540,480,1788,1098,1176,1286,1067,1159,2015,1958,562,0,769,1253,1295,865,1258,1361,1514,1229,1121,1232,1456,1537,3096,1264,1324,1557,1155,1436,1979,2111,2086,2057,1853,1876,1702,1941,1743,1540,1508,1590,1667,2022,2063,1952,1480,1388,1140,1254,1181,1128,1279,1202,739,1128,1224,1036,975,1371,1277,922,1206,1248,335,571,895,973,1078,1207,1131,1226,983,956,1438,733,1495,1556,1634,1940,1591,1468,1460,2063,2021,1833,1959,1775,1766,1586,1569,1300,1281,445,488,363,342,593,736,884,491,956,1166,1228,1370,1568,808,1136,1068,,2538,2475,2287,2776,2686,2210,2594,2264,2189,1955,1961,1871,1973],
  [241,445,785,1746,1860,1777,2283,641,226,385,680,564,2174,1991,2217,1841,1877,1851,2486,2412,2579,2552,3000,2815,2263,2175,1626,2228,2282,1222,2530,1742,1577,1108,1025,936,1897,1839,551,757,0,537,531,175,501,604,749,496,467,647,691,773,3838,1366,1851,1933,1682,1982,2298,2537,2474,2444,2240,2263,2043,2201,1772,1748,1656,1679,1549,1903,1944,1834,1409,1228,962,1095,1022,794,1101,1024,928,1388,1311,1301,1476,1746,1305,1331,1251,1636,871,1142,1582,1594,1820,1852,1820,1883,1725,1698,2180,1475,2237,2298,2376,2682,2333,2210,2202,2805,2763,2575,2701,2517,2508,2328,2311,2042,2023,1187,1230,1105,415,389,224,230,603,575,450,512,605,803,135,379,304,,2864,2801,2613,3127,3037,2561,2837,2590,2540,2280,2312,2217,2319],
  [299,548,812,1832,2056,2119,2479,279,438,156,636,248,2723,2076,2302,2037,2184,2193,2682,2609,2775,2748,3197,3011,2459,2519,2175,2778,2831,1771,3079,2296,1918,1193,1134,991,1982,1924,872,1306,553,0,256,514,288,469,509,274,343,461,330,439,4387,1567,2192,2166,2023,2323,2495,2733,2817,2787,2475,2605,2239,2286,1858,1944,1852,1795,1634,1988,2030,1919,1494,1314,1047,1180,1108,821,1186,1110,1341,1648,1512,1643,1851,2066,1443,1672,1454,1977,1408,1620,2160,2126,2369,2350,2356,2358,2274,2247,2729,2024,2786,2847,2925,3231,2882,2759,2751,3354,3312,3124,3250,3066,3057,2877,2860,2591,2573,1736,1779,1654,964,754,571,405,1033,660,163,109,360,495,558,352,252,,3060,2997,2809,3323,3233,2757,3034,2786,2736,2476,2508,2413,2515],
  [413,757,1021,2041,2265,2222,2688,235,388,329,904,103,2696,2285,2512,2246,2393,2296,2891,2818,2985,2958,3406,3220,2669,2619,2148,2750,2804,1743,3051,2264,2021,1402,1343,1200,2191,2133,975,1278,526,256,0,470,126,298,337,447,516,587,267,305,4359,1776,2296,2376,2127,2426,2704,2942,3026,2997,2684,2708,2448,2495,2067,2154,2061,2004,1843,2197,2239,2128,1703,1523,1256,1390,1317,1030,1395,1319,1419,1857,1721,1746,1967,2191,1652,1775,1663,2080,1392,1664,2103,2115,2341,2373,2342,2404,2246,2220,2702,1996,2758,2819,2897,3203,2854,2732,2723,3326,3285,3096,3223,3038,3029,2849,2832,2563,2545,1709,1751,1626,936,855,679,525,1094,869,369,349,130,390,514,286,266,,3269,3206,3018,3532,3443,2966,3243,2995,2945,2686,2717,2622,2724],
  [324,588,907,1889,2018,1872,2403,651,96,468,790,575,2269,2134,2360,1998,1972,1946,2643,2570,2737,2710,3158,2972,2387,2270,1721,2323,2377,1317,2625,1837,1671,1251,1183,1079,2040,1982,683,852,174,529,479,0,419,522,662,579,562,728,701,685,3933,1523,1946,2028,1777,2076,2456,2694,2568,2539,2335,2358,2201,2344,1915,1906,1814,1853,1692,2046,2087,1976,1552,1371,1105,1238,1165,916,1244,1167,1023,1489,1468,1396,1571,1841,1463,1425,1408,1731,966,1237,1677,1689,1915,1947,1915,1978,1820,1793,2275,1570,2332,2393,2471,2777,2428,2305,2297,2899,2858,2670,2796,2611,2603,2423,2406,2137,2118,1282,1325,1200,510,541,381,362,698,718,533,595,536,716,57,297,314,,3022,2959,2770,3285,3195,2719,2995,2748,2698,2438,2470,2374,2476],
  [421,765,1029,2049,2273,2230,2696,282,327,361,912,193,2670,2293,2520,2254,2401,2304,2899,2826,2993,2966,3414,3228,2677,2627,2122,2725,2778,1718,3026,2238,2029,1410,1351,1208,2199,2141,983,1253,500,289,126,409,0,173,240,479,548,667,279,264,4334,1784,2304,2384,2134,2434,2712,2950,3034,3004,2692,2716,2456,2503,2075,2162,2069,2012,1851,2205,2247,2136,1711,1531,1264,1398,1325,1038,1403,1327,1405,1865,1729,1754,1954,2199,1660,1783,1671,2088,1367,1638,2078,2090,2316,2348,2316,2379,2221,2194,2676,1971,2733,2794,2872,3178,2829,2706,2698,3301,3260,3071,3197,3013,3004,2824,2807,2538,2520,1683,1726,1601,911,842,676,533,1081,877,401,398,143,294,453,170,264,,3277,3214,3026,3540,3451,2974,3251,3003,2953,2694,2725,2630,2732],
  [553,897,1161,2181,2405,2354,2828,466,425,541,1044,367,2774,2425,2652,2386,2533,2428,3031,2958,3125,3098,3546,3360,2809,2752,2226,2828,2882,1822,3130,2342,2154,1542,1483,1340,2331,2273,1107,1357,604,469,334,513,173,0,300,659,795,847,411,361,4438,1916,2428,2516,2259,2558,2844,3082,3166,3136,2824,2840,2588,2635,2207,2294,2201,2144,1983,2337,2379,2268,1843,1663,1396,1530,1457,1170,1535,1459,1509,1944,1861,1878,2058,2323,1792,1908,1803,2213,1471,1742,2182,2194,2420,2452,2420,2483,2325,2298,2780,2075,2837,2898,2976,3282,2933,2810,2802,3405,3363,3175,3301,3117,3108,2928,2911,2642,2623,1787,1830,1705,1015,946,780,665,1185,1009,581,578,317,354,557,246,396,,3409,3346,3158,3672,3582,3106,3383,3135,3085,2826,2857,2762,2864],
  [641,985,1249,2269,2493,2450,2916,293,628,581,1132,355,2913,2513,2740,2474,2621,2524,3119,3046,3213,3186,3634,3448,2897,2847,2365,2968,3022,1961,3269,2481,2249,1630,1571,1428,2419,2361,1203,1496,744,509,336,693,267,300,0,699,768,759,238,133,4577,2004,2524,2604,2355,2654,2932,3170,3254,3225,2912,2936,2676,2723,2295,2382,2289,2232,2071,2425,2467,2356,1931,1751,1484,1618,1545,1258,1623,1547,1649,2085,1949,1974,2197,2419,1880,2003,1891,2308,1610,1881,2321,2333,2559,2591,2559,2622,2464,2437,2920,2214,2976,3037,3115,3421,3072,2950,2941,3544,3503,3314,3441,3256,3247,3067,3050,2781,2763,1927,1969,1844,1154,1085,919,753,1324,1097,621,561,298,78,737,426,484,,3497,3434,3246,3760,3671,3194,3471,3223,3173,2914,2945,2850,2952],
  [258,441,495,1724,1949,2011,2371,356,566,118,363,446,2649,1968,2195,1929,2076,2085,2574,2501,2668,2641,3089,2903,2352,2411,2101,2704,2758,1697,3005,2188,1811,1085,1026,819,1875,1817,764,1232,512,274,447,578,479,659,699,0,148,189,413,522,4313,1459,2085,2059,1916,2215,2387,2625,2709,2680,2367,2497,2132,2178,1750,1837,1745,1687,1527,1881,1922,1811,1387,1206,939,1073,1000,649,991,1002,1234,1540,1404,1535,1743,1959,1336,1565,1346,1870,1300,1512,2053,2019,2295,2242,2248,2250,2200,2173,2656,1950,2712,2773,2851,3157,2808,2686,2677,3280,3239,3050,3177,2992,2983,2803,2786,2517,2499,1663,1705,1580,890,703,532,358,925,552,127,128,481,578,580,530,374,,2953,2889,2701,3216,3126,2650,2926,2679,2629,2369,2401,2305,2407],
  [237,293,440,1576,1801,1888,2223,509,572,178,308,505,2542,1820,2047,1781,1928,1962,2426,2353,2520,2493,2941,2755,2204,2263,1994,2596,2650,1590,2898,2065,1687,937,878,659,1727,1669,641,1125,467,334,506,561,538,795,759,157,0,166,572,681,4206,1312,1962,1911,1793,2092,2239,2477,2561,2532,2219,2399,1984,2030,1602,1689,1597,1539,1379,1733,1774,1663,1239,1058,792,925,852,489,831,854,1110,1392,1256,1355,1620,1811,1188,1441,1198,1732,1177,1389,1930,1895,2188,2119,2125,2127,2093,2066,2548,1843,2605,2666,2744,3050,2701,2578,2570,3173,3131,2943,3069,2885,2876,2696,2679,2410,2391,1555,1598,1473,783,579,424,251,802,404,212,308,629,737,563,611,425,,2805,2742,2553,3068,2978,2502,2778,2531,2481,2221,2253,2157,2259],
  [416,344,307,1575,1817,1978,2239,465,751,306,176,554,2666,1820,2046,1797,1944,2027,2442,2369,2536,2509,2957,2771,2220,2279,2098,2700,2754,1694,3002,2166,1778,841,904,659,1726,1668,742,1229,637,461,579,740,666,846,767,189,167,0,521,630,4310,1327,2052,1927,1883,2183,2255,2493,2577,2548,2235,2415,2000,2030,1601,1705,1612,1555,1378,1732,1773,1662,1255,1041,746,941,868,489,797,809,1212,1418,1272,1381,1710,1836,1204,1532,1224,1757,1278,1490,2031,1997,2292,2210,2226,2221,2197,2170,2652,1947,2709,2770,2848,3154,2805,2682,2674,3277,3235,3047,3173,2989,2980,2800,2783,2514,2495,1659,1702,1577,887,681,549,421,903,406,315,301,590,687,742,717,562,,2821,2757,2569,3084,2994,2518,2794,2547,2496,2237,2269,2173,2275],
  [558,786,828,2070,2294,2357,2717,56,610,394,696,155,2856,2314,2541,2275,2422,2431,2920,2847,3013,2986,3435,3249,2697,2757,2308,2910,2964,1904,3212,2424,2156,1431,1372,1229,2220,2162,1110,1439,686,329,265,686,279,439,251,412,581,522,0,109,4520,1805,2430,2404,2261,2561,2733,2971,3055,3025,2713,2843,2477,2524,2096,2182,2090,2033,1872,2226,2268,2157,1732,1552,1285,1419,1346,1059,1424,1348,1564,1886,1750,1881,2089,2304,1681,1910,1692,2215,1552,1824,2264,2276,2502,2533,2502,2565,2407,2380,2862,2157,2919,2980,3058,3364,3015,2892,2884,3486,3445,3257,3383,3198,3189,3009,2993,2724,2705,1869,1912,1787,1097,1001,825,671,1240,898,401,315,138,160,729,466,423,,3298,3235,3047,3561,3471,2995,3272,3024,2974,2714,2746,2651,2753],
  [664,895,937,2179,2403,2466,2826,164,593,503,805,244,2937,2423,2649,2384,2531,2540,3029,2956,3122,3095,3544,3358,2806,2866,2389,2991,3045,1984,3292,2505,2265,1540,1481,1338,2329,2271,1219,1519,767,438,304,675,264,388,131,521,690,631,109,0,4600,1914,2539,2513,2370,2670,2842,3080,3164,3134,2822,2952,2586,2633,2205,2291,2199,2142,1981,2335,2377,2266,1841,1661,1394,1527,1455,1168,1533,1457,1672,1995,1859,1990,2220,2413,1790,2019,1801,2324,1633,1905,2344,2356,2582,2614,2583,2645,2488,2461,2943,2237,2999,3060,3138,3444,3095,2973,2964,3567,3526,3337,3464,3279,3270,3090,3073,2804,2786,1950,1992,1867,1177,1108,942,776,1347,1007,510,424,177,54,719,436,507,,3407,3344,3156,3670,3580,3104,3381,3133,3083,2823,2855,2760,2862],
  [4038,3994,4345,3987,3640,2873,3597,4485,4053,4182,4287,4409,2271,3968,4250,3782,3402,3073,3960,3879,4042,4015,4463,4298,3581,3444,2219,2307,1785,2705,1692,2658,3254,4098,3766,4119,4488,4493,3642,3093,3850,4334,4376,3945,4338,4441,4594,4309,4202,4313,4536,4618,0,3812,2937,3448,2996,2750,3656,3787,3743,3713,3502,3533,3563,3932,4143,3665,3746,3875,4163,4557,4599,4488,4080,4080,4001,3947,3874,4173,4171,4056,3426,3620,3773,3529,3204,3429,3825,3323,3755,3396,3225,3042,2611,2765,2442,2636,2646,2628,2290,2326,2258,2393,2315,2376,1794,1692,1933,1757,1719,2068,1985,1460,1604,1324,1339,1441,1427,1857,1905,2650,2706,2831,3423,3673,3817,3965,3571,4036,4246,4308,4450,4648,3888,4216,4149,,4348,4285,4097,4590,4500,4024,4279,4074,4003,3765,3784,3664,3783],
  [1358,1051,1054,390,487,985,909,1742,1602,1415,1171,1796,1693,617,899,467,614,812,1112,1039,1206,1179,1627,1441,890,949,1602,1766,2167,1361,2238,1229,616,637,468,781,778,720,865,1307,1392,1567,1778,1550,1785,1916,2006,1458,1313,1326,1805,1914,3820,0,951,597,861,1139,925,1163,1247,1218,905,1085,670,715,488,375,283,284,393,784,825,714,367,547,658,472,459,863,710,672,653,195,57,411,715,547,150,537,139,514,990,771,1272,1098,1455,1226,1291,1236,1701,1543,1717,1525,1774,1835,2072,2501,1990,2213,2184,2415,2438,2400,2451,2498,2489,2309,2293,2024,2005,1326,1369,1375,1126,1062,1203,1338,906,961,1479,1541,1862,2060,1500,1732,1547,,1491,1428,1239,1754,1664,1188,1464,1217,1167,907,939,843,945],
  [1886,1690,1827,1050,703,209,660,2366,2049,2039,1899,2315,769,1031,1313,845,464,136,1023,942,1105,1078,1526,1361,644,507,877,841,1243,1112,1313,435,369,1581,1248,1601,1551,1610,1298,1337,1845,2191,2297,1941,2304,2429,2525,2084,1961,2054,2429,2538,2935,951,0,511,168,188,719,850,806,776,565,596,626,995,1206,728,809,938,1283,1674,1715,1604,1265,1488,1483,1429,1356,1656,1653,1538,959,707,957,768,449,492,1044,532,976,459,1043,755,621,579,631,386,489,374,984,765,793,976,850,911,1148,1577,1066,1288,1315,1491,1514,1476,1526,1611,1664,1531,1514,1245,1227,1056,1112,1238,1489,1526,1681,1790,1246,1677,2104,2166,2381,2579,1884,2203,2066,,1411,1348,1159,1653,1563,1087,1342,1137,1066,828,847,727,846],
  [1953,1646,1649,598,221,652,373,2337,2122,2010,1766,2391,1277,549,831,363,58,373,605,514,673,646,1094,934,353,343,1323,1349,1751,1557,1822,896,467,1249,1063,1376,1069,1222,1370,1570,1918,2162,2373,2014,2380,2511,2601,2053,1908,1921,2400,2509,3443,594,508,0,531,696,398,636,650,621,346,476,147,520,709,287,384,498,896,1286,1255,1217,878,1101,1253,1067,1054,1458,1335,1267,1040,694,652,733,735,176,745,637,739,309,1276,988,1067,1024,1122,878,958,889,1429,1210,1301,1422,1358,1419,1656,2085,1574,1796,1823,1999,2022,1984,2035,2119,2172,1976,1960,1691,1672,1502,1558,1583,1562,1599,1754,1933,1319,1556,2074,2136,2457,2655,1957,2327,2142,,983,920,732,1221,1131,655,937,709,634,399,406,316,418],
  [1721,1524,1661,1008,708,121,716,2201,1883,1873,1733,2149,829,1037,1319,851,470,208,1071,990,1153,1126,1574,1409,701,602,792,902,1303,1026,1374,365,256,1415,1083,1435,1557,1569,1132,1171,1679,2025,2132,1775,2139,2263,2359,1918,1795,1888,2263,2372,2956,861,168,531,0,300,775,907,931,901,649,690,674,1040,1165,686,767,897,1242,1633,1674,1563,1224,1397,1318,1263,1190,1490,1488,1372,793,620,851,609,283,460,939,366,871,394,877,589,536,493,591,362,427,372,898,679,853,891,910,971,1208,1637,1126,1348,1320,1551,1574,1536,1587,1634,1625,1445,1429,1160,1141,971,1027,1152,1323,1360,1515,1624,1080,1511,1938,2000,2215,2413,1718,2038,1900,,1459,1396,1208,1701,1611,1135,1390,1185,1114,876,895,775,894],
  [2016,1819,1956,1237,890,252,847,2496,2178,2168,2028,2445,585,1218,1501,1033,652,324,1210,1130,1292,1265,1714,1549,832,695,807,657,1058,1042,1129,353,557,1710,1378,1731,1739,1797,1427,1430,1974,2320,2427,2070,2434,2558,2654,2213,2090,2183,2558,2668,2750,1138,187,699,299,0,906,1037,994,964,752,783,813,1183,1394,915,996,1126,1471,1861,1903,1792,1453,1692,1613,1558,1485,1785,1783,1668,1088,894,1147,904,578,679,1234,661,1166,646,1186,898,552,510,454,238,324,226,914,646,609,907,666,727,964,1393,882,1104,1131,1307,1329,1292,1342,1427,1479,1298,1281,1012,1081,987,1043,1168,1618,1655,1810,1919,1375,1806,2233,2295,2510,2708,2013,2333,2195,,1598,1535,1347,1840,1750,1274,1530,1324,1253,1015,1035,915,1034],
  [2281,1973,1976,926,549,884,71,2664,2529,2337,2094,2718,1487,802,993,692,457,583,435,290,453,426,874,746,79,312,1555,1559,1960,1789,2031,1128,830,1576,1391,1704,1378,1550,1793,1978,2320,2489,2701,2478,2707,2839,2928,2380,2235,2249,2727,2836,3652,922,717,400,774,906,0,246,330,301,218,311,260,662,1038,614,711,826,1223,1614,1565,1544,1205,1428,1580,1394,1381,1785,1663,1594,1461,1021,979,1131,1011,574,1072,1045,1066,707,1685,1396,1299,1256,1354,1097,1190,1107,1661,1442,1511,1654,1568,1629,1866,2295,1784,2006,2033,2209,2231,2194,2244,2329,2381,2208,2192,1923,1904,1734,1790,1915,1991,1989,2130,2261,1748,1884,2402,2464,2784,2982,2427,2655,2469,,795,732,544,1000,911,434,584,495,413,241,195,187,158],
  [2519,2212,2215,1164,788,1016,247,2903,2768,2575,2332,2957,1625,1040,1231,930,695,692,674,528,691,664,1112,984,265,325,1687,1697,2099,1921,2170,1260,962,1814,1629,1942,1617,1788,2031,2111,2558,2727,2939,2575,2946,3077,3167,2619,2473,2487,2966,3075,3791,1160,867,638,906,1044,246,0,217,188,350,210,498,900,1276,853,950,1064,1462,1852,1803,1783,1444,1667,1819,1632,1619,2024,1901,1832,1593,1260,1218,1310,1143,812,1311,1177,1305,946,1817,1528,1431,1388,1486,1184,1322,1231,1793,1574,1649,1786,1706,1767,2004,2433,1922,2144,2171,2347,2370,2332,2383,2467,2520,2340,2324,2055,2036,1866,1922,2047,2123,2228,2369,2499,1880,2122,2640,2702,3023,3220,2518,2893,2708,,1033,970,782,1239,1149,673,830,733,652,479,433,425,397],
  [2603,2296,2299,1248,872,1030,297,2987,2693,2659,2416,3041,1644,1124,1315,1014,665,711,758,612,775,748,1196,1068,317,344,1701,1717,2118,1935,2189,1274,972,1898,1713,2026,1701,1872,1942,2121,2490,2811,3023,2586,3030,3161,3250,2703,2557,2571,3049,3159,3810,1244,886,722,920,1064,330,217,0,58,359,230,582,984,1360,937,1034,1148,1546,1936,1887,1867,1528,1751,1902,1716,1703,2108,1985,1916,1603,1343,1301,1320,1157,817,1394,1187,1389,906,1827,1538,1445,1402,1449,1204,1307,1250,1807,1588,1668,1800,1725,1786,2023,2452,1941,2163,2191,2366,2389,2351,2402,2487,2539,2355,2338,2069,2050,1880,1936,2061,2134,2171,2326,2435,1890,2206,2724,2786,3106,3304,2528,2848,2792,,1117,1054,866,1323,1233,757,914,817,736,563,517,509,481],
  [2574,2266,2269,1219,842,1001,268,2957,2664,2630,2387,3011,1615,1095,1286,985,636,681,728,583,745,718,1167,1038,287,314,1671,1687,2088,1906,2159,1245,943,1869,1684,1997,1671,1843,1913,2091,2460,2782,2993,2556,3000,3132,3221,2673,2528,2542,3020,3129,3780,1215,856,693,890,1034,301,188,58,0,330,200,553,954,1331,907,1004,1118,1516,1907,1857,1837,1498,1721,1873,1687,1674,2078,1955,1887,1574,1314,1272,1291,1127,787,1365,1157,1359,876,1797,1509,1415,1373,1419,1174,1278,1220,1778,1559,1639,1771,1695,1757,1994,2423,1912,2134,2161,2337,2359,2322,2372,2457,2509,2325,2308,2039,2021,1851,1906,2032,2104,2141,2296,2405,1861,2176,2694,2757,3077,3275,2499,2818,2762,,1088,1025,837,1293,1203,727,884,788,706,534,488,479,451],
  [2268,1961,1963,913,537,758,160,2652,2426,2324,2081,2705,1333,813,1004,679,360,450,551,438,601,574,1022,894,144,106,1429,1406,1807,1664,1878,1002,705,1563,1378,1691,1385,1537,1674,1853,2222,2476,2688,2318,2695,2826,2915,2367,2222,2236,2714,2823,3499,909,564,348,648,753,219,350,359,330,0,184,250,673,1025,602,698,813,1210,1601,1571,1531,1192,1415,1567,1381,1368,1773,1650,1581,1335,1008,966,1053,885,478,1059,919,1054,622,1559,1271,1173,1130,1228,942,1065,952,1536,1316,1357,1528,1414,1475,1712,2141,1630,1853,1880,2055,2078,2040,2091,2176,2228,2083,2066,1797,1779,1608,1664,1790,1866,1903,2058,2167,1623,1871,2389,2451,2771,2969,2261,2580,2456,,944,880,692,1149,1059,583,792,644,562,357,343,269,342],
  [2301,2121,2124,1074,697,801,355,2812,2464,2485,2241,2730,1365,1001,1192,839,460,481,798,633,796,769,1217,1137,339,114,1471,1437,1839,1706,1910,1044,743,1724,1539,1852,1545,1697,1712,1891,2260,2637,2712,2356,2719,2843,2940,2528,2383,2397,2875,2984,3531,1070,596,460,690,784,350,249,268,238,184,0,411,861,1186,762,859,973,1371,1761,1732,1692,1353,1576,1728,1542,1529,1933,1810,1742,1374,1029,1127,1091,927,587,1220,957,1214,676,1597,1309,1215,1173,1219,974,1078,984,1578,1358,1389,1570,1446,1507,1744,2173,1662,1884,1911,2087,2110,2072,2123,2208,2260,2125,2108,1839,1821,1650,1706,1832,1904,1941,2096,2205,1661,2031,2549,2612,2796,2994,2299,2618,2481,,1186,1123,935,1344,1254,778,987,912,757,603,538,503,537],
  [2027,1720,1722,669,276,786,245,2411,2275,2083,1840,2464,1397,586,778,419,204,493,474,377,536,509,957,813,225,279,1457,1469,1871,1691,1942,1030,613,1322,1137,1450,1125,1296,1539,1716,2066,2235,2447,2224,2454,2585,2674,2126,1981,1995,2473,2582,3563,668,628,147,676,816,260,499,583,553,235,414,0,446,765,361,457,572,969,1360,1311,1290,951,1175,1326,1140,1127,1532,1409,1340,1185,767,725,878,880,321,818,782,813,454,1422,1134,1200,1158,1256,999,1092,1009,1563,1344,1421,1556,1478,1539,1776,2205,1694,1916,1943,2119,2142,2104,2155,2240,2292,2110,2094,1825,1806,1636,1691,1817,1707,1736,1876,2007,1464,1630,2148,2210,2530,2728,2173,2401,2215,,862,799,611,1083,994,517,799,588,496,267,268,179,281],
  [2083,1775,1692,482,335,1166,655,2466,2372,2139,1877,2520,1808,250,330,253,571,903,497,636,750,668,1171,890,635,729,1836,1880,2281,2010,2352,1409,955,1158,1146,1370,739,1007,1587,1986,2210,2291,2503,2346,2509,2641,2730,2182,2037,2032,2529,2638,3973,716,1038,522,1045,1227,707,946,1030,1000,684,864,448,0,508,526,435,444,653,967,925,1002,852,1010,1288,1109,1193,1516,1245,1225,1332,815,774,1035,1179,664,827,1125,861,797,1669,1476,1580,1538,1636,1409,1472,1419,1943,1724,1832,1935,1888,1949,2186,2615,2104,2327,2354,2529,2552,2515,2565,2650,2702,2490,2473,2204,2186,1974,2017,2071,1849,1784,2039,2063,1606,1686,2204,2266,2586,2784,2327,2457,2271,,939,876,688,1298,1208,732,1059,665,711,463,535,507,569],
  [1654,1347,1263,163,489,1287,1022,2038,1943,1710,1448,2091,1975,259,541,373,727,1067,971,1075,1224,1141,1645,1363,1003,1062,1958,2047,2449,1839,2520,1531,933,729,787,941,448,578,1354,1785,1781,1862,2074,1918,2081,2212,2301,1753,1608,1603,2100,2209,4122,487,1205,710,1163,1394,1038,1276,1360,1331,1018,1198,783,494,0,566,421,267,224,642,621,573,423,582,859,680,765,1087,816,796,1131,730,535,889,1156,802,553,1015,595,769,1468,1249,1702,1552,1757,1528,1593,1538,2064,1845,1999,2057,2056,2117,2354,2783,2272,2494,2486,2697,2720,2682,2732,2800,2792,2612,2595,2326,2307,1804,1847,1853,1589,1539,1610,1634,1369,1257,1775,1837,2157,2355,1898,2028,1842,,1413,1349,1161,1771,1682,1205,1498,1139,1184,898,975,906,1002],
  [1733,1425,1428,439,195,811,604,2116,1981,1789,1546,2170,1499,420,703,276,309,591,807,734,901,874,1322,1136,585,644,1482,1571,1973,1506,2043,1055,457,1028,843,1156,940,1002,1245,1555,1772,1941,2152,1930,2159,2291,2380,1832,1687,1701,2179,2288,3646,374,729,292,687,918,620,858,942,913,600,780,364,526,567,0,128,327,675,1066,1107,996,657,880,1032,846,833,1237,1114,1046,990,473,431,693,680,248,524,621,518,293,1261,972,1226,1076,1281,1052,1117,1062,1588,1369,1523,1581,1580,1641,1878,2307,1796,2018,2010,2221,2244,2206,2256,2324,2315,2136,2119,1850,1831,1470,1514,1568,1507,1441,1582,1713,1264,1335,1853,1916,2236,2434,1879,2107,1921,,1185,1122,934,1448,1359,882,1159,911,861,602,633,538,640],
  [1641,1334,1337,267,218,890,703,2025,1890,1697,1454,2079,1578,336,618,186,408,670,906,833,999,972,1421,1235,683,743,1561,1650,2052,1606,2122,1134,536,936,751,1064,856,910,1153,1552,1680,1849,2061,1838,2068,2199,2289,1741,1595,1609,2087,2197,3725,282,808,390,766,997,719,957,1041,1011,699,879,463,434,423,128,0,156,518,974,1016,905,566,789,941,754,741,1146,1023,954,898,381,340,601,759,405,433,648,427,372,1235,1016,1305,1155,1360,1131,1196,1141,1667,1448,1602,1660,1659,1720,1957,2386,1875,2097,2089,2300,2322,2285,2335,2403,2394,2215,2198,1929,1910,1571,1614,1619,1415,1350,1491,1621,1171,1244,1762,1824,2145,2342,1788,2015,1830,,1284,1221,1033,1547,1457,981,1258,1010,960,700,732,637,739],
  [1587,1279,1356,112,305,1020,812,1970,1876,1643,1400,2024,1708,308,591,207,517,800,924,884,1051,1024,1472,1287,792,852,1691,1780,2182,1689,2253,1264,666,823,697,1035,675,726,1158,1634,1685,1795,2007,1850,2013,2145,2234,1686,1541,1555,2033,2142,3855,284,939,499,896,1128,827,1066,1150,1120,808,988,572,444,268,327,155,0,363,790,805,721,452,675,953,774,687,1091,909,890,980,463,341,684,889,535,378,731,429,502,1318,1099,1435,1285,1490,1261,1327,1271,1798,1578,1732,1790,1789,1850,2087,2516,2005,2227,2219,2430,2453,2415,2466,2534,2525,2345,2328,2059,2041,1653,1696,1702,1419,1355,1496,1567,1199,1190,1708,1770,2090,2288,1793,1961,1775,,1336,1273,1085,1599,1509,1033,1307,1062,1012,753,784,721,811],
  [1435,1128,1044,256,650,1367,1209,1819,1725,1491,1229,1872,2055,443,669,534,914,1147,1129,1267,1382,1299,1803,1521,1190,1249,1948,2127,2528,1707,2599,1564,1012,510,564,722,351,358,1135,1636,1562,1643,1855,1699,1862,1993,2082,1534,1389,1385,1881,1990,4160,395,1285,897,1242,1474,1225,1463,1547,1518,1205,1385,970,653,224,675,519,365,0,422,438,353,200,363,640,461,546,868,597,577,999,641,388,757,1061,881,413,883,464,849,1337,1117,1618,1444,1791,1561,1627,1572,2047,1879,2078,1871,2135,2196,2433,2862,2351,2574,2524,2776,2799,2761,2812,2839,2830,2650,2633,2364,2345,1672,1715,1721,1367,1320,1391,1415,1146,1038,1556,1618,1938,2136,1679,1809,1623,,1571,1508,1319,1930,1840,1364,1764,1297,1343,1095,1129,1143,1157],
  [1783,1476,1392,682,1077,1761,1603,2167,2073,1839,1578,2221,2448,859,968,961,1308,1540,1428,1566,1681,1599,2102,1821,1583,1643,2346,2521,2922,2105,2993,1962,1406,858,921,1071,429,83,1483,1993,1910,1991,2203,2047,2210,2341,2431,1883,1737,1733,2229,2339,4558,786,1679,1290,1636,1868,1619,1857,1941,1911,1599,1779,1363,952,641,1068,976,792,422,0,235,75,557,711,988,809,894,1216,945,925,1350,1039,785,1155,1459,1275,770,1281,862,1242,1734,1515,2016,1842,2188,1959,2025,1970,2445,2276,2472,2269,2529,2590,2827,3256,2745,2967,2922,3170,3193,3155,3206,3236,3227,3047,3031,2762,2743,2070,2113,2119,1724,1668,1739,1763,1503,1386,1904,1966,2287,2484,2027,2157,1972,,1870,1807,1619,2229,2139,1663,2158,1596,1642,1394,1466,1537,1639],
  [1826,1518,1435,699,1034,1803,1646,2209,2115,1882,1620,2263,2491,747,940,918,1350,1583,1400,1538,1653,1570,2074,1792,1626,1686,2389,2563,2964,2148,3035,2005,1449,901,964,1113,401,316,1525,2035,1953,2034,2246,2089,2252,2384,2473,1925,1780,1775,2272,2381,4600,828,1721,1333,1679,1910,1661,1900,1983,1954,1642,1821,1406,923,657,1111,962,808,439,236,0,304,600,753,1031,852,936,1259,988,968,1392,1082,828,1197,1502,1318,813,1323,905,1285,1777,1558,2058,1884,2231,2002,2067,2012,2488,2319,2515,2312,2572,2633,2870,3299,2788,3010,2964,3213,3235,3198,3248,3279,3270,3090,3073,2804,2786,2113,2156,2161,1766,1710,1782,1806,1546,1429,1947,2009,2329,2527,2070,2200,2014,,1842,1778,1590,2201,2111,1635,1961,1568,1613,1366,1438,1410,1472],
  [1714,1406,1323,613,1007,1691,1534,2097,2003,1770,1508,2151,2379,790,1016,891,1238,1471,1476,1663,1729,1646,2150,1868,1514,1574,2277,2451,2852,2036,2923,1893,1337,789,852,1001,406,77,1413,1923,1841,1922,2133,1977,2140,2272,2361,1813,1668,1663,2160,2269,4488,716,1609,1221,1567,1798,1549,1788,1871,1842,1530,1709,1294,1000,571,999,907,722,353,75,304,0,488,641,919,740,824,1147,876,856,1280,970,716,1085,1390,1206,701,1211,793,1173,1665,1446,1946,1772,2119,1890,1955,1900,2376,2207,2403,2200,2460,2521,2758,3187,2676,2898,2852,3101,3123,3086,3136,3167,3158,2978,2961,2692,2674,2001,2044,2049,1654,1598,1670,1694,1433,1317,1835,1897,2217,2415,1958,2088,1902,,1918,1855,1666,2277,2187,1711,2088,1644,1690,1442,1563,1467,1570],
  [1286,979,944,403,770,1286,1192,1670,1576,1343,1099,1724,1974,642,868,664,897,1130,1328,1322,1489,1462,1910,1724,1173,1232,1872,2046,2448,1632,2518,1521,995,410,408,622,550,492,949,1480,1413,1495,1706,1550,1713,1845,1934,1386,1241,1255,1733,1842,4084,366,1268,880,1191,1457,1208,1446,1530,1501,1188,1368,953,852,424,658,565,452,200,556,598,487,0,254,540,325,387,791,497,477,837,598,344,714,1018,864,302,840,364,832,1221,1042,1582,1401,1748,1518,1584,1529,1971,1835,1998,1795,2055,2116,2353,2782,2271,2457,2448,2696,2719,2681,2731,2763,2754,2574,2557,2288,2270,1596,1640,1645,1211,1146,1243,1267,990,889,1407,1470,1790,1988,1530,1660,1475,,1774,1710,1522,2037,1947,1471,1747,1500,1449,1190,1222,1126,1228],
  [1106,799,698,552,992,1429,1415,1490,1396,1162,884,1544,2116,796,1023,830,1120,1352,1482,1545,1712,1685,2133,1875,1396,1455,1877,2189,2533,1636,2661,1664,1110,165,315,377,702,644,806,1381,1233,1314,1526,1370,1533,1664,1754,1206,1060,1039,1552,1662,4089,548,1491,1103,1334,1633,1431,1669,1753,1723,1411,1591,1175,1006,578,881,788,675,354,708,750,639,254,0,295,132,224,522,251,232,841,741,493,823,1161,1087,424,982,487,1054,1143,1046,1586,1552,1840,1661,1726,1671,1976,1901,2140,1800,2197,2258,2495,2924,2413,2461,2453,2838,2861,2826,2874,2767,2758,2578,2562,2293,2274,1601,1644,1649,1091,991,1062,1086,891,709,1227,1289,1610,1807,1350,1480,1295,,1924,1861,1673,2259,2170,1693,1970,1650,1672,1413,1444,1349,1451],
  [839,531,473,830,1148,1419,1571,1223,1128,895,591,1276,2107,1074,1301,1109,1276,1441,1774,1701,1868,1841,2289,2103,1552,1611,1801,2179,2457,1560,2652,1654,1201,147,238,120,981,923,559,1131,966,1047,1259,1103,1266,1397,1486,938,793,746,1285,1394,4013,659,1493,1259,1324,1624,1587,1825,1909,1879,1567,1747,1331,1284,856,1037,944,954,633,987,1028,917,535,296,0,213,200,233,140,63,788,831,604,794,1151,1209,535,973,572,1171,1018,970,1510,1476,1764,1651,1717,1662,1900,1825,2131,1724,2188,2249,2486,2915,2404,2385,2376,2829,2852,2750,2865,2691,2682,2502,2486,2217,2198,1525,1568,1479,844,744,795,819,704,442,960,1022,1342,1540,1083,1213,1027,,2152,2089,1901,2415,2326,1849,2126,1878,1828,1569,1600,1505,1607],
  [973,666,669,652,961,1363,1384,1357,1263,1029,786,1411,2050,896,1122,930,1089,1274,1582,1514,1681,1654,2102,1916,1365,1424,1744,2123,2400,1503,2595,1598,1034,167,182,357,802,744,673,1248,1100,1181,1393,1237,1400,1531,1621,1073,927,941,1420,1529,3956,472,1436,1072,1267,1567,1400,1638,1722,1693,1380,1560,1144,1106,678,850,757,775,454,808,849,739,325,133,213,0,91,478,240,201,708,665,417,730,1095,1022,349,916,411,989,1010,913,1453,1419,1707,1595,1660,1605,1843,1768,2074,1667,2131,2192,2429,2858,2347,2328,2320,2772,2795,2693,2808,2634,2625,2445,2429,2160,2141,1468,1511,1517,958,858,929,953,758,576,1094,1156,1477,1674,1217,1347,1162,,1965,1902,1714,2228,2139,1662,1939,1692,1641,1382,1413,1318,1420],
  [900,592,595,735,949,1289,1371,1283,1189,956,713,1337,1976,979,1206,929,1076,1302,1574,1501,1668,1641,2089,1903,1352,1411,1670,2049,2326,1429,2521,1524,1062,244,108,323,885,827,599,1171,1027,1108,1320,1163,1327,1458,1547,999,854,868,1346,1455,3882,459,1362,1059,1193,1493,1387,1625,1709,1680,1367,1547,1131,1189,761,837,744,687,537,891,933,822,387,226,199,93,0,404,317,223,634,693,404,656,1021,1009,336,842,398,976,936,839,1379,1345,1633,1521,1586,1531,1769,1694,2000,1593,2057,2118,2355,2784,2273,2254,2246,2698,2721,2619,2734,2560,2551,2371,2355,2086,2067,1394,1437,1443,884,785,856,880,684,503,1021,1083,1403,1601,1144,1274,1088,,1953,1889,1701,2216,2126,1650,1926,1679,1628,1369,1400,1305,1407],
  [611,362,198,1054,1355,1580,1777,995,946,667,334,1048,2268,1298,1525,1333,1482,1628,1980,1907,2074,2047,2495,2309,1758,1817,1961,2340,2617,1585,2812,1815,1379,371,438,175,1205,1147,548,1120,796,819,1031,935,1038,1169,1258,649,484,489,1057,1166,4173,865,1654,1465,1485,1784,1793,2031,2115,2086,1773,1953,1538,1508,1080,1243,1150,1093,857,1211,1252,1141,793,520,229,479,406,0,347,287,855,1019,810,982,1312,1437,742,1133,773,1359,1068,1130,1671,1637,1924,1812,1877,1822,2060,1986,2292,1838,2348,2409,2646,3075,2564,2545,2537,2989,3012,2910,3025,2852,2843,2663,2646,2377,2358,1550,1593,1468,833,664,625,591,693,213,732,794,1114,1312,913,985,799,,2359,2295,2107,2622,2532,2056,2332,2085,2034,1775,1806,1711,1813],
  [977,670,494,778,1219,1575,1641,1361,1267,1033,632,1415,2263,1022,1249,1056,1346,1504,1709,1771,1938,1911,2359,2101,1622,1681,1957,2335,2613,1716,2807,1810,1264,92,359,172,928,871,697,1270,1104,1186,1397,1241,1404,1535,1625,991,827,797,1424,1533,4168,703,1649,1329,1480,1780,1657,1895,1979,1950,1637,1817,1402,1232,804,1107,1015,901,580,935,976,865,483,244,140,231,307,348,0,77,909,895,647,943,1307,1252,579,1129,642,1220,1139,1126,1666,1632,1920,1807,1873,1818,2056,1981,2287,1880,2344,2405,2642,3071,2560,2541,2532,2985,3008,2905,3020,2847,2838,2658,2641,2372,2354,1681,1724,1617,982,882,933,957,842,580,1098,1160,1481,1678,1221,1351,1166,,2150,2087,1899,2486,2396,1920,2196,1877,1899,1639,1671,1575,1677],
  [900,593,505,767,1208,1464,1630,1284,1190,957,652,1338,2151,1011,1238,1045,1335,1485,1698,1760,1927,1900,2348,2090,1611,1670,1845,2223,2501,1604,2696,1698,1245,84,282,184,917,860,621,1193,1027,1109,1320,1164,1327,1458,1548,1000,855,807,1347,1456,4057,673,1537,1318,1368,1668,1646,1884,1968,1939,1626,1806,1391,1221,793,1096,1003,890,569,924,965,854,472,233,63,201,212,291,77,0,832,876,617,838,1195,1222,549,1017,611,1190,1062,1014,1554,1520,1808,1696,1761,1706,1944,1869,2175,1768,2232,2293,2530,2959,2448,2429,2421,2873,2896,2794,2909,2735,2726,2546,2530,2261,2242,1569,1612,1540,906,805,857,880,765,503,1021,1083,1404,1602,1144,1274,1089,,2139,2076,1888,2475,2385,1909,2185,1865,1887,1628,1660,1564,1666],
  [1049,852,1027,1035,1103,886,1417,1514,1128,1201,1066,1438,1567,1232,1514,1082,994,960,1728,1563,1721,1694,2142,2057,1401,1284,1212,1639,1868,971,2116,1048,685,854,522,871,1342,1285,460,752,924,1353,1420,1020,1407,1511,1657,1246,1123,1224,1565,1681,3424,653,960,1051,791,1090,1476,1607,1582,1553,1349,1372,1195,1330,1133,991,897,980,1003,1349,1390,1279,836,835,756,702,629,855,926,811,0,518,614,425,618,864,666,439,595,745,436,372,913,878,1166,1102,1108,1110,1311,1228,1591,1135,1648,1709,1962,2268,1864,1796,1788,2289,2311,2161,2287,2102,2093,1913,1897,1628,1609,936,979,888,568,660,837,952,325,844,1266,1328,1513,1711,963,1285,1212,,2107,2043,1855,2269,2179,1703,1985,1833,1682,1523,1454,1364,1466],
  [1438,1131,1191,574,586,744,1009,1822,1602,1495,1263,1838,1453,715,997,565,552,615,1212,1138,1305,1278,1726,1540,989,939,1415,1525,1926,1226,1997,988,375,831,601,949,927,908,866,1172,1393,1647,1820,1486,1827,1951,2047,1538,1393,1419,1885,1994,3579,194,706,696,620,895,1024,1263,1346,1317,1004,1027,769,813,731,474,380,463,577,972,1013,902,533,740,832,665,652,1020,904,865,518,0,188,221,498,422,344,320,276,344,855,636,1055,881,1214,985,1051,995,1521,1302,1477,1355,1533,1594,1832,2260,1749,1972,1943,2174,2197,2160,2210,2258,2249,2069,2052,1783,1764,1191,1234,1239,1035,1063,1203,1312,791,1041,1559,1622,1903,2101,1429,1726,1588,,1590,1527,1339,1853,1763,1287,1563,1316,1266,1006,1038,942,1044],
  [1304,996,999,438,545,943,968,1687,1545,1360,1117,1741,1630,675,957,526,672,864,1171,1097,1264,1237,1685,1500,948,1008,1561,1703,2104,1321,2175,1178,624,583,414,727,739,720,809,1267,1336,1512,1724,1494,1730,1862,1951,1403,1258,1272,1750,1859,3773,56,955,655,848,1147,983,1222,1306,1276,964,1144,728,774,536,433,341,341,389,784,825,714,345,492,603,417,404,808,656,617,613,188,0,370,675,606,95,496,83,573,950,731,1231,1057,1404,1175,1240,1185,1660,1492,1654,1484,1711,1772,2009,2438,1927,2150,2137,2352,2375,2337,2388,2452,2443,2263,2246,1977,1959,1286,1329,1334,1070,1006,1146,1284,849,907,1425,1487,1807,2005,1444,1678,1492,,1549,1486,1298,1812,1722,1246,1522,1275,1225,965,997,901,1004],
  [1339,1094,1154,793,806,702,1116,1819,1501,1491,1226,1768,1389,935,1217,785,669,660,1329,1238,1396,1369,1818,1657,1101,984,1373,1462,1863,1133,1934,937,420,883,564,912,1111,1092,750,1079,1297,1643,1750,1393,1757,1881,1977,1536,1356,1381,1881,1991,3528,411,751,726,606,906,1121,1307,1282,1253,1049,1072,870,1033,891,694,600,683,761,1156,1197,1086,717,856,794,731,658,983,956,849,425,221,372,0,434,539,459,255,391,430,762,543,952,816,1163,934,999,944,1472,1251,1413,1296,1470,1531,1768,2197,1686,1908,1892,2111,2134,2096,2147,2206,2197,2017,2001,1732,1713,1097,1141,1146,941,978,1133,1242,698,1004,1556,1618,1833,2031,1336,1656,1518,,1707,1644,1456,1944,1854,1378,1660,1433,1357,1123,1129,1039,1142],
  [1539,1343,1480,1001,902,351,943,2020,1676,1692,1552,1968,1039,1094,1376,945,664,451,1327,1216,1379,1352,1800,1656,927,828,1072,1111,1512,934,1583,586,245,1234,902,1254,1416,1396,951,988,1472,1844,1951,1568,1958,2059,2178,1737,1614,1707,2082,2191,3177,715,449,724,280,580,1002,1133,1157,1127,875,917,869,1234,1157,679,760,890,1065,1460,1502,1391,1021,1216,1137,1082,1009,1309,1307,1191,612,498,676,434,0,504,763,181,695,397,694,406,673,500,812,583,649,593,1171,900,1063,1036,1120,1181,1418,1847,1336,1558,1541,1761,1783,1746,1796,1856,1847,1667,1650,1381,1363,899,942,968,1107,1179,1334,1443,873,1330,1757,1819,2034,2232,1511,1834,1760,,1705,1642,1454,1927,1837,1361,1616,1431,1340,1121,1129,1039,1120],
  [1773,1569,1573,617,332,582,508,2253,1936,1926,1701,2202,1236,644,926,458,119,332,778,687,846,819,1267,1107,489,501,1253,1309,1710,1335,1781,826,281,1203,987,1300,1164,1177,1184,1384,1732,2078,2184,1828,2191,2315,2412,1971,1831,1856,2316,2425,3402,518,467,175,461,656,571,809,817,788,476,590,320,663,773,248,376,506,851,1241,1283,1172,833,1056,1177,990,977,1382,1229,1190,854,442,576,547,505,0,669,451,663,123,1090,802,997,900,1052,838,889,848,1359,1140,1260,1352,1317,1378,1615,2044,1533,1756,1783,1958,1981,1943,1994,2079,2131,1907,1890,1621,1602,1300,1343,1397,1376,1413,1568,1677,1133,1479,1991,2053,2268,2466,1771,2090,1953,,1156,1093,905,1394,1304,828,1110,882,807,573,579,489,591],
  [1235,928,931,455,627,1018,1050,1619,1525,1291,1048,1673,1706,706,987,608,754,939,1253,1179,1346,1319,1767,1581,1030,1090,1623,1778,2179,1383,2250,1253,699,514,345,658,764,706,785,1315,1312,1443,1655,1470,1662,1793,1883,1335,1189,1203,1681,1791,3835,138,1031,737,923,1223,1065,1304,1387,1358,1045,1225,810,856,553,515,423,378,421,770,812,701,302,423,535,348,335,740,587,548,674,330,82,446,750,687,0,572,66,655,1012,793,1307,1133,1479,1250,1316,1261,1722,1567,1730,1546,1787,1848,2085,2514,2003,2208,2199,2428,2450,2413,2463,2514,2505,2325,2308,2039,2021,1347,1390,1396,1046,981,1122,1215,825,838,1356,1418,1739,1936,1419,1609,1424,,1631,1568,1380,1894,1804,1328,1604,1357,1307,1047,1079,983,1086],
  [1361,1164,1301,843,793,458,1000,1841,1523,1514,1373,1790,1145,983,1266,834,580,543,1239,1149,1307,1280,1728,1568,984,867,1120,1218,1619,886,1690,693,257,1055,723,1076,1237,1218,772,935,1320,1666,1772,1415,1779,1903,2000,1559,1435,1529,1904,2013,3284,537,531,637,362,662,1059,1190,1166,1136,932,955,781,1122,1016,619,649,732,887,1282,1323,1212,843,1037,958,904,831,1130,1128,1013,433,320,498,255,181,450,585,0,517,328,641,353,746,564,919,690,755,700,1223,1007,1169,1047,1226,1287,1524,1953,1442,1664,1648,1867,1890,1852,1903,1962,1953,1773,1757,1488,1469,851,894,948,964,1000,1156,1265,720,1151,1578,1640,1856,2053,1358,1678,1541,,1618,1554,1366,1855,1765,1289,1673,1344,1268,1034,1040,950,1052],
  [1243,936,962,501,632,963,1055,1627,1485,1300,1068,1681,1651,762,1044,612,759,884,1257,1184,1351,1324,1772,1586,1035,1094,1552,1723,2124,1311,2195,1198,644,577,341,689,820,800,749,1257,1276,1452,1663,1434,1670,1802,1891,1343,1198,1223,1690,1799,3764,137,976,742,868,1167,1070,1308,1392,1363,1050,1230,815,860,599,520,428,429,470,864,906,795,365,486,571,411,398,771,650,611,603,275,82,390,695,692,66,516,0,615,941,721,1238,1078,1424,1195,1261,1205,1651,1512,1675,1475,1731,1793,2030,2458,1947,2136,2128,2372,2395,2358,2408,2443,2434,2254,2237,1968,1950,1276,1319,1325,1010,945,1086,1195,789,846,1364,1426,1747,1945,1383,1617,1432,,1636,1573,1384,1899,1809,1333,1609,1362,1312,1052,1084,988,1090],
  [1672,1464,1524,613,465,519,697,2152,1834,1824,1596,2101,1229,707,989,557,252,321,912,821,979,952,1401,1240,682,595,1190,1301,1702,1213,1773,763,174,1100,933,1282,1177,1173,1083,1261,1630,1977,2083,1726,2090,2214,2311,1870,1725,1751,2215,2324,3354,514,459,309,394,648,704,887,911,882,630,684,453,794,770,291,372,502,847,1237,1279,1168,829,1052,1120,934,921,1353,1173,1134,744,337,514,447,397,122,612,328,608,0,968,679,933,793,989,760,825,770,1296,1077,1253,1289,1309,1371,1608,2036,1525,1748,1717,1950,1973,1936,1986,2032,2023,1843,1827,1558,1539,1177,1220,1274,1274,1311,1466,1575,1031,1374,1889,1951,2167,2364,1669,1989,1852,,1290,1227,1039,1527,1437,961,1243,1016,940,706,712,622,725],
  [1075,900,1223,1342,1410,924,1640,1509,1077,1249,1182,1433,1489,1539,1821,1389,1221,1084,1880,1789,1948,1921,2369,2209,1625,1507,1014,1561,1670,660,1918,956,896,1155,829,1055,1661,1641,525,348,874,1401,1400,970,1362,1465,1618,1294,1171,1272,1560,1642,3226,960,1044,1277,875,1186,1699,1830,1806,1777,1573,1596,1422,1637,1440,1259,1205,1287,1311,1705,1747,1636,1196,1150,1008,1017,944,1049,1148,1072,436,825,921,732,695,1090,973,642,903,968,0,291,796,800,1101,1024,1030,1032,1113,1081,1513,899,1569,1630,1764,2070,1719,1598,1590,2192,2151,1963,2089,1904,1895,1715,1699,1430,1411,626,668,546,466,710,853,1002,381,941,1314,1376,1474,1672,912,1240,1173,,2258,2195,2007,2495,2406,1929,2314,1984,1908,1674,1680,1591,1693],
  [1310,1113,1304,1154,1144,635,1351,1780,1348,1462,1376,1704,1199,1350,1633,1201,931,795,1590,1500,1658,1631,2079,1919,1336,1218,830,1272,1487,590,1734,681,607,1058,726,1078,1472,1452,738,584,1144,1614,1670,1240,1632,1736,1889,1507,1384,1485,1830,1912,3042,772,755,988,586,897,1410,1541,1517,1487,1283,1307,1132,1473,1251,970,1016,1098,1122,1517,1558,1447,1040,1039,960,906,833,1133,1130,1015,373,636,733,544,406,801,785,352,714,679,290,0,545,511,798,734,740,743,929,860,1223,753,1280,1341,1580,1886,1496,1415,1406,1921,1944,1779,1906,1721,1712,1532,1515,1246,1228,554,598,603,737,941,1106,1213,594,1154,1527,1589,1745,1942,1183,1510,1443,,1969,1905,1717,2206,2116,1640,2024,1695,1619,1385,1391,1301,1403],
  [1785,1653,1844,1452,1244,419,1242,2220,1788,2002,1916,2143,726,1572,1854,1386,1006,709,1596,1516,1678,1651,2099,1935,1226,1127,400,789,1035,503,1183,216,697,1598,1266,1618,1973,1953,1278,891,1584,2154,2110,1680,2072,2175,2328,2047,1924,2025,2270,2352,2591,1272,624,1066,535,554,1301,1432,1456,1426,1174,1216,1199,1576,1609,1130,1211,1341,1622,2017,2058,1947,1565,1580,1501,1446,1373,1673,1671,1555,914,1055,1233,952,673,996,1307,746,1236,848,796,545,0,154,253,325,249,344,499,314,741,364,797,858,997,1453,942,963,955,1367,1390,1328,1396,1270,1261,1081,1064,795,777,448,504,629,1177,1420,1564,1712,1134,1694,2067,2129,2184,2382,1622,1950,1883,,1984,1921,1733,2226,2136,1660,1915,1710,1639,1401,1420,1300,1419],
  [1816,1619,1810,1396,1200,375,1198,2232,1800,1968,1882,2156,812,1528,1810,1342,962,666,1552,1472,1634,1607,2055,1891,1182,1083,554,884,1210,616,1338,261,641,1564,1232,1584,1798,1779,1244,971,1596,2120,2122,1692,2084,2188,2341,2013,1890,1991,2282,2364,2766,1098,580,1022,492,509,1257,1388,1412,1383,1130,1172,1155,1532,1553,1074,1155,1285,1448,1843,1884,1773,1404,1545,1466,1412,1339,1639,1636,1521,879,881,1059,816,500,952,1146,563,1078,793,799,511,154,0,412,346,339,355,653,469,836,518,892,953,1152,1626,1115,1138,1130,1540,1563,1503,1551,1445,1436,1256,1239,970,951,546,617,727,1189,1447,1576,1719,1100,1660,2033,2095,2197,2394,1635,1962,1895,,1940,1877,1689,2182,2092,1616,1871,1666,1595,1357,1377,1257,1375],
  [2015,1907,2098,1602,1298,473,1296,2462,2030,2158,2170,2386,535,1626,1909,1441,1060,745,1650,1570,1732,1705,2153,1989,1281,1129,329,589,843,682,935,230,859,1851,1519,1872,2146,2162,1532,1070,1826,2311,2352,1922,2315,2418,2571,2286,2179,2289,2513,2595,2441,1454,630,1120,590,451,1355,1486,1427,1398,1228,1217,1253,1630,1758,1280,1361,1491,1835,2226,2267,2156,1748,1833,1754,1700,1627,1926,1924,1809,1167,1213,1403,1161,809,1050,1491,918,1423,988,1097,799,253,413,0,245,183,259,436,194,541,420,598,659,749,1205,694,814,805,1119,1142,1077,1148,1120,1111,931,914,645,627,627,683,808,1400,1650,1793,1942,1388,1948,2223,2285,2427,2625,1865,2193,2125,,2038,1975,1787,2280,2190,1714,1969,1764,1693,1455,1475,1355,1473],
  [2040,1844,1985,1373,1073,245,1025,2489,2057,2193,2057,2413,467,1401,1684,1216,835,502,1393,1313,1476,1449,1897,1732,1010,886,581,539,941,843,1012,116,630,1738,1406,1759,1922,1933,1469,1231,1853,2345,2379,1949,2342,2445,2598,2238,2115,2212,2540,2621,2633,1226,388,882,361,237,1084,1215,1185,1155,944,975,996,1366,1530,1051,1132,1262,1607,1997,2039,1928,1520,1720,1641,1587,1514,1813,1811,1696,1104,985,1175,932,580,847,1262,689,1194,759,1024,735,325,370,248,0,98,20,688,440,491,680,548,609,846,1275,764,986,1013,1189,1212,1174,1225,1310,1362,1177,1160,891,873,788,843,969,1446,1671,1837,1944,1325,1835,2258,2320,2454,2652,1892,2220,2152,,1781,1718,1530,2023,1934,1457,1713,1507,1436,1199,1218,1098,1217],
  [2023,1867,2049,1438,1134,309,1132,2458,2026,2216,2121,2381,503,1462,1745,1277,896,606,1486,1406,1569,1542,1990,1825,1117,990,504,566,953,739,1024,79,695,1803,1471,1824,1983,1998,1492,1127,1822,2368,2348,1918,2310,2413,2566,2261,2138,2239,2508,2590,2645,1290,492,957,426,318,1191,1322,1289,1259,1065,1079,1089,1466,1595,1116,1197,1327,1672,2062,2104,1993,1585,1785,1706,1652,1579,1878,1876,1761,1127,1049,1240,997,645,886,1327,754,1259,824,1034,758,249,339,198,94,0,108,611,390,518,604,575,636,858,1287,776,998,1026,1201,1224,1186,1237,1322,1374,1127,1110,841,823,684,740,865,1415,1658,1802,1950,1348,1899,2280,2343,2422,2620,1860,2188,2121,,1874,1811,1623,2116,2027,1550,1806,1601,1529,1292,1311,1191,1310],
  [2049,1852,1995,1384,1084,255,1035,2509,2077,2201,2067,2433,461,1412,1694,1226,846,513,1404,1323,1486,1459,1907,1742,1020,897,601,533,934,863,1005,136,641,1749,1417,1769,1932,1944,1477,1251,1873,2353,2399,1969,2362,2465,2618,2246,2123,2222,2560,2641,2626,1236,384,892,372,224,1094,1226,1195,1166,954,985,1007,1376,1540,1062,1143,1273,1617,2008,2049,1938,1530,1731,1652,1597,1524,1824,1822,1706,1112,995,1185,943,591,857,1273,700,1205,770,1032,744,345,356,262,20,112,0,708,454,485,700,541,602,839,1268,757,980,1007,1182,1205,1168,1218,1303,1355,1191,1174,905,887,808,863,989,1466,1679,1845,1952,1333,1845,2266,2328,2474,2672,1912,2240,2172,,1792,1729,1541,2034,1944,1468,1723,1518,1447,1209,1228,1108,1227],
  [1932,1888,2239,1937,1633,808,1631,2379,1947,2076,2181,2303,744,1961,2244,1776,1395,1099,1985,1905,2068,2041,2489,2324,1616,1517,106,798,734,599,982,605,1194,1992,1660,2013,2407,2387,1536,987,1744,2228,2270,1840,2232,2335,2488,2203,2096,2207,2430,2512,2290,1706,1013,1455,925,913,1690,1821,1845,1816,1564,1605,1588,1965,2093,1615,1696,1826,2057,2451,2493,2382,1975,1974,1895,1841,1768,2067,2065,1950,1320,1526,1667,1423,1177,1385,1719,1217,1649,1323,1119,936,505,659,463,715,638,720,0,273,750,287,807,868,828,1134,837,663,654,1257,1216,1027,1154,969,960,780,763,494,476,544,600,726,1317,1567,1711,1859,1465,1930,2140,2203,2344,2542,1782,2110,2043,,2373,2310,2122,2615,2526,2049,2305,2099,2028,1791,1810,1690,1809],
  [1900,1856,2158,1691,1387,562,1385,2348,1916,2044,2149,2271,506,1715,1998,1530,1149,853,1739,1659,1821,1794,2243,2078,1370,1271,162,561,770,568,906,359,948,1912,1580,1933,2235,2251,1504,956,1712,2196,2238,1808,2200,2303,2456,2171,2064,2175,2398,2480,2326,1543,767,1209,679,643,1444,1575,1599,1570,1317,1359,1342,1719,1847,1369,1450,1580,1924,2315,2356,2246,1838,1894,1815,1761,1688,1987,1985,1870,1228,1302,1492,1250,898,1139,1580,1007,1512,1077,1081,859,314,469,194,437,375,451,269,0,512,303,569,630,720,1176,665,698,690,1090,1113,1063,1119,1005,996,816,799,530,512,512,568,694,1285,1536,1679,1827,1433,1898,2109,2171,2312,2510,1750,2078,2011,,2127,2064,1876,2369,2279,1803,2058,1853,1782,1544,1564,1444,1562],
  [2381,2338,2466,1844,1497,731,1454,2829,2397,2525,2538,2753,51,1825,2108,1640,1259,931,1817,1737,1900,1873,2321,2156,1439,1302,636,74,565,1049,636,595,1112,2220,1888,2241,2346,2404,1961,1437,2193,2677,2719,2289,2682,2785,2938,2653,2545,2656,2879,2961,2257,1718,795,1306,854,608,1513,1645,1601,1571,1360,1390,1420,1790,2001,1522,1603,1733,2078,2468,2510,2399,2060,2202,2123,2069,1996,2295,2293,2178,1596,1477,1657,1414,1062,1287,1744,1171,1676,1253,1516,1227,739,855,540,493,517,485,743,511,0,785,83,144,471,900,389,611,638,814,836,799,849,934,986,939,954,631,654,994,1049,1175,1766,2017,2160,2308,1817,2316,2590,2652,2794,2991,2232,2560,2492,,2205,2142,1954,2447,2358,1881,2137,1931,1860,1623,1642,1522,1641],
  [1675,1632,1969,1889,1586,761,1584,2123,1691,1819,1924,2047,778,1914,2196,1728,1348,1051,1938,1857,2020,1993,2441,2276,1568,1469,182,833,839,343,1086,558,1066,1810,1478,1831,2225,2205,1280,731,1487,1971,2013,1583,1976,2079,2232,1947,1839,1950,2174,2255,2394,1524,966,1408,877,896,1643,1774,1798,1768,1516,1558,1541,1917,2046,1567,1648,1778,1874,2269,2310,2199,1792,1792,1713,1659,1586,1846,1883,1768,1138,1344,1485,1241,1036,1338,1537,1035,1466,1275,899,753,364,518,415,667,590,686,281,302,784,0,841,902,932,1238,942,767,758,1361,1320,1131,1258,1073,1064,884,867,598,580,288,343,469,1060,1311,1454,1602,1209,1674,1884,1946,2088,2285,1526,1854,1786,,2326,2263,2075,2568,2478,2002,2257,2052,1981,1743,1762,1642,1761],
  [2438,2395,2523,1901,1554,787,1511,2886,2454,2582,2595,2809,66,1882,2165,1696,1316,988,1874,1794,1956,1929,2377,2213,1496,1359,692,118,622,1106,693,651,1169,2277,1945,2297,2402,2461,2017,1494,2250,2734,2776,2346,2738,2841,2994,2710,2602,2713,2936,3018,2314,1775,851,1362,910,665,1570,1701,1657,1628,1416,1447,1477,1846,2058,1579,1660,1790,2135,2525,2567,2456,2117,2259,2180,2125,2052,2352,2350,2234,1653,1534,1713,1471,1119,1343,1801,1228,1733,1310,1572,1284,796,912,597,550,574,542,799,568,83,841,0,183,527,956,445,668,695,870,893,856,906,991,1043,996,1010,687,711,1050,1106,1232,1823,2074,2217,2365,1874,2373,2647,2709,2850,3048,2288,2616,2549,,2262,2199,2011,2504,2414,1938,2193,1988,1917,1679,1699,1579,1697],
  [2499,2456,2584,1962,1615,848,1572,2947,2515,2643,2656,2871,168,1943,2226,1758,1377,1049,1935,1855,2017,1990,2439,2274,1557,1420,754,116,683,1167,754,713,1230,2338,2006,2358,2463,2522,2079,1555,2311,2795,2837,2407,2799,2903,3055,2771,2663,2774,2997,3079,2375,1836,912,1424,971,726,1631,1762,1718,1689,1477,1508,1538,1907,2119,1640,1721,1851,2196,2586,2628,2517,2178,2320,2241,2186,2113,2413,2411,2295,1714,1595,1775,1532,1180,1404,1862,1289,1794,1371,1634,1345,857,973,658,611,635,603,861,629,144,903,183,0,589,1017,507,729,756,931,954,917,967,1052,1104,1057,1071,749,772,1112,1167,1293,1884,2135,2278,2426,1935,2434,2708,2770,2911,3109,2350,2677,2610,,2323,2260,2072,2565,2475,1999,2254,2049,1978,1740,1760,1640,1758],
  [2577,2533,2821,2199,1852,1085,1809,3024,2592,2720,2826,2948,483,2180,2463,1995,1614,1286,2172,2092,2254,2227,2676,2511,1794,1657,757,519,102,1244,194,936,1467,2575,2243,2595,2700,2759,2181,1632,2388,2872,2914,2484,2877,2980,3133,2848,2740,2851,3075,3156,1794,2073,1149,1661,1208,963,1868,1999,1955,1926,1714,1745,1775,2144,2356,1877,1958,2088,2433,2823,2865,2754,2415,2557,2478,2423,2350,2650,2648,2532,1965,1832,2012,1769,1417,1641,2099,1526,2031,1608,1764,1580,996,1151,749,848,858,840,829,720,471,932,527,589,0,346,145,148,175,427,408,335,407,471,523,476,490,390,436,1189,1245,1370,1961,2212,2355,2503,2110,2575,2785,2847,2989,3187,2427,2755,2687,,2560,2497,2309,2802,2712,2236,2491,2286,2215,1977,1997,1877,1995],
  [2882,2838,3249,2627,2280,1514,2237,3329,2897,3025,3131,3253,911,2608,2891,2423,2042,1714,2600,2520,2683,2656,3104,2939,2222,2085,1062,947,407,1549,152,1365,1895,3003,2671,3024,3129,3187,2486,1937,2693,3177,3219,2789,3182,3285,3438,3153,3045,3156,3380,3461,1693,2501,1578,2089,1637,1391,2296,2428,2384,2354,2143,2173,2203,2573,2784,2305,2386,2516,2861,3251,3293,3182,2843,2985,2906,2852,2779,3078,3076,2961,2270,2260,2440,2197,1845,2070,2527,1954,2459,2036,2069,1885,1451,1625,1204,1276,1287,1268,1134,1175,899,1237,956,1017,345,0,558,453,480,617,266,235,140,370,422,600,635,695,741,1494,1550,1675,2266,2517,2660,2808,2415,2880,3090,3152,3294,3492,2732,3060,2992,,2988,2925,2737,3230,3141,2664,2920,2715,2643,2406,2425,2305,2424],
  [2535,2492,2739,2117,1770,1003,1727,2983,2551,2679,2811,2907,401,2098,2381,1913,1532,1204,2090,2010,2172,2145,2594,2429,1712,1575,762,437,240,1203,296,854,1385,2493,2161,2513,2618,2677,2140,1591,2347,2831,2873,2443,2835,2939,3092,2807,2699,2810,3033,3115,1932,1991,1067,1579,1126,881,1786,1917,1873,1844,1632,1663,1693,2062,2274,1795,1876,2006,2351,2741,2783,2672,2333,2475,2396,2341,2268,2568,2566,2450,1869,1750,1930,1687,1335,1559,2017,1444,1949,1526,1716,1500,941,1115,694,766,777,758,834,665,389,937,445,507,145,559,0,285,312,462,496,473,509,609,661,613,628,527,573,1148,1203,1329,1920,2171,2314,2462,2090,2589,2744,2806,2948,3145,2386,2713,2646,,2478,2415,2227,2720,2630,2154,2409,2204,2133,1895,1915,1795,1913],
  [2410,2367,2717,2339,1992,1226,1949,2858,2426,2554,2659,2781,623,2320,2603,2135,1754,1426,2312,2232,2395,2368,2816,2651,1934,1797,591,659,53,1078,301,1031,1607,2471,2139,2491,2841,2899,2015,1466,2222,2706,2748,2318,2710,2813,2966,2682,2574,2685,2908,2990,1757,2213,1290,1801,1349,1103,2008,2140,2096,2066,1855,1885,1915,2285,2496,2017,2098,2228,2573,2963,3005,2894,2453,2453,2374,2319,2246,2546,2544,2428,1799,1972,2152,1909,1557,1782,2198,1666,2127,1748,1597,1414,983,1138,814,988,999,980,663,699,611,765,668,729,147,453,285,0,84,576,534,416,514,436,427,348,341,223,269,1022,1078,1204,1795,2046,2189,2337,1943,2408,2619,2681,2822,3020,2261,2588,2521,,2700,2637,2449,2942,2853,2376,2632,2426,2355,2118,2137,2017,2136],
  [2402,2358,2709,2367,2020,1253,1977,2849,2417,2546,2651,2773,650,2348,2630,2162,1781,1453,2339,2259,2422,2395,2843,2678,1961,1824,583,686,80,1069,328,1022,1611,2462,2130,2483,2868,2857,2006,1457,2213,2698,2740,2309,2702,2805,2958,2673,2566,2677,2900,2982,1719,2176,1317,1828,1342,1130,2036,2167,2123,2093,1882,1913,1942,2312,2523,2044,2125,2255,2527,2921,2963,2852,2444,2444,2365,2311,2238,2537,2535,2420,1790,1965,2137,1893,1647,1809,2189,1687,2119,1776,1589,1406,975,1129,806,1015,1026,1007,654,690,638,757,695,756,174,480,312,84,0,603,561,375,541,398,389,310,303,215,261,1014,1070,1195,1787,2037,2181,2329,1935,2400,2610,2672,2814,3012,2252,2580,2512,,2728,2664,2476,2970,2880,2404,2659,2454,2382,2145,2164,2044,2163],
  [3005,2961,3164,2542,2195,1428,2152,3452,3020,3148,3236,3376,826,2523,2806,2338,1957,1629,2515,2435,2597,2570,3019,2854,2137,2000,1185,862,530,1672,376,1279,1810,2918,2586,2939,3043,3102,2609,2060,2816,3300,3342,2912,3305,3408,3561,3276,3168,3279,3503,3584,2070,2416,1492,2004,1552,1306,2211,2342,2299,2269,2057,2088,2118,2488,2699,2220,2301,2431,2776,3166,3208,3097,2758,2900,2821,2767,2693,2993,2991,2876,2294,2175,2355,2112,1760,1984,2442,1869,2374,1951,2192,1925,1366,1540,1119,1191,1202,1183,1257,1090,814,1360,870,932,426,618,463,576,603,0,555,611,589,746,799,834,869,818,864,1617,1673,1798,2389,2640,2783,2931,2538,3014,3213,3275,3417,3615,2855,3183,3115,,2903,2840,2652,3145,3055,2579,2835,2629,2558,2320,2340,2220,2338],
  [2963,2919,3187,2565,2218,1451,2175,3410,2979,3107,3212,3334,849,2546,2828,2360,1980,1652,2538,2457,2620,2593,3041,2876,2160,2022,1144,885,489,1631,292,1302,1832,2941,2608,2961,3066,3125,2567,2018,2775,3259,3301,2871,3263,3366,3519,3234,3127,3238,3461,3543,1986,2439,1515,2026,1574,1329,2234,2365,2321,2292,2080,2111,2141,2510,2721,2243,2324,2454,2798,3189,3230,3120,2780,2922,2843,2789,2716,3016,3013,2898,2317,2198,2377,2135,1782,2007,2465,1892,2397,1974,2150,1967,1389,1562,1142,1214,1224,1206,1215,1113,836,1318,893,954,407,266,496,534,561,555,0,527,462,663,715,751,786,776,822,1575,1631,1757,2348,2598,2742,2890,2496,2961,3171,3234,3375,3573,2813,3141,3074,,2926,2863,2675,3168,3078,2602,2857,2652,2581,2343,2362,2242,2361],
  [2775,2731,3081,2529,2182,1415,2139,3222,2790,2919,3024,3146,812,2510,2792,2324,1943,1615,2501,2421,2584,2557,3005,2840,2123,1986,955,848,372,1442,234,1266,1796,2835,2503,2856,3030,3089,2379,1830,2586,3071,3112,2682,3075,3178,3331,3046,2939,3050,3273,3355,1461,2402,1479,1990,1538,1292,2198,2329,2285,2255,2044,2075,2104,2474,2685,2206,2287,2417,2762,3153,3194,3083,2744,2817,2738,2684,2611,2910,2908,2793,2163,2161,2341,2098,1746,1971,2428,1855,2360,1938,1962,1779,1348,1502,1078,1177,1188,1169,1027,1063,800,1130,857,918,336,234,474,422,375,610,527,0,143,138,190,499,534,594,642,1387,1443,1568,2160,2410,2553,2702,2308,2773,2983,3045,3187,3385,2625,2953,2885,,2890,2826,2638,3132,3042,2566,2821,2616,2544,2307,2326,2206,2325],
  [2901,2857,3200,2578,2231,1464,2188,3348,2916,3044,3150,3272,862,2559,2841,2373,1993,1665,2551,2470,2633,2606,3054,2889,2173,2035,1081,898,468,1568,213,1315,1845,2954,2621,2974,3079,3138,2505,1956,2712,3197,3238,2808,3201,3304,3457,3172,3065,3175,3399,3481,1604,2452,1528,2039,1587,1341,2247,2378,2334,2305,2093,2124,2154,2523,2734,2256,2337,2467,2811,3202,3243,3133,2793,2935,2856,2802,2729,3028,3026,2911,2289,2211,2390,2148,1795,2020,2477,1905,2409,1987,2088,1904,1395,1575,1148,1227,1237,1219,1153,1119,849,1256,906,967,406,140,509,514,541,589,462,143,0,281,333,625,660,720,768,1513,1569,1694,2286,2536,2679,2828,2434,2899,3109,3171,3313,3511,2751,3079,3011,,2939,2876,2688,3181,3091,2615,2870,2665,2594,2356,2375,2255,2374],
  [2716,2673,3023,2664,2317,1550,2274,3164,2732,2860,2965,3088,947,2645,2927,2459,2078,1750,2636,2556,2719,2692,3140,2975,2258,2121,897,983,464,1384,369,1337,1931,2777,2445,2798,3165,3172,2321,1772,2528,3012,3054,2624,3016,3120,3273,2988,2880,2991,3214,3296,1324,2491,1614,2125,1673,1427,2333,2464,2420,2390,2179,2210,2239,2609,2820,2341,2422,2552,2841,3236,3277,3166,2759,2759,2680,2626,2552,2852,2850,2735,2105,2296,2452,2208,1881,2106,2504,2002,2433,2073,1904,1720,1290,1444,1120,1312,1323,1304,969,1005,935,1071,992,1053,471,369,609,436,398,745,662,137,281,0,53,405,440,536,584,1329,1384,1510,2101,2352,2495,2643,2250,2715,2925,2987,3129,3326,2567,2894,2827,,3025,2961,2773,3267,3177,2701,2956,2751,2679,2442,2461,2341,2460],
  [2707,2664,3014,2716,2369,1531,2326,3155,2723,2851,2956,3079,1000,2697,2979,2511,2130,1802,2688,2608,2771,2744,3192,3027,2310,2173,888,1035,455,1375,421,1328,1917,2768,2436,2789,3217,3163,2312,1763,2519,3003,3045,2615,3008,3111,3264,2979,2871,2982,3206,3287,1339,2482,1666,2177,1648,1479,2385,2516,2472,2442,2231,2262,2291,2661,2872,2393,2475,2604,2832,3227,3268,3157,2750,2750,2671,2617,2544,2843,2841,2726,2096,2271,2443,2199,1953,2158,2495,1993,2424,2125,1895,1711,1281,1435,1111,1365,1375,1356,960,996,987,1063,1044,1105,523,421,661,427,389,797,714,189,333,52,0,389,455,527,575,1320,1376,1501,2092,2343,2486,2634,2241,2706,2916,2978,3120,3317,2558,2886,2818,,3077,3013,2825,3319,3229,2753,3008,2803,2732,2494,2513,2393,2512],
  [2527,2484,2834,2480,2176,1351,2174,2975,2543,2671,2776,2899,950,2504,2787,2318,1938,1642,2528,2448,2610,2583,3031,2867,2159,2059,708,986,374,1195,517,1148,1737,2588,2256,2609,3024,2983,2132,1583,2339,2823,2865,2435,2828,2931,3084,2799,2691,2802,3026,3107,1440,2302,1617,1998,1468,1430,2233,2364,2388,2359,2106,2148,2131,2508,2636,2158,2239,2368,2652,3047,3088,2977,2570,2570,2491,2437,2364,2663,2661,2546,1916,2091,2263,2019,1773,1928,2315,1813,2244,1866,1715,1531,1101,1255,931,1175,1112,1189,780,816,938,883,995,1056,474,600,612,347,309,834,750,499,625,405,388,0,29,319,367,1140,1196,1321,1912,2163,2306,2454,2061,2526,2736,2798,2940,3138,2378,2706,2638,,2916,2853,2665,3158,3068,2592,2847,2642,2571,2333,2353,2233,2351],
  [2511,2467,2818,2463,2159,1334,2157,2958,2526,2655,2760,2882,966,2488,2770,2302,1921,1625,2511,2431,2594,2567,3015,2850,2142,2043,692,1002,390,1178,552,1131,1720,2571,2239,2592,3008,2966,2115,1566,2323,2807,2849,2418,2811,2914,3067,2782,2675,2786,3009,3091,1427,2285,1539,1982,1451,1363,2216,2347,2372,2342,2090,2131,2114,2491,2620,2141,2222,2352,2636,3030,3072,2961,2553,2553,2474,2420,2347,2646,2644,2529,1899,2075,2246,2002,1756,1911,2298,1796,2228,1849,1698,1515,1084,1238,915,1158,1096,1172,763,799,954,866,1010,1071,490,635,628,341,303,869,786,534,661,440,454,29,0,302,351,1123,1179,1304,1896,2146,2290,2438,2044,2509,2719,2782,2923,3121,2361,2689,2622,,2900,2836,2648,3142,3052,2576,2831,2626,2554,2317,2336,2216,2335],
  [2242,2198,2548,2194,1890,1065,1888,2689,2257,2386,2491,2613,657,2218,2501,2033,1652,1356,2242,2162,2325,2298,2746,2581,1873,1774,422,704,295,909,543,862,1451,2302,1970,2323,2739,2697,1846,1297,2053,2538,2580,2149,2542,2645,2798,2513,2406,2517,2740,2822,1857,2016,1270,1712,1182,1094,1947,2078,2102,2073,1821,1862,1845,2222,2350,1872,1953,2083,2366,2761,2803,2692,2284,2284,2205,2151,2078,2377,2375,2260,1630,1805,1977,1733,1487,1642,2029,1527,1958,1580,1429,1246,815,969,646,889,827,903,494,530,656,597,712,773,389,695,527,223,215,818,776,594,721,536,527,319,302,0,49,854,910,1035,1627,1877,2020,2169,1775,2240,2450,2512,2654,2852,2092,2420,2352,,2630,2567,2379,2872,2783,2306,2562,2356,2285,2048,2067,1947,2066],
  [2224,2180,2531,2176,1873,1048,1870,2671,2240,2368,2473,2595,683,2201,2483,2015,1634,1338,2224,2144,2307,2280,2728,2563,1855,1756,405,730,341,891,588,844,1433,2284,1952,2305,2721,2679,1828,1279,2036,2520,2562,2132,2524,2627,2780,2495,2388,2499,2722,2804,1905,1998,1252,1695,1164,1076,1929,2060,2085,2055,1803,1844,1827,2204,2333,1854,1935,2065,2349,2743,2785,2674,2267,2266,2187,2133,2060,2359,2357,2242,1612,1788,1959,1715,1469,1625,2011,1509,1941,1562,1411,1228,797,951,628,871,809,885,476,513,682,579,739,800,434,740,573,269,260,863,822,642,768,583,574,366,350,49,0,836,892,1018,1609,1859,2003,2151,1757,2222,2432,2495,2636,2834,2074,2402,2335,,2613,2549,2361,2855,2765,2289,2544,2339,2267,2030,2049,1929,2048],
  [1389,1345,1682,1708,1708,883,1705,1836,1404,1533,1638,1760,988,1905,2187,1755,1469,1173,2059,1979,2142,2115,2563,2398,1690,1591,440,1042,1096,62,1344,653,1086,1612,1280,1590,2027,2007,993,444,1200,1685,1726,1296,1689,1792,1945,1660,1553,1663,1887,1969,2652,1326,1088,1530,999,992,1764,1896,1920,1890,1638,1679,1663,2039,1806,1470,1571,1653,1677,2071,2113,2002,1594,1594,1515,1461,1388,1559,1685,1570,940,1191,1287,1098,900,1301,1339,852,1269,1179,627,556,450,542,634,763,686,782,539,512,994,288,1050,1112,1190,1496,1147,1024,1016,1618,1577,1389,1515,1330,1321,1141,1125,856,837,0,67,182,774,1024,1167,1316,922,1387,1597,1659,1801,1999,1239,1567,1499,,2448,2385,2196,2690,2600,2124,2379,2174,2103,1865,1884,1764,1883],
  [1431,1387,1724,1750,1686,943,1766,1878,1446,1574,1680,1802,1048,1947,2229,1797,1530,1234,2120,2040,2202,2175,2623,2459,1751,1651,500,1103,1156,34,1404,714,1127,1654,1322,1632,2069,2049,1035,486,1242,1726,1768,1338,1731,1834,1987,1702,1595,1705,1929,2011,2712,1368,1148,1590,1060,1052,1825,1956,1980,1951,1698,1740,1723,2015,1848,1512,1612,1695,1718,2113,2155,2044,1636,1636,1557,1503,1430,1601,1727,1612,982,1233,1329,1140,942,1343,1381,894,1310,1220,669,598,511,612,694,823,747,842,599,572,1054,349,1111,1172,1250,1556,1207,1084,1076,1679,1638,1449,1575,1391,1382,1202,1185,916,898,67,0,95,816,1066,1209,1357,964,1429,1639,1701,1843,2041,1281,1609,1541,,2508,2445,2257,2750,2660,2184,2439,2234,2163,1925,1945,1825,1943],
  [1305,1262,1599,1756,1739,1063,1886,1753,1321,1449,1554,1677,1168,1952,2235,1803,1526,1354,2240,2160,2322,2295,2744,2579,1871,1772,620,1223,1276,60,1524,834,1153,1660,1328,1507,2074,2055,910,361,1117,1601,1643,1213,1605,1709,1862,1577,1469,1580,1803,1885,2832,1374,1268,1583,1180,1173,1945,2076,2100,2071,1818,1860,1843,2068,1854,1565,1618,1701,1724,2119,2160,2049,1642,1642,1488,1508,1435,1476,1627,1550,888,1239,1335,1146,967,1396,1387,947,1316,1274,546,603,631,719,814,943,867,962,719,692,1174,469,1231,1292,1370,1676,1327,1205,1196,1799,1758,1569,1696,1511,1502,1322,1305,1036,1018,182,95,0,690,941,1084,1232,839,1304,1514,1576,1718,1915,1156,1483,1416,,2628,2565,2377,2870,2780,2304,2560,2354,2283,2045,2065,1945,2064],
  [618,574,913,1496,1623,1421,1951,1052,620,761,867,976,1760,1752,2069,1602,1520,1495,2248,2089,2247,2220,2668,2577,1936,1819,1212,1814,1868,808,2116,1341,1220,991,800,864,1749,1691,275,343,416,913,943,512,905,1008,1161,889,782,892,1103,1185,3424,1109,1495,1577,1326,1625,2010,2142,2117,2088,1884,1907,1721,1850,1625,1511,1417,1422,1401,1755,1797,1686,1214,1091,845,958,885,833,984,907,571,1038,1053,945,1104,1390,1048,974,994,1279,469,741,1180,1192,1406,1450,1419,1482,1311,1284,1766,1060,1822,1884,1962,2268,1919,1796,1788,2390,2349,2161,2287,2102,2093,1913,1897,1628,1609,773,816,690,0,253,396,544,247,648,826,888,1017,1215,455,783,715,,2627,2563,2375,2795,2705,2229,2511,2353,2208,2043,1980,1890,1993],
  [457,367,706,1423,1529,1452,1952,951,592,607,659,875,2011,1674,1980,1510,1552,1526,2155,2081,2248,2221,2669,2484,1932,1850,1463,2065,2119,1059,2367,1579,1252,890,727,763,1659,1601,207,594,388,759,857,541,844,947,1094,712,604,685,1001,1117,3675,1035,1526,1608,1357,1657,1967,2206,2149,2119,1915,1938,1712,1758,1535,1417,1325,1348,1311,1665,1707,1596,1140,991,744,858,785,664,883,806,660,1057,980,976,1184,1421,975,1006,920,1311,708,939,1419,1431,1657,1668,1657,1677,1562,1535,2017,1312,2074,2135,2213,2519,2170,2047,2039,2642,2600,2412,2538,2354,2345,2165,2148,1879,1860,1024,1067,942,252,0,203,367,352,496,672,734,950,1147,459,722,648,,2533,2470,2282,2796,2706,2230,2506,2259,2209,1949,1981,1886,1988],
  [275,276,615,1577,1670,1608,2093,768,433,424,568,691,2154,1821,2048,1651,1708,1682,2296,2222,2389,2362,2810,2625,2073,2006,1606,2209,2262,1202,2510,1722,1407,938,835,766,1727,1669,361,737,223,576,674,381,690,781,910,529,422,547,818,934,3818,1176,1682,1764,1513,1812,2108,2347,2304,2275,2071,2094,1853,2031,1603,1558,1466,1489,1379,1733,1775,1664,1239,1059,792,926,853,624,931,855,837,1198,1121,1132,1340,1577,1116,1162,1061,1467,851,1105,1562,1574,1800,1835,1800,1843,1705,1678,2160,1455,2217,2278,2356,2662,2313,2191,2182,2785,2744,2555,2682,2497,2488,2308,2291,2022,2004,1167,1210,1085,395,203,0,185,513,405,489,551,766,964,342,556,465,,2674,2611,2423,2937,2847,2371,2647,2400,2350,2090,2122,2027,2129],
  [113,275,581,1601,1826,1717,2248,622,382,255,464,546,2301,1845,2072,1806,1816,1791,2451,2378,2545,2518,2966,2780,2229,2114,1753,2355,2409,1349,2657,1869,1516,962,903,760,1751,1694,470,884,267,407,528,371,535,666,755,358,251,431,672,779,3965,1336,1791,1936,1621,1921,2264,2502,2413,2384,2180,2203,2009,2055,1627,1714,1622,1564,1403,1758,1799,1688,1264,1083,816,950,877,590,956,879,939,1307,1281,1241,1449,1686,1213,1270,1169,1575,998,1218,1709,1724,1947,1948,1947,1956,1852,1825,2307,1602,2364,2425,2503,2809,2460,2337,2329,2932,2890,2702,2828,2644,2635,2455,2438,2169,2150,1314,1357,1232,542,366,183,0,631,429,319,382,611,809,398,482,296,,2830,2766,2578,3093,3003,2527,2803,2556,2505,2246,2278,2182,2284],
  [721,525,848,1273,1376,1175,1705,1190,804,874,807,1114,1788,1505,1788,1356,1274,1249,2002,1843,2001,1974,2422,2331,1690,1572,1377,1860,2033,955,2281,1269,974,850,577,723,1525,1467,150,491,600,1026,1096,696,1083,1186,1333,919,796,897,1241,1356,3589,885,1248,1331,1079,1379,1764,1895,1871,1842,1638,1661,1475,1604,1401,1265,1171,1199,1177,1532,1573,1462,990,898,704,764,691,692,843,766,325,792,830,699,874,1144,825,728,770,1033,381,593,1134,1099,1387,1323,1329,1331,1476,1444,1812,1208,1869,1930,2127,2433,2085,1961,1953,2556,2514,2326,2452,2267,2259,2079,2062,1793,1774,921,963,838,244,352,513,625,0,566,938,1001,1189,1387,638,961,887,,2380,2317,2129,2549,2459,1983,2265,2106,1962,1797,1734,1644,1746],
  [450,142,253,1224,1449,1601,1872,833,739,506,251,887,2289,1469,1695,1430,1576,1650,2075,2001,2168,2141,2589,2403,1852,1912,1839,2361,2495,1435,2743,1836,1401,586,527,359,1375,1317,411,970,577,658,870,713,876,1008,1097,549,404,406,896,1005,4051,960,1675,1559,1506,1806,1887,2126,2209,2180,1868,2047,1632,1679,1250,1337,1245,1188,1027,1381,1422,1311,887,706,440,573,500,214,579,502,826,1040,904,1003,1333,1459,836,1155,846,1380,947,1152,1692,1658,1946,1833,1899,1844,1938,1911,2313,1687,2370,2431,2589,2895,2586,2423,2415,3011,2976,2788,2914,2729,2720,2540,2524,2255,2236,1400,1443,1318,645,439,406,430,572,0,571,633,953,1151,694,824,638,,2453,2390,2202,2716,2626,2150,2426,2179,2129,1869,1901,1805,1908],
  [212,461,621,1744,1969,2031,2391,338,520,66,489,422,2636,1988,2215,1949,2096,2105,2594,2521,2688,2661,3109,2923,2372,2431,2088,2690,2744,1683,2991,2208,1831,1105,1046,903,1895,1837,784,1218,466,163,369,532,400,581,621,127,220,315,401,510,4299,1479,2105,2079,1936,2235,2407,2645,2729,2700,2387,2517,2152,2198,1770,1857,1765,1707,1547,1901,1942,1831,1407,1226,959,1093,1020,733,1099,1022,1253,1560,1424,1555,1763,1979,1356,1585,1366,1890,1320,1532,2073,2039,2281,2262,2268,2270,2187,2160,2642,1936,2698,2759,2837,3143,2794,2672,2663,3266,3225,3036,3163,2978,2969,2789,2772,2503,2485,1649,1691,1566,876,666,483,317,945,572,0,90,458,566,534,487,331,,2973,2909,2721,3236,3146,2670,2946,2699,2649,2389,2421,2325,2427],
  [274,523,617,1807,2031,2094,2454,254,536,130,485,337,2698,2051,2277,2012,2159,2168,2657,2583,2750,2723,3171,2986,2434,2494,2150,2752,2806,1746,3054,2271,1893,1168,1109,965,1957,1899,847,1281,528,109,349,595,397,578,561,128,317,311,315,424,4362,1542,2167,2141,1998,2298,2469,2708,2792,2762,2450,2580,2214,2261,1833,1919,1827,1770,1609,1963,2005,1894,1469,1289,1022,1155,1083,796,1161,1084,1316,1623,1487,1617,1826,2041,1418,1647,1429,1952,1383,1595,2135,2101,2344,2324,2330,2333,2249,2222,2704,1999,2761,2822,2900,3206,2857,2734,2726,3328,3287,3099,3225,3040,3031,2852,2835,2566,2547,1711,1754,1629,939,728,546,380,1008,635,90,0,372,480,597,436,346,,3035,2972,2784,3298,3208,2732,3008,2761,2711,2451,2483,2388,2490],
  [493,837,902,2121,2345,2302,2768,160,441,451,770,83,2765,2365,2592,2326,2473,2376,2971,2898,3064,3037,3486,3300,2748,2699,2217,2820,2873,1813,3121,2333,2101,1482,1423,1280,2271,2213,1055,1348,596,355,129,523,142,317,301,486,638,596,138,176,4429,1856,2375,2455,2206,2506,2784,3022,3106,3076,2764,2788,2528,2575,2147,2234,2141,2084,1923,2277,2319,2208,1783,1603,1336,1470,1397,1110,1475,1399,1501,1937,1801,1826,2049,2271,1732,1855,1743,2160,1462,1733,2173,2185,2411,2443,2411,2474,2316,2289,2771,2066,2828,2889,2967,3273,2924,2802,2793,3396,3355,3166,3293,3108,3099,2919,2902,2633,2615,1778,1821,1696,1006,937,771,605,1176,949,458,372,0,220,567,329,335,,3349,3286,3098,3612,3522,3046,3323,3075,3025,2766,2797,2702,2804],
  [694,947,988,2230,2455,2503,2878,216,681,554,856,275,2967,2474,2701,2435,2582,2577,3081,3007,3174,3147,3595,3409,2858,2901,2419,3021,3075,2015,3323,2535,2303,1591,1532,1389,2381,2323,1257,1550,797,489,346,747,321,354,78,572,741,682,160,56,4631,1966,2577,2565,2408,2708,2893,3131,3215,3186,2873,2990,2638,2684,2256,2343,2251,2194,2033,2387,2428,2317,1893,1712,1446,1579,1506,1219,1585,1508,1702,2046,1910,2027,2251,2473,1842,2057,1852,2362,1664,1935,2375,2387,2613,2645,2613,2676,2518,2491,2973,2268,3030,3091,3169,3475,3126,3003,2995,3598,3556,3368,3494,3310,3301,3121,3104,2835,2816,1980,2023,1898,1208,1139,972,807,1378,1058,561,476,218,0,790,480,537,,3459,3396,3208,3722,3632,3156,3432,3185,3135,2875,2907,2811,2913],
  [327,564,903,1865,1978,1816,2346,693,166,471,793,616,2213,2109,2336,1959,1915,1890,2604,2531,2698,2671,3119,2933,2331,2213,1665,2267,2321,1261,2568,1781,1615,1226,1143,1054,2015,1957,627,796,135,571,514,58,453,557,696,582,565,730,743,720,3877,1484,1889,1972,1720,2020,2417,2536,2512,2483,2279,2302,2161,2319,1891,1867,1774,1798,1667,2021,2063,1952,1527,1347,1080,1214,1141,912,1219,1143,966,1433,1429,1340,1515,1785,1424,1369,1369,1674,909,1181,1620,1632,1859,1890,1859,1922,1764,1737,2219,1513,2275,2337,2415,2721,2372,2249,2240,2843,2802,2614,2740,2555,2546,2366,2350,2081,2062,1226,1269,1143,454,501,342,360,642,693,536,598,571,750,0,332,356,,2982,2919,2731,3245,3156,2679,2956,2708,2658,2399,2430,2335,2437],
  [372,717,980,2000,2225,2133,2647,431,183,417,863,338,2553,2244,2471,2205,2232,2207,2850,2777,2944,2917,3365,3179,2628,2530,2005,2607,2661,1600,2908,2121,1932,1361,1302,1159,2150,2093,886,1135,383,348,284,288,168,244,419,534,614,721,468,434,4216,1735,2206,2335,2037,2337,2663,2901,2829,2799,2596,2619,2408,2454,2026,2113,2020,1963,1802,2157,2198,2087,1663,1482,1215,1349,1276,989,1354,1278,1288,1723,1680,1657,1836,2102,1612,1686,1585,1991,1249,1521,1960,1972,2198,2230,2199,2262,2104,2077,2559,1853,2615,2676,2754,3060,2711,2589,2580,3183,3142,2953,3080,2895,2886,2706,2690,2420,2402,1566,1608,1483,793,724,558,484,963,828,490,432,331,473,335,0,213,,3229,3165,2977,3492,3402,2926,3202,2955,2904,2645,2677,2581,2683],
  [182,527,790,1811,2035,2048,2458,374,255,258,673,297,2468,2055,2281,2016,2162,2122,2661,2587,2754,2727,3175,2990,2438,2446,1920,2523,2576,1516,2824,2036,1848,1172,1113,969,1961,1903,802,1051,298,252,266,298,263,395,484,374,425,561,424,508,4132,1546,2122,2145,1953,2253,2473,2712,2796,2766,2454,2534,2218,2265,1837,1923,1831,1774,1613,1967,2008,1898,1473,1292,1026,1159,1086,799,1165,1088,1203,1638,1491,1572,1752,2017,1422,1602,1432,1907,1165,1436,1876,1888,2114,2146,2114,2177,2019,1992,2474,1769,2531,2592,2670,2976,2627,2504,2496,3099,3058,2869,2995,2811,2802,2622,2605,2336,2318,1481,1524,1399,709,640,474,295,879,639,331,346,340,538,342,209,0,,3039,2976,2788,3302,3212,2736,3012,2765,2715,2455,2487,2391,2494],
  [,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],
  [2971,2664,2666,1527,1149,1691,931,3355,3219,3027,2784,3409,2302,1277,1392,1298,1164,1398,583,822,815,570,459,51,942,1176,2362,2375,2776,2596,2847,1935,1573,2198,2081,2394,1778,2046,2483,2676,3010,3179,3391,3168,3398,3529,3618,3070,2925,2939,3417,3526,4468,1612,1533,1107,1581,1722,917,1156,1239,1210,1078,1221,985,1062,1535,1305,1401,1488,1693,2006,1965,2041,1895,2050,2270,2084,2071,2476,2284,2265,2145,1711,1669,1839,1840,1281,1762,1742,1757,1415,2382,2094,2106,2063,2161,1904,1997,1914,2468,2249,2326,2461,2383,2444,2681,3110,2599,2821,2849,3024,3047,3009,3060,3145,3197,3015,2999,2730,2711,2541,2597,2722,2745,2680,2820,2951,2502,2574,3092,3154,3474,3672,3118,3345,3159,,0,149,375,585,648,850,937,499,624,765,725,809,761],
  [2956,2648,2651,1511,1134,1676,915,3339,3204,3012,2769,3393,2287,1261,1377,1283,1149,1383,568,807,853,545,512,98,927,1161,2347,2359,2761,2581,2832,1920,1558,2182,2066,2379,1763,2031,2468,2661,2995,3164,3376,3153,3382,3514,3603,3055,2910,2924,3402,3511,4453,1597,1518,1092,1565,1706,902,1140,1224,1195,1063,1205,970,1047,1519,1290,1386,1473,1678,1991,1950,2026,1880,2035,2255,2069,2056,2460,2269,2249,2130,1696,1654,1824,1825,1266,1747,1727,1741,1399,2367,2079,2090,2048,2146,1889,1982,1899,2453,2234,2311,2446,2368,2429,2666,3095,2584,2806,2833,3009,3032,2994,3045,3130,3182,3000,2984,2714,2696,2526,2581,2707,2730,2664,2805,2936,2487,2559,3077,3139,3459,3657,3102,3330,3144,,147,0,354,639,702,835,1209,424,599,749,710,794,745],
  [2600,2292,2295,1155,778,1320,559,2983,2848,2656,2413,3037,1931,905,1021,927,793,1027,212,451,497,199,651,237,571,805,1991,2003,2405,2225,2476,1564,1202,1826,1710,2023,1407,1675,2112,2305,2639,2808,3020,2797,3026,3158,3247,2699,2554,2568,3046,3155,4097,1241,1162,736,1209,1350,546,784,868,839,707,849,614,691,1163,934,1030,1117,1322,1635,1594,1670,1524,1679,1899,1713,1700,2104,1913,1893,1774,1340,1298,1468,1469,910,1391,1371,1385,1043,2011,1723,1734,1692,1790,1533,1626,1543,2097,1878,1955,2090,2012,2073,2310,2739,2228,2450,2477,2653,2676,2638,2689,2774,2826,2644,2628,2358,2340,2170,2225,2351,2374,2308,2449,2580,2131,2203,2721,2783,3103,3301,2746,2974,2788,,286,223,0,777,840,479,853,173,252,393,354,438,389],
  [3096,2789,2792,1666,1274,1800,1003,3480,3345,3152,2909,3534,2411,1511,1626,1416,1266,1507,941,781,548,777,127,543,1014,1245,2471,2484,2885,2705,2956,2044,1710,2391,2206,2519,2013,2281,2608,2778,3135,3304,3516,3293,3523,3654,3744,3196,3050,3064,3542,3652,4577,1737,1642,1209,1690,1831,990,1228,1312,1282,1151,1293,1070,1296,1769,1430,1527,1578,1927,2241,2199,2276,2021,2244,2396,2209,2196,2601,2478,2409,2248,1836,1795,1941,1927,1384,1887,1845,1882,1517,2485,2196,2215,2172,2270,2013,2106,2023,2577,2358,2435,2570,2492,2553,2790,3219,2708,2930,2958,3133,3156,3118,3169,3254,3306,3124,3108,2839,2820,2650,2706,2831,2770,2805,2946,3076,2527,2699,3217,3279,3600,3797,3243,3470,3285,,585,638,872,0,317,626,670,980,716,868,803,893,822],
  [3006,2699,2702,1577,1184,1710,913,3390,3255,3063,2819,3444,2321,1421,1537,1326,1177,1417,851,691,458,687,191,606,925,1155,2381,2394,2795,2615,2866,1954,1620,2302,2116,2429,1923,2191,2518,2689,3045,3215,3426,3203,3433,3564,3654,3106,2961,2974,3453,3562,4487,1647,1552,1120,1600,1741,900,1138,1222,1193,1061,1203,980,1207,1679,1340,1437,1488,1837,2151,2109,2186,1931,2154,2306,2120,2107,2511,2388,2320,2158,1747,1705,1851,1837,1294,1798,1755,1792,1427,2395,2106,2125,2082,2180,1923,2016,1933,2487,2268,2345,2480,2402,2463,2700,3129,2618,2841,2868,3043,3066,3028,3079,3164,3216,3035,3018,2749,2730,2560,2616,2741,2680,2715,2856,2986,2437,2609,3127,3189,3510,3708,3153,3380,3195,,648,701,935,317,0,536,580,890,627,778,713,804,732],
  [2530,2223,2226,1101,708,1234,437,2914,2779,2587,2343,2968,1846,945,1061,850,701,941,375,215,74,211,496,676,449,679,1905,1918,2319,2139,2390,1478,1144,1826,1640,1953,1447,1715,2042,2213,2569,2739,2950,2727,2957,3088,3178,2630,2485,2498,2977,3086,4011,1171,1076,644,1124,1265,424,662,746,717,585,727,504,731,1203,864,961,1012,1362,1675,1634,1710,1455,1678,1830,1644,1631,2035,1912,1844,1682,1271,1229,1375,1361,818,1322,1279,1316,951,1919,1630,1649,1606,1704,1447,1540,1457,2011,1792,1870,2004,1926,1987,2224,2653,2142,2365,2392,2567,2590,2553,2603,2688,2740,2559,2542,2273,2254,2084,2140,2265,2204,2239,2380,2510,1961,2133,2651,2713,3034,3232,2677,2904,2719,,726,662,474,622,532,0,481,414,151,302,237,328,256],
  [2819,2512,2515,1386,993,1497,643,3203,3068,2876,2632,3257,2109,1237,1381,1136,995,1204,750,425,189,594,543,1052,650,883,2168,2181,2582,2402,2653,1741,1444,2115,1929,2243,1768,2088,2331,2507,2859,3028,3239,3017,3246,3378,3467,2919,2774,2788,3266,3375,4274,1460,1339,938,1387,1528,584,830,914,884,789,895,799,1051,1495,1153,1250,1298,1643,2152,1954,2083,1744,1967,2119,1933,1920,2324,2201,2133,1976,1560,1518,1670,1624,1113,1611,1573,1605,1246,2213,1925,1912,1869,1967,1710,1804,1720,2274,2055,2133,2267,2189,2250,2487,2916,2405,2628,2655,2830,2853,2816,2866,2951,3003,2822,2805,2536,2517,2347,2403,2529,2499,2528,2669,2800,2256,2422,2940,3002,3323,3521,2966,3193,3008,,1101,1038,850,670,580,479,0,790,533,590,534,663,541],
  [2573,2266,2269,1129,752,1294,508,2957,2822,2630,2386,3011,1905,879,994,900,767,1001,197,388,434,118,772,358,519,750,1964,1977,2378,2199,2449,1537,1176,1800,1684,1997,1381,1649,2086,2279,2613,2782,2993,2771,3000,3132,3221,2673,2528,2542,3020,3129,4070,1215,1135,710,1183,1324,495,733,817,787,656,798,588,664,1137,907,1004,1091,1295,1609,1567,1644,1498,1653,1873,1687,1674,2078,1887,1867,1748,1314,1272,1441,1443,884,1365,1345,1359,1017,1985,1696,1708,1666,1764,1506,1600,1516,2071,1851,1929,2063,1985,2047,2284,2713,2202,2424,2451,2627,2649,2612,2662,2747,2799,2618,2601,2332,2314,2143,2199,2325,2348,2282,2423,2554,2105,2176,2694,2757,3077,3275,2720,2947,2762,,407,344,171,898,892,416,790,0,172,367,328,411,327],
  [2510,2203,2206,1081,688,1214,417,2894,2759,2567,2323,2948,1826,926,1041,831,681,921,255,195,170,65,591,442,429,659,1885,1898,2299,2120,2370,1458,1124,1806,1621,1934,1427,1695,2023,2193,2550,2719,2930,2708,2937,3069,3158,2610,2465,2479,2957,3066,3991,1152,1056,624,1104,1245,404,642,726,697,565,707,484,711,1184,844,941,992,1342,1655,1614,1690,1435,1658,1810,1624,1611,2015,1892,1824,1662,1251,1209,1355,1341,798,1302,1259,1296,931,1899,1611,1629,1586,1684,1427,1521,1437,1992,1772,1850,1984,1906,1968,2205,2634,2123,2345,2372,2548,2570,2533,2583,2668,2720,2539,2522,2253,2235,2064,2120,2246,2184,2219,2360,2491,1941,2113,2631,2694,3014,3212,2657,2885,2699,,491,428,245,718,628,152,533,172,0,283,218,308,236],
  [2263,1956,1959,835,442,986,255,2647,2512,2320,2076,2701,1597,641,794,556,457,693,254,170,323,296,744,593,233,471,1657,1670,2071,1891,2142,1230,866,1559,1373,1686,1180,1449,1775,1969,2303,2472,2683,2461,2690,2821,2911,2363,2218,2231,2710,2819,3763,904,828,400,876,1017,241,480,564,534,369,545,266,464,899,597,694,746,1095,1408,1367,1443,1188,1411,1563,1377,1364,1768,1645,1577,1438,1004,962,1131,1133,574,1055,1035,1049,707,1675,1386,1401,1358,1456,1199,1292,1209,1763,1544,1621,1756,1678,1739,1976,2405,1894,2116,2143,2319,2342,2304,2355,2440,2492,2310,2294,2025,2006,1836,1892,2017,2038,1972,2113,2243,1795,1866,2384,2446,2767,2965,2410,2637,2452,,642,579,391,871,781,305,593,368,284,0,70,81,104],
  [2296,1988,1991,866,473,975,208,2679,2544,2352,2109,2733,1586,717,861,616,466,682,228,114,270,243,691,553,219,450,1646,1659,2060,1880,2131,1219,909,1591,1406,1719,1247,1565,1808,1978,2335,2504,2715,2493,2722,2854,2943,2395,2250,2264,2742,2851,3752,937,817,409,865,1006,194,433,517,487,356,498,269,531,975,629,726,777,1122,1629,1434,1559,1220,1443,1595,1409,1396,1800,1678,1609,1447,1036,994,1141,1126,583,1087,1044,1081,716,1684,1396,1390,1347,1445,1188,1281,1198,1752,1533,1610,1745,1667,1728,1965,2394,1883,2105,2132,2308,2331,2293,2344,2429,2481,2299,2283,2014,1995,1825,1881,2006,1970,2004,2145,2276,1726,1898,2417,2479,2799,2997,2442,2670,2484,,603,540,351,818,728,252,537,329,231,69,0,93,48],
  [2200,1893,1896,795,402,885,176,2584,2449,2257,2013,2638,1497,648,839,544,376,592,299,202,360,333,781,637,157,371,1556,1569,1970,1790,2041,1129,819,1496,1310,1624,1224,1469,1712,1888,2240,2409,2620,2398,2627,2759,2848,2300,2155,2169,2647,2756,3662,841,727,319,775,916,187,426,510,480,269,491,180,508,906,534,631,706,1051,1533,1411,1464,1125,1348,1500,1314,1301,1705,1582,1514,1357,941,899,1051,1037,494,992,954,986,627,1594,1306,1300,1257,1355,1098,1192,1108,1662,1443,1521,1655,1577,1638,1875,2304,1793,2016,2043,2218,2241,2204,2254,2339,2391,2210,2193,1924,1905,1735,1791,1916,1880,1909,2050,2181,1637,1803,2321,2383,2704,2902,2347,2574,2389,,687,624,435,908,818,342,663,413,321,81,93,0,105],
  [2325,2018,2021,895,503,1003,171,2709,2573,2381,2138,2763,1615,746,890,645,478,710,271,122,284,257,705,589,218,448,1674,1687,2088,1909,2159,1247,921,1620,1435,1748,1277,1594,1837,1990,2364,2533,2745,2522,2752,2883,2973,2425,2279,2293,2771,2881,3780,966,845,421,893,1034,158,396,480,451,354,461,282,560,1004,659,756,807,1152,1658,1463,1589,1250,1473,1625,1438,1425,1830,1707,1638,1459,1065,1023,1153,1130,596,1116,1056,1111,729,1696,1408,1418,1375,1473,1216,1310,1226,1781,1561,1639,1773,1695,1757,1994,2423,1912,2134,2161,2337,2359,2322,2372,2457,2509,2328,2311,2042,2024,1853,1909,2035,1982,2034,2175,2305,1739,1928,2446,2508,2829,3026,2472,2699,2514,,638,575,387,832,742,266,545,327,245,99,43,105,0]
];
const ROAD_MIN = [
  [0,255,462,1183,1336,1372,1635,439,276,119,372,415,1800,1353,1505,1359,1421,1409,1753,1719,1865,1865,2192,2072,1612,1682,1374,1831,1842,1077,2017,1459,1227,727,673,596,1356,1234,459,743,197,243,371,250,341,465,514,203,188,331,476,588,3223,1001,1412,1418,1292,1499,1660,1922,2053,2019,1667,1793,1454,1491,1209,1322,1207,1217,1031,1276,1361,1275,938,808,606,704,651,453,715,657,808,1055,952,1057,1213,1345,892,1045,926,1262,835,990,1355,1365,1509,1513,1515,1524,1528,1426,1795,1266,1850,1926,1912,2202,1960,1814,1785,2268,2185,2065,2159,2021,2048,1901,1898,1679,1663,1041,1087,984,492,392,233,107,565,336,189,212,435,570,245,299,183,,2128,2068,1875,2344,2328,1894,2158,1888,1858,1613,1636,1572,1673],
  [256,0,284,963,1116,1223,1415,616,486,295,234,658,1722,1133,1285,1139,1201,1260,1533,1499,1645,1645,1972,1852,1392,1486,1310,1760,1778,1012,1952,1330,1078,507,453,388,1136,1014,311,679,330,419,614,446,584,708,757,347,225,299,661,778,3159,781,1264,1198,1144,1350,1440,1702,1833,1799,1448,1621,1234,1271,990,1102,987,997,811,1056,1141,1055,718,588,386,484,431,275,495,437,661,835,732,915,1065,1161,672,897,706,1093,703,842,1236,1217,1445,1365,1383,1376,1463,1361,1724,1202,1779,1855,1848,2138,1895,1750,1721,2204,2121,2001,2095,1957,1984,1836,1834,1614,1599,977,1023,920,428,308,213,226,417,116,365,388,677,813,418,542,426,,1908,1848,1656,2124,2108,1674,1939,1668,1638,1393,1416,1352,1453],
  [467,285,0,920,1126,1273,1424,728,728,506,142,813,1793,1089,1242,1118,1211,1310,1543,1509,1654,1655,1981,1861,1401,1496,1554,1831,2022,1275,2166,1436,1128,419,471,313,1093,971,529,941,594,630,825,701,795,920,968,431,396,271,776,893,3403,791,1313,1208,1193,1400,1449,1711,1843,1808,1457,1630,1244,1227,946,1112,997,997,768,1013,1097,1012,712,525,354,494,440,169,381,386,787,885,742,964,1114,1210,681,946,729,1142,917,958,1352,1333,1562,1438,1483,1448,1707,1587,1795,1464,1850,1926,2046,2371,2034,1994,1964,2369,2311,2245,2317,2201,2228,2080,2077,1858,1843,1239,1285,1182,691,571,477,444,631,221,544,562,836,943,681,754,637,,1918,1858,1665,2134,2118,1683,1948,1677,1648,1402,1425,1361,1462],
  [1186,965,922,0,289,804,671,1546,1429,1225,1052,1588,1318,182,381,202,458,656,688,727,873,857,1200,1045,648,743,1286,1356,1635,1285,1691,977,565,515,568,680,476,440,945,1262,1273,1349,1544,1389,1514,1638,1687,1277,1155,1181,1591,1708,3108,294,752,455,717,883,696,958,1090,1055,704,877,491,360,134,380,216,83,187,482,554,481,324,412,617,480,542,808,583,565,807,440,337,643,775,494,367,670,421,452,1041,860,1103,1078,1143,979,1023,989,1445,1208,1320,1366,1375,1451,1572,1896,1560,1679,1669,1894,1836,1815,1842,1905,1933,1785,1782,1563,1547,1251,1295,1297,1128,1078,1156,1163,965,899,1295,1318,1608,1743,1361,1472,1356,,1102,1041,849,1353,1337,902,1186,861,866,620,644,593,690],
  [1329,1108,1118,287,0,598,385,1690,1562,1368,1199,1732,1080,245,443,111,172,417,473,439,585,585,912,794,362,457,1081,1118,1397,1247,1453,771,458,780,683,933,669,723,1008,1264,1384,1492,1687,1510,1657,1782,1830,1421,1298,1327,1735,1851,2877,336,514,169,510,645,410,672,804,769,418,591,205,246,371,198,171,229,470,765,804,764,546,677,825,688,676,977,848,830,816,407,386,611,668,257,461,589,473,346,1050,835,898,897,937,764,818,774,1239,1003,1082,1160,1137,1213,1334,1658,1321,1441,1448,1656,1598,1577,1604,1674,1717,1580,1577,1357,1342,1213,1258,1269,1176,1141,1263,1306,999,1043,1439,1462,1751,1886,1466,1616,1500,,851,790,598,1064,1048,614,897,610,578,335,356,305,402],
  [1363,1217,1273,803,593,0,593,1768,1479,1447,1318,1760,530,838,1036,705,421,213,818,744,895,896,1222,1134,570,524,489,568,847,671,903,180,297,1045,825,1111,1262,1196,920,937,1305,1571,1715,1401,1685,1779,1858,1502,1403,1447,1813,1930,2311,717,151,461,88,182,648,886,948,914,558,635,520,835,929,650,628,725,968,1238,1323,1237,961,1040,1008,937,887,1134,1100,1047,680,540,689,553,333,420,751,346,735,370,758,534,306,305,346,182,226,192,648,411,532,569,587,663,783,1108,771,891,872,1106,1048,1027,1054,1108,1136,988,985,766,750,627,680,755,1047,1069,1200,1274,869,1158,1517,1541,1779,1915,1348,1595,1528,,1191,1130,938,1375,1359,924,1163,950,889,680,673,610,698],
  [1622,1401,1411,667,382,584,0,1983,1855,1661,1492,2025,1061,589,726,493,310,403,353,263,413,414,741,664,23,247,1067,1099,1378,1249,1434,757,573,1073,976,1226,1031,1062,1296,1405,1677,1785,1980,1777,1950,2075,2123,1714,1591,1620,2028,2144,2858,629,495,275,507,626,66,311,441,406,149,359,196,487,753,489,501,603,833,1104,1167,1103,839,970,1118,981,969,1270,1141,1123,1056,700,679,859,743,431,754,730,766,520,1199,975,884,883,923,752,804,762,1225,989,1063,1146,1118,1194,1314,1639,1302,1421,1428,1636,1579,1558,1585,1655,1698,1566,1563,1343,1328,1204,1257,1332,1423,1434,1556,1599,1245,1335,1732,1755,2044,2179,1724,1909,1793,,720,660,467,893,877,443,607,477,407,215,191,164,206],
  [443,616,736,1544,1697,1776,1996,0,484,327,617,140,2142,1714,1866,1719,1782,1813,2114,2080,2225,2226,2553,2433,1972,2067,1717,2174,2185,1419,2359,1801,1631,1088,1034,957,1717,1595,863,1086,540,300,289,535,295,464,295,366,475,470,54,171,3566,1362,1816,1779,1696,1903,2021,2283,2414,2379,2028,2197,1815,1851,1570,1683,1568,1578,1392,1637,1721,1636,1299,1168,967,1065,1011,814,1076,1017,1209,1416,1313,1461,1617,1742,1252,1449,1287,1666,1177,1357,1698,1709,1851,1876,1858,1897,1870,1768,2138,1609,2193,2269,2255,2545,2302,2157,2127,2610,2528,2408,2502,2364,2391,2243,2240,2021,2006,1384,1430,1327,834,785,654,536,951,697,347,266,158,223,562,425,338,,2489,2429,2236,2705,2689,2255,2519,2248,2219,1974,1997,1933,2034],
  [275,496,726,1438,1561,1491,1860,477,0,376,636,453,1785,1607,1760,1584,1589,1528,1979,1944,2090,2090,2417,2297,1837,1802,1359,1816,1827,1062,2001,1444,1346,982,924,860,1611,1488,591,728,196,375,379,95,281,346,461,460,452,595,514,547,3208,1230,1532,1628,1412,1618,1885,2147,2227,2192,1841,1913,1680,1745,1464,1547,1433,1472,1285,1531,1615,1529,1192,1062,861,959,905,717,970,911,872,1197,1178,1176,1300,1465,1141,1164,1117,1381,819,999,1340,1351,1494,1518,1500,1539,1512,1410,1780,1251,1835,1911,1897,2187,1944,1799,1770,2253,2170,2050,2144,2006,2033,1886,1883,1663,1648,1026,1072,969,477,465,342,332,614,591,446,464,417,518,136,151,203,,2354,2293,2101,2570,2554,2119,2384,2113,2084,1838,1861,1797,1898],
  [121,294,501,1223,1375,1454,1674,327,377,0,401,377,1914,1392,1544,1398,1460,1491,1793,1758,1904,1904,2231,2111,1651,1746,1488,1946,1957,1191,2131,1560,1309,766,713,636,1395,1273,541,858,312,130,349,364,347,501,520,89,151,253,372,489,3338,1040,1495,1457,1375,1581,1699,1961,2092,2058,1707,1876,1493,1530,1249,1361,1246,1257,1070,1316,1400,1314,977,847,645,743,690,493,755,696,891,1094,992,1139,1295,1420,931,1127,965,1344,933,1072,1466,1448,1623,1595,1613,1606,1642,1540,1910,1381,1965,2041,2027,2317,2074,1929,1899,2382,2300,2180,2274,2135,2163,2015,2012,1793,1777,1156,1201,1099,606,504,344,216,647,375,73,99,425,537,359,346,233,,2168,2107,1915,2383,2368,1933,2198,1927,1897,1652,1675,1611,1712],
  [376,233,139,1054,1207,1317,1506,607,636,397,0,692,1838,1223,1376,1229,1292,1354,1624,1590,1735,1736,2063,1943,1482,1577,1521,1875,1990,1224,2164,1481,1172,553,547,399,1227,1104,519,891,522,525,732,610,703,828,876,310,275,149,655,771,3371,872,1358,1289,1237,1444,1531,1793,1924,1889,1538,1711,1325,1361,1080,1193,1078,1088,901,1147,1231,1145,809,658,435,575,521,256,515,486,802,929,823,1009,1158,1255,762,990,800,1187,910,1002,1396,1378,1607,1482,1527,1492,1675,1573,1839,1414,1894,1970,2060,2350,2079,1962,1932,2413,2333,2213,2307,2168,2196,2048,2045,1826,1810,1189,1234,1132,639,519,425,353,625,190,422,441,715,822,605,662,546,,1999,1939,1746,2215,2199,1765,2029,1758,1729,1484,1507,1443,1544],
  [419,660,825,1588,1741,1770,2040,140,451,377,706,0,2109,1757,1910,1763,1826,1807,2158,2124,2269,2270,2597,2477,2016,2081,1683,2140,2152,1386,2326,1768,1625,1132,1078,1001,1761,1639,857,1052,506,299,151,501,214,385,363,454,525,558,167,253,3533,1406,1811,1823,1690,1897,2065,2327,2458,2423,2072,2191,1859,1895,1614,1727,1612,1622,1436,1681,1765,1680,1343,1212,1011,1109,1055,858,1120,1061,1179,1460,1357,1455,1607,1743,1296,1443,1331,1660,1144,1324,1664,1675,1818,1843,1824,1864,1837,1735,2104,1575,2159,2235,2222,2511,2269,2123,2094,2577,2494,2374,2468,2330,2357,2210,2207,1988,1972,1350,1396,1293,801,754,623,506,920,741,425,343,92,291,528,341,304,,2533,2473,2280,2749,2733,2299,2563,2292,2263,2018,2041,1977,2078],
  [1777,1727,1790,1313,1075,525,1064,2130,1768,1894,1836,2106,0,1319,1517,1186,903,661,1296,1223,1373,1374,1701,1613,1041,963,496,84,421,789,478,442,814,1562,1342,1628,1744,1706,1436,1065,1594,2018,2048,1690,1998,2080,2179,1971,1873,1964,2167,2254,1902,1239,564,936,611,434,1119,1357,1388,1354,1013,1074,999,1310,1439,1160,1138,1235,1478,1748,1833,1747,1483,1557,1525,1454,1405,1651,1617,1564,1184,1063,1206,1071,851,911,1268,863,1252,884,1117,893,546,635,399,358,378,357,646,385,48,602,72,179,358,683,346,465,472,680,622,602,628,698,741,693,712,520,528,744,797,872,1294,1479,1593,1702,1322,1675,1964,1987,2100,2236,1636,1896,1841,,1669,1609,1416,1853,1837,1403,1642,1428,1367,1158,1151,1089,1176],
  [1354,1133,1091,181,246,844,606,1715,1598,1394,1221,1757,1326,0,210,153,417,663,514,606,738,684,1065,872,583,702,1326,1364,1643,1415,1699,1017,643,684,747,849,456,569,1123,1392,1442,1518,1713,1557,1682,1807,1855,1446,1323,1349,1760,1876,3123,459,760,414,755,891,628,890,1021,987,663,836,448,189,204,411,258,227,324,612,592,610,492,581,785,649,711,976,752,734,937,528,509,732,853,500,545,758,596,530,1171,991,1143,1142,1183,1010,1063,1020,1485,1248,1328,1406,1383,1459,1579,1904,1567,1686,1693,1901,1844,1823,1850,1920,1962,1825,1822,1603,1587,1381,1425,1428,1297,1256,1325,1332,1120,1068,1464,1487,1776,1912,1529,1641,1525,,928,868,675,1218,1202,767,1064,687,731,480,523,475,568],
  [1509,1288,1246,380,444,1041,740,1870,1753,1548,1375,1912,1523,207,0,351,614,860,587,710,811,757,1138,944,717,838,1524,1561,1840,1612,1896,1214,840,839,912,1004,587,724,1305,1590,1597,1673,1867,1712,1837,1962,2010,1601,1478,1504,1915,2031,3320,656,957,612,952,1088,762,1024,1155,1121,799,973,582,240,402,608,455,424,479,762,722,765,647,736,940,804,866,1131,907,889,1134,725,706,929,1050,697,744,955,793,727,1368,1188,1340,1340,1380,1207,1261,1217,1682,1445,1525,1603,1580,1656,1776,2101,1764,1884,1891,2099,2041,2020,2047,2117,2160,2022,2020,1800,1785,1578,1622,1625,1490,1432,1480,1487,1317,1223,1619,1642,1931,2067,1684,1796,1680,,1001,941,748,1290,1274,840,1168,760,804,577,628,609,675],
  [1361,1140,1121,202,112,709,496,1722,1595,1400,1231,1764,1191,155,352,0,282,528,525,550,696,694,1023,882,473,567,1192,1229,1508,1325,1564,882,553,714,715,878,585,638,1041,1302,1417,1524,1719,1543,1689,1814,1862,1453,1330,1360,1767,1883,2988,369,625,280,620,756,521,783,914,880,529,702,315,195,287,293,168,154,385,681,720,679,505,610,815,678,708,1006,782,764,847,438,419,642,763,365,493,668,506,440,1081,901,1008,1008,1048,875,929,885,1350,1113,1193,1271,1248,1324,1444,1769,1432,1552,1559,1767,1709,1688,1715,1785,1828,1690,1688,1468,1453,1291,1335,1338,1207,1174,1296,1338,1030,1075,1471,1494,1783,1919,1499,1648,1532,,939,879,686,1175,1159,725,1008,698,689,429,467,416,512],
  [1414,1193,1203,458,172,428,321,1774,1571,1453,1283,1817,910,417,615,284,0,246,463,418,565,565,892,781,298,319,910,947,1226,1092,1283,601,324,865,768,1017,842,854,1011,1130,1397,1577,1772,1493,1742,1867,1915,1505,1383,1412,1819,1936,2707,421,343,42,339,475,359,621,717,682,306,432,151,415,544,281,292,395,625,896,977,894,631,761,910,772,760,1061,933,915,772,464,471,558,504,122,546,455,558,211,924,700,727,726,766,594,647,604,1069,832,911,990,967,1042,1163,1488,1151,1270,1277,1485,1427,1407,1433,1503,1546,1409,1406,1187,1171,1048,1101,1134,1138,1160,1291,1365,961,1127,1523,1547,1836,1971,1439,1686,1584,,838,778,585,1045,1029,594,857,597,559,322,336,271,372],
  [1399,1253,1309,655,417,212,409,1805,1515,1483,1355,1796,666,662,860,529,245,0,639,565,716,716,1043,955,386,321,695,704,983,878,1039,386,233,1034,856,1140,1086,1048,956,1054,1342,1607,1752,1438,1721,1815,1895,1538,1439,1483,1850,1966,2463,592,100,279,146,231,463,702,746,711,370,431,341,653,781,502,481,577,820,1091,1175,1089,826,956,1037,918,906,1170,1089,1060,716,445,629,519,392,253,691,390,675,226,848,624,512,511,533,351,420,361,854,617,668,775,723,799,919,1244,907,1026,1033,1241,1184,1163,1190,1260,1303,1194,1191,972,957,833,886,961,1083,1105,1236,1310,906,1194,1553,1577,1815,1951,1384,1631,1564,,1011,951,758,1196,1180,745,984,771,710,501,494,431,518],
  [1746,1525,1535,686,471,819,356,2106,1979,1785,1615,2149,1302,511,588,521,465,639,0,257,321,210,649,388,343,566,1301,1340,1619,1483,1675,992,784,1148,1100,1313,896,1033,1425,1590,1801,1909,2104,1927,2074,2199,2247,1837,1715,1744,2151,2268,3099,753,736,426,741,867,343,605,736,701,470,654,346,353,709,613,624,663,788,1071,1031,1074,957,1045,1242,1104,1092,1393,1216,1198,1233,823,803,1019,964,583,878,915,890,672,1384,1160,1118,1117,1158,986,1038,996,1460,1223,1304,1381,1359,1435,1555,1880,1543,1662,1669,1877,1820,1799,1826,1896,1939,1800,1797,1578,1562,1439,1492,1567,1593,1558,1680,1723,1415,1459,1855,1879,2168,2303,1883,2032,1916,,445,384,192,801,785,351,685,214,286,186,171,224,227],
  [1705,1484,1494,718,431,747,262,2066,1938,1744,1575,2108,1230,598,708,543,416,567,255,0,244,287,571,548,256,480,1229,1268,1547,1411,1603,920,732,1156,1059,1309,1015,1145,1384,1541,1760,1868,2063,1886,2033,2158,2206,1797,1674,1703,2111,2227,3027,712,664,376,669,795,249,511,642,608,382,560,281,473,796,572,584,660,901,1187,1151,1186,922,1053,1201,1064,1052,1353,1224,1206,1183,783,762,970,905,533,837,866,849,623,1335,1111,1046,1045,1086,914,966,924,1388,1151,1232,1309,1287,1363,1483,1808,1471,1590,1597,1805,1748,1727,1754,1824,1867,1728,1725,1506,1490,1367,1420,1495,1549,1517,1639,1682,1372,1419,1815,1838,2127,2262,1842,1992,1876,,605,545,352,723,707,273,463,351,237,134,93,159,106],
  [1862,1641,1651,874,588,903,419,2222,2095,1901,1731,2265,1387,743,820,699,572,723,317,246,0,291,328,607,413,637,1386,1424,1703,1568,1760,1077,889,1313,1216,1465,1128,1266,1540,1698,1917,2025,2220,2043,2190,2315,2363,1953,1831,1860,2267,2384,3184,869,820,533,826,952,406,668,799,764,539,717,438,585,941,729,740,817,1021,1303,1263,1307,1079,1209,1358,1220,1208,1509,1381,1363,1340,939,919,1126,1061,690,994,1023,1006,779,1492,1268,1203,1202,1242,1071,1123,1081,1544,1308,1388,1466,1443,1519,1640,1965,1628,1747,1754,1962,1904,1884,1910,1980,2023,1885,1882,1663,1647,1524,1576,1652,1706,1674,1796,1839,1529,1575,1971,1995,2284,2419,1999,2148,2032,,663,603,410,480,464,118,452,409,203,288,243,316,262],
  [1868,1647,1656,853,594,910,425,2228,2101,1907,1737,2270,1393,678,755,687,578,730,206,294,288,0,615,393,419,643,1392,1431,1710,1574,1766,1083,894,1315,1221,1471,1063,1200,1546,1703,1923,2031,2226,2048,2195,2320,2368,1959,1836,1866,2273,2389,3190,875,827,539,832,958,412,674,805,771,545,724,444,520,875,734,746,822,955,1238,1198,1241,1085,1211,1363,1226,1214,1515,1383,1365,1346,945,924,1132,1067,696,1000,1028,1011,785,1497,1273,1209,1208,1249,1077,1129,1087,1551,1314,1395,1472,1450,1526,1646,1971,1634,1753,1760,1968,1911,1890,1917,1987,2030,1891,1888,1669,1653,1530,1583,1658,1712,1679,1801,1845,1534,1581,1977,2000,2289,2425,2005,2154,2038,,449,389,207,768,752,317,664,157,104,293,248,322,269],
  [2189,1968,1978,1201,915,1230,746,2549,2422,2228,2058,2591,1714,1070,1147,1026,899,1050,644,573,327,617,0,337,739,964,1713,1751,2030,1895,2086,1403,1216,1640,1542,1792,1455,1592,1867,2024,2244,2352,2547,2370,2517,2641,2690,2280,2158,2187,2594,2711,3510,1196,1147,860,1153,1278,733,995,1126,1091,866,1044,765,912,1268,1056,1067,1143,1347,1630,1590,1633,1406,1536,1684,1547,1535,1836,1707,1690,1667,1266,1246,1453,1388,1017,1321,1350,1333,1106,1819,1595,1530,1529,1569,1398,1450,1408,1871,1635,1715,1792,1770,1846,1967,2291,1955,2074,2081,2289,2231,2210,2237,2307,2350,2211,2209,1989,1974,1850,1903,1978,2033,2001,2123,2166,1856,1902,2298,2321,2611,2746,2326,2475,2359,,387,407,600,154,236,445,728,736,530,615,570,643,589],
  [2138,1917,1926,1116,866,1208,737,2498,2371,2177,2007,2540,1691,941,1018,951,856,1028,447,632,617,467,336,0,731,955,1690,1729,2008,1872,2064,1381,1176,1578,1491,1741,1326,1464,1816,1982,2193,2301,2496,2318,2465,2590,2638,2229,2106,2136,2543,2659,3488,1145,1125,817,1130,1256,724,986,1117,1083,857,1036,735,783,1139,1004,1016,1093,1219,1501,1461,1505,1355,1475,1633,1496,1484,1785,1646,1629,1624,1215,1194,1411,1356,974,1270,1307,1281,1063,1776,1552,1507,1506,1547,1375,1427,1385,1849,1612,1693,1770,1748,1824,1944,2269,1932,2051,2059,2266,2209,2188,2215,2285,2328,2189,2186,1967,1951,1828,1881,1956,1984,1949,2071,2115,1807,1851,2247,2270,2559,2695,2274,2424,2308,,61,75,265,489,570,712,1017,445,543,575,550,613,602],
  [1601,1380,1389,645,360,565,27,1961,1834,1640,1470,2003,1042,567,704,471,288,384,340,255,405,406,733,656,0,228,1048,1080,1359,1230,1415,739,554,1051,954,1204,1010,1040,1277,1386,1656,1764,1959,1759,1928,2053,2101,1692,1569,1599,2006,2122,2839,608,476,253,488,607,81,336,467,432,130,360,174,465,731,467,479,582,812,1083,1145,1081,818,948,1096,959,947,1248,1119,1102,1038,678,657,840,724,409,733,711,744,499,1180,956,865,864,904,733,785,743,1206,970,1044,1128,1099,1175,1295,1620,1283,1403,1410,1618,1560,1539,1566,1636,1679,1547,1544,1325,1309,1186,1238,1314,1404,1412,1534,1578,1227,1314,1710,1733,2022,2158,1705,1887,1771,,712,652,459,885,869,435,622,469,399,202,183,142,208],
  [1676,1477,1487,742,457,527,256,2058,1792,1737,1567,2072,970,693,830,568,318,325,565,483,634,635,961,881,233,0,1009,1008,1287,1191,1343,700,509,1149,1052,1301,1126,1137,1232,1341,1618,1861,2028,1714,1998,2091,2171,1789,1667,1696,2103,2220,2767,705,404,303,449,535,311,429,459,424,169,144,272,592,828,565,576,679,909,1180,1261,1178,915,1045,1193,1056,1044,1345,1216,1199,993,721,755,795,685,409,830,667,842,472,1136,912,826,825,853,671,740,681,1168,931,972,1089,1027,1103,1223,1548,1211,1330,1338,1545,1488,1467,1494,1564,1607,1508,1505,1286,1270,1147,1200,1275,1359,1381,1512,1586,1182,1411,1807,1830,2092,2227,1660,1907,1840,,937,877,684,1114,1098,663,851,697,628,427,412,357,437],
  [1355,1306,1548,1309,1099,512,1099,1708,1346,1472,1518,1684,497,1344,1542,1210,927,720,1324,1250,1401,1401,1728,1640,1076,1030,0,528,486,367,660,372,793,1320,1100,1386,1768,1638,1049,643,1172,1596,1626,1268,1576,1658,1757,1549,1451,1544,1745,1832,1867,1173,659,967,594,595,1153,1392,1454,1419,1063,1141,1026,1341,1435,1156,1134,1231,1406,1681,1765,1679,1354,1315,1283,1212,1162,1409,1375,1322,891,1027,1127,1015,800,926,1164,808,1130,876,740,600,299,417,268,446,395,466,161,130,492,141,548,623,556,845,627,458,428,911,828,709,802,664,691,544,541,322,306,322,375,450,872,1057,1171,1280,979,1359,1542,1565,1678,1814,1214,1474,1419,,1696,1636,1443,1881,1865,1430,1669,1456,1395,1186,1179,1116,1203],
  [1813,1764,1828,1351,1113,563,1102,2166,1804,1930,1873,2142,84,1357,1555,1224,940,699,1334,1261,1411,1412,1739,1650,1079,1001,532,0,439,825,496,478,852,1600,1380,1666,1782,1744,1473,1101,1630,2054,2084,1726,2034,2116,2215,2007,1910,2002,2203,2290,1920,1277,601,974,649,471,1156,1395,1426,1391,1051,1112,1037,1348,1477,1198,1176,1273,1515,1786,1871,1785,1521,1595,1563,1492,1443,1689,1655,1602,1221,1101,1244,1108,889,948,1306,901,1290,922,1155,931,582,673,435,396,414,395,682,421,60,638,97,120,376,701,364,483,490,698,640,620,646,716,759,711,730,551,559,780,833,908,1330,1515,1629,1738,1360,1713,2000,2023,2136,2272,1672,1932,1877,,1707,1647,1454,1891,1875,1441,1680,1466,1405,1196,1189,1127,1214],
  [1823,1774,2016,1630,1392,842,1381,2176,1814,1940,1987,2152,424,1636,1834,1503,1219,978,1613,1540,1690,1691,2018,1929,1358,1280,491,440,0,835,181,746,1131,1788,1568,1854,2061,2023,1517,1111,1640,2064,2094,1736,2044,2126,2225,2017,1920,2012,2213,2300,1548,1556,880,1253,928,751,1435,1674,1705,1671,1330,1391,1316,1627,1756,1477,1455,1552,1794,2065,2150,2064,1800,1783,1751,1680,1631,1877,1843,1790,1359,1380,1523,1388,1168,1228,1585,1180,1569,1201,1208,1068,768,886,630,675,682,674,599,570,403,609,459,535,77,367,221,50,58,432,350,290,332,346,373,280,299,230,267,790,843,918,1340,1525,1639,1748,1447,1827,2010,2033,2146,2282,1682,1942,1887,,1986,1926,1733,2170,2154,1720,1959,1745,1684,1475,1468,1406,1493],
  [1068,1019,1277,1284,1252,665,1252,1421,1058,1185,1231,1397,799,1412,1610,1313,1080,873,1477,1403,1554,1554,1881,1793,1229,1183,373,831,842,0,1016,526,843,1147,927,1192,1587,1465,762,355,884,1309,1339,980,1289,1371,1470,1261,1164,1257,1458,1545,2223,1001,812,1120,747,763,1306,1545,1607,1572,1216,1294,1179,1492,1372,1198,1162,1247,1233,1508,1592,1506,1181,1142,1110,1039,990,1143,1202,1149,718,886,954,847,732,992,991,669,957,899,498,427,373,452,508,600,548,621,527,425,794,266,850,926,912,1201,959,814,784,1267,1184,1065,1159,1020,1047,900,897,678,662,47,25,100,585,770,884,992,692,1072,1255,1278,1391,1526,927,1186,1131,,1849,1789,1596,2033,2017,1583,1822,1608,1547,1339,1331,1269,1356],
  [1997,1948,2163,1686,1448,898,1437,2350,1988,2114,2161,2327,480,1692,1890,1559,1275,1034,1669,1596,1746,1747,2074,1985,1414,1336,665,495,181,1009,0,802,1187,1935,1715,2001,2117,2079,1691,1285,1814,2238,2269,1910,2219,2300,2400,2191,2094,2187,2387,2474,1466,1612,936,1309,984,807,1491,1730,1761,1726,1386,1447,1372,1683,1812,1533,1511,1608,1850,2121,2206,2120,1856,1930,1898,1827,1778,2024,1990,1937,1534,1436,1579,1443,1224,1283,1641,1236,1625,1257,1383,1242,877,997,694,731,738,730,773,680,459,784,515,591,141,185,269,225,232,294,210,166,151,263,306,373,421,404,441,965,1017,1093,1515,1700,1813,1922,1622,2002,2185,2208,2321,2456,1857,2116,2061,,2042,1982,1789,2226,2210,1776,2015,1801,1740,1531,1524,1462,1549],
  [1458,1329,1435,976,766,179,766,1812,1450,1560,1481,1789,444,1011,1208,877,594,385,991,917,1068,1068,1395,1307,743,697,348,481,749,529,805,0,460,1207,987,1273,1435,1369,1038,805,1276,1684,1731,1372,1681,1763,1862,1614,1516,1590,1850,1937,2170,889,310,634,261,251,820,1059,1121,1086,730,808,693,1008,1102,823,801,898,1140,1411,1496,1410,1124,1203,1171,1100,1050,1297,1262,1209,786,713,851,716,496,592,913,509,897,543,719,496,165,204,191,87,65,108,507,270,445,428,500,576,685,1010,673,761,731,1007,950,929,956,967,994,847,844,625,609,485,538,613,980,1160,1274,1383,925,1321,1630,1653,1783,1918,1319,1578,1523,,1363,1303,1110,1547,1531,1097,1336,1123,1061,853,846,783,870],
  [1219,1073,1129,564,465,297,581,1624,1335,1303,1174,1616,818,640,838,541,326,233,786,732,883,884,1211,1105,558,507,770,855,1134,847,1191,461,0,869,681,966,1032,957,775,879,1161,1427,1571,1257,1541,1635,1714,1357,1259,1303,1669,1786,2592,456,290,366,214,421,636,875,932,897,546,618,475,706,690,411,390,486,729,1000,1084,998,735,818,864,753,743,990,924,903,536,280,464,354,228,205,526,202,511,125,673,449,567,531,626,463,507,473,928,692,819,838,874,950,1071,1396,1059,1178,1153,1393,1335,1315,1341,1389,1416,1269,1266,1047,1031,813,857,874,903,925,1056,1130,725,1014,1373,1396,1635,1770,1204,1450,1384,,1161,1101,908,1363,1347,912,1152,921,877,646,654,589,686],
  [729,508,416,514,780,1065,1079,1090,973,768,551,1132,1586,684,836,712,865,1042,1147,1163,1309,1309,1636,1504,1056,1150,1346,1623,1814,1174,1958,1229,877,0,232,174,687,565,529,939,817,893,1087,932,1057,1182,1230,821,698,680,1135,1251,3195,478,1106,862,985,1192,1104,1366,1497,1463,1111,1285,898,821,540,766,651,591,362,607,692,606,306,119,121,121,173,312,77,70,641,617,429,727,906,900,368,738,429,857,851,750,1144,1126,1354,1230,1275,1240,1499,1379,1587,1306,1642,1718,1839,2163,1827,1786,1757,2161,2103,2037,2109,1993,2020,1873,1870,1650,1635,1140,1185,1180,729,653,700,707,625,443,839,862,1151,1287,904,1016,900,,1560,1500,1307,1788,1772,1338,1602,1320,1302,1057,1080,1016,1117],
  [677,456,471,567,692,844,991,1037,920,716,550,1079,1364,744,908,714,777,856,1109,1075,1220,1221,1548,1428,967,1062,1125,1402,1593,953,1737,1007,691,231,0,286,759,637,409,789,751,840,1035,877,1004,1129,1178,768,645,679,1082,1198,2974,357,885,774,764,971,1016,1278,1409,1374,1023,1196,810,893,612,678,563,573,434,679,763,678,310,227,183,124,74,330,281,222,420,431,308,511,685,757,247,517,263,689,634,529,923,905,1133,1009,1054,1019,1278,1158,1366,1085,1421,1497,1618,1942,1605,1565,1536,1940,1882,1816,1888,1772,1799,1651,1649,1429,1414,919,964,966,595,540,630,654,431,390,786,809,1098,1234,838,963,847,,1484,1424,1231,1700,1684,1250,1514,1243,1214,969,992,928,1029],
  [592,384,304,676,942,1129,1241,953,848,632,391,995,1649,846,998,874,1027,1140,1309,1325,1471,1471,1798,1666,1218,1312,1410,1687,1878,1192,2022,1292,975,175,288,0,849,727,449,859,692,756,951,808,920,1045,1093,669,542,520,998,1114,3259,608,1170,1024,1049,1256,1266,1528,1659,1625,1274,1447,1060,983,702,928,813,753,524,769,854,768,468,281,120,265,257,143,137,142,672,715,559,794,970,1038,499,802,547,972,813,814,1208,1189,1418,1294,1339,1304,1563,1443,1651,1369,1706,1782,1902,2227,1890,1850,1820,2225,2167,2101,2173,2057,2084,1936,1934,1714,1699,1157,1203,1100,648,573,575,570,545,310,702,725,1014,1150,780,879,763,,1722,1662,1469,1950,1934,1500,1764,1482,1464,1219,1242,1178,1279],
  [1340,1119,1077,469,672,1263,1047,1700,1583,1379,1206,1743,1751,455,586,585,842,1088,897,1019,1120,1066,1448,1254,1024,1127,1746,1789,2068,1569,2124,1436,1024,669,744,834,0,384,1136,1516,1428,1503,1698,1543,1668,1793,1841,1431,1309,1335,1745,1862,3548,643,1185,840,1176,1316,1069,1331,1463,1428,1089,1262,875,572,397,836,676,543,346,351,312,396,479,566,771,634,696,962,737,720,1084,816,620,927,1140,925,645,972,704,911,1325,1145,1500,1437,1602,1435,1483,1445,1904,1667,1753,1700,1808,1884,2004,2329,1992,2112,2119,2327,2269,2248,2275,2345,2388,2244,2242,2022,2007,1535,1579,1582,1322,1263,1311,1317,1158,1053,1449,1473,1762,1897,1515,1626,1510,,1311,1250,1058,1600,1584,1150,1477,1070,1114,886,938,916,985],
  [1236,1015,973,439,724,1199,1068,1596,1479,1275,1102,1639,1714,569,721,637,855,1051,1032,1153,1255,1201,1582,1389,1045,1140,1637,1751,2030,1465,2086,1359,960,566,640,730,387,0,1032,1412,1324,1399,1594,1439,1564,1689,1737,1327,1205,1231,1641,1758,3486,539,1147,852,1112,1278,1093,1355,1487,1452,1101,1274,888,706,425,756,641,518,254,63,227,110,375,462,667,530,592,858,633,616,980,712,516,823,1036,889,541,868,600,847,1221,1041,1396,1333,1525,1361,1406,1371,1790,1590,1715,1596,1770,1846,1967,2291,1955,2074,2047,2289,2231,2210,2237,2283,2311,2163,2160,1941,1926,1431,1475,1478,1218,1159,1207,1213,1054,949,1345,1369,1658,1793,1411,1522,1406,,1445,1385,1192,1735,1719,1284,1592,1205,1249,1021,1069,1005,1106],
  [458,312,530,949,1011,929,1310,864,594,542,521,855,1430,1126,1303,1034,1027,966,1429,1394,1540,1540,1867,1747,1287,1240,1059,1468,1527,761,1701,1038,784,529,400,448,1154,1032,0,428,416,666,811,530,781,874,954,597,498,573,909,1025,2908,680,970,1065,849,1056,1335,1597,1665,1630,1279,1350,1130,1226,1008,997,883,932,829,1074,1159,1073,707,606,408,502,449,400,517,458,366,647,628,614,770,902,591,602,567,819,411,550,944,925,1154,1073,1091,1084,1212,1110,1432,951,1487,1563,1597,1887,1644,1499,1469,1952,1870,1750,1844,1706,1733,1585,1583,1363,1348,726,772,669,217,168,295,369,125,344,613,636,874,1010,476,690,623,,1804,1744,1551,2020,2004,1569,1834,1563,1534,1288,1311,1247,1348],
  [737,688,946,1264,1270,936,1412,1090,728,854,901,1066,1082,1392,1590,1293,1133,1052,1592,1548,1695,1695,2022,1911,1389,1337,656,1114,1125,359,1299,809,878,941,783,861,1542,1420,431,0,554,978,1008,650,958,1040,1139,931,834,926,1127,1214,2506,980,1028,1172,908,1046,1466,1705,1762,1728,1376,1448,1281,1485,1351,1215,1141,1227,1217,1462,1547,1461,1090,1007,820,903,854,812,929,871,592,866,934,827,783,1009,971,686,937,917,275,432,656,721,791,884,831,905,810,708,1078,549,1133,1209,1195,1485,1242,1097,1067,1550,1468,1348,1442,1303,1331,1183,1180,961,945,324,369,267,254,439,553,662,361,741,924,948,1060,1196,596,856,801,,1967,1907,1714,2174,2158,1724,1982,1727,1688,1452,1466,1400,1501],
  [201,332,595,1274,1387,1317,1686,545,196,318,522,521,1610,1444,1596,1410,1415,1354,1804,1770,1916,1916,2243,2123,1663,1628,1185,1642,1653,887,1827,1269,1172,818,750,699,1447,1325,417,554,0,442,463,144,415,496,594,402,358,496,582,669,3034,1056,1358,1454,1237,1444,1711,1973,2053,2018,1667,1738,1505,1582,1300,1373,1258,1307,1122,1367,1452,1366,1029,898,697,795,742,586,806,748,698,1023,1004,1002,1126,1290,967,990,943,1207,645,825,1166,1177,1319,1344,1326,1365,1338,1236,1606,1077,1661,1737,1723,2013,1770,1625,1595,2078,1996,1876,1970,1832,1859,1711,1709,1489,1474,852,898,795,303,291,168,199,440,427,389,412,515,651,105,312,256,,2179,2119,1927,2395,2379,1945,2210,1939,1909,1664,1687,1623,1724],
  [246,419,626,1347,1500,1579,1799,283,376,130,528,296,2039,1517,1669,1523,1585,1616,1917,1883,2029,2029,2356,2236,1776,1870,1613,2070,2082,1316,2256,1685,1434,891,837,760,1520,1398,666,982,436,0,272,427,270,424,443,216,278,380,320,437,3463,1165,1620,1582,1499,1706,1824,2086,2217,2183,1831,2000,1618,1655,1373,1486,1371,1381,1195,1440,1525,1439,1102,972,770,868,815,617,879,821,1016,1219,1116,1264,1420,1545,1056,1252,1090,1469,1058,1197,1591,1572,1748,1720,1738,1731,1767,1665,2034,1505,2090,2165,2152,2441,2199,2054,2024,2507,2424,2305,2398,2260,2287,2140,2137,1918,1902,1280,1326,1224,731,629,469,340,772,500,150,108,356,485,454,329,230,,2292,2232,2039,2508,2492,2058,2322,2052,2022,1777,1800,1736,1837],
  [371,612,819,1541,1693,1722,1992,290,374,349,730,151,2053,1710,1862,1716,1778,1760,2111,2076,2222,2222,2549,2429,1969,2033,1627,2085,2096,1330,2270,1712,1578,1085,1031,954,1714,1591,810,996,450,271,0,435,157,327,318,436,498,594,306,350,3477,1359,1763,1776,1643,1850,2017,2279,2411,2376,2025,2144,1812,1848,1567,1679,1565,1575,1388,1634,1718,1632,1295,1165,963,1061,1008,811,1073,1014,1131,1412,1310,1408,1559,1696,1249,1396,1283,1613,1088,1268,1609,1620,1762,1787,1768,1808,1781,1679,2048,1520,2104,2180,2166,2455,2213,2068,2038,2521,2438,2319,2413,2274,2302,2154,2151,1932,1916,1294,1340,1238,745,706,576,458,873,693,397,364,170,375,462,265,250,,2486,2425,2233,2702,2686,2251,2516,2245,2216,1970,1993,1929,2030],
  [251,453,701,1395,1512,1420,1805,541,96,368,611,517,1713,1565,1717,1534,1517,1457,1929,1895,2040,2041,2368,2248,1782,1730,1287,1744,1756,990,1930,1372,1275,939,874,820,1568,1446,537,656,143,440,443,0,346,428,536,452,428,571,578,611,3137,1180,1460,1556,1340,1547,1836,2098,2156,2121,1769,1841,1630,1702,1421,1498,1383,1429,1243,1488,1573,1487,1150,1019,818,916,863,692,927,868,801,1144,1129,1105,1229,1393,1091,1093,1067,1310,748,928,1269,1279,1422,1447,1428,1468,1441,1339,1708,1179,1764,1840,1826,2115,1873,1728,1698,2181,2098,1979,2072,1934,1961,1814,1811,1592,1576,954,1000,898,405,412,293,301,542,548,439,462,481,593,53,243,252,,2304,2244,2051,2520,2504,2070,2334,2063,2034,1789,1812,1748,1849],
  [342,584,791,1512,1665,1694,1963,296,280,348,701,214,2012,1681,1834,1687,1750,1731,2082,2048,2193,2194,2521,2401,1940,2004,1586,2043,2054,1288,2228,1671,1549,1056,1002,925,1685,1562,781,955,409,270,157,340,0,173,196,435,497,598,299,271,3435,1330,1734,1747,1614,1821,1988,2250,2382,2347,1996,2115,1783,1819,1538,1651,1536,1546,1359,1605,1689,1603,1266,1136,935,1033,979,782,1044,985,1091,1384,1281,1379,1519,1667,1220,1367,1254,1584,1046,1226,1567,1578,1720,1745,1727,1766,1739,1637,2007,1478,2062,2138,2124,2414,2171,2026,1996,2480,2397,2277,2371,2233,2260,2112,2110,1890,1875,1253,1299,1196,704,666,537,429,832,665,396,376,163,252,367,137,208,,2457,2397,2204,2673,2657,2222,2487,2216,2187,1941,1964,1901,2002],
  [468,709,916,1637,1790,1782,2089,462,348,500,826,385,2095,1807,1959,1813,1875,1820,2207,2173,2319,2319,2646,2526,2066,2093,1669,2127,2138,1372,2312,1754,1637,1181,1127,1050,1810,1688,870,1038,492,422,327,423,173,0,253,587,642,750,408,361,3519,1455,1823,1872,1703,1910,2114,2376,2507,2473,2121,2204,1908,1944,1663,1776,1661,1671,1485,1730,1815,1729,1392,1261,1060,1158,1105,907,1169,1111,1174,1475,1406,1468,1602,1756,1346,1456,1380,1673,1130,1310,1651,1662,1804,1829,1810,1850,1823,1721,2090,1562,2146,2222,2208,2497,2255,2110,2080,2563,2480,2361,2455,2316,2344,2196,2193,1974,1958,1336,1382,1280,787,750,621,555,916,790,548,529,333,310,451,213,334,,2582,2522,2329,2798,2782,2348,2612,2342,2312,2067,2090,2026,2127],
  [529,771,978,1699,1852,1881,2150,294,462,535,888,363,2199,1868,2021,1874,1937,1918,2269,2235,2380,2381,2707,2587,2127,2191,1773,2230,2241,1476,2416,1858,1736,1243,1189,1112,1872,1749,968,1142,596,457,331,535,207,252,0,622,683,755,241,136,3622,1517,1921,1934,1801,2008,2175,2437,2569,2534,2183,2302,1970,2006,1725,1838,1723,1733,1546,1792,1876,1790,1453,1323,1122,1220,1166,969,1231,1172,1279,1571,1468,1566,1707,1854,1407,1554,1441,1771,1233,1413,1754,1765,1908,1932,1914,1953,1927,1824,2194,1665,2249,2325,2311,2601,2358,2213,2184,2667,2584,2464,2558,2420,2447,2300,2297,2078,2062,1440,1486,1383,891,854,725,616,1020,852,583,549,294,77,563,325,395,,2644,2584,2391,2860,2844,2409,2674,2403,2374,2128,2151,2087,2188],
  [205,347,433,1275,1428,1507,1727,368,460,89,314,453,1986,1444,1597,1450,1513,1544,1845,1811,1956,1957,2284,2164,1703,1798,1561,2018,2029,1263,2203,1613,1362,819,765,672,1448,1326,594,930,395,217,436,448,434,588,607,0,132,166,416,533,3410,1093,1547,1510,1427,1634,1752,2014,2145,2110,1759,1928,1546,1582,1301,1414,1299,1309,1123,1368,1452,1367,1030,899,698,796,742,530,806,748,943,1147,1044,1192,1348,1473,983,1180,1018,1397,986,1125,1519,1500,1695,1648,1665,1659,1714,1612,1982,1453,2037,2113,2099,2389,2146,2001,1971,2454,2372,2252,2346,2208,2235,2087,2085,1865,1850,1228,1274,1171,679,568,411,283,700,428,115,142,476,583,443,432,319,,2220,2160,1967,2436,2420,1986,2250,1979,1950,1705,1728,1664,1765],
  [190,227,396,1155,1308,1410,1607,472,450,147,277,522,1891,1325,1477,1330,1393,1447,1725,1691,1836,1837,2164,2044,1583,1678,1466,1923,1934,1168,2108,1516,1265,699,645,550,1328,1206,497,835,357,275,494,424,492,642,665,138,0,143,517,634,3315,973,1451,1390,1330,1537,1632,1894,2025,1991,1639,1812,1426,1462,1181,1294,1179,1189,1003,1248,1333,1247,910,779,578,676,622,407,684,628,847,1027,924,1107,1251,1353,864,1083,898,1285,889,1028,1422,1403,1600,1551,1569,1562,1619,1517,1887,1358,1942,2018,2004,2294,2051,1906,1876,2359,2277,2157,2251,2113,2140,1992,1990,1770,1755,1133,1179,1076,584,471,316,188,603,308,195,245,570,682,419,476,360,,2100,2040,1847,2316,2300,1866,2130,1859,1830,1585,1608,1544,1645],
  [330,301,273,1187,1340,1450,1639,462,591,253,154,548,1971,1356,1509,1362,1425,1487,1757,1723,1868,1869,2196,2076,1615,1710,1548,2005,2017,1251,2191,1591,1305,687,680,532,1360,1237,572,917,493,381,588,564,598,752,750,166,145,0,511,627,3398,1005,1491,1422,1371,1577,1664,1926,2057,2022,1671,1844,1458,1494,1213,1326,1211,1221,1034,1280,1364,1278,942,791,568,708,654,390,648,619,922,1062,956,1142,1291,1388,895,1123,933,1320,964,1103,1497,1479,1683,1616,1644,1626,1702,1600,1969,1440,2025,2101,2087,2376,2134,1989,1959,2442,2359,2240,2333,2195,2222,2075,2072,1853,1837,1215,1261,1159,666,546,443,324,678,323,278,297,571,678,559,596,483,,2132,2072,1879,2348,2332,1898,2162,1891,1862,1617,1640,1576,1677],
  [483,660,783,1588,1741,1819,2039,54,519,370,664,166,2177,1757,1910,1763,1826,1857,2158,2124,2269,2270,2597,2477,2016,2111,1751,2208,2219,1454,2393,1836,1675,1132,1078,1001,1761,1638,907,1120,574,342,305,569,299,410,241,413,519,516,0,118,3600,1406,1860,1823,1740,1947,2065,2326,2458,2423,2072,2241,1859,1895,1614,1727,1612,1622,1435,1681,1765,1679,1343,1212,1011,1109,1055,858,1120,1061,1244,1460,1357,1505,1661,1786,1296,1493,1330,1710,1211,1391,1732,1743,1886,1910,1892,1931,1904,1802,2172,1643,2227,2303,2289,2579,2336,2191,2162,2645,2562,2442,2536,2398,2425,2278,2275,2055,2040,1418,1464,1361,869,819,688,570,985,741,391,310,140,170,596,429,372,,2533,2473,2280,2749,2733,2298,2563,2292,2263,2017,2040,1977,2078],
  [591,772,895,1700,1853,1932,2152,167,546,483,776,252,2261,1869,2022,1875,1938,1969,2270,2236,2381,2382,2709,2589,2128,2223,1835,2292,2303,1538,2478,1920,1787,1244,1190,1113,1873,1751,1019,1204,658,454,349,606,271,363,136,525,631,628,114,0,3684,1518,1972,1935,1852,2059,2177,2439,2570,2535,2184,2353,1971,2007,1726,1839,1724,1734,1548,1793,1877,1792,1455,1324,1123,1221,1167,970,1232,1173,1341,1572,1469,1617,1769,1898,1408,1605,1443,1822,1295,1475,1816,1827,1970,1995,1976,2016,1989,1887,2256,1727,2311,2387,2373,2663,2421,2275,2246,2729,2646,2526,2620,2482,2509,2362,2359,2140,2124,1502,1548,1445,953,916,787,678,1082,853,503,422,184,62,633,405,457,,2645,2585,2392,2861,2845,2411,2675,2404,2375,2130,2153,2089,2190],
  [3203,3154,3396,3110,2872,2322,2861,3556,3194,3320,3367,3533,1904,3116,3314,2983,2699,2458,3093,3020,3170,3171,3498,3409,2838,2760,1871,1919,1549,2215,1467,2192,2611,3168,2948,3234,3541,3487,2897,2491,3020,3444,3475,3116,3425,3507,3606,3397,3300,3393,3593,3681,0,3022,2360,2733,2408,2230,2915,3154,3185,3150,2810,2871,2796,3107,3236,2957,2935,3032,3255,3529,3614,3528,3202,3164,3131,3060,3011,3258,3223,3170,2740,2860,2976,2863,2648,2707,3013,2657,2979,2681,2589,2448,2148,2266,2039,2155,2162,2154,1979,1951,1883,1990,1939,2015,1557,1556,1701,1547,1504,1760,1677,1301,1403,1205,1233,1376,1442,1589,1628,2171,2223,2299,2721,2906,3019,3128,2828,3208,3391,3414,3527,3662,3063,3322,3267,,3466,3406,3213,3650,3634,3200,3439,3225,3164,2955,2948,2886,2973],
  [996,775,785,296,338,718,637,1357,1233,1035,866,1399,1245,460,658,361,423,593,756,721,867,867,1194,1074,614,708,1174,1283,1562,1002,1618,891,457,470,350,600,661,539,678,980,1055,1159,1354,1180,1324,1449,1497,1087,965,994,1402,1518,3022,0,689,420,631,821,662,924,1055,1021,670,843,456,553,383,324,209,261,310,581,665,580,308,420,492,354,342,643,526,497,525,220,53,360,573,431,128,405,143,389,759,578,934,871,1056,893,937,903,1327,1122,1247,1134,1302,1378,1498,1823,1486,1605,1583,1820,1763,1742,1769,1819,1846,1699,1696,1477,1461,968,1013,1015,862,811,933,973,698,709,1105,1129,1418,1553,1136,1283,1166,,1130,1070,878,1346,1330,896,1161,890,860,615,638,574,675],
  [1404,1258,1314,752,513,150,503,1809,1520,1488,1359,1801,568,758,956,625,341,100,735,661,812,813,1139,1051,480,402,634,606,885,816,941,310,290,1085,866,1151,1183,1144,961,1030,1346,1612,1756,1442,1726,1820,1899,1543,1444,1488,1854,1971,2365,689,0,375,122,133,557,796,827,792,452,512,437,749,878,599,577,674,916,1187,1271,1185,922,1052,1049,978,928,1175,1141,1088,721,514,698,588,376,349,760,387,744,323,824,600,451,450,457,275,344,281,792,556,570,714,625,701,821,1146,809,928,935,1143,1086,1065,1092,1162,1205,1133,1130,911,895,772,824,900,1088,1110,1241,1315,910,1199,1558,1582,1820,1956,1389,1636,1569,,1108,1047,855,1292,1276,841,1080,867,806,597,590,527,615],
  [1408,1187,1197,453,167,465,291,1769,1609,1447,1278,1811,941,411,609,278,42,278,425,380,527,527,854,743,268,303,948,979,1258,1130,1314,638,362,859,762,1012,836,848,1049,1168,1435,1571,1766,1531,1736,1861,1909,1500,1377,1406,1814,1930,2738,415,375,0,376,506,320,582,701,667,291,432,113,394,538,275,287,389,619,890,971,889,625,756,904,767,755,1056,927,909,810,486,465,596,541,160,540,493,552,249,962,738,764,764,804,625,685,635,1106,869,943,1027,998,1074,1194,1519,1182,1301,1309,1517,1459,1438,1465,1535,1578,1446,1444,1224,1209,1085,1138,1172,1176,1198,1329,1385,999,1121,1518,1541,1830,1965,1477,1695,1579,,800,739,547,1006,990,556,819,559,520,284,298,232,333],
  [1285,1139,1195,716,505,89,516,1691,1401,1369,1240,1682,616,750,948,616,333,146,741,667,818,818,1145,1057,493,447,571,654,933,753,989,262,213,967,747,1033,1174,1109,842,912,1227,1493,1638,1323,1607,1701,1780,1424,1325,1369,1736,1852,2393,629,122,373,0,209,570,809,871,836,480,558,443,747,842,563,541,638,881,1151,1236,1150,886,962,930,859,810,1056,1022,969,602,453,611,475,258,332,673,268,657,283,706,482,388,387,428,264,308,274,730,493,618,651,673,749,869,1194,857,977,954,1192,1134,1113,1140,1190,1218,1070,1067,848,832,709,762,837,969,991,1122,1196,791,1080,1439,1463,1701,1837,1270,1517,1450,,1113,1053,860,1297,1282,847,1086,873,811,603,596,533,620],
  [1489,1343,1399,882,643,179,633,1895,1606,1573,1445,1886,441,888,1086,755,471,230,865,792,942,943,1270,1181,610,532,588,478,757,769,813,252,420,1171,951,1237,1313,1275,1046,1045,1432,1697,1842,1528,1811,1905,1985,1628,1529,1573,1940,2056,2237,819,132,505,208,0,687,926,957,922,582,643,567,879,1008,729,707,804,1046,1317,1401,1316,1052,1166,1134,1063,1014,1260,1226,1173,807,644,815,680,462,479,877,472,861,453,885,661,404,409,333,168,236,163,746,477,442,667,497,573,694,1018,682,801,808,1016,958,937,964,1034,1077,1029,1026,807,806,725,777,853,1173,1195,1326,1400,996,1284,1644,1667,1905,2041,1474,1721,1654,,1238,1178,985,1422,1406,972,1211,997,936,727,720,658,745],
  [1640,1419,1429,685,400,640,68,2001,1873,1679,1510,2043,1117,607,744,511,347,459,342,251,402,402,729,652,79,303,1123,1155,1434,1305,1490,814,629,1091,994,1244,1050,1080,1319,1461,1695,1803,1998,1821,1968,2093,2141,1732,1609,1638,2046,2162,2914,647,551,307,563,682,0,267,398,364,205,316,213,505,771,507,519,621,851,1122,1185,1121,857,988,1136,999,987,1288,1159,1141,1113,718,697,901,799,464,772,786,784,554,1255,1031,940,939,979,808,860,818,1281,1045,1119,1203,1174,1250,1370,1695,1358,1478,1485,1693,1635,1614,1641,1711,1754,1622,1619,1400,1384,1261,1313,1389,1479,1452,1574,1617,1302,1354,1750,1773,2062,2197,1777,1927,1811,,708,648,455,881,865,431,586,466,395,204,180,159,194],
  [1902,1681,1691,947,662,885,311,2263,2135,1941,1772,2305,1338,869,1006,773,609,696,604,513,664,664,991,914,332,405,1368,1376,1655,1550,1711,1059,874,1353,1256,1506,1312,1342,1581,1706,1957,2065,2260,2079,2230,2355,2403,1994,1871,1900,2308,2424,3135,909,779,569,808,903,267,0,260,225,450,263,475,767,1033,769,781,883,1113,1384,1447,1383,1119,1250,1398,1261,1249,1550,1421,1403,1358,980,959,1160,1044,726,1034,1031,1046,816,1501,1277,1185,1184,1224,1042,1105,1051,1526,1290,1340,1448,1395,1471,1591,1916,1579,1698,1706,1914,1856,1835,1862,1932,1975,1867,1864,1645,1629,1506,1558,1634,1724,1714,1836,1879,1547,1616,2012,2035,2324,2459,2025,2189,2073,,970,910,717,1143,1127,693,853,728,657,466,442,421,456],
  [2034,1813,1823,1078,793,928,440,2394,2193,2073,1903,2436,1368,1000,1137,904,716,726,735,644,795,796,1122,1045,463,435,1410,1406,1685,1592,1741,1101,910,1485,1387,1637,1443,1473,1633,1743,2019,2197,2392,2115,2361,2486,2535,2125,2002,2032,2439,2555,3165,1041,809,701,850,933,398,260,0,97,505,293,606,899,1164,901,912,1015,1245,1516,1578,1514,1251,1381,1529,1392,1380,1681,1552,1535,1394,1111,1091,1196,1086,810,1166,1068,1178,873,1537,1313,1227,1226,1254,1072,1141,1081,1569,1332,1370,1490,1425,1501,1621,1946,1609,1728,1735,1943,1886,1865,1892,1962,2005,1909,1906,1687,1671,1548,1601,1676,1760,1782,1913,1988,1583,1747,2143,2166,2455,2591,2061,2308,2204,,1102,1042,849,1275,1259,824,984,859,789,597,573,552,587],
  [1999,1778,1788,1044,758,893,406,2359,2158,2038,1868,2402,1333,966,1103,870,681,691,700,610,760,761,1088,1011,428,400,1375,1371,1650,1558,1706,1066,876,1450,1353,1602,1409,1439,1598,1708,1984,2162,2357,2080,2327,2452,2500,2090,1968,1997,2404,2521,3130,1006,774,666,815,898,363,225,97,0,470,258,571,864,1130,866,877,980,1210,1481,1544,1480,1216,1347,1495,1357,1345,1646,1518,1500,1359,1076,1056,1162,1052,776,1131,1033,1143,838,1502,1278,1192,1192,1220,1037,1107,1046,1534,1297,1335,1455,1390,1466,1586,1911,1574,1694,1701,1909,1851,1830,1857,1927,1970,1874,1872,1652,1637,1513,1566,1641,1726,1748,1879,1953,1548,1712,2108,2132,2421,2556,2027,2273,2169,,1067,1007,814,1240,1224,790,949,824,754,562,538,517,553],
  [1666,1444,1454,710,425,558,159,2026,1829,1705,1535,2068,1017,656,793,536,307,371,472,386,537,537,864,787,136,170,1040,1054,1333,1222,1389,731,546,1116,1019,1269,1094,1105,1269,1379,1655,1829,2024,1751,1993,2118,2166,1757,1634,1664,2071,2187,2814,673,450,293,480,581,213,452,505,470,0,254,240,554,796,532,544,647,877,1147,1229,1146,882,1013,1161,1024,1012,1313,1184,1166,1030,743,722,832,716,428,798,704,809,497,1173,949,857,856,897,717,777,727,1199,962,1018,1120,1073,1149,1270,1595,1258,1377,1384,1592,1534,1514,1540,1610,1653,1539,1536,1317,1301,1178,1231,1306,1396,1418,1549,1624,1219,1379,1775,1798,2087,2223,1698,1944,1836,,844,783,591,1016,1001,566,754,601,530,334,315,270,339],
  [1784,1607,1616,872,587,635,389,2188,1900,1867,1697,2181,1079,823,960,698,427,433,695,616,767,768,1094,1011,366,142,1117,1116,1395,1300,1451,808,618,1278,1181,1431,1256,1267,1340,1450,1726,1991,2136,1822,2106,2200,2279,1919,1796,1826,2233,2349,2875,835,512,426,557,643,403,350,380,345,254,0,402,722,958,694,706,809,1039,1309,1391,1308,1045,1175,1323,1186,1174,1475,1346,1328,1101,830,884,904,793,518,960,775,971,580,1244,1020,934,933,962,779,849,789,1276,1039,1080,1197,1135,1211,1332,1656,1320,1439,1446,1654,1596,1575,1602,1672,1715,1616,1613,1394,1379,1255,1308,1383,1468,1489,1621,1695,1290,1541,1937,1960,2200,2335,1769,2015,1949,,1067,1007,814,1247,1231,796,984,826,761,557,545,487,570],
  [1449,1228,1238,494,207,525,199,1810,1682,1488,1319,1852,1009,435,572,319,153,345,344,284,430,431,758,660,176,275,1008,1046,1325,1190,1381,698,472,900,803,1053,876,889,1128,1278,1505,1612,1807,1630,1777,1902,1950,1541,1418,1448,1855,1971,2805,456,442,113,448,573,224,486,617,583,236,410,0,334,578,316,328,430,660,931,1012,930,666,797,945,808,796,1097,968,950,920,527,506,707,652,270,581,603,593,360,1072,848,825,824,864,693,745,703,1166,930,1010,1087,1065,1141,1262,1587,1250,1369,1376,1584,1526,1505,1532,1602,1645,1507,1504,1284,1269,1145,1198,1274,1286,1261,1383,1426,1109,1163,1559,1582,1871,2007,1586,1736,1620,,716,656,463,910,894,460,722,475,424,205,202,136,237],
  [1496,1275,1232,356,244,839,503,1856,1739,1535,1362,1898,1321,186,241,190,412,658,354,476,577,523,904,711,480,601,1322,1359,1638,1488,1694,1012,699,825,894,990,573,710,1228,1490,1583,1659,1854,1699,1823,1948,1997,1587,1464,1491,1901,2017,3118,557,755,406,750,886,525,787,918,883,562,735,344,0,384,435,355,333,466,748,708,751,634,722,927,790,852,1118,893,875,1035,625,606,829,909,498,672,830,693,587,1269,1075,1138,1138,1178,1005,1059,1015,1480,1243,1323,1401,1378,1454,1574,1899,1562,1682,1689,1897,1839,1818,1845,1915,1958,1820,1818,1598,1583,1454,1499,1510,1395,1361,1466,1473,1217,1209,1605,1628,1917,2053,1671,1782,1666,,767,707,514,1057,1041,606,934,527,571,343,395,371,441],
  [1213,992,950,135,375,929,759,1573,1456,1252,1079,1615,1444,205,404,288,546,781,711,803,935,880,1262,1068,736,831,1412,1481,1761,1373,1817,1102,690,542,615,707,398,428,1009,1351,1301,1376,1571,1416,1541,1666,1714,1304,1182,1208,1618,1735,3233,382,877,543,842,1009,784,1046,1178,1143,792,965,579,386,0,503,342,209,183,470,529,469,351,439,644,507,569,835,610,593,895,565,425,731,900,619,456,776,510,577,1129,949,1228,1203,1268,1104,1149,1114,1570,1333,1445,1491,1501,1576,1697,2022,1685,1804,1794,2019,1961,1941,1967,2031,2058,1910,1908,1688,1673,1339,1383,1386,1193,1136,1184,1190,1030,926,1322,1346,1635,1770,1388,1499,1383,,1125,1065,872,1414,1398,964,1261,884,928,676,719,671,765],
  [1315,1094,1104,380,200,651,497,1676,1548,1354,1185,1718,1166,411,609,292,283,503,615,581,726,727,1054,934,473,568,1134,1204,1483,1201,1539,825,413,766,669,919,836,755,994,1218,1370,1478,1673,1496,1643,1768,1816,1407,1284,1313,1721,1837,2955,322,600,280,564,731,522,784,915,880,529,702,316,437,504,0,188,302,526,797,882,796,532,663,811,674,661,963,834,816,802,393,372,597,623,279,447,543,459,299,1012,788,951,925,990,826,871,836,1292,1056,1168,1214,1223,1299,1419,1744,1407,1526,1517,1741,1684,1663,1690,1753,1780,1633,1630,1411,1395,1167,1211,1222,1162,1127,1249,1292,985,1028,1424,1448,1737,1872,1452,1602,1486,,990,930,737,1206,1190,756,1020,749,720,475,498,434,535],
  [1201,980,990,218,161,630,506,1561,1434,1240,1070,1603,1145,256,454,157,292,482,625,590,736,736,1063,943,483,577,1113,1183,1462,1164,1518,804,392,651,554,804,681,640,879,1141,1256,1364,1559,1381,1528,1653,1702,1292,1169,1199,1606,1722,2934,208,579,289,543,710,531,793,924,890,539,712,325,350,344,188,0,140,400,683,767,681,418,548,696,559,547,848,719,702,686,276,258,481,602,321,333,507,345,278,920,739,930,904,969,805,850,815,1271,1035,1147,1193,1202,1278,1398,1723,1386,1505,1496,1720,1663,1642,1669,1732,1759,1612,1609,1390,1374,1129,1174,1176,1046,1012,1135,1178,868,914,1310,1333,1622,1758,1338,1487,1371,,1000,939,747,1215,1199,765,1030,759,729,484,507,443,544],
  [1212,991,996,84,230,726,609,1572,1455,1251,1081,1615,1241,229,427,154,395,578,669,669,814,815,1141,1024,586,680,1208,1278,1557,1249,1613,899,487,589,566,754,552,518,921,1227,1298,1375,1570,1415,1540,1665,1713,1303,1181,1210,1617,1734,3030,256,674,392,639,805,634,896,1027,993,641,814,428,339,210,302,139,0,266,561,633,559,355,486,690,554,558,859,657,639,771,362,306,566,697,416,344,592,394,374,1005,825,1025,1000,1065,901,946,911,1367,1130,1242,1288,1297,1373,1494,1819,1482,1601,1591,1816,1758,1738,1764,1827,1855,1707,1704,1485,1470,1215,1259,1262,1105,1055,1177,1189,942,925,1321,1345,1634,1769,1380,1498,1382,,1080,1020,827,1294,1278,843,1127,839,808,565,585,534,631],
  [1034,813,770,188,472,968,837,1394,1277,1073,900,1436,1482,325,478,386,624,820,788,911,1012,958,1339,1145,814,909,1402,1520,1799,1231,1855,1125,729,363,436,528,354,255,830,1209,1121,1197,1392,1237,1362,1486,1535,1125,1003,1029,1439,1556,3252,305,916,621,881,1047,862,1124,1256,1221,870,1043,657,463,182,524,399,266,0,298,370,296,172,260,465,328,390,656,431,413,753,478,281,589,802,658,315,634,365,615,987,806,1162,1099,1291,1127,1172,1137,1556,1356,1484,1362,1539,1615,1736,2060,1723,1843,1813,2058,2000,1979,2006,2049,2076,1929,1926,1707,1691,1197,1241,1244,1014,957,1004,1011,850,747,1143,1166,1456,1591,1209,1320,1204,,1202,1142,949,1491,1475,1041,1361,961,1005,778,828,774,873],
  [1279,1058,1015,482,767,1241,1111,1639,1522,1318,1145,1681,1756,611,760,680,897,1093,1071,1193,1294,1240,1621,1428,1088,1182,1679,1794,2073,1508,2129,1402,1003,608,683,773,353,63,1074,1455,1366,1442,1637,1481,1606,1731,1779,1370,1247,1273,1684,1800,3529,582,1190,894,1154,1321,1136,1398,1529,1495,1144,1317,930,745,468,798,683,560,297,0,170,108,418,505,710,573,635,900,676,658,1022,755,558,866,1078,932,584,910,642,889,1264,1083,1439,1376,1568,1404,1448,1414,1833,1633,1758,1639,1813,1889,2009,2334,1997,2116,2090,2331,2274,2253,2280,2326,2353,2206,2203,1984,1968,1474,1518,1520,1260,1202,1249,1256,1097,992,1388,1411,1700,1836,1453,1565,1449,,1484,1424,1231,1774,1758,1323,1635,1243,1288,1060,1112,1048,1149],
  [1350,1129,1086,541,810,1312,1182,1710,1593,1389,1216,1752,1827,593,725,724,968,1164,1036,1158,1259,1205,1586,1393,1159,1253,1750,1865,2144,1579,2200,1473,1074,679,754,844,318,227,1145,1526,1437,1513,1708,1552,1677,1802,1850,1441,1318,1344,1755,1871,3600,653,1261,965,1225,1392,1207,1469,1600,1566,1215,1388,1001,710,527,869,752,619,356,170,0,271,489,576,781,644,706,971,747,729,1093,826,629,937,1149,1003,655,981,713,960,1335,1154,1510,1447,1639,1475,1519,1485,1904,1704,1829,1710,1884,1960,2080,2405,2068,2187,2161,2402,2345,2324,2351,2397,2424,2277,2274,2055,2039,1545,1589,1591,1331,1273,1320,1327,1168,1063,1459,1482,1771,1907,1525,1636,1520,,1449,1389,1196,1739,1723,1288,1616,1209,1253,1025,1077,1055,1123],
  [1278,1057,1014,481,766,1241,1110,1638,1521,1317,1144,1680,1755,610,763,679,897,1093,1074,1194,1297,1243,1624,1431,1087,1182,1678,1793,2072,1507,2128,1401,1002,607,682,772,399,110,1074,1454,1365,1441,1636,1481,1606,1730,1779,1369,1247,1273,1683,1800,3528,581,1189,894,1154,1320,1135,1397,1529,1494,1143,1316,930,748,467,797,683,559,296,109,271,0,417,504,709,572,634,900,675,658,1022,754,557,865,1078,931,583,910,641,888,1263,1083,1438,1375,1567,1403,1448,1413,1832,1632,1757,1638,1812,1888,2008,2333,1996,2116,2089,2331,2273,2252,2279,2325,2353,2205,2202,1983,1967,1473,1517,1520,1259,1201,1248,1255,1096,991,1387,1410,1700,1835,1453,1564,1448,,1487,1427,1234,1777,1761,1326,1634,1246,1291,1063,1111,1047,1148],
  [941,720,716,324,546,957,845,1302,1184,980,811,1344,1477,494,646,506,631,827,957,929,1074,1075,1402,1282,821,916,1355,1515,1794,1184,1850,1120,736,309,311,473,498,375,705,1083,1029,1104,1299,1144,1269,1394,1442,1032,910,939,1347,1463,3204,307,923,628,877,1054,870,1132,1263,1228,877,1050,664,632,351,532,417,357,172,418,502,416,0,199,410,249,287,589,377,359,651,473,276,584,797,665,246,629,306,623,924,759,1154,1094,1286,1122,1167,1132,1509,1351,1479,1315,1534,1610,1730,2055,1718,1795,1766,2052,1995,1974,2001,2002,2029,1882,1879,1660,1644,1149,1194,1196,888,838,912,918,725,654,1050,1074,1363,1498,1116,1228,1112,,1338,1278,1085,1554,1538,1103,1368,1097,1068,823,845,782,883],
  [810,589,527,413,679,1049,977,1171,1054,849,656,1213,1570,582,735,611,764,960,1045,1062,1207,1208,1535,1402,954,1049,1342,1607,1811,1171,1943,1213,826,120,228,285,586,463,606,1014,898,974,1168,1013,1138,1263,1311,902,779,785,1216,1332,3192,427,1056,761,970,1177,1002,1264,1396,1361,1010,1183,797,720,439,665,550,490,260,506,590,504,199,0,221,105,169,412,188,170,638,566,378,708,889,798,318,721,378,756,858,746,1141,1122,1351,1215,1259,1225,1496,1376,1571,1302,1627,1703,1823,2148,1811,1783,1753,2145,2087,2034,2094,1989,2016,1869,1866,1647,1631,1137,1181,1183,806,733,781,788,656,524,920,943,1232,1368,985,1097,981,,1459,1399,1206,1687,1671,1236,1501,1218,1201,955,978,914,1015],
  [610,389,356,620,835,1026,1134,970,853,649,437,1013,1546,789,942,818,920,1037,1252,1218,1363,1364,1691,1571,1110,1205,1307,1584,1775,1135,1919,1189,872,123,185,124,793,671,410,820,698,773,968,813,938,1063,1111,701,579,566,1015,1132,3156,500,1067,917,946,1153,1159,1421,1552,1517,1166,1339,953,927,646,821,706,697,468,713,797,712,411,225,0,167,149,198,111,52,588,612,451,691,867,929,390,699,444,869,751,711,1105,1086,1315,1191,1236,1201,1460,1340,1548,1266,1603,1679,1799,2124,1787,1747,1717,2122,2064,1998,2070,1954,1981,1833,1830,1611,1596,1101,1145,1061,609,534,581,587,506,323,719,743,1032,1167,785,896,780,,1627,1567,1374,1843,1827,1393,1657,1386,1357,1112,1135,1071,1172],
  [708,486,496,481,698,958,996,1068,951,747,577,1110,1479,651,803,679,783,927,1114,1081,1226,1227,1554,1434,973,1068,1239,1517,1708,1068,1852,1122,762,121,125,265,654,532,503,911,795,871,1066,910,1035,1160,1208,799,676,706,1113,1229,3089,363,999,780,879,1086,1022,1284,1415,1380,1029,1202,816,788,507,684,569,558,329,574,658,573,250,105,173,0,66,355,176,148,535,502,314,621,800,792,253,632,314,750,755,643,1038,1019,1248,1124,1168,1134,1393,1273,1480,1199,1536,1612,1732,2057,1720,1680,1650,2054,1997,1931,2003,1886,1913,1766,1763,1544,1528,1034,1078,1080,703,631,678,685,553,421,817,840,1129,1265,882,994,878,,1490,1430,1237,1706,1690,1255,1520,1249,1220,975,997,934,1035],
  [654,433,443,542,685,909,984,1014,897,693,523,1056,1429,711,864,708,771,916,1103,1068,1214,1214,1541,1421,961,1056,1189,1467,1658,1018,1802,1072,751,173,75,257,715,592,450,860,742,817,1012,857,982,1107,1155,745,623,652,1059,1176,3039,351,949,768,829,1036,1009,1271,1403,1368,1017,1190,804,849,568,671,557,567,389,635,719,633,287,168,150,65,0,301,228,186,485,491,302,571,750,780,241,582,302,738,705,594,988,969,1198,1074,1119,1084,1343,1223,1431,1149,1486,1562,1682,2007,1670,1630,1600,2004,1947,1881,1953,1836,1864,1716,1713,1494,1478,984,1028,1031,649,577,625,631,503,367,763,787,1076,1211,829,940,824,,1478,1418,1225,1694,1678,1243,1508,1237,1208,962,985,921,1022],
  [455,274,167,804,986,1135,1285,816,716,494,254,858,1656,974,1126,1002,1071,1172,1404,1369,1515,1515,1842,1722,1262,1356,1416,1693,1885,1145,2029,1299,990,307,332,147,977,855,401,811,582,619,813,690,783,908,956,532,405,383,861,977,3266,651,1176,1068,1056,1263,1310,1572,1703,1669,1318,1491,1104,1111,830,972,857,868,652,897,982,896,588,409,190,354,301,0,281,236,650,747,603,827,977,1073,542,809,590,1005,783,820,1215,1196,1425,1301,1345,1311,1570,1450,1657,1334,1713,1788,1909,2234,1897,1857,1827,2231,2173,2108,2180,2063,2090,1943,1940,1721,1705,1109,1155,1052,601,498,465,433,497,187,565,588,877,1013,669,742,626,,1779,1718,1526,1994,1979,1544,1809,1538,1508,1263,1286,1222,1323],
  [717,496,378,579,845,1115,1144,1078,960,756,513,1120,1635,749,901,777,930,1092,1212,1228,1374,1374,1701,1569,1121,1215,1396,1673,1864,1224,2008,1278,927,78,278,136,752,630,517,927,805,880,1075,920,1045,1170,1218,803,675,642,1123,1239,3245,528,1156,927,1035,1242,1169,1431,1562,1528,1177,1350,963,886,605,831,716,657,427,672,757,671,371,184,109,171,223,276,0,58,681,667,479,777,956,957,418,788,479,915,843,800,1194,1176,1404,1280,1325,1290,1549,1429,1637,1356,1692,1768,1889,2213,1876,1836,1807,2211,2153,2087,2159,2043,2070,1922,1920,1700,1685,1190,1235,1168,716,641,688,694,613,430,826,850,1139,1274,892,1004,888,,1625,1565,1373,1853,1837,1403,1668,1385,1367,1122,1145,1081,1182],
  [660,438,385,569,834,1061,1133,1020,903,699,486,1062,1581,738,890,766,920,1072,1201,1217,1363,1363,1690,1558,1110,1205,1342,1619,1810,1170,1954,1224,907,71,220,143,741,619,459,869,747,823,1018,862,987,1112,1160,751,628,615,1065,1181,3191,506,1102,917,981,1188,1158,1420,1552,1517,1166,1339,953,876,595,820,706,646,416,661,746,660,360,173,51,148,176,242,59,0,624,647,457,726,902,935,396,734,457,893,786,746,1140,1122,1350,1226,1271,1236,1495,1375,1583,1302,1638,1714,1835,2159,1822,1782,1753,2157,2099,2033,2105,1989,2016,1868,1866,1646,1631,1136,1181,1111,659,583,630,637,555,373,769,792,1081,1217,834,946,830,,1615,1555,1362,1843,1827,1392,1657,1374,1357,1111,1134,1070,1171],
  [807,661,788,809,818,678,1064,1202,871,891,802,1178,1179,937,1135,838,777,716,1236,1192,1339,1339,1666,1554,1040,989,892,1217,1360,720,1535,787,533,621,401,673,1108,985,364,593,697,1015,1134,793,1097,1178,1274,946,847,921,1239,1349,2741,526,719,816,599,806,1118,1357,1414,1380,1028,1100,925,1030,897,804,687,772,758,1028,1112,1026,656,617,585,514,464,649,676,623,0,412,479,372,520,653,516,352,483,568,371,299,693,674,903,822,840,833,1046,928,1181,852,1236,1312,1430,1720,1420,1332,1303,1754,1697,1583,1677,1539,1566,1419,1416,1197,1181,686,731,711,439,506,638,718,261,642,961,985,1195,1331,740,994,936,,1611,1550,1358,1819,1803,1368,1631,1370,1332,1095,1110,1044,1145],
  [1057,836,885,441,409,541,708,1418,1197,1096,931,1458,1068,528,726,429,468,445,826,792,937,938,1265,1145,684,719,1023,1106,1385,889,1441,714,280,609,431,715,845,724,643,867,1019,1220,1414,1126,1383,1477,1556,1149,1026,1060,1463,1579,2845,219,514,491,454,645,733,995,1126,1091,740,830,527,621,567,395,277,363,492,766,851,765,486,558,612,493,481,747,664,635,411,0,207,206,402,343,266,234,251,275,645,465,763,700,880,716,760,726,1182,945,1070,1002,1125,1201,1322,1646,1309,1429,1406,1644,1586,1565,1592,1642,1670,1522,1519,1300,1284,855,899,902,771,776,898,972,594,771,1167,1190,1477,1613,1073,1293,1226,,1201,1141,948,1417,1401,966,1231,960,931,686,709,645,746],
  [946,725,735,338,388,686,687,1307,1181,985,816,1349,1207,509,707,410,473,628,805,771,916,917,1244,1124,663,758,1127,1244,1524,956,1580,850,463,421,300,550,640,519,627,933,1003,1110,1304,1129,1274,1399,1447,1038,915,945,1352,1468,2977,53,697,470,607,814,712,974,1105,1070,719,892,506,602,426,374,259,310,286,561,645,560,280,370,442,305,293,594,476,447,478,209,0,314,526,482,79,358,92,440,712,531,887,824,1016,852,896,862,1281,1081,1208,1087,1264,1339,1460,1785,1448,1567,1538,1782,1724,1704,1731,1774,1801,1654,1651,1432,1416,921,966,968,810,760,882,924,647,660,1056,1079,1368,1504,1085,1233,1117,,1180,1120,927,1396,1380,946,1210,939,910,665,688,624,725],
  [1049,916,965,645,613,553,866,1454,1165,1133,1010,1446,1073,732,930,633,562,518,1022,977,1124,1124,1451,1340,843,791,1021,1111,1390,850,1446,716,353,729,510,795,948,826,605,828,991,1257,1401,1087,1371,1465,1544,1187,1105,1139,1499,1615,2847,362,586,601,473,680,918,1159,1217,1182,830,902,710,826,733,599,482,568,594,869,953,867,588,669,692,622,572,826,784,731,372,207,315,0,393,438,377,225,361,357,606,426,749,690,882,718,763,728,1175,947,1075,981,1130,1206,1326,1651,1314,1434,1409,1649,1591,1570,1597,1645,1672,1524,1522,1302,1287,816,860,863,732,754,885,960,555,850,1203,1226,1465,1600,1033,1280,1213,,1397,1337,1144,1604,1588,1153,1416,1156,1118,881,895,830,931],
  [1202,1056,1112,774,671,335,754,1607,1299,1286,1157,1599,855,850,1048,751,499,392,959,905,1056,1057,1383,1278,731,685,802,893,1172,737,1228,498,228,883,664,949,1160,1039,758,787,1125,1410,1554,1221,1524,1606,1697,1340,1242,1286,1652,1769,2629,574,377,539,257,463,809,1047,1109,1075,719,796,648,913,900,621,599,696,807,1081,1166,1080,801,879,847,776,726,973,938,886,519,402,528,393,0,415,590,175,574,335,581,357,516,445,664,500,545,510,955,730,857,787,912,988,1109,1433,1096,1216,1191,1431,1373,1352,1379,1427,1454,1307,1304,1084,1069,702,747,763,866,907,1039,1113,689,997,1356,1379,1618,1753,1168,1422,1363,,1334,1274,1081,1536,1520,1085,1324,1094,1050,819,828,762,859],
  [1337,1166,1184,464,264,425,447,1742,1453,1421,1260,1734,914,505,703,372,127,250,586,542,689,689,1016,905,424,405,907,951,1230,995,1286,598,206,868,749,999,930,857,893,1012,1279,1545,1689,1375,1659,1753,1832,1475,1356,1389,1787,1903,2710,401,347,166,336,478,482,744,823,789,433,516,275,506,590,285,290,386,629,900,984,898,635,765,891,754,742,1043,925,896,654,347,452,441,416,0,528,337,539,93,806,582,724,719,763,598,644,608,1066,829,915,987,970,1046,1167,1491,1155,1274,1281,1489,1431,1410,1437,1507,1550,1406,1403,1184,1168,961,1005,1017,1020,1042,1173,1248,843,1100,1491,1514,1753,1888,1322,1568,1501,,961,901,708,1168,1152,718,981,721,682,446,460,394,495],
  [895,674,684,374,464,752,763,1255,1138,934,764,1297,1272,552,751,487,549,693,881,847,993,993,1320,1200,740,834,1171,1310,1589,1000,1645,915,528,369,249,498,663,541,589,968,966,1058,1253,1091,1223,1348,1396,986,864,893,1300,1417,3021,129,762,546,672,879,788,1050,1181,1147,796,969,582,679,462,450,335,353,320,583,667,582,245,318,391,253,241,542,424,396,522,268,80,379,592,559,0,424,66,516,756,576,952,889,1081,917,962,927,1325,1146,1274,1131,1329,1405,1525,1850,1513,1612,1582,1847,1790,1769,1796,1818,1846,1698,1695,1476,1461,966,1010,1013,773,722,845,872,610,608,1004,1028,1317,1452,1048,1181,1065,,1256,1196,1003,1472,1456,1022,1286,1016,986,741,764,700,801],
  [1034,888,944,671,597,348,739,1439,1150,1118,989,1431,868,758,956,659,461,391,920,875,1022,1022,1349,1238,716,665,820,906,1185,671,1241,511,203,715,496,781,992,871,590,688,976,1242,1386,1072,1356,1450,1529,1172,1074,1118,1484,1601,2642,406,388,499,268,475,793,1032,1090,1055,704,775,608,837,777,542,508,593,639,913,998,912,633,711,679,608,558,805,770,718,351,234,360,225,175,336,422,0,406,244,482,258,544,473,677,513,558,523,977,742,870,783,925,1001,1121,1446,1109,1228,1203,1443,1386,1365,1392,1440,1467,1319,1316,1097,1082,637,681,693,718,740,871,945,540,829,1188,1211,1450,1585,1019,1265,1199,,1295,1235,1042,1502,1486,1051,1309,1054,1016,779,793,728,829],
  [927,706,731,424,475,733,774,1287,1119,966,800,1329,1254,596,794,497,560,675,892,858,1003,1004,1331,1211,750,845,1137,1291,1570,965,1627,897,510,430,261,546,722,600,565,943,942,1090,1285,1067,1255,1379,1428,1018,896,929,1332,1449,2986,143,744,557,654,860,799,1061,1192,1157,806,979,593,690,512,461,346,400,368,643,727,641,306,380,443,314,302,590,485,457,488,250,92,361,573,570,66,405,0,508,722,541,930,871,1062,899,943,909,1290,1128,1255,1097,1311,1386,1507,1832,1495,1577,1548,1829,1771,1751,1777,1784,1811,1663,1661,1441,1426,931,976,978,749,698,820,894,585,640,1036,1059,1349,1484,1023,1213,1097,,1267,1207,1014,1483,1467,1033,1297,1026,997,752,775,711,812],
  [1253,1090,1139,451,353,370,532,1658,1369,1336,1185,1649,889,527,725,428,217,226,676,631,778,778,1105,994,508,469,853,926,1205,902,1262,544,125,841,684,969,919,844,809,918,1195,1461,1605,1291,1575,1668,1748,1391,1280,1313,1703,1819,2675,388,322,255,283,453,572,825,887,852,496,579,364,593,577,298,277,373,616,887,971,885,622,752,863,725,713,1000,896,868,570,271,429,359,335,92,499,244,504,0,713,489,670,638,709,546,590,556,1011,775,890,933,945,1021,1142,1467,1130,1249,1236,1464,1406,1386,1412,1472,1499,1352,1349,1130,1114,867,912,923,936,958,1089,1163,759,1024,1407,1430,1669,1804,1237,1484,1417,,1051,991,798,1258,1242,807,1070,810,772,535,549,484,585],
  [836,703,918,1044,1053,758,1208,1190,828,933,912,1166,1114,1172,1370,1073,929,848,1388,1344,1491,1491,1818,1707,1185,1133,741,1152,1209,501,1383,721,674,851,627,807,1346,1225,412,276,654,1057,1108,750,1059,1140,1240,988,889,964,1227,1314,2590,760,824,968,704,880,1262,1501,1558,1524,1172,1244,1077,1265,1131,1011,921,1007,993,1267,1352,1266,925,851,750,747,698,781,848,790,372,646,714,607,579,805,751,482,717,713,0,228,617,610,810,757,775,768,894,788,1116,673,1171,1247,1279,1569,1321,1181,1151,1634,1552,1432,1526,1388,1415,1267,1265,1045,1030,466,512,405,357,538,651,760,299,735,1004,1027,1160,1296,696,956,901,,1763,1703,1511,1970,1954,1520,1778,1523,1484,1248,1262,1196,1297],
  [991,845,956,866,841,534,983,1370,1007,1075,1002,1346,890,993,1191,894,705,624,1164,1120,1266,1267,1594,1483,960,909,601,928,1069,429,1243,498,450,728,508,794,1168,1047,554,433,833,1199,1288,929,1238,1320,1419,1130,1031,1106,1407,1494,2450,582,600,744,479,656,1038,1277,1334,1300,948,1020,853,1082,953,787,743,829,815,1089,1173,1088,762,724,691,620,571,817,783,730,302,468,535,428,355,581,572,258,539,488,228,0,404,385,614,533,551,544,754,639,892,561,947,1023,1139,1429,1131,1041,1012,1465,1408,1292,1386,1248,1275,1128,1125,905,890,395,440,442,537,690,818,902,441,841,1146,1169,1340,1476,876,1135,1081,,1539,1479,1286,1746,1730,1296,1554,1298,1260,1024,1038,972,1073],
  [1357,1236,1347,1101,893,306,893,1711,1349,1466,1392,1687,557,1138,1336,1004,721,514,1118,1044,1195,1196,1522,1434,870,824,300,590,764,378,878,166,555,1119,899,1185,1520,1399,944,654,1175,1590,1629,1271,1580,1661,1760,1521,1422,1496,1748,1835,2145,934,453,761,388,403,948,1186,1248,1214,858,935,820,1135,1227,948,927,1023,1167,1441,1526,1440,1151,1114,1082,1011,961,1208,1174,1121,692,762,888,749,516,720,957,543,924,662,617,402,0,134,220,240,188,261,454,245,554,286,609,685,751,1086,749,735,706,1083,1025,987,1029,942,969,822,819,600,584,334,387,462,878,1059,1172,1281,831,1232,1536,1560,1681,1817,1217,1477,1422,,1490,1430,1238,1675,1659,1224,1463,1250,1189,980,973,910,997],
  [1363,1217,1328,1077,887,300,887,1722,1360,1447,1374,1699,638,1132,1329,998,715,508,1112,1038,1189,1189,1516,1428,864,818,419,675,887,461,1002,207,531,1100,880,1166,1458,1337,926,721,1186,1571,1641,1282,1591,1673,1772,1502,1403,1478,1759,1846,2268,872,447,755,382,403,941,1180,1242,1207,851,929,814,1129,1203,924,902,999,1104,1379,1463,1378,1098,1096,1063,992,943,1189,1155,1102,674,699,825,690,445,713,887,473,871,637,608,384,134,0,328,280,263,291,572,369,639,404,694,770,875,1208,871,859,830,1205,1147,1110,1153,1066,1093,945,943,723,708,412,469,542,890,1062,1184,1274,813,1213,1518,1541,1693,1828,1229,1488,1433,,1484,1424,1231,1668,1652,1218,1457,1244,1182,974,967,904,991],
  [1498,1446,1557,1143,933,346,933,1851,1489,1615,1603,1828,404,1178,1376,1045,761,532,1158,1085,1235,1236,1563,1474,910,851,263,435,629,510,693,191,627,1329,1109,1395,1603,1536,1155,786,1315,1739,1770,1411,1720,1801,1901,1692,1595,1687,1888,1975,2040,1057,457,801,429,331,988,1227,1276,1242,898,962,861,1176,1269,990,969,1065,1308,1579,1663,1577,1292,1325,1292,1221,1172,1418,1384,1331,903,881,1019,884,664,760,1081,676,1065,710,808,613,220,330,0,186,148,201,421,147,399,340,454,530,566,900,563,631,601,898,840,809,844,837,865,717,714,495,479,466,518,594,1016,1201,1314,1423,1042,1442,1685,1709,1822,1957,1358,1617,1562,,1531,1471,1278,1715,1699,1265,1504,1290,1229,1020,1013,951,1038],
  [1517,1371,1438,978,763,181,758,1887,1525,1601,1483,1864,360,1007,1205,874,590,350,984,911,1061,1062,1389,1300,735,669,423,398,677,605,733,86,462,1209,990,1275,1432,1371,1080,881,1351,1725,1806,1447,1756,1838,1937,1656,1557,1612,1925,2012,2157,891,275,624,263,166,812,1051,1094,1059,719,779,687,998,1104,825,803,900,1143,1413,1498,1412,1126,1205,1173,1102,1052,1299,1265,1212,828,715,853,718,498,592,915,511,899,545,762,538,240,279,186,0,79,23,582,329,362,503,417,493,614,938,601,721,728,936,878,857,884,954,997,899,897,677,662,560,613,688,1055,1215,1344,1428,967,1323,1671,1695,1858,1993,1394,1653,1598,,1357,1297,1104,1541,1525,1091,1330,1116,1055,846,839,777,864],
  [1514,1386,1484,1024,815,227,814,1868,1506,1616,1530,1845,385,1059,1257,926,642,420,1039,966,1116,1117,1444,1355,791,739,372,418,685,553,741,65,508,1256,1036,1322,1484,1417,1094,829,1332,1740,1787,1428,1737,1819,1918,1670,1572,1646,1906,1993,2165,938,345,682,310,230,869,1108,1164,1129,779,849,742,1057,1151,871,850,947,1189,1460,1544,1458,1173,1252,1219,1148,1099,1345,1311,1258,842,762,900,765,545,641,962,557,946,591,775,552,188,260,145,75,0,90,530,288,382,450,437,513,622,946,609,729,736,944,886,865,892,962,1005,858,855,636,621,508,561,636,1036,1216,1330,1439,981,1369,1686,1709,1839,1974,1375,1634,1579,,1412,1352,1159,1596,1580,1146,1385,1171,1110,901,894,832,919],
  [1529,1383,1447,988,772,191,767,1910,1548,1613,1493,1887,360,1017,1215,884,600,360,994,920,1071,1071,1398,1310,744,678,446,398,677,627,733,109,471,1219,999,1285,1441,1380,1092,903,1374,1737,1829,1470,1779,1861,1960,1668,1569,1622,1947,2035,2157,901,281,634,273,162,822,1061,1103,1069,728,789,696,1008,1114,835,813,910,1152,1423,1507,1421,1136,1215,1182,1111,1062,1308,1274,1221,840,725,863,728,508,601,925,520,909,554,774,550,263,297,203,24,96,0,604,346,362,526,417,493,613,938,601,720,727,935,878,857,884,954,997,917,914,695,679,583,636,711,1078,1227,1356,1440,979,1332,1683,1707,1881,2016,1417,1676,1621,,1366,1306,1114,1551,1535,1100,1339,1126,1065,856,849,786,873],
  [1512,1463,1705,1470,1260,673,1260,1865,1502,1629,1675,1841,652,1504,1702,1371,1088,881,1485,1411,1562,1562,1889,1801,1237,1191,165,684,599,523,773,532,953,1476,1257,1542,1917,1795,1206,800,1328,1753,1783,1424,1733,1815,1914,1705,1608,1701,1902,1989,1980,1330,820,1128,755,756,1314,1553,1615,1580,1224,1302,1187,1502,1596,1317,1295,1392,1563,1838,1922,1836,1511,1472,1440,1369,1319,1566,1532,1479,1048,1184,1284,1172,957,1086,1321,965,1287,1037,897,757,456,574,428,607,556,626,0,291,648,298,703,779,669,958,740,571,541,1024,941,822,915,777,804,657,654,435,419,479,532,607,1029,1214,1328,1436,1136,1516,1699,1722,1835,1971,1371,1631,1576,,1857,1797,1604,2041,2025,1591,1830,1616,1555,1347,1339,1277,1364],
  [1408,1359,1581,1208,998,411,998,1761,1398,1525,1571,1737,391,1242,1440,1109,826,619,1223,1149,1300,1300,1627,1539,975,929,129,422,570,419,680,270,691,1353,1133,1419,1667,1601,1102,695,1224,1649,1679,1320,1629,1711,1810,1601,1504,1597,1798,1885,1951,1121,558,866,493,474,1052,1291,1353,1318,962,1040,925,1240,1334,1055,1033,1130,1372,1643,1727,1642,1356,1349,1316,1245,1196,1442,1408,1355,927,945,1083,948,728,824,1145,740,1129,775,788,637,244,368,147,329,292,345,288,0,386,233,441,517,553,888,551,542,512,885,827,793,831,749,776,628,625,406,391,375,428,503,925,1110,1224,1332,1032,1412,1595,1618,1731,1866,1267,1526,1471,,1595,1535,1342,1779,1763,1329,1568,1354,1293,1085,1078,1015,1102],
  [1777,1728,1792,1315,1077,527,1066,2130,1768,1894,1837,2106,48,1321,1519,1188,904,663,1298,1225,1375,1376,1703,1614,1043,965,496,60,403,789,460,442,816,1564,1344,1630,1746,1708,1437,1065,1594,2018,2048,1690,1998,2080,2179,1971,1873,1966,2167,2254,1884,1241,565,938,613,435,1120,1359,1390,1355,1015,1076,1000,1312,1441,1162,1140,1237,1479,1750,1834,1749,1485,1559,1527,1456,1407,1653,1619,1566,1185,1065,1208,1072,853,912,1270,865,1254,886,1119,895,546,637,399,360,378,359,646,385,0,602,79,155,340,665,328,447,454,662,604,584,610,680,723,675,694,515,523,744,797,872,1294,1479,1593,1702,1324,1677,1964,1987,2100,2236,1636,1896,1841,,1671,1611,1418,1855,1839,1405,1644,1430,1369,1160,1153,1091,1178],
  [1248,1199,1458,1349,1139,552,1139,1601,1239,1365,1412,1578,607,1383,1581,1250,967,760,1364,1290,1441,1441,1768,1680,1116,1070,143,639,612,260,786,411,830,1280,1060,1346,1720,1599,942,536,1065,1489,1520,1161,1470,1552,1651,1442,1345,1438,1638,1726,1993,1134,699,1007,634,650,1193,1432,1494,1459,1103,1181,1066,1381,1475,1196,1174,1271,1367,1642,1726,1640,1315,1276,1244,1173,1123,1324,1335,1283,852,988,1088,975,787,965,1125,769,1091,916,663,561,286,404,325,486,435,507,297,233,603,0,658,734,682,972,753,584,554,1037,955,835,929,790,818,670,667,448,432,216,268,344,766,951,1064,1173,873,1253,1436,1459,1572,1707,1108,1367,1312,,1736,1676,1483,1920,1904,1470,1709,1495,1434,1226,1219,1156,1243],
  [1832,1783,1847,1370,1132,582,1121,2185,1823,1949,1893,2161,72,1376,1574,1243,960,718,1354,1280,1431,1431,1758,1670,1098,1020,551,98,459,844,515,497,871,1619,1399,1685,1801,1763,1493,1120,1649,2073,2103,1745,2054,2135,2235,2026,1929,2021,2222,2309,1939,1297,621,993,668,491,1176,1414,1445,1411,1070,1131,1056,1367,1496,1217,1195,1292,1535,1805,1890,1804,1540,1615,1582,1511,1462,1708,1674,1621,1241,1120,1263,1128,908,968,1325,920,1309,941,1175,951,602,692,455,415,433,414,702,441,79,657,0,189,395,720,383,502,509,717,660,639,666,736,778,730,749,570,578,799,852,927,1350,1534,1648,1757,1380,1732,2019,2043,2156,2291,1692,1951,1896,,1726,1666,1473,1910,1894,1460,1699,1485,1424,1216,1208,1146,1233],
  [1908,1859,1923,1446,1208,658,1197,2261,1899,2025,1968,2237,179,1452,1650,1319,1035,794,1429,1356,1506,1507,1834,1745,1174,1096,627,121,534,920,591,573,947,1695,1475,1761,1877,1839,1569,1196,1725,2149,2179,1821,2129,2211,2310,2102,2005,2097,2298,2385,2015,1372,696,1069,744,567,1251,1490,1521,1486,1146,1207,1132,1443,1572,1293,1271,1368,1610,1881,1966,1880,1616,1690,1658,1587,1538,1784,1750,1697,1316,1196,1339,1204,984,1043,1401,996,1385,1017,1250,1026,678,768,530,491,509,490,777,517,155,733,189,0,471,796,459,578,585,793,735,715,741,811,854,806,825,646,654,875,928,1003,1425,1610,1724,1833,1455,1808,2095,2119,2231,2367,1767,2027,1972,,1802,1742,1549,1986,1970,1536,1775,1561,1500,1291,1284,1222,1309],
  [1893,1844,2043,1566,1328,778,1317,2246,1884,2010,2057,2222,360,1573,1771,1439,1156,915,1550,1476,1627,1627,1954,1866,1294,1216,561,376,77,905,141,682,1067,1815,1595,1881,1997,1959,1587,1181,1710,2134,2164,1806,2115,2196,2295,2087,1990,2082,2283,2370,1557,1493,817,1190,865,687,1372,1611,1642,1607,1266,1327,1252,1564,1692,1413,1392,1488,1731,2002,2086,2000,1737,1811,1779,1708,1658,1905,1870,1817,1429,1317,1459,1324,1104,1164,1521,1117,1505,1137,1279,1138,750,874,567,611,618,610,669,553,340,680,395,471,0,326,157,121,128,367,306,257,292,354,397,349,368,300,337,860,913,988,1410,1595,1709,1818,1517,1897,2080,2104,2216,2352,1752,2012,1957,,1922,1862,1669,2107,2091,1656,1895,1682,1620,1412,1405,1342,1429],
  [2183,2134,2368,1891,1652,1102,1642,2536,2173,2300,2346,2512,685,1897,2095,1764,1480,1239,1874,1800,1951,1952,2279,2190,1619,1541,851,700,367,1195,185,1007,1392,2140,1920,2206,2322,2284,1877,1471,2000,2424,2454,2096,2404,2486,2585,2376,2279,2372,2573,2660,1556,1817,1141,1514,1189,1011,1696,1935,1966,1931,1591,1651,1576,1888,2017,1738,1716,1813,2055,2326,2410,2325,2061,2135,2103,2032,1982,2229,2195,2142,1719,1641,1783,1648,1428,1488,1845,1441,1830,1462,1568,1428,1084,1202,901,936,943,934,959,887,664,969,719,795,326,0,474,410,417,488,212,256,179,353,395,521,569,590,627,1150,1203,1278,1700,1885,1999,2107,1807,2187,2370,2393,2506,2642,2042,2302,2247,,2247,2186,1994,2431,2415,1980,2220,2006,1945,1736,1729,1667,1754],
  [1942,1893,2031,1554,1316,766,1305,2295,1933,2059,2077,2271,348,1560,1758,1427,1144,902,1538,1464,1615,1615,1942,1854,1282,1204,631,364,221,954,269,670,1055,1803,1583,1869,1985,1947,1636,1230,1759,2183,2213,1855,2163,2245,2344,2136,2039,2131,2332,2419,1701,1481,805,1177,852,675,1360,1598,1629,1595,1254,1315,1240,1551,1680,1401,1379,1476,1719,1989,2074,1988,1724,1799,1766,1695,1646,1892,1858,1805,1425,1304,1447,1312,1092,1152,1509,1104,1493,1125,1319,1135,747,865,564,599,606,598,739,550,328,749,383,459,157,474,0,264,271,469,414,401,420,498,540,492,511,444,481,909,962,1037,1459,1644,1758,1867,1564,1916,2129,2152,2265,2401,1801,2061,2006,,1910,1850,1657,2094,2078,1644,1883,1669,1608,1400,1392,1330,1417],
  [1795,1746,1988,1673,1435,885,1425,2148,1786,1912,1959,2124,468,1680,1878,1547,1263,1022,1657,1583,1734,1734,2061,1973,1401,1324,463,483,50,807,225,784,1175,1760,1540,1826,2104,2066,1489,1083,1612,2036,2066,1708,2016,2098,2197,1989,1892,1984,2185,2272,1547,1600,924,1297,972,794,1479,1718,1749,1714,1374,1434,1359,1671,1800,1520,1499,1596,1838,2109,2193,2107,1794,1755,1723,1652,1603,1849,1815,1762,1331,1424,1566,1431,1211,1271,1604,1224,1570,1244,1180,1040,740,858,631,719,726,717,571,542,447,581,502,578,120,410,264,0,73,476,393,337,376,345,372,279,296,202,239,762,815,890,1312,1497,1611,1720,1419,1799,1982,2006,2118,2254,1654,1914,1859,,2029,1969,1777,2214,2198,1763,2002,1789,1728,1519,1512,1449,1536],
  [1765,1716,1958,1681,1442,892,1432,2118,1756,1882,1929,2095,475,1687,1885,1554,1270,1029,1664,1590,1741,1742,2069,1980,1409,1331,433,490,58,777,232,754,1175,1730,1510,1796,2112,2049,1459,1053,1582,2006,2037,1678,1987,2069,2168,1959,1862,1955,2155,2242,1505,1584,931,1304,977,801,1486,1725,1756,1721,1381,1441,1366,1678,1807,1528,1506,1603,1817,2091,2176,2090,1764,1726,1693,1622,1573,1820,1785,1732,1302,1429,1538,1425,1211,1278,1575,1219,1541,1252,1151,1010,710,828,601,726,733,724,541,513,454,552,509,585,128,417,272,73,0,483,400,289,383,302,330,236,253,172,209,733,785,861,1283,1468,1581,1690,1390,1770,1953,1976,2089,2224,1625,1884,1829,,2037,1976,1784,2221,2205,1770,2010,1796,1735,1526,1519,1457,1544],
  [2248,2199,2365,1888,1650,1100,1639,2601,2239,2365,2411,2577,682,1895,2093,1761,1478,1237,1872,1798,1949,1949,2276,2188,1616,1538,916,698,432,1260,294,1004,1389,2137,1917,2203,2319,2281,1942,1536,2065,2489,2519,2161,2470,2551,2651,2442,2345,2437,2638,2725,1760,1815,1139,1511,1186,1009,1694,1933,1963,1929,1588,1649,1574,1886,2014,1735,1714,1810,2053,2323,2408,2322,2059,2133,2100,2029,1980,2227,2192,2139,1759,1639,1781,1646,1426,1486,1843,1438,1827,1459,1634,1469,1081,1199,898,933,940,932,1024,885,662,1035,717,793,364,488,469,476,483,0,428,460,445,557,600,625,673,655,692,1215,1268,1343,1765,1950,2064,2173,1872,2250,2435,2459,2572,2707,2107,2367,2312,,2244,2184,1991,2428,2412,1978,2217,2003,1942,1734,1727,1664,1751],
  [2166,2117,2308,1831,1592,1042,1582,2519,2156,2283,2329,2495,625,1837,2035,1704,1420,1179,1814,1740,1891,1892,2219,2130,1559,1481,834,640,350,1177,210,947,1332,2080,1860,2146,2262,2224,1860,1453,1982,2407,2437,2078,2387,2469,2568,2359,2262,2355,2556,2643,1677,1757,1081,1454,1129,951,1636,1875,1906,1871,1531,1591,1516,1828,1957,1678,1656,1753,1995,2266,2350,2265,2001,2075,2043,1972,1922,2169,2135,2082,1701,1581,1723,1588,1368,1428,1785,1381,1770,1402,1551,1410,1024,1142,841,876,883,874,941,827,604,952,659,735,303,212,414,393,400,428,0,377,332,473,516,541,589,572,610,1133,1186,1261,1683,1868,1982,2090,1790,2170,2353,2376,2489,2624,2025,2284,2229,,2187,2126,1934,2371,2355,1920,2160,1946,1885,1676,1669,1607,1694],
  [2046,1997,2239,1810,1572,1022,1561,2399,2037,2163,2210,2375,604,1817,2015,1683,1400,1159,1794,1720,1871,1871,2198,2110,1538,1460,714,620,292,1058,167,926,1311,2011,1791,2077,2241,2203,1740,1334,1863,2287,2317,1959,2268,2349,2449,2240,2143,2235,2436,2523,1302,1737,1061,1434,1109,931,1616,1855,1886,1851,1511,1571,1496,1808,1936,1657,1636,1732,1975,2246,2330,2244,1981,2006,1974,1903,1854,2100,2066,2013,1582,1561,1703,1568,1348,1408,1765,1361,1749,1381,1432,1291,991,1109,811,855,863,854,822,794,584,833,639,715,257,257,401,338,289,461,377,0,102,98,141,363,411,432,470,1013,1066,1141,1563,1748,1862,1971,1670,2051,2233,2257,2370,2505,1905,2165,2110,,2166,2106,1913,2351,2335,1900,2139,1926,1864,1656,1649,1586,1673],
  [2140,2091,2314,1837,1598,1049,1588,2493,2130,2257,2303,2469,631,1843,2041,1710,1426,1185,1820,1747,1897,1898,2225,2136,1565,1487,808,646,332,1151,151,953,1338,2086,1866,2152,2268,2230,1834,1427,1956,2381,2411,2052,2361,2443,2542,2333,2236,2329,2530,2617,1404,1763,1087,1460,1135,957,1642,1881,1912,1877,1537,1598,1522,1834,1963,1684,1662,1759,2001,2272,2356,2271,2007,2081,2049,1978,1929,2175,2141,2088,1676,1587,1730,1594,1375,1434,1792,1387,1776,1408,1525,1385,1028,1148,845,882,889,881,915,831,610,926,666,741,292,179,420,376,383,445,332,102,0,200,243,457,505,525,564,1107,1160,1235,1657,1842,1956,2064,1764,2144,2327,2350,2463,2598,1999,2258,2203,,2193,2133,1940,2377,2361,1927,2166,1952,1891,1682,1675,1613,1700],
  [2001,1952,2194,1907,1668,1119,1658,2354,1992,2118,2165,2331,701,1913,2111,1780,1496,1255,1890,1816,1967,1968,2295,2206,1635,1557,669,716,346,1013,263,990,1408,1966,1746,2032,2338,2285,1695,1289,1818,2242,2273,1914,2223,2304,2404,2195,2098,2190,2391,2478,1205,1820,1157,1530,1205,1027,1712,1951,1982,1947,1607,1667,1592,1904,2033,1754,1732,1829,2053,2327,2412,2326,2000,1962,1929,1858,1809,2055,2021,1968,1538,1657,1773,1661,1445,1504,1810,1455,1777,1478,1387,1246,946,1064,837,952,959,951,777,749,680,788,736,811,354,353,498,345,302,557,474,98,200,0,45,306,354,387,426,969,1021,1097,1519,1704,1817,1926,1626,2006,2188,2212,2325,2460,1861,2120,2065,,2263,2203,2010,2447,2431,1997,2236,2022,1961,1752,1745,1683,1770],
  [2028,1979,2221,1950,1711,1158,1701,2381,2019,2145,2192,2358,744,1956,2154,1823,1539,1298,1933,1859,2010,2011,2337,2249,1678,1600,696,759,374,1040,306,1017,1439,1993,1773,2059,2381,2312,1722,1316,1845,2269,2300,1941,2250,2332,2431,2222,2125,2218,2418,2506,1233,1847,1200,1573,1240,1070,1755,1994,2025,1990,1650,1710,1635,1947,2076,1797,1775,1872,2080,2354,2439,2353,2027,1989,1956,1885,1836,2083,2048,1995,1565,1692,1801,1688,1474,1547,1838,1482,1804,1521,1414,1273,973,1091,864,995,1002,993,804,776,723,815,778,854,397,396,541,372,329,600,516,141,243,45,0,289,353,414,453,996,1048,1124,1546,1731,1844,1953,1653,2033,2216,2239,2352,2487,1888,2147,2092,,2306,2245,2053,2490,2474,2039,2278,2065,2004,1795,1788,1726,1813],
  [1881,1832,2074,1808,1598,1011,1598,2234,1872,1998,2045,2211,695,1842,2040,1709,1426,1219,1823,1749,1900,1900,2227,2139,1574,1529,549,711,280,893,373,870,1291,1846,1626,1912,2267,2165,1575,1169,1698,2122,2153,1794,2103,2184,2284,2075,1978,2070,2271,2358,1376,1700,1152,1465,1093,1022,1652,1891,1953,1918,1562,1640,1525,1840,1934,1655,1633,1730,1933,2207,2291,2206,1880,1842,1809,1738,1689,1935,1901,1848,1418,1545,1653,1541,1327,1424,1690,1335,1657,1374,1267,1126,826,944,717,899,862,915,657,629,675,668,730,806,348,522,492,279,236,625,542,363,457,305,289,0,69,234,273,849,901,977,1399,1584,1697,1806,1506,1886,2068,2092,2205,2340,1741,2000,1945,,2195,2135,1942,2379,2363,1929,2168,1954,1893,1685,1677,1615,1702],
  [1879,1830,2071,1805,1595,1008,1595,2231,1869,1995,2042,2208,715,1840,2038,1706,1423,1216,1820,1746,1897,1897,2224,2136,1572,1526,547,730,300,890,422,868,1289,1843,1623,1909,2264,2162,1572,1166,1695,2120,2150,1791,2100,2182,2281,2072,1975,2068,2269,2356,1442,1697,1155,1463,1090,1032,1649,1888,1950,1915,1559,1637,1522,1837,1931,1652,1630,1727,1930,2204,2289,2203,1878,1839,1807,1736,1686,1933,1898,1845,1415,1542,1651,1538,1324,1422,1688,1332,1654,1372,1264,1123,823,941,715,897,859,913,654,626,694,665,750,826,368,570,512,296,253,674,590,412,506,353,354,69,0,232,271,846,899,974,1396,1581,1694,1803,1503,1883,2066,2089,2202,2337,1738,1997,1942,,2192,2132,1939,2377,2361,1926,2165,1952,1891,1682,1675,1612,1699],
  [1659,1610,1852,1586,1376,788,1375,2012,1650,1776,1823,1988,554,1620,1818,1487,1203,997,1600,1527,1677,1678,2005,1917,1352,1307,327,582,230,671,404,648,1069,1624,1404,1690,2045,1943,1353,947,1476,1900,1930,1572,1881,1962,2062,1853,1756,1848,2049,2136,1589,1478,935,1243,871,812,1430,1669,1731,1696,1340,1417,1303,1618,1712,1433,1411,1508,1710,1985,2069,1984,1658,1619,1587,1516,1467,1713,1679,1626,1195,1323,1431,1319,1105,1202,1468,1113,1434,1152,1045,904,604,722,495,677,640,693,435,407,546,446,602,677,300,589,444,202,172,655,572,431,525,387,414,235,232,0,40,626,679,754,1176,1361,1475,1584,1283,1664,1846,1870,1983,2118,1518,1778,1723,,1973,1913,1720,2157,2141,1707,1946,1732,1671,1462,1455,1393,1480],
  [1643,1594,1836,1569,1359,772,1359,1996,1634,1760,1807,1972,564,1604,1802,1471,1187,981,1584,1511,1661,1662,1989,1900,1336,1291,311,592,267,655,441,632,1053,1608,1388,1674,2029,1927,1337,931,1460,1884,1914,1556,1865,1946,2046,1837,1740,1832,2033,2120,1629,1462,919,1227,855,796,1414,1653,1715,1680,1324,1401,1287,1602,1695,1416,1395,1492,1694,1969,2053,1968,1642,1603,1571,1500,1451,1697,1663,1610,1179,1307,1415,1303,1089,1186,1452,1096,1418,1136,1029,888,588,706,479,661,624,677,419,390,556,430,611,687,337,627,481,239,209,692,610,471,564,426,453,274,271,41,0,610,663,738,1160,1345,1459,1568,1267,1648,1830,1854,1966,2102,1502,1762,1707,,1957,1897,1704,2141,2125,1691,1930,1716,1655,1446,1439,1377,1464],
  [1036,987,1245,1254,1215,627,1215,1389,1027,1153,1200,1365,762,1381,1579,1283,1042,836,1439,1366,1516,1517,1844,1756,1191,1146,336,793,805,54,979,489,812,1116,896,1160,1556,1435,730,324,853,1277,1307,949,1258,1339,1439,1230,1133,1225,1426,1513,2186,970,774,1082,710,726,1269,1508,1570,1535,1179,1257,1142,1457,1341,1167,1131,1217,1203,1477,1562,1476,1150,1112,1079,1008,959,1112,1171,1118,688,856,924,817,702,961,961,638,927,869,467,396,336,411,471,563,511,584,490,388,757,228,813,888,875,1164,922,777,747,1230,1147,1028,1121,983,1010,863,860,641,625,0,64,131,553,738,852,961,660,1041,1223,1247,1359,1495,895,1155,1100,,1812,1752,1559,1996,1980,1546,1785,1571,1510,1301,1294,1232,1319],
  [1080,1031,1290,1297,1265,679,1266,1433,1071,1197,1244,1410,814,1425,1623,1326,1094,887,1491,1417,1568,1569,1895,1807,1243,1197,388,845,856,25,1030,540,855,1160,940,1204,1600,1478,774,368,897,1322,1352,993,1302,1384,1483,1274,1177,1270,1470,1558,2237,1013,826,1134,761,777,1321,1559,1621,1587,1231,1308,1193,1505,1385,1210,1175,1260,1246,1521,1605,1519,1194,1155,1123,1052,1002,1156,1215,1162,731,899,967,860,745,1004,1004,682,970,912,511,440,388,467,522,615,562,636,541,439,809,280,864,940,926,1216,973,828,799,1282,1199,1079,1173,1035,1062,914,912,692,677,61,0,124,598,783,896,1005,705,1085,1268,1291,1404,1539,940,1199,1144,,1863,1803,1611,2048,2032,1597,1836,1623,1562,1353,1346,1283,1371],
  [979,930,1188,1299,1276,755,1342,1331,969,1096,1142,1308,889,1427,1625,1328,1140,963,1567,1493,1644,1644,1971,1883,1319,1273,463,921,932,99,1106,616,872,1162,942,1102,1602,1481,672,266,795,1220,1250,891,1200,1282,1381,1172,1075,1168,1369,1456,2313,1016,902,1178,837,853,1396,1635,1697,1662,1306,1384,1269,1516,1387,1221,1177,1262,1248,1523,1607,1521,1196,1157,1062,1054,1005,1054,1171,1112,711,901,969,862,761,1015,1006,692,972,923,406,442,464,540,598,691,638,712,617,515,885,356,940,1016,1002,1292,1049,904,874,1357,1275,1155,1249,1110,1138,990,987,768,753,131,124,0,496,681,794,903,603,983,1166,1189,1302,1437,838,1097,1042,,1939,1879,1686,2123,2108,1673,1912,1699,1637,1429,1422,1359,1446],
  [487,438,701,1142,1194,1063,1448,842,479,604,651,818,1312,1313,1501,1214,1160,1100,1611,1575,1722,1722,2049,1930,1425,1373,886,1343,1354,588,1528,983,918,733,594,653,1353,1230,222,255,305,728,760,402,710,792,891,681,584,677,879,966,2735,874,1103,1199,983,1190,1502,1741,1799,1764,1412,1484,1308,1406,1206,1180,1063,1126,1027,1273,1357,1271,901,810,612,707,653,604,721,662,444,787,822,748,870,1036,785,736,761,953,359,539,880,891,1020,1058,1039,1079,1039,937,1307,778,1362,1438,1424,1714,1471,1326,1297,1780,1697,1577,1671,1533,1560,1412,1410,1190,1175,553,599,496,0,190,303,412,185,520,674,698,812,948,348,608,553,,1986,1926,1733,2201,2186,1751,2014,1745,1715,1471,1493,1427,1528],
  [390,317,580,1082,1145,1078,1443,777,465,505,530,754,1497,1260,1431,1167,1176,1115,1562,1528,1673,1674,2001,1880,1420,1389,1071,1528,1539,774,1714,1156,933,654,533,574,1282,1160,169,440,291,629,709,413,672,754,850,572,475,556,814,924,2920,813,1119,1214,998,1205,1468,1730,1814,1779,1428,1499,1263,1359,1135,1131,1016,1065,957,1202,1287,1201,840,733,533,630,576,499,642,584,505,780,762,763,919,1051,724,751,700,968,531,686,1052,1063,1206,1209,1212,1220,1225,1123,1492,963,1547,1623,1609,1899,1657,1511,1482,1965,1882,1762,1856,1718,1745,1598,1595,1376,1360,738,784,681,189,0,185,304,262,396,575,599,770,906,367,569,511,,1937,1877,1684,2153,2137,1702,1967,1696,1667,1421,1444,1380,1481],
  [230,214,477,1156,1264,1207,1563,636,345,345,426,612,1610,1325,1478,1287,1304,1244,1681,1647,1792,1793,2120,2000,1540,1517,1184,1641,1653,887,1827,1269,1062,700,627,581,1329,1207,294,553,167,469,568,293,535,625,708,412,315,444,673,783,3034,933,1247,1343,1127,1334,1588,1850,1942,1908,1556,1628,1382,1463,1182,1250,1135,1184,1004,1249,1333,1248,911,780,579,677,623,468,688,629,638,899,881,892,1048,1180,843,880,819,1097,645,815,1166,1177,1319,1338,1325,1349,1338,1236,1605,1077,1661,1737,1723,2012,1770,1625,1595,2078,1995,1876,1969,1831,1858,1711,1708,1489,1473,851,897,795,302,185,0,143,380,309,415,439,629,765,254,441,370,,2056,1996,1803,2272,2256,1822,2086,1816,1786,1541,1564,1500,1601],
  [107,227,441,1162,1315,1283,1614,528,329,217,351,504,1717,1332,1484,1337,1381,1320,1732,1698,1843,1844,2171,2051,1590,1594,1292,1749,1760,994,1934,1376,1138,706,652,575,1335,1213,370,661,196,341,460,303,430,554,603,285,188,326,565,677,3141,980,1324,1397,1203,1410,1639,1901,2019,1984,1633,1704,1433,1469,1188,1301,1186,1196,1010,1255,1340,1254,917,786,585,683,629,432,694,635,720,976,931,968,1124,1256,871,956,896,1173,752,901,1273,1276,1426,1424,1432,1435,1445,1343,1713,1184,1768,1844,1830,2120,1877,1732,1702,2185,2103,1983,2077,1939,1966,1818,1815,1596,1581,959,1004,902,409,302,142,0,476,315,287,311,524,659,294,388,272,,2107,2047,1854,2323,2307,1873,2137,1866,1837,1592,1615,1551,1652],
  [562,416,631,974,1011,880,1265,943,613,646,624,920,1318,1130,1328,1031,978,917,1429,1393,1539,1540,1867,1747,1242,1191,990,1356,1458,695,1632,926,735,623,425,543,1184,1061,124,361,439,770,875,535,838,920,1016,700,602,676,980,1090,2839,705,921,1017,801,1007,1320,1559,1616,1582,1230,1302,1126,1224,1037,997,880,957,858,1104,1188,1102,732,648,502,545,495,495,611,553,261,605,653,565,689,854,616,553,592,770,299,438,832,813,1042,961,979,972,1143,1037,1320,884,1375,1451,1528,1818,1559,1430,1401,1884,1801,1681,1775,1637,1664,1516,1514,1294,1279,659,705,602,180,260,380,473,0,448,716,739,937,1072,482,736,677,,1804,1743,1551,2019,2003,1569,1832,1563,1533,1288,1311,1245,1346],
  [337,116,224,897,1050,1157,1349,698,580,376,191,740,1678,1067,1219,1073,1135,1194,1467,1433,1579,1579,1906,1786,1326,1420,1376,1715,1845,1079,2019,1321,1012,441,387,313,1070,948,344,746,425,500,695,540,665,790,838,428,306,320,743,859,3226,715,1198,1132,1078,1284,1374,1636,1767,1733,1382,1555,1168,1205,924,1036,921,931,745,990,1075,989,652,522,320,418,365,191,429,371,642,769,666,849,999,1095,606,831,640,1027,736,842,1237,1218,1447,1323,1367,1333,1530,1428,1679,1269,1735,1810,1915,2204,1919,1817,1787,2253,2187,2068,2162,2023,2051,1903,1900,1681,1665,1043,1089,987,515,395,308,314,450,0,446,470,759,894,512,623,507,,1842,1782,1589,2058,2042,1608,1872,1602,1572,1327,1350,1286,1387],
  [192,365,545,1294,1446,1525,1745,348,448,73,426,423,1985,1463,1615,1469,1531,1562,1864,1829,1975,1975,2302,2182,1722,1816,1559,2017,2028,1262,2202,1631,1380,837,783,707,1466,1344,612,929,383,151,397,435,395,549,568,115,199,279,393,509,3409,1111,1566,1528,1445,1652,1770,2032,2163,2129,1778,1946,1564,1601,1320,1432,1317,1328,1141,1386,1471,1385,1048,918,716,814,761,564,825,767,962,1165,1063,1210,1366,1491,1002,1198,1036,1415,1004,1143,1537,1518,1694,1666,1684,1677,1713,1611,1981,1452,2036,2112,2098,2388,2145,2000,1970,2453,2371,2251,2345,2206,2234,2086,2083,1864,1848,1227,1272,1170,677,575,415,287,718,446,0,113,446,557,430,415,302,,2239,2178,1986,2454,2438,2004,2269,1998,1968,1723,1746,1682,1783],
  [216,389,569,1317,1470,1549,1769,264,464,100,450,342,2009,1487,1639,1492,1555,1586,1887,1853,1998,1999,2326,2206,1745,1840,1583,2040,2051,1286,2226,1655,1404,861,807,730,1490,1368,636,952,406,108,367,459,377,531,547,142,248,303,311,428,3432,1135,1589,1552,1469,1676,1794,2056,2187,2152,1801,1970,1588,1624,1343,1456,1341,1351,1165,1410,1494,1409,1072,941,740,838,784,587,849,790,986,1189,1086,1234,1390,1515,1025,1222,1060,1439,1028,1167,1561,1542,1718,1690,1707,1701,1737,1635,2004,1475,2059,2135,2121,2411,2169,2023,1994,2477,2394,2274,2368,2230,2257,2110,2107,1888,1872,1250,1296,1193,701,599,439,310,742,470,113,0,364,476,454,424,312,,2262,2202,2009,2478,2462,2028,2292,2021,1992,1747,1770,1706,1807],
  [436,678,847,1606,1759,1788,2058,158,412,427,728,93,2106,1775,1928,1781,1844,1825,2176,2142,2287,2288,2615,2495,2034,2099,1680,2137,2149,1383,2323,1765,1643,1150,1096,1019,1779,1657,875,1049,503,356,168,472,162,333,294,477,575,581,140,184,3530,1424,1829,1841,1708,1915,2083,2345,2476,2441,2090,2209,1877,1913,1632,1745,1630,1640,1454,1699,1783,1698,1361,1230,1029,1127,1073,876,1138,1079,1186,1478,1375,1473,1614,1761,1314,1461,1349,1678,1141,1321,1661,1672,1815,1840,1821,1861,1834,1732,2101,1572,2156,2232,2219,2508,2266,2120,2091,2574,2491,2371,2465,2327,2354,2207,2204,1985,1969,1347,1393,1290,798,761,632,524,927,759,447,366,0,222,499,292,302,,2551,2491,2298,2767,2751,2317,2581,2310,2281,2036,2059,1995,2096],
  [585,825,948,1753,1906,1937,2204,220,518,535,829,292,2255,1922,2075,1928,1991,1974,2323,2289,2434,2435,2761,2641,2181,2248,1829,2286,2298,1532,2472,1914,1792,1297,1243,1166,1926,1803,1024,1198,652,507,387,592,264,309,77,578,684,681,167,62,3679,1571,1978,1988,1857,2064,2229,2491,2623,2588,2237,2358,2024,2060,1779,1892,1777,1787,1600,1846,1930,1844,1507,1377,1176,1274,1220,1023,1285,1226,1335,1625,1522,1622,1763,1910,1461,1610,1495,1827,1290,1470,1810,1821,1964,1989,1970,2010,1983,1881,2250,1721,2305,2381,2368,2657,2415,2269,2240,2723,2640,2521,2614,2476,2503,2356,2353,2134,2118,1496,1542,1440,947,910,781,673,1076,906,556,475,223,0,619,381,451,,2698,2638,2445,2914,2898,2463,2728,2457,2428,2182,2205,2141,2242],
  [247,417,680,1359,1472,1367,1753,567,145,364,607,544,1661,1529,1681,1495,1465,1405,1890,1855,2001,2001,2328,2208,1729,1678,1235,1692,1703,938,1878,1320,1222,903,835,784,1532,1410,485,604,104,466,477,56,379,461,569,448,424,567,605,644,3084,1141,1408,1504,1288,1495,1796,2046,2103,2069,1717,1789,1590,1667,1386,1458,1343,1393,1207,1452,1537,1451,1114,984,782,880,827,671,891,833,749,1092,1089,1053,1177,1341,1052,1041,1028,1257,696,875,1216,1227,1370,1395,1376,1416,1389,1287,1656,1127,1711,1787,1773,2063,1821,1675,1646,2129,2046,1926,2020,1882,1909,1762,1759,1540,1524,902,948,845,353,373,253,295,490,512,434,458,514,626,0,276,278,,2265,2204,2012,2480,2464,2030,2295,2024,1994,1749,1772,1708,1809],
  [309,551,758,1479,1632,1606,1931,421,150,354,668,343,1919,1648,1801,1654,1704,1643,2049,2015,2160,2161,2488,2368,1907,1917,1493,1950,1962,1196,2136,1578,1461,1023,969,892,1652,1530,693,862,316,328,264,243,138,214,328,441,484,605,429,405,3343,1297,1647,1714,1527,1733,1956,2218,2342,2308,1956,2028,1750,1786,1505,1618,1503,1513,1327,1572,1656,1571,1234,1103,902,1000,946,749,1011,952,998,1299,1248,1291,1426,1580,1187,1279,1219,1496,954,1134,1474,1485,1628,1653,1634,1674,1647,1545,1914,1385,1969,2045,2032,2321,2079,1933,1904,2387,2304,2184,2278,2140,2167,2020,2017,1798,1782,1160,1206,1104,611,573,445,396,740,632,424,424,293,384,274,0,171,,2424,2364,2171,2640,2624,2189,2454,2183,2154,1909,1931,1868,1969],
  [185,427,634,1355,1508,1532,1807,330,201,232,544,306,1844,1524,1677,1530,1593,1569,1925,1891,2036,2037,2364,2244,1783,1843,1418,1875,1886,1121,2061,1503,1387,899,845,768,1528,1406,619,787,241,229,250,236,208,333,381,319,360,483,367,456,3267,1173,1573,1590,1452,1659,1832,2094,2225,2190,1839,1953,1626,1662,1381,1494,1379,1389,1203,1448,1532,1447,1110,979,778,876,822,625,887,828,924,1225,1124,1217,1352,1505,1063,1205,1098,1422,879,1058,1399,1410,1553,1578,1559,1599,1572,1470,1839,1310,1894,1970,1956,2246,2004,1858,1829,2312,2229,2109,2203,2065,2092,1945,1942,1723,1707,1085,1131,1028,536,499,370,272,665,508,302,311,302,438,263,163,0,,2300,2240,2047,2516,2500,2065,2330,2059,2030,1785,1807,1744,1845],
  [,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],
  [2193,1972,1982,1172,921,1263,793,2553,2426,2232,2062,2596,1747,997,1074,1006,912,1083,503,687,667,522,386,61,786,1010,1746,1784,2063,1928,2119,1436,1231,1634,1547,1796,1382,1519,1872,2037,2248,2356,2551,2374,2521,2646,2694,2284,2162,2191,2598,2715,3543,1200,1180,873,1186,1311,780,1042,1173,1138,913,1091,790,839,1194,1060,1071,1149,1274,1557,1517,1560,1410,1531,1689,1551,1539,1840,1702,1684,1680,1270,1250,1466,1411,1030,1325,1362,1337,1119,1831,1607,1563,1562,1602,1431,1483,1441,1904,1668,1748,1825,1803,1879,2000,2325,1988,2107,2114,2322,2264,2243,2270,2340,2383,2245,2242,2022,2007,1883,1936,2011,2040,2005,2127,2170,1862,1906,2302,2326,2615,2750,2330,2479,2363,,0,132,321,539,620,767,1067,501,598,630,606,668,657],
  [2157,1936,1946,1136,885,1227,757,2518,2390,2196,2027,2560,1711,961,1038,970,876,1047,467,651,702,480,407,75,751,975,1710,1748,2027,1892,2084,1401,1195,1598,1511,1761,1346,1483,1836,2001,2212,2320,2515,2338,2485,2610,2658,2249,2126,2155,2563,2679,3508,1164,1144,837,1150,1276,744,1006,1137,1102,877,1055,755,803,1158,1024,1036,1113,1238,1521,1481,1524,1374,1495,1653,1516,1503,1805,1666,1648,1644,1235,1214,1430,1375,994,1289,1326,1301,1083,1796,1572,1527,1526,1566,1395,1447,1405,1868,1632,1712,1790,1768,1843,1964,2289,1952,2071,2078,2286,2228,2208,2234,2304,2347,2209,2206,1987,1971,1848,1900,1976,2004,1969,2091,2134,1827,1870,2266,2290,2579,2714,2294,2444,2328,,131,0,286,559,640,731,1066,432,555,594,570,633,621],
  [1877,1656,1666,856,605,947,477,2238,2110,1916,1747,2280,1431,681,758,691,596,767,187,372,422,207,557,225,471,695,1430,1468,1748,1612,1804,1121,915,1318,1231,1481,1066,1203,1556,1721,1932,2040,2235,2058,2205,2330,2378,1969,1846,1875,2283,2399,3228,884,864,557,870,996,464,726,857,823,597,775,475,523,878,744,756,833,958,1241,1201,1244,1094,1215,1373,1236,1224,1525,1386,1368,1364,955,934,1150,1095,714,1009,1047,1021,803,1516,1292,1247,1246,1286,1115,1167,1125,1588,1352,1432,1510,1488,1563,1684,2009,1672,1791,1798,2006,1948,1928,1954,2024,2067,1929,1926,1707,1691,1568,1620,1696,1724,1689,1811,1854,1547,1591,1987,2010,2299,2434,2014,2164,2048,,282,222,0,710,791,451,786,196,282,314,290,353,341],
  [2342,2121,2131,1354,1068,1383,899,2702,2575,2381,2211,2745,1867,1223,1300,1179,1052,1203,797,727,481,771,154,490,893,1117,1866,1904,2184,2048,2240,1557,1369,1793,1696,1945,1608,1746,2021,2178,2397,2505,2700,2523,2670,2795,2843,2433,2311,2340,2747,2864,3664,1349,1300,1013,1306,1432,886,1148,1279,1245,1019,1197,918,1065,1421,1209,1220,1297,1501,1783,1743,1787,1559,1690,1838,1700,1688,1989,1861,1843,1820,1419,1399,1607,1541,1170,1474,1503,1486,1259,1972,1748,1683,1682,1722,1551,1603,1561,2024,1788,1868,1946,1924,1999,2120,2445,2108,2227,2234,2442,2384,2364,2390,2460,2503,2365,2362,2143,2127,2004,2056,2132,2186,2154,2276,2319,2009,2055,2451,2475,2764,2899,2479,2628,2512,,540,561,753,0,389,598,881,889,683,768,723,796,743],
  [2326,2105,2115,1338,1052,1367,883,2686,2559,2365,2195,2728,1851,1207,1284,1163,1036,1187,781,710,465,755,236,571,876,1101,1850,1888,2167,2032,2223,1541,1353,1777,1680,1929,1592,1730,2004,2162,2381,2489,2684,2507,2654,2778,2827,2417,2295,2324,2731,2848,3648,1333,1284,997,1290,1415,870,1132,1263,1228,1003,1181,902,1049,1405,1193,1204,1281,1485,1767,1727,1771,1543,1673,1822,1684,1672,1973,1844,1827,1804,1403,1383,1590,1525,1154,1458,1487,1470,1243,1956,1732,1667,1666,1706,1535,1587,1545,2008,1772,1852,1930,1907,1983,2104,2429,2092,2211,2218,2426,2368,2348,2374,2444,2487,2349,2346,2127,2111,1988,2040,2116,2170,2138,2260,2303,1993,2039,2435,2459,2748,2883,2463,2612,2496,,621,641,834,389,0,582,865,873,667,752,707,780,726],
  [1887,1666,1676,900,613,929,444,2248,2120,1926,1757,2290,1412,768,845,724,597,748,342,272,111,316,439,632,438,662,1411,1449,1729,1593,1785,1102,914,1338,1241,1491,1153,1291,1566,1723,1942,2050,2245,2068,2215,2340,2388,1978,1856,1885,2293,2409,3209,894,845,558,851,977,431,693,824,790,564,742,463,610,966,754,765,842,1046,1328,1289,1332,1104,1235,1383,1245,1233,1534,1406,1388,1365,964,944,1152,1086,715,1019,1048,1031,804,1517,1293,1228,1227,1267,1096,1148,1106,1569,1333,1413,1491,1469,1545,1665,1990,1653,1772,1779,1987,1929,1909,1936,2005,2048,1910,1907,1688,1672,1549,1601,1677,1731,1699,1821,1864,1554,1600,1996,2020,2309,2444,2024,2174,2057,,688,628,435,591,575,0,515,434,228,314,268,341,288],
  [2149,1928,1937,1176,890,1161,606,2509,2382,2188,2018,2551,1644,1057,1166,1001,855,981,678,463,452,663,728,968,618,842,1643,1682,1961,1826,2017,1334,1150,1599,1502,1752,1474,1588,1827,1980,2204,2312,2507,2329,2476,2601,2649,2240,2117,2147,2554,2670,3441,1156,1078,816,1083,1209,586,853,984,950,744,902,721,931,1254,1015,1027,1118,1360,1630,1609,1629,1366,1496,1644,1507,1495,1796,1667,1649,1623,1226,1205,1409,1319,973,1281,1306,1292,1062,1775,1551,1460,1459,1500,1328,1381,1338,1802,1565,1646,1723,1701,1777,1897,2222,1885,2005,2012,2220,2162,2141,2168,2238,2281,2142,2139,1920,1905,1781,1834,1909,1989,1960,2082,2126,1811,1862,2258,2281,2570,2706,2285,2435,2319,,1024,964,771,880,864,515,0,770,575,593,552,615,564],
  [1889,1668,1678,868,617,960,488,2250,2122,1928,1759,2292,1443,693,770,703,608,779,207,362,413,157,693,361,482,706,1442,1481,1760,1624,1816,1133,928,1330,1243,1493,1078,1215,1568,1734,1945,2052,2247,2070,2217,2342,2390,1981,1858,1888,2295,2411,3240,896,877,569,882,1008,475,737,869,834,609,787,487,535,891,756,768,845,970,1253,1213,1256,1106,1227,1385,1248,1236,1537,1398,1380,1376,967,946,1162,1107,726,1022,1059,1033,815,1528,1304,1259,1258,1298,1127,1179,1137,1600,1364,1444,1522,1500,1576,1696,2021,1684,1803,1810,2018,1961,1940,1967,2037,2079,1941,1938,1719,1703,1580,1632,1708,1736,1701,1823,1866,1559,1603,1999,2022,2311,2447,2026,2176,2060,,417,357,191,845,877,442,777,0,233,326,302,365,332],
  [1852,1631,1641,864,578,893,409,2212,2085,1891,1721,2254,1377,733,810,689,562,713,282,236,199,103,527,469,402,627,1376,1414,1693,1558,1749,1066,879,1303,1206,1455,1118,1256,1530,1688,1907,2015,2210,2033,2180,2304,2353,1943,1821,1850,2257,2374,3173,859,810,523,816,941,396,658,789,754,529,707,428,575,931,719,730,807,1011,1293,1253,1296,1069,1199,1347,1210,1198,1499,1370,1353,1330,929,909,1116,1051,680,984,1013,996,769,1482,1258,1193,1192,1232,1061,1113,1071,1534,1298,1378,1455,1433,1509,1630,1955,1618,1737,1744,1952,1894,1873,1900,1970,2013,1875,1872,1652,1637,1513,1566,1642,1696,1664,1786,1829,1519,1565,1961,1984,2274,2409,1989,2138,2022,,525,465,283,679,663,228,575,233,0,278,233,306,252],
  [1604,1383,1393,619,332,681,218,1964,1837,1643,1473,2007,1164,479,577,430,323,501,186,137,277,278,604,502,206,428,1163,1202,1481,1346,1537,854,642,1055,958,1207,885,1022,1283,1448,1659,1767,1962,1785,1932,2057,2105,1695,1573,1602,2009,2126,2961,611,598,284,603,729,205,467,598,564,332,516,204,342,676,471,482,561,777,1060,1020,1063,821,952,1100,962,950,1251,1123,1105,1091,681,661,877,822,441,736,773,748,530,1242,1018,980,979,1020,848,901,858,1322,1085,1166,1243,1221,1297,1417,1742,1405,1524,1532,1740,1682,1661,1688,1758,1801,1662,1659,1440,1425,1301,1354,1429,1451,1416,1538,1581,1273,1317,1713,1737,2026,2161,1741,1890,1774,,558,498,305,757,741,306,595,317,271,0,56,78,102],
  [1625,1404,1414,638,351,674,192,1986,1858,1664,1495,2028,1158,518,628,463,336,494,170,95,234,235,562,478,186,410,1157,1195,1474,1339,1530,848,652,1076,979,1229,936,1065,1304,1461,1680,1788,1983,1806,1953,2078,2126,1717,1594,1623,2031,2147,2955,632,591,296,597,722,179,441,573,538,313,491,201,393,716,492,504,580,821,1107,1071,1106,842,973,1121,984,972,1273,1144,1126,1103,703,682,890,825,453,757,786,769,543,1255,1031,974,973,1013,842,894,852,1315,1079,1159,1237,1214,1290,1411,1736,1399,1518,1525,1733,1675,1655,1681,1751,1794,1656,1653,1434,1418,1295,1347,1423,1469,1437,1559,1602,1292,1339,1735,1758,2047,2182,1762,1912,1796,,534,474,281,714,698,263,553,294,228,55,0,79,60],
  [1566,1345,1355,590,304,611,169,1926,1799,1605,1435,1968,1094,473,611,415,272,431,221,161,307,308,635,537,146,358,1093,1132,1411,1276,1467,784,589,1017,920,1169,917,1005,1244,1398,1621,1729,1924,1747,1894,2019,2067,1657,1535,1564,1971,2088,2891,573,528,233,533,659,160,422,553,519,269,471,138,372,671,433,444,532,774,1048,1052,1046,783,913,1062,924,912,1213,1085,1067,1040,643,623,827,761,390,698,723,710,479,1192,968,910,910,950,778,831,788,1252,1015,1096,1173,1151,1227,1348,1672,1335,1455,1462,1670,1612,1591,1618,1688,1731,1592,1590,1370,1355,1231,1284,1359,1406,1378,1500,1543,1229,1279,1675,1699,1988,2123,1703,1852,1736,,593,533,340,787,771,337,615,352,301,78,79,0,114],
  [1666,1445,1455,679,392,702,207,2027,1899,1706,1536,2069,1185,560,669,504,374,521,222,108,259,259,586,520,211,435,1184,1223,1502,1366,1558,875,690,1117,1020,1270,977,1106,1345,1499,1722,1830,2025,1847,1994,2119,2167,1758,1635,1665,2072,2188,2982,674,619,334,624,750,194,456,587,553,337,506,239,434,757,533,545,621,863,1148,1112,1147,883,1014,1162,1025,1013,1314,1185,1167,1141,744,723,928,860,491,799,824,810,581,1293,1069,1001,1000,1040,869,921,879,1342,1106,1186,1264,1242,1318,1438,1763,1426,1545,1552,1760,1703,1682,1709,1779,1821,1683,1680,1461,1445,1322,1374,1450,1507,1478,1600,1644,1330,1380,1776,1799,2088,2224,1803,1953,1837,,577,516,324,738,722,288,566,323,252,96,54,117,0]
];
const ROAD_VIA = {"hampi":["NH48","NH50"],"goa":["NH48","NH748AA"],"udaipur":["NH48","NH50","NH561A"],"jaipur":["NH48","NH50","NH561A"],"varanasi":["NH44","NH30"],"rishikesh":["NH50","NH561A","NH52"],"kochi":["NH44","NH544H","NH544"],"puducherry":["NH75","NE7","SH4"],"mysuru":["NH275"],"gokarna":["NH48","NH766E"],"munnar":["NH44","NH544H","SH87"],"darjeeling":["NH16"],"jodhpur":["NH48","NH50","NH561A"],"jaisalmer":["NH48","NH50","NH561A"],"pushkar":["NH48","NH50","NH561A"],"agra":["NH50","NH561A","NH52"],"lucknow":["NH44","NH34"],"amritsar":["NH50","NH561A","NH52"],"shimla":["NH50","NH561A","NE-4"],"manali":["NH50","NH561A","NE-4"],"dharamshala":["NH50","NH561A","NE-4"],"leh":["NH50","NE-4"],"srinagar":["NH50","NH561A","NE-4"],"haridwar":["NH50","NH561A","NH52"],"nainital":["NH44","NH34"],"kolkata":["NH16"],"gangtok":["NH16"],"shillong":["NH16"],"puri":["NH16"],"kaziranga":["NH16"],"bodhgaya":["NH16","NH30","NH326"],"khajuraho":["NH44"],"mumbai":["NH48","NH50","NH561A"],"aurangabad":["NH48","NH50","NH52"],"mahabaleshwar":["NH48"],"kutch":["NH48","NH50","NH561A"],"diu":["NH48","NH50","NH561A"],"hyderabad":["NH44","SH9"],"visakhapatnam":["NH16"],"tirupati":["NH75","NE7","NH42"],"ooty":["NH275","NH766","NH181"],"kodaikanal":["NH44","NH544H","NH381A"],"mahabalipuram":["NH75","NE7","NH132B"],"madurai":["NH44"],"rameswaram":["NH44","NH536","NH87"],"kanyakumari":["NH44"],"coorg":["NH275"],"chikmagalur":["NH48","NH73","SH-07"],"udupi":["NH48","NH73","SH27"],"alappuzha":["NH544H","NH544","NH66"],"varkala":["NH44"],"ujjain":["NH48","NH50","NH561A"],"ayodhya":["NH44","NH30"],
  "mathura": ["NH50", "NE-4", "NH561A"],
  "prayagraj": ["NH44", "NH30", "NH34"],
  "kushinagar": ["NH44", "NH30", "NH34"],
  "mussoorie": ["NE-4", "NH50", "NH561A"],
  "kedarnath": ["NE-4", "NH50", "NH561A"],
  "badrinath": ["NE-4", "NH50", "NH561A"],
  "auli": ["NE-4", "NH50", "NH561A"],
  "jimcorbett": ["NE-4", "NH50", "NH561A"],
  "kausani": ["NH44", "NH34", "NH731K"],
  "delhi": ["NE-4", "NH50", "NH561A"],
  "bikaner": ["NH754K", "NH50", "NH561A"],
  "mountabu": ["NH50", "NH561A", "NH48"],
  "ranthambore": ["NH50", "NH561A", "NH52"],
  "bundi": ["NH50", "NH52", "NH561A"],
  "chittorgarh": ["NH50", "NH561A", "NH52"],
  "ahmedabad": ["NH50", "NH561A", "NH48"],
  "somnath": ["NH50", "NH561A", "NH51"],
  "dwarka": ["NH50", "NH561A", "NH48"],
  "gir": ["NH50", "NH561A", "NH48"],
  "kevadia": ["NH50", "NH561A", "NH48"],
  "silvassa": ["NH50", "NH561A", "NH48"],
  "pune": ["NH50", "NH48", "NH65"],
  "nashik": ["NH50", "NH561A", "NH48"],
  "shirdi": ["NH50", "NH561A", "NH48"],
  "kolhapur": ["NH48", "SH73", "NH75"],
  "alibaug": ["NH50", "NH48", "NH65"],
  "lonavala": ["NH50", "NH48", "NH65"],
  "tadoba": ["NH44", "NH163", "NH363"],
  "bhopal": ["NH548C", "NH50", "NH48"],
  "indore": ["NH50", "NH561A", "NH52"],
  "pachmarhi": ["NH44", "SH62", "NH547"],
  "bandhavgarh": ["NH44", "NH45", "SH68"],
  "gwalior": ["NH44", "NH547", "NH27"],
  "maheshwar": ["NH50", "NH561A", "NH48"],
  "jabalpur": ["NH44", "NH34", "SH9"],
  "omkareshwar": ["NH50", "NH52", "NH48"],
  "orchha": ["NH44", "NH34", "NH539"],
  "chitrakote": ["NH30", "NH16", "NH71"],
  "raipur": ["NH44", "NH353C", "NH930"],
  "ranchi": ["NH16", "NH26", "NH326"],
  "netarhat": ["NH44", "NH353C", "NH930"],
  "deoghar": ["NH16", "NH20", "NH720"],
  "patna": ["NH44", "NH353C", "NH130"],
  "rajgir": ["NH16", "NH26", "NH326"],
  "vaishali": ["NH44", "NH353C", "NH130"],
  "sundarbans": ["NH16", "NH71", "NE7"],
  "shantiniketan": ["NH16", "NH116A", "NH71"],
  "kalimpong": ["NH16", "NH116A", "NH12"],
  "digha": ["NH16", "NH71", "NE7"],
  "pelling": ["NH16", "NH116A", "NH12"],
  "lachung": ["NH16", "NH116A", "NH12"],
  "guwahati": ["NH16", "NH6", "NH71"],
  "majuli": ["NH16", "NH715", "NH27"],
  "manas": ["NH16", "NH116A", "NH12"],
  "sohra": ["NH16", "NH71", "NE7"],
  "dawki": ["NH16", "NH71", "NE7"],
  "tawang": ["NH16", "NH13", "NH715A"],
  "ziro": ["NH16", "NH15", "NH27"],
  "kohima": ["NH16", "NH27", "NH71"],
  "mokokchung": ["NH16", "NH27", "NH2"],
  "imphal": ["NH16", "NH37", "NH71"],
  "loktak": ["NH16", "NH37", "NH71"],
  "aizawl": ["NH16", "NH108", "NH71"],
  "reiek": ["NH16", "NH108", "NH71"],
  "agartala": ["NH16", "NH71", "NE7"],
  "neermahal": ["NH16", "NH71", "NE7"],
  "bhubaneswar": ["NH16", "NH71", "NE7"],
  "konark": ["NH16", "NH71", "NE7"],
  "chilika": ["NH16", "NH71", "NE7"],
  "vijayawada": ["NH16", "NH71", "NE7"],
  "srisailam": ["NH167K", "NH716G", "NH44"],
  "gandikota": ["NH716G", "NH44", "SH28"],
  "lepakshi": ["SH9", "SH-94", "MDR40"],
  "warangal": ["NH44", "NH163", "SH9"],
  "badami": ["NH48", "NH50", "NH367"],
  "kabini": ["NH275", "SH33", "NH150A"],
  "wayanad": ["NH766", "NH275", "MDR"],
  "thekkady": ["NH44", "NH183", "SH101"],
  "kovalam": ["NH44", "NH66", "NH844"],
  "chennai": ["NH75", "NH48", "NE7"],
  "thanjavur": ["NH136", "NH44", "NH79"],
  "yercaud": ["NH44", "NH844", "MDR563"],
  "agatti": ["NH275", "SH90", "SH36"],
  "gulmarg": ["NE-4", "NH44", "NH50"],
  "pahalgam": ["NE-4", "NH44", "NH50"],
  "jammu": ["NE-4", "NH50", "NH561A"],
  "nubra": ["NE-4", "NH50", "NH561A"],
  "pangong": ["NE-4", "NH3", "NH50"],
  "kasol": ["NE-4", "NH50", "NH561A"],
  "spiti": ["NE-4", "NH50", "NH561A"],
  "dalhousie": ["NE-4", "NH50", "NH561A"],
  "birbilling": ["NE-4", "NH50", "NH561A"],
  "patiala": ["NE-4", "NH50", "NH561A"],
  "chandigarh": ["NE-4", "NH50", "NH561A"],
  "kurukshetra": ["NE-4", "NH50", "NH561A"],
  "morni": ["NE-4", "NH50", "NH561A"]
};


/* What people actually drive and ride, with the fuel economy each maker claims.
   One row per claimed figure; `from` is the model year that claim applies from,
   so a 2019 Swift and a 2025 Swift do not get the same number. `to` is set only
   where a newer row replaces this one. Figures are petrol, best variant, as the
   maker publishes them (ARAI where the maker quotes ARAI). A diesel or CNG car
   will do better than this row says. */
const VEHICLES = {
  car: [
    { make: "Maruti Suzuki", model: "Swift", from: 2024, kmpl: 26.3 },
    { make: "Maruti Suzuki", model: "Dzire", from: 2024, kmpl: 26.1 },
    { make: "Maruti Suzuki", model: "Wagon R", from: 2022, kmpl: 25.2 },
    { make: "Maruti Suzuki", model: "Alto K10", from: 2022, kmpl: 24.9 },
    { make: "Maruti Suzuki", model: "S-Presso", from: 2019, kmpl: 25.3 },
    { make: "Maruti Suzuki", model: "Celerio", from: 2021, kmpl: 26.0 },
    { make: "Maruti Suzuki", model: "Baleno", from: 2022, kmpl: 24.8 },
    { make: "Maruti Suzuki", model: "Fronx", from: 2023, kmpl: 22.9 },
    { make: "Maruti Suzuki", model: "Brezza", from: 2022, kmpl: 20.8 },
    { make: "Maruti Suzuki", model: "Ertiga", from: 2022, kmpl: 20.5 },
    { make: "Maruti Suzuki", model: "XL6", from: 2022, kmpl: 20.9 },
    { make: "Maruti Suzuki", model: "Grand Vitara", from: 2022, kmpl: 21.1 },
    { make: "Maruti Suzuki", model: "Eeco", from: 2022, kmpl: 19.7 },
    { make: "Maruti Suzuki", model: "Jimny", from: 2023, kmpl: 16.9 },
    { make: "Hyundai", model: "i20", from: 2020, kmpl: 20.0 },
    { make: "Hyundai", model: "Venue", from: 2022, kmpl: 20.0 },
    { make: "Hyundai", model: "Creta", from: 2024, kmpl: 18.4 },
    { make: "Hyundai", model: "Exter", from: 2023, kmpl: 19.4 },
    { make: "Hyundai", model: "Grand i10 Nios", from: 2019, kmpl: 18.0 },
    { make: "Hyundai", model: "Aura", from: 2020, kmpl: 17.0 },
    { make: "Hyundai", model: "Verna", from: 2023, kmpl: 20.6 },
    { make: "Hyundai", model: "Alcazar", from: 2021, kmpl: 18.0 },
    { make: "Tata", model: "Nexon", from: 2023, kmpl: 17.4 },
    { make: "Tata", model: "Punch", from: 2021, kmpl: 20.09 },
    { make: "Tata", model: "Tiago", from: 2016, kmpl: 19.01 },
    { make: "Mahindra", model: "XUV 3XO", from: 2024, kmpl: 20.1 },
    { make: "Mahindra", model: "Scorpio-N", from: 2022, kmpl: 12.2 },
    { make: "Mahindra", model: "Thar Roxx", from: 2024, kmpl: 12.4 },
    { make: "Toyota", model: "Glanza", from: 2022, kmpl: 24.8 },
    { make: "Toyota", model: "Urban Cruiser Taisor", from: 2024, kmpl: 22.8 },
    { make: "Toyota", model: "Urban Cruiser Hyryder", from: 2022, kmpl: 21.1 },
    { make: "Toyota", model: "Rumion", from: 2023, kmpl: 20.5 },
    { make: "Toyota", model: "Innova Hycross", from: 2023, kmpl: 22.58 },
    { make: "Honda", model: "Amaze", from: 2024, kmpl: 19.5 },
    { make: "Honda", model: "Amaze", from: 2018, to: 2024, kmpl: 18.6 },
    { make: "Honda", model: "City", from: 2020, kmpl: 18.0 },
    { make: "Honda", model: "Elevate", from: 2023, kmpl: 16.6 },
    { make: "Kia", model: "Seltos", from: 2024, kmpl: 17.5 },
    { make: "Kia", model: "Syros", from: 2025, kmpl: 18.2 },
    { make: "Kia", model: "Carens Clavis", from: 2025, kmpl: 16.7 },
    { make: "Skoda", model: "Slavia", from: 2022, kmpl: 20.3 },
    { make: "Skoda", model: "Kushaq", from: 2021, kmpl: 19.7 },
    { make: "Skoda", model: "Kylaq", from: 2025, kmpl: 19.3 },
    { make: "Volkswagen", model: "Virtus", from: 2022, kmpl: 20.2 },
    { make: "Volkswagen", model: "Taigun", from: 2021, kmpl: 20.0 },
    { make: "Renault", model: "Kwid", from: 2026, kmpl: 22.5 },
    { make: "Renault", model: "Kwid", from: 2015, to: 2026, kmpl: 21.7 },
    { make: "Renault", model: "Triber", from: 2025, kmpl: 21.0 },
    { make: "Renault", model: "Kiger", from: 2025, kmpl: 20.38 },
    { make: "Renault", model: "Duster", from: 2026, kmpl: 19.4 },
    { make: "Nissan", model: "Magnite", from: 2024, kmpl: 19.9 },
    { make: "MG", model: "Astor", from: 2021, kmpl: 15.4 },
    { make: "MG", model: "Hector", from: 2023, kmpl: 13.94 },
    { make: "Citroen", model: "BasaltX", from: 2024, kmpl: 19.5 },
    { make: "Citroen", model: "C3X", from: 2025, kmpl: 19.3 },
    { make: "Citroen", model: "AircrossX", from: 2025, kmpl: 18.5 }
  ],
  bike: [
    { make: "Hero", model: "Splendor Plus", kind: "Motorcycle", from: 2020, kmpl: 70 },
    { make: "Hero", model: "HF Deluxe", kind: "Motorcycle", from: 2020, kmpl: 65 },
    { make: "Hero", model: "HF 100", kind: "Motorcycle", from: 2020, kmpl: 70 },
    { make: "Hero", model: "Passion Plus", kind: "Motorcycle", from: 2020, kmpl: 70 },
    { make: "Hero", model: "Glamour", kind: "Motorcycle", from: 2020, kmpl: 65 },
    { make: "Hero", model: "Super Splendor", kind: "Motorcycle", from: 2023, kmpl: 72 },
    { make: "Hero", model: "Xtreme 125R", kind: "Motorcycle", from: 2024, kmpl: 57 },
    { make: "Hero", model: "Xtreme 160R", kind: "Motorcycle", from: 2020, kmpl: 47.38 },
    { make: "Hero", model: "Xpulse 200 4V", kind: "Motorcycle", from: 2021, kmpl: 32.9 },
    { make: "Hero", model: "Xpulse 210", kind: "Motorcycle", from: 2025, kmpl: 40 },
    { make: "Hero", model: "Karizma XMR", kind: "Motorcycle", from: 2023, kmpl: 41.55 },
    { make: "Hero", model: "Destini 125", kind: "Scooter", from: 2020, kmpl: 60 },
    { make: "Hero", model: "Xoom 110", kind: "Scooter", from: 2023, kmpl: 53.4 },
    { make: "Hero", model: "Pleasure Plus", kind: "Scooter", from: 2020, kmpl: 50 },
    { make: "Honda", model: "Shine 125", kind: "Motorcycle", from: 2020, kmpl: 55 },
    { make: "Honda", model: "Shine 100", kind: "Motorcycle", from: 2023, kmpl: 65 },
    { make: "Honda", model: "SP 125", kind: "Motorcycle", from: 2020, kmpl: 63 },
    { make: "Honda", model: "Livo", kind: "Motorcycle", from: 2020, kmpl: 70 },
    { make: "Honda", model: "Unicorn", kind: "Motorcycle", from: 2020, kmpl: 60 },
    { make: "Honda", model: "SP160", kind: "Motorcycle", from: 2023, kmpl: 50 },
    { make: "Honda", model: "Hornet 2.0", kind: "Motorcycle", from: 2020, kmpl: 42.3 },
    { make: "Honda", model: "CB350", kind: "Motorcycle", from: 2021, kmpl: 35 },
    { make: "Honda", model: "CB350RS", kind: "Motorcycle", from: 2021, kmpl: 35 },
    { make: "Honda", model: "NX200", kind: "Motorcycle", from: 2023, kmpl: 35 },
    { make: "Honda", model: "Activa", kind: "Scooter", from: 2020, kmpl: 59.5 },
    { make: "Honda", model: "Activa 125", kind: "Scooter", from: 2020, kmpl: 47 },
    { make: "Honda", model: "Dio", kind: "Scooter", from: 2020, kmpl: 50 },
    { make: "Honda", model: "Dio 125", kind: "Scooter", from: 2023, kmpl: 48 },
    { make: "Bajaj", model: "Platina 100", kind: "Motorcycle", from: 2020, kmpl: 75 },
    { make: "Bajaj", model: "Platina 110", kind: "Motorcycle", from: 2020, kmpl: 70 },
    { make: "Bajaj", model: "CT 110X", kind: "Motorcycle", from: 2020, kmpl: 70 },
    { make: "Bajaj", model: "Pulsar 125", kind: "Motorcycle", from: 2020, kmpl: 57 },
    { make: "Bajaj", model: "Pulsar 150", kind: "Motorcycle", from: 2020, kmpl: 47.5 },
    { make: "Bajaj", model: "Pulsar N160", kind: "Motorcycle", from: 2022, kmpl: 59.11 },
    { make: "Bajaj", model: "Pulsar NS200", kind: "Motorcycle", from: 2020, kmpl: 40.36 },
    { make: "Bajaj", model: "Pulsar N250", kind: "Motorcycle", from: 2024, kmpl: 40 },
    { make: "Bajaj", model: "Avenger 220", kind: "Motorcycle", from: 2020, kmpl: 40 },
    { make: "Bajaj", model: "Dominar 400", kind: "Motorcycle", from: 2020, kmpl: 27 },
    { make: "TVS", model: "Sport", kind: "Motorcycle", from: 2020, kmpl: 70 },
    { make: "TVS", model: "Radeon", kind: "Motorcycle", from: 2020, kmpl: 73.68 },
    { make: "TVS", model: "Raider 125", kind: "Motorcycle", from: 2021, kmpl: 56.7 },
    { make: "TVS", model: "Apache RTR 160", kind: "Motorcycle", from: 2020, kmpl: 61 },
    { make: "TVS", model: "Apache RTR 180", kind: "Motorcycle", from: 2020, kmpl: 45 },
    { make: "TVS", model: "Apache RTR 200 4V", kind: "Motorcycle", from: 2020, kmpl: 41 },
    { make: "TVS", model: "Ronin", kind: "Motorcycle", from: 2022, kmpl: 42 },
    { make: "TVS", model: "Jupiter", kind: "Scooter", from: 2020, kmpl: 61.2 },
    { make: "TVS", model: "Jupiter 125", kind: "Scooter", from: 2021, kmpl: 48 },
    { make: "TVS", model: "Ntorq 125", kind: "Scooter", from: 2020, kmpl: 43 },
    { make: "TVS", model: "Zest 110", kind: "Scooter", from: 2022, kmpl: 62 },
    { make: "Yamaha", model: "FZ-S", kind: "Motorcycle", from: 2020, kmpl: 46 },
    { make: "Yamaha", model: "FZ-X", kind: "Motorcycle", from: 2021, kmpl: 55.11 },
    { make: "Yamaha", model: "MT-15", kind: "Motorcycle", from: 2020, kmpl: 45 },
    { make: "Yamaha", model: "R15", kind: "Motorcycle", from: 2020, kmpl: 45 },
    { make: "Yamaha", model: "Ray ZR 125", kind: "Scooter", from: 2020, kmpl: 71.33 },
    { make: "Yamaha", model: "Fascino 125", kind: "Scooter", from: 2020, kmpl: 68.75 },
    { make: "Yamaha", model: "Aerox 155", kind: "Scooter", from: 2021, kmpl: 40 },
    { make: "Royal Enfield", model: "Classic 350", kind: "Motorcycle", from: 2021, kmpl: 36.2 },
    { make: "Royal Enfield", model: "Bullet 350", kind: "Motorcycle", from: 2023, kmpl: 37 },
    { make: "Royal Enfield", model: "Hunter 350", kind: "Motorcycle", from: 2022, kmpl: 36 },
    { make: "Royal Enfield", model: "Meteor 350", kind: "Motorcycle", from: 2021, kmpl: 41.88 },
    { make: "Royal Enfield", model: "Himalayan 450", kind: "Motorcycle", from: 2024, kmpl: 30 },
    { make: "Royal Enfield", model: "Guerrilla 450", kind: "Motorcycle", from: 2024, kmpl: 29.5 },
    { make: "Royal Enfield", model: "Interceptor 650", kind: "Motorcycle", from: 2020, kmpl: 23.75 },
    { make: "Royal Enfield", model: "Continental GT 650", kind: "Motorcycle", from: 2020, kmpl: 27 },
    { make: "Suzuki", model: "Access 125", kind: "Scooter", from: 2020, kmpl: 45 },
    { make: "Suzuki", model: "Burgman Street 125", kind: "Scooter", from: 2020, kmpl: 58 },
    { make: "Suzuki", model: "Avenis 125", kind: "Scooter", from: 2022, kmpl: 55 },
    { make: "Suzuki", model: "Gixxer", kind: "Motorcycle", from: 2020, kmpl: 38 },
    { make: "Suzuki", model: "Gixxer SF", kind: "Motorcycle", from: 2020, kmpl: 45 },
    { make: "Suzuki", model: "V-Strom SX", kind: "Motorcycle", from: 2022, kmpl: 32 },
    { make: "KTM", model: "200 Duke", kind: "Motorcycle", from: 2020, kmpl: 35 },
    { make: "KTM", model: "250 Duke", kind: "Motorcycle", from: 2020, kmpl: 31 },
    { make: "KTM", model: "390 Duke", kind: "Motorcycle", from: 2020, kmpl: 30 }
  ]
};


/* Diesel, on the same day and from the same price table as the petrol map above.
   Ladakh and Lakshadweep are not quoted separately; they follow Jammu and Kashmir
   and Kerala, as the petrol map does. */
const DIESEL = {
  "Karnataka": 99.54, "Goa": 96.01, "Rajasthan": 97.46, "Uttar Pradesh": 95.14,
  "Uttarakhand": 97.32, "Kerala": 103.15, "Puducherry": 93.67, "West Bengal": 101.13,
  "Punjab": 95.47, "Himachal Pradesh": 101.90, "Jammu and Kashmir": 94.96, "Ladakh": 94.96,
  "Sikkim": 97.75, "Meghalaya": 93.70, "Odisha": 102.02, "Assam": 98.08, "Bihar": 101.07,
  "Madhya Pradesh": 100.86, "Maharashtra": 98.48, "Gujarat": 97.92,
  "Dadra and Nagar Haveli and Daman and Diu": 95.63, "Delhi": 95.20, "Haryana": 95.96,
  "Jharkhand": 100.99, "Telangana": 105.22, "Andhra Pradesh": 104.52, "Tamil Nadu": 100.66,
  "Andaman and Nicobar": 84.56, "Arunachal Pradesh": 89.11, "Chandigarh": 89.47,
  "Chhattisgarh": 103.01, "Manipur": 92.78, "Mizoram": 95.69, "Nagaland": 95.21,
  "Tripura": 85.77, "Lakshadweep": 103.15
};

/* Diesel and electric versions of the cars above, same rule: the maker's claim,
   best variant. Electric rows carry the battery size in kWh and the claimed
   range, so the charge maths is range per unit rather than a litre. */
const VEHICLES_MORE = {
  car: [
    { make: "Hyundai", model: "Creta", fuel: "diesel", from: 2024, kmpl: 21.8 },
    { make: "Kia", model: "Seltos", fuel: "diesel", from: 2024, kmpl: 19.4 },
    { make: "Kia", model: "Sonet", fuel: "diesel", from: 2024, kmpl: 24.1 },
    { make: "Kia", model: "Syros", fuel: "diesel", from: 2025, kmpl: 20.8 },
    { make: "Kia", model: "Carens Clavis", fuel: "diesel", from: 2025, kmpl: 19.5 },
    { make: "Hyundai", model: "Venue", fuel: "diesel", from: 2022, kmpl: 21.0 },
    { make: "Hyundai", model: "Alcazar", fuel: "diesel", from: 2021, kmpl: 20.4 },
    { make: "Tata", model: "Nexon", fuel: "diesel", from: 2023, kmpl: 24.1 },
    { make: "Tata", model: "Harrier", fuel: "diesel", from: 2023, kmpl: 16.8 },
    { make: "Tata", model: "Safari", fuel: "diesel", from: 2023, kmpl: 16.3 },
    { make: "Mahindra", model: "XUV 3XO", fuel: "diesel", from: 2024, kmpl: 21.2 },
    { make: "Mahindra", model: "Scorpio-N", fuel: "diesel", from: 2022, kmpl: 15.9 },
    { make: "Mahindra", model: "Thar Roxx", fuel: "diesel", from: 2024, kmpl: 15.2 },
    { make: "Mahindra", model: "Bolero", fuel: "diesel", from: 2020, kmpl: 16.0 },
    { make: "Mahindra", model: "Bolero Neo", fuel: "diesel", from: 2021, kmpl: 17.3 },
    { make: "Tata", model: "Tiago EV", fuel: "ev", from: 2023, kwh: 24, range: 315 },
    { make: "Tata", model: "Punch EV", fuel: "ev", from: 2024, kwh: 35, range: 421 },
    { make: "Tata", model: "Nexon EV", fuel: "ev", from: 2023, kwh: 45, range: 489 },
    { make: "Tata", model: "Curvv EV", fuel: "ev", from: 2024, kwh: 55, range: 502 },
    { make: "MG", model: "Comet EV", fuel: "ev", from: 2023, kwh: 17.3, range: 230 },
    { make: "MG", model: "Windsor EV", fuel: "ev", from: 2024, kwh: 52.9, range: 450 },
    { make: "MG", model: "ZS EV", fuel: "ev", from: 2022, kwh: 50.3, range: 461 },
    { make: "Hyundai", model: "Creta Electric", fuel: "ev", from: 2025, kwh: 51.4, range: 510 },
    { make: "Maruti Suzuki", model: "e Vitara", fuel: "ev", from: 2026, kwh: 61, range: 543 },
    { make: "Mahindra", model: "BE 6", fuel: "ev", from: 2025, kwh: 79, range: 683 },
    { make: "Mahindra", model: "XEV 9e", fuel: "ev", from: 2025, kwh: 79, range: 656 },
    { make: "BYD", model: "Atto 3", fuel: "ev", from: 2023, kwh: 60.48, range: 521 }
  ]
};

VEHICLES.car = VEHICLES.car.concat(VEHICLES_MORE.car);

/* The rest of the two-wheeler market: every mainstream maker selling in India,
   popular models only, each on the figure the maker claims. Same rule as above:
   the claim prefills the box and the owner's own figure is what prices the trip. */
const VEHICLES_BIKES_MORE = [
  { make: "Jawa", model: "42", kind: "Motorcycle", from: 2021, kmpl: 33 },
  { make: "Jawa", model: "42 FJ", kind: "Motorcycle", from: 2024, kmpl: 32 },
  { make: "Jawa", model: "350", kind: "Motorcycle", from: 2024, kmpl: 30 },
  { make: "Jawa", model: "Perak", kind: "Motorcycle", from: 2020, kmpl: 34.05 },
  { make: "Jawa", model: "42 Bobber", kind: "Motorcycle", from: 2022, kmpl: 30.56 },
  { make: "Yezdi", model: "Adventure", kind: "Motorcycle", from: 2022, kmpl: 35 },
  { make: "Yezdi", model: "Scrambler", kind: "Motorcycle", from: 2022, kmpl: 30 },
  { make: "Yezdi", model: "Roadster", kind: "Motorcycle", from: 2022, kmpl: 29.06 },
  { make: "BSA", model: "Gold Star 650", kind: "Motorcycle", from: 2025, kmpl: 25 },
  { make: "Benelli", model: "Leoncino 500", kind: "Motorcycle", from: 2020, kmpl: 23.8 },
  { make: "Benelli", model: "502C", kind: "Motorcycle", from: 2020, kmpl: 26.52 },
  { make: "Keeway", model: "SR 125", kind: "Motorcycle", from: 2022, kmpl: 50 },
  { make: "Keeway", model: "SR 250", kind: "Motorcycle", from: 2022, kmpl: 40 },
  { make: "Keeway", model: "V302C", kind: "Motorcycle", from: 2022, kmpl: 37.03 },
  { make: "Kawasaki", model: "W175", kind: "Motorcycle", from: 2023, kmpl: 45 },
  { make: "Kawasaki", model: "KLX230", kind: "Motorcycle", from: 2024, kmpl: 40 },
  { make: "Kawasaki", model: "Ninja 300", kind: "Motorcycle", from: 2020, kmpl: 30 },
  { make: "Kawasaki", model: "Ninja 500", kind: "Motorcycle", from: 2024, kmpl: 26.3 },
  { make: "Kawasaki", model: "Versys-X 300", kind: "Motorcycle", from: 2020, kmpl: 24.39 },
  { make: "Kawasaki", model: "Z650", kind: "Motorcycle", from: 2020, kmpl: 22.7 },
  { make: "Kawasaki", model: "Ninja 650", kind: "Motorcycle", from: 2020, kmpl: 22.7 },
  { make: "Kawasaki", model: "Versys 650", kind: "Motorcycle", from: 2020, kmpl: 22.7 },
  { make: "Kawasaki", model: "Z900", kind: "Motorcycle", from: 2020, kmpl: 20.8 },
  { make: "Kawasaki", model: "Eliminator", kind: "Motorcycle", from: 2024, kmpl: 26.3 },
  { make: "Triumph", model: "Speed 400", kind: "Motorcycle", from: 2023, kmpl: 27 },
  { make: "Triumph", model: "Speed T4", kind: "Motorcycle", from: 2025, kmpl: 27 },
  { make: "Triumph", model: "Scrambler 400 X", kind: "Motorcycle", from: 2023, kmpl: 27 },
  { make: "Triumph", model: "Tracker 400", kind: "Motorcycle", from: 2026, kmpl: 27.8 },
  { make: "Triumph", model: "Trident 660", kind: "Motorcycle", from: 2021, kmpl: 20.4 },
  { make: "Triumph", model: "Tiger Sport 660", kind: "Motorcycle", from: 2022, kmpl: 22.2 },
  { make: "Triumph", model: "Street Triple RS", kind: "Motorcycle", from: 2020, kmpl: 18.5 },
  { make: "Harley-Davidson", model: "X440", kind: "Motorcycle", from: 2023, kmpl: 35 },
  { make: "Harley-Davidson", model: "Nightster", kind: "Motorcycle", from: 2022, kmpl: 18.2 },
  { make: "Harley-Davidson", model: "Sportster S", kind: "Motorcycle", from: 2021, kmpl: 19.6 },
  { make: "Aprilia", model: "SR 125", kind: "Scooter", from: 2020, kmpl: 40 },
  { make: "Aprilia", model: "RS 457", kind: "Motorcycle", from: 2024, kmpl: 30 },
  { make: "Aprilia", model: "Tuono 457", kind: "Motorcycle", from: 2025, kmpl: 25.5 },
  { make: "Aprilia", model: "RS 660", kind: "Motorcycle", from: 2020, kmpl: 20.4 },
  { make: "Vespa", model: "125", kind: "Scooter", from: 2020, kmpl: 37.5 },
  { make: "Husqvarna", model: "Vitpilen 250", kind: "Motorcycle", from: 2020, kmpl: 37 },
  { make: "Husqvarna", model: "Svartpilen 401", kind: "Motorcycle", from: 2024, kmpl: 29 },
  { make: "QJ Motor", model: "SRC 250", kind: "Motorcycle", from: 2024, kmpl: 50 },
  { make: "QJ Motor", model: "SRC 500", kind: "Motorcycle", from: 2023, kmpl: 30 },
  { make: "QJ Motor", model: "SRK 400", kind: "Motorcycle", from: 2024, kmpl: 20.6 },
  { make: "Zontes", model: "350R", kind: "Motorcycle", from: 2023, kmpl: 40 },
  { make: "Zontes", model: "350X", kind: "Motorcycle", from: 2023, kmpl: 36 },
  { make: "Zontes", model: "350T", kind: "Motorcycle", from: 2023, kmpl: 23 },
  { make: "Moto Morini", model: "X-Cape", kind: "Motorcycle", from: 2023, kmpl: 23.92 },
  { make: "BMW Motorrad", model: "G 310 RR", kind: "Motorcycle", from: 2022, kmpl: 30.3 },
  { make: "BMW Motorrad", model: "F 450 GS", kind: "Motorcycle", from: 2026, kmpl: 26.3 },
  { make: "Ducati", model: "Monster", kind: "Motorcycle", from: 2021, kmpl: 19.2 },
  { make: "Ducati", model: "Scrambler Icon", kind: "Motorcycle", from: 2023, kmpl: 19.2 },
  { make: "Brixton", model: "Crossfire 500", kind: "Motorcycle", from: 2024, kmpl: 24 },
  { make: "Brixton", model: "Cromwell 1200", kind: "Motorcycle", from: 2024, kmpl: 22 },
  { make: "KTM", model: "160 Duke", kind: "Motorcycle", from: 2024, kmpl: 36.5 },
  { make: "KTM", model: "RC 200", kind: "Motorcycle", from: 2022, kmpl: 35 },
  { make: "KTM", model: "RC 390", kind: "Motorcycle", from: 2022, kmpl: 26.6 },
  { make: "KTM", model: "250 Adventure", kind: "Motorcycle", from: 2023, kmpl: 31.5 },
  { make: "KTM", model: "390 Adventure", kind: "Motorcycle", from: 2020, kmpl: 30 },
  { make: "Hero", model: "Xtreme 250R", kind: "Motorcycle", from: 2025, kmpl: 37 },
  { make: "Honda", model: "CB125 Hornet", kind: "Motorcycle", from: 2025, kmpl: 48 },
  { make: "Honda", model: "CB750 Hornet", kind: "Motorcycle", from: 2023, kmpl: 23.3 },
  { make: "Bajaj", model: "Pulsar NS125", kind: "Motorcycle", from: 2020, kmpl: 64.75 },
  { make: "Bajaj", model: "Pulsar RS200", kind: "Motorcycle", from: 2020, kmpl: 35 },
  { make: "Bajaj", model: "Dominar 250", kind: "Motorcycle", from: 2020, kmpl: 35.03 },
  { make: "TVS", model: "Apache RR 310", kind: "Motorcycle", from: 2020, kmpl: 34 },
  { make: "TVS", model: "Apache RTR 310", kind: "Motorcycle", from: 2023, kmpl: 30 },
  { make: "Suzuki", model: "Gixxer SF 250", kind: "Motorcycle", from: 2020, kmpl: 38 },
  { make: "Suzuki", model: "Gixxer 250", kind: "Motorcycle", from: 2020, kmpl: 38 },
  { make: "Suzuki", model: "V-Strom 800", kind: "Motorcycle", from: 2024, kmpl: 22.7 },
  { make: "Yamaha", model: "XSR 155", kind: "Motorcycle", from: 2020, kmpl: 45.5 },
  { make: "Royal Enfield", model: "Goan Classic 350", kind: "Motorcycle", from: 2025, kmpl: 36.2 },
  { make: "Royal Enfield", model: "Classic 650", kind: "Motorcycle", from: 2025, kmpl: 31 },
  { make: "Royal Enfield", model: "Super Meteor 650", kind: "Motorcycle", from: 2023, kmpl: 25 },
  { make: "Royal Enfield", model: "Shotgun 650", kind: "Motorcycle", from: 2024, kmpl: 22 },
  { make: "Royal Enfield", model: "Himalayan 750", kind: "Motorcycle", from: 2026, kmpl: 20.5 },
  { make: "Royal Enfield", model: "Scram 440", kind: "Motorcycle", from: 2025, kmpl: 29.5 }
];

/* The rest of the car market on the same maker's-figure basis, including the
   premium brands, so a BMW owner is not pushed to Not listed for no reason. */
const VEHICLES_CARS_MORE = [
  { make: "Maruti Suzuki", model: "Victoris", from: 2025, kmpl: 21.2 },
  { make: "Nissan", model: "Gravite", from: 2025, kmpl: 19.6 },
  { make: "Nissan", model: "Tekton", from: 2026, kmpl: 19.4 },
  { make: "Hyundai", model: "Bayon", from: 2025, kmpl: 18.6 },
  { make: "Audi", model: "A4", from: 2020, kmpl: 17.4 },
  { make: "Audi", model: "A6", from: 2020, kmpl: 14.1 },
  { make: "Audi", model: "Q5", from: 2021, kmpl: 13.5 },
  { make: "BMW", model: "2 Series Gran Coupe", from: 2021, kmpl: 16.4 },
  { make: "BMW", model: "3 Series LWB", from: 2022, kmpl: 15.4 },
  { make: "BMW", model: "5 Series LWB", from: 2024, kmpl: 15.7 },
  { make: "BMW", model: "X1 LWB", from: 2023, kmpl: 15.5 },
  { make: "BMW", model: "X3", from: 2022, kmpl: 14.6 },
  { make: "BMW", model: "X5", from: 2020, kmpl: 12.0 },
  { make: "Mercedes-Benz", model: "GLA", from: 2021, kmpl: 17.4 },
  { make: "Mercedes-Benz", model: "C-Class", from: 2022, kmpl: 16.9 },
  { make: "Mercedes-Benz", model: "GLC", from: 2023, kmpl: 14.7 },
  { make: "Mini", model: "Cooper S", from: 2021, kmpl: 16.8 },
  { make: "Volvo", model: "XC60", from: 2022, kmpl: 12.9 },
  { make: "Volvo", model: "XC90", from: 2022, kmpl: 12.4 },
  { make: "Land Rover", model: "Range Rover Evoque", from: 2021, kmpl: 12.8 }
];

/* Electric two-wheelers, on the same rule as the electric cars: the maker's
   claimed range (IDC) and the battery it comes from. Range, not km/l. */
const VEHICLES_BIKES_EV = [
  { make: "Ather", model: "450S", fuel: "ev", kind: "Scooter", from: 2023, kwh: 2.9, range: 122 },
  { make: "Ather", model: "450X", fuel: "ev", kind: "Scooter", from: 2023, kwh: 2.9, range: 126 },
  { make: "Ather", model: "Rizta S", fuel: "ev", kind: "Scooter", from: 2024, kwh: 2.9, range: 123 },
  { make: "Ola Electric", model: "S1 Pro+ 4 kWh", fuel: "ev", kind: "Scooter", from: 2024, kwh: 4, range: 242 },
  { make: "Ola Electric", model: "S1 Pro+ 5.2 kWh", fuel: "ev", kind: "Scooter", from: 2025, kwh: 5.2, range: 320 },
  { make: "Bajaj", model: "Chetak 3 kWh", fuel: "ev", kind: "Scooter", from: 2024, kwh: 3, range: 127 },
  { make: "Bajaj", model: "Chetak 3.5 kWh", fuel: "ev", kind: "Scooter", from: 2024, kwh: 3.5, range: 153 },
  { make: "TVS", model: "iQube 2.3 kWh", fuel: "ev", kind: "Scooter", from: 2023, kwh: 2.3, range: 114 },
  { make: "TVS", model: "iQube 3.5 kWh", fuel: "ev", kind: "Scooter", from: 2023, kwh: 3.5, range: 145 },
  { make: "TVS", model: "iQube ST 5.3 kWh", fuel: "ev", kind: "Scooter", from: 2024, kwh: 5.3, range: 212 },
  { make: "Hero", model: "VIDA V2 Pro", fuel: "ev", kind: "Scooter", from: 2024, kwh: 3.9, range: 165 },
  { make: "Hero", model: "VIDA VX2 Plus", fuel: "ev", kind: "Scooter", from: 2025, kwh: 4.4, range: 187 },
  { make: "Suzuki", model: "e-Access", fuel: "ev", kind: "Scooter", from: 2025, kwh: 3.072, range: 95 },
  { make: "Revolt", model: "RV1", fuel: "ev", kind: "Motorcycle", from: 2024, kwh: 2.2, range: 100 },
  { make: "Revolt", model: "RV1+", fuel: "ev", kind: "Motorcycle", from: 2024, kwh: 3.24, range: 160 },
  { make: "Revolt", model: "RV400", fuel: "ev", kind: "Motorcycle", from: 2020, kwh: 3.24, range: 150 },
  { make: "Oben", model: "Rorr EVO", fuel: "ev", kind: "Motorcycle", from: 2025, kwh: 3.4, range: 180 },
  { make: "BGauss", model: "RUV 350", fuel: "ev", kind: "Scooter", from: 2025, kwh: 3, range: 145 },
  { make: "BGauss", model: "C12 MaxR", fuel: "ev", kind: "Scooter", from: 2025, kwh: 3.8, range: 178 },
  { make: "River", model: "Indie", fuel: "ev", kind: "Scooter", from: 2023, kwh: 4, range: 160 },
  { make: "Simple Energy", model: "One", fuel: "ev", kind: "Scooter", from: 2023, kwh: 5, range: 265 },
  { make: "Simple Energy", model: "Ultra", fuel: "ev", kind: "Scooter", from: 2026, kwh: 6.5, range: 400 },
  { make: "PURE EV", model: "ePluto 7G MAX", fuel: "ev", kind: "Scooter", from: 2024, kwh: 3.5, range: 150 }
];

VEHICLES.bike = VEHICLES.bike.concat(VEHICLES_BIKES_MORE);
VEHICLES.bike = VEHICLES.bike.concat(VEHICLES_BIKES_EV);
VEHICLES.car = VEHICLES.car.concat(VEHICLES_CARS_MORE);

if (typeof module !== "undefined") module.exports = { ORIGIN, DESTINATIONS, STAYS, FUEL, DIESEL, ROAD_IDS, ROAD_KM, ROAD_MIN, ROAD_VIA, VEHICLES };

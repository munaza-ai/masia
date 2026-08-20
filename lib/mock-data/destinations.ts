import type { Destination } from "@/types";

export const destinations: Destination[] = [
  {
    slug: "lisbon",
    city: "Lisbon",
    country: "Portugal",
    continent: "Europe",
    airportCode: "LIS",
    heroImage:
      "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?q=80&w=1600&auto=format&fit=crop",
    summary:
      "Cheap hotels near Lisbon Airport and the Alfama district, plus the best-value stays for a first trip to Portugal's capital.",
    trending: true,
    avgHotelPrice: 78,
    neighborhoods: [
      {
        name: "Alfama",
        description:
          "Lisbon's oldest quarter, a maze of narrow lanes below São Jorge Castle. Budget guesthouses and family-run hostels here run noticeably cheaper than the Baixa waterfront, while still putting you a 10-minute walk from the tram 28 route and the fado bars around Largo de São Miguel.",
      },
      {
        name: "Near Lisbon Airport (LIS)",
        description:
          "The airport sits just 7km from the city center, and a cluster of 2-3 star hotels along Avenida Almirante Reis and near the Oriente transit hub offer some of the cheapest rates in the city — useful for a late arrival or an early connecting flight, with the red metro line running straight into downtown.",
      },
      {
        name: "Bairro Alto",
        description:
          "Nightlife-focused and walkable, with small boutique hotels priced below the Chiado equivalents a few streets over. Loud on weekend nights, quiet enough midweek for budget travelers who want a central base.",
      },
    ],
    content: `Lisbon has become one of Western Europe's best value city breaks, and the price gap between neighborhoods is bigger than most first-time visitors expect. A room in Alfama or near the airport can run 30-40% cheaper than an equivalent stay in Chiado or Príncipe Real during peak season (June-September), without adding much to your commute thanks to the city's compact metro and tram network.

If you're flying into Lisbon Airport (LIS) on a late or early flight, staying in the immediate airport area for the first or last night — then moving to Alfama or Baixa for the rest of the trip — is a common way to shave real money off a multi-night stay while still getting the classic Lisbon experience of yellow trams and viewpoints (miradouros) over the Tagus river.

Shoulder season (March-May, October-November) brings hotel prices down 20-25% across every neighborhood while keeping mild, walkable weather — the best window for travelers comparing prices across multiple booking sites before committing.`,
  },
  {
    slug: "bangkok",
    city: "Bangkok",
    country: "Thailand",
    continent: "Asia",
    airportCode: "BKK",
    heroImage:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=1600&auto=format&fit=crop",
    summary:
      "Cheap hotels near Suvarnabhumi Airport and Sukhumvit, with a neighborhood-by-neighborhood price comparison for Bangkok.",
    trending: true,
    avgHotelPrice: 32,
    neighborhoods: [
      {
        name: "Near Suvarnabhumi Airport (BKK)",
        description:
          "A dense strip of budget transit hotels along Bang Na-Trad Road cater to overnight layovers and red-eye departures, typically 40-50% cheaper than a comparable room in Sukhumvit while being 15-20 minutes by free shuttle or Airport Rail Link from the terminal.",
      },
      {
        name: "Sukhumvit",
        description:
          "The backbone of Bangkok's BTS Skytrain, with budget options clustered around Nana and On Nut stations priced well below the Asok/Thong Lo stretch, without losing the Skytrain connection to Siam and the rest of the city.",
      },
      {
        name: "Banglamphu / Khao San Road",
        description:
          "The traditional backpacker district — still the cheapest per-night average in the city, walkable to the Grand Palace and river ferries, though further from the BTS/MRT network than Sukhumvit.",
      },
    ],
    content: `Bangkok's hotel market is unusually fragmented by neighborhood, which means the same 3-star quality room can vary by 500-800 THB a night depending on whether you book near the airport, along the BTS Skytrain corridor, or in the old-town backpacker area.

For travelers with an early Suvarnabhumi departure or a late arrival, the airport-adjacent hotels on Bang Na-Trad Road are consistently the cheapest per-night rate in the metro area — a practical way to save on a short layover night without sacrificing much beyond walking distance to nightlife.

Rainy season (June-October) is when city-wide rates drop the most, often 25-35% below the November-February peak, and is worth comparing across providers if your travel dates are flexible — Bangkok stays humid but rarely disrupts short stays with more than an afternoon downpour.`,
  },
  {
    slug: "barcelona",
    city: "Barcelona",
    country: "Spain",
    continent: "Europe",
    airportCode: "BCN",
    heroImage:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?q=80&w=1600&auto=format&fit=crop",
    summary:
      "Cheap hotels near Barcelona-El Prat Airport and Poble Sec, plus where to stay for the best price-to-location ratio.",
    trending: false,
    avgHotelPrice: 95,
    neighborhoods: [
      {
        name: "Poble Sec",
        description:
          "One metro stop from Plaça Espanya and a 10-minute walk to Las Ramblas, Poble Sec runs 20-30% cheaper than the Gothic Quarter for comparable 3-star hotels, with a strong local tapas scene on Carrer de Blai.",
      },
      {
        name: "Near Barcelona Airport (BCN)",
        description:
          "El Prat's airport hotels along Avinguda del Remolar are aimed at layovers and early flights; combined with the A1 Aerobus running every 10 minutes into Plaça Catalunya, an airport-area night is a realistic way to cut costs on a short trip.",
      },
      {
        name: "El Raval",
        description:
          "Central and walkable to the Gothic Quarter, with budget hotels priced noticeably below Eixample, though it's worth booking a reviewed, well-lit block given the district's mixed reputation at night.",
      },
    ],
    content: `Barcelona's hotel prices swing hard by both season and neighborhood. Eixample and the Gothic Quarter command a premium for their location, but Poble Sec and El Raval sit one or two metro stops away at a meaningfully lower nightly rate — worth the short commute for budget-conscious travelers comparing multiple booking platforms.

Landing at El Prat (BCN) late at night or catching an early flight makes an airport-adjacent hotel a practical add-on: rates there run below the city average, and the Aerobus connection to Plaça Catalunya takes about 35 minutes.

August is Barcelona's most expensive month for hotels due to both tourism and local festivals; late May and October offer a similar climate at a noticeably lower average nightly rate across nearly every neighborhood in this guide.`,
  },
  {
    slug: "mexico-city",
    city: "Mexico City",
    country: "Mexico",
    continent: "North America",
    airportCode: "MEX",
    heroImage:
      "https://images.unsplash.com/photo-1518659526054-190340b32735?q=80&w=1600&auto=format&fit=crop",
    summary:
      "Cheap hotels near Mexico City Airport and Roma Norte, with a breakdown of the best-value areas to stay.",
    trending: true,
    avgHotelPrice: 48,
    neighborhoods: [
      {
        name: "Near Mexico City Airport (MEX)",
        description:
          "A strip of budget business hotels near Terminal 1 caters to red-eye arrivals from the US and connecting flights, priced well under Roma Norte or Polanco, with the metro (Line 5) running directly downtown when you're ready to move into the city.",
      },
      {
        name: "Roma Norte",
        description:
          "Walkable, leafy, and popular with longer-stay visitors, with boutique guesthouses priced below the equivalent in Polanco. Booking a few blocks off the main Álvaro Obregón strip typically saves 15-20% without losing the neighborhood.",
      },
      {
        name: "Centro Histórico",
        description:
          "The cheapest well-located base in the city, with budget hotels a short walk from the Zócalo and the main museums, plus direct metro access to nearly everywhere else on this list.",
      },
    ],
    content: `Mexico City rewards travelers who compare neighborhoods before booking — the same hotel tier can cost 30% more in Polanco than in Centro Histórico or Roma Norte, without a meaningful difference in safety or metro access for most itineraries.

An airport-area hotel near MEX Terminal 1 is a strong option for a late arrival, since rates there consistently undercut the rest of the city, and Line 5 of the metro puts downtown about 25 minutes away once you're ready to move.

Rates dip noticeably in the weeks after New Year and again in September, outside the Día de Muertos and December holiday peaks — a good window for flexible travelers to compare providers for the lowest nightly price.`,
  },
  {
    slug: "tokyo",
    city: "Tokyo",
    country: "Japan",
    continent: "Asia",
    airportCode: "HND",
    heroImage:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1600&auto=format&fit=crop",
    summary:
      "Cheap hotels near Haneda Airport and Asakusa, plus how Tokyo's ward-by-ward pricing actually works.",
    trending: false,
    avgHotelPrice: 62,
    neighborhoods: [
      {
        name: "Asakusa",
        description:
          "Home to Senso-ji temple and a dense cluster of capsule hotels and budget business hotels, Asakusa consistently prices below Shinjuku or Shibuya for comparable rooms, with direct subway access to the rest of the city via the Ginza and Asakusa lines.",
      },
      {
        name: "Near Haneda Airport (HND)",
        description:
          "Haneda's proximity to central Tokyo (about 30 minutes by monorail) makes its airport-area hotels a genuinely practical budget base, not just a layover option — rates there often beat central Tokyo districts outright.",
      },
      {
        name: "Ueno",
        description:
          "A transit hub bordering Asakusa with a similar price advantage over the west-side entertainment districts, plus easy Skyliner access to Narita for travelers flying in and out of the other airport.",
      },
    ],
    content: `Tokyo's hotel prices are less about "center vs. outskirts" and more about which JR/subway line you're near — Asakusa and Ueno on the east side consistently undercut Shinjuku and Shibuya for equivalent room quality, while still being one train change from anywhere in the city.

Haneda Airport's location close to central Tokyo means its surrounding hotels aren't just a layover convenience; comparing them against east-side neighborhoods is worth doing directly, since Haneda-area rates are frequently competitive with or cheaper than downtown options.

Cherry blossom season (late March-early April) and the Golden Week holiday (late April-early May) are Tokyo's most expensive stretches; a trip shifted two to three weeks earlier or later can cut hotel costs substantially across every neighborhood in this guide.`,
  },
  {
    slug: "istanbul",
    city: "Istanbul",
    country: "Turkey",
    continent: "Europe",
    airportCode: "IST",
    heroImage:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=1600&auto=format&fit=crop",
    summary:
      "Cheap hotels near Istanbul Airport and Sultanahmet, with a price comparison across the city's main tourist districts.",
    trending: false,
    avgHotelPrice: 44,
    neighborhoods: [
      {
        name: "Sultanahmet",
        description:
          "The historic core near Hagia Sophia and the Blue Mosque has a wide range of small budget hotels; booking a few streets back from the main tram line typically saves 15-25% versus the front-row properties.",
      },
      {
        name: "Near Istanbul Airport (IST)",
        description:
          "The newer Istanbul Airport sits about 35km from the center, and its surrounding hotel cluster is priced for layovers and early departures — meaningfully cheaper than the city center, connected by the M11 metro line and shuttle buses.",
      },
      {
        name: "Kadıköy",
        description:
          "On the Asian side across the Bosphorus, Kadıköy offers a local, less touristy base at a lower average nightly rate than Sultanahmet, with a quick ferry ride into the historic peninsula.",
      },
    ],
    content: `Istanbul's hotel market splits clearly along the Bosphorus: the European-side tourist core around Sultanahmet commands the highest prices, while Kadıköy on the Asian side offers comparable quality for less, at the cost of a short ferry commute.

Istanbul Airport (IST) is far enough from the center that an airport-area hotel makes sense mainly for red-eye connections rather than as a base for sightseeing — but for that use case, rates there are consistently the cheapest in this guide.

Prices are lowest in January-February and highest from June through September; comparing providers during the shoulder months of April-May or October often surfaces the best combination of mild weather and lower rates.`,
  },
  {
    slug: "paris",
    city: "Paris",
    country: "France",
    continent: "Europe",
    airportCode: "CDG",
    heroImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Paris-CDG Airport and Belleville, plus the best-value arrondissements for a first trip.",
    trending: true,
    avgHotelPrice: 110,
    neighborhoods: [
      {
        name: "Belleville / 20th arrondissement",
        description:
          "A working-class, multicultural district on the eastern edge of the city, Belleville runs 25-35% cheaper than the Marais for comparable rooms, with a direct metro line into central Paris in under 15 minutes.",
      },
      {
        name: "Near Paris-CDG Airport",
        description:
          "Hotels clustered around Roissypole and Roissy-en-France cater to layovers and early departures, priced well below the city center, with the RER B running straight into Châtelet in about 30 minutes.",
      },
      {
        name: "13th arrondissement (Butte-aux-Cailles)",
        description:
          "A quiet, villagey pocket of southern Paris with budget 2-3 star hotels priced noticeably below the Left Bank tourist core, still on a direct metro line to Notre-Dame and the Latin Quarter.",
      },
    ],
    content: `Paris hotel prices vary enormously by arrondissement, and the gap between the tourist core (1st-7th) and the eastern and southern edges of the city is often 30% or more for equivalent quality.

An airport-area hotel near CDG makes sense mainly for a late arrival or an early flight home, since the RER B connection into the city is fast and frequent, and rates near the airport consistently undercut anywhere inside the périphérique.

August is unusually good value in central Paris since many locals leave the city, while prices peak around Fashion Week (late September/early March) and the summer school holidays (July) — worth checking multiple providers if your dates fall near either.`,
  },
  {
    slug: "rome",
    city: "Rome",
    country: "Italy",
    continent: "Europe",
    airportCode: "FCO",
    heroImage: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Rome Fiumicino Airport and Termini Station, with a price guide by neighborhood.",
    trending: false,
    avgHotelPrice: 95,
    neighborhoods: [
      {
        name: "Termini / Esquilino",
        description:
          "Rome's main transit hub has the highest concentration of budget hotels in the city, typically 20-30% cheaper than Trastevere or the historic center, with direct metro and train connections to everywhere on this list.",
      },
      {
        name: "Near Fiumicino Airport (FCO)",
        description:
          "Hotels near Fiumicino are aimed at layovers and early departures, priced below the city average, with the Leonardo Express train reaching Termini in 32 minutes.",
      },
      {
        name: "Trastevere",
        description:
          "Charming and walkable across the Tiber from the historic center, Trastevere costs more than Termini but less than a room directly on the Spanish Steps, with a strong local restaurant scene.",
      },
    ],
    content: `Rome's cheapest well-located base is consistently the area around Termini station — less picturesque than Trastevere, but a five-minute walk from a metro line that reaches the Colosseum, Vatican and Spanish Steps directly.

Fiumicino-area hotels are worth booking only for a genuine early flight or late arrival, since the Leonardo Express adds a fixed cost and 30+ minutes each way versus staying centrally.

July and August are Rome's most expensive and most crowded months; late spring (April-May) and October offer comparable weather at meaningfully lower hotel rates across nearly every neighborhood.`,
  },
  {
    slug: "london",
    city: "London",
    country: "United Kingdom",
    continent: "Europe",
    airportCode: "LHR",
    heroImage: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Heathrow Airport and Zone 2 neighborhoods, with a borough-by-borough price guide.",
    trending: false,
    avgHotelPrice: 130,
    neighborhoods: [
      {
        name: "Earl's Court / Zone 1-2",
        description:
          "A dense cluster of mid-range and budget hotels just outside Zone 1, Earl's Court prices run well below Kensington or Mayfair while staying on the District and Piccadilly lines into central London.",
      },
      {
        name: "Near Heathrow Airport (LHR)",
        description:
          "Hotels around Hatton Cross and Bath Road are priced for layovers, consistently the cheapest in this guide, with the Piccadilly line and Elizabeth line both reaching central London directly.",
      },
      {
        name: "Shoreditch / East London",
        description:
          "A creative, nightlife-heavy district with boutique budget hotels priced below the West End, plus easy Overground and Underground access to the City and beyond.",
      },
    ],
    content: `London hotel prices swing hard by zone: Zone 1 tourist-core hotels command a heavy premium over equivalent rooms just one or two Underground stops away in Zone 2.

Heathrow-area hotels are a genuine budget option for a late arrival or early departure, since the Piccadilly and Elizabeth lines both run direct into central London in roughly 45 and 25 minutes respectively.

Rates peak around major events (Wimbledon, New Year) and drop noticeably in January-February and late autumn — worth comparing providers if your travel dates have any flexibility.`,
  },
  {
    slug: "amsterdam",
    city: "Amsterdam",
    country: "Netherlands",
    continent: "Europe",
    airportCode: "AMS",
    heroImage: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Schiphol Airport and De Pijp, plus the best-value canal-adjacent neighborhoods.",
    trending: false,
    avgHotelPrice: 105,
    neighborhoods: [
      {
        name: "De Pijp",
        description:
          "A lively, local district south of the canal ring, De Pijp runs 15-25% cheaper than hotels directly on the canals while staying a short tram ride from Museumplein and the center.",
      },
      {
        name: "Near Schiphol Airport (AMS)",
        description:
          "Schiphol sits just 15 minutes by direct train from Amsterdam Centraal, making airport-area hotels a genuinely practical budget base, not just a layover option.",
      },
      {
        name: "Oud-West",
        description:
          "Residential and walkable, with budget boutique hotels priced below the Jordaan, plus tram access to Vondelpark and the museum quarter.",
      },
    ],
    content: `Amsterdam's canal-ring hotels carry a heavy premium for the postcard view; De Pijp and Oud-West offer comparable quality a short tram ride away for noticeably less.

Because Schiphol is unusually close to the center, comparing airport-area rates directly against city neighborhoods is worth doing — the 15-minute direct train makes it a legitimate budget base rather than just a layover convenience.

Spring (tulip season, April) and summer command the highest rates; a trip in late autumn or January-February keeps the canals just as photogenic at a meaningfully lower nightly price.`,
  },
  {
    slug: "prague",
    city: "Prague",
    country: "Czech Republic",
    continent: "Europe",
    airportCode: "PRG",
    heroImage: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Prague Airport and Žižkov, with a neighborhood price comparison for the city.",
    trending: false,
    avgHotelPrice: 55,
    neighborhoods: [
      {
        name: "Žižkov",
        description:
          "A gritty, authentic district known for its bars and the TV Tower, Žižkov consistently prices below the Old Town for comparable rooms, with a short tram ride to Wenceslas Square.",
      },
      {
        name: "Near Prague Airport (PRG)",
        description:
          "The airport sits about 17km from the center; hotels nearby are aimed at layovers, priced well under the city average, with express bus links to the metro network.",
      },
      {
        name: "Vinohrady",
        description:
          "An elegant residential district with budget guesthouses priced below the Old Town equivalents, a short walk or metro ride from the historic core.",
      },
    ],
    content: `Prague remains one of Europe's best value city breaks, and the Old Town's premium over surrounding districts like Žižkov and Vinohrady is often 30-40% for a comparable 3-star room.

Airport-area hotels make sense mainly for red-eye connections given the 30-40 minute bus-and-metro journey into the center, but they're consistently the cheapest beds in this guide.

Christmas markets and New Year push prices to their annual peak; late spring and September offer similar mild weather at a fraction of the cost across nearly every neighborhood.`,
  },
  {
    slug: "athens",
    city: "Athens",
    country: "Greece",
    continent: "Europe",
    airportCode: "ATH",
    heroImage: "https://images.unsplash.com/photo-1555993539-1732b0258235?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Athens Airport and Koukaki, plus where to stay below the Acropolis on a budget.",
    trending: false,
    avgHotelPrice: 65,
    neighborhoods: [
      {
        name: "Koukaki",
        description:
          "A quiet, walkable neighborhood just south of the Acropolis, Koukaki prices below Plaka while staying a 10-minute walk from the main archaeological sites, with a direct metro line to the airport.",
      },
      {
        name: "Near Athens Airport (ATH)",
        description:
          "Athens Airport sits about 30km from the center; hotels nearby are priced for layovers, and the direct metro line makes the city itself only about 40 minutes away when you're ready to move in.",
      },
      {
        name: "Plaka",
        description:
          "The historic neighborhood at the foot of the Acropolis commands the highest prices in the city, though booking a few streets uphill toward Anafiotika can shave a noticeable amount off the rate.",
      },
    ],
    content: `Athens rewards travelers who look one neighborhood beyond Plaka: Koukaki offers nearly the same walking distance to the Acropolis at a meaningfully lower nightly rate, and has become the city's most popular budget base as a result.

Because the metro runs directly from Athens Airport into the center in about 40 minutes, an airport-area hotel is a reasonable option mainly for very early ferry or flight connections rather than a full-trip base.

July and August bring both the highest temperatures and the highest hotel rates; late April-May or October offer comparable sightseeing weather at a lower price across the city.`,
  },
  {
    slug: "berlin",
    city: "Berlin",
    country: "Germany",
    continent: "Europe",
    airportCode: "BER",
    heroImage: "https://images.unsplash.com/photo-1560930950-5cc20e80e392?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Berlin Brandenburg Airport and Neukölln, with a district-by-district price guide.",
    trending: false,
    avgHotelPrice: 85,
    neighborhoods: [
      {
        name: "Neukölln",
        description:
          "A diverse, nightlife-heavy district with budget hotels priced well below Mitte, connected to the center by a direct U-Bahn line and popular with longer-stay visitors.",
      },
      {
        name: "Near Berlin Brandenburg Airport (BER)",
        description:
          "Hotels near the newer BER airport are aimed at layovers and early departures, priced under the city average, with the Airport Express train reaching central Berlin in about 30 minutes.",
      },
      {
        name: "Friedrichshain",
        description:
          "East of the center and known for its club scene, Friedrichshain prices below Mitte and Prenzlauer Berg for comparable rooms, with strong tram and U-Bahn connections.",
      },
    ],
    content: `Berlin's hotel prices are relatively flat compared to other European capitals, but Mitte still commands a premium over Neukölln and Friedrichshain for equivalent quality, often 20% or more.

BER's Airport Express makes a central Berlin base easy to reach, so an airport-area hotel is mainly useful for a late arrival or very early departure rather than a full-trip stay.

Rates peak around major trade fairs and New Year's Eve (a major draw in Berlin); January-February and late summer typically offer the best combination of availability and price.`,
  },
  {
    slug: "singapore",
    city: "Singapore",
    country: "Singapore",
    continent: "Asia",
    airportCode: "SIN",
    heroImage: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Changi Airport and Bugis, plus where to stay on a budget in Singapore.",
    trending: true,
    avgHotelPrice: 95,
    neighborhoods: [
      {
        name: "Bugis / Kampong Glam",
        description:
          "A historic, walkable district with budget hotels priced well below Marina Bay, close to Haji Lane's cafes and a direct MRT line to the rest of the island.",
      },
      {
        name: "Near Changi Airport (SIN)",
        description:
          "Changi's transit hotels are popular even beyond layovers thanks to the airport's own attractions, and the MRT East-West line reaches the city center in about 40 minutes.",
      },
      {
        name: "Little India",
        description:
          "Colorful and budget-friendly, Little India prices below the Marina Bay and Orchard Road hotels while staying on a direct MRT line into the financial district.",
      },
    ],
    content: `Singapore's budget hotel market centers on Bugis and Little India, both a meaningful step down in price from the Marina Bay and Orchard Road hotels without losing MRT access to the rest of the island.

Changi Airport is well connected by MRT, so an airport-area stay is a viable option even for a full trip, not just a layover, especially given Changi's own attractions like Jewel's indoor waterfall.

Rates are highest around the Formula 1 Grand Prix (September) and Chinese New Year; the months just before or after tend to offer the best value without sacrificing good weather.`,
  },
  {
    slug: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    continent: "Asia",
    airportCode: "DXB",
    heroImage: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Dubai Airport and Deira, with a price comparison across the city's main districts.",
    trending: true,
    avgHotelPrice: 90,
    neighborhoods: [
      {
        name: "Deira",
        description:
          "Dubai's old commercial heart, Deira has a dense cluster of budget hotels priced well below Downtown or Palm Jumeirah, with a metro line reaching Burj Khalifa and Dubai Mall directly.",
      },
      {
        name: "Near Dubai Airport (DXB)",
        description:
          "Hotels near DXB are priced for layovers and early departures, cheaper than the city average, with the metro red line connecting straight into central Dubai.",
      },
      {
        name: "Bur Dubai",
        description:
          "Across the Creek from Deira, Bur Dubai offers budget hotels near the historic textile souks, with metro access to the newer parts of the city.",
      },
    ],
    content: `Dubai's hotel prices scale steeply with proximity to Downtown and the Palm; Deira and Bur Dubai offer real savings for travelers willing to take a 15-20 minute metro ride into the newer districts.

DXB's central location within the city means airport-area hotels aren't purely a layover convenience — they're genuinely competitive with Deira on both price and metro access.

Prices peak from November through March when the weather is mildest; the summer months (June-August) bring the lowest rates city-wide if you don't mind the heat.`,
  },
  {
    slug: "bali",
    city: "Bali",
    country: "Indonesia",
    continent: "Asia",
    airportCode: "DPS",
    heroImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Denpasar Airport and Canggu, plus a region-by-region price guide for Bali.",
    trending: true,
    avgHotelPrice: 35,
    neighborhoods: [
      {
        name: "Canggu",
        description:
          "A surf-and-cafe town on the west coast, Canggu has a huge range of budget guesthouses priced below Seminyak, though it's a 45-60 minute drive from the airport depending on traffic.",
      },
      {
        name: "Near Denpasar Airport (DPS)",
        description:
          "Hotels around Kuta and Tuban, just minutes from the airport, are consistently the cheapest on the island and useful for a late arrival before heading further afield.",
      },
      {
        name: "Ubud",
        description:
          "Inland and set among rice terraces, Ubud's budget guesthouses are priced similarly to Kuta despite the more scenic setting, at the cost of a 60-90 minute drive from the airport.",
      },
    ],
    content: `Bali's price differences are driven more by distance from Denpasar Airport than by neighborhood prestige — Kuta and Tuban are cheap and close, while Canggu and Ubud cost a similar amount but add real travel time.

Because Bali traffic can turn a short map distance into a long drive, staying near the airport for the first or last night of a multi-region trip is a common way to avoid wasted time as well as money.

The dry season (April-October) is both the most popular and most expensive; the shoulder months of April-May and September-October offer good weather at lower rates before and after the July-August peak.`,
  },
  {
    slug: "seoul",
    city: "Seoul",
    country: "South Korea",
    continent: "Asia",
    airportCode: "ICN",
    heroImage: "https://images.unsplash.com/photo-1538485399081-7191377e8241?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Incheon Airport and Hongdae, with a district price guide for Seoul.",
    trending: false,
    avgHotelPrice: 70,
    neighborhoods: [
      {
        name: "Hongdae",
        description:
          "A university and nightlife district with a huge concentration of budget guesthouses and business hotels, Hongdae prices below Myeongdong or Gangnam while staying on a direct subway line to the rest of the city.",
      },
      {
        name: "Near Incheon Airport (ICN)",
        description:
          "Incheon is about an hour from central Seoul; hotels nearby suit layovers and early departures, priced under the city average, with the AREX express train running directly downtown.",
      },
      {
        name: "Dongdaemun",
        description:
          "A shopping and market district open late into the night, Dongdaemun has budget hotels priced below Myeongdong with direct subway access across the city.",
      },
    ],
    content: `Seoul's subway network is extensive enough that budget districts like Hongdae and Dongdaemun lose little in convenience compared to pricier Myeongdong or Gangnam, while costing noticeably less per night.

Incheon's distance from the city means an airport-area hotel makes sense mainly for a very early flight or late arrival; the AREX express train is fast, but still adds real time versus staying centrally.

Spring cherry blossoms (April) and autumn foliage (October) are Seoul's most expensive and crowded seasons; midwinter and midsummer typically bring the lowest hotel rates.`,
  },
  {
    slug: "hong-kong",
    city: "Hong Kong",
    country: "China",
    continent: "Asia",
    airportCode: "HKG",
    heroImage: "https://images.unsplash.com/photo-1536599424071-0b215a388ba7?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Hong Kong Airport and Mong Kok, plus a price comparison across the harbor.",
    trending: false,
    avgHotelPrice: 100,
    neighborhoods: [
      {
        name: "Mong Kok",
        description:
          "A dense, market-filled district in Kowloon, Mong Kok has some of the cheapest hotel rates in the city while staying on the MTR line straight into Central across the harbor.",
      },
      {
        name: "Near Hong Kong Airport (HKG)",
        description:
          "Airport-area hotels on Lantau Island are priced for layovers, with the Airport Express train reaching Central in about 24 minutes when you're ready to head into the city.",
      },
      {
        name: "Jordan / Yau Ma Tei",
        description:
          "Just south of Mong Kok, this district offers a similar price advantage over Hong Kong Island with easy MTR and Star Ferry access to Central.",
      },
    ],
    content: `Hong Kong Island's hotels command a real premium over Kowloon; Mong Kok and Jordan offer comparable quality for meaningfully less, with the MTR or the classic Star Ferry keeping the crossing cheap and fast.

Because the Airport Express is quick and reliable, an airport-area hotel is a practical option even beyond a pure layover, particularly for a first or last night.

Rates peak around Chinese New Year and the autumn trade fair season; midsummer (despite the heat and humidity) tends to offer the best value across both Kowloon and the Island.`,
  },
  {
    slug: "kuala-lumpur",
    city: "Kuala Lumpur",
    country: "Malaysia",
    continent: "Asia",
    airportCode: "KUL",
    heroImage: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near KLIA Airport and Bukit Bintang, with a price guide across Kuala Lumpur.",
    trending: false,
    avgHotelPrice: 40,
    neighborhoods: [
      {
        name: "Bukit Bintang",
        description:
          "KL's main shopping and nightlife strip has a wide spread of hotel prices; booking a block or two off Jalan Alor typically saves 15-20% versus the main tourist strip.",
      },
      {
        name: "Near KLIA Airport",
        description:
          "KLIA sits about 45km from the city; hotels nearby suit layovers and early departures, priced well under the city center, with the KLIA Ekspres train reaching KL Sentral in 28 minutes.",
      },
      {
        name: "Chinatown (Petaling Street)",
        description:
          "One of the cheapest well-located bases in the city, with budget hotels a short walk from the LRT and close to both the historic core and Bukit Bintang.",
      },
    ],
    content: `Kuala Lumpur is consistently one of Southeast Asia's best value capitals, and Chinatown offers rates well below Bukit Bintang without losing easy LRT access to the Petronas Towers and the rest of the city.

KLIA's express train makes the airport a genuine hour-or-less connection to the center, so an airport-area hotel is mainly worth it for a very early or late flight rather than a full trip base.

Rates are fairly stable year-round with the biggest jumps around national holidays and Formula 1-adjacent events; the rainy season (November-January) brings little disruption but slightly lower prices.`,
  },
  {
    slug: "delhi",
    city: "Delhi",
    country: "India",
    continent: "Asia",
    airportCode: "DEL",
    heroImage: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Delhi Airport and Paharganj, plus a district price guide for New Delhi.",
    trending: false,
    avgHotelPrice: 30,
    neighborhoods: [
      {
        name: "Paharganj",
        description:
          "The classic backpacker district next to New Delhi railway station, Paharganj has the cheapest hotel rates in the city, with metro access to Connaught Place and the rest of Delhi.",
      },
      {
        name: "Near Delhi Airport (DEL)",
        description:
          "Hotels near Indira Gandhi International Airport are priced for layovers, and the Airport Express metro line reaches New Delhi station in about 20 minutes.",
      },
      {
        name: "Karol Bagh",
        description:
          "A busy shopping and residential district with mid-range budget hotels priced below Connaught Place, on a direct metro line into the center.",
      },
    ],
    content: `Delhi's budget hotel scene centers on Paharganj and Karol Bagh, both well below Connaught Place or South Delhi in price while staying on the metro network that covers the whole city.

Because the Airport Express is fast and direct, an airport-area hotel works well for a late arrival, but most travelers are better off heading straight into Paharganj or Karol Bagh for the rest of the trip.

Winter (November-February) is Delhi's most popular and priciest season thanks to milder weather; the monsoon months (July-August) bring the lowest hotel rates city-wide.`,
  },
  {
    slug: "new-york",
    city: "New York",
    country: "United States",
    continent: "North America",
    airportCode: "JFK",
    heroImage: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near JFK Airport and Long Island City, with a borough-by-borough price comparison.",
    trending: true,
    avgHotelPrice: 180,
    neighborhoods: [
      {
        name: "Long Island City, Queens",
        description:
          "One subway stop from Midtown Manhattan, Long Island City offers newer hotels priced 25-35% below equivalent Manhattan rooms, with direct subway and ferry links across the East River.",
      },
      {
        name: "Near JFK Airport",
        description:
          "Hotels around JFK cater to layovers and early departures, priced well below Manhattan, with the AirTrain and subway connecting to the city in under an hour.",
      },
      {
        name: "Harlem",
        description:
          "Uptown Manhattan hotels in Harlem price below Midtown and Downtown for comparable quality, with multiple subway lines running directly into the rest of the island.",
      },
    ],
    content: `Manhattan hotel prices are among the highest in the world, and even a single subway stop into Queens (Long Island City) or uptown to Harlem can cut the nightly rate substantially without adding much commute time.

JFK-area hotels make the most sense for a genuine layover or very early flight; the AirTrain-to-subway connection into Manhattan takes 60-75 minutes, longer than staying in Long Island City for the same or lower price.

Rates peak around the December holidays and major events (New Year's Eve in Times Square); January-February and late summer typically offer the best value across the boroughs.`,
  },
  {
    slug: "los-angeles",
    city: "Los Angeles",
    country: "United States",
    continent: "North America",
    airportCode: "LAX",
    heroImage: "https://images.unsplash.com/photo-1444723121867-7a241cacace9?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near LAX Airport and Koreatown, plus a neighborhood price guide for Los Angeles.",
    trending: false,
    avgHotelPrice: 140,
    neighborhoods: [
      {
        name: "Koreatown",
        description:
          "Central and dense with budget hotels, Koreatown prices below Hollywood or Santa Monica while sitting on the Metro Purple Line, useful given LA's sprawl.",
      },
      {
        name: "Near LAX Airport",
        description:
          "The hotel strip along Century Boulevard is priced for layovers and red-eyes, with free shuttles to the terminals and reasonable freeway access to the rest of the city.",
      },
      {
        name: "Downtown LA",
        description:
          "Once mainly a business district, Downtown now has a growing hotel scene priced below Hollywood and the Westside, with Metro rail connections to Koreatown and Pasadena.",
      },
    ],
    content: `Los Angeles' sprawl means neighborhood choice matters as much for logistics as price — Koreatown and Downtown offer real savings over Hollywood or Santa Monica while staying on the (still limited but growing) Metro rail network.

Because LA's freeways can turn a short map distance into a long drive at rush hour, an LAX-area hotel is a reasonable choice for a first or last night regardless of which part of the city you're exploring.

Rates peak in summer (June-August) and around major awards season events (February-March); late autumn and January typically bring the lowest citywide rates.`,
  },
  {
    slug: "toronto",
    city: "Toronto",
    country: "Canada",
    continent: "North America",
    airportCode: "YYZ",
    heroImage: "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Toronto Pearson Airport and the Entertainment District, with a price guide.",
    trending: false,
    avgHotelPrice: 120,
    neighborhoods: [
      {
        name: "Entertainment District",
        description:
          "Close to the CN Tower and downtown core, this district has a wide range of hotel prices; booking a block or two north of King Street often saves 15-20% versus the waterfront properties.",
      },
      {
        name: "Near Pearson Airport (YYZ)",
        description:
          "Hotels around Pearson are priced for layovers and early departures, with the UP Express train reaching Union Station downtown in about 25 minutes.",
      },
      {
        name: "The Annex",
        description:
          "A leafy, university-adjacent neighborhood with budget guesthouses priced below downtown, on a direct subway line to the financial district.",
      },
    ],
    content: `Toronto's downtown waterfront and Entertainment District command the highest hotel rates in the city; the Annex and areas just north of King Street offer comparable quality for noticeably less, still on the subway network.

Because the UP Express makes Pearson a quick, reliable connection to Union Station, an airport-area hotel works well for a late arrival or early departure without much added travel time.

Rates peak in summer and around major festivals (TIFF in September); January-February and late autumn typically bring the best value across the city.`,
  },
  {
    slug: "cancun",
    city: "Cancún",
    country: "Mexico",
    continent: "North America",
    airportCode: "CUN",
    heroImage: "https://images.unsplash.com/photo-1552074284-5e88ef1aef18?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Cancún Airport and Ciudad Cancún, plus a price guide beyond the Hotel Zone.",
    trending: false,
    avgHotelPrice: 75,
    neighborhoods: [
      {
        name: "Ciudad Cancún (Downtown)",
        description:
          "The local city center away from the beach strip, Downtown Cancún has hotels priced 40-50% below the Hotel Zone, with regular buses running along the coast to the beaches.",
      },
      {
        name: "Near Cancún Airport (CUN)",
        description:
          "Hotels close to the airport suit layovers and early departures, priced below the Hotel Zone, with easy access to both Downtown and the beach strip by taxi or bus.",
      },
      {
        name: "Hotel Zone (Zona Hotelera)",
        description:
          "The beachfront strip commands the highest prices in the region; booking at the quieter southern end typically costs less than the resorts closest to Punta Cancún.",
      },
    ],
    content: `Cancún's biggest price divide is beach access versus everything else: Hotel Zone rooms carry a heavy premium over Downtown Cancún, where a 20-30 minute bus ride still gets you to the same beaches for a fraction of the price.

An airport-area hotel is a practical add-on for a very early departure, since it sits roughly between Downtown and the Hotel Zone and avoids a long taxi ride at odd hours.

Hurricane season (June-November) brings the lowest rates but real weather risk; the December-April dry season is both the most popular and most expensive time to visit.`,
  },
  {
    slug: "rio-de-janeiro",
    city: "Rio de Janeiro",
    country: "Brazil",
    continent: "South America",
    airportCode: "GIG",
    heroImage: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Rio-Galeão Airport and Botafogo, with a neighborhood price guide for Rio.",
    trending: true,
    avgHotelPrice: 55,
    neighborhoods: [
      {
        name: "Botafogo",
        description:
          "A residential, well-connected district with views of Sugarloaf, Botafogo prices below Copacabana and Ipanema while sitting on a direct metro line to both beaches and downtown.",
      },
      {
        name: "Near Rio-Galeão Airport (GIG)",
        description:
          "Hotels near the international airport suit layovers and early departures, priced below the beach neighborhoods, with buses and taxis reaching the Zona Sul in 30-45 minutes.",
      },
      {
        name: "Flamengo",
        description:
          "Bordering a large waterfront park, Flamengo offers budget hotels priced below Copacabana with an easy metro ride to the main beach districts.",
      },
    ],
    content: `Rio's beachfront neighborhoods (Copacabana, Ipanema) carry the highest hotel rates in the city; Botafogo and Flamengo offer real savings just a few metro stops inland, without losing quick access to the sand.

Rio-Galeão sits well outside the Zona Sul, so an airport-area hotel makes the most sense for a very early or late flight rather than a full-trip base.

Carnival (February-March) is by far the most expensive and crowded time to visit; the shoulder months of April-June and September-November offer good weather at a fraction of peak-season rates.`,
  },
  {
    slug: "buenos-aires",
    city: "Buenos Aires",
    country: "Argentina",
    continent: "South America",
    airportCode: "EZE",
    heroImage: "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Ezeiza Airport and San Telmo, plus a barrio-by-barrio price guide.",
    trending: false,
    avgHotelPrice: 45,
    neighborhoods: [
      {
        name: "San Telmo",
        description:
          "Buenos Aires' historic bohemian quarter has a wide range of budget guesthouses, typically cheaper than Recoleta or Palermo while staying close to the city's antique markets and tango bars.",
      },
      {
        name: "Near Ezeiza Airport (EZE)",
        description:
          "Ezeiza sits about 35km from downtown; hotels nearby suit layovers and early departures, priced below the city average, with shuttle buses reaching the center in about an hour.",
      },
      {
        name: "Palermo",
        description:
          "A trendy, leafy district popular with longer-stay visitors, Palermo costs more than San Telmo but less than Recoleta, with a strong restaurant and nightlife scene.",
      },
    ],
    content: `Buenos Aires offers strong value across most neighborhoods, with San Telmo consistently the cheapest well-located base and Recoleta commanding the highest prices for its proximity to the famous cemetery and museums.

Ezeiza's distance from downtown means an airport-area hotel is mainly useful for a late arrival before a shuttle bus into San Telmo or Palermo the next morning.

Rates are highest during the Southern Hemisphere summer (December-February) and around major tango festivals; the mild autumn months (April-May) offer excellent value.`,
  },
  {
    slug: "lima",
    city: "Lima",
    country: "Peru",
    continent: "South America",
    airportCode: "LIM",
    heroImage: "https://images.unsplash.com/photo-1531968455001-5c5272a41129?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Lima Airport and Barranco, with a district price guide for Lima.",
    trending: false,
    avgHotelPrice: 40,
    neighborhoods: [
      {
        name: "Barranco",
        description:
          "Lima's bohemian, art-filled district by the coast has budget guesthouses priced below Miraflores, with a short taxi or bus ride to the clifftop malecón.",
      },
      {
        name: "Near Lima Airport (LIM)",
        description:
          "Hotels near Jorge Chávez Airport suit layovers and early departures, priced below Miraflores, though traffic can make the drive into the city center longer than the distance suggests.",
      },
      {
        name: "Miraflores",
        description:
          "The main tourist base with ocean views and the highest hotel prices in the city; booking a few blocks inland from the clifftop parks typically costs less.",
      },
    ],
    content: `Lima's coastal districts (Miraflores, Barranco) are where most travelers base themselves, and Barranco consistently undercuts Miraflores in price while offering a similarly walkable, scenic setting.

Because Lima traffic is notoriously heavy, an airport-area hotel is worth considering for a very early or late flight, even though it sits a real distance from the coastal districts.

The Southern Hemisphere summer (December-March) brings the warmest weather and highest rates; the coastal fog season (June-September, locally called garúa) offers lower prices for travelers who don't mind grey skies.`,
  },
  {
    slug: "bogota",
    city: "Bogotá",
    country: "Colombia",
    continent: "South America",
    airportCode: "BOG",
    heroImage: "https://images.unsplash.com/photo-1568632234157-ce7aecd03d0d?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near El Dorado Airport and La Candelaria, plus a price guide across Bogotá.",
    trending: false,
    avgHotelPrice: 35,
    neighborhoods: [
      {
        name: "La Candelaria",
        description:
          "Bogotá's colonial old town has a dense cluster of budget hostels and guesthouses, generally cheaper than the northern business districts while close to the main museums and Monserrate cable car.",
      },
      {
        name: "Near El Dorado Airport (BOG)",
        description:
          "Hotels near El Dorado suit layovers and early departures, priced below the northern neighborhoods, with reasonably direct bus and taxi access into the center.",
      },
      {
        name: "Chapinero",
        description:
          "A central, well-connected district between La Candelaria and the wealthier north, Chapinero offers a middle price point with good access to both.",
      },
    ],
    content: `La Candelaria remains Bogotá's best value base for sightseeing, priced well below the northern business and nightlife districts like Zona Rosa while sitting close to the Gold Museum and historic center.

Bogotá's altitude and traffic make an airport-area hotel a sensible choice mainly for a very early or late flight, since the drive into La Candelaria can take longer than the map distance suggests.

Rates are fairly stable year-round given Bogotá's consistent climate, with the biggest jumps around major conferences and the December holiday season.`,
  },
  {
    slug: "cairo",
    city: "Cairo",
    country: "Egypt",
    continent: "Africa",
    airportCode: "CAI",
    heroImage: "https://images.unsplash.com/photo-1539768942893-daf53e448371?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Cairo Airport and Downtown, with a price guide near the Pyramids of Giza.",
    trending: false,
    avgHotelPrice: 30,
    neighborhoods: [
      {
        name: "Downtown Cairo",
        description:
          "The city's historic commercial core has a wide range of budget hotels, generally cheaper than Zamalek or Giza, with metro access across the city.",
      },
      {
        name: "Near Cairo Airport (CAI)",
        description:
          "Hotels near Cairo International Airport suit layovers and early departures, priced below Downtown, with taxis and ride-hailing apps covering the roughly 30-minute trip into the city.",
      },
      {
        name: "Giza (near the Pyramids)",
        description:
          "Staying close to the Pyramids costs more than Downtown for equivalent quality, but rooftop views of the Pyramids at sunrise are a genuine draw worth the premium for some travelers.",
      },
    ],
    content: `Downtown Cairo consistently offers the cheapest well-located hotel rooms in the city, while Giza commands a premium for its proximity to the Pyramids that some travelers find worth paying for the view alone.

An airport-area hotel is a reasonable option for a late arrival or very early departure, with taxis and ride-hailing apps making the roughly 30-minute trip into Downtown straightforward outside rush hour.

Winter (October-April) is Cairo's most popular and priciest season thanks to milder weather; the summer months bring intense heat but noticeably lower hotel rates.`,
  },
  {
    slug: "marrakech",
    city: "Marrakech",
    country: "Morocco",
    continent: "Africa",
    airportCode: "RAK",
    heroImage: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Marrakech Airport and the Medina, plus a price guide across the city.",
    trending: false,
    avgHotelPrice: 45,
    neighborhoods: [
      {
        name: "Medina (Old City)",
        description:
          "Home to the Jemaa el-Fnaa square and the souks, the Medina has a huge range of budget riads; booking a few streets off the main square typically saves a noticeable amount versus the most central options.",
      },
      {
        name: "Near Marrakech Airport (RAK)",
        description:
          "The airport is unusually close to the Medina, about 15-20 minutes by taxi, making airport-area hotels a practical option even beyond a pure layover.",
      },
      {
        name: "Gueliz (New City)",
        description:
          "The modern part of Marrakech, Gueliz has straightforward mid-range hotels priced similarly to the Medina but with a more contemporary, less maze-like layout.",
      },
    ],
    content: `Marrakech's Medina holds most of the city's budget riads and guesthouses, with prices varying widely by exact location — a few streets off Jemaa el-Fnaa can cost noticeably less than a room directly on the square.

Because the airport sits close to the Medina, an airport-area hotel is a genuinely practical base rather than just a layover convenience, especially for a late arrival into the old city's narrow, hard-to-navigate streets.

Spring (March-May) and autumn (September-November) are the most popular and priciest seasons thanks to mild weather; the peak summer heat brings the lowest hotel rates.`,
  },
  {
    slug: "cape-town",
    city: "Cape Town",
    country: "South Africa",
    continent: "Africa",
    airportCode: "CPT",
    heroImage: "https://images.unsplash.com/photo-1591117207239-788bf8de6c3b?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Cape Town Airport and Observatory, with a suburb-by-suburb price guide.",
    trending: true,
    avgHotelPrice: 55,
    neighborhoods: [
      {
        name: "Observatory",
        description:
          "A student and artist neighborhood near the University of Cape Town, Observatory prices well below the City Bowl or Camps Bay while staying a short drive from the center.",
      },
      {
        name: "Near Cape Town Airport (CPT)",
        description:
          "Hotels near the airport suit layovers and early departures, priced below the coastal suburbs, with a roughly 20-minute drive into the City Bowl outside rush hour.",
      },
      {
        name: "City Bowl (Gardens / Vredehoek)",
        description:
          "Central and walkable to the V&A Waterfront and Table Mountain cable car, the City Bowl costs more than Observatory but less than beachfront Camps Bay.",
      },
    ],
    content: `Cape Town's beachfront suburbs like Camps Bay carry the highest hotel rates in the city; the City Bowl offers a strong middle ground, and Observatory undercuts both for travelers willing to drive or Uber a bit further.

An airport-area hotel is a sensible choice for a late arrival, since the roughly 20-minute drive into the City Bowl is straightforward outside peak traffic hours.

Cape Town's summer (December-February) is both the most popular and most expensive season; the mild winter months (June-August) bring lower rates and fewer crowds, with occasional rain.`,
  },
  {
    slug: "nairobi",
    city: "Nairobi",
    country: "Kenya",
    continent: "Africa",
    airportCode: "NBO",
    heroImage: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Nairobi Airport and Westlands, plus a price guide for a Kenya safari stopover.",
    trending: false,
    avgHotelPrice: 40,
    neighborhoods: [
      {
        name: "Westlands",
        description:
          "A modern commercial district popular with business travelers, Westlands has a range of mid-range hotels priced below the city's luxury safari lodges, with easy access to the airport and city center.",
      },
      {
        name: "Near Jomo Kenyatta Airport (NBO)",
        description:
          "Hotels near the airport suit layovers between safari flights, priced below Westlands, and close to Nairobi National Park for a short game drive without a full city trip.",
      },
      {
        name: "Karen",
        description:
          "A leafy suburb near Nairobi National Park, Karen has guesthouses priced similarly to Westlands with a quieter, greener setting further from downtown traffic.",
      },
    ],
    content: `Nairobi functions for many travelers as a stopover before or after a safari, and airport-area hotels near Jomo Kenyatta are genuinely practical given how many itineraries involve an early-morning charter flight to the Maasai Mara or another reserve.

Westlands offers the best balance of price and convenience for travelers spending a full day or two in the city itself, with more dining and shopping options than the airport strip.

Rates are highest during the Great Migration season (July-October) when safari demand pushes up prices across the region, including in Nairobi; the shoulder months offer better value with similar wildlife viewing further into the parks.`,
  },
  {
    slug: "sydney",
    city: "Sydney",
    country: "Australia",
    continent: "Oceania",
    airportCode: "SYD",
    heroImage: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Sydney Airport and Newtown, with a suburb-by-suburb price guide.",
    trending: true,
    avgHotelPrice: 130,
    neighborhoods: [
      {
        name: "Newtown / Inner West",
        description:
          "A creative, cafe-filled district with budget hotels priced well below the CBD or Bondi, connected by direct train into central Sydney in about 15 minutes.",
      },
      {
        name: "Near Sydney Airport (SYD)",
        description:
          "Sydney's airport is unusually close to the city, and hotels nearby are priced below the CBD, with the airport train line reaching Central Station in about 15 minutes.",
      },
      {
        name: "Surry Hills",
        description:
          "Just south of the CBD, Surry Hills offers boutique budget hotels priced below Circular Quay or The Rocks, an easy walk or short bus ride into the center.",
      },
    ],
    content: `Sydney's harbourfront hotels around Circular Quay and The Rocks carry the highest rates in the city; Surry Hills and Newtown offer real savings just a short train or bus ride away.

Because Sydney Airport sits close to the city center, an airport-area hotel is a genuinely competitive option on price, not just a layover convenience, especially for a first or last night.

Rates peak during the Southern Hemisphere summer (December-February) and around New Year's Eve fireworks; the mild autumn and spring shoulder seasons offer the best value.`,
  },
  {
    slug: "auckland",
    city: "Auckland",
    country: "New Zealand",
    continent: "Oceania",
    airportCode: "AKL",
    heroImage: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?q=80&w=1600&auto=format&fit=crop",
    summary: "Cheap hotels near Auckland Airport and Ponsonby, plus a suburb price guide for Auckland.",
    trending: false,
    avgHotelPrice: 110,
    neighborhoods: [
      {
        name: "Ponsonby",
        description:
          "A trendy inner suburb with boutique budget guesthouses priced below the CBD waterfront, a short bus ride from downtown and the Sky Tower.",
      },
      {
        name: "Near Auckland Airport (AKL)",
        description:
          "Hotels near the airport suit layovers and early departures, priced below the city center, with a roughly 30-40 minute bus or shuttle ride into the CBD.",
      },
      {
        name: "Parnell",
        description:
          "A historic, leafy suburb close to the waterfront, Parnell offers guesthouses priced below the CBD with an easy walk or short bus ride into downtown.",
      },
    ],
    content: `Auckland's CBD waterfront hotels command the highest rates in the city; Ponsonby and Parnell offer comparable quality a short bus ride away for meaningfully less.

Auckland Airport sits a real distance from downtown, so an airport-area hotel makes the most sense for a genuine layover or very early flight rather than a full-trip base.

Summer (December-February) is Auckland's most popular and expensive season; the shoulder months of March-April and October-November offer good weather at a lower price across the city.`,
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getTrendingDestinations(): Destination[] {
  return destinations.filter((d) => d.trending);
}

function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Resolves free-text search input ("Lisbon", "lisbon", "LIS") to a known destination slug. */
export function resolveDestinationSlug(input: string): string {
  const needle = slugify(input);
  const match = destinations.find(
    (d) => d.slug === needle || slugify(d.city) === needle || d.airportCode?.toLowerCase() === input.trim().toLowerCase()
  );
  return match?.slug ?? (needle || destinations[0].slug);
}

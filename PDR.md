# Product Design Report (PDR)
## Project Name: Pune Beats Live Music Band Portfolio

---

## 1. Project Overview

**Pune Beats** is an official band portfolio and artist booking website for a live music collective based in Pune, Maharashtra.

The website helps event organizers, cafes, wedding planners, and corporate companies easily discover Pune Beats, explore their performance setups, meet the band members, check past event memories, and book them directly with a single click.

- **Band Name:** Pune Beats
- **Tagline:** Live Music. Unforgettable Moments.
- **Location:** FC Road, Shivajinagar, Pune, Maharashtra
- **Band Coordinator & Lead Artist:** Akshay Bansode (+91 7276672748)
- **Sound Engineer:** Prachi Pawar

---

## 2. Why This Project Was Created (Problem & Solution)

### The Problem:
- People who want to book live music for weddings, college fests, or cafes struggle to find reliable band details in Pune.
- Pricing, equipment requirements, and artist lineups are often unclear.
- Booking through middle agents causes delays and extra costs.

### The Solution:
Pune Beats website provides:
1. **Clear Packages:** 4 transparent setups (Solo, Duo, 3-Piece, Full Band).
2. **Direct Contact:** 1-click WhatsApp and direct phone booking with the band leader.
3. **Proof of Experience:** Real photos of past shows (Diwali Pahat, Corporate Galas, College Fests).
4. **Fast Multi-Page Website:** Dedicated pages for Home, About Us, Performances, Artists, Events, Gallery, and Contact.

---

## 3. Who Is This Website For? (Target Users)

1. **Cafe & Bistro Owners:** Looking for a solo guitarist or acoustic duo for weekend evenings.
2. **Corporate HRs & Event Planners:** Looking for an energetic live band with a professional sound engineer for annual dinners.
3. **Wedding Families & Sangeet Planners:** Looking for a full 6-7 member band to perform Bollywood dance and romantic hits.
4. **College Fest Committees:** Looking for a high-energy live band for college festivals.
5. **Cultural Event Organizers:** Looking for morning classical or semi-classical music for *Diwali Pahat*.

---

## 4. Website Pages & Features

The website is organized into **7 simple pages**:

```
[ PUNE BEATS ]
├── Home          -> Eye-catching concert banner & quick booking buttons
├── About Us      -> Story of the band, mission, and live show statistics
├── Performances  -> 4 performance packages with features and sound info
├── Artists       -> Profiles of all 6 band musicians and their instruments
├── Past Events   -> 8 past show memories (Diwali, Corporate, College Fest, etc.)
├── Gallery       -> Live concert photo collection
└── Contact       -> Akshay Bansode's phone, email, address, and booking form
```

### Page Breakdown:

### 1. Home (`/home`)
- **Headline:** *"LIVE MUSIC. UNFORGETTABLE MOMENTS."*
- **Background:** High-quality live concert stage photo.
- **Buttons:** 
  - `Explore Artists` (opens Artists page)
  - `Contact Us` (opens Contact page)

### 2. About Us (`/about`)
- Shares the story of Pune Beats and its roots in Pune's music culture.
- **Key Statistics:**
  - **150+** Verified Artists
  - **500+** Live Shows
  - **40+** Pune Venues
  - **98%** Happy Audiences

### 3. Performances (`/performance`)
Showcases 4 clear packages so clients can choose the right setup:

| Package | Artists Included | Best For | Sound Equipment |
| :--- | :--- | :--- | :--- |
| **1) Solo Guitarist** | 1 Artist (Akshay Bansode) | Cafes, Art Shows, Private Dinners | Compact amplifier & vocal mic |
| **2) Duo Band** | 2 Artists (Guitar + Singer / Cajon) | Cocktail Evenings, Rooftop Gigs | Portable stereo PA sound system |
| **3) 3 Piece Band** | 3 Artists (Guitar + Singer + Drums/Keys) | Sangeet Nights, College Fests, Clubs | Full stage audio mixing setup |
| **4) Connect Band** | 6-7 Artists (Full Band + Emcee) | Grand Weddings, Corporate Galas | Full concert audio + Sound Engineer (Prachi Pawar) |

### 4. Artists (`/artists`)
Introduces the team behind Pune Beats:
- **Akshay Bansode** — Lead Guitarist (Acoustic & Rhythm Guitar)
- **Riya Sharma** — Singer (Lead Vocalist)
- **Punit Varma** — Drummer (Drums & Percussion)
- **Niya Raut** — Keyboard Player (Synthesizer & Piano)
- **Poonam Agrawal** — Electric Guitarist (Electric Guitar Solos)
- **Rishabh Malhotra** — Anchor (Host & Emcee)

### 5. Past Events (`/events`)
Proves the band's real-world versatility with 8 distinct events:
1. **Diwali Pahat Sangeet Mehfil** (*Diwali Pahat*) — Sarasbaug, Pune
2. **Diwali Grand Celebration** (*Diwali Celebration*) — Balewadi High Street, Pune
3. **Corporate Annual Gala & Awards** (*Corporate*) — JW Marriott, Pune
4. **Original Track Music Composing** (*Composing*) — Pune Beats Studio, Pune
5. **Live Band Studio Recording Session** (*Recording*) — Sound Space Studio, Pune
6. **College Music Festival** (*College Fest*) — COEP Ground, Pune
7. **Live Rock Night** (*Rock Night*) — Koregaon Park, Pune
8. **Grand Wedding Celebration** (*Wedding*) — The Westin, Pune

### 6. Gallery (`/gallery`)
- Interactive photo grid showing live stage performances, guitar solos, and enthusiastic crowds.
- Photos zoom smoothly when the user hovers over them.

### 7. Contact Us (`/contact`)
- **Direct Contact Card:**
  - **Name:** Akshay Bansode (Lead Guitarist & Coordinator)
  - **Phone / WhatsApp:** +91 7276672748
  - **Email:** akshaybansode2@gmail.com
  - **Address:** FC Road, Shivajinagar, Pune, Maharashtra 411005
- **Instant WhatsApp Button:** Opens WhatsApp directly with a pre-written greeting message.
- **Booking Form:** Allows clients to enter their Name, Phone, Email, Event Date, Artist requirement, and message.

---

## 5. Technology Used (Simple Explanation)

- **Angular 22:** Used to build the website so clicking tabs switches pages instantly without reloading.
- **TypeScript:** Powers the data (lists of artists, packages, and events) cleanly with zero errors.
- **HTML5 & CSS3:** Designed with a dark modern purple/neon music theme that looks great on laptops, tablets, and phones.
- **WhatsApp Web API:** Automatically connects clients to WhatsApp chat without saving the number first.

---

## 6. How Booking Works (User Flow)

```
1. Client visits website ->
2. Looks at "Performances" or "Past Events" ->
3. Decides what setup they need (Solo, Duo, 3-Piece, or Full Band) ->
4. Clicks "Book an Artist" or "WhatsApp" ->
5. Chats directly with Akshay Bansode to confirm date and time.
```

---

## 7. Future Upgrades Planned

1. **Audio Player:** Add 30-second audio song samples so clients can hear the band's voice and guitar before booking.
2. **Availability Calendar:** Show which dates are already booked and which are free.
3. **Online Advance Payment:** Allow clients to pay an advance booking deposit using UPI (Google Pay, PhonePe).

---

## 8. Conclusion

The **Pune Beats** website is a modern, fast, and simple live music portfolio. It makes artist booking professional, transparent, and easy for everyone in Pune, while giving the band a strong digital presence.

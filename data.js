window.PORTFOLIO_DATA = {
  elevations: [
    {
      id: 'front',
      title: 'Front 3D Elevation (North Road Facade)',
      caption: 'North-facing street view featuring twin parking gate, dark stone pier & timber louvers',
      badge: '3D Elevation · 1 / 3',
      img: 'assets/renders/elevation-front.jpg'
    },
    {
      id: 'ne',
      title: 'North-East Perspective (Golden Hour)',
      caption: 'Three-quarter East-side perspective showcasing facade lighting & cantilevered balconies',
      badge: '3D Elevation · 2 / 3',
      img: 'assets/renders/elevation-ne.jpg'
    },
    {
      id: 'nw',
      title: 'North-West Perspective (Dusk View)',
      caption: 'Three-quarter West-side perspective highlighting stone tower, chajjas & rooftop pergola',
      badge: '3D Elevation · 3 / 3',
      img: 'assets/renders/elevation-nw.jpg'
    }
  ],

  floors: [
    {
      id: 'ground',
      label: 'Ground Floor',
      shortLabel: 'Ground Floor (11\'-6")',
      title: 'Ground Floor — Arrival, Twin Parking & Guest Suite',
      height: 'Floor Height: 11\'-6"',
      drawingImage: 'assets/drawings/01-floor-plans-1.png',
      pdfLink: 'assets/pdfs/01-Architectural-Floor-Plans.pdf',
      sheetRef: 'Ground Floor Plan | North-Facing Road',
      summary:
        'Designed around a generous covered twin-car parking bay on the North road frontage with a landscaped planter edge, transitioning into a private ground-level living suite, full kitchen, utility, puja niche, and guest bedroom.',
      rooms: [
        { name: 'Twin Covered Parking', dim: '24\'-11" × 15\'-2"', note: 'Main Gate & East Landscape Strip' },
        { name: 'Living Room', dim: '19\'-5" × 8\'-6"', note: 'Main Entry via MD (3\'-6"×7\'-6")' },
        { name: 'Kitchen', dim: '13\'-0" × 9\'-3"', note: 'Window KW (4\'-0"×3\'-0")' },
        { name: 'Utility', dim: '8\'-8" × 4\'-2"', note: 'Access via D1A with Threshold' },
        { name: 'Bed Room', dim: '11\'-0" × 11\'-1"', note: 'East/Rear Corner, W2 & W3' },
        { name: 'Common Toilet (C-Toilet)', dim: '5\'-0" × 5\'-8"', note: 'Ventilator V (2\'-0"×3\'-0")' },
        { name: 'Puja Room', dim: '4\'-0" × 4\'-0"', note: 'Double-leaf PD Door' },
        { name: 'Staircase (GF to FF)', dim: '10" Tread × 6.5" Riser', note: 'Waist Slab (166mm Riser)' }
      ],
      highlights: [
        'Two full-size car bays inside a 24\'-11" × 15\'-2" clear parking zone supported by 18"×18" transfer beam B7 overhead.',
        'Inverted beams detailed at the Puja/Living interface and staircase landing to preserve clean ceiling soffits.',
        'Cross-ventilated kitchen and rear utility zone separated by D1A threshold door.'
      ]
    },
    {
      id: 'first',
      label: 'First Floor',
      shortLabel: 'First Floor (10\'-6")',
      title: 'First Floor — Formal Living, Dining & Primary Kitchen',
      height: 'Floor Height: 10\'-6"',
      drawingImage: 'assets/drawings/01-floor-plans-2.png',
      pdfLink: 'assets/pdfs/01-Architectural-Floor-Plans.pdf',
      sheetRef: 'First Floor Plan | North-Facing Road',
      summary:
        'The primary entertaining and family floor features a grand double-aspect formal living space, a dedicated dining alcove anchored by a 6\'-9" bay window and breakfast counter, a spacious kitchen-utility wing, a larger Puja room, and an en-suite bedroom.',
      rooms: [
        { name: 'Formal Living', dim: '15\'-9" × 19\'-2"', note: 'Grand entry via MD1 (5\'-0"×8\'-6")' },
        { name: 'Dining & Breakfast Counter', dim: 'Bay Window BW (6\'-9"×4\'-0")', note: 'East-facing architectural projection' },
        { name: 'Kitchen', dim: '11\'-0" × 12\'-0"', note: 'Window KW1 (3\'-6"×3\'-0")' },
        { name: 'Utility', dim: '11\'-0" × 4\'-2"', note: 'Rear service veranda' },
        { name: 'Bed Room', dim: '13\'-0" × 11\'-1"', note: 'North-South cross ventilation (W3)' },
        { name: 'Attached Toilet (A-Toilet)', dim: '5\'-0" × 6\'-0"', note: 'Sunken slab with lightweight cinder fill' },
        { name: 'Puja Room', dim: '7\'-5" × 5\'-7"', note: 'Dedicated sacred alcove near dining' },
        { name: 'Staircase (FF to SF)', dim: '10" Tread × 6" Riser', note: 'Waist Slab (152mm Riser)' }
      ],
      highlights: [
        'Double-door formal entrance (MD1: 5\'-0"×8\'-6") paired with full-height stair landing daylighting (FD).',
        'Structural inverted beams (B1 & B6) and sunken toilet slabs engineered in the First Floor Roof layout for flush ceiling finishes.',
        'Integrated breakfast counter bridging the 11\'-0"×12\'-0" kitchen and formal dining zone.'
      ]
    },
    {
      id: 'second',
      label: 'Second Floor',
      shortLabel: 'Second Floor (9\'-6")',
      title: 'Second Floor — Private Family Lounge & Dual Suites',
      height: 'Floor Height: 9\'-6"',
      drawingImage: 'assets/drawings/01-floor-plans-3.png',
      pdfLink: 'assets/pdfs/01-Architectural-Floor-Plans.pdf',
      sheetRef: 'Second Floor Plan | North-Facing Road',
      summary:
        'A serene upper family level centered around an informal living lounge and lobby, flanked by two spacious bedrooms with generous attached bathrooms and dual private balconies.',
      rooms: [
        { name: 'Informal Living', dim: '14\'-3" × 12\'-3"', note: 'Central family lounge' },
        { name: 'Master / Rear Bed Room', dim: '14\'-1" × 11\'-1"', note: 'Dual W5 (2\'-0"×6\'-0") + W4 (3\'-0"×4\'-0")' },
        { name: 'Rear A-Toilet (with Tub)', dim: '10\'-4" × 5\'-0"', note: 'Includes bathtub & rear balcony access' },
        { name: 'Front Bed Room', dim: '11\'-11" × 11\'-0"', note: 'Front elevation windows (FD)' },
        { name: 'Front A-Toilet', dim: '5\'-0" × 11\'-0"', note: 'Dual ventilators (V)' },
        { name: 'Lobby', dim: '6\'-9" × 6\'-9"', note: 'Connects lounge & front balcony' },
        { name: 'Front Balcony', dim: '9\'-0" × 4\'-1"', note: 'Overlooking North road' },
        { name: 'Rear Balcony', dim: '3\'-6" × 5\'-9"', note: 'Private dressing/utility balcony' }
      ],
      highlights: [
        'Luxury 10\'-4" × 5\'-0" attached bath with dedicated bathtub zone and adjacent private balcony.',
        'Front 9\'-0" × 4\'-1" balcony accessible from the 6\'-9" × 6\'-9" lobby for street-facing outdoor leisure.',
        'Upper stair flight (SF to Terrace) tuned to a gentle 5.4" (137mm) riser.'
      ]
    },
    {
      id: 'terrace',
      label: 'Terrace & Skylight',
      shortLabel: 'Terrace Floor (9\'-0" SHR)',
      title: 'Terrace Floor — Open Roof Deck & Skylight Core',
      height: 'SHR Height: 9\'-0"',
      drawingImage: 'assets/drawings/01-floor-plans-4.png',
      pdfLink: 'assets/pdfs/01-Architectural-Floor-Plans.pdf',
      sheetRef: 'Terrace Floor Plan | North-Facing Road',
      summary:
        'An expansive open terrace deck crowned by a 9\'-0" Staircase Headroom (SHR) featuring a dedicated skylight cutout to flood the internal stairwell with natural zenithal daylight.',
      rooms: [
        { name: 'Open Terrace Deck', dim: 'Full 30\'×40\' Footprint', note: 'Waterproofed M25 roof slab' },
        { name: 'Staircase Headroom (SHR)', dim: 'Height: 9\'-0"', note: 'Access via D1A door' },
        { name: 'Skylight Cutout', dim: 'Over Stairwell Core', note: 'Natural daylight shaft through levels' },
        { name: 'Column Future Provision', dim: '3\'-0" Stubs at Terrace FFL', note: 'Structural frame rated G+3+SHR' }
      ],
      highlights: [
        'Columns C1, C3, C6, C9 & C12 terminate 3\'-0" above Second Floor Roof FFL while SHR columns (C2, C5, C8) continue up.',
        'Skylight cutout framed cleanly within the 7" & 6" reinforced terrace roof slab.'
      ]
    },
    {
      id: 'site',
      label: 'Site & Borewell',
      shortLabel: 'Site & Borewell Plan',
      title: 'Site Layout — 30\'×40\' Plot & Borewell Positioning',
      height: 'Plot: 30\'-0" × 40\'-0"',
      drawingImage: 'assets/drawings/02-approval-sheets-3.png',
      pdfLink: 'assets/pdfs/02-Approval-Architectural-Sheets.pdf',
      sheetRef: 'Sheet 03 of 03 | Scale 1:100 (A3)',
      summary:
        'Site utility survey establishing the exact borewell borehole coordinates relative to the North road setback and boundary lines, coordinated with footing clearances.',
      rooms: [
        { name: 'Site Dimensions', dim: '30\'-0" × 40\'-0"', note: '1,200 sq.ft. North-Facing Plot' },
        { name: 'Borewell Offset (Horizontal)', dim: '18\'-4" from Right Boundary', note: 'Coordinated clear of footings' },
        { name: 'Borewell Setback (Front)', dim: '4\'-6" from North Boundary', note: 'Accessible from front parking bay' },
        { name: 'Approval Revision', dim: 'R0 (30-Dec-25) / R1 (20-Feb-26)', note: 'Soundarya Layout Approval Set' }
      ],
      highlights: [
        'Positioned inside the front parking bay zone (4\'-6" inside the North property line) for future pump servicing.',
        'Coordinated cleanly against Footing F1/CF3/FB1 zones in the structural layout.'
      ]
    }
  ],

  columns: [
    { id: 'C1', size: '9" × 18"', fdnToGf: '04-Y20 + 06-Y16', gfToFf: '04-Y20 + 06-Y16', ffToSf: '04-Y20 + 06-Y16', sfToShr: 'Terminates 3\'-0" above SF Roof FFL' },
    { id: 'C2', size: '9" × 18"', fdnToGf: '04-Y16 + 04-Y12', gfToFf: '04-Y16 + 04-Y12', ffToSf: '04-Y16 + 04-Y12', sfToShr: '08-Y12 (continues to SHR)' },
    { id: 'C3', size: '9" × 24"', fdnToGf: '12-Y16', gfToFf: '12-Y16', ffToSf: '12-Y16', sfToShr: 'Terminates 3\'-0" above SF Roof FFL' },
    { id: 'C4', size: '9" × 24"', fdnToGf: '14-Y16', gfToFf: '14-Y16', ffToSf: 'Terminates at FF Roof FFL', sfToShr: '—' },
    { id: 'C5', size: '9" × 24" → 9" × 18"', fdnToGf: '14-Y16', gfToFf: '14-Y16', ffToSf: '14-Y16', sfToShr: '08-Y12 (9"×18" to SHR)' },
    { id: 'C6', size: '9" × 24"', fdnToGf: '14-Y16', gfToFf: '14-Y16', ffToSf: '14-Y16', sfToShr: 'Terminates 3\'-0" above SF Roof FFL' },
    { id: 'C7', size: '9" × 18"', fdnToGf: '04-Y16 + 06-Y12', gfToFf: 'Terminates at GF Roof FFL', ffToSf: '—', sfToShr: '—' },
    { id: 'C8', size: '9" × 18"', fdnToGf: '04-Y16 + 06-Y12', gfToFf: '04-Y16 + 06-Y12', ffToSf: '08-Y16', sfToShr: '08-Y12 (continues to SHR)' },
    { id: 'C9', size: '9" × 30" → 9" × 24"', fdnToGf: '14-Y20 + 02-Y16', gfToFf: '14-Y20 + 02-Y16', ffToSf: '12-Y16 (9"×24")', sfToShr: 'Terminates 3\'-0" above SF Roof FFL' },
    { id: 'C10', size: '9" × 24"', fdnToGf: '12-Y16', gfToFf: '12-Y16', ffToSf: 'Terminates at FF Roof FFL', sfToShr: '—' },
    { id: 'C11', size: '9" × 18"', fdnToGf: '08-Y12', gfToFf: 'Terminates at GF Roof FFL', ffToSf: '—', sfToShr: '—' },
    { id: 'C12', size: '9" × 24" (9"×18" plan)', fdnToGf: '06-Y20 + 08-Y16', gfToFf: '06-Y20 + 08-Y16', ffToSf: '14-Y16', sfToShr: 'Terminates 3\'-0" above SF Roof FFL' },
    { id: 'FC1', size: '9" × 18" (Floating)', fdnToGf: 'Starts at GF Roof B7', gfToFf: '10-Y16 (Ties Y8@6"CC)', ffToSf: '—', sfToShr: 'Floating column over parking bay' }
  ],

  footings: [
    { type: 'F1', sizeA: '7\'-3"', sizeB: '9\'-6"', depth: '24"', reinA: 'Y10 @ 4" CC', reinB: 'Y10 @ 4" CC', notes: 'Isolated Pad (Pedestal P1)' },
    { type: 'F2', sizeA: '5\'-9"', sizeB: '7\'-9"', depth: '24"', reinA: 'Y10 @ 4" CC', reinB: 'Y10 @ 4" CC', notes: 'Isolated Pad (Corner C2)' },
    { type: 'F3', sizeA: '6\'-9"', sizeB: '9\'-6"', depth: '24"', reinA: 'Y10 @ 4" CC', reinB: 'Y10 @ 4" CC', notes: 'Isolated Pad (Pedestal P2)' },
    { type: 'F4', sizeA: '8\'-3"', sizeB: '9\'-6"', depth: '24"', reinA: 'Y10 @ 4" CC', reinB: 'Y10 @ 4" CC', notes: 'Isolated Pad (Pedestal P2)' },
    { type: 'F5', sizeA: '4\'-3"', sizeB: '5\'-0"', depth: '15"', reinA: 'Y10 @ 6" CC', reinB: 'Y10 @ 6" CC', notes: 'Isolated Pad (Center C7)' },
    { type: 'CF1', sizeA: '6\'-3"', sizeB: '19\'-3"', depth: '24"', reinA: 'Btm Y10@4" / Top Y10@6"', reinB: 'Btm Y10@4" / Top Y10@6"', notes: 'Combined Footing (C5 & C8)' },
    { type: 'CF2', sizeA: '6\'-9"', sizeB: '20\'-6"', depth: '24"', reinA: 'Btm Y12@4" / Top Y10@6"', reinB: 'Btm Y12@4" / Top Y10@6"', notes: 'Combined Footing (C6 & C9)' },
    { type: 'CF3', sizeA: '8\'-9"', sizeB: '10\'-0"', depth: '24"', reinA: 'Y12 @ 4" CC + U-Bars', reinB: 'Y12 @ 8" CC', notes: 'Corner Combined w/ FB1 (C10, C11, C12)' }
  ],

  plinthBeams: [
    { mark: 'PB (Typical)', size: '9" × 15"', topBars: '2-Y12', btmBars: '2-Y12', stirrups: '2L-Y8 @ 8" CC', notes: 'Internal & external wall plinth beams' },
    { mark: 'PB1', size: '9" × 15"', topBars: '2-Y12 (+2-Y12 extra)', btmBars: '2-Y12', stirrups: '2L-Y8 @ 4" CC', notes: 'North-South tie zone' },
    { mark: 'PB2', size: '9" × 15"', topBars: '2-Y12', btmBars: '2-Y12', stirrups: '2L-Y8 @ 6"-8"-4" CC', notes: 'Rear bedroom span' },
    { mark: 'PB3', size: '6" × 15"', topBars: '2-Y12', btmBars: '2-Y12', stirrups: '2L-Y8 @ 6" CC', notes: 'Partition & toilet sunken edge' },
    { mark: 'PB4', size: '9" × 15"', topBars: '2-Y12', btmBars: '2-Y12', stirrups: '2L-Y8 @ 4"-8"-8" CC', notes: 'Living / Kitchen divider' },
    { mark: 'PB5', size: '9" × 18"', topBars: '2-Y12', btmBars: '2-Y12 + 2-Y10', stirrups: '2L-Y8 @ 6"-8"-6" CC', notes: 'Heavy 21\'-6" clear parking span' },
    { mark: 'PB6', size: '9" × 18"', topBars: '2-Y12', btmBars: '2-Y12', stirrups: '2L-Y8 @ 8" CC', notes: 'Stairwell front bay' },
    { mark: 'PB7', size: '9" × 18"', topBars: '2-Y12 (+2-Y12 extra)', btmBars: '2-Y12', stirrups: '2L-Y8 @ 6"-8"-4" CC', notes: 'Longitudinal West boundary line' },
    { mark: 'PB8', size: '9" × 18"', topBars: '2-Y12', btmBars: '2-Y12', stirrups: '2L-Y8 @ 4" CC', notes: 'Front/Rear tie beam' }
  ],

  structuralTabs: [
    {
      id: 'columns',
      label: 'Columns & Footings (12.03.2026)',
      sheets: [
        { title: 'Column Marking Layout', desc: '12 grid columns (C1–C12) on 30\'×40\' plot, SBC 170 kN/m²', img: 'assets/drawings/03-columns-footings-1.png', pdf: 'assets/pdfs/03-Columns-and-Footings.pdf' },
        { title: 'Column Schedule & Lap Details', desc: 'M25 concrete, Fe-550 steel, staggered bar laps & terminations', img: 'assets/drawings/03-columns-footings-2.png', pdf: 'assets/pdfs/03-Columns-and-Footings.pdf' },
        { title: 'Footing Layout', desc: 'Isolated (F1–F5), Combined (CF1–CF3/CF4) & Footing Beam FB1', img: 'assets/drawings/03-columns-footings-3.png', pdf: 'assets/pdfs/03-Columns-and-Footings.pdf' },
        { title: 'Footing Schedule & Pedestals', desc: 'F1–F5, CF1–CF3, Pedestals P1–P4, FB1 (21"×24") & Plan of CF3', img: 'assets/drawings/03-columns-footings-4.png', pdf: 'assets/pdfs/03-Columns-and-Footings.pdf' }
      ],
      notes: [
        'Engineered for Ground + 3 Floors + Staircase Headroom (future-ready vertical capacity).',
        'Minimum excavation depth 6\'-0" from N.G.L. resting on hard strata per Ace Geo Tech & Infra Report No. GT-5368.',
        'Combined footings CF1 (19\'-3"), CF2 (20\'-6"), and CF3 (8\'-9"×10\'-0") with Footing Beam FB1 (21"×24") control eccentric boundary loads.'
      ]
    },
    {
      id: 'plinth',
      label: 'Plinth Layout & Beams (26.03.2026)',
      sheets: [
        { title: 'Plinth Marking Layout', desc: '+1\'-6" & +2\'-0" finished levels, toilet sunk & PB1–PB8 network', img: 'assets/drawings/04-plinth-beams-1.png', pdf: 'assets/pdfs/04-Plinth-Layout-and-Details.pdf' },
        { title: 'Plinth Beam & Wall Section Details', desc: 'Compacted soil fill (95% Proctor), PCC beds, PB1–PB8 rebar', img: 'assets/drawings/04-plinth-beams-2.png', pdf: 'assets/pdfs/04-Plinth-Layout-and-Details.pdf' }
      ],
      notes: [
        'Dual plinth elevation strategy: +2\'-0" inside habitable ground floor rooms and +1\'-6" in parking/service zones.',
        '3" thick PCC (1:3:6) bedding over layer-by-layer compacted soil fill up to 95% Proctor density.',
        'Waterproofing specified along foundation/plinth beam per site condition.'
      ]
    },
    {
      id: 'gf-roof',
      label: 'GF Roof Slab & Beams (27.04.2026)',
      sheets: [
        { title: 'GF Roof Formwork Layout', desc: '5", 6" & 7" slabs, inverted beam B16, floating column FC1 on B7', img: 'assets/drawings/05-gf-roof-1.png', pdf: 'assets/pdfs/05-Ground-Floor-Roof-Slab-Beams.pdf' },
        { title: 'GF Roof Slab Bottom Reinforcement', desc: 'Fe-550 Y8/Y10 bottom mesh spacing & curtailment', img: 'assets/drawings/05-gf-roof-2.png', pdf: 'assets/pdfs/05-Ground-Floor-Roof-Slab-Beams.pdf' },
        { title: 'GF Roof Slab Top Reinforcement', desc: 'Negative moment top bars Y8/Y10 @ 4"–8" CC', img: 'assets/drawings/05-gf-roof-3.png', pdf: 'assets/pdfs/05-Ground-Floor-Roof-Slab-Beams.pdf' },
        { title: 'GF Roof Beam Details', desc: 'B1–B19, B7 (18"×18" with 4-Y25 & 3-Y25), CB1, CB2 & FC1', img: 'assets/drawings/05-gf-roof-4.png', pdf: 'assets/pdfs/05-Ground-Floor-Roof-Slab-Beams.pdf' }
      ],
      notes: [
        'Heavy transfer beam B7 (18"×18", reinforced with 4-Y25 + 4-Y20 & 4L-Y10 stirrups) spans the twin parking bay to carry floating column FC1 (9"×18", 10-Y16).',
        'Slab thickness zones vary cleanly between 5" (standard), 6" (cantilever/living spans), and 7" (stair/bay slab).',
        'Concealed beams CB1 (18"×5") and CB2 (12"×6") plus inverted beam B16 (9"×18") eliminate visual beam drops in living spaces.'
      ]
    },
    {
      id: 'ff-roof',
      label: 'FF Roof Slab & Beams (15.06.2026)',
      sheets: [
        { title: 'FF Roof Formwork Layout', desc: '5" & 6" slabs, sunken bathroom slabs, B1/B6 inverted beams & B4 (24"×24")', img: 'assets/drawings/06-ff-roof-1.png', pdf: 'assets/pdfs/06-First-Floor-Roof-Slab-Beams.pdf' },
        { title: 'FF Roof Slab Bottom Reinforcement', desc: 'Y8@7"–8"CC & Y10@4"CC high-load spans', img: 'assets/drawings/06-ff-roof-2.png', pdf: 'assets/pdfs/06-First-Floor-Roof-Slab-Beams.pdf' },
        { title: 'FF Roof Slab Top Reinforcement', desc: 'Top continuity & cantilever negative steel', img: 'assets/drawings/06-ff-roof-3.png', pdf: 'assets/pdfs/06-First-Floor-Roof-Slab-Beams.pdf' }
      ],
      notes: [
        'Sunken slab zones hatched specifically for upper-floor bathrooms, designed for lightweight cinder filling (≤ 8 kN/m³).',
        'Primary beam B4 (24"×24") and inverted beams B1 & B6 (9"×18") support Second Floor wall offsets.',
        'All ventilator beam bottom projections coordinated directly with architectural working drawings.'
      ]
    },
    {
      id: 'sf-roof',
      label: 'SF Roof Slab & Beams (09.08.2026)',
      sheets: [
        { title: 'SF Roof Formwork Layout', desc: '5", 6" & 7" roof slabs, skylight zone & column terminations at 3\'-0"', img: 'assets/drawings/07-sf-roof-1.png', pdf: 'assets/pdfs/07-Second-Floor-Roof-Slab-Beams.pdf' },
        { title: 'SF Roof Slab Bottom Reinforcement', desc: 'Y8 & Y10@4"CC around skylight & long spans', img: 'assets/drawings/07-sf-roof-2.png', pdf: 'assets/pdfs/07-Second-Floor-Roof-Slab-Beams.pdf' },
        { title: 'SF Roof Slab Top Reinforcement', desc: 'Cantilever & roof edge top reinforcement', img: 'assets/drawings/07-sf-roof-3.png', pdf: 'assets/pdfs/07-Second-Floor-Roof-Slab-Beams.pdf' },
        { title: 'SF Roof Beam Details', desc: 'B1–B20 (9"×18" & 6"×18") plus concealed beams CB1 (24"×6") & CB2 (18"×6")', img: 'assets/drawings/07-sf-roof-4.png', pdf: 'assets/pdfs/07-Second-Floor-Roof-Slab-Beams.pdf' }
      ],
      notes: [
        '7" thick reinforced slab zone frames the diagonal concealed beam CB2 (18"×6") and skylight/stairwell roof opening.',
        'Columns C1, C3, C6, C9 & C12 terminate 3\'-0" above Terrace FFL as future-ready G+3 dowel stubs.',
        'Ventilator beam bottom projections detailed across perimeter walls.'
      ]
    }
  ],

  openings: [
    { mark: 'MD', desc: 'Main Door (GF)', size: '3\'-6" × 7\'-6"' },
    { mark: 'MD1', desc: 'Formal Main Double Door (FF)', size: '5\'-0" × 8\'-6"' },
    { mark: 'D1', desc: 'Internal Bedroom Door', size: '3\'-0" × 7\'-0"' },
    { mark: 'D1A', desc: 'Utility / Balcony Door (with Threshold)', size: '3\'-0" × 7\'-0"' },
    { mark: 'D2', desc: 'Toilet Door', size: '2\'-6" × 7\'-0"' },
    { mark: 'W1', desc: 'Living Front/Side Window', size: '5\'-0" × 4\'-0"' },
    { mark: 'W2', desc: 'Bedroom Side Window', size: '2\'-0" × 4\'-0"' },
    { mark: 'W3', desc: 'Bedroom / Lobby Window', size: '4\'-0" × 4\'-0"' },
    { mark: 'W4', desc: 'Second Floor Bedroom Window', size: '3\'-0" × 4\'-0"' },
    { mark: 'W5', desc: 'Full-Height Rear Window', size: '2\'-0" × 6\'-0"' },
    { mark: 'BW', desc: 'Dining Bay Window', size: '6\'-9" × 4\'-0"' },
    { mark: 'SW', desc: 'Stairwell Window', size: '2\'-0" × 3\'-0"' },
    { mark: 'KW / KW1', desc: 'Kitchen Windows', size: '4\'-0"×3\'-0" / 3\'-6"×3\'-0"' },
    { mark: 'V', desc: 'Toilet Ventilator', size: '2\'-0" × 3\'-0"' }
  ],

  staircase: [
    { flight: 'Ground Floor to First Floor', type: 'Waist Slab', riser: '6.5" (166 mm)', tread: '10"' },
    { flight: 'First Floor to Second Floor', type: 'Waist Slab', riser: '6.0" (152 mm)', tread: '10"' },
    { flight: 'Second Floor to Terrace Floor', type: 'Waist Slab', riser: '5.4" (137 mm)', tread: '10"' }
  ],

  timeline: [
    { date: '30 DEC 2025', title: 'R0 Architectural Approval', desc: 'Initial G+2 + Terrace layout submitted for Soundarya Layout.' },
    { date: '20 FEB 2026', title: 'R1 Final Floor Plans', desc: 'Refined room sizes, openings schedule & borewell survey (Sheets 01–03).' },
    { date: '12 MAR 2026', title: 'Foundation & Columns IFC', desc: 'Issued For Construction: 12 columns, F1–F5 & CF1–CF3 footings.' },
    { date: '26 MAR 2026', title: 'Plinth Layout & Beams', desc: 'PB1–PB8 plinth network at +1\'-6" & +2\'-0" levels.' },
    { date: '27 APR 2026', title: 'Ground Floor Roof', desc: 'Formwork, top/bottom slab steel, B7 transfer beam & FC1 column.' },
    { date: '15 JUN 2026', title: 'First Floor Roof', desc: '5"/6" slabs, sunken bath zones, B1/B6 inverted beams & B4.' },
    { date: '09 AUG 2026', title: 'Second Floor Roof', desc: 'Skylight roof slab, concealed beams & Terrace FFL stubs.' }
  ],

  drawings: [
    { id: 'd01', cat: 'arch', catLabel: 'Floor Plans', title: 'Ground Floor Plan (11\'-6" Height)', date: 'Architectural', img: 'assets/drawings/01-floor-plans-1.png', pdf: 'assets/pdfs/01-Architectural-Floor-Plans.pdf', desc: 'Twin car parking, landscape strip, living, kitchen, utility, puja & guest bedroom.' },
    { id: 'd02', cat: 'arch', catLabel: 'Floor Plans', title: 'First Floor Plan (10\'-6" Height)', date: 'Architectural', img: 'assets/drawings/01-floor-plans-2.png', pdf: 'assets/pdfs/01-Architectural-Floor-Plans.pdf', desc: 'Formal living, dining with bay window, breakfast counter, kitchen, puja & bedroom.' },
    { id: 'd03', cat: 'arch', catLabel: 'Floor Plans', title: 'Second Floor Plan (9\'-6" Height)', date: 'Architectural', img: 'assets/drawings/01-floor-plans-3.png', pdf: 'assets/pdfs/01-Architectural-Floor-Plans.pdf', desc: 'Informal living, lobby, front & rear balconies, and two en-suite bedrooms.' },
    { id: 'd04', cat: 'arch', catLabel: 'Floor Plans', title: 'Terrace Floor Plan (9\'-0" SHR)', date: 'Architectural', img: 'assets/drawings/01-floor-plans-4.png', pdf: 'assets/pdfs/01-Architectural-Floor-Plans.pdf', desc: 'Open terrace deck with staircase headroom and skylight cutout.' },
    { id: 'd05', cat: 'approval', catLabel: 'Approval Set', title: 'Sheet 01: GF & FF Approval Plan', date: '20-FEB-2026 (R1)', img: 'assets/drawings/02-approval-sheets-1.png', pdf: 'assets/pdfs/02-Approval-Architectural-Sheets.pdf', desc: 'A3 1:100 composite sheet with Schedule of Openings & Staircase table.' },
    { id: 'd06', cat: 'approval', catLabel: 'Approval Set', title: 'Sheet 02: SF & Terrace Approval Plan', date: '20-FEB-2026 (R1)', img: 'assets/drawings/02-approval-sheets-2.png', pdf: 'assets/pdfs/02-Approval-Architectural-Sheets.pdf', desc: 'A3 1:100 upper floors composite with dimensions & opening schedule.' },
    { id: 'd07', cat: 'approval', catLabel: 'Approval Set', title: 'Sheet 03: Borewell Bore Hole Location', date: '20-FEB-2026 (R1)', img: 'assets/drawings/02-approval-sheets-3.png', pdf: 'assets/pdfs/02-Approval-Architectural-Sheets.pdf', desc: 'Exact 18\'-4" × 4\'-6" borehole coordinates inside the 30\'×40\' plot.' },
    { id: 'd08', cat: 'foundation', catLabel: 'Columns & Footings', title: 'Column Marking Layout', date: '12.03.2026', img: 'assets/drawings/03-columns-footings-1.png', pdf: 'assets/pdfs/03-Columns-and-Footings.pdf', desc: 'Grid A–E & 1–6 column centerlines and eccentric offsets for C1–C12.' },
    { id: 'd09', cat: 'foundation', catLabel: 'Columns & Footings', title: 'Column Schedule & Bar Lap Details', date: '12.03.2026 (IFC)', img: 'assets/drawings/03-columns-footings-2.png', pdf: 'assets/pdfs/03-Columns-and-Footings.pdf', desc: 'Complete M25/Fe-550 column reinforcement across all levels & splice zones.' },
    { id: 'd10', cat: 'foundation', catLabel: 'Columns & Footings', title: 'Footing Layout', date: '12.03.2026', img: 'assets/drawings/03-columns-footings-3.png', pdf: 'assets/pdfs/03-Columns-and-Footings.pdf', desc: 'Footings F1–F5, combined footings CF1–CF4, pedestals P1–P4 & FB1.' },
    { id: 'd11', cat: 'foundation', catLabel: 'Columns & Footings', title: 'Footing Schedule & Pedestal Details', date: '12.03.2026 (IFC)', img: 'assets/drawings/03-columns-footings-4.png', pdf: 'assets/pdfs/03-Columns-and-Footings.pdf', desc: 'Footing dimensions, depth, mesh bars, pedestal rebar & Plan of CF3.' },
    { id: 'd12', cat: 'plinth', catLabel: 'Plinth', title: 'Plinth Marking Layout', date: '26.03.2026', img: 'assets/drawings/04-plinth-beams-1.png', pdf: 'assets/pdfs/04-Plinth-Layout-and-Details.pdf', desc: 'PB1–PB8 plinth grid, +1\'-6" / +2\'-0" levels & sunken toilet markers.' },
    { id: 'd13', cat: 'plinth', catLabel: 'Plinth', title: 'Plinth Beam & Wall Sections', date: '26.03.2026', img: 'assets/drawings/04-plinth-beams-2.png', pdf: 'assets/pdfs/04-Plinth-Layout-and-Details.pdf', desc: 'Internal/external wall sections, compacted soil fill & PB1–PB8 elevations.' },
    { id: 'd14', cat: 'gf-roof', catLabel: 'GF Roof', title: 'GF Roof Formwork Layout', date: '27.04.2026', img: 'assets/drawings/05-gf-roof-1.png', pdf: 'assets/pdfs/05-Ground-Floor-Roof-Slab-Beams.pdf', desc: '5", 6", 7" slab zones, B1–B19, inverted B16 & floating column FC1.' },
    { id: 'd15', cat: 'gf-roof', catLabel: 'GF Roof', title: 'GF Roof Slab Bottom Reinforcement', date: '27.04.2026', img: 'assets/drawings/05-gf-roof-2.png', pdf: 'assets/pdfs/05-Ground-Floor-Roof-Slab-Beams.pdf', desc: 'Bottom main & distribution bar layout (Y8@6"–8"CC).' },
    { id: 'd16', cat: 'gf-roof', catLabel: 'GF Roof', title: 'GF Roof Slab Top Reinforcement', date: '27.04.2026', img: 'assets/drawings/05-gf-roof-3.png', pdf: 'assets/pdfs/05-Ground-Floor-Roof-Slab-Beams.pdf', desc: 'Top negative reinforcement strips across continuous supports.' },
    { id: 'd17', cat: 'gf-roof', catLabel: 'GF Roof', title: 'GF Roof Beam Details', date: '27.04.2026', img: 'assets/drawings/05-gf-roof-4.png', pdf: 'assets/pdfs/05-Ground-Floor-Roof-Slab-Beams.pdf', desc: 'Longitudinal sections for B1–B18, B7 (18"×18"), CB1, CB2 & FC1.' },
    { id: 'd18', cat: 'ff-roof', catLabel: 'FF Roof', title: 'FF Roof Formwork Layout', date: '15.06.2026', img: 'assets/drawings/06-ff-roof-1.png', pdf: 'assets/pdfs/06-First-Floor-Roof-Slab-Beams.pdf', desc: '5"/6" slabs, sunken bath slabs, B4 (24"×24") & inverted B1/B6.' },
    { id: 'd19', cat: 'ff-roof', catLabel: 'FF Roof', title: 'FF Roof Slab Bottom Reinforcement', date: '15.06.2026', img: 'assets/drawings/06-ff-roof-2.png', pdf: 'assets/pdfs/06-First-Floor-Roof-Slab-Beams.pdf', desc: 'Bottom reinforcement layout including Y10@4"CC heavy bay bars.' },
    { id: 'd20', cat: 'ff-roof', catLabel: 'FF Roof', title: 'FF Roof Slab Top Reinforcement', date: '15.06.2026', img: 'assets/drawings/06-ff-roof-3.png', pdf: 'assets/pdfs/06-First-Floor-Roof-Slab-Beams.pdf', desc: 'Top continuity bars over living, dining & sunken zones.' },
    { id: 'd21', cat: 'sf-roof', catLabel: 'SF Roof', title: 'SF Roof Formwork Layout', date: '09.08.2026', img: 'assets/drawings/07-sf-roof-1.png', pdf: 'assets/pdfs/07-Second-Floor-Roof-Slab-Beams.pdf', desc: 'Skylight stairwell framing, 7" slab, CB2 (18"×6") & 3\'-0" column stubs.' },
    { id: 'd22', cat: 'sf-roof', catLabel: 'SF Roof', title: 'SF Roof Slab Bottom Reinforcement', date: '09.08.2026', img: 'assets/drawings/07-sf-roof-2.png', pdf: 'assets/pdfs/07-Second-Floor-Roof-Slab-Beams.pdf', desc: 'Bottom slab reinforcement across terrace roof deck.' },
    { id: 'd23', cat: 'sf-roof', catLabel: 'SF Roof', title: 'SF Roof Slab Top Reinforcement', date: '09.08.2026', img: 'assets/drawings/07-sf-roof-3.png', pdf: 'assets/pdfs/07-Second-Floor-Roof-Slab-Beams.pdf', desc: 'Top terrace cantilever & continuity reinforcement.' },
    { id: 'd24', cat: 'sf-roof', catLabel: 'SF Roof', title: 'SF Roof Beam Details', date: '09.08.2026', img: 'assets/drawings/07-sf-roof-4.png', pdf: 'assets/pdfs/07-Second-Floor-Roof-Slab-Beams.pdf', desc: 'Beam elevations & cross-sections for B1–B20 and CB1.' }
  ],

  pdfPackages: [
    { name: '01 — Architectural Floor Plans (GF to Terrace)', pages: '4 Pages · A4', href: 'assets/pdfs/01-Architectural-Floor-Plans.pdf' },
    { name: '02 — Approval Architectural Sheets & Borewell', pages: '3 Pages · A3 (R1)', href: 'assets/pdfs/02-Approval-Architectural-Sheets.pdf' },
    { name: '03 — Column Marking, Schedule & Footing Details', pages: '4 Pages · A2 (IFC)', href: 'assets/pdfs/03-Columns-and-Footings.pdf' },
    { name: '04 — Plinth Layout & Plinth Beam Details', pages: '2 Pages · A2', href: 'assets/pdfs/04-Plinth-Layout-and-Details.pdf' },
    { name: '05 — Ground Floor Roof Slab & Beam Details', pages: '4 Pages · A2', href: 'assets/pdfs/05-Ground-Floor-Roof-Slab-Beams.pdf' },
    { name: '06 — First Floor Roof Slab & Reinforcement', pages: '3 Pages · A2', href: 'assets/pdfs/06-First-Floor-Roof-Slab-Beams.pdf' },
    { name: '07 — Second Floor Roof Slab & Beam Details', pages: '4 Pages · A2', href: 'assets/pdfs/07-Second-Floor-Roof-Slab-Beams.pdf' }
  ]
};

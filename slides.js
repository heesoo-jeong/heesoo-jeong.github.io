/* Project detail pages.
   Each project is a list of square slides, shown one at a time.
   - image:  I('id', number, 'caption')        → assets/sq/id-NN.webp
   - text:   T({kicker, title, sub, rows:[[label, text]], body})
   - video:  V('assets/file.mp4', 'caption', 'assets/mobile-file.mp4', 'assets/first-frame.webp')
   - embed:  E('url-or-file.html', 'caption')  → for an interactive 360° view later
   To add a new video or interactive view, put one of these lines where it should appear. */
const I = (id, n, cap) => ({ t: 'img', src: `assets/sq/${id}-${String(n).padStart(2, '0')}.webp`, cap });
const T = o => ({ t: 'text', ...o });
const V = (src, cap, mobile, poster) => ({ t: 'video', src, cap, mobile, poster });
const E = (src, cap) => ({ t: 'embed', src, cap });

const projectSlides = {
  moly: { name: 'MOLY & Station', slides: [
    T({ kicker: 'Graduation project · 2026', title: 'MOLY & Station', sub: 'Architecture beyond fixed boundaries', rows: [
      ['Year', '2026 Spring'],
      ['Studio', 'Architectural Design 7 · Prof. Da Un Yoo Studio'],
      ['Why', 'Does a home have to remain fixed in one place?'],
      ['How', 'MOLY is a mobile housing unit that changes its form for driving, living and docking. Each unit can connect to a station to form a larger living space, combining private rooms with shared facilities as needed.'],
      ['What', 'Residents move between locations without leaving their personal living space behind. Housing changes in size and configuration according to different lifestyles.'] ] }),
    I('moly', 1, 'Physical model / driving, dwelling and docking'),
    T({ title: 'Autonomous mobile housing, 2050', body: [
      'Rather than remaining fixed in one location, the dwelling transforms in response to movement and habitation.',
      'A hinge-based mechanism lets the structure contract into a compact, aerodynamic form while driving and expand into a habitable space when stationary.'] }),
    I('moly', 2, 'Driving form / compressed for travel and rest'),
    I('moly', 3, 'Expanded form / sleeping, cooking, working'),
    I('moly', 4, 'Box form / unfolded to dock and connect'),
    T({ title: 'Form & flow', body: [
      'MOLY transforms in response to three conditions: driving, dwelling and docking.',
      'At speed it takes a low teardrop shape to reduce drag. When stationary the body rises into a split-level space within a compact footprint. To dock with other units or stations it unfolds into a rectangle so spaces can connect and expand.'] }),
    I('moly', 5, 'Airflow simulation / box mode and driving mode'),
    I('moly', 6, 'Aerodynamic performance / drag reduced by 27.2%'),
    I('moly', 7, 'Form transformation'),
    I('moly', 8, 'Interior plan / services along one side'),
    T({ title: 'Stations', body: [
      'While MOLY is an individual’s mobile living space, stations connect these moving homes to the city.',
      'Docking gives access to electricity, water and shared facilities. Rather than simply providing parking, stations become places where mobile dwellings gather and new forms of urban interaction begin.'] }),
    I('moly', 9, 'Expandable living station / plan'),
    I('moly', 10, 'Expandable living station / vehicle docking'),
    I('moly', 11, 'Urban living station / vertical density'),
    I('moly', 12, 'Rental station / housing as a service'),
    I('moly', 13, 'Office retrofit station / living alongside work'),
  ] },

  introvert: { name: 'The Introvert Project', slides: [
    I('introvert', 1, 'Virtual shelter / nests hanging from a shared tree'),
    T({ kicker: 'Architecture Comprehensive Studio · 2026 Fall · with Yejin Lee', title: 'The Introvert Project', sub: 'A theme island for quiet connection', rows: [
      ['Why', 'Living alone has made time and space for oneself matter more, yet there is little information about where quiet and social distance can be chosen.'],
      ['How', 'A map app that routes around crowds, lets users plant seeds at quiet places and grow them into trees once others verify the calm, and links those places to a virtual island.'],
      ['What', 'On the island, the trunk and branches are shared space and the hanging nests are private refuges, so people can watch, join in, or retreat at their own pace.'] ] }),
    I('introvert', 2, 'Cover'),
    I('introvert', 3, 'Project concept'),
    I('introvert', 4, 'Target users and difference'),
    I('introvert', 5, 'Key features'),
    I('introvert', 6, 'Alone, not lonely / congestion data'),
    I('introvert', 7, 'From seeds to virtual worlds'),
    I('introvert', 8, 'Funding and Quiet Token'),
    I('introvert', 9, 'Running the economy'),
    I('introvert', 10, 'Virtual shelter and spatial design'),
    I('introvert', 11, 'From my nest to our branch'),
  ] },
  archive: { name: 'Mokpo Remodeling Archive', slides: [
    I('archive', 1, 'Street elevation'),
    T({ kicker: 'Adaptive reuse · Mokpo', title: 'Mokpo Remodeling Archive', sub: 'Preservation through transformation', rows: [
      ['Year', '2025 Spring'],
      ['Studio', 'Architectural Design 5 · Prof. Yoonhie Lee Studio'],
      ['Why', 'Can an old building take on a new use by following the context around it?'],
      ['How', 'The original roof truss is preserved, with new structures and spaces introduced beneath it. An opening through the centre connects the city in front with the mountain behind.'],
      ['What', 'As visitors move through the building they meet traces of the past, new architectural elements and views of the landscape within a single journey.'] ] }),
    I('archive', 3, 'Existing roof truss structure'),
    I('archive', 4, 'Site / between the mountain and the sea'),
    I('archive', 5, 'Site plan'),
    I('archive', 6, '1F plan'),
    T({ title: 'Architecture and landscape', body: [
      'The mountain behind the building is read as a key part of the context. An open space runs through the building, connecting inside and outside.',
      'The existing building changes from an object of preservation into a medium between the city and nature.'] }),
    I('archive', 7, 'Open space toward the mountain'),
    I('archive', 8, 'Interior sketch'),
    I('archive', 9, 'Sectional perspective 6–6′'),
    T({ title: 'Old and new', body: [
      'A brick-clad café sits beneath the preserved truss, while black timber panels and translucent polycarbonate wrap the new extensions.',
      'Different textures and degrees of transparency keep old and new distinct; white frames and a row of columns tie the two structures into one order.'] }),
    I('archive', 10, 'Café beneath the preserved truss'),
    I('archive', 11, 'Sectional perspective a–a′'),
    I('archive', 12, 'Structure diagram / wood truss and steel frame'),
    I('archive', 13, '2F plan'),
    I('archive', 2, 'Entrance under the lifted volume'),
  ] },

  library: { name: 'Maze Library', slides: [
    I('library', 1, 'Central Library / massing in context'),
    T({ kicker: 'University library', title: 'Maze Library', sub: 'Architecture of discovery', rows: [
      ['Year', '2024 Spring'],
      ['Studio', 'Architectural Design 3 · Prof. Sunhyun Kim Studio'],
      ['Why', 'A library to explore freely, not follow a fixed route?'],
      ['How', 'Spaces of different heights and sizes connect in many directions. Views open and close along crossing paths, and changing floor levels show the same spaces from new angles.'],
      ['What', 'Moving through the library becomes discovery rather than arrival. Visitors find their own routes and places to read and rest.'] ] }),
    I('library', 2, 'Physical model'),
    I('library', 3, 'Model / view from the street'),
    T({ title: 'Spatial discovery', body: [
      'The form is shaped to keep the view of the historic library behind the site.',
      'Each of the three floors has its own plan and roof geometry; differently angled volumes come together in a sculptural composition that answers the existing building.'] }),
    I('library', 4, 'Preserving the view of the historic library'),
    I('library', 5, 'Spaces expand and contract'),
    I('library', 6, 'Views open and close'),
    I('library', 7, 'Interior perspectives'),
    T({ title: 'Blurred boundaries', body: [
      'Partition walls blur the edges between spaces for freer movement. A diagonal axis draws people between inside and outside, while half-screening walls make sheltered places to retreat.',
      'Moving upward, the library becomes quieter and more private.'] }),
    I('library', 9, '1F plan'),
    I('library', 8, '2F plan'),
    I('library', 10, '3F plan'),
    I('library', 11, 'Section'),
    I('library', 12, 'Section'),
  ] },

  cat: { name: 'Cat House', slides: [
    I('cat', 1, 'A house for Sanago and his two cats'),
    T({ kicker: 'House for a content creator', title: 'Cat House', sub: 'Coexisting spatial worlds', rows: [
      ['Year', '2023 Spring'],
      ['Studio', 'Architectural Design 1 · Prof. Da Un Yoo Studio'],
      ['Why', 'Can the lives of people and cats fit in one home?'],
      ['How', 'Shared and private areas sit along a central axis, with changes in floor level defining each space. Stairs and split levels link rooms for people and make paths where cats climb and rest.'],
      ['What', 'The same space serves different purposes depending on who uses it.'] ] }),
    I('cat', 2, 'Living room / shared levels'),
    T({ title: 'A house for Sanago', body: [
      'Designed for Sanago, a creator known for 3D pen artworks, and his two cats.',
      'The front facade is largely solid. Openings on the sides and rear bring in light and views while protecting the interior from direct exposure.'] }),
    I('cat', 3, 'Plan / public and private along a central axis'),
    I('cat', 4, 'Reading area'),
    I('cat', 5, '3D pen studio, semi-basement'),
    T({ title: 'Levels instead of walls', body: [
      'Inspired by Louis Kahn’s separation of public and private, the house sets up a clear hierarchy along its axis and in section.',
      'Floor levels and stairs are circulation for people and a three-dimensional playground for the cats.'] }),
    I('cat', 6, 'Kitchen'),
    I('cat', 7, 'Dressing room'),
    I('cat', 8, 'Section / split levels'),
    I('cat', 9, 'Section / studio below, bedroom above'),
  ] },

  structure: { name: 'Office + Exhibition Space', slides: [
    I('structure', 1, 'Lifted exhibition volume'),
    T({ kicker: 'Building structure', title: 'Office + Exhibition Space', sub: 'A high-rise combining offices and exhibition space', rows: [
      ['Site', '3,006 m²'],
      ['Scale', '2 basement levels, 11 storeys'],
      ['BCR / FAR', '60% / 850%'],
      ['Floor', 'Typical floor approx. 900 m², exhibition up to 1,700 m²'] ] }),
    T({ title: 'Lifted exhibition', body: [
      'So that the exhibition does not disappear inside the office tower, the galleries are lifted into one volume across the second and third floors, seen and reached directly from the front.',
      'The open space beneath draws pedestrians into the building.'] }),
    I('structure', 2, 'Typical plan'),
    T({ title: 'Core strategy', body: [
      'The core runs along the back of the building to keep the front facade open, giving offices and galleries a wide frontage, with terraces behind the core.',
      'A staircase from the lobby leads up into the galleries and back into the tower in one continuous sequence.'] }),
    I('structure', 3, 'Structural plan'),
    I('structure', 4, 'Section'),
    I('structure', 5, 'Facade details / types A–C'),
  ] },

  housing: { name: 'Gileum Start-up Complex', slides: [
    T({ kicker: 'Housing + start-ups · Gileum', title: 'Start-up Complex', sub: 'Opened interstice and layered life', rows: [
      ['Year', '2025 Fall'],
      ['Studio', 'Architectural Design 6 · Prof. Da Un Yoo Studio'] ], body: [
      'An open platform that brings housing and start-ups together. Centred on continuous circulation and an arcade, the project builds an urban scene where work, living and daily life intersect.',
      'By lifting and carving out the mass, pedestrian flow is drawn into the site, while the residential units above coexist within one skyline.',
      'The building sits at the centre of the Youth Start-up Axis, between the corner building on the V-shaped site and the open building next to the department store. Rather than an isolated icon, it is an experiential node that completes the axis.',
      'The axis is meant to make entrepreneurship visible. Start-up offices and showrooms share one building, so the whole process happens in one place and is seen by people passing through.',
      'At ground level the pedestrian axis runs straight through the building as a semi-outdoor arcade. A curving canopy guides movement, and a circular space at the crossing invites people to pause.',
      'The residential mass above is composed on a pixelated orthogonal grid. Subtracting and shifting units opens terraces and an elevated garden for residents.'] }),
  ] },
  pavilion: { name: 'Strawberry Pavilion', slides: [
    I('pavilion', 1, 'Strawberry Pavilion'),
    T({ kicker: 'Pavilion', title: 'Strawberry Pavilion', sub: 'Spatial & structural study', body: [
      'Within a 6 × 6 × 6 m cubic frame, spaces and paths flow freely. The interior is defined by overlapping, intersecting and fragmented organic surfaces derived from spheres.'] }),
    I('pavilion', 2, 'Moving through the forms'),
    I('pavilion', 4, 'Stair inside a curved volume'),
    T({ title: 'Through, not into', body: [
      'Stairs and bridges pass through the curved volumes, so visitors experience the pavilion by moving through and between its forms.',
      'Removing parts of the frame sets the rigid geometry against the organic shapes, expressing both lightness and stability.'] }),
    I('pavilion', 3, 'The 6 × 6 × 6 m frame'),
    I('pavilion', 5, 'Axonometric / structure, shell, circulation'),
    I('pavilion', 6, 'Plan, elevation, section'),
  ] },

  collage: { name: 'Collage Studio', slides: [
    T({ kicker: 'AI-built tool · 2026', title: 'Collage Studio', sub: 'A 3D model, dressed like a Photoshop collage', rows: [
      ['Year', '2026'],
      ['Made with', 'Claude (AI coding assistant) · Three.js'],
      ['Why', 'Collage-style architectural images are usually made by hand in Photoshop: textures cut out and pasted face by face, and redone every time the model changes. I wanted the collage look without losing the exact geometry.'],
      ['How', 'I built it with an AI coding assistant, directing and checking each step. The model’s own layer names and colours are read to guess a material, swatches wrap at real-world size without UVs, and each face is painted in two collage tones, lit and shaded, with multiply-style shadows.'],
      ['What', 'Open a GLB or OBJ, pick materials, rotate freely, and save a PNG or a layered file for Photoshop.'] ],
      body: [
      'Features: auto material by layer name and colour · 64 swatches (concrete, brick, stone, timber, tile, metal, landscape) · Shift+click to change one object · section cut · two-tone collage shading and shadow · garden tab: draw an area and 41 plant species are planted, with seasons and wind · planting drawn as oil, watercolour, pencil, paper model, point cloud, risograph or 1-bit · PNG and layered export.'] }),
    { t: 'img', src: 'assets/collage/view.webp', cap: 'Mokpo model with auto-picked materials' },
  ] },

  siteview: { name: 'Site View', slides: [
    T({ kicker: 'AI-built tool · 2026', title: 'Site View', sub: 'Standing the design in its real street', rows: [
      ['Year', '2026'],
      ['Made with', 'Claude (AI coding assistant) · CesiumJS · Kakao Roadview · OpenStreetMap'],
      ['Why', 'The Mokpo site was too far to visit often, and the studio city model was only white blocks. I needed to see the design at eye level, in the real street, while still designing.'],
      ['How', 'I built it with an AI coding assistant, directing and checking each step. The studio city model is registered to OpenStreetMap roads, so the design sits at its true position. In street view the city model becomes an invisible mask over the real roadview, hiding the parts of the design that real buildings stand in front of.'],
      ['What', 'Open it and the Mokpo site is there. Switch between bird’s-eye and street view, then change the date and time to recast the shadows.'] ] }),
    { t: 'img', src: 'assets/siteview/spread.webp', cap: 'Portfolio spread · street-view frames © kakao' },
    { t: 'img', src: 'assets/siteview/sun.webp', cap: 'Sun study / winter solstice 9:30, 12:00, 15:00, summer solstice 15:00' },
  ] },

  concrete: { name: 'Tailoring Concrete', slides: [
    I('concrete', 1, 'Concrete atelier'),
    T({ kicker: 'Concrete formwork competition', title: 'Tailoring Concrete', sub: 'Formwork as a medium', body: [
      'Concrete Atelier treats formwork not only as a construction tool but as an architectural medium that reveals materials and the process of making.',
      'Fabric becomes a garment for concrete, leaving traces of flow, pressure and tension, while metal frames support and control those forces.'] }),
    I('concrete', 2, 'Fabric formwork studies'),
    I('concrete', 3, 'Formwork assembly'),
    T({ title: 'From construction scale to human scale', body: [
      'Ordinary formwork ends its life once concrete is cast. Here its second life is planned from the start.',
      'After curing, the frames are taken apart and reassembled into shelves, tables and display units used inside the building.'] }),
    I('concrete', 4, 'Formwork reassembled as furniture'),
    T({ title: 'A place of making', body: [
      'A fabric and concrete workshop, material archive, café and metalworking studio are linked together. Visitors touch materials, take part in fabrication and see how objects are documented and reused.',
      'The project keeps the traces of Mullae’s industrial heritage.'] }),
    I('concrete', 5, '1F plan'),
  ] },
};

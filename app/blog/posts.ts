export type PostImage = {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
};

export type PostContent = string | PostImage;

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // YYYY-MM-DD
  readTime: string;
  image: string; // cover image, relative to public/
  imageAlt: string;
  content: PostContent[];
};

const photo = (src: string, alt: string, caption?: string): PostImage => ({
  type: "image",
  src,
  alt,
  caption
});

// Each article has exactly four photo positions: one cover + three inline images.
// Add your own project photos in public/blog/ using the filenames listed below.
export const posts: Post[] = [
  {
    slug: "home-interior-budget-delhi-ncr",
    title: "How to Plan Your Home Interior Budget in Delhi NCR",
    excerpt:
      "A practical guide to planning room-by-room interiors, understanding quotations, choosing materials and avoiding surprises during your home renovation.",
    category: "Budget & Planning",
    date: "2026-03-19",
    readTime: "5 min read",
    image: "/blog/interior-budget-cover.jpeg",
    imageAlt:
      "Contemporary apartment living room with a neutral colour palette, custom TV unit and warm layered lighting",
    content: [
      "Designing a new home is exciting, but without a clear budget it is easy to make decisions that increase the cost of your project. A well-planned interior budget helps you balance functionality, aesthetics and long-term durability. Whether you are furnishing a new apartment in Noida, renovating a home in Delhi or planning interiors elsewhere in NCR, the best starting point is understanding exactly what your home needs.",
      "## 1. Decide what is included in the project",
      "Start by listing each room and identifying the work required. Interior packages can vary significantly depending on whether they cover only modular furniture or also include civil work, electrical changes, wall treatments, false ceilings, loose furniture and decor. Comparing quotations is much easier when the scope of work is the same.",
      "- Kitchen: base and wall cabinets, countertop, storage accessories and hardware.",
      "- Bedrooms: wardrobes, beds, side tables, study units and dressing areas.",
      "- Living and dining: TV unit, seating, display storage and lighting.",
      "- Supporting work: painting, electrical points, ceiling details, plumbing changes and installation, where required.",
      photo(
        "/blog/interior-budget-kitchen.jpeg",
        "Modular kitchen cabinets, countertop and organised pull-out drawers",
        "Define the kitchen scope and optional accessories before comparing estimates."
      ),
      "## 2. Prioritise the spaces you use every day",
      "A kitchen and bedroom storage often deserve particular attention because they need durable materials and practical layouts. In the kitchen, decide how you will store utensils, groceries and appliances. In wardrobes, plan hanging space, drawers and shelves around your actual clothing and storage habits. Decorative elements can be introduced later if the initial project budget is limited.",
      "Divide your wish list into essential, desirable and optional items. For example, a wardrobe with properly planned storage may be essential, while a decorative feature wall or a premium accessory may be considered optional. This makes it easier to approve changes without compromising the most important parts of the home.",
      "## 3. Understand the material and hardware specifications",
      "Two quotations for a similar-looking room may specify very different materials. Ask for the exact board type, finish, hardware brand or specification, countertop material and installation inclusions. Instead of choosing solely on price, consider where moisture, frequent use and wear are likely to occur.",
      photo(
        "/blog/interior-budget-materials.jpeg",
        "Interior design material samples including wood finishes, laminates, neutral colour swatches and hardware",
        "Compare finishes and hardware specifications alongside their appearance."
      ),
      "## 4. Compare itemised quotations",
      "Review the quantity, size, finish and scope of every major unit. Confirm whether taxes, transportation, installation, site preparation and appliance fitting are included or excluded. Clarify how design revisions, extra work and variations will be priced. A written record of the approved scope helps everyone work with the same expectations.",
      "## 5. Keep a contingency for changes",
      "Renovations sometimes reveal unexpected site conditions. A reserve can also help if you decide to upgrade a finish or add a requirement during the project. Keep this amount separate from your approved budget and discuss any additional work before it is executed.",
      photo(
        "/blog/interior-budget-bedroom.jpeg",
        "Modern bedroom with coordinated wardrobe, upholstered bed and practical built-in storage",
        "A coordinated bedroom design can combine everyday storage with a restrained decorative palette."
      ),
      "## 6. Finalise the design before execution",
      "Review the floor plan, storage layout, electrical points, material selections and major measurements before production or site installation begins. Changes made after fabrication can affect cost and timelines. A design-led approach gives you a clearer understanding of what you are approving.",
      "## Plan your interiors with UrbanHaven",
      "At UrbanHaven, we focus on understanding your space, lifestyle and priorities before developing an interior proposal. If you are planning a 2BHK, 3BHK or an individual room in Delhi NCR, share your floor plan, preferred style and project requirements so our team can help you plan a suitable design and prepare an estimate."
    ]
  },
  {
    slug: "modular-kitchen-design-guide",
    title: "Modular Kitchen Design Guide: Layouts, Storage and Finishes",
    excerpt:
      "Discover how to plan a practical modular kitchen with the right layout, organised storage, cabinet finishes and lighting for everyday Indian cooking.",
    category: "Modular Kitchen",
    date: "2026-12-03",
    readTime: "5 min read",
    image: "/blog/modular-kitchen-cover.jpeg",
    imageAlt:
      "Contemporary modular kitchen with warm neutral cabinetry, white countertop and under-cabinet lighting",
    content: [
      "A kitchen should do much more than look beautiful in a photograph. It needs to support the everyday routine of preparing meals, storing groceries, washing utensils and keeping appliances accessible. A carefully designed modular kitchen combines these practical requirements with a finish and colour palette that complement the rest of your home.",
      "## 1. Choose the right kitchen layout",
      "The ideal layout depends on the kitchen's dimensions, entrances, windows and existing service points. Start by identifying the positions of the sink, cooking area and refrigerator, then work out a comfortable path between them. Leave adequate circulation space and make sure cabinet shutters and appliance doors can open without obstruction.",
      "- Straight kitchen: a compact solution for homes with a single usable wall.",
      "- L-shaped kitchen: uses two adjoining walls and can leave the central area open.",
      "- Parallel kitchen: creates two working counters with efficient organisation when there is sufficient clearance.",
      "- U-shaped kitchen: offers storage and work surfaces on three sides, provided circulation is comfortable.",
      photo(
        "/blog/modular-kitchen-layout.jpeg",
        "L-shaped modular kitchen showing continuous counter space and coordinated cabinetry",
        "An L-shaped layout can provide useful prep space while keeping circulation organised."
      ),
      "## 2. Design the storage around your cooking habits",
      "Think about what you reach for when cooking. Store everyday utensils and cooking tools near the hob, groceries near the preparation zone, and cleaning supplies near the sink in a suitable separate compartment. Deep drawers can make it easier to reach cookware than a crowded cabinet. Plan adjustable shelves for containers of different sizes.",
      "Useful options may include cutlery organisers, tall pantry storage, bottle pull-outs and divided drawers. Corner units should be chosen according to the available space and access. Not every accessory is necessary; select the ones you will use regularly rather than filling the kitchen with expensive extras.",
      photo(
        "/blog/modular-kitchen-storage.jpeg",
        "Open modular kitchen drawers with cutlery organisers, cookware and pantry storage",
        "Drawer organisers and accessible storage can simplify everyday cooking."
      ),
      "## 3. Select materials for functionality and appearance",
      "Your cabinet construction and finish should be suitable for the kitchen's moisture exposure, cleaning needs and level of use. Laminates offer a wide range of colours and textures. Acrylic and other glossy finishes can create a sleek reflective appearance, while matte finishes offer a more understated look. Painted finishes can support a more customised aesthetic. Confirm the exact suitability and care requirements of the product being specified.",
      "For an elegant look, try combining warm white with wood tones, soft greige with natural beige, or a muted colour with neutral upper cabinetry. Keep the countertop and backsplash in mind so the complete palette feels cohesive rather than busy.",
      "## 4. Layer task and ambient lighting",
      "Good general lighting helps illuminate the room, while under-cabinet task lighting can make preparation areas easier to use. Position lights to reduce shadows on the counter. Consider daylight, existing ceiling fixtures and the tone of the selected finishes when choosing the lighting design.",
      photo(
        "/blog/modular-kitchen-finishes.jpeg",
        "Close-up of matte modular kitchen shutters, countertop, modern handles and under-cabinet lighting",
        "Cabinet finish, hardware, worktop and lighting should be selected as one coordinated scheme."
      ),
      "## 5. Finalise the appliances before fabrication",
      "Confirm the dimensions, installation requirements and ventilation needs of the refrigerator, chimney, hob, oven and any built-in appliances. Check electrical, plumbing and exhaust requirements with qualified installers. Planning these details before fabrication helps avoid conflicts between cabinets and equipment.",
      "## Create a kitchen designed around your life",
      "UrbanHaven can help you plan a modular kitchen that fits your space, storage requirements and preferred style. Whether you are working with a compact apartment kitchen or a larger open-plan home, start with accurate measurements and a discussion about how you use the space every day."
    ]
  },
  {
    slug: "modern-wardrobe-design-ideas",
    title: "Modern Wardrobe Design Ideas for Beautiful, Organised Bedrooms",
    excerpt:
      "Explore wardrobe layouts, shutter styles, internal storage and finishes that help maximise bedroom space without sacrificing style.",
    category: "Wardrobes",
    date: "2026-12-09",
    readTime: "5 min read",
    image: "/blog/wardrobe-design-cover.jpeg",
    imageAlt:
      "Floor-to-ceiling built-in wardrobe in a modern neutral bedroom with elegant handles and loft storage",
    content: [
      "A well-designed wardrobe is one of the most useful features of a bedroom. It keeps possessions organised, reduces visible clutter and forms a major part of the room's appearance. Rather than beginning with the shutter design alone, start by understanding who will use the wardrobe, what needs to be stored and how much floor and wall space is available.",
      "## 1. Choose a wardrobe layout for the room",
      "A straight wall-to-wall wardrobe works well when one uninterrupted wall is available. An L-shaped wardrobe can use adjoining walls in a corner, but the internal arrangement and shutter movements need to be carefully planned. A walk-in wardrobe may be suitable when a separate area has enough space for storage and comfortable movement.",
      "Measure the usable wall width, ceiling height and required clearance around the bed, windows and door openings. Include skirting, ceiling variations and any service points in the design review.",
      photo(
        "/blog/wardrobe-design-layout.jpeg",
        "L-shaped built-in wardrobe with coordinated finishes and full-height loft storage",
        "Custom layouts should be planned around dimensions, access and movement."
      ),
      "## 2. Hinged or sliding shutters?",
      "Hinged shutters provide direct access to individual compartments and can suit classic or contemporary designs. They need enough clearance in front for opening comfortably. Sliding shutters can be useful where front clearance is restricted, though overlapping panels mean that only part of the wardrobe is accessible at any one time.",
      "Choose the shutter system based on the room's layout, desired accessibility and hardware specifications. A mirror panel can be incorporated when appropriate, while solid shutters help maintain a calm, uniform appearance.",
      "## 3. Plan the internal storage before choosing the exterior",
      "A beautiful wardrobe is only effective when its internal compartments suit your routine. Separate long hanging garments from shirts and shorter clothing. Allocate drawers for smaller items and accessories, and place commonly used belongings at a comfortable height. Adjustable shelves make it easier to adapt the arrangement later.",
      "- Long hanging space for dresses, coats and similar garments.",
      "- Short hanging sections for shirts, jackets and trousers.",
      "- Drawers and compartment organisers for accessories and folded items.",
      "- Shelves and suitable loft storage for less frequently used belongings.",
      photo(
        "/blog/wardrobe-design-storage.jpeg",
        "Open wardrobe interior with hanging rails, folded clothes, drawers and adjustable shelves",
        "A useful internal arrangement is tailored to the belongings being stored."
      ),
      "## 4. Use full-height storage where practical",
      "A floor-to-ceiling design can increase storage capacity and reduce unused space above the main wardrobe. An overhead loft is often useful for seasonal items, bedding and luggage that do not need frequent access. The design should allow safe access and account for actual ceiling and site conditions.",
      "## 5. Create a coordinated material palette",
      "Soft beige, greige, natural wood and muted colours can make a bedroom feel welcoming. Matte finishes can support a relaxed aesthetic, while glossy finishes create a more reflective look. For a premium visual detail, explore contrasting handles, fluted elements, mirror accents or selected glass-front shutters where appropriate.",
      photo(
        "/blog/wardrobe-design-finishes.jpeg",
        "Close-up of a modern beige wardrobe with vertical handles, fluted glass accent and timber finish",
        "Small details such as handles, textures and finish combinations help define the style."
      ),
      "## 6. Connect the wardrobe with the rest of the bedroom",
      "Consider the wardrobe alongside the headboard, bedside tables, dressing unit and wall colours. A consistent palette helps the furniture feel integrated instead of appearing as separate pieces. Keep walking paths clear and avoid adding more furniture than the room can accommodate.",
      "## Custom wardrobes by UrbanHaven",
      "Whether you need a simple two-shutter wardrobe, an L-shaped corner unit, a full-height wardrobe with loft or a dedicated dressing area, UrbanHaven can help develop a design around your available dimensions and storage habits. Share your bedroom plan and inspiration to begin planning a wardrobe that works for your everyday life."
    ]
  },
  {
    slug: "2bhk-interior-design-ideas-delhi-ncr",
    title:
      "2BHK Interior Design Ideas for Stylish and Spacious Homes in Delhi NCR",
    excerpt:
      "Room-by-room ideas for designing a functional 2BHK apartment, from a welcoming living room to efficient bedroom storage and a practical modular kitchen.",
    category: "Home Interiors",
    date: "2026-12-15",
    readTime: "5 min read",
    image: "/blog/2bhk-interiors-cover.jpeg",
    imageAlt:
      "Bright contemporary two-bedroom apartment living and dining area with coordinated neutral finishes",
    content: [
      "Designing a 2BHK apartment is about making the most of the available space without making the home feel crowded. A good interior design brings together practical storage, comfortable furniture, thoughtful lighting and a coordinated colour palette. In apartments across Noida, Delhi and the wider NCR region, a well-considered layout can help create an inviting home suited to everyday family life.",
      "## 1. Begin with a complete space plan",
      "Before selecting furniture or finishes, identify the purpose of each room, the natural light available and the circulation routes through the apartment. Consider the needs of every household member: family seating, work-from-home requirements, guest accommodation, children's belongings and daily storage. Accurate measurements help determine the right furniture sizes and prevent unnecessary purchases.",
      "## 2. Make the living room feel welcoming and open",
      "Choose a sofa that fits the room without blocking the entrance or balcony access. A wall-mounted TV unit can help create an uncluttered floor area, while a combination of concealed and open storage provides space for essentials and carefully selected decor.",
      "Neutral walls with warm wood tones, textured fabrics and a few contrasting accents can give a compact living room depth without overwhelming it. Full-length curtains and suitable lighting can help create a more cohesive appearance.",
      photo(
        "/blog/2bhk-living-room.jpeg",
        "Compact modern living room with cream sofa, wall-mounted TV console and warm accent lighting",
        "Use furniture sized for the room and keep circulation routes open."
      ),
      "## 3. Design a kitchen that makes daily routines easier",
      "Plan the kitchen around preparation, cooking, washing and storage. An L-shaped or parallel layout may work well depending on the available space and service points. Use practical drawers and accessible cabinets for cookware and groceries, and plan the appliance dimensions before production.",
      "A balanced mix of light and darker finishes can add visual interest. Under-cabinet lighting, where suitable, helps illuminate the work surface. Keep counters organised by providing dedicated storage for appliances and everyday utensils.",
      photo(
        "/blog/2bhk-kitchen.jpeg",
        "Practical modular L-shaped apartment kitchen with neutral upper cabinets and organised lower storage",
        "Well-planned storage and work surfaces help a compact kitchen function efficiently."
      ),
      "## 4. Make the main bedroom a relaxing space",
      "A coordinated headboard, simple bedside units and a well-planned wardrobe can create a calm primary bedroom. Plan charging points, bedside lighting and clear walking space before making design decisions. Where the room allows, use full-height wardrobe storage to organise seasonal belongings and everyday clothing.",
      "## 5. Give the second bedroom a flexible purpose",
      "A second bedroom may be used for children, guests, remote work or a combination of activities. A built-in study table, useful shelves and closed storage can help a multipurpose room stay tidy. Choose furniture that supports the intended use and can adapt as the household's needs change.",
      photo(
        "/blog/2bhk-bedroom.jpeg",
        "Contemporary compact bedroom with upholstered headboard, fitted wardrobe and integrated study area",
        "Coordinated storage and furniture can give a bedroom multiple practical uses."
      ),
      "## 6. Keep the palette and lighting consistent",
      "Choose a base palette that flows across the apartment, then introduce individual accents in each room. This helps connected spaces feel visually related. Create different lighting layers for general illumination, reading, preparation and decorative accents. Review these requirements with your design and electrical teams during the planning stage.",
      "## 7. Focus on storage and long-term usability",
      "Identify items that need a designated place, such as shoes near the entrance, cleaning supplies, linens, dining essentials and everyday accessories. Built-in storage can be useful where it fits the room and does not restrict movement. Keep some flexibility for changing needs instead of filling every wall with cabinetry.",
      "## Design your 2BHK home with UrbanHaven",
      "UrbanHaven helps homeowners explore room-by-room interior solutions that reflect their lifestyle and available space. If you are planning your apartment interiors in Delhi NCR, share your floor plan, preferred finishes and requirements. Our team can help you develop a coordinated design and discuss the project scope and estimate."
    ]
  }
];

export const categories = [
  "All",
  ...Array.from(new Set(posts.map((p) => p.category)))
];

export const fmtDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC"
  });

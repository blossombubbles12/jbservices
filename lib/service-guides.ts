import type { ContentBlock, Entry } from "./site-content";

export const shippingGuides: Entry[] = [
  {
    slug: "full-truckload-planning", title: "Full truckload planning",
    description: "Evaluate a dedicated trailer for a single shipment, including loading space, handling needs, and transit constraints.",
    blocks: [
      { heading: "When a dedicated trailer makes sense", text: "A full truckload can be a fit when your shipment fills most of the usable trailer space or needs to move together as one load. A shipment can also warrant dedicated space when it cannot be stacked, needs a specific loading order, or has handling constraints you need to discuss before pickup." },
      { heading: "Describe how the load will fit", text: "Measure each pallet or crate after packaging and include any overhang. Provide the total weight, the weight of unusually heavy pieces, and any orientation restrictions. If the receiver needs part of the load first, include that instruction while discussing the loading plan." },
      { heading: "Coordinate the two facilities", text: "Confirm the pickup site can load the freight within its appointment, and ask the receiving team about dock access, staffing, and hours. If either location has limited staging or turning space, flag that before equipment is selected." },
      { heading: "What to include in a request", text: "Share both cities, preferred dates, equipment requirements, and whether you need a dedicated trailer. JB can review the shipment with you and discuss which arrangements are available for the route." },
    ],
    checklist: { heading: "Dedicated load details", items: ["Packed dimensions and total weight", "Loading sequence and stackability", "Pickup and receiving appointments", "Dedicated trailer requirement"] },
  },
  {
    slug: "less-than-truckload-planning", title: "Less-than-truckload planning",
    description: "Understand what to prepare when your shipment uses only part of a trailer.",
    blocks: [
      { heading: "When shared trailer space can fit", text: "Less-than-truckload shipping groups freight from multiple shippers. It can suit a few pallets or crates when the receiving schedule can accommodate the carrier's route and transfer process. Discuss handling sensitivity and delivery timing before choosing an arrangement." },
      { heading: "Measure the freight as it will ship", text: "Record the piece count, packaged dimensions, and weight for each pallet or crate. Include any non-stackable freight and overhang. Give the commodity description and any freight class already supplied by your shipping team so the shipment can be reviewed using consistent information." },
      { heading: "Prepare for pickup and handoffs", text: "Confirm labeling and packaging, since shared-network freight may be handled at intermediate terminals. Let the receiving site know what will arrive, and identify any access detail that could affect collection or delivery, such as a missing dock or an appointment requirement." },
      { heading: "Discuss availability for your route", text: "Use the quote form to share the shipment profile and your preferred receiving date. Include whether you are comparing a shared option with dedicated space, particularly if the shipment has strict handling or timing constraints." },
    ],
    checklist: { heading: "Partial shipment details", items: ["Pallet or crate count", "Dimensions and weight per piece", "Handling, stacking, and dock restrictions", "Receiving date and appointment needs"] },
  },
  {
    slug: "long-distance-trucking-planning", title: "Long-distance trucking planning",
    description: "Prepare a longer route around pickup readiness, receiving hours, and communication along the way.",
    blocks: [
      { heading: "Work backward from delivery", text: "Start with the receiver's required day, local time, and appointment window, then identify the earliest point the freight can be released. If the delivery date is flexible, provide the acceptable range so it can be considered alongside pickup timing and route availability." },
      { heading: "Account for site and cargo constraints", text: "Describe equipment needs, loading instructions, cargo dimensions and weight, and who will be available at both ends. Include time-zone differences when sharing appointment times, and distinguish between the physical shipping address and the facility's truck entrance." },
      { heading: "Decide when updates matter", text: "Agree which contacts should receive changes and which milestones need an update. A delayed production release, revised destination appointment, or route change may affect more than one team, so keep the shipping and receiving contacts on the same plan." },
      { heading: "Confirm the lane before scheduling", text: "Share origin, destination, and target delivery in your request so coverage and equipment availability can be reviewed for the specific route. Include any flexibility you have at either end." },
    ],
    checklist: { heading: "Long-distance route details", items: ["Origin, destination, and time zones", "Cargo and loading constraints", "Earliest release and delivery deadline", "Shipping and receiving contacts"] },
  },
  {
    slug: "local-regional-transportation-planning", title: "Local & regional transportation planning",
    description: "Plan shorter freight moves around facility schedules, truck access, and handoffs.",
    blocks: [
      { heading: "Set a workable pickup and delivery window", text: "Even for a short route, dock queues, loading time, and receiving hours can affect the schedule. Identify when the freight is ready, when the receiving team can unload, and which deadlines are fixed." },
      { heading: "Identify the actual shipment stops", text: "For each stop, document the truck entrance, check-in contact, and available loading equipment. If there are multiple deliveries, share the proposed stop order and label each piece by destination so the load can be discussed in the right sequence." },
      { heading: "Plan recurring moves", text: "For recurring shipments, describe the typical days, expected volume, and how much the cargo profile changes. A warehouse replenishment schedule with regular dock slots needs different coordination from an intermittent jobsite delivery." },
      { heading: "Request a route review", text: "Provide origin and destination locations and indicate whether the move is one-time, multi-stop, or recurring. JB can review whether the route and timing can be accommodated." },
    ],
    checklist: { heading: "Short-haul details", items: ["Route, stops, and preferred order", "Loading and receiving hours", "Proof-of-delivery or reference needs", "Typical frequency and shipment volume"] },
  },
];

type Editorial = {
  title: string;
  intro: string;
  image: { src: string; alt: string; caption: string };
  blocks: ContentBlock[];
};

export const editorialBySection: Partial<Record<string, Editorial>> = {
  about: {
    title: "What working with JB looks like",
    intro: "A freight move involves a shipping team, a receiving team, and decisions about the cargo in between. Our role is to help those people work from the same plan.",
    image: { src: "/images/distribution.webp", alt: "Illustrative distribution center dock and trailer", caption: "A distribution facility where truck access and dock timing shape the handoff." },
    blocks: [
      { heading: "Put the shipment requirements in writing", text: "A quote request starts with the commodity, package dimensions, weight, route, and timing. Then we discuss the details that might change the plan, such as site access, whether the freight can be stacked, or when a receiving appointment can be booked." },
      { heading: "Discuss boundaries before committing", text: "A shipper needs to know which dates and requirements can be accommodated. We use the shipment details to discuss equipment fit, route availability, and the responsibilities of the shipping and receiving teams before transportation is scheduled." },
      { heading: "Give changes a clear owner", text: "If production releases cargo late or the receiver changes its appointment, the people at both ends need the revised information. Decide who can confirm a new window and what shipment reference should be used in updates." },
    ],
  },
  fleet: {
    title: "Match the equipment to the move",
    intro: "A well-defined equipment requirement starts with packed cargo measurements and a look at how the freight will be loaded and received.",
    image: { src: "/images/dock.webp", alt: "Illustrative semi-trailer alongside a warehouse dock", caption: "Illustrative equipment and dock setup. The loading arrangement depends on the shipment." },
    blocks: [
      { heading: "Tractor access at both locations", text: "Measure gate openings and identify tight turns, staging restrictions, and overhead clearance. Provide the actual truck entrance and let us know if a facility requires a check-in procedure or has an assigned dock." },
      { heading: "Trailer space and freight protection", text: "An enclosed trailer is one arrangement to discuss for packaged cargo where weather protection matters. Oversized pieces, unusual loading methods, or special handling need a separate discussion about equipment fit and availability." },
      { heading: "How the freight will be handled", text: "Tell us whether the shipper uses a dock or fork truck, whether the receiver can unload the same way, and who provides the equipment. Include pallet overhang, loading orientation, and any limits on stacking so requirements can be reviewed before pickup." },
    ],
  },
  services: {
    title: "From a freight request to a workable plan",
    intro: "Use the service pages to decide where to start. Then review the shipment planning guides if you are comparing load types, a specific route, or a recurring delivery.",
    image: { src: "/images/distribution.webp", alt: "Illustrative truck and trailer at a distribution center", caption: "Pickup and delivery planning includes the people, facilities, and equipment involved at both ends." },
    blocks: [
      { heading: "Start with your freight profile", text: "The type of cargo, volume, packed dimensions, and delivery commitment affect which arrangements are worth discussing. A partial pallet shipment has different requirements from freight that needs exclusive trailer space or a specific unloading sequence." },
      { heading: "Make the handoff explicit", text: "Agree on appointment windows and shipment references. Include any site access constraints and tell us who will be responsible for loading and unloading. Those details matter even when the route seems straightforward." },
      { heading: "Compare the options on your route", text: "Use the guides below to gather relevant information, then request a shipment-specific review. Equipment, coverage, and timing are confirmed for each move." },
    ],
  },
  industries: {
    title: "The delivery environment shapes the plan",
    intro: "The same pallet can have very different receiving requirements at a store, an active jobsite, or a large distribution center.",
    image: { src: "/images/dock.webp", alt: "Illustrative freight trailer pulled up to a dock", caption: "Loading and receiving instructions should be checked for each location." },
    blocks: [
      { heading: "Manufacturing and distribution", text: "Manufacturing moves can depend on production release and inbound material deadlines. Distribution centers often add appointment numbers, carrier entrances, staging rules, and dock instructions. Include the requirements from each facility." },
      { heading: "Construction and retail", text: "Jobsite deliveries can depend on gate access and an unloading crew, while store deliveries often follow receiving hours and purchase-order requirements. Identify who has authority to release or receive the shipment at each stop." },
    ],
  },
};

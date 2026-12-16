import { brandPhotography } from "./detail-topics";
import { shippingGuides } from "./service-guides";

export type ContentBlock = { heading: string; text: string };
export type Checklist = { heading: string; items: string[] };
export type Entry = {
  slug: string;
  title: string;
  description: string;
  blocks: ContentBlock[];
  service?: string;
  checklist?: Checklist;
};
type Section = {
  title: string;
  description: string;
  image?: { src: string; alt: string };
  entries?: Entry[];
  blocks?: ContentBlock[];
  draft?: boolean;
  checklist?: Checklist;
};


const dock = { src: "/images/dock.webp", alt: "Illustrative tractor-trailer at a loading dock" };

const distribution = { src: "/images/distribution.webp", alt: "Illustrative distribution center loading area" };

const checklist = (heading: string, ...items: string[]): Checklist => ({ heading, items });

const block = (heading: string, text: string): ContentBlock => ({ heading, text });

export const services: Entry[] = [
  {
    slug: "worldwide-shipping",
    title: "Worldwide Shipping",
    description: "Plan domestic and international freight with one JB tracking number for the shipment.",
    service: "worldwide-shipping",
    blocks: [
      block("Plan your shipment", "Share the origin and destination countries, pickup and receiving cities, cargo dimensions and weight, and your target dates. JB can review the route, available arrangements, and delivery requirements with you."),
      block("Coordinate each handoff", "Identify who releases the freight and who receives it. Provide any shipment references, appointment windows, and documentation requirements your shipping and receiving teams have confirmed."),
      block("Follow shipment milestones", "Use the JB tracking number to check the latest confirmed milestone and view the shipment history as JB posts updates. Share the same number with your shipping and receiving teams."),
    ],
    checklist: checklist("Prepare an international inquiry", "Origin and destination cities and countries", "Commodity, packed dimensions, and weight", "Target dates and receiving requirements", "Known shipment references and documentation requirements"),
  },

  {
    slug: "freight-transportation",
    title: "Freight transportation",
    description: "Plan the movement of commercial freight around your cargo, timing, and delivery requirements.",
    blocks: [
      block("Start with the shipment", "List the number of pieces or pallets, total weight, and the dimensions of the largest piece. Include whether the freight can be stacked and whether it needs special handling."),
      block("Share the route and timing", "Provide pickup and delivery cities and states, preferred dates, and any appointment windows. Tell us if either location has restricted truck access or needs specific loading equipment."),
      block("Confirm the plan", "We review the shipment details with you so timing, equipment fit, and site requirements can be discussed before you commit."),
      block("One-time and recurring moves", "For a one-time transfer, share the exact shipment and dates. For repeat moves, include the expected frequency, typical volume, seasonal changes, and deadlines that stay the same from one shipment to the next."),
      block("Changes that affect the quote", "If the load size, route, appointment, or required equipment changes, send the updated details with the original shipment reference. A change to one of those details can affect the plan or availability."),
      block("Receiving and documentation", "Verify whether the receiver needs a purchase order, booking reference, or specific delivery documentation. Include that information with gate instructions and the receiving contact so the driver and facility have the same details."),
    ],
    checklist: checklist("Build your freight request", "Pickup and delivery locations", "Packed dimensions and total weight", "Earliest pickup and required delivery date", "Stacking, loading, and access constraints"),
    service: "freight-transportation",
  },
  {
    slug: "logistics-support",
    title: "Logistics support",
    description: "Coordinate the people, appointments, and site details that affect your shipment.",
    blocks: [
      block("Coordinate both locations", "Identify who will release freight at pickup and who will receive it at delivery. Provide check-in instructions and call out any appointment or delivery reference requirements."),
      block("Identify dependencies early", "Tell us when the freight will be ready, which dates are fixed, and who needs to know if a pickup or receiving window changes."),
      block("Build a clear shipment handoff", "List who owns booking, warehouse release, and delivery acceptance. If each location uses a different reference, provide both and explain which one is needed at check-in."),
      block("Coordinate multiple shipments", "For a program with more than one move, provide the sequence, expected release dates, and deadlines. Identify which moves are independent and which depend on another shipment or a receiving appointment."),
      block("Bring the details together", "Review routing, timing, and handling requirements with JB before pickup so the shipping and receiving teams have the same plan."),
    ],
    checklist: checklist("Coordinate both ends of the route", "Shipping and receiving contacts", "Appointment and reference numbers", "Check-in and gate instructions", "Who to update when plans change"),
    service: "logistics-support",
  },
  {
    slug: "military-contractor-services",
    title: "Military Contractor Services",
    description: "Commercial freight transportation and delivery coordination for contractors supplying military facilities and support programs.",
    service: "military-contractor-services",
    blocks: [
      block("Freight for contractor operations", "Discuss shipments of ordinary commercial supplies such as packaged maintenance materials, office fixtures, furniture, and facility supplies. Include the commodity, quantity, packed dimensions, total weight, and delivery deadline in your request."),
      block("Plan the receiving handoff", "Provide the shipping and receiving locations, the authorized receiving contact, and any appointment or delivery documentation that can be shared. Confirm the appropriate receiving entrance, available loading equipment, and the window the site can accept the freight."),
      block("Align delivery and purchasing records", "Ask the receiving team which purchase order, delivery reference, or packing list should accompany the shipment. If there are several purchase orders in a load, organize the freight and paperwork so each shipment can be identified at receiving."),
      block("Review the requirements before booking", "Share the route and shipment profile so coverage, equipment, availability, and delivery requirements can be reviewed for your move. For recurring supply deliveries, include the expected frequency and any requirements that change between locations."),
    ],
    checklist: checklist("Prepare your contractor freight inquiry", "Commodity, package count, dimensions, and weight", "Pickup location and authorized receiving contact", "Appointment window and shareable delivery reference", "Loading and unloading arrangements"),
  },
];

const industryEntries: Entry[] = [
  {
    slug: "manufacturing", title: "Manufacturing", description: "Plan freight around production schedules and shipping dock availability.",
    checklist: checklist("Factory shipment checklist", "Production release window", "Packed dimensions and piece count", "Dock and receiving availability"),
    blocks: [
      block("Tie pickup to production", "Share the earliest time the shipment can be released and flag any delivery deadline tied to a production run or assembly schedule."),
      block("Describe the freight", "Include the weight and dimensions of each oversized item, how it is packed, and any loading or unloading equipment available at each location."),
      block("Protect the production handoff", "Confirm which facility is responsible for loading and whether materials must be staged in a particular order. If a plant needs a delivery before a shift begins, share the exact receiving window and identify the person who can accept any change."),
      block("Plan repeat shipments", "For a recurring move, distinguish between standard replenishment and time-sensitive exceptions. Share typical pallet counts, changing production schedules, and which details the receiver requires on its paperwork."),
    ],
  },
  {
    slug: "construction", title: "Construction", description: "Coordinate materials deliveries around jobsite access and unloading windows.",
    checklist: checklist("Jobsite delivery checklist", "Gate and staging instructions", "Site contact and receiving window", "Unloading equipment and crew availability"),
    blocks: [
      block("Check jobsite access", "Confirm the correct gate, the on-site contact, and whether road conditions, turns, or unloading space could affect truck access."),
      block("Plan for unloading", "Share material dimensions and packaging, the receiving window, and who will provide the unloading equipment at delivery."),
      block("Coordinate with the crew", "Ask the site team when it can dedicate staff to unloading and whether another contractor shares the receiving area. Share a staging location and an alternate contact for changes in access or weather."),
      block("Prepare for changes at the site", "Access routes can change as a project progresses. Verify the gate, dimensions, and unloading arrangements each time the site configuration changes, and use the same job reference across shipping and receiving."),
    ],
  },
  {
    slug: "retail", title: "Retail", description: "Prepare inventory shipments for store and warehouse receiving requirements.",
    checklist: checklist("Retail receiving checklist", "Purchase-order and delivery references", "Carton or pallet counts", "Receiving hours and check-in process"),
    blocks: [
      block("Confirm the receiving window", "Check whether the location accepts walk-in deliveries or requires a booked appointment. Include store hours and any receiving restrictions."),
      block("Match freight to the order", "Share pallet or carton counts, purchase-order references, and any delivery documentation the receiving team expects."),
      block("Separate orders within a load", "Shipment labels should make each destination and order easy to identify. If a mixed load serves multiple stores, share the stop sequence and note whether freight needs to be loaded in reverse delivery order."),
      block("Check store access before quoting", "A distribution center may have full docks, while a store may require a smaller receiving window or different unloading arrangements. Confirm the location's receiving setup before selecting equipment."),
    ],
  },
  {
    slug: "distribution", title: "Distribution", description: "Prepare dock-to-dock shipments with clear appointment and check-in details.",
    checklist: checklist("Distribution center checklist", "Dock appointment reference", "Pallet profile and total weight", "Carrier entrance and dispatch contact"),
    blocks: [
      block("Share facility instructions", "Include the correct entrance, dispatch or dock contact, appointment reference, and any requirements for drivers checking in."),
      block("Account for the freight profile", "List total weight, pallet dimensions, pallet count, and any loading pattern or stackability requirements."),
      block("Coordinate transfer windows", "Set the transfer window around when inventory is released and how soon the receiving facility can accept it. If the appointment depends on another inbound shipment, include a contact who can update both sites."),
      block("Share reference and check-in details", "Record the load ID, destination door or yard instructions, and any facility paperwork used to verify delivery. Make sure both teams agree which reference appears on the shipping documents."),
    ],
  },
  {
    slug: "commercial-businesses", title: "Commercial businesses", description: "Plan commercial deliveries around your site and operating schedule.",
    checklist: checklist("Commercial delivery checklist", "Correct entrance and access restrictions", "Shipment-ready and receiving times", "On-site contacts at both locations"),
    blocks: [
      block("Describe both sites", "Identify whether pickup and delivery are at a warehouse, office, or other commercial site. Confirm truck access and available loading equipment."),
      block("Share practical constraints", "Include the freight-ready date, receiving hours, and an on-site contact who can answer pickup or delivery questions."),
      block("Distinguish a dock from a delivery entrance", "A commercial address may have a separate delivery entrance or restricted access for large vehicles. Give the receiving contact and loading instructions for the actual delivery point."),
      block("Plan one-time and repeat deliveries", "For a one-time move, describe the complete shipment. For a regular route, share typical parcel or pallet dimensions, how volume changes, and the receiving hours that hold week to week."),
    ],
  },
];

const equipment: Entry[] = [
  {
    slug: "tractor-trailer-planning", title: "Tractor-trailer planning", description: "Understand the site and cargo details that help determine equipment fit.",
    checklist: checklist("Review each site", "Gate height and width", "Turning and staging space", "Dock location and loading method"),
    blocks: [
      block("Verify truck access", "Check gate clearance, turning space, road restrictions, and staging areas. Let the team know if pickup and delivery have different access constraints."),
      block("Review the dock approach", "Check whether the truck approaches from the street or through a yard, what turning space is available, and whether a second truck can wait on site. Share any rules the driver must follow before entering the loading area."),
      block("Plan for the receiving facility", "Confirm which facility will unload the freight and what equipment it has. Note whether the receiver handles the same pallet dimensions and loading orientation as the shipper."),
      block("Confirm equipment for your shipment", "Share dimensions, weight, and loading method with your quote request so suitability and availability can be reviewed for the specific move."),
    ],
  },
  {
    slug: "enclosed-trailer-planning", title: "Enclosed trailer planning", description: "Prepare packaged freight for a discussion about enclosed trailer transport.",
    checklist: checklist("Measure and describe your freight", "Dimensions with packaging included", "Stacking and orientation limits", "Special handling and temperature requirements"),
    blocks: [
      block("Measure the packed freight", "Include pallets, crates, and any overhang in the dimensions. Tell us whether the freight must travel upright or has limits on stacking."),
      block("Discuss loading methods", "Share whether pallets are loaded from a dock, with a forklift at ground level, or by another arrangement. Confirm the unloading setup at delivery and include any access constraints."),
      block("Document the shipment layout", "For mixed cargo, list the piece count and size by type and explain which pieces can be stacked or must remain upright. Include any destination-specific unloading order if a shipment has several stops."),
      block("Flag special requirements", "Mention temperature, handling, or securement requirements early. Ask about equipment suitability before finalizing shipment arrangements."),
    ],
  },
];

export const news: Entry[] = [
  {
    slug: "freight-quote-checklist", title: "What to include in a freight quote", description: "A checklist to help you prepare your route, cargo, and timing details before requesting an estimate.",
    checklist: checklist("Gather the essentials", "Pickup and delivery cities and states", "Packed dimensions, piece count, and weight", "Pickup window, delivery deadline, and site contacts"),
    blocks: [
      block("Route and calendar", "Have the pickup and delivery cities and states ready, along with the date freight can be released and any delivery deadline. Confirm whether each date is fixed or flexible."),
      block("Cargo and packaging", "List the commodity, piece count, packed dimensions, total weight, and whether each piece can be stacked. Mention handling requirements that could affect equipment or loading."),
      block("Site and contact information", "Check access, dock availability, and receiving hours at both sites. Include a contact who can answer shipment questions and share appointment references when available."),
    ],
  },
  {
    slug: "prepare-for-freight-pickup", title: "How to prepare for freight pickup", description: "A guide to staging, paperwork, and site access before the truck arrives.",
    checklist: checklist("Before the truck arrives", "Stage and label the freight", "Check paperwork against piece count", "Confirm pickup access and loading arrangements"),
    blocks: [
      block("Stage the freight", "Separate the shipment from other orders, verify the piece count, and make sure packaging and labels match the shipping paperwork."),
      block("Brief your pickup contact", "Confirm the appointment, entrance, and loading arrangements. Share the shipment reference with the person who will release the freight."),
      block("Communicate changes early", "If the cargo, location, or loading window changes, share the updated details before pickup so the transportation plan can be reviewed."),
    ],
  },
  {
    slug: "plan-a-delivery-appointment", title: "How to plan a delivery appointment", description: "What to confirm with the receiving site before you commit to a delivery window.",
    checklist: checklist("Record the appointment details", "Local date, time, and time zone", "Facility gate or receiving entrance", "Appointment number and site contact"),
    blocks: [
      block("Start with the receiving team", "Ask whether the facility works by appointment or a first-come window. Confirm who schedules the appointment and which shipment references they need."),
      block("Check the full arrival process", "Ask where a truck can wait if it arrives early, which entrance drivers should use, and what paperwork the receiving team wants at check-in."),
      block("Plan for exceptions", "Give the shipping and receiving teams one contact for schedule changes. If a loading delay affects the appointment, update the receiving site as soon as the new timing is known."),
    ],
  },
];

const projectExamples: Entry[] = [
  {
    slug: "distribution-center-transfer", title: "Distribution center transfer",
    description: "Illustrative planning example for a palletized shipment moving between two warehouses.",
    checklist: checklist("Details to confirm", "Pallet count and total weight", "Pickup and receiving appointments", "Gate, dock, and shipment reference"),
    blocks: [
      block("The scenario", "A distribution team needs to move palletized inventory to a receiving warehouse. The pickup team can release the load during one shift, while the destination schedules individual dock appointments."),
      block("The planning approach", "Match the pickup-ready window to the delivery appointment. Record pallet dimensions and stackability, verify who is loading and unloading, and give both teams the same shipment reference."),
      block("The handoff", "Confirm which contact can adjust the receiving appointment if pickup timing changes. Use that information to keep the shipping and receiving teams aligned before the freight moves."),
      block("What could change the plan?", "A late inventory release could push pickup past its window. Before booking, identify which part of the schedule can move and whether the receiver can offer a backup appointment. If packaging or pallet counts change, review equipment fit again."),
    ],
  },
  {
    slug: "jobsite-material-delivery", title: "Jobsite materials delivery",
    description: "Illustrative planning example for a delivery with limited access and a dedicated unloading crew.",
    checklist: checklist("Details to confirm", "Jobsite gate and approach route", "Truck access and staging space", "Crew, equipment, and unloading time"),
    blocks: [
      block("The scenario", "A site needs a materials delivery during a short unloading window. Trucks use a designated gate, and the receiving crew needs advance notice to prepare the unloading area."),
      block("The planning approach", "Check the approach, turning space, dimensions, and unloading arrangements. Document the site contact, gate instructions, and time the crew is available."),
      block("The handoff", "Share a confirmed arrival window with the site contact and agree on how to communicate changes. Review access and unloading readiness before finalizing the move."),
      block("What could change the plan?", "A blocked approach or unavailable unloading crew may mean the truck needs a different arrival window. Confirm where the truck could safely wait and which person can approve revised site access."),
    ],
  },
];

export const sections: Record<string, Section> = {
  about: {
    title: "About JB Trucking Services", description: "Freight transportation and logistics support for the shipments that keep businesses running.", image: dock,
    blocks: [
      block("Start with the details", "A reliable plan begins with the cargo, the route, and the people at both locations. We discuss those details early so equipment fit, access, and timing can be reviewed together."),
      block("Work through changes early", "A shift in cargo size, release time, or receiving instructions can change the plan. Let both sites know which shipment details are final and who will coordinate updates."),
      block("Keep communication clear", "We work with your team to establish pickup and delivery expectations. Share any changes in shipment timing or requirements so the plan can be reviewed before freight moves."),
    ],
  },
  services: { title: "Freight services", description: "Explore freight transportation and logistics support, then tell us what you need to move.", image: brandPhotography.highway, entries: [...services, ...shippingGuides],
    blocks: [block("Which service fits?", "Start with freight transportation when you need to move cargo. Choose logistics support when appointment scheduling, facility instructions, and coordination between teams are the main questions.")],
  },
  industries: { title: "Industries we serve", description: "Plan around the timelines, facility requirements, and cargo details that matter to your business.", image: brandPhotography.dock, entries: industryEntries,
    blocks: [block("Plan around the receiving site", "Each industry has different handoff requirements. Use the guides below to identify who receives the freight, what equipment is available, and which deadlines need to be built into the plan.")],
  },
  fleet: { title: "Fleet & equipment", description: "See the equipment considerations we discuss when reviewing a shipment.", image: brandPhotography.yard, entries: equipment,
    checklist: checklist("What determines equipment fit?", "Cargo dimensions and loading orientation", "Available dock, forklift, or unloading equipment", "Site access and appointment constraints"), blocks: [block("Equipment for your shipment", "The images illustrate typical road freight equipment. Equipment availability and suitability are confirmed for each shipment.")],
  },
  "case-studies": { title: "Case studies & planning examples", description: "See how freight planning can work through illustrative shipment scenarios.", image: distribution, entries: projectExamples,
    blocks: [block("How to read these examples", "These planning scenarios illustrate the questions a shipper can work through before requesting a quote. They are hypothetical examples and describe no completed JB projects.")],
  },
  news: { title: "News & freight guides", description: "Practical articles to help your team prepare, schedule, and coordinate shipments.", image: distribution, entries: news,
    blocks: [block("Start with the next decision", "Use the quote checklist before requesting pricing, the pickup guide when freight is about to be released, and the appointment guide when the receiver needs a booked delivery window.")],
  },
  faq: { title: "Frequently asked questions", description: "Common questions about preparing a shipment and requesting a quote.", blocks: [
    block("What do I need to request a quote?", "Provide pickup and delivery locations, a preferred pickup date, and cargo details such as weight, piece count, and dimensions."),
    block("How do I confirm coverage or equipment?", "Include your route and shipment requirements in the quote form so we can review both for your move."),
    block("Can I request an appointment window?", "Include your preferred window and identify any fixed deadlines. Scheduling is reviewed when discussing the shipment."),
    block("What if my shipment details change?", "Update the cargo, timeline, or contact details and share the revised request. If you already have a quote, identify the shipment so the changes can be reviewed against the original plan."),
    block("When is transportation confirmed?", "A quote request starts the planning conversation. Confirm rates, equipment, and pickup and delivery arrangements with JB before scheduling transportation."),
    block("How do I compare dedicated and shared trailer space?", "Compare the amount of space the shipment needs, whether it can be stacked, and how sensitive it is to handoffs. Share the dimensions and delivery requirements so availability can be reviewed for your route."),
    block("What if there is no loading dock?", "Explain how freight will be loaded and unloaded at each location. Include whether a forklift or other equipment is available, who provides it, and any limited truck access."),
    block("What counts as a fixed delivery requirement?", "A fixed requirement may be a booked dock appointment, a limited jobsite unloading window, or a deadline tied to production. Provide the exact day and time, including the time zone, and say whether the receiver accepts alternatives."),
    block("How does the quote form work?", "The form creates a draft you can download. When a quote inbox is available, you can also open a prefilled message in your email app."),
  ] },
  contact: { title: "Contact JB Trucking Services", description: "Contact JB Trucking Services about freight, logistics, military contractor supply deliveries, or an existing inquiry.", blocks: [
    block("What to share in your inquiry", "Include your company, preferred contact method, and a short description of what you need. If the question is about a shipment, add the pickup and delivery locations and any fixed dates."),
    block("Questions about a recurring route", "Tell us how often freight moves, the typical cargo profile, and any standard appointment windows. Include which details vary so the conversation covers both the usual shipment and common exceptions."),
    block("Following up on an inquiry", "Include the shipment reference or the original route and dates when following up. If the freight, timing, or contact details have changed, identify the specific update so it can be reviewed against the original request."),
    block("Shipment and service inquiries", "Use the contact form for general questions. For a shipment-specific review, use the quote form and include any questions about coverage, equipment, or delivery timing with your shipment details."),
  ] },
  "privacy-policy": { title: "Privacy policy", description: "Draft for company review before publication.", draft: true, blocks: [
    block("Information you enter", "The contact and quote forms use the contact details and message or shipment information you enter to prepare a draft in your browser."),
    block("What happens to the draft", "You can download the draft to your device. If a quote email address is configured, you can also open the draft in your email app and choose whether to send it."),
    block("Downloaded requests", "A downloaded copy stays on your device until you share or delete it. Review the draft before sending it and include only information needed to discuss your shipment."),
    block("Hosting and email", "This draft describes the current form. The production policy should identify the deployed hosting and email providers and explain their logging, data retention, and contact procedures."),
  ] },
  "terms-of-use": { title: "Terms of use", description: "Draft for company review before publication.", draft: true, blocks: [
    block("Using the website", "The website provides information about freight planning and a way to prepare a quote request. Use it to share shipment information you are authorized to provide."),
    block("Quotes and transportation", "Preparing a request does not create a booking or confirm rates, coverage, or equipment availability. Review shipment-specific arrangements with JB before scheduling transportation."),
    block("Website inquiries", "Use the contact and quote pages for shipment questions. Keep a copy of any request you prepare so you can refer to the details when discussing the move."),
    block("Company review", "The company should approve the final terms and any applicable transportation agreements before publication."),
  ] },
};

export function getSection(section: string) {
  return Object.hasOwn(sections, section) ? sections[section] : undefined;
}

export function getEntry(section: string, slug: string) {
  return getSection(section)?.entries?.find((entry) => entry.slug === slug);
}

export function quoteHref(service?: string) {
  return service ? `/quote?service=${encodeURIComponent(service)}` : "/quote";
}

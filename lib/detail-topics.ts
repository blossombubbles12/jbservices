type BrandPhoto = { src: string; alt: string; caption: string };

export const brandPhotography = {
  contractorDock: { src: "/images/jb-contractor-dock.webp", alt: "Illustration of a JB-branded trailer at a contractor supply warehouse", caption: "Illustrative contractor supply receiving site." },
  contractorTeam: { src: "/images/jb-contractor-team.webp", alt: "Illustration of JB-uniformed logistics personnel reviewing a supply shipment", caption: "Illustrative contractor freight documentation and JB workwear." },
  highway: { src: "/images/jb-highway.webp", alt: "Illustration of a JB Trucking Services tractor-trailer on a highway", caption: "Illustrative JB Trucking Services vehicle livery." },
  team: { src: "/images/jb-team.webp", alt: "Illustration of two freight personnel in JB-branded uniforms reviewing paperwork", caption: "Illustrative JB workwear and freight coordination." },
  yard: { src: "/images/jb-yard.webp", alt: "Illustration of JB-branded trucks and trailers at a freight yard", caption: "Illustrative JB-branded transport equipment." },
  dock: { src: "/images/jb-dock.webp", alt: "Illustration of JB-uniformed personnel at a warehouse loading dock", caption: "Illustrative warehouse receiving and JB workwear." },
  jobsite: { src: "/images/jb-jobsite.webp", alt: "Illustration of a JB-branded trailer and freight personnel at a construction site", caption: "Illustrative construction delivery and site handoff." },
} satisfies Record<string, BrandPhoto>;

type Topic = {
  photo: BrandPhoto;
  heading: string;
  scenario: string;
  decisions: Array<{ title: string; text: string }>;
  question: string;
  answer: string;
};

export const detailTopics: Record<string, Topic> = {
  "military-contractor-services": {
    photo: brandPhotography.contractorTeam,
    heading: "Prepare contractor supplies for receiving",
    scenario: "A facilities contractor needs to deliver boxed maintenance supplies under multiple purchase orders. The receiving team has a booked delivery window and uses a single appointment reference to identify the truck at arrival.",
    decisions: [
      { title: "Organize the freight by reference", text: "Match pallets or crates to the purchase orders and make sure the packing list uses the same descriptions and piece counts. Flag any partial order so the receiving team knows what to expect." },
      { title: "Confirm the delivery handoff", text: "Record the receiving location, appointment, and authorized contact. Confirm who will unload the freight and whether the packaging fits the equipment on site." },
      { title: "Agree on how to report a change", text: "Identify who can amend the appointment or approve a revised delivery window. When sharing an update, include the original shipment reference and the change to cargo or timing." },
    ],
    question: "Can I discuss a recurring contractor shipment?",
    answer: "Yes. Share the destinations, schedule, typical freight profile, and receiving requirements so the proposed deliveries can be reviewed for coverage and equipment availability.",
  },
  "freight-transportation": {
    photo: brandPhotography.team,
    heading: "Plan the move from dock to dock",
    scenario: "A shipper preparing six pallets of packaged goods needs to confirm that the destination can receive the freight during its morning dock window. Before discussing equipment, verify whether all six pallets share the same dimensions and whether any are too tall or fragile to stack.",
    decisions: [
      { title: "Define the shipment", text: "Record the commodity, how it is packaged, whether freight can be stacked, and any separately handled pieces. Update dimensions after the cargo is wrapped or crated." },
      { title: "Agree on the appointment", text: "Ask both facilities whether an appointment is mandatory, who books it, and what access instructions or paperwork the driver needs. A dock appointment on one end can determine when the other facility must release its cargo." },
      { title: "Identify the decision maker", text: "Keep a primary contact on both sides who can handle a late release or a changed receiving window. Share a common shipment reference so updates can be matched to the right load." },
    ],
    question: "Can I ask about a route before my freight is ready?",
    answer: "Yes. Share your expected release date and best available measurements. Flag estimates and update them once the freight is packed so availability and the shipment plan can be reviewed.",
  },
  "logistics-support": {
    photo: brandPhotography.dock,
    heading: "Keep both facilities on the same plan",
    scenario: "A warehouse releases an outbound order in two stages, but its destination has a single receiving appointment. Coordination starts by identifying when the entire shipment is ready and who can move the delivery window if the second release slips.",
    decisions: [
      { title: "Start with a single set of references", text: "Record purchase order, load, and booking numbers along with the facility or team that uses each reference. This avoids confusion when the shipper and receiver refer to the same cargo differently." },
      { title: "Mark the fixed commitments", text: "Distinguish a hard appointment from a preferred window. Identify whether a yard or staging area is available if the shipping or receiving schedule changes." },
      { title: "Route changes to the right people", text: "Name the contacts who can change a pickup, rebook a delivery, or confirm that updated freight is ready. Send the revised plan with the shipment reference." },
    ],
    question: "What if the receiver changes its appointment?",
    answer: "Share the revised time and time zone, shipment reference, and who approved the change. The pickup and delivery plan can then be reviewed against the new window.",
  },
  "full-truckload-planning": {
    photo: brandPhotography.yard,
    heading: "Decide what needs dedicated space",
    scenario: "A supplier is preparing long packaged components that must stay in a fixed orientation. Even if the load does not fill the trailer by weight, its length and unloading sequence may drive the discussion about dedicated trailer space.",
    decisions: [
      { title: "Measure usable space", text: "Count the cargo footprint with packaging and note clearance needed for loading. Use actual dimensions rather than nominal pallet sizes." },
      { title: "Explain the loading sequence", text: "If the receiver needs particular freight first, describe which pieces need to be accessible on arrival. Identify incompatible stacking or handling requirements." },
    ],
    question: "Does a dedicated trailer have to be full?",
    answer: "A dedicated trailer may be worth discussing for shipment-specific space, handling, or scheduling reasons. Availability and equipment fit depend on the individual move.",
  },
  "less-than-truckload-planning": {
    photo: brandPhotography.dock,
    heading: "Prepare each piece for the receiving team",
    scenario: "A retailer is moving three pallets to a receiver with limited dock hours. Compare the actual pallet dimensions, packaging and handling restrictions, and the receiving window before choosing a shared-space arrangement.",
    decisions: [
      { title: "Document weight and dimensions by piece", text: "Measure each pallet independently if sizes vary. Record overhang and how the cargo is supported, and make any non-stackable pieces easy to identify." },
      { title: "Review possible handoffs", text: "Ask how intermediate handling might affect your packaging or delivery requirements. If cargo is sensitive to transfers, compare alternatives before committing to an arrangement." },
    ],
    question: "What details affect a partial shipment review?",
    answer: "Piece count, packed dimensions, weight, commodity, stackability, pickup and delivery access, and any fixed delivery deadline are all relevant.",
  },
  "long-distance-trucking-planning": {
    photo: brandPhotography.team,
    heading: "Give a longer route a clear handoff plan",
    scenario: "A manufacturer releases freight on one day and needs delivery in another time zone on a later date. Start with the receiver’s local appointment time, then work backward to the earliest release and review which parts of the schedule can move.",
    decisions: [
      { title: "Record local appointment times", text: "Write down the date, time zone, and arrival window for each facility. Provide an after-hours contact if a facility uses a different gate or process outside its normal hours." },
      { title: "Identify meaningful checkpoints", text: "Decide which updates matter to the shipper and receiver, such as a changed pickup release or a new receiving appointment, and designate who can approve a schedule change." },
    ],
    question: "How do I confirm if a longer route can be accommodated?",
    answer: "Provide both locations, the freight profile, the earliest release date, and the required delivery window. Coverage and equipment availability can then be reviewed for the specific route.",
  },
  "local-regional-transportation-planning": {
    photo: brandPhotography.jobsite,
    heading: "Account for time at every stop",
    scenario: "A supplier needs to make two regional stops, one at a warehouse and one at a jobsite. The jobsite’s smaller unloading window may determine stop order even when it is closer to the pickup location.",
    decisions: [
      { title: "Map each site’s receiving constraints", text: "List the stop address, actual truck entrance, check-in process, unloading setup, and on-site contact. Keep the available hours separate from a booked appointment." },
      { title: "Load around the stop sequence", text: "Group pieces by destination and flag any cargo that needs access first. Share the proposed order so the shipper can coordinate staging and loading." },
    ],
    question: "What should I include for a recurring local move?",
    answer: "Provide the typical stops, frequency, cargo volume, equipment needs, preferred windows, and the details that vary from one shipment to the next.",
  },
  "tractor-trailer-planning": {
    photo: brandPhotography.team,
    heading: "Make the site as clear as the shipment",
    scenario: "A full-size tractor-trailer can fit the cargo but still need a workable approach at the receiver. The shipper and receiver should review gate clearance, driveway turns, staging space and where the unloading equipment will be positioned.",
    decisions: [
      { title: "Check the approach in both directions", text: "Give the address for the truck entrance and identify restricted roads, tight turns, gate widths, or overhead obstructions that affect access. Discuss a staging location before committing to the move." },
      { title: "Match capabilities at both ends", text: "Explain whether the cargo will load from a dock or at ground level and how it will unload. Equipment needs may differ even if the cargo stays on the same unit for the entire move." },
    ],
    question: "Should I send photos of the loading area?",
    answer: "Photos or a site diagram can help explain unusual access, staging, or dock conditions. Include measurements and facility instructions alongside the image.",
  },
  "enclosed-trailer-planning": {
    photo: brandPhotography.dock,
    heading: "Plan for packaged freight inside the trailer",
    scenario: "A shipper has mixed pallets and crates that need protection during transport. Start with how each piece is packed, which pieces can be stacked, and how the receiver will remove them from the trailer.",
    decisions: [
      { title: "Note the physical dimensions", text: "List total weight and the longest, tallest, and widest pieces including the pallet or crate. Identify which pieces must stay upright or cannot support another package." },
      { title: "Describe each handling requirement", text: "Specify whether a dock, forklift, or ground-level loading arrangement is available. Flag special temperature, securement, or protection requirements so suitability can be discussed." },
    ],
    question: "Does enclosed equipment provide temperature control?",
    answer: "Enclosure and temperature control are separate requirements. Tell us the required temperature range or other cargo protection needs so equipment availability can be reviewed for your shipment.",
  },
  manufacturing: {
    photo: brandPhotography.team,
    heading: "Plan around the production release",
    scenario: "A factory expects components to finish inspection during the second shift. The shipment is ready when the pallets are wrapped and the release paperwork is complete. Confirm that timeline with the shipping supervisor before booking a pickup.",
    decisions: [
      { title: "Identify what gates release", text: "Check whether final inspection, packaging, or an inventory transaction must happen before the cargo can leave. Give the earliest realistic pickup window and a contact who can confirm changes." },
      { title: "Give the receiver its deadline", text: "For material tied to a production run, provide the receiving time in local time and a window for alternatives. Describe dock access and how the receiver identifies the lot or production order." },
    ],
    question: "How should I describe a shipment that changes every week?",
    answer: "Provide the usual route, release schedule, and weight range, then identify which fields should be confirmed on every request, such as piece count, dimensions, and receiving time.",
  },
  construction: {
    photo: brandPhotography.jobsite,
    heading: "Make the jobsite ready to receive",
    scenario: "A site needs a materials delivery while another contractor is using the main access road. Confirm a suitable gate, a place to stage, and the time that the unloading crew can receive the shipment.",
    decisions: [
      { title: "Check approach and turning space", text: "Use the truck entrance rather than the project office address. Identify soft surfaces, grade changes, narrow turns, or temporary obstructions that affect the approach." },
      { title: "Confirm who is responsible for unloading", text: "Describe the equipment and crew available at the site. Share the cargo dimensions, unloading order, and the contact who can approve a revised window." },
    ],
    question: "Can the project office be the delivery address?",
    answer: "Use the location where the truck should actually arrive. Include any gate number, staging instructions, and the on-site receiving contact.",
  },
  retail: {
    photo: brandPhotography.dock,
    heading: "Match inventory to the receiving appointment",
    scenario: "A retailer is moving inventory from a supplier to a store receiving area. The supplier ships by purchase order, while the store checks cartons against an internal receiving reference. Give both references to the people arranging the delivery.",
    decisions: [
      { title: "Clarify the receiving setup", text: "Confirm whether the store has a dock and how it receives palletized inventory. Give delivery hours, access restrictions, and any dates when the receiving team is unavailable." },
      { title: "Identify cargo by destination", text: "For a multi-stop shipment, label cartons or pallets by store and share the proposed stop sequence. Keep purchase orders and delivery references with their respective stops." },
    ],
    question: "What if the store has no dock?",
    answer: "Provide loading and unloading details for the store, including available personnel and equipment, the actual delivery entrance, and any truck access limits.",
  },
  distribution: {
    photo: brandPhotography.dock,
    heading: "Give both warehouses the same load details",
    scenario: "A distribution team is transferring finished inventory between facilities with separate appointment calendars. The origin can stage the freight in the morning, but the receiving dock requires a booking number before accepting the truck.",
    decisions: [
      { title: "Capture each facility’s instructions", text: "Record carrier entrance, guard shack instructions, appointment reference, assigned receiving window, and availability of a staging area for early arrival." },
      { title: "Check the pallet profile", text: "Share the weight, dimensions, and loading order, particularly when pallets cannot be stacked or the receiver unloads in a specific sequence. Reconfirm these details when the transfer count changes." },
    ],
    question: "Who should receive appointment changes?",
    answer: "Identify the origin shipping contact and the destination appointment owner. Keep both informed using the same shipment or transfer reference.",
  },
  "commercial-businesses": {
    photo: brandPhotography.team,
    heading: "Plan for the actual delivery point",
    scenario: "A local business needs to receive packaged equipment at a shared commercial property. The delivery entrance is in a service lane, and the person who can accept freight is available only at specific times.",
    decisions: [
      { title: "Describe the property layout", text: "Provide the exact gate or delivery entrance and note time restrictions, parking rules, clearance, and where freight can be staged after unloading." },
      { title: "Confirm receipt and handoff", text: "List the available unloading equipment and the person authorized to receive the freight. Note any required appointment, reference number, or delivery instruction." },
    ],
    question: "What if I share a delivery entrance with other tenants?",
    answer: "Check when the lane is available and whether a building manager needs notice. Provide access instructions and your receiving contact when requesting the move.",
  },
};

const detailHeroes: Record<string, BrandPhoto> = {
  "military-contractor-services": brandPhotography.contractorDock,
  "freight-transportation": brandPhotography.highway,
  "logistics-support": brandPhotography.yard,
  "full-truckload-planning": brandPhotography.highway,
  "less-than-truckload-planning": brandPhotography.yard,
  "long-distance-trucking-planning": brandPhotography.highway,
  "local-regional-transportation-planning": brandPhotography.highway,
  "tractor-trailer-planning": brandPhotography.yard,
  "enclosed-trailer-planning": brandPhotography.yard,
  manufacturing: brandPhotography.dock,
  construction: brandPhotography.yard,
  retail: brandPhotography.team,
  distribution: brandPhotography.yard,
  "commercial-businesses": brandPhotography.jobsite,
};

export function detailHero(slug: string): BrandPhoto | undefined {
  return detailHeroes[slug];
}

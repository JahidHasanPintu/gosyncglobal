import {
  BarChart3,
  CalendarCheck,
  ClipboardList,
  SlidersHorizontal,
  Layers,
  MessagesSquare,
  MoonStar,
  PlaneTakeoff,
  Radar,
  Settings2,
  ShieldCheck,
  Sparkles,
  Tag,
  TrendingUp,
  UserRoundCheck,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import chauffeur from "@/assets/chauffeur.jpg.asset.json";
import dispatchCenter from "@/assets/dispatch-center.jpg.asset.json";
import flightBoard from "@/assets/flight-board.jpg.asset.json";
import indAirport from "@/assets/ind-airport.jpg.asset.json";
import indBlackcar from "@/assets/ind-blackcar.jpg.asset.json";
import indCorporate from "@/assets/ind-corporate.jpg.asset.json";
import indCrew from "@/assets/ind-crew.jpg.asset.json";
import indEvents from "@/assets/ind-events.jpg.asset.json";
import indLimousine from "@/assets/ind-limousine.jpg.asset.json";
import indNetwork from "@/assets/ind-network.jpg.asset.json";
import indShuttle from "@/assets/ind-shuttle.jpg.asset.json";
import nightCity from "@/assets/night-city.jpg.asset.json";
import operationsDesk from "@/assets/operations-desk.jpg.asset.json";

export const company = {
  name: "GoSync Global",
  tagline: "Your Business. Perfectly in Sync.",
  email: "hello@gosyncglobal.com",
  phone: "(469) 638-2585",
  phoneHref: "tel:+14696382585",
} as const;

export type Service = {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  includes: string[];
  outcomes: string[];
};

export const services: Service[] = [
  {
    slug: "reservation-booking-management",
    title: "Reservation & Booking Management",
    summary:
      "Professional reservation handling, customer inquiries, booking confirmations, cancellations and schedule modifications.",
    intro:
      "Every ride starts with an accurate reservation. Our teams take, confirm and maintain bookings inside your reservation system, following your rates, policies and service standards, so each trip is captured correctly the first time.",
    icon: CalendarCheck,
    image: operationsDesk.url,
    imageAlt: "Operations coordinator managing reservations on two monitors",
    includes: [
      "New reservation intake by phone, email and web requests",
      "Quotes and customer inquiries handled to your pricing rules",
      "Booking confirmations and reminders",
      "Cancellations, changes and schedule modifications",
      "Reservation accuracy checks before the day of service",
    ],
    outcomes: [
      "Fewer missed calls and unanswered booking requests",
      "Cleaner reservation data for dispatch and billing",
      "A consistent booking experience under your brand",
    ],
  },
  {
    slug: "dispatch-trip-coordination",
    title: "Dispatch & Trip Coordination",
    summary:
      "Trip assignment assistance, real-time communication, schedule monitoring and transportation operations coordination.",
    intro:
      "Dispatch is where plans meet the road. We support your dispatch desk with trip assignment assistance, live schedule monitoring and constant communication, helping every vehicle be where it should be, when it should be there.",
    icon: Radar,
    image: dispatchCenter.url,
    imageAlt: "Dispatch control room with operators monitoring city route maps",
    includes: [
      "Trip assignment assistance based on your dispatch rules",
      "Real-time schedule and status monitoring",
      "Communication between chauffeurs, passengers and your office",
      "Escalation of delays, changes and exceptions to your team",
      "Shift handover notes and trip status updates",
    ],
    outcomes: [
      "Earlier visibility of schedule risks",
      "Less pressure on your in-house dispatchers",
      "Smoother coordination across busy periods",
    ],
  },
  {
    slug: "chauffeur-driver-support",
    title: "Chauffeur & Driver Support",
    summary:
      "Chauffeur communication, availability management, trip confirmations and administrative assistance.",
    intro:
      "Chauffeurs perform best when they have clear information and a dependable point of contact. We handle the day-to-day communication and administration that keeps your drivers informed and ready.",
    icon: UserRoundCheck,
    image: chauffeur.url,
    imageAlt: "Chauffeur in a tailored suit holding open the door of a black sedan",
    includes: [
      "Trip confirmations and acknowledgements with chauffeurs",
      "Availability and schedule management",
      "On-the-way, on-location and passenger-on-board status follow-up",
      "Updates on itinerary changes and special instructions",
      "Administrative assistance for driver records and paperwork",
    ],
    outcomes: [
      "Chauffeurs who know their next trip in detail",
      "Fewer last-minute surprises for your office",
      "More time for your team to manage, not chase",
    ],
  },
  {
    slug: "customer-passenger-support",
    title: "Customer & Passenger Support",
    summary: "Professional customer service across phone, email and live chat.",
    intro:
      "Passengers judge your company by every interaction. Our support professionals represent your brand with clear, courteous communication on the channels your customers already use.",
    icon: MessagesSquare,
    image: nightCity.url,
    imageAlt: "View from the rear seat of a luxury vehicle at night in the city",
    includes: [
      "Phone, email and live chat support in your company name",
      "Pickup details, vehicle status and itinerary questions",
      "Service recovery and issue escalation following your procedures",
      "Follow-up communication after trips",
      "Support for corporate travel arrangers and account contacts",
    ],
    outcomes: [
      "Responsive communication for passengers and bookers",
      "One consistent voice across every channel",
      "Issues logged and routed to the right person",
    ],
  },
  {
    slug: "airport-airline-transportation-support",
    title: "Airport & Airline Transportation Support",
    summary:
      "Airport transfer reservations, flight monitoring and airline crew transportation coordination.",
    intro:
      "Airport work runs on flight times, not booked times. We monitor flights, adjust pickups and coordinate crew movements so your vehicles meet the aircraft, not the original schedule.",
    icon: PlaneTakeoff,
    image: flightBoard.url,
    imageAlt: "Airport terminal concourse with a departures board",
    includes: [
      "Airport transfer reservations and confirmations",
      "Flight monitoring for delays, early arrivals and gate changes",
      "Pickup time adjustments communicated to chauffeurs",
      "Airline crew transportation coordination",
      "Meet-and-greet and terminal instructions for passengers",
    ],
    outcomes: [
      "Pickups aligned with actual arrival times",
      "Clear instructions for travelers and crew",
      "Reduced waiting and repositioning for chauffeurs",
    ],
  },
  {
    slug: "after-hours-overflow-support",
    title: "After-Hours & Overflow Support",
    summary:
      "Flexible operational coverage during evenings, weekends, holidays and high-demand periods.",
    intro:
      "Transportation does not stop when your office closes. We extend your coverage into nights, weekends and holidays, and add capacity when call and reservation volumes rise.",
    icon: MoonStar,
    image: indNetwork.url,
    imageAlt: "Aerial view of a city highway interchange at dusk",
    includes: [
      "Evening, overnight, weekend and holiday coverage",
      "Overflow call and reservation handling during peaks",
      "Seasonal and event-driven staffing support",
      "Handover reports for your daytime team",
      "Escalation paths for urgent operational matters",
    ],
    outcomes: [
      "Customers reach a person outside office hours",
      "Peak demand handled without permanent overhead",
      "Your core team starts each day fully briefed",
    ],
  },
  {
    slug: "back-office-operations",
    title: "Back-Office Operations",
    summary:
      "Reservation administration, CRM management, trip reconciliation and operational reporting.",
    intro:
      "Behind every completed trip is administrative work that has to be right. We take on the recurring back-office tasks that keep your records accurate and your reporting current.",
    icon: ClipboardList,
    image: operationsDesk.url,
    imageAlt: "Operations coordinator reviewing schedules at a desk",
    includes: [
      "Reservation administration and data entry",
      "CRM and customer profile maintenance",
      "Trip reconciliation and closing out completed rides",
      "Operational reporting on your chosen schedule",
      "Support for billing preparation and record keeping",
    ],
    outcomes: [
      "Accurate, up-to-date operational records",
      "Regular reporting your managers can act on",
      "Less administrative load on your staff",
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export type Industry = {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  demands: string[];
  support: string[];
};

export const industries: Industry[] = [
  {
    slug: "limousine-chauffeur-services",
    title: "Limousine and Chauffeur Services",
    summary: "Reservation and client support that matches a high-touch chauffeured experience.",
    intro:
      "Chauffeured service is built on detail: the right vehicle, the right time, the right greeting. We support limousine operators with reservation, dispatch and client communication that reflects that standard.",
    image: indLimousine.url,
    imageAlt: "Black stretch limousine waiting at an elegant hotel entrance at night",
    demands: [
      "Special occasions and requests that need careful note-taking",
      "Clients who expect a personal, attentive tone",
      "Bookings that arrive at all hours",
    ],
    support: [
      "Reservation intake and confirmations in your company name",
      "Trip confirmations and updates with chauffeurs",
      "Client communication before, during and after service",
      "After-hours coverage for calls and changes",
    ],
  },
  {
    slug: "black-car-executive-transportation",
    title: "Black Car and Executive Transportation",
    summary: "Precise coordination for executive travelers and the people who book for them.",
    intro:
      "Executive transportation leaves little room for error. We help black car operators manage frequent changes, account-specific preferences and prompt communication with travelers and arrangers.",
    image: indBlackcar.url,
    imageAlt: "Black executive sedan driving through a downtown financial district",
    demands: [
      "Frequent itinerary changes from travelers and assistants",
      "Account preferences that must be applied consistently",
      "Tight pickup windows between meetings and flights",
    ],
    support: [
      "Reservation handling with account profiles and preferences",
      "Schedule monitoring and trip status communication",
      "Support for executive assistants and travel arrangers",
      "Trip reconciliation and reporting by account",
    ],
  },
  {
    slug: "airport-transportation-providers",
    title: "Airport Transportation Providers",
    summary: "Flight-aware reservation and dispatch support for airport transfer operations.",
    intro:
      "Airport transfers depend on live flight information and clear pickup instructions. We help airport transportation providers keep reservations, flights and chauffeurs aligned throughout the day.",
    image: indAirport.url,
    imageAlt: "Black sedan and SUV lined up at an airport arrivals curb",
    demands: [
      "Delays, early arrivals and terminal changes",
      "High volumes of similar trips that must stay accurate",
      "Passengers who need clear meeting instructions",
    ],
    support: [
      "Airport transfer reservations and confirmations",
      "Flight monitoring and pickup time adjustments",
      "Passenger communication on arrival",
      "Overflow support during peak travel periods",
    ],
  },
  {
    slug: "airline-crew-transportation",
    title: "Airline Crew Transportation Companies",
    summary: "Coordination support for time-critical crew movements between airports and hotels.",
    intro:
      "Crew transportation is schedule-critical and runs around the clock. We support crew transportation companies with coordination, monitoring and communication aligned to flight operations.",
    image: indCrew.url,
    imageAlt: "Airline crew with roller bags walking toward a black passenger van at dawn",
    demands: [
      "Crew schedules that shift with flight operations",
      "Round-the-clock movements, including overnight",
      "Multiple crews, hotels and terminals to coordinate",
    ],
    support: [
      "Crew trip scheduling and updates in your systems",
      "Flight monitoring linked to crew pickups",
      "Communication with drivers on timing and locations",
      "Overnight and weekend operational coverage",
    ],
  },
  {
    slug: "shuttle-charter-bus-operators",
    title: "Shuttle and Charter Bus Operators",
    summary: "Booking, scheduling and passenger support for shuttle and charter services.",
    intro:
      "Group and scheduled transportation brings its own complexity: manifests, multi-stop itineraries and many passengers per trip. We help shuttle and charter operators keep bookings and communication organized.",
    image: indShuttle.url,
    imageAlt: "Modern charter coach travelling on a highway at golden hour",
    demands: [
      "Group bookings with detailed itineraries",
      "Many passengers asking similar questions",
      "Seasonal swings in demand",
    ],
    support: [
      "Charter inquiries, quotes and booking administration",
      "Itinerary and manifest updates",
      "Passenger and group-leader communication",
      "Flexible staffing for seasonal peaks",
    ],
  },
  {
    slug: "corporate-transportation-companies",
    title: "Corporate Transportation Companies",
    summary: "Dependable support for corporate accounts, programs and recurring travel.",
    intro:
      "Corporate clients expect consistency across every traveler and every trip. We help corporate transportation companies deliver it with structured processes and account-aware support.",
    image: indCorporate.url,
    imageAlt: "Business traveler stepping out of a black SUV at a corporate headquarters",
    demands: [
      "Account rules and approvals to follow on each booking",
      "Recurring trips and roadshows with many moving parts",
      "Reporting requirements from client companies",
    ],
    support: [
      "Reservation management to account policies",
      "Coordination of multi-day and multi-vehicle programs",
      "Support for travel managers and arrangers",
      "Operational reporting by account",
    ],
  },
  {
    slug: "transportation-networks-affiliates",
    title: "Transportation Networks and Affiliates",
    summary: "Coordination support for trips delivered through partner and affiliate networks.",
    intro:
      "Working with affiliates multiplies the communication needed for each trip. We help networks keep farm-in and farm-out work confirmed, tracked and closed out across partners.",
    image: indNetwork.url,
    imageAlt: "City highway interchange with light trails at blue hour",
    demands: [
      "Trips exchanged between multiple operators",
      "Different systems and standards across partners",
      "Status updates needed from outside your own fleet",
    ],
    support: [
      "Affiliate trip confirmations and status follow-up",
      "Reservation entry and updates across partner work",
      "Communication between affiliates, chauffeurs and clients",
      "Trip reconciliation for completed affiliate rides",
    ],
  },
  {
    slug: "event-group-transportation",
    title: "Event and Group Transportation Providers",
    summary: "Extra operational capacity for conferences, events and group movements.",
    intro:
      "Events compress a large amount of transportation into a short window. We give event and group transportation providers added capacity for reservations, coordination and attendee communication.",
    image: indEvents.url,
    imageAlt: "Line of black vehicles outside a convention center in the evening",
    demands: [
      "High trip volumes over a few days",
      "Arrival and departure waves tied to flights",
      "Frequent changes from planners and attendees",
    ],
    support: [
      "Bulk reservation entry and manifest management",
      "Arrival and departure coordination with flight monitoring",
      "Attendee and planner communication",
      "Overflow support sized to the event",
    ],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export const benefits: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Transportation-focused support",
    text: "Teams trained for reservations, dispatch and passenger communication in ground transportation.",
    icon: Radar,
  },
  {
    title: "Dedicated support professionals",
    text: "People assigned to your operation who learn your customers, vehicles and standards.",
    icon: Users,
  },
  {
    title: "Flexible staffing and coverage",
    text: "Coverage shaped around your hours, including evenings, weekends and holidays.",
    icon: MoonStar,
  },
  {
    title: "White-label customer service",
    text: "Customers are served in your company name, to your brand guidelines.",
    icon: Tag,
  },
  {
    title: "Customized operational workflows",
    text: "We follow your procedures and document them so they are applied consistently.",
    icon: Workflow,
  },
  {
    title: "Compatibility with existing software",
    text: "Our teams are trained to work inside the reservation and dispatch tools you already use.",
    icon: Settings2,
  },
  {
    title: "Scalable support solutions",
    text: "Add or adjust support as reservation volumes and service areas change.",
    icon: TrendingUp,
  },
  {
    title: "Quality assurance and reporting",
    text: "Regular quality reviews and operational reports keep performance visible.",
    icon: ShieldCheck,
  },
  {
    title: "Reduced administrative workload",
    text: "Routine operational tasks move off your desk so you can focus on growth.",
    icon: Sparkles,
  },
];

export const steps: { title: string; text: string }[] = [
  {
    title: "Understand Your Business",
    text: "We review your services, call and reservation volumes, systems and service standards to define what support you need.",
  },
  {
    title: "Build Your Support Team",
    text: "We assemble the support professionals and coverage schedule that fit your operation and engagement model.",
  },
  {
    title: "Training & Onboarding",
    text: "Your team is trained on your procedures, software, brand voice and escalation paths before handling live work.",
  },
  {
    title: "Operational Launch",
    text: "Support goes live in agreed stages, with close coordination between your managers and ours.",
  },
  {
    title: "Monitor & Improve",
    text: "We review quality and reporting with you regularly and refine workflows as your business changes.",
  },
];

export const technology: string[] = [
  "Reservation management platforms",
  "Dispatch management software",
  "Cloud-based phone systems",
  "CRM platforms",
  "Flight tracking tools",
  "Driver communication systems",
  "Email and live chat applications",
];

export const engagementModels: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Dedicated Support Team",
    text: "Professionals assigned to a specific client's transportation operations.",
    icon: Users,
  },
  {
    title: "Shared Support",
    text: "Flexible support for companies with variable reservation volumes.",
    icon: Layers,
  },
  {
    title: "After-Hours Support",
    text: "Support coverage outside normal business hours.",
    icon: MoonStar,
  },
  {
    title: "Overflow Support",
    text: "Additional staffing during peak seasons and increased reservation volumes.",
    icon: BarChart3,
  },
  {
    title: "Customized Operations Support",
    text: "A tailored combination of reservation, dispatch, passenger support and administrative services.",
    icon: SlidersHorizontal,
  },
];

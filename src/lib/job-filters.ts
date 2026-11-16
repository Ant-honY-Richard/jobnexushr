/** Filter options shared by the /jobs toolbar and the /candidates search, so both offer the same choices. */
export const JOB_INDUSTRIES = [
  "IT & Technology",
  "BFSI",
  "Healthcare",
  "Pharma",
  "Manufacturing",
  "Retail",
  "E-commerce",
  "Logistics",
  "Hospitality",
  "Telecom",
  "Construction",
  "BPO / KPO",
];

export const JOB_TYPES = ["Permanent", "Contract", "Volume"];

/** Type-ahead suggestions for the job-title search (merged with titles of live jobs). */
export const POPULAR_TITLES = [
  "Warehouse Associate",
  "Warehouse Supervisor",
  "Picker / Packer",
  "Delivery Executive",
  "Driver",
  "Customer Support Executive",
  "Telecaller",
  "Data Entry Operator",
  "Back Office Executive",
  "Retail Store Associate",
  "Store Manager",
  "Sales Executive",
  "Field Sales Executive",
  "Machine Operator",
  "Production Supervisor",
  "Quality Inspector",
  "Electrician",
  "Service Technician",
  "Front Office Executive",
  "Receptionist",
  "Housekeeping Staff",
  "Security Guard",
  "Accountant",
  "HR Executive",
  "Recruiter",
  "Office Assistant",
  "Software Engineer",
  "Software Support Engineer",
  "Staff Nurse",
  "Pharmacist",
  "Medical Representative",
  "Cook / Chef",
];

/** Type-ahead suggestions for the location search (merged with locations of live jobs). */
export const POPULAR_LOCATIONS = [
  "Bangalore",
  "Whitefield, Bangalore",
  "Electronic City, Bangalore",
  "Koramangala, Bangalore",
  "HSR Layout, Bangalore",
  "Marathahalli, Bangalore",
  "Hebbal, Bangalore",
  "Yelahanka, Bangalore",
  "Peenya, Bangalore",
  "Hoskote, Bangalore",
  "Bommasandra, Bangalore",
  "Jayanagar, Bangalore",
  "MG Road, Bangalore",
  "Mysuru",
  "Hubballi",
  "Mangaluru",
  "Chennai",
  "Hyderabad",
  "Pune",
  "Mumbai",
  "Delhi NCR",
  "Remote / Work from home",
];

/** "Bengaluru" and "Bangalore" (and Mysore/Mysuru…) mean the same place — search both spellings. */
const PLACE_ALIASES: string[][] = [
  ["bangalore", "bengaluru", "blr"],
  ["mysore", "mysuru"],
  ["mangalore", "mangaluru"],
  ["hubli", "hubballi"],
  ["gurgaon", "gurugram"],
  ["bombay", "mumbai"],
];

export function locationVariants(v: string): string[] {
  const low = v.toLowerCase();
  for (const group of PLACE_ALIASES) {
    const hit = group.find((g) => low.includes(g));
    if (hit) return group.map((g) => low.replace(hit, g));
  }
  return [v];
}

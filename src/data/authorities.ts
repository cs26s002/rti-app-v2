// Public Authority Directory for RTI requests
// Based on common Indian government departments and ministries

export interface PublicAuthority {
  id: string;
  name: string;
  department: string;
  state: string;
  address: string;
  pioName: string;
  pioDesignation: string;
  category: string;
  avgResponseDays: number;
  complianceRate: number;
  completenessScore: number;
}

export const PUBLIC_AUTHORITIES: PublicAuthority[] = [
  {
    id: "auth-001",
    name: "Ministry of Finance",
    department: "Department of Revenue",
    state: "Central",
    address: "North Block, New Delhi - 110001",
    pioName: "Sh. Rajesh Kumar",
    pioDesignation: "Under Secretary & CPIO",
    category: "Finance & Economy",
    avgResponseDays: 22,
    complianceRate: 78,
    completenessScore: 72,
  },
  {
    id: "auth-002",
    name: "Ministry of Health & Family Welfare",
    department: "Department of Health",
    state: "Central",
    address: "Nirman Bhawan, New Delhi - 110011",
    pioName: "Dr. Priya Sharma",
    pioDesignation: "Director & CPIO",
    category: "Health",
    avgResponseDays: 18,
    complianceRate: 82,
    completenessScore: 76,
  },
  {
    id: "auth-003",
    name: "Ministry of Education",
    department: "Department of Higher Education",
    state: "Central",
    address: "Shastri Bhawan, New Delhi - 110001",
    pioName: "Sh. Amit Verma",
    pioDesignation: "Joint Secretary & CPIO",
    category: "Education",
    avgResponseDays: 25,
    complianceRate: 74,
    completenessScore: 68,
  },
  {
    id: "auth-004",
    name: "Municipal Corporation of Delhi",
    department: "Engineering Department",
    state: "Delhi",
    address: "Town Hall, Chandni Chowk, Delhi - 110006",
    pioName: "Sh. Vikram Singh",
    pioDesignation: "Executive Engineer & PIO",
    category: "Urban Development",
    avgResponseDays: 28,
    complianceRate: 65,
    completenessScore: 60,
  },
  {
    id: "auth-005",
    name: "Ministry of Railways",
    department: "Railway Board",
    state: "Central",
    address: "Rail Bhawan, New Delhi - 110001",
    pioName: "Sh. Suresh Patel",
    pioDesignation: "Director & CPIO",
    category: "Transport",
    avgResponseDays: 20,
    complianceRate: 80,
    completenessScore: 75,
  },
  {
    id: "auth-006",
    name: "Ministry of Home Affairs",
    department: "Department of Internal Security",
    state: "Central",
    address: "North Block, New Delhi - 110001",
    pioName: "Sh. Deepak Gupta",
    pioDesignation: "Under Secretary & CPIO",
    category: "Home Affairs",
    avgResponseDays: 30,
    complianceRate: 60,
    completenessScore: 55,
  },
  {
    id: "auth-007",
    name: "Brihanmumbai Municipal Corporation",
    department: "Water Supply Department",
    state: "Maharashtra",
    address: "BMC Head Office, Mumbai - 400001",
    pioName: "Smt. Anjali Deshmukh",
    pioDesignation: "Deputy Commissioner & PIO",
    category: "Urban Development",
    avgResponseDays: 26,
    complianceRate: 70,
    completenessScore: 65,
  },
  {
    id: "auth-008",
    name: "Ministry of Environment",
    department: "Forest & Climate Change",
    state: "Central",
    address: "Indira Paryavaran Bhawan, New Delhi - 110003",
    pioName: "Dr. Meena Kumari",
    pioDesignation: "Scientist E & CPIO",
    category: "Environment",
    avgResponseDays: 24,
    complianceRate: 72,
    completenessScore: 70,
  },
  {
    id: "auth-009",
    name: "Department of Telecommunications",
    department: "Ministry of Communications",
    state: "Central",
    address: "Sanchar Bhawan, New Delhi - 110001",
    pioName: "Sh. Rahul Mehta",
    pioDesignation: "Deputy Director General & CPIO",
    category: "Technology",
    avgResponseDays: 19,
    complianceRate: 84,
    completenessScore: 78,
  },
  {
    id: "auth-010",
    name: "Karnataka State PWD",
    department: "Public Works Department",
    state: "Karnataka",
    address: "Visvesvaraya Tower, Bengaluru - 560001",
    pioName: "Sh. Ramesh Babu",
    pioDesignation: "Executive Engineer & PIO",
    category: "Infrastructure",
    avgResponseDays: 27,
    complianceRate: 68,
    completenessScore: 62,
  },
];

export const CATEGORIES = [
  "All",
  "Finance & Economy",
  "Health",
  "Education",
  "Urban Development",
  "Transport",
  "Home Affairs",
  "Environment",
  "Technology",
  "Infrastructure",
];

export const STATES = [
  "All",
  "Central",
  "Delhi",
  "Maharashtra",
  "Karnataka",
  "Tamil Nadu",
  "Uttar Pradesh",
  "West Bengal",
];

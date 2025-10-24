
export type Employee = {
  id: string;
  name: string;
  department: string;
  status: "Clocked In" | "Clocked Out" | "On Break";
  access: "Granted" | "Denied";
  imageId: string;
  date: string;
  clockIn?: string;
  clockOut?: string;
  accessCardNo?: string;
  accessRole?: string;
  assignedShift?: string;
};

export type Visitor = {
  id: string;
  name: string;
  visiting: string;
  purpose: string;
  date: string;
  entryTime: string;
  exitTime?: string;
  status: "On-site" | "Departed";
  accessRole: "Guest" | "Escorted";
  imageId: string;
  startTime?: string;
  endTime?: string;
};

export type Contractor = {
  id: string;
  name: string;
  company: string;
  project: string;
  status: "Active" | "Inactive";
  imageId: string;
  startDate: string;
  endDate: string;
  accessRole: "General" | "Restricted" | "Project-specific";
  allowedEmployees: number;
};

export type AccessLog = {
  personId: string;
  name: string;
  type: "Employee" | "Visitor" | "Contractor";
  time: string;
  location: string;
  status: "Granted" | "Denied";
};

export const departments = ["Engineering", "Marketing", "Human Resources", "Operations", "Security"];
export const projects = ["Firewall Upgrade", "Lobby Renovation", "New Wing Construction", "Server Migration"];
export const shifts = [
  { id: "1", name: "Morning Shift (08:00 - 16:00)" },
  { id: "2", name: "Evening Shift (16:00 - 00:00)" },
  { id: "3", name: "Night Shift (00:00 - 08:00)" },
];
export const accessRoles = ["Level 1", "Level 2", "Level 3", "Admin"];


export const employees: Employee[] = [
  {
    id: "EMP-001",
    name: "Alice Johnson",
    department: "Engineering",
    status: "Clocked In",
    access: "Granted",
    imageId: "employee-1",
    date: "2024-07-29",
    clockIn: "08:01",
    clockOut: "16:05",
    accessCardNo: "AC-1001",
    accessRole: "Level 3",
    assignedShift: "Morning Shift (08:00 - 16:00)",
  },
  {
    id: "EMP-002",
    name: "Bob Williams",
    department: "Marketing",
    status: "Clocked Out",
    access: "Granted",
    imageId: "employee-2",
    date: "2024-07-29",
    clockIn: "09:00",
    clockOut: "17:03",
    accessCardNo: "AC-1002",
    accessRole: "Level 1",
    assignedShift: "Morning Shift (08:00 - 16:00)",
  },
  {
    id: "EMP-003",
    name: "Charlie Brown",
    department: "Human Resources",
    status: "On Break",
    access: "Granted",
    imageId: "employee-3",
    date: "2024-07-29",
    clockIn: "07:55",
    accessCardNo: "AC-1003",
    accessRole: "Admin",
    assignedShift: "Morning Shift (08:00 - 16:00)",
  },
  {
    id: "EMP-004",
    name: "Diana Miller",
    department: "Engineering",
    status: "Clocked In",
    access: "Granted",
    imageId: "employee-4",
    date: "2024-07-29",
    clockIn: "08:05",
    accessCardNo: "AC-1004",
    accessRole: "Level 3",
    assignedShift: "Morning Shift (08:00 - 16:00)",
  },
  {
    id: "EMP-005",
    name: "Ethan Davis",
    department: "Operations",
    status: "Clocked Out",
    access: "Denied",
    imageId: "employee-5",
    date: "2024-07-29",
    accessCardNo: "AC-1005",
    accessRole: "Level 1",
    assignedShift: "Evening Shift (16:00 - 00:00)",
  },
];

export const visitors: Visitor[] = [
    {
        id: 'VIS-101',
        name: 'Frank Castle',
        visiting: 'Alice Johnson',
        purpose: 'Project meeting',
        accessRole: 'Escorted',
        date: '2024-07-29',
        entryTime: '10:30',
        exitTime: '11:30',
        status: 'On-site',
        imageId: 'employee-6',
        startTime: "10:30",
        endTime: "11:30",
    },
    {
        id: 'VIS-102',
        name: 'Grace Hopper',
        visiting: 'Diana Miller',
        purpose: 'Technical interview',
        accessRole: 'Guest',
        date: '2024-07-29',
        entryTime: '09:15',
        exitTime: '16:45',
        status: 'Departed',
        imageId: 'employee-1',
        startTime: "09:15",
        endTime: "16:45",
    }
];

export const contractors: Contractor[] = [
    {
        id: 'CON-201',
        name: 'Heidi Klum',
        company: 'SecureIT',
        project: 'Firewall Upgrade',
        status: 'Active',
        imageId: 'employee-2',
        startDate: "2024-07-01",
        endDate: "2024-08-30",
        accessRole: "Project-specific",
        allowedEmployees: 5,
    },
    {
        id: 'CON-202',
        name: 'Ivan Drago',
        company: 'BuildCo',
        project: 'Lobby Renovation',
        status: 'Inactive',
        imageId: 'employee-3',
        startDate: "2024-05-15",
        endDate: "2024-07-15",
        accessRole: "General",
        allowedEmployees: 15,
    }
];

export const mockAreas = [
  { id: "area-1", name: "Main Lobby", description: "Primary entrance and reception area." },
  { id: "area-2", name: "Warehouse A", description: "Storage for dry goods." },
  { id: "area-3", name: "Second Floor Offices", description: "Engineering and Marketing departments." },
  { id: "area-4", name: "Server Room", description: "Main server infrastructure." },
  { id: "area-5", name: "Data Center", description: "High-security data storage." },
];

export const mockDoors = [
  { id: "1", name: "Front Entrance", area: "Main Lobby" },
  { id: "2", name: "Warehouse Loading Bay", area: "Warehouse A" },
  { id: "3", name: "Engineering Wing Door", area: "Second Floor Offices" },
  { id: "4", name: "Server Room Access", area: "Server Room" },
];

export const mockKiosks = [
  { id: "1", name: "Lobby Kiosk 1", area: "Main Lobby" },
  { id: "2", name: "Warehouse Entrance Kiosk", area: "Warehouse A" },
];

export const accessLogs: AccessLog[] = [
  // Normal activity
  { personId: "EMP-001", name: "Alice Johnson", type: "Employee", time: "2024-07-29 08:01:15", location: "Main Entrance", status: "Granted" },
  { personId: "EMP-001", name: "Alice Johnson", type: "Employee", time: "2024-07-29 08:02:05", location: "Second Floor Offices", status: "Granted" },
  { personId: "EMP-004", name: "Diana Miller", type: "Employee", time: "2024-07-29 08:05:30", location: "Main Entrance", status: "Granted" },
  { personId: "EMP-002", name: "Bob Williams", type: "Employee", time: "2024-07-29 09:00:00", location: "Main Entrance", status: "Granted" },
  { personId: "VIS-102", name: "Grace Hopper", type: "Visitor", time: "2024-07-29 09:15:00", location: "Main Entrance", status: "Granted" },
  { personId: "VIS-101", name: "Frank Castle", type: "Visitor", time: "2024-07-29 10:30:00", location: "Main Entrance", status: "Granted" },
  { personId: "CON-201", name: "Heidi Klum", type: "Contractor", time: "2024-07-29 11:00:00", location: "Main Entrance", status: "Granted" },
  { personId: "EMP-001", name: "Alice Johnson", type: "Employee", time: "2024-07-29 16:05:00", location: "Main Entrance", status: "Granted" },
  
  // Anomalies
  { personId: "EMP-005", name: "Ethan Davis", type: "Employee", time: "2024-07-29 08:02:10", location: "Server Room", status: "Denied" },
  { personId: "EMP-005", name: "Ethan Davis", type: "Employee", time: "2024-07-29 08:02:45", location: "Server Room", status: "Denied" },
  { personId: "EMP-005", name: "Ethan Davis", type: "Employee", time: "2024-07-29 08:03:12", location: "Server Room", status: "Denied" },
  { personId: "EMP-002", name: "Bob Williams", type: "Employee", time: "2024-07-29 23:30:00", location: "Data Center", status: "Granted" },
  { personId: "VIS-101", name: "Frank Castle", type: "Visitor", time: "2024-07-29 19:00:00", location: "Second Floor Offices", status: "Denied" },
  { personId: "UNKNOWN", name: "Unknown Person", type: "Employee", time: "2024-07-29 03:15:00", location: "Warehouse A", status: "Denied" },
];

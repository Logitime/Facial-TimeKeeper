export type Employee = {
  id: string;
  name: string;
  department: string;
  status: "Clocked In" | "Clocked Out" | "On Break";
  access: "Granted" | "Denied";
  imageId: string;
};

export type Visitor = {
  id: string;
  name: string;
  visiting: string;
  entryTime: string;
  status: "On-site" | "Departed";
  imageId: string;
};

export type Contractor = {
  id: string;
  name: string;
  company: string;
  project: string;
  status: "Active" | "Inactive";
  imageId: string;
};

export const employees: Employee[] = [
  {
    id: "EMP-001",
    name: "Alice Johnson",
    department: "Engineering",
    status: "Clocked In",
    access: "Granted",
    imageId: "employee-1",
  },
  {
    id: "EMP-002",
    name: "Bob Williams",
    department: "Marketing",
    status: "Clocked Out",
    access: "Granted",
    imageId: "employee-2",
  },
  {
    id: "EMP-003",
    name: "Charlie Brown",
    department: "Human Resources",
    status: "On Break",
    access: "Granted",
    imageId: "employee-3",
  },
  {
    id: "EMP-004",
    name: "Diana Miller",
    department: "Engineering",
    status: "Clocked In",
    access: "Granted",
    imageId: "employee-4",
  },
  {
    id: "EMP-005",
    name: "Ethan Davis",
    department: "Operations",
    status: "Clocked Out",
    access: "Denied",
    imageId: "employee-5",
  },
];

export const visitors: Visitor[] = [
    {
        id: 'VIS-101',
        name: 'Frank Castle',
        visiting: 'Alice Johnson',
        entryTime: '10:30 AM',
        status: 'On-site',
        imageId: 'employee-6',
    },
    {
        id: 'VIS-102',
        name: 'Grace Hopper',
        visiting: 'Diana Miller',
        entryTime: '09:15 AM',
        status: 'Departed',
        imageId: 'employee-1',
    }
];

export const contractors: Contractor[] = [
    {
        id: 'CON-201',
        name: 'Heidi Klum',
        company: 'SecureIT',
        project: 'Firewall Upgrade',
        status: 'Active',
        imageId: 'employee-2'
    },
    {
        id: 'CON-202',
        name: 'Ivan Drago',
        company: 'BuildCo',
        project: 'Lobby Renovation',
        status: 'Inactive',
        imageId: 'employee-3'
    }
];

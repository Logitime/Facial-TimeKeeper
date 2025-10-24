# **App Name**: Facial TimeKeeper

## Core Features:

- Employee Management: Server-side management of employee data, including personal information, photos, and access privileges.
- Visitor Management: Server-side module for registering and managing visitors, including details and access permissions.
- Contractor Employee Management: Similar to employee management, but tailored for contractor employees with specific access and time-tracking requirements.
- Facial Recognition API Integration: Integration with a local facial recognition API (localhost:8080) for employee identification. Kiosk must have camera.
- Online Attendance Logging: Kiosk feature: Capturing and logging attendance data (time-in/time-out) using facial recognition when the kiosk is online. Allows employee to select appropriate action using a button.
- Offline Attendance Logging: Kiosk feature: Offline facial recognition model to continue logging attendance when the kiosk is disconnected from the network.
- Access Control: Implement access control based on facial recognition data.

## Style Guidelines:

- Primary color: Deep blue (#2E3192), providing a sense of security, reliability, and professionalism.
- Background color: Very light blue-gray (#F0F2F5). The background should create enough contrast in both dark and light environments.
- Accent color: Teal (#008080). As a blend of green and blue, this captures a bit of blue's professionalism, and a bit of green's progress and health, creating a unique and effective modern look. It should be used sparingly.
- Body and headline font: 'Inter', sans-serif, for a modern, neutral, and readable interface. Its clean design ensures readability on screens.
- Code font: 'Source Code Pro' for displaying code snippets, as a monospaced font it's perfect for the kiosk.
- Use a set of consistent, professional icons to represent actions (clock-in/out) and employee status. Icons should be simple, and visually clear.
- Maintain a clean and straightforward layout with clear visual hierarchy. Information on the kiosk should be easily readable.
- Use subtle animations during facial recognition and when transitioning between screens to give responsive feedback.
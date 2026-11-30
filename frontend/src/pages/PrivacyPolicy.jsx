import LegalPage from "./LegalPage";

const sections = [
  {
    id: "who-we-are",
    heading: "1. Who we are",
    paragraphs: [
      "amodoo is a social trip-planning web application that lets people create trips, build itineraries, find travel companions, and chat. It was built by a student team as part of the 42 curriculum and is operated by that team (“we”, “us”). This policy explains what personal data we collect, why, and what choices you have.",
      "You can reach us through the administrators of this amodoo instance, using the administrator account shown in the application or the contact details of the project repository.",
    ],
  },
  {
    id: "data-we-collect",
    heading: "2. Data we collect",
    paragraphs: ["We only collect data that the application needs in order to work:"],
    items: [
      "Account data: your name, email address, username, and password. Passwords are never stored in readable form; only a salted hash is kept.",
      "Profile data you choose to add: avatar, biography, country, and gender.",
      "Sign-in with Google: if you use Google sign-in, we receive your name, email address, profile picture, and your Google account identifier. We never receive your Google password.",
      "Two-factor authentication: if you enable it, we store an encrypted secret used to verify your one-time codes.",
      "Trip data: trip title, destination, dates, group size, visibility, cover image, itinerary activities, and the members of each trip with their role and status.",
      "Social data: friend requests, friend connections, and notifications about activity related to you.",
      "Messages: the content of direct and group messages you send, with sender, recipient or channel, and time.",
      "Technical data: session cookies, and information the server keeps for sessions and security, such as IP address and browser type.",
    ],
  },
  {
    id: "how-we-use-data",
    heading: "3. Why we use your data",
    items: [
      "To create and secure your account, sign you in, and keep you signed in.",
      "To let you create trips, manage itineraries, invite members, and discover other trips.",
      "To deliver messages, friend requests, and notifications in real time.",
      "To send you an email containing a verification code when you ask to reset your password.",
      "To protect the service, prevent abuse, enforce our Terms of Service, and fix errors.",
    ],
    paragraphs: ["We do not sell your data, we do not show advertising, and we do not use your data for profiling or automated decisions."],
  },
  {
    id: "what-others-see",
    heading: "4. What other users can see",
    paragraphs: [
      "Your public profile shows your name, username, avatar, biography, country, gender, and the date you joined. Your email address and password are never shown to other users.",
      "Trips marked public are listed for other signed-in users, including the title, destination, cover image, and the name and avatar of the organizer. Itineraries, member lists, and trip chats are visible only to the trip’s accepted members.",
      "Direct messages are visible to you and the person you wrote to. Group messages are visible to the members of that trip chat. Messages are stored on our server and are not end-to-end encrypted, so do not share passwords, payment details, or identity documents in chats.",
      "Administrators and moderators of this instance can see account details and trip information when needed to run and protect the service.",
    ],
  },
  {
    id: "third-parties",
    heading: "5. Third-party services",
    items: [
      "Google: used for optional sign-in. When you choose it, Google processes your data under its own privacy policy.",
      "Google Fonts: the application loads its fonts from Google’s servers, so your browser sends a request, including your IP address, to Google when a page loads.",
      "Email provider: password-reset emails are sent through the mail service configured by the administrators.",
      "Hosting: the application and its database run on the infrastructure chosen by the administrators of this instance.",
    ],
    paragraphs: ["We do not use analytics tools or advertising trackers."],
  },
  {
    id: "cookies",
    heading: "6. Cookies",
    paragraphs: [
      "amodoo uses only strictly necessary cookies: a session cookie that keeps you signed in and an anti-forgery (XSRF) cookie that protects your requests. These cookies are required for the service to work and do not track you across other websites, so no cookie consent banner is needed. You can delete them in your browser, but you will be signed out.",
    ],
  },
  {
    id: "security",
    heading: "7. How we protect your data",
    items: [
      "All connections to the application use HTTPS.",
      "Passwords are hashed and salted; two-factor secrets are encrypted.",
      "Access to trips, chats, and administration is restricted by roles and permissions.",
      "Password-reset codes are stored hashed, expire after 10 minutes, and are limited in how often they can be requested.",
    ],
    paragraphs: ["No online service is completely secure. Please choose a strong, unique password and enable two-factor authentication."],
  },
  {
    id: "retention",
    heading: "8. How long we keep data",
    paragraphs: [
      "We keep your data for as long as your account exists. When an account is deleted, the data linked to it, such as its profile, trips it owns, memberships, friend connections, messages, and notifications, is removed from the database. Copies in backups are removed when the backups are rotated. Password-reset codes are deleted once used or expired.",
      "If we suspend an account for breaking the rules, we may keep the minimum information needed to enforce the suspension.",
    ],
  },
  {
    id: "your-rights",
    heading: "9. Your rights and choices",
    paragraphs: ["Depending on the law that applies to you, you have the right to:"],
    items: [
      "Access the personal data we hold about you. Most of it is visible on your profile page.",
      "Correct your data. You can edit your name, biography, country, gender, avatar, and password in your profile.",
      "Delete your account and data, or ask us to do so by contacting the administrators.",
      "Receive a copy of your data in a readable format by asking the administrators.",
      "Object to or restrict certain processing, and withdraw consent at any time, for example by disabling Google sign-in on your account or two-factor authentication.",
      "Complain to your local data-protection authority if you believe your rights were not respected.",
    ],
    paragraphs: ["We will answer requests within a reasonable time, and we may ask you to confirm your identity first."],
  },
  {
    id: "children",
    heading: "10. Age requirement",
    paragraphs: [
      "amodoo is intended for people aged 16 and over. We do not knowingly collect data from younger children. If you believe a child has created an account, contact the administrators and we will delete it.",
    ],
  },
  {
    id: "changes",
    heading: "11. Changes to this policy",
    paragraphs: [
      "We may update this policy when the application changes. The “Last updated” date at the top shows the latest version. If a change is significant, we will notify users in the application.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Your privacy matters to us. This page explains in plain language what personal data amodoo collects, how it is used and protected, and how you can control it."
      updatedAt="November 29, 2026"
      sections={sections}
      otherPage={{ to: "/terms-of-service", label: "Terms of Service" }}
    />
  );
}
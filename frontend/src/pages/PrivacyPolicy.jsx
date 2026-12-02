
import LegalPage from "./LegalPage";

const sections = [
  {
    id: "who-we-are",
    heading: "1. Who we are",
    paragraphs: [
      "amodoo is a collaborative trip-planning web application that allows users to create trips, organize itineraries, discover travel companions, manage friendships, and communicate through direct and group messages. It was developed by a student team as part of the 42 curriculum.",
      "In this policy, 'we', 'us', and 'our' refer to the team responsible for developing and operating amodoo. You can contact us through our project repository: [https://github.com/abdellahayad/WanderMatch].",
    ],
  },
  {
    id: "data-we-collect",
    heading: "2. Data we collect",
    paragraphs: ["We collect information necessary to provide and maintain our services:"],
    items: [
      "Account information: your name, email address, username, and password. Passwords are stored as secure hashes and are not kept in readable form.",
      "Profile information: your avatar, biography, country, and gender, when provided.",
      "Google authentication: if you sign in using Google, we receive information such as your name, email address, profile picture, and Google account identifier. We do not receive your Google password.",
      "Two-factor authentication: if you enable two-factor authentication, we store an encrypted secret used to verify your authentication codes.",
      "Trip information: trip titles, destinations, dates, group size, visibility settings, cover images, itineraries, activities, members, roles, and membership statuses.",
      "Social information: friend requests, friendships, and notifications related to your activity.",
      "Messages: direct and group messages you send, including their content, sender, recipient or group, and timestamps.",
      "Technical information: session cookies, IP addresses, browser information, and other information required for security and application operation.",
    ],
  },
  {
    id: "how-we-use-data",
    heading: "3. Why we use your data",
    items: [
      "To create and manage your account and authenticate your identity.",
      "To allow you to create trips, manage itineraries, invite members, and discover other trips.",
      "To manage friendships, friend requests, and user interactions.",
      "To deliver direct messages, group messages, and notifications.",
      "To send password recovery and verification emails when requested.",
      "To protect the application, prevent abuse, enforce our rules, and resolve technical issues.",
    ],
    paragraphs: [
      "We do not sell your personal data or use it for advertising. We do not use analytics tools or advertising trackers.",
    ],
  },
  {
    id: "what-others-see",
    heading: "4. What other users can see",
    paragraphs: [
      "Only authenticated users can access user profiles and trip information.",
      "Your profile information, including your name, email address, username, avatar, biography, country, and gender, is visible to other authenticated users.",
      "Both public and private trips are visible to authenticated users. The visibility setting determines how users can join a trip, not whether they can see it. Joining a private trip requires approval from its administrator.",
      "other's user that are authenticated can see your state as online or offline on our website.",
      "Direct messages are visible only to the two users participating in the conversation. Group messages are visible only to members of the corresponding group.",
      "Individual messages cannot be deleted by users. When two users remove their friendship, their conversation and exchanged messages are deleted from the application.",
      "When an account is deleted by an administrator, the associated data, including profile information, trips, memberships, friendships, messages, and notifications, is deleted from the application database."
    ]
  },
  {
    id: "third-parties",
    heading: "5. Third-party services",
    items: [
      "Google: used for optional authentication. When you choose Google sign-in, Google processes your information under its own privacy policy.",
      "Email provider: used to send password recovery and verification emails through the mail service configured by the administrators.",
      "Hosting provider: the application and its database are hosted using infrastructure selected by the project administrators.",
    ],
  },
  {
    id: "cookies",
    heading: "6. Cookies",
    paragraphs: [
      "amodoo uses cookies required for the application to function securely. These include session cookies, which help maintain your authenticated session, and XSRF cookies, which help protect against cross-site request forgery attacks.",
      "These cookies are necessary for the service to work. Deleting them through your browser may sign you out or affect application functionality.",
    ],
  },
  {
    id: "security",
    heading: "7. How we protect your data",
    items: [
      "Connections to the application use HTTPS to protect information transmitted between your browser and our servers.",
      "Passwords are hashed rather than stored in readable form.",
      "Two-factor authentication secrets are encrypted.",
      "Access to trips, conversations, and administrative features is controlled through roles and permissions.",
      "Password recovery codes are stored securely, expire after a limited period, and are subject to request limits.",
    ],
    paragraphs: [
      "Although we take reasonable measures to protect your information, no online service can guarantee complete security. We encourage you to use a strong, unique password and enable two-factor authentication.",
    ],
  },
  {
    id: "retention",
    heading: "8. How long we keep data",
    paragraphs: [
      "We retain personal information for as long as it is necessary to operate your account and provide the application's services.",
      "Users cannot currently delete their accounts directly through the application. To request account deletion, you must contact the administrators.",
      "When an account is deleted by the administrators, information associated with that account is handled according to the deletion process implemented by the application.",
      "When two users remove their friendship, their direct conversation and exchanged messages are deleted from the application. This does not necessarily mean that copies in backups or other retained systems are immediately erased.",
      "Password recovery codes are removed after they are used or expire.",
    ],
  },
  {
    id: "your-rights",
    heading: "9. Your rights and choices",
    paragraphs: [
      "You may have certain rights regarding your personal information under the data protection laws applicable to you.",
      "Depending on the applicable law, you may request to:",
    ],
    items: [
      "Access the personal information we hold about you.",
      "Correct inaccurate or incomplete personal information.",
      "Request deletion of your account and associated personal information by contacting the administrators.",
      "Request information about how your personal data is processed.",
    ],
    paragraphs: [
      "You can update available profile information through your account settings. For other requests, contact the administrators through the project repository. We may ask you to verify your identity before processing a request.",
    ],
  },
  {
    id: "changes",
    heading: "10. Changes to this policy",
    paragraphs: [
      "We may update this Privacy Policy when the application changes or when necessary. The 'Last updated' date displayed at the top of this page indicates the latest version.",
      "If significant changes are made, we will make reasonable efforts to notify users through the application.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Your privacy matters to us. This policy explains what personal information amodoo collects, how it is used, who can access it, and how you can exercise your rights."
      updatedAt="December 2, 2026"
      sections={sections}
      otherPage={{ to: "/terms-of-service", label: "Terms of Service" }}
    />
  );
}

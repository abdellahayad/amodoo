
import LegalPage from "./LegalPage";

const sections = [
  {
    id: "acceptance",
    heading: "1. Acceptance of these terms",
    paragraphs: [
      "amodoo is a social trip-planning web application built by a student team as part of the 42 curriculum. By creating an account or using the service, you agree to these Terms of Service and to our Privacy Policy. If you do not agree, please do not use amodoo.",
    ],
  },
  {
    id: "eligibility-accounts",
    heading: "2. Eligibility and accounts",
    items: [
      "You must be at least 16 years old to use amodoo.",
      "You must provide accurate information when you register and keep it up to date.",
      "You are responsible for keeping your password and two-factor codes secret, and for everything done through your account.",
      "One person may not run several accounts to abuse the service. Tell us immediately if you think your account has been compromised.",
    ],
  },
  {
    id: "service",
    heading: "3. What amodoo offers",
    paragraphs: [
      "amodoo lets you create trips, build itineraries, invite or request to join other travelers, add friends, chat, and receive notifications. amodoo is a platform that connects people. We are not a travel agency, tour operator, or booking service, and we do not organize, sell, or guarantee any trip.",
    ],
  },
  {
    id: "travel-safety",
    heading: "4. Meeting people and travelling safely",
    paragraphs: [
      "amodoo helps users connect with other people and organize trips. However, we cannot guarantee the identity, behavior, intentions, or reliability of other users.",
      "You are responsible for exercising caution when communicating with other users, sharing personal information, meeting people in person, or participating in trips organized through the platform.",
      "amodoo does not guarantee the safety of meetings, trips, or activities organized by users. Users are responsible for their own decisions and actions during trips.",
    ],
  },
  {
    id: "acceptable-use",
    heading: "5. Acceptable use",
    paragraphs: ["When using amodoo you agree not to:"],
    items: [
      "Publishing sexually explicit or inappropriate content.",
      "Harassment, bullying, insults, or abusive language.",
      "Hate speech, threats, or discriminatory content.",
      "Publishing violent, illegal, or harmful content.",
      "Impersonating other users or misleading members.",
      "Using the platform to conduct fraudulent activities.",
      "Publishing content that insults, mocks, or deliberately attacks Islam, the Quran, Prophet Muhammad (peace be upon him), or Islamic beliefs.",
      "Publishing content that violates applicable Moroccan laws or regulations.",
    ],
    paragraphs: [
      "Respectful religious discussions are not automatically prohibited. However, content attacking Islam or Islamic beliefs violates these Terms.",
      "Users must respect other members and maintain appropriate behavior in trips, itineraries, and conversations.",
    ],
  },
  {
    id: "user-content",
    heading: "6. Your content",
    paragraphs: [
      "You keep ownership of the content you post, including your profile, trips, itineraries, images, and messages. By posting it, you give us a non-exclusive, worldwide, royalty-free license to store, display, and transmit it only as needed to operate amodoo, for example to show your public trip to other users or deliver your messages.",
      "You are responsible for your content and confirm that you have the right to post it. Content marked public, such as public trips and your public profile, can be seen by other signed-in users.",
    ],
  },
  {
    id: "moderation",
    heading: "7. Moderation and enforcement",
    paragraphs: [
      "amodoo has two different levels of administration: platform administration and individual trip management. Their responsibilities and permissions are separate.",
      "Platform administrators control the entire website and are responsible for managing the platform. They can manage user accounts, remove users from trips, and delete accounts.",
      "Trip owners are responsible for managing their own trips. They can edit and delete their trips, manage trip membership, assign moderators, and remove assigned moderators.",
      "Trip moderators help manage their assigned trips. They can manage trip membership and remove other members from their assigned trips. However, moderators cannot remove the trip owner.",
      "Trip members can participate in the activities and communication available within their trips.",
      "Users who violate these Terms may be subject to administrative action, including removal from a trip or account deletion by platform administrators.",
    ],
  },
  {
    id: "intellectual-property",
    heading: "8. Our intellectual property",
    paragraphs: [
      "The amodoo name, design, and source code belong to the project team, except for third-party components that are licensed under their own terms. You may not copy, resell, or exploit the service beyond personal, non-commercial use without permission.",
    ],
  },
  {
    id: "third-party-services",
    heading: "9. Third-party services",
    paragraphs: [
      "amodoo uses third-party services such as Google for optional sign-in and Google Fonts for typography. Your use of those services is subject to their own terms and privacy policies. We are not responsible for them.",
    ],
  },
  {
    id: "availability-changes",
    heading: "10. Availability and changes",
    paragraphs: [
      "We aim to keep amodoo available and functional. However, we cannot guarantee uninterrupted access or that every feature will always operate without errors.",
      "We reserve the right to:",
    ],
    items: [
      "Perform maintenance and updates.",
      "Modify or improve existing features.",
      "Introduce new functionality.",
      "Temporarily suspend certain services.",
      "Discontinue features when necessary.",
    ],
    paragraphs: [
      "amodoo is a student project provided on an “as is” and “as available” basis. We try to keep it running but do not promise uninterrupted or error-free operation. We may change, pause, or discontinue features or the whole service at any time, and data may be lost despite our efforts, so keep your own copy of anything important.",
    ],
  },
  {
    id: "disclaimer-liability",
    heading: "11. Disclaimer and limitation of liability",
    paragraphs: [
      "To the maximum extent permitted by law, we do not give warranties of any kind, and we are not liable for indirect or consequential losses, loss of data, or any damage arising from your use of the service, from content or conduct of other users, or from trips and meetings arranged through amodoo.",
      "Nothing in these terms limits any right or liability that cannot be limited by law, such as liability for death or personal injury caused by negligence, or for fraud.",
    ],
  },
  {
    id: "ending-use",
    heading: "12. Ending your use",
    paragraphs: [
      "You can stop using amodoo at any time and ask the administrators to delete your account. We may suspend or end your access if you break these terms. After an account is deleted, the data linked to it is removed as described in the Privacy Policy. Sections that by their nature should continue, such as liability and intellectual property, remain in effect.",
    ],
  },
  {
    id: "changes-to-terms",
    heading: "13. Changes to these terms",
    paragraphs: [
      "We may update these terms when the service changes or the law requires it. The “Last updated” date shows the latest version. If a change is significant, we will notify users in the application. Continuing to use amodoo after a change means you accept the new terms.",
    ],
  },
  {
    id: "governing-law-contact",
    heading: "14. Governing law and contact",
    paragraphs: [
      "These terms are governed by the laws applicable where the project’s administrators are based, and any dispute should first be handled in good faith between the parties. Mandatory consumer rights that apply where you live are not affected.",
      "For questions, reports of abuse, or account requests, contact the administrators of this amodoo instance through the administrator account in the application or the project repository.",
    ],
  },
];

export default function TermsOfService() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="These terms set the rules for using amodoo. Please read them carefully: they explain what you can expect from us and what we expect from you."
      updatedAt="November 29, 2026"
      sections={sections}
      otherPage={{ to: "/privacy-policy", label: "Privacy Policy" }}
    />
  );
}

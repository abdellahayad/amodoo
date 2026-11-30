import LegalPage from "./LegalPage";

const sections = [
  {
    id: "acceptance",
    heading: "1. Acceptance of these terms",
    paragraphs: [
      "WanderMatch is a social trip-planning web application built by a student team as part of the 42 curriculum. By creating an account or using the service, you agree to these Terms of Service and to our Privacy Policy. If you do not agree, please do not use WanderMatch.",
    ],
  },
  {
    id: "eligibility",
    heading: "2. Eligibility and accounts",
    items: [
      "You must be at least 16 years old to use WanderMatch.",
      "You must provide accurate information when you register and keep it up to date.",
      "You are responsible for keeping your password and two-factor codes secret, and for everything done through your account.",
      "One person may not run several accounts to abuse the service. Tell us immediately if you think your account has been compromised.",
    ],
  },
  {
    id: "service",
    heading: "3. What WanderMatch offers",
    paragraphs: [
      "WanderMatch lets you create trips, build itineraries, invite or request to join other travelers, add friends, chat, and receive notifications. WanderMatch is a platform that connects people. We are not a travel agency, tour operator, or booking service, and we do not organize, sell, or guarantee any trip.",
    ],
  },
  {
    id: "safety",
    heading: "4. Meeting people and travelling safely",
    paragraphs: [
      "You decide whom you travel with and whether to meet anyone in person. We do not verify the identity, background, or intentions of users. Take reasonable precautions: get to know people before meeting, meet in public places first, tell someone you trust about your plans, and follow local laws and travel advice.",
      "Any trip, payment, or agreement between users is solely between those users. We are not a party to it and are not responsible for it.",
    ],
  },
  {
    id: "acceptable-use",
    heading: "5. Acceptable use",
    paragraphs: ["When using WanderMatch you agree not to:"],
    items: [
      "Harass, threaten, impersonate, defraud, or discriminate against anyone, or send spam or unsolicited promotions.",
      "Post unlawful, hateful, violent, sexually explicit, or misleading content, or content that infringes someone else’s rights.",
      "Share other people’s personal information without their permission.",
      "Use the service to organize illegal activities or to exploit or endanger anyone.",
      "Try to access accounts, chats, or data that are not yours, bypass security or permissions, overload the service, or run automated scraping or attacks.",
      "Upload malicious files, or images you do not have the right to use.",
    ],
  },
  {
    id: "content",
    heading: "6. Your content",
    paragraphs: [
      "You keep ownership of the content you post, including your profile, trips, itineraries, images, and messages. By posting it, you give us a non-exclusive, worldwide, royalty-free license to store, display, and transmit it only as needed to operate WanderMatch, for example to show your public trip to other users or deliver your messages.",
      "You are responsible for your content and confirm that you have the right to post it. Content marked public, such as public trips and your public profile, can be seen by other signed-in users.",
    ],
  },
  {
    id: "moderation",
    heading: "7. Moderation and enforcement",
    paragraphs: [
      "Administrators and moderators may remove content, restrict features, suspend, or delete accounts that break these terms or put others at risk. Suspensions can be temporary or permanent depending on how serious the violation is. We will try to explain the reason, but we may act immediately when safety or security is at stake.",
      "Trip organizers can manage their own trips, including accepting, refusing, or removing members and assigning roles inside the trip.",
    ],
  },
  {
    id: "ip",
    heading: "8. Our intellectual property",
    paragraphs: [
      "The WanderMatch name, design, and source code belong to the project team, except for third-party components that are licensed under their own terms. You may not copy, resell, or exploit the service beyond personal, non-commercial use without permission.",
    ],
  },
  {
    id: "third-party",
    heading: "9. Third-party services",
    paragraphs: [
      "WanderMatch uses third-party services such as Google for optional sign-in and Google Fonts for typography. Your use of those services is subject to their own terms and privacy policies. We are not responsible for them.",
    ],
  },
  {
    id: "availability",
    heading: "10. Availability and changes to the service",
    paragraphs: [
      "WanderMatch is a student project provided on an “as is” and “as available” basis. We try to keep it running but do not promise uninterrupted or error-free operation. We may change, pause, or discontinue features or the whole service at any time, and data may be lost despite our efforts, so keep your own copy of anything important.",
    ],
  },
  {
    id: "liability",
    heading: "11. Disclaimer and limitation of liability",
    paragraphs: [
      "To the maximum extent permitted by law, we do not give warranties of any kind, and we are not liable for indirect or consequential losses, loss of data, or any damage arising from your use of the service, from content or conduct of other users, or from trips and meetings arranged through WanderMatch.",
      "Nothing in these terms limits any right or liability that cannot be limited by law, such as liability for death or personal injury caused by negligence, or for fraud.",
    ],
  },
  {
    id: "termination",
    heading: "12. Ending your use",
    paragraphs: [
      "You can stop using WanderMatch at any time and ask the administrators to delete your account. We may suspend or end your access if you break these terms. After an account is deleted, the data linked to it is removed as described in the Privacy Policy. Sections that by their nature should continue, such as liability and intellectual property, remain in effect.",
    ],
  },
  {
    id: "changes",
    heading: "13. Changes to these terms",
    paragraphs: [
      "We may update these terms when the service changes or the law requires it. The “Last updated” date shows the latest version. If a change is significant, we will notify users in the application. Continuing to use WanderMatch after a change means you accept the new terms.",
    ],
  },
  {
    id: "law",
    heading: "14. Governing law and contact",
    paragraphs: [
      "These terms are governed by the laws applicable where the project’s administrators are based, and any dispute should first be handled in good faith between the parties. Mandatory consumer rights that apply where you live are not affected.",
      "For questions, reports of abuse, or account requests, contact the administrators of this WanderMatch instance through the administrator account in the application or the project repository.",
    ],
  },
];

export default function TermsOfService() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="These terms set the rules for using WanderMatch. Please read them carefully: they explain what you can expect from us and what we expect from you."
      updatedAt="November 29, 2026"
      sections={sections}
      otherPage={{ to: "/privacy-policy", label: "Privacy Policy" }}
    />
  );
}

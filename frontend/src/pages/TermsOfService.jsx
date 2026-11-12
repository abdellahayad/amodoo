import LegalPage from "./LegalPage";

const sections = [
  {
    id: "agreement",
    heading: "1. Agreement to these terms",
    paragraphs: [
      "These Terms of Service govern your access to and use of WanderMatch, a social trip-planning application that helps users connect with other travelers, create trips, organize itineraries, manage trip groups, and communicate. By creating an account or using the service, you agree to these terms. If you do not agree, do not use the service.",
      "The operator of the particular WanderMatch deployment is responsible for providing its identity and contact details. These terms apply to that deployment and may be supplemented by notices shown in the application.",
    ],
  },
  {
    id: "eligibility-and-account",
    heading: "2. Eligibility and your account",
    paragraphs: [
      "You may use WanderMatch only if you are legally able to enter into these terms and use the service under the laws that apply to you. You are responsible for providing accurate account information, keeping your sign-in credentials secure, and activity carried out through your account. Notify the operator if you believe your account has been accessed without permission.",
      "You must not impersonate another person, create an account using information you are not authorized to use, or attempt to bypass authentication or account restrictions. The operator may take reasonable steps to protect accounts and the service.",
    ],
  },
  {
    id: "service-description",
    heading: "3. What WanderMatch provides",
    paragraphs: [
      "WanderMatch provides online tools for creating and viewing trips, adding destinations and itinerary activities, inviting or managing trip members, discovering or connecting with users where available, and communicating through direct or group conversations.",
      "WanderMatch is a planning and social coordination tool. It is not a travel agency, carrier, accommodation provider, tour operator, insurer, payment processor, or emergency service. Unless a separate written agreement says otherwise, the service does not sell or book tickets, rooms, transport, tours, or insurance and does not confirm reservations or prices.",
    ],
  },
  {
    id: "trip-planning-and-safety",
    heading: "4. Trip planning and personal safety",
    paragraphs: [
      "You are responsible for checking the accuracy and suitability of destinations, schedules, activities, travel documents, entry requirements, health guidance, local laws, transport, accommodation, costs, and other arrangements. Information entered by users may be incomplete, outdated, inaccurate, or misleading.",
      "WanderMatch does not conduct background checks or guarantee the identity, conduct, reliability, or intentions of other users. Use care when communicating with people you have not met. Do not share your home address, financial details, identity documents, live location, or other sensitive information unless you have considered the risks. Arrange first meetings in public places and use your own judgment when deciding whether to travel with someone.",
      "You are responsible for making your own bookings, obtaining appropriate insurance, and contacting local emergency services when necessary. Do not rely on WanderMatch for emergency assistance or real-time safety monitoring.",
    ],
  },
  {
    id: "user-content",
    heading: "5. Content you submit",
    paragraphs: [
      "You retain ownership of the content you submit, subject to rights held by other people. This may include profile information, avatars, trip titles, destination details, cover images, itinerary descriptions, and messages.",
      "You give the operator a limited, non-exclusive permission to host, store, reproduce, display, and transmit that content only as reasonably necessary to provide, secure, and maintain the features you use. This permission ends when the content is deleted from the service, subject to copies retained for backups, security, legal obligations, or technical operation.",
      "You confirm that you have the rights and permissions needed to upload or share your content. Do not upload content that violates another person's privacy, intellectual-property rights, or other legal rights.",
    ],
  },
  {
    id: "acceptable-use",
    heading: "6. Acceptable use",
    paragraphs: ["When using WanderMatch, you must not:"],
    items: [
      "Harass, threaten, stalk, discriminate against, defraud, exploit, or intimidate another user.",
      "Share unlawful, abusive, deceptive, defamatory, sexually exploitative, or otherwise harmful material.",
      "Post another person's private information, images, or messages without a lawful basis or appropriate permission.",
      "Impersonate another person, misrepresent a trip, or use the service to facilitate scams or unsafe activity.",
      "Attempt unauthorized access, interfere with the service, distribute malware, scrape data unlawfully, or disrupt other users' access.",
      "Use the service in violation of applicable laws or the rights of others.",
    ],
  },
  {
    id: "shared-trips-and-messages",
    heading: "7. Shared trips, roles, and messages",
    paragraphs: [
      "Trip owners and members may have different permissions. Owners can manage their trips and membership; other members may have viewer or editor permissions according to the role assigned to them. Your access may change if the owner changes your role, removes you, or deletes the trip.",
      "Content placed in a shared trip, group channel, or direct conversation may be seen by its intended participants and may be copied or saved by them. Messages are stored by the application and are not described by this project as end-to-end encrypted. Do not use chat as a confidential storage service.",
      "You are responsible for the invitations you send and for respecting other users' decisions about whether to join, leave, or communicate. The operator may restrict access to content or accounts when reasonably necessary to enforce these terms or protect users.",
    ],
  },
  {
    id: "third-party-services",
    heading: "8. Third-party services and links",
    paragraphs: [
      "The service may offer social sign-in or rely on external infrastructure providers. Those services are governed by their own terms and privacy notices. WanderMatch is not responsible for third-party websites, services, content, availability, or actions. Review third-party terms before using them.",
    ],
  },
  {
    id: "availability-and-changes",
    heading: "9. Availability and changes",
    paragraphs: [
      "The operator may update, suspend, or discontinue parts of WanderMatch to maintain, secure, or improve the service. The operator does not guarantee uninterrupted availability, error-free operation, permanent storage, or that every feature will always be available.",
      "You should keep copies of important travel information outside the application. Do not rely on WanderMatch as the only copy of an itinerary, reservation, or emergency plan.",
    ],
  },
  {
    id: "suspension-and-termination",
    heading: "10. Suspension and termination",
    paragraphs: [
      "You may stop using the service at any time. The operator may suspend or restrict an account or content where it reasonably believes there has been a breach of these terms, a security risk, unlawful activity, or harm to another user or the service. Where appropriate, the operator should provide notice and an opportunity to address the issue.",
      "Stopping use of the service does not automatically remove every stored record. Information may remain subject to the Privacy Policy, applicable law, and the operator's retention and backup procedures.",
    ],
  },
  {
    id: "disclaimers-and-liability",
    heading: "11. Disclaimers and liability",
    paragraphs: [
      "To the extent permitted by applicable law, WanderMatch is provided on an 'as available' basis. The operator does not warrant the accuracy of user-submitted information, the conduct of users, the suitability or safety of a trip, or the availability of third-party travel services.",
      "To the extent permitted by applicable law, the operator is not responsible for indirect or consequential losses, missed bookings, travel disruption, personal arrangements between users, or actions of other users and third parties. Nothing in these terms excludes liability that cannot lawfully be excluded, including any mandatory consumer or personal-injury rights that apply.",
    ],
  },
  {
    id: "privacy-and-updates",
    heading: "12. Privacy and updates to these terms",
    paragraphs: [
      "The Privacy Policy explains how information is processed and should be read together with these terms. The operator may update these terms when the service or applicable requirements change. The revised date will be shown at the top of this page. Continued use after an update takes effect means you accept the revised terms, to the extent permitted by applicable law. If you do not agree, stop using the service.",
    ],
  },
  {
    id: "contact-and-law",
    heading: "13. Contact and applicable law",
    paragraphs: [
      "For questions about these terms, contact the WanderMatch deployment operator through the support or contact details published alongside the service. The operator should identify itself and provide a working contact method before making a public deployment available.",
      "These terms are subject to the mandatory laws that apply to the operator and the user. Any choice of governing law or dispute-resolution venue must be stated by the operator only after confirming the deployment's legal entity, location, and applicable consumer-protection requirements.",
    ],
  },
];

export default function TermsOfService() {
  return (
    <LegalPage
      title="Terms of Service"
      updatedAt="5 November 2026"
      intro="These terms explain the rules for using WanderMatch to connect with travelers, create trips, collaborate on itineraries, manage trip groups, and communicate. Please read them before creating an account or joining a trip."
      sections={sections}
      otherPage={{ to: "/privacy-policy", label: "Privacy Policy" }}
    />
  );
}

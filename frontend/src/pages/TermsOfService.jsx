
import LegalPage from "./LegalPage";

const sections = [
  {
    id: "acceptance",
    heading: "1. Acceptance of these terms",
    paragraphs: [
      "Welcome to amodoo, a collaborative trip-planning platform. By creating an account, accessing, or using amodoo, you agree to these Terms of Service and our Privacy Policy.",
      "If you do not agree with these terms, you must stop using the platform.",
    ],
  },
  {
    id: "eligibility-accounts",
    heading: "2. Eligibility and accounts",
    paragraphs: [
      "To use amodoo, you must create an account and provide accurate information. You are responsible for maintaining the security of your login credentials and for activities performed through your account.",
      "You must not impersonate another person, provide misleading information, or use another person's account without authorization.",
      "You are responsible for notifying the platform administrators if you become aware of unauthorized access to your account.",
    ],
  },
  {
    id: "what-we-offer",
    heading: "3. What amodoo offers",
    paragraphs: [
      "amodoo is a collaborative trip-planning web application that provides tools for users to discover, create, and organize trips and communicate with other members.",
      "The platform allows authenticated users to:",
    ],
    items: [
      "Create, discover, and organize trips.",
      "Join public and private trips.",
      "Invite users to participate in trips.",
      "Create and manage shared itineraries.",
      "Assign moderators to their trips.",
      "Manage friendships and friend requests.",
      "Communicate through direct and group messages.",
      "Receive notifications and activity updates.",
    ],
    paragraphs: [
      "Every authenticated user can create trips and manage their own trips according to these Terms.",
      "Both public and private trips are visible to authenticated users. The visibility setting determines how users can join a trip, not whether they can see it. Joining a private trip requires approval from the appropriate trip manager.",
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
    paragraphs: [
      "Users must use amodoo respectfully and lawfully. The following activities and content are prohibited:",
    ],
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
      "You remain responsible for the content you publish on amodoo, including trip descriptions, itinerary information, profile information, and messages.",
      "You must ensure that your content respects these Terms and applicable laws.",
      "Content shared within trips or conversations may be visible to other authorized participants.",
      "Messages cannot be edited or individually deleted by users after being sent.",
      "When two users remove their friendship, their conversation and exchanged messages are deleted from the application, according to the platform's functionality.",
      "By submitting content, you authorize amodoo to store and display it as necessary to operate the platform. This does not transfer ownership of your content to the project team.",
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
      "The amodoo project team collectively owns the intellectual property associated with the project, including:",
    ],
    items: [
      "The amodoo project name and branding.",
      "The logo and visual identity.",
      "The website design and interface.",
      "The source code and software developed for the platform.",
      "Other original project materials.",
    ],
    paragraphs: [
      "Users may not copy, reproduce, distribute, modify, or commercially exploit these materials without appropriate authorization from the project team.",
      "These ownership provisions do not transfer ownership of user-generated content to the project team.",
    ],
  },
  {
    id: "third-party-services",
    heading: "9. Third-party services",
    paragraphs: [
      "amodoo may rely on third-party services and technologies to provide its functionality. These services may include:",
    ],
    items: [
      "Google: used for optional authentication.",
      "Email providers: used to send password recovery and verification emails.",
      "Hosting providers: used to host the application and its database.",
      "Other external technologies required for application functionality.",
    ],
    paragraphs: [
      "Third-party services are subject to their own terms and privacy policies. amodoo is not responsible for the independent actions, availability, or policies of external service providers.",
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
      "We will make reasonable efforts to maintain the platform and minimize service interruptions.",
    ],
  },
  {
    id: "disclaimer-liability",
    heading: "11. Disclaimer and limitation of liability",
    paragraphs: [
      'amodoo is provided on an "as is" and "as available" basis.',
      "We do not guarantee that the platform will always be available, that information published by users is accurate, that other users will behave appropriately, or that trips organized through the platform will be safe or successful.",
      "To the extent permitted by applicable law, the project team is not responsible for indirect damages, losses resulting from user interactions, or problems arising from activities independently organized by users.",
      "Nothing in these Terms excludes liability that cannot legally be excluded under applicable law.",
    ],
  },
  {
    id: "ending-use",
    heading: "12. Ending your use",
    paragraphs: [
      "You may stop using amodoo at any time.",
      "Users cannot currently delete their accounts directly through the application. If you wish to delete your account, you must contact the platform administrators to request account deletion.",
      "Platform administrators have the authority to delete user accounts.",
      "When an account is deleted, associated information, including profile information, trips, memberships, friendships, messages, and notifications, is deleted from the application database according to the implemented deletion process.",
      "Account deletion may affect other users and shared trip activities.",
    ],
  },
  {
    id: "changes-to-terms",
    heading: "13. Changes to these terms",
    paragraphs: [
      "We may update these Terms of Service when necessary to reflect changes to the platform, its features, or applicable legal requirements.",
      "When changes are made, we will update the 'Last updated' date displayed at the top of this page.",
      "If significant changes are made, we will make reasonable efforts to notify users through the application.",
      "Your continued use of amodoo after updated Terms become effective constitutes acceptance of the revised Terms, to the extent permitted by applicable law.",
    ],
  },
  {
    id: "governing-law-contact",
    heading: "14. Governing law and contact",
    paragraphs: [
      "These Terms of Service are governed by the laws of the Kingdom of Morocco, subject to applicable legal requirements.",
      "Any disputes relating to these Terms shall be handled by the competent courts in accordance with applicable Moroccan law.",
      "If you have questions about these Terms or wish to request account deletion, you can contact the amodoo project team through our project repository: [https://github.com/abdellahayad/WanderMatch].",
      "Thank you for using amodoo.",
    ],
  },
];

export default function TermsOfService() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="These Terms of Service explain the rules, responsibilities, and conditions that apply when using amodoo. By accessing or using our platform, you agree to follow these terms."
      updatedAt="December 2, 2026"
      sections={sections}
      otherPage={{ to: "/privacy-policy", label: "Privacy Policy" }}
    />
  );
}

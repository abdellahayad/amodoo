import LegalPage from "./LegalPage";

const sections = [
  {
    id: "information-we-handle",
    heading: "1. Information we handle",
    paragraphs: [
      "WanderMatch is a social trip-planning application. The information processed depends on the features you use and the configuration of the deployment you access.",
      "Account information can include your name, email address, password credential (stored as a password hash rather than readable text), profile biography, avatar, and account timestamps. If you use a configured social sign-in provider, the application may receive your name, email address, profile image, and provider account identifier. If you enable two-factor authentication, the application stores a two-factor secret and recovery codes; the current backend encrypts these values before storing them.",
      "Trip information can include trip title, destination, planned dates, group size, visibility setting, cover image, itinerary locations, activity details, and activity times. Membership records can include the trip, member account, role, and invitation or membership status.",
      "Communication and social information can include messages you send, the sender and recipient or channel identifiers, channel membership, friend connections, and notifications. Messages are stored in the application's database. The current project does not describe end-to-end encryption for chat messages, so do not treat chat as an end-to-end encrypted or confidential channel.",
      "The server's session infrastructure may also process technical information such as a session identifier, IP address, browser user-agent, and session activity timestamps. The Laravel session table in the current project includes IP-address and user-agent fields; actual collection and retention depend on the deployment's session configuration.",
    ],
  },
  {
    id: "how-we-use-information",
    heading: "2. How information is used",
    paragraphs: ["The application uses information for purposes connected to operating its features, including:"],
    items: [
      "Creating and securing accounts, signing users in, maintaining sessions, and supporting password recovery or two-factor authentication.",
      "Creating, displaying, updating, and managing trips, destinations, itineraries, trip covers, and membership roles.",
      "Showing profiles and enabling users to discover or connect with other users where those features are available.",
      "Delivering direct and group messages, channel membership features, friend connections, and notifications.",
      "Protecting the service, enforcing access permissions, troubleshooting errors, and maintaining the application.",
    ],
  },
  {
    id: "visibility-and-sharing",
    heading: "3. Visibility and sharing",
    paragraphs: [
      "Information you add to a trip or conversation may be visible to its owner and other people who have access to that trip or channel. Trip visibility settings and member roles affect access. Before posting, inviting someone, or adding information to a shared itinerary, consider who may be able to see it.",
      "The current backend also provides a public-profile response containing a user's name, biography, avatar URL, and account creation date. Do not put information in a public-facing profile that you do not want other users to see.",
      "We do not describe or operate a travel-booking or payment service in the current project. The application is for connecting users and planning trips; it does not itself confirm transport, accommodation, tours, insurance, or other travel arrangements.",
    ],
  },
  {
    id: "service-providers",
    heading: "4. Service providers and external services",
    paragraphs: [
      "A deployment may rely on infrastructure providers for hosting, database operation, file storage, email delivery, or social sign-in. Social sign-in providers receive information directly when you choose to authenticate with them and process it under their own privacy notices.",
      "The source code supplied for this project does not identify every production hosting, storage, email, or social-login provider, nor their locations or contractual terms. The operator of each deployed instance must identify those providers and review their privacy terms before making the service publicly available.",
    ],
  },
  {
    id: "cookies-and-sessions",
    heading: "5. Cookies and sessions",
    paragraphs: [
      "WanderMatch uses server-managed sessions for authentication. The browser may receive a necessary session cookie so the application can recognize your signed-in session and protect authenticated requests. The exact cookie name, security flags, lifetime, and domain are set by the deployment configuration.",
      "The project files reviewed for this policy do not establish the use of advertising cookies or third-party analytics trackers. If the operator adds analytics, advertising, or other non-essential tracking later, this policy and any required consent controls must be updated before those tools are enabled.",
    ],
  },
  {
    id: "retention",
    heading: "6. Data retention and deletion",
    paragraphs: [
      "Information is kept for as long as needed to operate the account and related trip, membership, and communication features, and for any additional period required for security, dispute resolution, or legal obligations. The project currently does not define a complete retention schedule for every category of data.",
      "The user model supports soft deletion, which means marking an account as deleted does not necessarily immediately erase every related record from the database. Messages, notifications, backups, and records associated with trips may have separate retention or deletion behavior. The operator must establish and publish a concrete retention and deletion procedure for the deployed service.",
      "The current frontend does not provide a self-service account-deletion page. To ask about access, correction, or deletion of your information, contact the operator using the contact channel published for the deployment. The operator should verify your identity before acting on a request and explain any information it must retain.",
    ],
  },
  {
    id: "security",
    heading: "7. Security",
    paragraphs: [
      "The current backend hashes account passwords and encrypts stored two-factor secrets and recovery codes. Access to many trip and communication endpoints is protected by authentication and application-level membership or role checks. These controls reduce risk but cannot guarantee that information will never be accessed, lost, or disclosed improperly.",
      "The project requirements call for HTTPS on all browser-to-backend connections. The operator must configure HTTPS, secure session-cookie settings, access controls, backups, dependency updates, and appropriate monitoring in every deployed environment. Do not send passwords or other highly sensitive information in trip descriptions or chat messages.",
    ],
  },
  {
    id: "your-choices",
    heading: "8. Your choices and privacy requests",
    paragraphs: [
      "You can choose what profile information, trip details, images, and messages you submit. You can avoid using social sign-in and use another available authentication method where the deployment offers one. You can also avoid sharing sensitive personal information in public profiles, trips, or group conversations.",
      "Depending on the law that applies to the deployment and your location, you may have rights to request access to, correction of, deletion of, or limits on the use of personal information. Contact the deployment operator to make a request. The operator should respond under the applicable legal requirements.",
    ],
  },
  {
    id: "children",
    heading: "9. Children",
    paragraphs: [
      "WanderMatch is a social service for people planning trips with other users. The project does not currently describe an age-verification feature. If you are not legally able to create an account or consent to the processing of your information where you live, do not register without any consent required by applicable law. The operator should set and enforce an appropriate minimum-age rule before public launch.",
    ],
  },
  {
    id: "changes-and-contact",
    heading: "10. Changes and contact",
    paragraphs: [
      "This policy may be updated when the application's features, infrastructure, or legal obligations change. The date at the top of this page indicates the latest revision. Material changes should be communicated through the application or another appropriate channel.",
      "For questions or privacy requests, contact the WanderMatch deployment operator through the support or contact details published alongside the service. A public deployment must display a working privacy contact address and identify the entity or person responsible for operating that deployment.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updatedAt="5 November 2026"
      intro="This policy explains what information WanderMatch processes when you create an account, connect with other travelers, plan trips, manage itineraries, and communicate with trip members. It is written for the features present in the current project and should be reviewed against the actual production deployment before launch."
      sections={sections}
      otherPage={{ to: "/terms-of-service", label: "Terms of Service" }}
    />
  );
}
    
/**
 * Legal documents, transcribed verbatim from the client's source files in
 * `docs/client/` (gitignored — see README). Wording is generated from the
 * .docx, not retyped: only headings, list structure and spacing are ours.
 *
 * Do not edit the strings below to fix typos or tighten clauses. If the client
 * changes a document, replace the .docx and re-run `pnpm legal:sync`.
 *
 * Two blocks render from config instead of literal text, because the source
 * document carries values that must not live in the repo:
 *   - `companyInfo`     the .docx ships unfilled [INSERT ...] placeholders
 *   - `bankingDetails`  the .docx ships a live bank account number
 * Both come from `legalConfig` in `src/lib/legal-config.ts`.
 */

export type LegalBlock =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { lines: string[] }
  | { slot: "companyInfo" | "bankingDetails" };

export type LegalDoc = {
  slug: string;
  title: string;
  /** "Effective Date: ..." / "Last Updated: ..." exactly as the source states. */
  meta: string[];
  blocks: LegalBlock[];
};

export const privacyPolicy: LegalDoc = {
  slug: "privacy",
  title: "PRIVACY POLICY",
  meta: [
    "Effective Date: 14 September 2026",
    "Last Updated: 14 September 2026",
  ],
  blocks: [
    {
      h2: "1. INTRODUCTION",
    },
    {
      p: "This Privacy Policy explains how Code Oho Africa Corporation (Private) Limited trading as FloorCode Zimbabwe (\"FloorCode\", \"we\", \"us\" or \"our\") collects, uses, stores, protects and discloses personal information when you interact with us, including through our website, social media platforms, telephone, WhatsApp, email, quotation requests, purchases, projects, training programmes and other services.",
    },
    {
      p: "FloorCode Zimbabwe respects your right to privacy and is committed to handling personal information responsibly and in accordance with applicable Zimbabwean data protection and consumer protection legislation.",
    },
    {
      p: "By using our website or providing personal information to us, you acknowledge that you have read and understood this Privacy Policy.",
    },
    {
      h2: "2. INFORMATION WE COLLECT",
    },
    {
      p: "Depending on how you interact with FloorCode, we may collect:",
    },
    {
      h3: "2.1 Personal and contact information",
    },
    {
      ul: [
        "Full name;",
        "Company or organisation name;",
        "Telephone or mobile number;",
        "Email address;",
        "Physical or project address;",
        "Postal address, where applicable;",
        "Job title or business role, where relevant.",
      ],
    },
    {
      h3: "2.2 Enquiry and quotation information",
    },
    {
      p: "When you request a quotation, consultation or product information, we may collect information relating to:",
    },
    {
      ul: [
        "Products or services required;",
        "Project location;",
        "Floor areas and measurements;",
        "Site requirements;",
        "Project specifications;",
        "Drawings, photographs and other documents you voluntarily provide;",
        "Budget or commercial requirements;",
        "Preferred installation dates;",
        "Delivery requirements.",
      ],
    },
    {
      h3: "2.3 Transaction information",
    },
    {
      p: "For customers who purchase goods or services, we may process:",
    },
    {
      ul: [
        "Purchase and order details;",
        "Quotations and invoices;",
        "Payment information;",
        "Proof of payment;",
        "Delivery information;",
        "Contractual documentation;",
        "Project records;",
        "Warranty information.",
      ],
    },
    {
      p: "Where payment is processed through a third-party payment provider or banking institution, payment information may also be processed by that provider in accordance with its own privacy policies and applicable law.",
    },
    {
      h3: "2.4 Website and technical information",
    },
    {
      p: "When you use our website, certain technical information may be collected automatically, including:",
    },
    {
      ul: [
        "IP address;",
        "Browser type;",
        "Device type;",
        "Operating system;",
        "Pages visited;",
        "Referring website;",
        "Approximate location derived from technical information;",
        "Website usage and interaction information.",
      ],
    },
    {
      p: "This information may be collected through cookies, analytics tools or similar technologies.",
    },
    {
      h3: "2.5 Communications",
    },
    {
      p: "We may retain communications you send to us through:",
    },
    {
      ul: [
        "Email;",
        "Telephone;",
        "WhatsApp;",
        "Website enquiry forms;",
        "Social media;",
        "Other communication channels.",
      ],
    },
    {
      p: "This may include your enquiry, quotation discussions, complaints, project instructions and other correspondence.",
    },
    {
      h2: "3. HOW WE USE PERSONAL INFORMATION",
    },
    {
      p: "We may use personal information for legitimate business purposes, including:",
    },
    {
      ul: [
        "Responding to enquiries;",
        "Preparing quotations and proposals;",
        "Processing orders;",
        "Supplying products;",
        "Delivering products;",
        "Scheduling and performing installation services;",
        "Managing construction and flooring projects;",
        "Communicating with customers;",
        "Processing payments;",
        "Managing warranties and after-sales support;",
        "Responding to complaints;",
        "Providing customer support;",
        "Maintaining business and transaction records;",
        "Improving our products, services and website;",
        "Sending relevant marketing communications where permitted;",
        "Conducting customer satisfaction activities;",
        "Protecting our business against fraud, misuse and unlawful activity;",
        "Complying with legal, regulatory, tax and accounting obligations;",
        "Enforcing contractual rights.",
      ],
    },
    {
      p: "We will not collect or use personal information for purposes that are incompatible with the purpose for which it was originally collected, except where permitted or required by law.",
    },
    {
      h2: "4. LEGAL BASIS FOR PROCESSING",
    },
    {
      p: "FloorCode may process personal information where:",
    },
    {
      ul: [
        "You have provided consent;",
        "Processing is necessary to respond to your request;",
        "Processing is necessary to prepare or perform a contract;",
        "Processing is necessary to comply with a legal obligation;",
        "Processing is necessary to protect legitimate business interests, provided that such interests do not override applicable privacy rights;",
        "Processing is otherwise permitted or required by applicable law.",
      ],
    },
    {
      p: "The Cyber and Data Protection Act requires personal information to be processed lawfully, fairly and transparently and collected for specified, explicit and legitimate purposes.",
    },
    {
      h2: "5. MARKETING COMMUNICATIONS",
    },
    {
      p: "If you provide your contact details to FloorCode, we may send you information relating to:",
    },
    {
      ul: [
        "Flooring products;",
        "New products and services;",
        "Special offers;",
        "Promotions;",
        "Flooring projects;",
        "Training programmes;",
        "Company announcements;",
        "Relevant industry information.",
      ],
    },
    {
      p: "Where required, we will obtain the appropriate consent before sending direct marketing communications.",
    },
    {
      p: "You may request that we stop sending marketing communications at any time by contacting us or using the unsubscribe mechanism provided in the communication.",
    },
    {
      h2: "6. WHATSAPP AND SOCIAL MEDIA",
    },
    {
      p: "FloorCode may communicate with customers and prospective customers through WhatsApp, Facebook, Instagram, LinkedIn and other platforms.",
    },
    {
      p: "Information submitted through these platforms may also be subject to the privacy policies and terms of the respective platform operators.",
    },
    {
      p: "Customers should avoid sending sensitive personal information through ordinary social media messages unless specifically requested and appropriate safeguards are available.",
    },
    {
      h2: "7. COOKIES",
    },
    {
      p: "Our website may use cookies and similar technologies to:",
    },
    {
      ul: [
        "Enable website functionality;",
        "Remember user preferences;",
        "Understand website traffic;",
        "Improve website performance;",
        "Measure marketing effectiveness;",
        "Improve the user experience.",
      ],
    },
    {
      p: "You may configure your browser to refuse or restrict cookies. Some website functions may not operate correctly if certain cookies are disabled.",
    },
    {
      p: "Where required by applicable law, we will request appropriate consent before using non-essential cookies or similar tracking technologies.",
    },
    {
      h2: "8. SHARING PERSONAL INFORMATION",
    },
    {
      p: "FloorCode does not sell personal information to third parties.",
    },
    {
      p: "We may share information where reasonably necessary with:",
    },
    {
      ul: [
        "Employees and authorised representatives;",
        "Contractors and installation teams;",
        "Delivery and logistics providers;",
        "Professional advisers;",
        "IT and website service providers;",
        "Payment service providers;",
        "Banks and financial institutions;",
        "Accounting and auditing service providers;",
        "Legal advisers;",
        "Government authorities and regulators where legally required;",
        "Other service providers necessary to fulfil a customer's order or project.",
      ],
    },
    {
      p: "Where third parties process personal information on our behalf, we will take reasonable steps to ensure that appropriate confidentiality and security measures are maintained.",
    },
    {
      h2: "9. INTERNATIONAL TRANSFERS",
    },
    {
      p: "Certain technology, software, cloud storage, communication or payment providers used by FloorCode may process information outside Zimbabwe.",
    },
    {
      p: "Where personal information is transferred or processed outside Zimbabwe, FloorCode will take reasonable steps to ensure that such processing is conducted in accordance with applicable data protection requirements.",
    },
    {
      h2: "10. DATA SECURITY",
    },
    {
      p: "FloorCode takes reasonable technical and organisational measures to protect personal information against:",
    },
    {
      ul: [
        "Unauthorised access;",
        "Loss;",
        "Destruction;",
        "Accidental disclosure;",
        "Unauthorised alteration;",
        "Misuse.",
      ],
    },
    {
      p: "However, no electronic transmission, website or storage system can be guaranteed to be completely secure.",
    },
    {
      h2: "11. DATA RETENTION",
    },
    {
      p: "We retain personal information only for as long as reasonably necessary for the purpose for which it was collected, including:",
    },
    {
      ul: [
        "Providing goods and services;",
        "Managing customer relationships;",
        "Maintaining financial and accounting records;",
        "Managing warranties;",
        "Resolving disputes;",
        "Complying with legal obligations;",
        "Protecting our legitimate business interests.",
      ],
    },
    {
      p: "When personal information is no longer required, we may securely delete, anonymise or otherwise dispose of it in accordance with applicable law and our record-retention requirements.",
    },
    {
      h2: "12. YOUR RIGHTS",
    },
    {
      p: "Subject to applicable law, you may have rights relating to your personal information, including the right to:",
    },
    {
      ul: [
        "Request access to personal information held about you;",
        "Request correction of inaccurate or incomplete information;",
        "Request deletion where legally applicable;",
        "Object to certain processing;",
        "Withdraw consent where processing is based on consent;",
        "Request information regarding how your personal information is processed;",
        "Lodge a complaint concerning the handling of your personal information.",
      ],
    },
    {
      p: "The Cyber and Data Protection Act provides data subjects with rights in relation to their personal information.",
    },
    {
      p: "Requests should be submitted using the contact details provided below.",
    },
    {
      h2: "13. THIRD-PARTY WEBSITES",
    },
    {
      p: "Our website or communications may contain links to third-party websites.",
    },
    {
      p: "FloorCode is not responsible for the privacy practices, content or security of third-party websites. We recommend reviewing the privacy policy of any external website before submitting personal information.",
    },
    {
      h2: "14. CHILDREN",
    },
    {
      p: "Our services are primarily directed towards businesses, organisations and adult consumers.",
    },
    {
      p: "We do not knowingly collect personal information from children except where permitted by law and where appropriate consent or another lawful basis exists.",
    },
    {
      h2: "15. CHANGES TO THIS PRIVACY POLICY",
    },
    {
      p: "We may update this Privacy Policy periodically to reflect changes in our services, technology, business practices or applicable legislation.",
    },
    {
      p: "The updated version will be published on our website with the revised effective or updated date.",
    },
    {
      h2: "16. CONTACT US",
    },
    {
      p: "For questions, requests or complaints concerning this Privacy Policy or the handling of personal information, please contact:",
    },
    {
      p: "Code Oho Africa Corporation (Private) Limited trading as FloorCode Zimbabwe",
    },
    {
      lines: [
        "Email: info@floorcodezim.com",
        "Telephone: +2638612000888",
        "Physical Address: 6667 Doma Road Zimre Park",
        "Website: www.floorcode zim.com",
      ],
    },
    {
      p: "Please include sufficient information to enable us to identify your request and respond appropriately.",
    },
    {
      h2: "17. GOVERNING LAW",
    },
    {
      p: "This Privacy Policy shall be interpreted in accordance with the laws of Zimbabwe, subject to any mandatory rights and protections applicable under Zimbabwean law.",
    },
  ],
};

export const termsAndConditions: LegalDoc = {
  slug: "terms",
  title: "TERMS AND CONDITIONS",
  meta: [
    "Effective Date: 14 September 2026",
    "Last Updated: 14 September 2026",
  ],
  blocks: [
    {
      h2: "1. INTRODUCTION",
    },
    {
      p: "These Terms and Conditions (\"Terms\") govern the supply of goods and services by Code Oho Africa Corporation (Private) Limited trading as FloorCode Zimbabwe (\"FloorCode\", \"we\", \"us\" or \"our\").",
    },
    {
      p: "They apply to quotations, orders, purchases, deliveries, installations, flooring works, project services, training programmes and other goods or services supplied by FloorCode unless separate written contractual terms have been agreed.",
    },
    {
      p: "By accepting a quotation, placing an order, making payment, instructing FloorCode to commence work or otherwise engaging our services, the customer (\"Customer\", \"you\" or \"your\") agrees to these Terms, together with the specific terms contained in the applicable quotation, purchase order or written agreement.",
    },
    {
      p: "Where there is a conflict between these Terms and a separately signed written agreement, the signed agreement will take precedence to the extent of the conflict.",
    },
    {
      h2: "2. COMPANY INFORMATION",
    },
    {
      slot: "companyInfo",
    },
    {
      h2: "3. PRODUCTS AND SERVICES",
    },
    {
      p: "FloorCode provides flooring and related products and services, including, but not limited to:",
    },
    {
      ul: [
        "Branded entrance mats;",
        "Rubber mats;",
        "Vinyl loop mats;",
        "Cushion fall mats;",
        "Berber Point mats;",
        "Grime Buster mats;",
        "Rubber flooring;",
        "Epoxy flooring;",
        "Tile installation;",
        "Artificial grass supply and installation;",
        "Interior and exterior wall cladding;",
        "Related flooring preparation, installation and finishing services;",
        "Flooring training and related technical services.",
      ],
    },
    {
      p: "Specific products and services available may change from time to time.",
    },
    {
      h2: "4. QUOTATIONS",
    },
    {
      h3: "4.1 Quotation validity",
    },
    {
      p: "Unless otherwise stated on the quotation, quotations are valid for the period specified on the quotation.",
    },
    {
      p: "A quotation may become invalid where:",
    },
    {
      ul: [
        "The quotation validity period expires;",
        "Supplier pricing changes;",
        "Material availability changes;",
        "Foreign exchange conditions materially change;",
        "Project specifications change;",
        "The scope of work changes.",
      ],
    },
    {
      h3: "4.2 Scope",
    },
    {
      p: "A quotation covers only the goods and services expressly listed in it.",
    },
    {
      p: "Any additional works, materials, preparation, transport, access requirements or other services not included in the quotation may be charged separately.",
    },
    {
      h3: "4.3 Measurements",
    },
    {
      p: "Where pricing is based on measurements supplied by the Customer, FloorCode may rely on those measurements unless a site measurement has been undertaken.",
    },
    {
      p: "Where FloorCode performs a site measurement, the quotation may be adjusted if actual site measurements differ materially from the measurements originally provided.",
    },
    {
      h2: "5. PRICING",
    },
    {
      p: "Unless otherwise stated, prices are quoted in the currency indicated on the quotation.",
    },
    {
      p: "The applicable quotation will identify, where relevant:",
    },
    {
      ul: [
        "Product price;",
        "Installation costs;",
        "Delivery or transport;",
        "Labour;",
        "Taxes or statutory charges;",
        "Additional costs;",
        "Total amount payable.",
      ],
    },
    {
      p: "Prices may be changed before acceptance of a quotation where supplier costs, material availability, exchange rates or other commercial circumstances materially change.",
    },
    {
      h2: "6. ACCEPTANCE OF ORDERS",
    },
    {
      p: "An order may be considered accepted when:",
    },
    {
      ul: [
        "The Customer formally accepts the quotation;",
        "A purchase order is issued and accepted;",
        "The required deposit or payment is received;",
        "FloorCode confirms the order in writing;",
        "Production or procurement has commenced following customer approval.",
      ],
    },
    {
      p: "For customised or made-to-order products, production may commence only after receipt of the required payment and approval of the relevant design/specification.",
    },
    {
      h2: "7. CUSTOM AND BESPOKE PRODUCTS",
    },
    {
      p: "Certain FloorCode products are manufactured or prepared according to customer specifications.",
    },
    {
      p: "These may include:",
    },
    {
      ul: [
        "Branded mats;",
        "Custom logos;",
        "Custom dimensions;",
        "Bespoke colours;",
        "Custom flooring specifications;",
        "Other made-to-order products.",
      ],
    },
    {
      p: "The Customer is responsible for ensuring that artwork, logos, measurements, colours and specifications supplied to FloorCode are correct.",
    },
    {
      p: "Once production of a customised product has commenced, cancellation, alteration or return may not be possible except where required by applicable law or agreed by FloorCode.",
    },
    {
      h2: "8. ARTWORK AND BRANDING",
    },
    {
      p: "For branded products, the Customer warrants that it has the necessary rights or authority to provide and reproduce any:",
    },
    {
      ul: [
        "Logo;",
        "Trademark;",
        "Brand name;",
        "Artwork;",
        "Photograph;",
        "Graphic;",
        "Other intellectual property.",
      ],
    },
    {
      p: "The Customer indemnifies FloorCode against claims arising from the unauthorised use of material supplied by the Customer, to the extent permitted by law.",
    },
    {
      p: "FloorCode may request confirmation that the Customer is authorised to use submitted branding.",
    },
    {
      h2: "9. PAYMENT",
    },
    {
      p: "Payment terms will be stated on the applicable quotation or agreement.",
    },
    {
      p: "Where a deposit is required, production, procurement or mobilisation may commence only after the required deposit has been received.",
    },
    {
      p: "The Customer shall make payments by the payment method specified by FloorCode.",
    },
    {
      slot: "bankingDetails",
    },
    {
      p: "Customers should verify banking details with FloorCode before making payment if there is any doubt or if banking instructions appear to have changed.",
    },
    {
      h2: "10. LATE PAYMENT",
    },
    {
      p: "Where payment is overdue, FloorCode may, subject to applicable law and the applicable agreement:",
    },
    {
      ul: [
        "Suspend further work;",
        "Suspend delivery;",
        "Suspend installation;",
        "Delay procurement;",
        "Delay production;",
        "Require outstanding amounts to be settled before continuing;",
        "Recover reasonable costs associated with the delay.",
      ],
    },
    {
      p: "Any contractual interest or late-payment charge will apply only where expressly stated in the quotation or agreement.",
    },
    {
      h2: "11. DELIVERY",
    },
    {
      p: "Delivery times are estimates unless a specific delivery date has been expressly agreed in writing.",
    },
    {
      p: "Delivery may be affected by:",
    },
    {
      ul: [
        "Supplier delays;",
        "Transport delays;",
        "Customs or import processes;",
        "Material shortages;",
        "Weather;",
        "Site access;",
        "Customer delays;",
        "Events beyond FloorCode's reasonable control.",
      ],
    },
    {
      p: "FloorCode will make reasonable efforts to communicate material delivery delays.",
    },
    {
      p: "Where the Customer requests delivery to another city or location, additional transport or courier charges may apply unless expressly included in the quotation.",
    },
    {
      h2: "12. INSTALLATION SERVICES",
    },
    {
      p: "Where installation is included, the Customer must provide reasonable access to the site and ensure that the site is ready for the agreed works.",
    },
    {
      p: "The Customer is responsible for providing, where applicable:",
    },
    {
      ul: [
        "Safe and reasonable site access;",
        "Access to the relevant work areas;",
        "Electricity and water where reasonably required;",
        "Appropriate working hours;",
        "Removal of movable items unless otherwise agreed;",
        "Required site permissions;",
        "Timely access to the premises.",
      ],
    },
    {
      h2: "13. SITE CONDITIONS AND SUBSTRATE",
    },
    {
      p: "For flooring installation, the condition of the substrate is critical.",
    },
    {
      p: "FloorCode may require the substrate to meet appropriate requirements relating to:",
    },
    {
      ul: [
        "Cleanliness;",
        "Moisture;",
        "Strength;",
        "Flatness;",
        "Contamination;",
        "Existing coatings;",
        "Cracks;",
        "Structural movement;",
        "Surface profile.",
      ],
    },
    {
      p: "Additional preparation may be required where existing site conditions are unsuitable.",
    },
    {
      p: "Where additional works are identified after commencement, FloorCode may issue a variation or revised quotation before proceeding with those additional works.",
    },
    {
      h2: "14. MOISTURE AND SUBSTRATE CONDITIONS",
    },
    {
      p: "FloorCode shall not be responsible for failures caused by conditions that could not reasonably be identified or controlled by FloorCode, including:",
    },
    {
      ul: [
        "Rising damp;",
        "Hydrostatic pressure;",
        "Excessive substrate moisture;",
        "Structural movement;",
        "Unidentified leaks;",
        "Plumbing failures;",
        "Inadequate drainage;",
        "Defective substrates;",
        "Continuing water ingress.",
      ],
    },
    {
      p: "Where technically necessary, FloorCode may recommend testing, remediation or additional preparation before installation.",
    },
    {
      h2: "15. COLOUR AND PRODUCT VARIATIONS",
    },
    {
      p: "Product samples, photographs, screens and digital representations may not perfectly reproduce the final colour, texture or appearance of a physical product.",
    },
    {
      p: "Natural, manufacturing and batch variations may occur.",
    },
    {
      p: "Where colour or product selection is important, the Customer should approve a physical sample where reasonably available.",
    },
    {
      h2: "16. CUSTOMER RESPONSIBILITIES",
    },
    {
      p: "The Customer shall:",
    },
    {
      ul: [
        "Provide accurate project information;",
        "Provide accurate measurements where applicable;",
        "Provide required access;",
        "Obtain required permissions;",
        "Disclose known site conditions;",
        "Provide accurate branding and artwork;",
        "Make payments when due;",
        "Follow product care and maintenance recommendations;",
        "Notify FloorCode promptly of any concerns.",
      ],
    },
    {
      p: "Failure by the Customer to fulfil these responsibilities may affect project timelines, costs and performance.",
    },
    {
      h2: "17. VARIATIONS",
    },
    {
      p: "Any change to the agreed scope may constitute a variation.",
    },
    {
      p: "Variations may include:",
    },
    {
      ul: [
        "Additional floor area;",
        "Additional preparation;",
        "Additional materials;",
        "Additional labour;",
        "Changes to product specifications;",
        "Changes in colour or design;",
        "Changes in installation method;",
        "Additional site works;",
        "Changes requested after approval.",
      ],
    },
    {
      p: "Where reasonably practicable, FloorCode will communicate the additional cost before undertaking the variation.",
    },
    {
      h2: "18. INSPECTION AND HANDOVER",
    },
    {
      p: "Upon completion of installation works, the Customer should inspect the completed work.",
    },
    {
      p: "Where appropriate, FloorCode may issue or request a handover or completion confirmation.",
    },
    {
      p: "Any visible defects or concerns should be reported promptly so that FloorCode has a reasonable opportunity to inspect and, where appropriate, rectify them.",
    },
    {
      h2: "19. DEFECTS AND WARRANTY",
    },
    {
      p: "Where a product or service carries a specific manufacturer's warranty or FloorCode warranty, the applicable warranty terms will apply.",
    },
    {
      p: "Warranty claims may be subject to:",
    },
    {
      ul: [
        "Proof of purchase;",
        "Correct installation;",
        "Correct use;",
        "Proper maintenance;",
        "Compliance with product instructions;",
        "Inspection by FloorCode or the relevant manufacturer.",
      ],
    },
    {
      p: "Warranty coverage does not normally extend to damage caused by:",
    },
    {
      ul: [
        "Misuse;",
        "Neglect;",
        "Abuse;",
        "Improper cleaning;",
        "Mechanical damage;",
        "Chemical damage;",
        "Structural movement;",
        "Water ingress;",
        "Excessive moisture;",
        "Unauthorised alterations;",
        "Normal wear and tear;",
        "Conditions outside the product's intended use.",
      ],
    },
    {
      p: "Nothing in these Terms removes or limits rights that cannot lawfully be excluded under Zimbabwean law.",
    },
    {
      h2: "20. RETURNS, CANCELLATIONS AND REFUNDS",
    },
    {
      p: "Return, cancellation and refund rights depend on the nature of the transaction and applicable law.",
    },
    {
      p: "Custom-made, personalised or made-to-specification products may not be returnable where they cannot reasonably be resold, except where the product is defective or where applicable law provides otherwise.",
    },
    {
      p: "For standard stock products, any applicable return or exchange must comply with the agreed quotation, invoice, return policy and applicable law.",
    },
    {
      p: "Nothing in these Terms is intended to exclude a consumer right that cannot lawfully be excluded.",
    },
    {
      h2: "21. CONSUMER RIGHTS",
    },
    {
      p: "FloorCode is committed to dealing with customers fairly and transparently.",
    },
    {
      p: "The Zimbabwe Consumer Protection Act, 2019 provides consumer protections relating to goods and services, including protections against misleading representations and unfair, unreasonable or unjust contractual terms.",
    },
    {
      p: "Nothing in these Terms is intended to remove, restrict or waive a consumer right that cannot lawfully be removed, restricted or waived.",
    },
    {
      h2: "22. INTELLECTUAL PROPERTY",
    },
    {
      p: "Unless otherwise agreed in writing:",
    },
    {
      ul: [
        "FloorCode retains ownership of its trademarks, branding, designs, documents, photographs, methodologies and proprietary materials;",
        "Customers retain ownership of branding and intellectual property supplied by them;",
        "Neither party may use the other party's intellectual property without appropriate permission.",
      ],
    },
    {
      h2: "23. PROJECT PHOTOGRAPHS AND PORTFOLIO USE",
    },
    {
      p: "Where permitted and subject to applicable privacy and confidentiality requirements, FloorCode may photograph completed flooring installations for internal records, portfolio purposes, marketing and promotional materials.",
    },
    {
      p: "Where a project is confidential or subject to restrictions on photography or publication, the Customer should notify FloorCode before commencement of the works.",
    },
    {
      h2: "24. LIMITATION OF LIABILITY",
    },
    {
      p: "To the extent permitted by law, FloorCode shall not be liable for losses caused by circumstances outside its reasonable control.",
    },
    {
      p: "This may include:",
    },
    {
      ul: [
        "Natural disasters;",
        "Fire;",
        "Flooding;",
        "Industrial action;",
        "Transport disruption;",
        "Supplier failure;",
        "Government restrictions;",
        "Import restrictions;",
        "Utility interruptions;",
        "Acts of war or civil unrest;",
        "Severe weather;",
        "Other force majeure events.",
      ],
    },
    {
      p: "Nothing in these Terms excludes or limits liability where such exclusion or limitation would be unlawful.",
    },
    {
      h2: "25. FORCE MAJEURE",
    },
    {
      p: "FloorCode shall not be considered in breach of these Terms where performance is prevented or materially delayed by circumstances beyond its reasonable control.",
    },
    {
      p: "FloorCode will make reasonable efforts to resume performance as soon as reasonably practicable.",
    },
    {
      h2: "26. COMPLAINTS",
    },
    {
      p: "Customers are encouraged to raise concerns with FloorCode promptly.",
    },
    {
      p: "Complaints should include:",
    },
    {
      ul: [
        "Customer name;",
        "Invoice or quotation number;",
        "Project address;",
        "Description of the issue;",
        "Photographs where relevant;",
        "Date the issue was identified.",
      ],
    },
    {
      p: "FloorCode will investigate legitimate complaints and, where appropriate, arrange inspection, correction, replacement or another appropriate remedy.",
    },
    {
      h2: "27. DISPUTE RESOLUTION",
    },
    {
      p: "The parties should first attempt to resolve disputes through good-faith communication and negotiation.",
    },
    {
      p: "Where a dispute cannot be resolved through negotiation, either party may pursue any remedy available under the laws of Zimbabwe, including applicable alternative dispute resolution mechanisms or the appropriate courts.",
    },
    {
      p: "Nothing in these Terms prevents a consumer from exercising statutory rights available under Zimbabwean law.",
    },
    {
      h2: "28. GOVERNING LAW",
    },
    {
      p: "These Terms are governed by the laws of Zimbabwe.",
    },
    {
      h2: "29. SEVERABILITY",
    },
    {
      p: "If any provision of these Terms is found to be invalid, unlawful or unenforceable, that provision shall be severed or modified to the minimum extent necessary, and the remaining provisions shall continue to apply to the extent permitted by law.",
    },
    {
      h2: "30. ENTIRE AGREEMENT",
    },
    {
      p: "The applicable quotation, purchase order, written agreement and these Terms constitute the agreement between FloorCode and the Customer in relation to the relevant transaction, subject to any separately agreed written terms.",
    },
    {
      h2: "31. CHANGES TO THESE TERMS",
    },
    {
      p: "FloorCode may update these Terms from time to time.",
    },
    {
      p: "The version applicable to a particular transaction will generally be the version in force and provided to or accepted by the Customer at the time the transaction is entered into, unless otherwise agreed.",
    },
    {
      h2: "32. CONTACT INFORMATION",
    },
    {
      p: "Code Oho Africa Corporation (Private) Limited trading as FloorCode Zimbabwe",
    },
    {
      lines: [
        "Email: info@floorcodezim.com",
        "Telephone:+2638612000888",
        "Physical Address: 6667 Doma Road Zimre Park",
        "Website: www.floorcode.co.zw",
      ],
    },
    {
      p: "Last Updated: 14 September 2026",
    },
  ],
};

export const legalDocs = [privacyPolicy, termsAndConditions] as const;

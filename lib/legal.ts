// Legal page copy (Privacy policy / Terms and conditions).

export type LegalDoc = {
  title: string;
  subtitle: string;
  intro: string;
  sections: { title: string; body: string[] }[];
};

export const privacy: LegalDoc = {
  title: "Privacy policy",
  subtitle: "Last updated: January 1, 2027",
  intro:
    "Welcome to Clearo. This Privacy Policy governs your use of our cleaning service website. By accessing or using Clearo, you agree to be bound by this policy. Please read it carefully.",
  sections: [
    {
      title: "Acceptance of Policy",
      body: [
        "By using Agenflow, you agree to comply with and be bound by this Privacy Policy. If you do not agree with this policy, please do not use our website.",
      ],
    },
    {
      title: "Information We Collect",
      body: [
        "We collect personal information such as your name, email address, and phone number when you register for an account or subscribe to our newsletter.",
      ],
    },
    {
      title: "How We Use Your Information",
      body: [
        "We use your information to provide and improve our services, personalize your experience, send you updates and promotional materials, and respond to your inquiries.",
      ],
    },
    {
      title: "Data Security",
      body: [
        "We implement industry-standard security measures to protect your personal information. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.",
      ],
    },
    {
      title: "Cookies and Tracking Technologies",
      body: [
        "We use cookies and similar tracking technologies to analyze website traffic, improve functionality, and enhance your browsing experience.",
      ],
    },
    {
      title: "Changes to This Policy",
      body: [
        "We may update this Privacy Policy from time to time. Any significant changes will be posted on this page. Your continued use of Agenflow after such changes constitutes your acceptance of the updated Privacy Policy.",
      ],
    },
    {
      title: "Contact Information",
      body: [
        "If you have any questions about this Privacy Policy, please contact us at [[privacy@agenflow.com|mailto:privacy@agenflow.com]]",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  title: "Terms and conditions",
  subtitle: "Last updated: January 1, 2027",
  intro:
    "Welcome to Agenflow. This Privacy Policy governs your use of our cleaning service website. By accessing or using Clearo, you agree to be bound by this policy. Please read it carefully.",
  sections: [
    {
      title: "Acceptance of Policy",
      body: [
        "By using Agenflow, you agree to comply with and be bound by this Privacy Policy. If you do not agree with this policy, please do not use our website.",
      ],
    },
    {
      title: "Information We Collect",
      body: [
        "We collect personal information such as your name, email address, and phone number when you register for an account or subscribe to our newsletter.",
      ],
    },
    {
      title: "How We Use Your Information",
      body: [
        "We use your information to provide and improve our services, personalize your experience, send you updates and promotional materials, and respond to your inquiries.",
      ],
    },
    {
      title: "Data Security",
      body: [
        "We implement industry-standard security measures to protect your personal information. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.",
      ],
    },
    {
      title: "Cookies and Tracking Technologies",
      body: [
        "We use cookies and similar tracking technologies to analyze website traffic, improve functionality, and enhance your browsing experience.",
      ],
    },
    {
      title: "Changes to This Policy",
      body: [
        "We may update this Privacy Policy from time to time. Any significant changes will be posted on this page. Your continued use of Agenflow after such changes constitutes your acceptance of the updated Privacy Policy.",
      ],
    },
    {
      title: "Contact Information",
      body: [
        "If you have any questions about this Privacy Policy, please contact us at [[privacy@agenflow.com|mailto:privacy@agenflow.com]]",
      ],
    },
  ],
};

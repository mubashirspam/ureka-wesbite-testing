// Content for projects, services and blogs (CMS collections from the original site).

export type Project = {
  slug: string;
  n: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  obj1: string;
  obj2: string;
  info: { value: string; label: string }[];
  icons: string[];
  thumbnail: string;
  body: string;
};
export type Service = {
  slug: string;
  title: string;
  wide: boolean;
  label: string;
  image: string;
  object: string;
  objectClass: string;
  frame: string;
  labelBg: string;
  labelColor: string;
  titleBg: string;
  titleColor: string;
  thumbnail: string;
  stats: { value: string; label: string }[];
  body: string;
};
export type Blog = {
  slug: string;
  bg: string;
  title: string;
  light: boolean;
  category: string;
  date: string;
  image: string;
  imageClass: string;
  clip: string;
  thumbnail: string;
  body: string;
};

export const projects: Project[] = [
  {
    slug: "e-commerce-website-development",
    n: "01",
    title: "E-commerce Website Development",
    excerpt: "Built a high-converting online store secure payment integration.",
    date: "July 23, 2026",
    image: "rectangle-161124846-6-a3a7a.webp",
    obj1: "group-57-de7b0.svg",
    obj2: "group-58-d6dce.svg",
    info: [
      {
        value: "Travelia",
        label: "Client",
      },
      {
        value: "SaaS , Finance",
        label: "Category",
      },
      {
        value: "June 21, 2025",
        label: "End Date",
      },
      {
        value: "$45,000",
        label: "Price",
      },
    ],
    icons: [
      "021-goal-c8ed2.svg",
      "022-idea-cd7b4.svg",
      "048-career-1b5cf.svg",
      "016-spaceship-c5687.svg",
    ],
    thumbnail: "rectangle-161124846-7801b.webp",
    body: '<h3>Project Overview</h3><p>A modern, conversion-focused e-commerce website designed to deliver seamless shopping experiences across every device. Built with clean UI, intuitive navigation, and high-performance development, the platform helps businesses showcase The E-commerce Website Development project was created to deliver a fast, modern, and conversion-focused online shopping experience. Designed for scalability and ease of use, the website helps customers browse products, make secure purchases, and manage orders effortlessly while giving the business a powerful platform to grow online.</p><p>This case study showcases our approach to creating a high-performing e-commerce website that combines user-centered design, seamless functionality, and modern web development., increase conversions, and grow their online presence.</p><p>‍</p><h3>Problem Statement</h3><p>The previous online shopping experience lacked clear navigation, mobile optimization, and a streamlined purchasing process. Customers faced unnecessary friction while browsing products and completing purchases, resulting in lower engagement and reduced conversions.</p><p>‍</p><h3>Project Goals</h3><ul role="list"><li>Create a modern and trustworthy online store</li><li>Improve product discovery and navigation</li><li>Optimize the shopping and checkout experience</li><li>Increase conversions and customer engagement</li><li>Build a scalable and responsive website</li></ul><p>‍</p><figure class="w-richtext-align-fullwidth w-richtext-figure-type-image"><div><img src="/images/group-1171276204-cca41.webp" alt="" loading="lazy"/></div></figure><p>‍</p><h3>Solution Approach</h3><p>We designed and developed a clean, intuitive e-commerce experience focused on usability, performance, and conversion. Every page was carefully structured to guide users from product discovery to successful checkout.</p><p>‍</p><blockquote>&quot;Working with the team was a fantastic experience from start to finish. They transformed our vision into a modern, high-performing e-commerce website that&#x27;s both visually impressive and easy to use. The shopping experience is faster, cleaner, and far more intuitive, and we&#x27;ve already seen improved customer engagement and conversions. Their attention to detail, communication, and professionalism exceeded our expectations.&quot;<br/>‍<br/><strong>— Sarah Mitchell</strong><br/>Founder &amp; CEO</blockquote><p>‍</p><h3>Conclusion</h3><p>This E-commerce Website Development case study demonstrates how thoughtful strategy, modern UI/UX, and high-quality development can transform an online store into a powerful sales platform. By prioritizing usability, speed, and performance, the website creates a seamless customer journey while supporting business growth and long-term scalability.</p>',
  },
  {
    slug: "corporate-branding-project",
    n: "02",
    title: "Corporate Branding Project",
    excerpt: "Created a complete brand identity including logo color system.",
    date: "July 23, 2026",
    image: "rectangle-161124846-5-e6a36.webp",
    obj1: "group-62-7fd28.svg",
    obj2: "group-61-036c0.svg",
    info: [
      {
        value: "Travelia",
        label: "Client",
      },
      {
        value: "SaaS , Finance",
        label: "Category",
      },
      {
        value: "June 21, 2025",
        label: "End Date",
      },
      {
        value: "$45,000",
        label: "Price",
      },
    ],
    icons: [
      "021-goal-c8ed2.svg",
      "022-idea-cd7b4.svg",
      "048-career-1b5cf.svg",
      "016-spaceship-c5687.svg",
    ],
    thumbnail: "rectangle-161124847-4fe68.webp",
    body: '<h3>Project Overview</h3><p>A modern, conversion-focused e-commerce website designed to deliver seamless shopping experiences across every device. Built with clean UI, intuitive navigation, and high-performance development, the platform helps businesses showcase The E-commerce Website Development project was created to deliver a fast, modern, and conversion-focused online shopping experience. Designed for scalability and ease of use, the website helps customers browse products, make secure purchases, and manage orders effortlessly while giving the business a powerful platform to grow online.</p><p>This case study showcases our approach to creating a high-performing e-commerce website that combines user-centered design, seamless functionality, and modern web development., increase conversions, and grow their online presence.</p><p>‍</p><h3>Problem Statement</h3><p>The previous online shopping experience lacked clear navigation, mobile optimization, and a streamlined purchasing process. Customers faced unnecessary friction while browsing products and completing purchases, resulting in lower engagement and reduced conversions.</p><p>‍</p><h3>Project Goals</h3><ul role="list"><li>Create a modern and trustworthy online store</li><li>Improve product discovery and navigation</li><li>Optimize the shopping and checkout experience</li><li>Increase conversions and customer engagement</li><li>Build a scalable and responsive website</li></ul><p>‍</p><figure class="w-richtext-align-fullwidth w-richtext-figure-type-image"><div><img src="/images/group-1171276204-cca41.webp" alt="" loading="lazy"/></div></figure><p>‍</p><h3>Solution Approach</h3><p>We designed and developed a clean, intuitive e-commerce experience focused on usability, performance, and conversion. Every page was carefully structured to guide users from product discovery to successful checkout.</p><p>‍</p><blockquote>&quot;Working with the team was a fantastic experience from start to finish. They transformed our vision into a modern, high-performing e-commerce website that&#x27;s both visually impressive and easy to use. The shopping experience is faster, cleaner, and far more intuitive, and we&#x27;ve already seen improved customer engagement and conversions. Their attention to detail, communication, and professionalism exceeded our expectations.&quot;<br/>‍<br/><strong>— Sarah Mitchell</strong><br/>Founder &amp; CEO</blockquote><p>‍</p><h3>Conclusion</h3><p>This E-commerce Website Development case study demonstrates how thoughtful strategy, modern UI/UX, and high-quality development can transform an online store into a powerful sales platform. By prioritizing usability, speed, and performance, the website creates a seamless customer journey while supporting business growth and long-term scalability.</p>',
  },
  {
    slug: "social-media-marketing-campaign",
    n: "03",
    title: "Social Media Marketing Campaign",
    excerpt: "Managed content strategy and ads across Facebook Instagram.",
    date: "July 23, 2026",
    image: "rectangle-161124846-3-a0931.webp",
    obj1: "group-64-3b939.svg",
    obj2: "group-63-fa64a.svg",
    info: [
      {
        value: "Travelia",
        label: "Client",
      },
      {
        value: "SaaS , Finance",
        label: "Category",
      },
      {
        value: "June 21, 2025",
        label: "End Date",
      },
      {
        value: "$45,000",
        label: "Price",
      },
    ],
    icons: [
      "021-goal-c8ed2.svg",
      "022-idea-cd7b4.svg",
      "048-career-1b5cf.svg",
      "016-spaceship-c5687.svg",
    ],
    thumbnail: "rectangle-161124848-a8541.webp",
    body: '<h3>Project Overview</h3><p>A modern, conversion-focused e-commerce website designed to deliver seamless shopping experiences across every device. Built with clean UI, intuitive navigation, and high-performance development, the platform helps businesses showcase The E-commerce Website Development project was created to deliver a fast, modern, and conversion-focused online shopping experience. Designed for scalability and ease of use, the website helps customers browse products, make secure purchases, and manage orders effortlessly while giving the business a powerful platform to grow online.</p><p>This case study showcases our approach to creating a high-performing e-commerce website that combines user-centered design, seamless functionality, and modern web development., increase conversions, and grow their online presence.</p><p>‍</p><h3>Problem Statement</h3><p>The previous online shopping experience lacked clear navigation, mobile optimization, and a streamlined purchasing process. Customers faced unnecessary friction while browsing products and completing purchases, resulting in lower engagement and reduced conversions.</p><p>‍</p><h3>Project Goals</h3><ul role="list"><li>Create a modern and trustworthy online store</li><li>Improve product discovery and navigation</li><li>Optimize the shopping and checkout experience</li><li>Increase conversions and customer engagement</li><li>Build a scalable and responsive website</li></ul><p>‍</p><figure class="w-richtext-align-fullwidth w-richtext-figure-type-image"><div><img src="/images/group-1171276204-cca41.webp" alt="" loading="lazy"/></div></figure><p>‍</p><h3>Solution Approach</h3><p>We designed and developed a clean, intuitive e-commerce experience focused on usability, performance, and conversion. Every page was carefully structured to guide users from product discovery to successful checkout.</p><p>‍</p><blockquote>&quot;Working with the team was a fantastic experience from start to finish. They transformed our vision into a modern, high-performing e-commerce website that&#x27;s both visually impressive and easy to use. The shopping experience is faster, cleaner, and far more intuitive, and we&#x27;ve already seen improved customer engagement and conversions. Their attention to detail, communication, and professionalism exceeded our expectations.&quot;<br/>‍<br/><strong>— Sarah Mitchell</strong><br/>Founder &amp; CEO</blockquote><p>‍</p><h3>Conclusion</h3><p>This E-commerce Website Development case study demonstrates how thoughtful strategy, modern UI/UX, and high-quality development can transform an online store into a powerful sales platform. By prioritizing usability, speed, and performance, the website creates a seamless customer journey while supporting business growth and long-term scalability.</p>',
  },
  {
    slug: "seo-optimization-campaign",
    n: "04",
    title: "SEO Optimization Campaign",
    excerpt: "Improved search rankings and organic traffic business.",
    date: "July 23, 2026",
    image: "rectangle-161124846-4-0e77d.webp",
    obj1: "group-66-25bfa.svg",
    obj2: "group-65-18d6b.svg",
    info: [
      {
        value: "Travelia",
        label: "Client",
      },
      {
        value: "SaaS , Finance",
        label: "Category",
      },
      {
        value: "June 21, 2025",
        label: "End Date",
      },
      {
        value: "$45,000",
        label: "Price",
      },
    ],
    icons: [
      "021-goal-c8ed2.svg",
      "022-idea-cd7b4.svg",
      "048-career-1b5cf.svg",
      "016-spaceship-c5687.svg",
    ],
    thumbnail: "rectangle-161124849-d283b.webp",
    body: '<h3>Project Overview</h3><p>A modern, conversion-focused e-commerce website designed to deliver seamless shopping experiences across every device. Built with clean UI, intuitive navigation, and high-performance development, the platform helps businesses showcase The E-commerce Website Development project was created to deliver a fast, modern, and conversion-focused online shopping experience. Designed for scalability and ease of use, the website helps customers browse products, make secure purchases, and manage orders effortlessly while giving the business a powerful platform to grow online.</p><p>This case study showcases our approach to creating a high-performing e-commerce website that combines user-centered design, seamless functionality, and modern web development., increase conversions, and grow their online presence.</p><p>‍</p><h3>Problem Statement</h3><p>The previous online shopping experience lacked clear navigation, mobile optimization, and a streamlined purchasing process. Customers faced unnecessary friction while browsing products and completing purchases, resulting in lower engagement and reduced conversions.</p><p>‍</p><h3>Project Goals</h3><ul role="list"><li>Create a modern and trustworthy online store</li><li>Improve product discovery and navigation</li><li>Optimize the shopping and checkout experience</li><li>Increase conversions and customer engagement</li><li>Build a scalable and responsive website</li></ul><p>‍</p><figure class="w-richtext-align-fullwidth w-richtext-figure-type-image"><div><img src="/images/group-1171276204-cca41.webp" alt="" loading="lazy"/></div></figure><p>‍</p><h3>Solution Approach</h3><p>We designed and developed a clean, intuitive e-commerce experience focused on usability, performance, and conversion. Every page was carefully structured to guide users from product discovery to successful checkout.</p><p>‍</p><blockquote>&quot;Working with the team was a fantastic experience from start to finish. They transformed our vision into a modern, high-performing e-commerce website that&#x27;s both visually impressive and easy to use. The shopping experience is faster, cleaner, and far more intuitive, and we&#x27;ve already seen improved customer engagement and conversions. Their attention to detail, communication, and professionalism exceeded our expectations.&quot;<br/>‍<br/><strong>— Sarah Mitchell</strong><br/>Founder &amp; CEO</blockquote><p>‍</p><h3>Conclusion</h3><p>This E-commerce Website Development case study demonstrates how thoughtful strategy, modern UI/UX, and high-quality development can transform an online store into a powerful sales platform. By prioritizing usability, speed, and performance, the website creates a seamless customer journey while supporting business growth and long-term scalability.</p>',
  },
];

export const services: Service[] = [
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    wide: false,
    label: "Promotion",
    image: "group-137-28823.webp",
    object: "group-69-f1c4c.svg",
    objectClass: "_01",
    frame: "#3375a0",
    labelBg: "#ea1d12",
    labelColor: "white",
    titleBg: "#3375a0",
    titleColor: "white",
    thumbnail: "group-90-07a15.webp",
    stats: [
      {
        value: "95%",
        label: "Client Satisfaction",
      },
      {
        value: "38%",
        label: "Conversion Growth",
      },
      {
        value: "88+",
        label: "Project Complete",
      },
      {
        value: "3X",
        label: "Faster time-to-launch",
      },
    ],
    body: '<h3>Project Overview</h3><p>Social media is more than just posting content—it&#x27;s about building meaningful connections, increasing brand visibility, and driving measurable business growth. Our Social Media Marketing service combines strategic planning, creative storytelling, audience insights, and performance analytics to help your business stand out in a competitive digital landscape.</p><p>Whether you&#x27;re launching a new brand, growing an existing business, or scaling your online presence, we create customized marketing strategies that attract the right audience, strengthen customer relationships, and turn engagement into real business results. Every campaign is tailored to your goals, ensuring consistent brand communication and long-term growth across all major social platforms.</p><p>‍</p><h3>Platforms &amp; Marketing Tools</h3><p>Build a stronger online presence with strategic social media marketing designed to increase brand awareness, engage your audience, and drive measurable business growth. We create data-driven campaigns, compelling content, and performance-focused strategies that help your brand stand out across every major platform.</p><p>‍</p><h3>What&#x27;s Included</h3><ul role="list"><li>Social Media Strategy</li><li>Content Planning &amp; Calendar</li><li>Post &amp; Carousel Design</li><li>Reels &amp; Short Video Creative</li><li>Copywriting &amp; Hashtag Research</li><li>Community Management</li><li>Paid Social Media Campaigns</li><li>Audience Targeting</li><li>Performance Tracking</li><li>Monthly Analytics Reports</li></ul><p>‍</p><h3>Our Process</h3><p>Build a stronger online presence with strategic social media marketing designed to increase brand awareness, engage your audience, and drive measurable business growth. We create data-driven campaigns, compelling content, and performance-focused strategies that help your brand stand out across every major platform.</p><p>‍</p><h4>01. Discovery &amp; Research</h4><p>We learn about your business, audience, competitors, and marketing goals to build a strategy tailored to your brand.</p><p>‍</p><h4>02. Strategy &amp; Content Planning</h4><p>We learn about your business, audience, competitors, and marketing goals to build a strategy tailored to your brand.</p><p>‍</p><h3>03. Creative Production</h3><p>Our team designs engaging visuals, writes compelling copy, and produces content optimized for each platform.</p><p>‍</p><h4>04. Campaign Launch</h4><p>Content is published and advertising campaigns are launched with precise audience targeting for maximum reach.</p><p>‍</p><h5>05. Optimization &amp; Reporting</h5><p>We continuously monitor performance, optimize campaigns, and provide detailed reports with actionable insights.</p><p>‍</p><h3>Client Success Approach</h3><p>Your success is our priority. We work as an extension of your team, combining creativity with data-driven marketing to build stronger customer relationships, increase engagement, and generate meaningful business results.</p>',
  },
  {
    slug: "web-design-development",
    title: "Web Design & Development",
    wide: false,
    label: "Solutions",
    image: "group-31-c2601.webp",
    object: "group-70-391b0.svg",
    objectClass: "_03",
    frame: "#e2662e",
    labelBg: "#92d8a0",
    labelColor: "#327350",
    titleBg: "#e2662e",
    titleColor: "white",
    thumbnail: "group-89-c12e4.webp",
    stats: [
      {
        value: "100%",
        label: "Client Satisfaction",
      },
      {
        value: "36%",
        label: "Conversion Growth",
      },
      {
        value: "69+",
        label: "Project Complete",
      },
      {
        value: "3X",
        label: "Faster time-to-launch",
      },
    ],
    body: '<h3>Project Overview</h3><p>Social media is more than just posting content—it&#x27;s about building meaningful connections, increasing brand visibility, and driving measurable business growth. Our Social Media Marketing service combines strategic planning, creative storytelling, audience insights, and performance analytics to help your business stand out in a competitive digital landscape.</p><p>Whether you&#x27;re launching a new brand, growing an existing business, or scaling your online presence, we create customized marketing strategies that attract the right audience, strengthen customer relationships, and turn engagement into real business results. Every campaign is tailored to your goals, ensuring consistent brand communication and long-term growth across all major social platforms.</p><p>‍</p><h3>Platforms &amp; Marketing Tools</h3><p>Build a stronger online presence with strategic social media marketing designed to increase brand awareness, engage your audience, and drive measurable business growth. We create data-driven campaigns, compelling content, and performance-focused strategies that help your brand stand out across every major platform.</p><p>‍</p><h3>What&#x27;s Included</h3><ul role="list"><li>Social Media Strategy</li><li>Content Planning &amp; Calendar</li><li>Post &amp; Carousel Design</li><li>Reels &amp; Short Video Creative</li><li>Copywriting &amp; Hashtag Research</li><li>Community Management</li><li>Paid Social Media Campaigns</li><li>Audience Targeting</li><li>Performance Tracking</li><li>Monthly Analytics Reports</li></ul><p>‍</p><h3>Our Process</h3><p>Build a stronger online presence with strategic social media marketing designed to increase brand awareness, engage your audience, and drive measurable business growth. We create data-driven campaigns, compelling content, and performance-focused strategies that help your brand stand out across every major platform.</p><p>‍</p><h4>01. Discovery &amp; Research</h4><p>We learn about your business, audience, competitors, and marketing goals to build a strategy tailored to your brand.</p><p>‍</p><h4>02. Strategy &amp; Content Planning</h4><p>We learn about your business, audience, competitors, and marketing goals to build a strategy tailored to your brand.</p><p>‍</p><h3>03. Creative Production</h3><p>Our team designs engaging visuals, writes compelling copy, and produces content optimized for each platform.</p><p>‍</p><h4>04. Campaign Launch</h4><p>Content is published and advertising campaigns are launched with precise audience targeting for maximum reach.</p><p>‍</p><h5>05. Optimization &amp; Reporting</h5><p>We continuously monitor performance, optimize campaigns, and provide detailed reports with actionable insights.</p><p>‍</p><h3>Client Success Approach</h3><p>Your success is our priority. We work as an extension of your team, combining creativity with data-driven marketing to build stronger customer relationships, increase engagement, and generate meaningful business results.</p>',
  },
  {
    slug: "content-marketing",
    title: "Content Marketing",
    wide: false,
    label: "Engagement",
    image: "group-42-f965a.webp",
    object: "group-70-391b0.svg",
    objectClass: "_04",
    frame: "#f2c14e",
    labelBg: "#e2662e",
    labelColor: "#92d8a0",
    titleBg: "#f2c14e",
    titleColor: "#2a2a2a",
    thumbnail: "group-42-e393f.webp",
    stats: [
      {
        value: "90%",
        label: "Client Satisfaction",
      },
      {
        value: "42%",
        label: "Conversion Growth",
      },
      {
        value: "65+",
        label: "Project Complete",
      },
      {
        value: "3.5X",
        label: "Faster time-to-launch",
      },
    ],
    body: '<h3>Project Overview</h3><p>Social media is more than just posting content—it&#x27;s about building meaningful connections, increasing brand visibility, and driving measurable business growth. Our Social Media Marketing service combines strategic planning, creative storytelling, audience insights, and performance analytics to help your business stand out in a competitive digital landscape.</p><p>Whether you&#x27;re launching a new brand, growing an existing business, or scaling your online presence, we create customized marketing strategies that attract the right audience, strengthen customer relationships, and turn engagement into real business results. Every campaign is tailored to your goals, ensuring consistent brand communication and long-term growth across all major social platforms.</p><p>‍</p><h3>Platforms &amp; Marketing Tools</h3><p>Build a stronger online presence with strategic social media marketing designed to increase brand awareness, engage your audience, and drive measurable business growth. We create data-driven campaigns, compelling content, and performance-focused strategies that help your brand stand out across every major platform.</p><p>‍</p><h3>What&#x27;s Included</h3><ul role="list"><li>Social Media Strategy</li><li>Content Planning &amp; Calendar</li><li>Post &amp; Carousel Design</li><li>Reels &amp; Short Video Creative</li><li>Copywriting &amp; Hashtag Research</li><li>Community Management</li><li>Paid Social Media Campaigns</li><li>Audience Targeting</li><li>Performance Tracking</li><li>Monthly Analytics Reports</li></ul><p>‍</p><h3>Our Process</h3><p>Build a stronger online presence with strategic social media marketing designed to increase brand awareness, engage your audience, and drive measurable business growth. We create data-driven campaigns, compelling content, and performance-focused strategies that help your brand stand out across every major platform.</p><p>‍</p><h4>01. Discovery &amp; Research</h4><p>We learn about your business, audience, competitors, and marketing goals to build a strategy tailored to your brand.</p><p>‍</p><h4>02. Strategy &amp; Content Planning</h4><p>We learn about your business, audience, competitors, and marketing goals to build a strategy tailored to your brand.</p><p>‍</p><h3>03. Creative Production</h3><p>Our team designs engaging visuals, writes compelling copy, and produces content optimized for each platform.</p><p>‍</p><h4>04. Campaign Launch</h4><p>Content is published and advertising campaigns are launched with precise audience targeting for maximum reach.</p><p>‍</p><h5>05. Optimization &amp; Reporting</h5><p>We continuously monitor performance, optimize campaigns, and provide detailed reports with actionable insights.</p><p>‍</p><h3>Client Success Approach</h3><p>Your success is our priority. We work as an extension of your team, combining creativity with data-driven marketing to build stronger customer relationships, increase engagement, and generate meaningful business results.</p>',
  },
  {
    slug: "branding-identity-design",
    title: "Branding & Identity Design",
    wide: true,
    label: "Engagement",
    image: "group-44-1-1-278a6.webp",
    object: "group-73-897b2.svg",
    objectClass: "_02",
    frame: "#327350",
    labelBg: "#3375a0",
    labelColor: "white",
    titleBg: "#327350",
    titleColor: "white",
    thumbnail: "group-44-1-18e582.webp",
    stats: [
      {
        value: "95%",
        label: "Client Satisfaction",
      },
      {
        value: "49%",
        label: "Conversion Growth",
      },
      {
        value: "78+",
        label: "Project Complete",
      },
      {
        value: "3.5X",
        label: "Faster time-to-launch",
      },
    ],
    body: '<h3>Project Overview</h3><p>Social media is more than just posting content—it&#x27;s about building meaningful connections, increasing brand visibility, and driving measurable business growth. Our Social Media Marketing service combines strategic planning, creative storytelling, audience insights, and performance analytics to help your business stand out in a competitive digital landscape.</p><p>Whether you&#x27;re launching a new brand, growing an existing business, or scaling your online presence, we create customized marketing strategies that attract the right audience, strengthen customer relationships, and turn engagement into real business results. Every campaign is tailored to your goals, ensuring consistent brand communication and long-term growth across all major social platforms.</p><p>‍</p><h3>Platforms &amp; Marketing Tools</h3><p>Build a stronger online presence with strategic social media marketing designed to increase brand awareness, engage your audience, and drive measurable business growth. We create data-driven campaigns, compelling content, and performance-focused strategies that help your brand stand out across every major platform.</p><p>‍</p><h3>What&#x27;s Included</h3><ul role="list"><li>Social Media Strategy</li><li>Content Planning &amp; Calendar</li><li>Post &amp; Carousel Design</li><li>Reels &amp; Short Video Creative</li><li>Copywriting &amp; Hashtag Research</li><li>Community Management</li><li>Paid Social Media Campaigns</li><li>Audience Targeting</li><li>Performance Tracking</li><li>Monthly Analytics Reports</li></ul><p>‍</p><h3>Our Process</h3><p>Build a stronger online presence with strategic social media marketing designed to increase brand awareness, engage your audience, and drive measurable business growth. We create data-driven campaigns, compelling content, and performance-focused strategies that help your brand stand out across every major platform.</p><p>‍</p><h4>01. Discovery &amp; Research</h4><p>We learn about your business, audience, competitors, and marketing goals to build a strategy tailored to your brand.</p><p>‍</p><h4>02. Strategy &amp; Content Planning</h4><p>We learn about your business, audience, competitors, and marketing goals to build a strategy tailored to your brand.</p><p>‍</p><h3>03. Creative Production</h3><p>Our team designs engaging visuals, writes compelling copy, and produces content optimized for each platform.</p><p>‍</p><h4>04. Campaign Launch</h4><p>Content is published and advertising campaigns are launched with precise audience targeting for maximum reach.</p><p>‍</p><h5>05. Optimization &amp; Reporting</h5><p>We continuously monitor performance, optimize campaigns, and provide detailed reports with actionable insights.</p><p>‍</p><h3>Client Success Approach</h3><p>Your success is our priority. We work as an extension of your team, combining creativity with data-driven marketing to build stronger customer relationships, increase engagement, and generate meaningful business results.</p>',
  },
  {
    slug: "digital-agency-design",
    title: "Digital Agency Design",
    wide: true,
    label: "Professional",
    image: "frame-38-3-53d96.webp",
    object: "group-72-3f9dd.svg",
    objectClass: "_05",
    frame: "#ea1d12",
    labelBg: "#3375a0",
    labelColor: "white",
    titleBg: "#ea1d12",
    titleColor: "white",
    thumbnail: "group-88-5301d.webp",
    stats: [
      {
        value: "96%",
        label: "Client Satisfaction",
      },
      {
        value: "66%",
        label: "Conversion Growth",
      },
      {
        value: "87+",
        label: "Project Complete",
      },
      {
        value: "3X",
        label: "Faster time-to-launch",
      },
    ],
    body: '<h3>Project Overview</h3><p>Social media is more than just posting content—it&#x27;s about building meaningful connections, increasing brand visibility, and driving measurable business growth. Our Social Media Marketing service combines strategic planning, creative storytelling, audience insights, and performance analytics to help your business stand out in a competitive digital landscape.</p><p>Whether you&#x27;re launching a new brand, growing an existing business, or scaling your online presence, we create customized marketing strategies that attract the right audience, strengthen customer relationships, and turn engagement into real business results. Every campaign is tailored to your goals, ensuring consistent brand communication and long-term growth across all major social platforms.</p><p>‍</p><h3>Platforms &amp; Marketing Tools</h3><p>Build a stronger online presence with strategic social media marketing designed to increase brand awareness, engage your audience, and drive measurable business growth. We create data-driven campaigns, compelling content, and performance-focused strategies that help your brand stand out across every major platform.</p><p>‍</p><h3>What&#x27;s Included</h3><ul role="list"><li>Social Media Strategy</li><li>Content Planning &amp; Calendar</li><li>Post &amp; Carousel Design</li><li>Reels &amp; Short Video Creative</li><li>Copywriting &amp; Hashtag Research</li><li>Community Management</li><li>Paid Social Media Campaigns</li><li>Audience Targeting</li><li>Performance Tracking</li><li>Monthly Analytics Reports</li></ul><p>‍</p><h3>Our Process</h3><p>Build a stronger online presence with strategic social media marketing designed to increase brand awareness, engage your audience, and drive measurable business growth. We create data-driven campaigns, compelling content, and performance-focused strategies that help your brand stand out across every major platform.</p><p>‍</p><h4>01. Discovery &amp; Research</h4><p>We learn about your business, audience, competitors, and marketing goals to build a strategy tailored to your brand.</p><p>‍</p><h4>02. Strategy &amp; Content Planning</h4><p>We learn about your business, audience, competitors, and marketing goals to build a strategy tailored to your brand.</p><p>‍</p><h3>03. Creative Production</h3><p>Our team designs engaging visuals, writes compelling copy, and produces content optimized for each platform.</p><p>‍</p><h4>04. Campaign Launch</h4><p>Content is published and advertising campaigns are launched with precise audience targeting for maximum reach.</p><p>‍</p><h5>05. Optimization &amp; Reporting</h5><p>We continuously monitor performance, optimize campaigns, and provide detailed reports with actionable insights.</p><p>‍</p><h3>Client Success Approach</h3><p>Your success is our priority. We work as an extension of your team, combining creativity with data-driven marketing to build stronger customer relationships, increase engagement, and generate meaningful business results.</p>',
  },
  {
    slug: "motion-graphics",
    title: "Motion Graphics",
    wide: false,
    label: "Solutions",
    image: "group-41-1-f87eb3.webp",
    object: "group-74-af6ca4.svg",
    objectClass: "_05",
    frame: "#e8a898",
    labelBg: "#f2c14e",
    labelColor: "#2a2a2a",
    titleBg: "#e8a898",
    titleColor: "white",
    thumbnail: "group-91-b0a80.webp",
    stats: [
      {
        value: "95%",
        label: "Client Satisfaction",
      },
      {
        value: "69%",
        label: "Conversion Growth",
      },
      {
        value: "88+",
        label: "Project Complete",
      },
      {
        value: "3X",
        label: "Faster time-to-launch",
      },
    ],
    body: '<h3>Project Overview</h3><p>Social media is more than just posting content—it&#x27;s about building meaningful connections, increasing brand visibility, and driving measurable business growth. Our Social Media Marketing service combines strategic planning, creative storytelling, audience insights, and performance analytics to help your business stand out in a competitive digital landscape.</p><p>Whether you&#x27;re launching a new brand, growing an existing business, or scaling your online presence, we create customized marketing strategies that attract the right audience, strengthen customer relationships, and turn engagement into real business results. Every campaign is tailored to your goals, ensuring consistent brand communication and long-term growth across all major social platforms.</p><p>‍</p><h3>Platforms &amp; Marketing Tools</h3><p>Build a stronger online presence with strategic social media marketing designed to increase brand awareness, engage your audience, and drive measurable business growth. We create data-driven campaigns, compelling content, and performance-focused strategies that help your brand stand out across every major platform.</p><p>‍</p><h3>What&#x27;s Included</h3><ul role="list"><li>Social Media Strategy</li><li>Content Planning &amp; Calendar</li><li>Post &amp; Carousel Design</li><li>Reels &amp; Short Video Creative</li><li>Copywriting &amp; Hashtag Research</li><li>Community Management</li><li>Paid Social Media Campaigns</li><li>Audience Targeting</li><li>Performance Tracking</li><li>Monthly Analytics Reports</li></ul><p>‍</p><h3>Our Process</h3><p>Build a stronger online presence with strategic social media marketing designed to increase brand awareness, engage your audience, and drive measurable business growth. We create data-driven campaigns, compelling content, and performance-focused strategies that help your brand stand out across every major platform.</p><p>‍</p><h4>01. Discovery &amp; Research</h4><p>We learn about your business, audience, competitors, and marketing goals to build a strategy tailored to your brand.</p><p>‍</p><h4>02. Strategy &amp; Content Planning</h4><p>We learn about your business, audience, competitors, and marketing goals to build a strategy tailored to your brand.</p><p>‍</p><h3>03. Creative Production</h3><p>Our team designs engaging visuals, writes compelling copy, and produces content optimized for each platform.</p><p>‍</p><h4>04. Campaign Launch</h4><p>Content is published and advertising campaigns are launched with precise audience targeting for maximum reach.</p><p>‍</p><h5>05. Optimization &amp; Reporting</h5><p>We continuously monitor performance, optimize campaigns, and provide detailed reports with actionable insights.</p><p>‍</p><h3>Client Success Approach</h3><p>Your success is our priority. We work as an extension of your team, combining creativity with data-driven marketing to build stronger customer relationships, increase engagement, and generate meaningful business results.</p>',
  },
];

export const blogs: Blog[] = [
  {
    slug: "better-ux-better-results",
    bg: "#f2c14e",
    title: "Better UX, Better Results",
    light: false,
    category: "Branding",
    date: "July 25, 2026",
    image: "brooke-cagle-lccfi-26dia-unsplash-1-43041.webp",
    imageClass: "",
    clip: "clip-blog-1",
    thumbnail: "brooke-cagle-lccfi-26dia-unsplash-1-43041.webp",
    body: '<h3>Introduction</h3><p>Great user experience isn&#x27;t just about beautiful interfaces—it&#x27;s about creating meaningful interactions that help users achieve their goals effortlessly. As digital expectations continue to evolve, businesses that invest in intuitive, user-centered experiences consistently outperform those that don&#x27;t.</p><p>From first impressions to final conversions, every interaction shapes how users perceive your brand. A thoughtful UX strategy improves usability, builds trust, increases engagement, and ultimately drives measurable business results.</p><p>‍</p><h3>Why User Experience Matters</h3><p>Users expect digital products to be fast, intuitive, and easy to navigate. If a website or application is confusing, slow, or difficult to use, visitors are likely to leave before completing their journey.</p><p>‍</p><h4>A well-designed user experience helps businesses:</h4><ul role="list"><li>Increase customer satisfaction</li><li>Improve conversion rates</li><li>Reduce bounce rates</li><li>Build long-term customer loyalty</li><li>Strengthen brand credibility</li><li>Create memorable digital experiences</li></ul><p>Investing in UX means investing in happier customers and stronger business performance.</p><p>‍</p><h3>Better UX Creates Better Results</h3><p>Exceptional user experience directly impacts business growth. Companies that prioritize usability consistently achieve stronger engagement, higher customer retention, and increased conversions.With a strategic combination of research, thoughtful design, continuous optimization, and performance-focused development, businesses can build digital products that users genuinely enjoy using.</p><p>Better experiences create happier customers, stronger brands, and measurable results.</p><p>‍</p><h3>Final Thoughts</h3><p>UX is no longer optional—it&#x27;s a competitive advantage. Every interaction, every click, and every screen influences how users feel about your business.</p><p>Whether you&#x27;re designing a new product or improving an existing one, investing in user experience is one of the smartest decisions you can make. Focus on solving real problems, simplifying complex journeys, and delivering value at every touchpoint.</p><p>Because when users have a better experience, your business achieves better results.</p>',
  },
  {
    slug: "how-we-design-websites",
    bg: "#e2662e",
    title: "How We Design Websites",
    light: true,
    category: "Strategy",
    date: "July 25, 2026",
    image: "campaign-creators-gmsnxqiljp4-unsplash-1-6c448.webp",
    imageClass: "_02",
    clip: "clip-blog-2",
    thumbnail: "campaign-creators-gmsnxqiljp4-unsplash-1-6c448.webp",
    body: '<h3>Introduction</h3><p>Great user experience isn&#x27;t just about beautiful interfaces—it&#x27;s about creating meaningful interactions that help users achieve their goals effortlessly. As digital expectations continue to evolve, businesses that invest in intuitive, user-centered experiences consistently outperform those that don&#x27;t.</p><p>From first impressions to final conversions, every interaction shapes how users perceive your brand. A thoughtful UX strategy improves usability, builds trust, increases engagement, and ultimately drives measurable business results.</p><p>‍</p><h3>Why User Experience Matters</h3><p>Users expect digital products to be fast, intuitive, and easy to navigate. If a website or application is confusing, slow, or difficult to use, visitors are likely to leave before completing their journey.</p><p>‍</p><h4>A well-designed user experience helps businesses:</h4><ul role="list"><li>Increase customer satisfaction</li><li>Improve conversion rates</li><li>Reduce bounce rates</li><li>Build long-term customer loyalty</li><li>Strengthen brand credibility</li><li>Create memorable digital experiences</li></ul><p>Investing in UX means investing in happier customers and stronger business performance.</p><p>‍</p><h3>Better UX Creates Better Results</h3><p>Exceptional user experience directly impacts business growth. Companies that prioritize usability consistently achieve stronger engagement, higher customer retention, and increased conversions.With a strategic combination of research, thoughtful design, continuous optimization, and performance-focused development, businesses can build digital products that users genuinely enjoy using.</p><p>Better experiences create happier customers, stronger brands, and measurable results.</p><p>‍</p><h3>Final Thoughts</h3><p>UX is no longer optional—it&#x27;s a competitive advantage. Every interaction, every click, and every screen influences how users feel about your business.</p><p>Whether you&#x27;re designing a new product or improving an existing one, investing in user experience is one of the smartest decisions you can make. Focus on solving real problems, simplifying complex journeys, and delivering value at every touchpoint.</p><p>Because when users have a better experience, your business achieves better results.</p>',
  },
  {
    slug: "modern-website-essentials",
    bg: "#327350",
    title: "Modern Website Essentials",
    light: true,
    category: "Creative",
    date: "July 25, 2026",
    image: "medium-shot-colleagues-working-1-8d8b1.webp",
    imageClass: "_03",
    clip: "clip-blog-3",
    thumbnail: "medium-shot-colleagues-working-1-8d8b1.webp",
    body: '<h3>Introduction</h3><p>Great user experience isn&#x27;t just about beautiful interfaces—it&#x27;s about creating meaningful interactions that help users achieve their goals effortlessly. As digital expectations continue to evolve, businesses that invest in intuitive, user-centered experiences consistently outperform those that don&#x27;t.</p><p>From first impressions to final conversions, every interaction shapes how users perceive your brand. A thoughtful UX strategy improves usability, builds trust, increases engagement, and ultimately drives measurable business results.</p><p>‍</p><h3>Why User Experience Matters</h3><p>Users expect digital products to be fast, intuitive, and easy to navigate. If a website or application is confusing, slow, or difficult to use, visitors are likely to leave before completing their journey.</p><p>‍</p><h4>A well-designed user experience helps businesses:</h4><ul role="list"><li>Increase customer satisfaction</li><li>Improve conversion rates</li><li>Reduce bounce rates</li><li>Build long-term customer loyalty</li><li>Strengthen brand credibility</li><li>Create memorable digital experiences</li></ul><p>Investing in UX means investing in happier customers and stronger business performance.</p><p>‍</p><h3>Better UX Creates Better Results</h3><p>Exceptional user experience directly impacts business growth. Companies that prioritize usability consistently achieve stronger engagement, higher customer retention, and increased conversions.With a strategic combination of research, thoughtful design, continuous optimization, and performance-focused development, businesses can build digital products that users genuinely enjoy using.</p><p>Better experiences create happier customers, stronger brands, and measurable results.</p><p>‍</p><h3>Final Thoughts</h3><p>UX is no longer optional—it&#x27;s a competitive advantage. Every interaction, every click, and every screen influences how users feel about your business.</p><p>Whether you&#x27;re designing a new product or improving an existing one, investing in user experience is one of the smartest decisions you can make. Focus on solving real problems, simplifying complex journeys, and delivering value at every touchpoint.</p><p>Because when users have a better experience, your business achieves better results.</p>',
  },
  {
    slug: "why-great-branding-wins",
    bg: "#92d8a0",
    title: "Why Great  Branding Wins",
    light: false,
    category: "Marketing",
    date: "July 25, 2026",
    image: "foto-sushi-6anudmpilw4-unsplash-1-38333.webp",
    imageClass: "",
    clip: "clip-blog-4",
    thumbnail: "foto-sushi-6anudmpilw4-unsplash-1-38333.webp",
    body: '<h3>Introduction</h3><p>Great user experience isn&#x27;t just about beautiful interfaces—it&#x27;s about creating meaningful interactions that help users achieve their goals effortlessly. As digital expectations continue to evolve, businesses that invest in intuitive, user-centered experiences consistently outperform those that don&#x27;t.</p><p>From first impressions to final conversions, every interaction shapes how users perceive your brand. A thoughtful UX strategy improves usability, builds trust, increases engagement, and ultimately drives measurable business results.</p><p>‍</p><h3>Why User Experience Matters</h3><p>Users expect digital products to be fast, intuitive, and easy to navigate. If a website or application is confusing, slow, or difficult to use, visitors are likely to leave before completing their journey.</p><p>‍</p><h4>A well-designed user experience helps businesses:</h4><ul role="list"><li>Increase customer satisfaction</li><li>Improve conversion rates</li><li>Reduce bounce rates</li><li>Build long-term customer loyalty</li><li>Strengthen brand credibility</li><li>Create memorable digital experiences</li></ul><p>Investing in UX means investing in happier customers and stronger business performance.</p><p>‍</p><h3>Better UX Creates Better Results</h3><p>Exceptional user experience directly impacts business growth. Companies that prioritize usability consistently achieve stronger engagement, higher customer retention, and increased conversions.With a strategic combination of research, thoughtful design, continuous optimization, and performance-focused development, businesses can build digital products that users genuinely enjoy using.</p><p>Better experiences create happier customers, stronger brands, and measurable results.</p><p>‍</p><h3>Final Thoughts</h3><p>UX is no longer optional—it&#x27;s a competitive advantage. Every interaction, every click, and every screen influences how users feel about your business.</p><p>Whether you&#x27;re designing a new product or improving an existing one, investing in user experience is one of the smartest decisions you can make. Focus on solving real problems, simplifying complex journeys, and delivering value at every touchpoint.</p><p>Because when users have a better experience, your business achieves better results.</p>',
  },
  {
    slug: "future-of-digital-design",
    bg: "#e8a898",
    title: "Future of  Digital Design",
    light: false,
    category: "Digital",
    date: "July 25, 2026",
    image: "pexels-alexander-suhorucov-6457544-1-fc083.webp",
    imageClass: "",
    clip: "clip-blog-5",
    thumbnail: "pexels-alexander-suhorucov-6457544-1-fc083.webp",
    body: '<h3>Introduction</h3><p>Great user experience isn&#x27;t just about beautiful interfaces—it&#x27;s about creating meaningful interactions that help users achieve their goals effortlessly. As digital expectations continue to evolve, businesses that invest in intuitive, user-centered experiences consistently outperform those that don&#x27;t.</p><p>From first impressions to final conversions, every interaction shapes how users perceive your brand. A thoughtful UX strategy improves usability, builds trust, increases engagement, and ultimately drives measurable business results.</p><p>‍</p><h3>Why User Experience Matters</h3><p>Users expect digital products to be fast, intuitive, and easy to navigate. If a website or application is confusing, slow, or difficult to use, visitors are likely to leave before completing their journey.</p><p>‍</p><h4>A well-designed user experience helps businesses:</h4><ul role="list"><li>Increase customer satisfaction</li><li>Improve conversion rates</li><li>Reduce bounce rates</li><li>Build long-term customer loyalty</li><li>Strengthen brand credibility</li><li>Create memorable digital experiences</li></ul><p>Investing in UX means investing in happier customers and stronger business performance.</p><p>‍</p><h3>Better UX Creates Better Results</h3><p>Exceptional user experience directly impacts business growth. Companies that prioritize usability consistently achieve stronger engagement, higher customer retention, and increased conversions.With a strategic combination of research, thoughtful design, continuous optimization, and performance-focused development, businesses can build digital products that users genuinely enjoy using.</p><p>Better experiences create happier customers, stronger brands, and measurable results.</p><p>‍</p><h3>Final Thoughts</h3><p>UX is no longer optional—it&#x27;s a competitive advantage. Every interaction, every click, and every screen influences how users feel about your business.</p><p>Whether you&#x27;re designing a new product or improving an existing one, investing in user experience is one of the smartest decisions you can make. Focus on solving real problems, simplifying complex journeys, and delivering value at every touchpoint.</p><p>Because when users have a better experience, your business achieves better results.</p>',
  },
  {
    slug: "faster-websites-matter",
    bg: "#6ca0e0",
    title: "Faster Websites Matter",
    light: true,
    category: "Consulting",
    date: "July 25, 2026",
    image: "rectangle-161124964-1-81811f.webp",
    imageClass: "",
    clip: "clip-blog-6",
    thumbnail: "rectangle-161124964-1-81811f.webp",
    body: '<h3>Introduction</h3><p>Great user experience isn&#x27;t just about beautiful interfaces—it&#x27;s about creating meaningful interactions that help users achieve their goals effortlessly. As digital expectations continue to evolve, businesses that invest in intuitive, user-centered experiences consistently outperform those that don&#x27;t.</p><p>From first impressions to final conversions, every interaction shapes how users perceive your brand. A thoughtful UX strategy improves usability, builds trust, increases engagement, and ultimately drives measurable business results.</p><p>‍</p><h3>Why User Experience Matters</h3><p>Users expect digital products to be fast, intuitive, and easy to navigate. If a website or application is confusing, slow, or difficult to use, visitors are likely to leave before completing their journey.</p><p>‍</p><h4>A well-designed user experience helps businesses:</h4><ul role="list"><li>Increase customer satisfaction</li><li>Improve conversion rates</li><li>Reduce bounce rates</li><li>Build long-term customer loyalty</li><li>Strengthen brand credibility</li><li>Create memorable digital experiences</li></ul><p>Investing in UX means investing in happier customers and stronger business performance.</p><p>‍</p><h3>Better UX Creates Better Results</h3><p>Exceptional user experience directly impacts business growth. Companies that prioritize usability consistently achieve stronger engagement, higher customer retention, and increased conversions.With a strategic combination of research, thoughtful design, continuous optimization, and performance-focused development, businesses can build digital products that users genuinely enjoy using.</p><p>Better experiences create happier customers, stronger brands, and measurable results.</p><p>‍</p><h3>Final Thoughts</h3><p>UX is no longer optional—it&#x27;s a competitive advantage. Every interaction, every click, and every screen influences how users feel about your business.</p><p>Whether you&#x27;re designing a new product or improving an existing one, investing in user experience is one of the smartest decisions you can make. Focus on solving real problems, simplifying complex journeys, and delivering value at every touchpoint.</p><p>Because when users have a better experience, your business achieves better results.</p>',
  },
];

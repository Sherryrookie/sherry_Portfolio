import {
  AcademicCapIcon,
  ArrowDownTrayIcon,
  MapIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

// import GithubIcon from '../components/Icon/GithubIcon';
// import InstagramIcon from '../components/Icon/InstagramIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import heroImage from '../images/background.jpg';
import porfoliopsyche from '../images/portfolio/psyche/App_Feature.png';
import porfolionetflix from '../images/portfolio/Netflix/Netflix.png'
import porfolioapple from '../images/portfolio/Apple/portfolio_Apple.png'
import porfoliodelmonte from '../images/portfolio/DelMonte/portfolio_delmonte.jpg';
import porfoliosmm from '../images/portfolio/smm/portfolio_smm.jpg';
import porfoliorealworld from '../images/portfolio/realworld/portfolio_realworld.jpg';
// import porfolioPBL_3 from '../images/portfolio/pbl/portfolio_PBL.png';
import porfolioamtrak from '../images/portfolio/amtrak/portfolio_amtrak.jpg';
import porfoliosabd from '../images/portfolio/ABDarchitects/portfolio_abd.jpg';
// import porfoliotriceratops from '../images/portfolio/triceratops/portfolio_triceratops.jpg';
import profilepic from '../images/profile_picture.jpg';
import {
  About,
  Hero,
  HomepageMeta,
  PortfolioItem,
  SkillGroup,
  Social,
  TimelineItem,
} from './dataDef';

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: 'Sherry Hsu — Marketing Analytics & Product Marketing',
  description: 'Selected work in market intelligence, pricing, customer segmentation, and product positioning.',
};

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Experience: 'experience',
  Contact: 'contact',
  Portfolio: 'portfolio',
  Resume: 'resume',
  Skills: 'skills',
  Stats: 'stats',
  None: "none"
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
  name: 'Sherry Hsu',
  description: (
    <p className="text-base leading-relaxed">
      I turn market data and customer research into recommendations on pricing, segmentation, and product positioning.
    </p>
  ),
  actions: [
    {href: `#${SectionId.Portfolio}`, text: 'View Selected Work', primary: true},
    {
      href: '/Resume.pdf',
      text: 'View Résumé',
      Icon: ArrowDownTrayIcon,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
  description: 'Brand communications work in Taiwan taught me how to understand audiences and communicate complex ideas. At Purdue University, I built on that foundation with quantitative research, pricing strategy, and business analytics. I now bring those perspectives to work at the intersection of customer insight, market intelligence, and technology.',
  aboutItems: [
    {label: 'Location', text: 'West Lafayette, IN', Icon: MapIcon},
    {label: 'Email', text: 'sherrycamschool@gmail.com', Icon: SparklesIcon},
    {label: 'Education', text: 'M.S. in Marketing, Purdue University · December 2026', Icon: AcademicCapIcon},
  ],
};

/**
 * Skills section
 */
export const skills: SkillGroup[] = [
  {
    name: 'Spoken languages',
    skills: [
      {
        name: 'English',
        level: 10,
      },
      {
        name: 'Mandarin',
        level: 10,
      },
      {
        name: 'Japanese',
        level: 3,
      },
    ],
  },
  {
    name: 'Marketing Skills',
    skills: [
      {
        name: 'Communication',
        level: 8,
      },
      {
        name: 'Social Media Marketing',
        level: 8,
      },
      {
        name: 'Event Planning and Hosting',
        level: 8,
      },
    ],
  },
  {
    name: 'Coding Skills',
    skills: [
      {
        name: 'Python',
        level: 5,
      },
      {
        name: 'SQL',
        level: 4,
      },
      {
        name: 'R Studio',
        level: 4,
      },
    ],
  },
  {
    name: 'Data Analysis and Visualization Tools',
    skills: [
      {
        name: 'Power BI',
        level: 5,
      },
      {
        name: 'Tableau',
        level: 6,
      },
      {
        name: 'Microsoft Excel',
        level: 7,
      },
    ],
  },
];

/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: "Streaming Pricing & Packaging",
    description: `Price accounted for 42% of model-estimated importance in streaming plan choice.`,
    indexTitle: "Streaming",
    focus: "Pricing Research",
    url: "Netflix",
    image: porfolionetflix,
    tech: "Python, Vibe Coding, Tableau, Conjoint Analysis, Market Share Analysis",
    link: [
      {
        text: "Slides",
        href: "https://drive.google.com/file/d/1aufLZYU6uRqsDxT_5zBCAZMqouQXcso7/view?usp=drive_link",
      },
      {
        text: "Full Report",
        href: "https://drive.google.com/file/d/1KuJSYk8jOWD24wDrfx7GYczRPaK19eyT/view?usp=drive_link",
      },
    ],
  },
  {
    title: "Psyche Product Strategy",
    description: `Co-founded a grief-support concept and used customer research to guide its positioning.`,
    indexTitle: "Psyche",
    focus: "Customer Research & Positioning",
    url: "psyche",
    image: porfoliopsyche,
    tech: "Python、Product Strategy, Marketing Strategy",
    link: [
      {
        text: "Slides",
        href: "https://drive.google.com/file/d/1PSZx2bbyTs6PEURC7cSOfgumFuexYDxU/view?usp=drive_link",
      },
      {
        text: "Operation Plan_Mandarin Version",
        href: "https://drive.google.com/file/d/1lpC0DhFHYHau90au6DAbAHKsnxbunXTw/view?usp=drive_link",
      },
    ],
  },
  {
    title: "Apple Pricing Strategies",
    description: `Studied what helps Apple sustain premium iPhone prices.`,
    indexTitle: "Apple",
    focus: "Pricing Strategy",
    url: "Apple",
    image: porfolioapple,
    tech: "Python, Vibe Coding, Survey Design, Data Visualization",
    link: [
      {
        text: "Slides",
        href: "https://drive.google.com/file/d/1KPZtcB6F8DpFmRgh4yDGcZ1JU5NiHfjl/view?usp=drive_link",
      },
      {
        text: "Full Report",
        href: "https://drive.google.com/file/d/1lShzmz9KkWg-ohzPycPZb6IQtzXsHG-i/view?usp=drive_link",
      },
    ],
  },
  {
    title: "Amtrak | Creator Campaign Proposal",
    description: `Proposed a creator-led campaign to reach younger travelers.`,
    indexTitle: "Amtrak",
    focus: "Campaign Proposal",
    url: "amtrak",
    image: porfolioamtrak,
    tech: "Social Media Marketing, Icon Design",
    link: [
      {
        text: "Slides",
        href: "https://drive.google.com/file/d/1sB3KgXx9HsHtHXRv0Z4YYgI0cq68Hk_o/view?usp=drive_link",
      },
      // {
      //   text: "Issue Discussion in City Science Summit 2022",
      //   href: "https://www.youtube.com/watch?v=q2A-BApijoc&list=PLdxKi6kbAWz4A5EB4V9P84vUFUSYpJR8w",
      // },
    ],
  },
  {
    title: "Del Monte | Brand Repositioning Proposal",
    description: `Proposed a new role for Del Monte in the everyday pantry.`,
    indexTitle: "Del Monte",
    focus: "Brand Positioning Proposal",
    url: "DelMonte",
    image: porfoliodelmonte,
    tech: "Segamentation, Positioning, Communication Strategy",
    link: [
      {
        text: "Slides",
        href: "https://drive.google.com/file/d/1UIzxIMlG9IOkGPGYo7XaQ-pdl1ZC_rDh/view?usp=drive_link",
      },
      // {
      //   text: "Issue Discussion in City Science Summit 2022",
      //   href: "https://www.youtube.com/watch?v=q2A-BApijoc&list=PLdxKi6kbAWz4A5EB4V9P84vUFUSYpJR8w",
      // },
    ],
  },
  {
    title: "Realworld.co | Positioning Proposal",
    description: `Proposed a clearer position for Realworld as a guide to adult responsibilities.`,
    indexTitle: "Realworld.co",
    focus: "Product Positioning Proposal",
    url: "realworld",
    image: porfoliorealworld,
    tech: "Digital Marketing, Creator Strategy, Growth Planning",
    link: [
      {
        text: "Slides",
        href: "https://drive.google.com/file/d/1FbEg3uAxiLf8IPHly8AEzXscpmHsb6XV/view?usp=drive_link",
      },
      // {
      //   text: "Issue Discussion in City Science Summit 2022",
      //   href: "https://www.youtube.com/watch?v=q2A-BApijoc&list=PLdxKi6kbAWz4A5EB4V9P84vUFUSYpJR8w",
      // },
    ],
  },

  {
    title: "ABD Architects | Paid Search Audit",
    description: `Audited Google Ads and found a gap in lead tracking.`,
    indexTitle: "ABD Architects",
    focus: "Paid Search & Measurement",
    url: "ABDarchitects",
    image: porfoliosabd,
    tech: "Search/GTM Planning, Google Ads Analysis, UI Design",
    link: [
      {
        text: "Slides",
        href: "https://drive.google.com/file/d/1ojzUmSkbIF-RFNZIM8-e89MXfYNFOO01/view?usp=drive_link",
      },
      {
        text: "Full Report",
        href: "https://drive.google.com/file/d/1k-332y9As1a4OtDon41wXjDuLBef4gkd/view?usp=sharing",
      },
    ],
  },
  {
    title: "Undergrad Social Media Marketing",
    description: `Created social campaigns for university associations and brands.`,
    indexTitle: "Social Media",
    focus: "Content & Campaigns",
    url: "smm",
    image: porfoliosmm,
    tech: "Content Strategy, Social Media Marketing, Visual Design",
    // link: [
      // {
      //   text: "HITCON PEACE 2022 News",
      //   href: "https://www.inside.com.tw/article/28677-taiwan-hitcon-peace-2022",
      // },
    // ],
  },
  // {
  //   title: "Undergraduate Project : Drone",
  //   description: `The project utilized Solidworks for design, 
  //   ROS for software integration, and computer vision for navigation. 
  //   Successfully implemented hovering, line-following, traffic light recognition, 
  //   payload delivery, and landing functionalities.`,
  //   url: "Drone",
  //   image: porfoliotriceratops,
  //   tech: "Python、ROS、PX4、OpenCV、Solidworks",
  //   // link: [
  //     // {
  //     //   text: "Youtube Video",
  //     //   href: "https://youtu.be/LCSyyrT7GcY",
  //     // },
  //     // {
  //     //   text: "Facebook Post",
  //     //   href: "https://www.facebook.com/openhci/photos/pb.100057624692945.-2207520000./5433225003405588/?type=3",
  //     // },
  //   // ],
  // },
  // {
  //   title: "PBL Competetion : Self-Driving Car",
  //   description: `Representing our school in the PBL competition, we unite with Japanese and Taiwanese college students. 
  //   Combining Arduino, C programming, and mechanical design, we create a self-moving car.`,
  //   url: "PBL",
  //   image: porfolioPBL_3,
  //   tech: "Arduino、C",
  //   // link: [
  //     // {
  //     //   text: "Blueprint Demo",
  //     //   href: "https://taipei-blueprint.vercel.app/",
  //     // },
  //   // ],
  // },
];

/**
 * Resume section -- TODO: Standardize resume contact format or offer MDX
 */
export const education: TimelineItem[] = [
  {
    date: "Sep. 2019 - Jun. 2023",
    location: "National Taipei University of Technology",
    title: "Bachelor of Science in Mechanical Engineering",
    content: (
      <div className="flex flex-col gap-4">
          <ul>
            <li style={{listStyleType: "none"}}>
              <strong>Class Rank:</strong> 2/51
            </li>
            <li style={{listStyleType: "none"}}>
            <strong>Academic Excellence Award: </strong>4 times
            </li>
          </ul>
      </div>
    ),
  },
];
export const awards: TimelineItem[] = [
  {
    date: "2022 Aug.",
    location:
      "Taipei, Taiwan",
    title: "International PBL Competition - Best Team",
    content: (
      <div className="flex flex-col gap-4">
      </div>
    ),
  },
  {
    date: "2018 Aug.",
    location: "Montréal, CA",
    title: "RoboCupJunior CoSpace Rescue Challenge - Semifinal",
    content: (
      <div className="flex flex-col gap-4">
      </div>
    ),
  },
  {
    date: "2017 Jul.",
    location: "Washington, D.C.",
    title: "FIRST Global Challenge robotics competition - (17/163)",
    content: (
      <div className="flex flex-col gap-4">
      </div>
    ),
  },
];
export const experience: TimelineItem[] = [
  {
    date: "Jul. 2023 - Present",
    location: "MIT City Science Lab@Taipei Tech",
    title: "Researcher - Robotics Team",
    content: (
      <div className="px-4">
      </div>
    ),
  },
  {
    date: "Feb. 2023 - Jun. 2023",
    location: "MIT City Science Lab@Taipei Tech",
    title: "Undergraduate Research Opportunities Program (UROP)",
    content: (
      <div className="px-4">
      </div>
    ),
  },
  {
    date: "Nov. 2022 - Jan. 2023",
    location: "Aeroprobing Inc.",
    title: "Assistant Engineer Intern",
    content: (
      <div className="">
      </div>
    ),
  },
  {
    date: "Jul. 2021 - Aug. 2022",
    location: "HIWIN Technologies Corporation",
    title: "Summer Intern",
    content: (
      <div className="">
      </div>
    ),
  },
];

export const skill: TimelineItem[] = [
  {
    date: "",
    location: "Mandarin, English",
    title: "Language",
    content: (
      <div className="flex flex-col gap-4">
      </div>
    ),
  },
  {
    date: "",
    location: `C, Python, Matlab, C++`,
    title: "Computer Language",
    content: (
      <div className="flex flex-col gap-4">

      </div>
    ),
  },
  {
    date: "",
    location: ``,
    title: "Software Development",
    content: (
      <div className="flex flex-col gap-2">

      </div>
    ),
  },

];

/**
 * Social items
 */
export const socialLinks: Social[] = [
  // {label: 'Github', Icon: GithubIcon, href: 'https://github.com/BruceLin90620'},
  // {label: 'Stack Overflow', Icon: StackOverflowIcon, href: 'https://stackoverflow.com/users/8553186/tim-baker'},
  {label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/sherryhsu63/'},
  // {label: 'Instagram', Icon: InstagramIcon, href: 'https://www.instagram.com/lalalala0620/'},
  // {label: 'Twitter', Icon: TwitterIcon, href: 'https://twitter.com/TimBakerx'},
];

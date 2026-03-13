import {
  AcademicCapIcon,
  ArrowDownTrayIcon,
  BuildingOffice2Icon,
  CalendarIcon,
  FlagIcon,
  MapIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

// import GithubIcon from '../components/Icon/GithubIcon';
// import InstagramIcon from '../components/Icon/InstagramIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import heroImage from '../images/background.jpg';
import porfoliopsyche from '../images/portfolio/psyche/portfolio_psyche.jpg';
import porfolionetflix from '../images/portfolio/Netflix/portfolio_Netflix.png'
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
  title: 'Sherry Hsu Personal Website',
  description: "",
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
  name: `I'm Sherry Hsu.`,
  description: (
    <>
      <p className="prose-sm text-[#746d65] sm:prose-base lg:prose-lg">
  I'm Sherry Hsu (Hua-Ying Hsu, 徐華霙), a Master's student in Marketing at Purdue University, with interests in{" "}
  <strong className="text-[#7a5c46]">
    product marketing, strategic marketing, and marketing communications
  </strong>.
</p>
    </>
  ),
  actions: [
    {
      href: '/Resume.pdf',
      text: 'Resume',
      primary: true,
      Icon: ArrowDownTrayIcon,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
  description: `A Marketing Master’s student at Purdue who loves turning data into stories that help brands grow and connect with people. With skills in Python, SQL, and Power BI, I enjoy exploring marketing trends, asking the right questions, and uncovering insights that drive real impact.`,
  aboutItems: [
    {label: 'Location', text: 'West Lafayette', Icon: MapIcon},
    {label: 'Age', text: '23', Icon: CalendarIcon},
    {label: 'Nationality', text: 'Taiwan', Icon: FlagIcon},
    {label: 'Email', text: 'sherrycamschool@gmail.com', Icon: SparklesIcon},
    {label: 'Study', text: 'Ms Marketing, Purdue University Mitch Daniels School of Business', Icon: AcademicCapIcon},
    {label: 'Experience', text: 'Communications & Public Affairs Intern at Applied Materials Taiwan', Icon: BuildingOffice2Icon},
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
    title: "Conjoint Analysis: Straming Services ",
    description: `Shifted Amtrak from “outdated transport” to a culturally resonant, creator-driven travel lifestyle by building #MyAmtrakView-style UGC and measuring engagement, CTR, app downloads, and community growth.`,
    url: "amtrak",
    image: porfolionetflix,
    tech: "Python, Vibe Coding, Tableau, Conjoint Analysis, Market Share Analysis",
    link: [
      {
        text: "Slides",
        href: "https://docs.google.com/presentation/d/1lunU_o41CPb9ULJ9qPBcykPXkTMB6Ycl/edit?usp=drive_link&ouid=104759352879975631173&rtpof=true&sd=true",
      },
      // {
      //   text: "Issue Discussion in City Science Summit 2022",
      //   href: "https://www.youtube.com/watch?v=q2A-BApijoc&list=PLdxKi6kbAWz4A5EB4V9P84vUFUSYpJR8w",
      // },
    ],
  },
  {
    title: "Apple Pricing Strategies",
    description: `Shifted Amtrak from “outdated transport” to a culturally resonant, creator-driven travel lifestyle by building #MyAmtrakView-style UGC and measuring engagement, CTR, app downloads, and community growth.`,
    url: "amtrak",
    image: porfolioapple,
    tech: "Python, Vibe Coding, Survey Design, Data Visualization",
    link: [
      {
        text: "Slides",
        href: "https://docs.google.com/presentation/d/1lunU_o41CPb9ULJ9qPBcykPXkTMB6Ycl/edit?usp=drive_link&ouid=104759352879975631173&rtpof=true&sd=true",
      },
      // {
      //   text: "Issue Discussion in City Science Summit 2022",
      //   href: "https://www.youtube.com/watch?v=q2A-BApijoc&list=PLdxKi6kbAWz4A5EB4V9P84vUFUSYpJR8w",
      // },
    ],
  },
  {
    title: "Discovery Learning: Amtrak",
    description: `Shifted Amtrak from “outdated transport” to a culturally resonant, creator-driven travel lifestyle by building #MyAmtrakView-style UGC and measuring engagement, CTR, app downloads, and community growth.`,
    url: "amtrak",
    image: porfolioamtrak,
    tech: "Social Media Marketing, Icon Design",
    link: [
      {
        text: "Slides",
        href: "https://docs.google.com/presentation/d/1lunU_o41CPb9ULJ9qPBcykPXkTMB6Ycl/edit?usp=drive_link&ouid=104759352879975631173&rtpof=true&sd=true",
      },
      // {
      //   text: "Issue Discussion in City Science Summit 2022",
      //   href: "https://www.youtube.com/watch?v=q2A-BApijoc&list=PLdxKi6kbAWz4A5EB4V9P84vUFUSYpJR8w",
      // },
    ],
  },
  {
    title: "Discovery Learning: Del Monte Food",
    description: `Repositioned Del Monte from a “traditional canned food” brand to an “Intelligent Kitchen Partner” using preparedness + convenient wellness to win younger households.`,
    url: "DelMonte",
    image: porfoliodelmonte,
    tech: "Segamentation, Positioning, Communication Strategy",
    link: [
      {
        text: "Slides",
        href: "https://docs.google.com/presentation/d/18VJ5ZkbCk0BufNTWgHRcNgtIf4IuFBQG/edit?usp=drive_link&ouid=104759352879975631173&rtpof=true&sd=true",
      },
      // {
      //   text: "Issue Discussion in City Science Summit 2022",
      //   href: "https://www.youtube.com/watch?v=q2A-BApijoc&list=PLdxKi6kbAWz4A5EB4V9P84vUFUSYpJR8w",
      // },
    ],
  },
  {
    title: "Discovery Learning: Realworld.co",
    description: `Branded Realworld as “your personal babysitter” for adulting, using short-form video, creator partnerships, and campus activations to convert anxious Gen Z into confident users.`,
    url: "realworld",
    image: porfoliorealworld,
    tech: "Digital Marketing, Creator Strategy, Growth Planning",
    link: [
      {
        text: "Slides",
        href: "https://docs.google.com/presentation/d/1xgT_v6ew15oYNtJC0JNnEEjm8PQK5XCj/edit?usp=drive_link&ouid=104759352879975631173&rtpof=true&sd=true",
      },
      // {
      //   text: "Issue Discussion in City Science Summit 2022",
      //   href: "https://www.youtube.com/watch?v=q2A-BApijoc&list=PLdxKi6kbAWz4A5EB4V9P84vUFUSYpJR8w",
      // },
    ],
  },

  {
    title: "AI chatbot: Psyche",
    description: `Designed a voice-driven companion that replicates a loved one’s voice and conversation style, paired with a Diary and Memory Box, to support users through prolonged grief.`,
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
    title: "Digital Marketing Strategy Optimization: ABD Architects",
    description: `Redesigned ABD Architects’ website for conversions and supported it with a lightweight paid-search plan to drive qualified traffic.`,
    url: "ABDarchitects",
    image: porfoliosabd,
    tech: "Search/GTM Planning, Google Ads Analysis, UI Design",
    link: [
      {
        text: "Full Report",
        href: "https://drive.google.com/file/d/1k-332y9As1a4OtDon41wXjDuLBef4gkd/view?usp=sharing",
      },
      {
        text: "Slides",
        href: "https://drive.google.com/file/d/1ojzUmSkbIF-RFNZIM8-e89MXfYNFOO01/view?usp=drive_link",
      },
    ],
  },
  {
    title: "Undergrad Social Media Marketing",
    description:
      `Managed social media content and engagement campaigns for university associations and brands, driving measurable growth across Facebook and Instagram.`,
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

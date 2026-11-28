export const site = {
  name: "Heshan Sidantha",
  email: "heshansidantha357@gmail.com",
  resumeUrl: "/doc/Heshan%20Sidantha.pdf",
  links: { github: "https://github.com/sidantha0377", medium: "https://medium.com/@heshsid", linkedin: "https://www.linkedin.com/in/heshan-sidantha-5b9925296/", instagram: "https://www.instagram.com/heshan_sidantha", factn: "https://factnsoftware.com/" },
};

export type Project = {
  title: string;
  short?: string;
  sub: string;
  blurb: string;
  description: string;
  tags: string[];
  kind: string;
  href: string;
  ongoing?: boolean;
};

export const projects: Project[] = [
  {
    title: "Drift Field",
    sub: "CSS background tools",
    kind: "CSS · Tooling",
    blurb: "Tools for creating CSS backgrounds with live controls and copy-ready code.",
    description:
      "A collection of tools for creating stunning CSS backgrounds without the guesswork. Design warp grids, flowing patterns and layered effects with live controls, preview them instantly, and copy production-ready CSS straight into your project. No images, no heavy libraries, just lightweight code that looks great on any screen.",
    tags: ["CSS", "Live preview", "Generator"],
    href: "https://driftfield-nine.vercel.app/",
    ongoing: true,
  },
  {
    title: "Neuromorphic Smart Sensor for Autonomous Underwater Vehicles",
    short: "Neuromorphic Smart Sensor",
    sub: "for Autonomous Underwater Vehicles",
    kind: "Robotics · SNN",
    blurb:
      "A spiking neural network for obstacle detection plus a tether-based geometric model for 3D positioning — competitive accuracy at a fraction of the compute.",
    description:
      "A neuromorphic-inspired perception system combining a software-based spiking neural network for obstacle detection with a tether-based geometric model for 3D positioning, delivering competitive accuracy at a fraction of the computational cost.",
    tags: ["SNN", "3D positioning", "Robotics"],
    href: "https://cepdnaclk.github.io/e20-4yp-Neuromorphic-Smart-Sensor-for-Autonomous-Underwater-Vehicles/",
  },
  {
    title: "SecureX Smart Locker System",
    short: "SecureX Smart Locker",
    sub: "IoT secure storage",
    kind: "IoT · Mobile",
    blurb:
      "Real-time locker availability, biometric access and alternative location suggestions for universities, gyms and offices — managed from a mobile app.",
    description:
      "An IoT-based system that provides secure storage in shared spaces such as universities, gyms and offices. It offers real-time locker availability, biometric access and alternative location suggestions when lockers are full. Users can manage their lockers through a mobile app.",
    tags: ["IoT", "Biometrics", "Mobile"],
    href: "https://cepdnaclk.github.io/e20-3yp-Smart-Locker-System/",
  },
  {
    title: "FoodBuddy – Food Waste Reduction Platform",
    short: "FoodBuddy",
    sub: "Food waste reduction",
    kind: "Web · Marketplace",
    blurb:
      "Restaurants list unsold items at discounted prices so nearby users can discover offers and less food goes to waste.",
    description:
      "A solution for restaurant food waste. Restaurants display their unsold food items with attractive discounts, and users can see those offers from nearby restaurants.",
    tags: ["Web app", "Geo", "Marketplace"],
    href: "https://projects.ce.pdn.ac.lk/co227/e20/Food-Buddy/",
  },
  {
    title: "iHeart",
    sub: "Heart disease prediction",
    kind: "AI · Health",
    blurb: "Neural-network risk assessment from key health data.",
    description:
      "A heart disease prediction system that uses neural networks to analyze key health data such as age, blood pressure and cholesterol levels. It gives users a risk assessment and personalized recommendations for preventing cardiovascular issues, enabling early detection and promoting heart health awareness.",
    tags: ["Neural networks", "Prediction", "Health"],
    href: "https://cepdnaclk.github.io/e20-co542-heart-disease-prediction/",
  },
];

export const featured = projects.filter((p) => p.short);

export const strengths: { name: string; icon: string }[] = [
  { name: "Full-Stack Development", icon: "M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" },
  { name: "Backend Services", icon: "M3 4h18v7H3zM3 13h18v7H3zM7 7.5h.01M7 16.5h.01" },
  { name: "Databases", icon: "M4 5c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" },
  { name: "Message Queues", icon: "M3 8h12M11 4l4 4-4 4M21 16H9M13 12l-4 4 4 4" },
  { name: "System Design", icon: "M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2zM12 13h.01" },
  { name: "Data Structures", icon: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4" },
  { name: "Algorithms", icon: "M9.5 3a3.5 3.5 0 00-3.4 4.3A3.5 3.5 0 004 10.5a3.5 3.5 0 001.5 2.9A3.5 3.5 0 009.5 18H12V3zM12 6h4M12 10h5M12 14h3" },
  { name: "Problem Solving", icon: "M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0012 2z" },
  { name: "Computer Architecture", icon: "M6 3h12a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2zM9 9h.01M15 15h.01M9 10.5V13h6" },
  { name: "IoT", icon: "M8 6h8a2 2 0 012 2v8a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2zM10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" },
  { name: "AI", icon: "M9 3l1.8 4.7L15.5 9.5l-4.7 1.8L9 16l-1.8-4.7L2.5 9.5l4.7-1.8zM18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z" },
  { name: "Neural Networks", icon: "M5 4a2 2 0 100 4 2 2 0 000-4zM5 16a2 2 0 100 4 2 2 0 000-4zM12 10a2 2 0 100 4 2 2 0 000-4zM19 10a2 2 0 100 4 2 2 0 000-4zM7 6l3.2 4.8M7 18l3.2-4.8M14 12h3" },
];

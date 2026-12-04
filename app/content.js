export const logos = {
  sustech: "./assets/institutions/sustech.png",
  cuhk: "./assets/institutions/cuhk-cse.png",
  knowin: "./assets/institutions/knowin.svg",
  zhicheng: "./assets/football/zhicheng.jpg",
};

export const football = {
  teams: [
    {
      name: "SUSTech University Football Team",
      logo: logos.sustech,
      role: "Captain · Centre-back / Right-back",
      number: "41",
      summary: "25 appearances · 3 goals",
      honors: [
        "2023 Shenzhen City Tournament — Champion · 3 appearances",
        "2023 Governor's Cup — Round of 16 · 4 appearances",
        "2024 Shenzhen City Tournament — Third Place · 3 appearances",
        "2024 Governor's Cup — Round of 32 · 4 appearances · 1 goal",
        "2025 Shenzhen City Tournament — Runner-up · 1 appearance",
        "2025 Governor's Cup — Round of 16 · 4 appearances · 2 goals",
        "2026 Shenzhen Mengniu Cup — Runner-up · 3 appearances",
        "2026 PHBS Invitational — Champion · 3 appearances",
      ],
    },
    {
      name: "Zhicheng College Football Team",
      logo: logos.zhicheng,
      role: "Captain · Centre-back",
      number: "41",
      summary: "22 appearances · 3 goals · 20 wins · 2 draws",
      honors: [
        "2023 Freshman Cup — Champion · 4 appearances · 1 goal",
        "2024 College Cup — Champion · 4 appearances · 1 goal",
        "2025 Freshman Cup — Runner-up · 3 appearances",
        "2025 College Cup — Champion · 4 appearances · Most Valuable Player",
        "2026 Freshman Cup — Champion · 3 appearances · 1 goal",
        "2026 College Cup — Champion · 4 appearances",
      ],
    },
  ],
};

export const papers = [
  {
    title: "GLARE: Generalizable Large-scale Analog Sizing via Reinforcement Learning with Covariance-Guided Exploration",
    authors: "H. Jiang*, Z. Wang*, H. Wu, X. Long, J. Liang, J. Wang, J. Wang, Z. Ouyang, W. An, J. Jiang, and W. Zhang",
    status: "Accepted · ASP-DAC 2027",
  },
  {
    title: "NetlistBench: Evaluating LLM Reliability in SPICE Netlist Recognition and Manipulation",
    authors: "J. Ma, J. Wang, Y. Ma, Z. Zhuang, and X. Liu",
    status: "Accepted · MLCAD 2026",
    url: "https://arxiv.org/abs/2608.12197",
  },
  {
    title: "StageLink: Loss-Aware LLM-Guided Topology Search for Broadband Millimeter-Wave Amplifier Interstage Matching",
    authors: "J. Ma, J. Li, X. Guan, J. Wang, Y. Ma, and X. Liu",
    status: "Submitted · ISCAS 2027",
  },
  {
    title: "Act or Ask: Learning the Autonomy Frontier for Embodied Deliberation",
    authors: "J. Wang*, R. Ke*, R. Gao*, J. Shi*, T. Zhang, B. Xie, B. Zhou, et al.",
    status: "Submitted · CVPR 2027",
  },
  {
    title: "Beyond Grasp Feasibility: Learning Execution-Complementary Grasp Sets",
    authors: "R. Ke*, R. Gao*, J. Shi*, J. Wang*, T. Zhang, B. Xie, B. Zhou, et al.",
    status: "Submitted · CVPR 2027",
  },
  {
    title: "Act to Enable: Learning Structured Action Programs from Visual Goals",
    authors: "J. Shi*, R. Ke*, R. Gao*, J. Wang*, T. Zhang, B. Xie, B. Zhou, et al.",
    status: "Submitted · CVPR 2027",
  },
  {
    title: "Measure or Guess: Probing the Geometry-to-Decision Bottleneck in Vision-Language Models",
    authors: "R. Ke*, R. Gao*, J. Shi*, J. Wang*, T. Zhang, B. Xie, Z. Zhou, et al.",
    status: "Submitted · CVPR 2027",
  },
];

export const research = [
  {
    date: "Jul. 2026 – present",
    title: "The Chinese University of Hong Kong",
    logo: logos.cuhk,
    role: "Research Assistant · Department of Computer Science and Engineering",
    summary: "Under the supervision of Prof. James Cheng, I study when a robot should keep executing a plan and when it should return control to a vision-language-action policy. I led the development of a selector that uses visual subgoals to choose the handoff point. In replay experiments on 40 held-out trajectories across 20 RoboTwin tasks, we estimated an average time saving of 30.79% across tasks. I am a joint first author of the resulting manuscript, Act or Ask, submitted to CVPR 2027.",
  },
  {
    date: "Jan. – Jul. 2026",
    title: "Southern University of Science and Technology",
    logo: logos.sustech,
    role: "Research Assistant · SPICE Netlist Analysis and RF Circuit Design",
    summary: "Working with Prof. Xiaoguang Liu, I studied how reliably language models edit circuit netlists and how they can guide RF amplifier design. For NetlistBench, I helped evaluate six models on 1,542 SPICE editing cases. For StageLink, I compared methods for finding interstage matching networks across three frequency bands. I co-authored both papers. NetlistBench was accepted at MLCAD 2026, and StageLink was submitted to ISCAS 2027.",
  },
  {
    date: "Nov. 2025 – Jan. 2026",
    title: "Southern University of Science and Technology",
    logo: logos.sustech,
    role: "Project Contributor · Analog Circuit Sizing",
    summary: "Under the guidance of Prof. Junmin Jiang (SUSTech) and Prof. Wei Zhang (HKUST), I evaluated reinforcement learning for analog circuit sizing. I set up optimization baselines in Cadence Spectre and compared how quickly they converged across five random seeds on two low-dropout regulators and a comparator. This work contributed to GLARE, a paper I co-authored that was accepted at ASP-DAC 2027.",
  },
];

export const internship = {
  date: "May 2026 – present",
  title: "Shenzhen Knowin Intelligence Co., Ltd.",
  logo: logos.knowin,
  role: "Artificial Intelligence Researcher · Algorithm Intern",
  summary: "I develop methods for choosing grasps a robot can execute and planning temporary moves during object rearrangement. I also tested shoe picking and placement on physical robots and studied how answer choices influence spatial reasoning in vision-language models. These projects led to three manuscripts I co-authored: Beyond Grasp Feasibility, Act to Enable, and Measure or Guess. All three were submitted to CVPR 2027.",
};

export const awards = [
  { years: "2024, 2026", title: "First-Class Scholarship" },
  { years: "2025", title: "Second-Class Scholarship" },
  { years: "2024, 2025, 2026", title: "Outstanding Student" },
];

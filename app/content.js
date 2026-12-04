export const logos = {
  sustech: "./assets/institutions/sustech.png",
  cuhk: "./assets/institutions/cuhk-cse.png",
  hkust: "./assets/institutions/hkust.svg",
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
    logos: [logos.cuhk],
    detailLink: { name: "Prof. James Cheng", url: "https://www.cse.cuhk.edu.hk/~jcheng/" },
    role: "Research Assistant · Department of Computer Science and Engineering",
    summary: "Working under the supervision of Prof. James Cheng on policy handoffs in embodied agents. I led the development of a method that uses visual subgoals to decide when to return control to a vision-language-action policy. This work led to Act or Ask, a joint first-author paper submitted to CVPR 2027.",
  },
  {
    date: "Jan. – Jul. 2026",
    title: "Southern University of Science and Technology",
    logos: [logos.sustech],
    detailLink: { name: "Prof. Xiaoguang Liu", url: "https://www.sustech.edu.cn/en/faculties/liuxiaoguang.html" },
    role: "Research Assistant · School of Microelectronics",
    summary: "Working under the supervision of Prof. Xiaoguang Liu on language models for SPICE netlist editing and RF amplifier design. For NetlistBench (accepted at MLCAD 2026), I helped benchmark six models on 1,542 netlist edits. For StageLink (submitted to ISCAS 2027), I evaluated interstage matching networks across three frequency bands.",
  },
  {
    date: "Nov. 2025 – Jan. 2026",
    title: "Southern University of Science and Technology & The Hong Kong University of Science and Technology",
    logos: [logos.sustech, logos.hkust],
    role: "Project Contributor · Co-author",
    summary: "Working under the supervision of Prof. Junmin Jiang (SUSTech) and Prof. Wei Zhang (HKUST) on reinforcement learning for analog circuit sizing. I implemented optimization baselines in Cadence Spectre and compared convergence on two low-dropout regulators and a comparator across five random seeds. This work contributed to GLARE, our paper accepted at ASP-DAC 2027.",
  },
];

export const internship = {
  date: "May 2026 – present",
  title: "Shenzhen Knowin Intelligence Co., Ltd.",
  logos: [logos.knowin],
  role: "Artificial Intelligence Researcher · Algorithm Intern",
  detailLink: { name: "KNOWIN AI", url: "https://knowinai.com/" },
  summary: "Working closely with Dr. Ruize Gao on robotic shoe picking and placement. I develop grasp and placement poses and test them on physical robots. I led the redesign of our skill-based DoF architecture, giving 11 grasping experts a shared interface while preserving their individual contact constraints. I also contribute to KnowinBrain post-training by organizing capability- and task-indexed data, supporting SFT, preference optimization, distillation, and evaluation.",
};

export const awards = [
  { years: "2024, 2026", title: "First-Class Scholarship" },
  { years: "2025", title: "Second-Class Scholarship" },
  { years: "2024, 2025, 2026", title: "Outstanding Student" },
];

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
      summary: "25 appearances · 4 goals",
      honors: [
        "2023 Shenzhen City Tournament — Champion · 3 appearances",
        "2023 Governor's Cup — Round of 16 · 4 appearances",
        "2024 Shenzhen City Tournament — Third Place · 3 appearances · 1 goal",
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

const netlistBenchUrl = "https://arxiv.org/abs/2608.12197";

export const papers = [
  {
    title: "From Visual Answers to Executable Actions: A Survey of VLM Grounding Interfaces",
    authors: "Hongli Shen, Jianghan Wang, Binghui Xie, Tan Su, Haoxiang Yang, et al.",
    status: "Preprint · 2026",
    source: "Zenodo",
    preview: "./assets/papers/vlm-grounding-page-1.png",
    previewAlt: "First page of From Visual Answers to Executable Actions: A Survey of VLM Grounding Interfaces",
    url: "https://zenodo.org/records/24534276",
  },
  {
    title: "NetlistBench: Evaluating LLM Reliability in SPICE Netlist Recognition and Manipulation",
    authors: "Jiarui Ma, Jianghan Wang, Yuheng Ma, Ziyi Zhuang, and Xiaoguang Liu",
    status: "Accepted · MLCAD 2026",
    source: "arXiv:2608.12197",
    preview: "./assets/papers/netlistbench-figure-1.png",
    previewType: "figure",
    previewAlt: "NetlistBench Figure 1: SPICE netlists as a shared representation across LLM-based circuit design workflows",
    url: netlistBenchUrl,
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
    summary: (
      <>
        Working under the supervision of Prof. Xiaoguang Liu on language models for SPICE netlist editing and RF amplifier design.
        {" "}For <a href={netlistBenchUrl} target="_blank" rel="noreferrer">NetlistBench</a> (accepted at MLCAD 2026), I helped benchmark six models on 1,542 netlist edits.
        {" "}For StageLink (submitted to ISCAS 2027), I evaluated interstage matching networks across three frequency bands.
      </>
    ),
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
  summary: "Working closely with Dr. Ruize Gao on skill-based grasp planning for robotic manipulation. I led the redesign of our DoF architecture to give multiple grasping experts a common interface and shared geometry routines while preserving each expert’s contact constraints. I also contribute to KnowinBrain post-training by organizing capability- and task-indexed data, supporting SFT, preference optimization, distillation, and evaluation.",
};

export const awards = [
  { years: "2024, 2026", title: "First-Class Scholarship" },
  { years: "2025", title: "Second-Class Scholarship" },
  { years: "2024, 2025, 2026", title: "Outstanding Student" },
];

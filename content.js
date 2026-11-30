/**
 * ============================================================================
 * 汪远（Yuan Wang）个人主页内容配置文件
 * ============================================================================
 * 已根据你的简历及公开 arXiv/会议论文信息自动填充，你可以按需微调：
 *
 * 【待你补充/替换的少量项】
 * 1. 照片：把个人照放进 assets/avatar.jpg，导航栏小头像放进 assets/avatar-sketch.png，
 *    然后把下方 profile.portrait / profile.navAvatar / meta.favicon 路径改掉。
 * 2. Google Scholar 链接：下方 socials 中的 Google Scholar 链接请替换为你的真实主页。
 * 3. 论文配图：把各篇论文的框架图放进 assets/papers/ 目录，替换 publications[].thumbnail。
 * 4. 审稿服务：如有顶会/期刊审稿经历，可直接在 honorsAndServices.services 里补充。
 *
 * 【常用富文本小语法（可在 bio / news / roleHtml / descHtml 中使用）】
 * - 行内链接：<a class="inline-link" href="https://..." target="_blank" rel="noopener">显示文字</a>
 * - 加粗强调：<strong>文字</strong>
 * - 琥珀黄高亮标签（如 Oral / Spotlight）：<mark class="notion-mark">Oral</mark>
 * - 熔岩橙红获奖高亮（如 Best Paper Award）：<mark class="notion-mark notion-mark-award">Best Paper Award</mark>
 */

window.SITE_CONTENT = {
  /* --------------------------------------------------------------------------
     1. 站点与个人信息
     -------------------------------------------------------------------------- */
  meta: {
    title: "Yuan Wang (汪远)",
    description:
      "Yuan Wang (汪远) is a Ph.D. student at USTC working on post-training of visual generative models, agentic video generation, and Code2Video.",
    favicon: "assets/avatar.jpg"
  },

  profile: {
    nameEn: "Yuan Wang",
    nameCn: "汪远",
    authorHighlightName: "Yuan Wang",
    role: "Ph.D. Student",
    institution: "University of Science and Technology of China",
    email: "wy1001@mail.ustc.edu.cn",

    portrait: "assets/avatar.jpg",
    portraitLight: "assets/avatar-light.jpg",
    navAvatar: "assets/avatar.jpg",
    navAvatarLight: "assets/avatar-light.jpg",

    // 悬停或点击左上角头像时弹出的随机问候语
    greetings: [
      "Hi, I'm Yuan Wang!",
      "Welcome to my terminal ✦",
      "你好呀 ~",
      "Video RL & Visual Gen",
      "Open to research chats!",
      "Stay curious ✦"
    ],

    // 头像下方社交与学术链接
    // 内置图标 icon 可选："scholar" | "github" | "cv" | "x" | "linkedin" | "orcid" | "link"
    socials: [
      {
        label: "Google Scholar",
        url: "https://scholar.google.com/citations?user=jCmA4IoAAAAJ",
        icon: "scholar"
      },
      {
        label: "GitHub",
        url: "https://github.com/WYuan1001",
        icon: "github"
      }
      // 如有简历 PDF，可放到 assets/CV.pdf 并取消下方注释：
      // { label: "CV", url: "assets/CV.pdf", icon: "cv" },
    ],

    bio: [
      `I am a fourth-year Ph.D. student at the
       <a class="inline-link" href="https://data-science.ustc.edu.cn/" target="_blank" rel="noopener">Lab for Data Science (LDS)</a>,
       School of Cyber Science and Technology,
       <a class="inline-link" href="https://www.ustc.edu.cn/" target="_blank" rel="noopener">University of Science and Technology of China (USTC)</a>,
       advised by
       <a class="inline-link" href="https://xiangwang1223.github.io/" target="_blank" rel="noopener">Prof. Xiang Wang</a>
       and
       <a class="inline-link" href="http://staff.ustc.edu.cn/~hexn/" target="_blank" rel="noopener">Prof. Xiangnan He</a>.
       Currently, I am a Multimodal Algorithm Intern at <strong>Alibaba (Happy Horse Team)</strong>, working on
       <strong>reinforcement learning for video generation</strong>.`,

      `Previously, I interned at <strong>Kling AI, Kuaishou Technology</strong> (2025–2026), focusing on reward modeling for image and video generation,
       and at <strong>Ping An Technology — Silicon Valley Research Lab</strong> (2023–2024), working on audio-driven portrait video generation.
       Prior to my doctoral studies, I received my B.S. in Information and Computing Science from <strong>Northwest A&amp;F University (NWAFU)</strong>.`
    ],

    researchVision: {
      enabled: true,
      label: "Research Vision",
      html: `My research aims to bridge the gap between what humans intend and what generative models deliver.
             I envision visual generative systems that go beyond visual realism to achieve
             <strong>faithful intent realization</strong>,
             <strong>physically grounded world dynamics</strong>, and
             <strong>precise generation control</strong>.
             I am particularly interested in <strong>post-training of visual generative models</strong>,
             <strong>agentic video generation</strong>, and <strong>Code2Video</strong>.`
    }
  },

  /* --------------------------------------------------------------------------
     2. News 动态（超过 visibleCount 条会自动折叠）
     -------------------------------------------------------------------------- */
  news: {
    title: "News",
    note: "Selected milestones & updates.",
    visibleCount: 6,
    items: [
      {
        date: "Sep 2026",
        datetime: "2026-09",
        html: `<a class="inline-link" href="#pub-descore">DeScore</a> (<em>Think, then Score</em>) was accepted by <strong>NeurIPS 2026</strong>!`
      },
      {
        date: "Aug 2026",
        datetime: "2026-08",
        html: `Released <a class="inline-link" href="#pub-occlurank">OccluRank</a> on arXiv for controllable occlusion-aware layout-to-image generation.`
      },
      {
        date: "Jul 2026",
        datetime: "2026-07",
        html: `Released <a class="inline-link" href="#pub-uni-adavd">Uni-AdaVD</a> on arXiv for universal inference-time concept erasure across U-Net, DiT, AR, and video generators.`
      },
      {
        date: "May 2026",
        datetime: "2026-05",
        html: `Joined <strong>Alibaba (Happy Horse Team)</strong> as a Multimodal Algorithm Intern working on video generation RL post-training; co-authored work <a class="inline-link" href="#pub-durian">Durian</a> was accepted by <strong>ICML 2026</strong>!`
      },
      {
        date: "Feb 2026",
        datetime: "2026-02",
        html: `<a class="inline-link" href="#pub-react">REACT</a> (<em>Thinking with Frames</em>) was accepted by <strong>CVPR 2026</strong>!`
      },
      {
        date: "Jan 2026",
        datetime: "2026-01",
        html: `Two papers, <a class="inline-link" href="#pub-speed">SPEED</a> and <a class="inline-link" href="#pub-corebench">T2I-CoReBench</a>, were accepted by <strong>ICLR 2026</strong>!`
      },
      {
        date: "Jun 2025",
        datetime: "2025-06",
        html: `Joined <strong>Kling AI, Kuaishou Technology</strong> as a Multimodal Algorithm Intern.`
      },
      {
        date: "Feb 2025",
        datetime: "2025-02",
        html: `<a class="inline-link" href="#pub-adavd">AdaVD</a> was accepted by <strong>CVPR 2025</strong>, and <a class="inline-link" href="#pub-cooking">CookingDiffusion</a> was accepted by <strong>ACM TOMM 2025</strong>!`
      },
      {
        date: "Sep 2022",
        datetime: "2022-09",
        html: `Joined the <a class="inline-link" href="https://data-science.ustc.edu.cn/" target="_blank" rel="noopener">USTC Lab for Data Science (LDS)</a> as a Ph.D. student, advised by <a class="inline-link" href="https://xiangwang1223.github.io/" target="_blank" rel="noopener">Prof. Xiang Wang</a> and <a class="inline-link" href="http://staff.ustc.edu.cn/~hexn/" target="_blank" rel="noopener">Prof. Xiangnan He</a>.`
      }
    ]
  },

  /* --------------------------------------------------------------------------
     3. Publications 论文列表
     -------------------------------------------------------------------------- */
  publications: {
    title: "Publications",
    note: "* equal contribution &nbsp;·&nbsp; † corresponding author",

    categories: [
      { key: "all", label: "All" },
      { key: "reward", label: "Reward & Post-Training" },
      { key: "eval", label: "Evaluation" },
      { key: "trust", label: "Trustworthy Generation" },
      { key: "control", label: "Controllable Generation" }
    ],

    items: [
      // 1. DeScore (NeurIPS 2026)
      {
        id: "pub-descore",
        category: "reward",
        categoryLabel: "Reward & Post-Training",
        venue: "NeurIPS 2026",
        venueHighlight: true,
        oral: "",
        status: "",
        title: "Think, then Score: Decoupled Reasoning and Scoring for Video Reward Modeling",
        titleUrl: "https://arxiv.org/abs/2605.05922",
        authors: [
          "Yuan Wang*",
          "Ouxiang Li*",
          "Yulong Xu",
          "Borui Liao",
          "Jiajun Liang†",
          "Jinghan Li",
          "Meng Wang",
          "Xintao Wang",
          "Pengfei Wan",
          "Kuien Liu",
          "Xiang Wang†"
        ],
        award: "",
        thumbnail: "assets/papers/descore.png",
        thumbnailAlt: "Framework overview of DeScore",
        links: [
          { label: "arXiv", url: "https://arxiv.org/abs/2605.05922" },
          { label: "Project Page", url: "https://wyuan1001.github.io/DeScore/" }
        ],
        bibtex: `@inproceedings{wang2026descore,
  title={Think, then Score: Decoupled Reasoning and Scoring for Video Reward Modeling},
  author={Wang, Yuan and Li, Ouxiang and Xu, Yulong and Liao, Borui and Liang, Jiajun and Li, Jinghan and Wang, Meng and Wang, Xintao and Wan, Pengfei and Liu, Kuien and Wang, Xiang},
  booktitle={Advances in Neural Information Processing Systems (NeurIPS)},
  year={2026}
}`
      },

      // 2. REACT (CVPR 2026)
      {
        id: "pub-react",
        category: "reward",
        categoryLabel: "Reward & Post-Training",
        venue: "CVPR 2026",
        venueHighlight: true,
        oral: "",
        status: "",
        title: "Thinking with Frames: Generative Video Distortion Evaluation via Frame Reward Model",
        titleUrl: "https://arxiv.org/abs/2601.04033",
        authors: [
          "Yuan Wang",
          "Borui Liao",
          "Huijuan Huang",
          "Jinda Lu",
          "Ouxiang Li",
          "Kuien Liu",
          "Meng Wang",
          "Xiang Wang"
        ],
        award: "",
        thumbnail: "assets/papers/react.png",
        thumbnailAlt: "Framework overview of REACT",
        links: [
          {
            label: "Paper",
            url: "https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Thinking_with_Frames_Generative_Video_Distortion_Evaluation_via_Frame_Reward_CVPR_2026_paper.html"
          },
          { label: "arXiv", url: "https://arxiv.org/abs/2601.04033" }
        ],
        bibtex: `@inproceedings{wang2026thinking,
  title={Thinking with Frames: Generative Video Distortion Evaluation via Frame Reward Model},
  author={Wang, Yuan and Liao, Borui and Huang, Huijuan and Lu, Jinda and Li, Ouxiang and Liu, Kuien and Wang, Meng and Wang, Xiang},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  pages={4526--4536},
  year={2026}
}`
      },

      // 3. SPEED (ICLR 2026)
      {
        id: "pub-speed",
        category: "trust",
        categoryLabel: "Trustworthy Generation",
        venue: "ICLR 2026",
        venueHighlight: true,
        oral: "",
        status: "",
        title: "SPEED: Scalable, Precise, and Efficient Concept Erasure for Diffusion Models",
        titleUrl: "https://arxiv.org/abs/2503.07392",
        authors: [
          "Ouxiang Li*",
          "Yuan Wang*",
          "Xinting Hu",
          "Houcheng Jiang",
          "Yanbin Hao",
          "Fuli Feng"
        ],
        award: "",
        thumbnail: "assets/papers/speed.png",
        thumbnailAlt: "Overview of SPEED concept erasure",
        links: [
          {
            label: "Paper",
            url: "https://proceedings.iclr.cc/paper_files/paper/2026/hash/6d892051f91812700f427250e95e04f5-Abstract-Conference.html"
          },
          { label: "arXiv", url: "https://arxiv.org/abs/2503.07392" },
          { label: "Code", url: "https://github.com/Ouxiang-Li/SPEED" },
          { label: "Models", url: "https://huggingface.co/lioooox/SPEED" }
        ],
        bibtex: `@inproceedings{li2026speed,
  title={SPEED: Scalable, Precise, and Efficient Concept Erasure for Diffusion Models},
  author={Li, Ouxiang and Wang, Yuan and Hu, Xinting and Jiang, Houcheng and Hao, Yanbin and Feng, Fuli},
  booktitle={International Conference on Learning Representations (ICLR)},
  year={2026}
}`
      },

      // 4. T2I-CoReBench (ICLR 2026)
      {
        id: "pub-corebench",
        category: "eval",
        categoryLabel: "Evaluation",
        venue: "ICLR 2026",
        venueHighlight: true,
        oral: "",
        status: "",
        title: "Easier Painting Than Thinking: Can Text-to-Image Models Set the Stage, but Not Direct the Play?",
        titleUrl: "https://arxiv.org/abs/2509.03516",
        authors: [
          "Ouxiang Li",
          "Yuan Wang",
          "Xinting Hu†",
          "Huijuan Huang",
          "Rui Chen",
          "Jiarong Ou",
          "Xin Tao†",
          "Pengfei Wan",
          "Xiaojuan Qi",
          "Fuli Feng"
        ],
        award: "",
        thumbnail: "assets/papers/corebench.png",
        thumbnailAlt: "Overview of T2I-CoReBench",
        links: [
          { label: "arXiv", url: "https://arxiv.org/abs/2509.03516" },
          { label: "Project Page", url: "https://t2i-corebench.github.io/" },
          { label: "Code", url: "https://github.com/KlingAIResearch/T2I-CoReBench" },
          { label: "Dataset", url: "https://huggingface.co/datasets/lioooox/T2I-CoReBench" }
        ],
        bibtex: `@inproceedings{li2026easier,
  title={Easier Painting Than Thinking: Can Text-to-Image Models Set the Stage, but Not Direct the Play?},
  author={Li, Ouxiang and Wang, Yuan and Hu, Xinting and Huang, Huijuan and Chen, Rui and Ou, Jiarong and Tao, Xin and Wan, Pengfei and Qi, Xiaojuan and Feng, Fuli},
  booktitle={International Conference on Learning Representations (ICLR)},
  year={2026}
}`
      },

      // 5. Durian (ICML 2026)
      {
        id: "pub-durian",
        category: "reward",
        categoryLabel: "Reward & Post-Training",
        venue: "ICML 2026",
        venueHighlight: true,
        oral: "",
        status: "",
        title: "Enhancing Multi-Modal LLMs Reasoning via Difficulty-Aware Group Normalization",
        titleUrl: "https://arxiv.org/abs/2602.21743",
        authors: [
          "Jinghan Li",
          "Junfeng Fang",
          "Jinda Lu",
          "Yuan Wang",
          "Xiaoyan Guo",
          "Tianyu Zhang",
          "Xiang Wang",
          "Xiangnan He"
        ],
        award: "",
        thumbnail: "assets/papers/durian.png",
        thumbnailAlt: "Overview of Difficulty-Aware Group Normalization",
        links: [
          { label: "arXiv", url: "https://arxiv.org/abs/2602.21743" },
          { label: "ICML Poster", url: "https://icml.cc/virtual/2026/poster/62082" }
        ],
        bibtex: `@inproceedings{li2026enhancing,
  title={Enhancing Multi-Modal LLMs Reasoning via Difficulty-Aware Group Normalization},
  author={Li, Jinghan and Fang, Junfeng and Lu, Jinda and Wang, Yuan and Guo, Xiaoyan and Zhang, Tianyu and Wang, Xiang and He, Xiangnan},
  booktitle={International Conference on Machine Learning (ICML)},
  year={2026}
}`
      },

      // 6. Uni-AdaVD (arXiv 2026)
      {
        id: "pub-uni-adavd",
        category: "trust",
        categoryLabel: "Trustworthy Generation",
        venue: "arXiv 2026",
        venueHighlight: false,
        oral: "",
        status: "",
        title: "Uni-AdaVD: Universal Concept Erasure for Visual Generation via Orthogonal Value Decomposition",
        titleUrl: "https://arxiv.org/abs/2607.14521",
        authors: [
          "Qifan Zhou*",
          "Yuan Wang*",
          "Yanbin Hao",
          "Xiang Wang",
          "Kuien Liu",
          "Richang Hong",
          "Meng Wang"
        ],
        award: "",
        thumbnail: "assets/papers/uni-adavd.png",
        thumbnailAlt: "Framework diagram of Uni-AdaVD",
        links: [
          { label: "arXiv", url: "https://arxiv.org/abs/2607.14521" },
          { label: "Code", url: "https://github.com/QifanZhou/Uni-AdaVD" }
        ],
        bibtex: `@article{zhou2026uniadavd,
  title={Uni-AdaVD: Universal Concept Erasure for Visual Generation via Orthogonal Value Decomposition},
  author={Zhou, Qifan and Wang, Yuan and Hao, Yanbin and Wang, Xiang and Liu, Kuien and Hong, Richang and Wang, Meng},
  journal={arXiv preprint arXiv:2607.14521},
  year={2026}
}`
      },

      // 7. OccluRank (arXiv 2026)
      {
        id: "pub-occlurank",
        category: "control",
        categoryLabel: "Controllable Generation",
        venue: "arXiv 2026",
        venueHighlight: false,
        oral: "",
        status: "",
        title: "OccluRank: Controllable Occlusion-Aware Layout-to-Image Generation by Adding Just an Ordinal Rank",
        titleUrl: "https://arxiv.org/abs/2608.20932",
        authors: [
          "Wenyang Hong*",
          "Yuan Wang*",
          "Yanbin Hao",
          "Lanqing Xue",
          "Ke Wang",
          "Xiang Wang",
          "Kuien Liu",
          "Richang Hong"
        ],
        award: "",
        thumbnail: "assets/papers/occlurank.png",
        thumbnailAlt: "Framework diagram of OccluRank",
        links: [
          { label: "arXiv", url: "https://arxiv.org/abs/2608.20932" },
          { label: "Code", url: "https://github.com/Wenyang-hong/OccluRank" }
        ],
        bibtex: `@article{hong2026occlurank,
  title={OccluRank: Controllable Occlusion-Aware Layout-to-Image Generation by Adding Just an Ordinal Rank},
  author={Hong, Wenyang and Wang, Yuan and Hao, Yanbin and Xue, Lanqing and Wang, Ke and Wang, Xiang and Liu, Kuien and Hong, Richang},
  journal={arXiv preprint arXiv:2608.20932},
  year={2026}
}`
      },

      // 8. AdaVD (CVPR 2025)
      {
        id: "pub-adavd",
        category: "trust",
        categoryLabel: "Trustworthy Generation",
        venue: "CVPR 2025",
        venueHighlight: true,
        oral: "",
        status: "",
        title: "Precise, Fast, and Low-cost Concept Erasure in Value Space: Orthogonal Complement Matters",
        titleUrl: "https://arxiv.org/abs/2412.06143",
        authors: [
          "Yuan Wang*",
          "Ouxiang Li*",
          "Tingting Mu",
          "Yanbin Hao†",
          "Kuien Liu",
          "Xiang Wang",
          "Xiangnan He†"
        ],
        award: "",
        thumbnail: "assets/papers/adavd.png",
        thumbnailAlt: "Overview of Adaptive Value Decomposer (AdaVD)",
        links: [
          {
            label: "Paper",
            url: "https://openaccess.thecvf.com/content/CVPR2025/html/Wang_Precise_Fast_and_Low-cost_Concept_Erasure_in_Value_Space__CVPR_2025_paper.html"
          },
          { label: "arXiv", url: "https://arxiv.org/abs/2412.06143" },
          { label: "Code", url: "https://github.com/WYuan1001/AdaVD" }
        ],
        bibtex: `@inproceedings{wang2025precise,
  title={Precise, Fast, and Low-cost Concept Erasure in Value Space: Orthogonal Complement Matters},
  author={Wang, Yuan and Li, Ouxiang and Mu, Tingting and Hao, Yanbin and Liu, Kuien and Wang, Xiang and He, Xiangnan},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  pages={28759--28768},
  year={2025}
}`
      },

      // 9. CookingDiffusion (ACM TOMM 2025)
      {
        id: "pub-cooking",
        category: "control",
        categoryLabel: "Controllable Generation",
        venue: "ACM TOMM 2025",
        venueHighlight: true,
        oral: "",
        status: "",
        title: "CookingDiffusion: Cooking Procedural Image Generation with Stable Diffusion",
        titleUrl: "https://arxiv.org/abs/2501.09042",
        authors: [
          "Yuan Wang",
          "Bin Zhu",
          "Yanbin Hao",
          "Chong-Wah Ngo",
          "Yi Tan",
          "Xiang Wang"
        ],
        award: "",
        thumbnail: "assets/papers/cooking.png",
        thumbnailAlt: "Framework diagram of CookingDiffusion",
        links: [
          { label: "arXiv", url: "https://arxiv.org/abs/2501.09042" }
        ],
        bibtex: `@article{wang2025cookingdiffusion,
  title={CookingDiffusion: Cooking Procedural Image Generation with Stable Diffusion},
  author={Wang, Yuan and Zhu, Bin and Hao, Yanbin and Ngo, Chong-Wah and Tan, Yi and Wang, Xiang},
  journal={ACM Transactions on Multimedia Computing, Communications and Applications (TOMM)},
  year={2025}
}`
      }
    ]
  },

  /* --------------------------------------------------------------------------
     4. Experience 实习经历与教育背景
     -------------------------------------------------------------------------- */
  experience: {
    title: "Experience",
    groups: [
      {
        subhead: "Industry & Research Internships",
        items: [
          {
            org: "Alibaba — Happy Horse Team",
            shortName: "ALI",
            logo: "assets/logos/happyhorse.png",
            roleHtml: "Multimodal Algorithm Intern · Video Generation Post-Training",
            descHtml:
              "Core contributor to foundation model version iterations, responsible for PE RL and DiT RL.",
            date: "May 2026 — Present"
          },
          {
            org: "Kling AI, Kuaishou Technology",
            shortName: "KLING",
            logo: "assets/logos/kling.png",
            roleHtml: "Multimodal Algorithm Intern · Visual Generation Evaluation &amp; Video Reward Modeling",
            descHtml:
              "Led research on T2I &amp; T2V quality evaluation and reward modeling, producing DeScore (NeurIPS 2026), REACT (CVPR 2026), and T2I-CoReBench (ICLR 2026).",
            date: "Jun 2025 — May 2026"
          },
          {
            org: "Ping An Technology — Silicon Valley Research Lab",
            shortName: "PA",
            logo: "assets/logos/pingan.png",
            roleHtml: "Multimodal Algorithm Intern · Multimodal Technology Research Group",
            descHtml:
              "Responsible for the research and development of audio-driven portrait video generation systems.",
            date: "Sep 2023 — Jun 2024"
          }
        ]
      },
      {
        subhead: "Education",
        items: [
          {
            org: "University of Science and Technology of China (USTC)",
            shortName: "USTC",
            logo: "assets/logos/ustc.png",
            roleHtml: "Ph.D. Student in Cyberspace Security · School of Cyber Science and Technology",
            descHtml: `Advised by <a class="inline-link" href="https://xiangwang1223.github.io/" target="_blank" rel="noopener">Prof. Xiang Wang</a> and <a class="inline-link" href="http://staff.ustc.edu.cn/~hexn/" target="_blank" rel="noopener">Prof. Xiangnan He</a>.`,
            date: "Sep 2022 — Jul 2027"
          },
          {
            org: "Northwest A&F University (NWAFU)",
            shortName: "NWAFU",
            logo: "assets/logos/nwafu.png",
            roleHtml: "B.S. in Information and Computing Science",
            descHtml: "Rank: 1 / 64 · GPA: 3.95 / 4.00.",
            date: "Sep 2018 — Jul 2022"
          }
        ]
      }
    ]
  },

  /* --------------------------------------------------------------------------
     5. Honors & Services 荣誉奖项与学术服务
     -------------------------------------------------------------------------- */
  honorsAndServices: {
    title: "Honors & Services",
    honorsTitle: "Honors & Awards",
    honors: [
      { name: "National Scholarship", note: "", meta: "NWAFU" },
      { name: "Outstanding Graduate", note: "", meta: "NWAFU · 2022" }
    ],
    servicesTitle: "Academic Services",
    services: [
      {
        role: "Conference Reviewer",
        venues: "CVPR, NeurIPS, MM"
      },
      {
        role: "Invited Journal Reviewer",
        venues: "TMM, TOMM, TCSVT"
      }
    ]
  },

  /* --------------------------------------------------------------------------
     6. Footer 页脚
     -------------------------------------------------------------------------- */
  footer: {
    kicker: "Nice to meet you!",
    subtitle:
      "Open to research collaborations and discussions on post-training of visual generative models, agentic video generation, and Code2Video.",
    lastUpdated: "Last updated November 2026",
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=jCmA4IoAAAAJ" },
      { label: "GitHub", url: "https://github.com/WYuan1001" },
      { label: "Email", url: "mailto:wy1001@mail.ustc.edu.cn" }
    ]
  }
};

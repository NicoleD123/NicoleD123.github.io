/* =============================================================================
   research.js — 研究页内容。

   结构跟着 Nicole 自己的研究框架图走：中心是 neural mechanisms of affect，
   四个外圈是四条进路。RESEARCH_GROUPS 的顺序 = 页面顺序（I–IV 自动编号），
   按框架图从正上方顺时针排（Decisions → Affect–cognition → Representation → Methods）。

   内容以 Notion 页「个人网站content」第 4 节为准，2026-11-04 同步。
   ========================================================================== */

const RESEARCH_FIGURE = {
  src: "assets/img/research/research.png",
  alt: "Research framework: neural mechanisms of affect at the centre, " +
       "surrounded by decisions and behavior, affect–cognition interactions, " +
       "neural representation of affective experience, and fMRI methods and statistical modeling",
  caption: "My research interest road map — still taking shape as I am exploring ;)",
  // Label of the collapsible toggle shown right after the caption.
  noteLabel: "Read more",
  // Collapsed by default; may contain links. Use an array for several paragraphs.
  note:
    "One idea I like, the difference between research interests and research identity, is inspired by Richard Hamming’s <a href=\"https://gwern.net/doc/science/1986-hamming\" target=\"_blank\" rel=\"noopener\"><em>You and Your Research</em></a>. Topics change over a career, but what stays stable is the kind of question I am drawn to: for me, questions of neural mechanism. Affect is where I look because it links cognition to decision-making, acts both as a state and as a modifier of other systems, and sits where subjective experience meets measurable neural activity."
};

const RESEARCH_GROUPS = [
  {
    heading: "Decisions and behavior",
    blurb: "How affective responses translate into what people choose, share, and buy?",
    projects: [
      {
        title: "Affective and neural contributions to news sharing",
        status: "Manuscript in progress",
        question:
          "How are affective responses to news represented in the brain, and how do they contribute to decisions about what people share?",
        body: [
          "Participants read real news headlines in the scanner and decided which stories they wanted to read more about and which they would repost. I examine how neural responses during news consumption vary with self-reported valence, arousal, and positive and negative affect (PA and NA) using parametric modulation.",
          "The analysis is motivated by the Affect-Integration-Motivation (AIM) framework (<a href=\"https://pubmed.ncbi.nlm.nih.gov/25873038/\" target=\"_blank\" rel=\"noopener\">Samanez-Larkin &amp; Knutson, 2015</a>), with a focus on the nucleus accumbens (NAcc), medial prefrontal cortex (MPFC), and anterior insula, alongside regions implicated in social and self-referential processing (<a href=\"https://academic.oup.com/scan/article/18/1/nsad013/7069077\" target=\"_blank\" rel=\"noopener\">Scholz, Baek, &amp; Falk, 2023</a>). Spatial similarity between the resulting whole-brain maps and Neurosynth meta-analytic maps for 50 psychological terms provides converging evidence for these findings.",
          "I also compare affective estimates derived from three approaches: participants’ self-reported ratings, dictionary-based sentiment analysis (<a href=\"https://github.com/MikeThelwall/SentiStrength\" target=\"_blank\" rel=\"noopener\">SentiStrength</a>), and LLM-based ratings (GPT-4o)."
        ],
        tags: ["AFNI", "Hierarchical regression", "Parametric modulation", "Neurosynth",
               "Sentiment analysis", "LLM-based annotation"],
        links: [
          { label: "Poster · SNE 2026", href: "assets/posters/affpost_sne2026.pdf" }
        ]
      },
      {
        title: "Neural responses and aggregate demand",
        status: "Manuscript submitted",
        question:
          "Can neural responses predict what individuals choose—and reveal information about future behavior and aggregate demand that behavioral measures alone do not capture?",
        body: [
          "This line of work examines how neural responses during decision-making relate to behavior across multiple scales. I explore these questions through studies of vehicle purchases, movie demand, and fund investment decisions. At the individual level, I test whether neural responses to vehicles predict participants’ choices, including purchases measured longitudinally two years later, and when neural measures provide predictive information beyond participants’ stated preferences and other behavioral measures. At the aggregate level, I ask whether brain responses from a relatively small group can forecast broader market demand for vehicles and movies beyond behavioral measures and time-series benchmarks (ARIMA/SARIMA). The work is supported by the <a href=\"https://www.tri.global\" target=\"_blank\" rel=\"noopener\">Toyota Research Institute</a>."
        ],
        tags: ["AFNI", "FSL FLIRT", "Hierarchical regression", "Cross-validated classification",
               "Parametric modulators", "ARIMA", "Out-of-sample forecasting"],
        links: [
          { label: "Poster · SANS 2026 (vehicle choice & price)", href: "assets/posters/SANS26_poster.pdf" },
          { label: "Poster · SNE 2025 (vehicle demand forecasting)", href: "assets/posters/hakimi_poster_sne250925.pdf" },
          { label: "Poster · SNE 2025 (movie ISC)", href: "assets/posters/SNE_isc_25.pdf" },
          { label: "Poster · BAAS 2025 (fund investment)", href: "assets/posters/baas2025_facial_features.pdf" }
        ]
      }
    ]
  },

  {
    heading: "Affect–cognition interactions",
    blurb:
      "How cognitive processes shape affective responses—and, conversely, how affective and " +
      "arousal states shape cognition, for instance, how memory is organized across event boundaries.",
    projects: [
      {
        title: "Arousal and the organization of memory across event boundaries",
        status: "Completed",
        question:
          "Does a neural marker of phasic arousal at event boundaries track how memory is segmented—what stays in order and what is set apart?",
        body: [
          "Building on <a href=\"https://doi.org/10.1038/s41467-020-17851-9\" target=\"_blank\" rel=\"noopener\">Clewett, Gasser, and Davachi (2020)</a>, I used EEG to test whether the boundary-evoked P3—a putative correlate of phasic locus coeruleus–norepinephrine (LC–NE) arousal—indexes event segmentation in memory. Boundaries impaired temporal order memory and enhanced source memory, replicating the original behavioral pattern. Boundaries also evoked a centroparietal P3 that was reliable at the individual level, and in single-trial regressions, larger P3 responses predicted worse order memory across the boundary and better source memory for the boundary item.",
          "The boundaries in this study were neutral shifts in context. Related work shows that arousal at such boundaries is consistently linked to separating adjacent memories, whereas the effects of valence are asymmetric: negative shifts tend to separate events, while positive shifts can bind them together. Reappraisal can also create boundaries of its own. I hope to explore these topics further."
        ],
        tags: ["EEG", "ERP (P3)", "Single-trial regression"],
        links: [
          { label: "Poster · NEURON 2024", href: "assets/posters/Nicole_Jordan_NEURON_Poster.pdf" }
        ]
      },
      {
        title: "A neural signature of emotion regulation, and what it represents",
        status: "In progress",
        question:
          "Can a neural signature of reappraisal success generalize across independent datasets, and does it relate to how habitually people use reappraisal in daily life?",
        body: [
          "I derive a multivariate neural signature of reappraisal success and test how well it generalizes out of sample, across independent datasets and task contexts.",
          "I am also examining whether the expression of this neural signature is associated with participants’ habitual use of cognitive reappraisal in everyday life, asking whether the neural representation captures not only momentary regulation during the task, but also more stable reappraisal tendencies. The next step is to test generalization across stimulus formats by training the signature on static images and evaluating whether it transfers to dynamic stimuli."
        ],
        tags: ["MVPA", "Cross-dataset generalization", "Individual differences", "CANlab tools"],
        links: []
      },
      {
        title: "Grey matter, positivity bias, and anxiety across the lifespan",
        status: "Analysis",
        question:
          "How is grey matter density in the amygdala and hippocampus related to positivity bias and anxiety, and do these relationships differ across age groups?",
        body: [
          "In a related analysis using the <a href=\"https://cam-can.mrc-cbu.cam.ac.uk\" target=\"_blank\" rel=\"noopener\">CamCAN lifespan sample</a>, I estimate grey matter density in the amygdala and hippocampus with FSL FAST partial-volume maps and FreeSurfer. I use partial correlations within age groups to examine associations with positivity bias, anxiety, and an affective-experience composite."
        ],
        tags: ["FSL FAST", "FreeSurfer", "CamCAN", "Partial correlation", "HPC cluster"],
        links: []
      }
    ]
  },

  {
    heading: "Neural representation of affective experience",
    blurb:
      "How affective information is represented within and across brain regions, and which " +
      "aspects of these representations are shared across people and contexts.",
    // 这一组没有独立项目，用两段话说明它如何贯穿其他项目
    note: [
      "This question runs through my projects. In the news-sharing work, I examine how neural responses relate to self-reported valence, arousal, and positive and negative affect. In the work on neural responses and aggregate demand, I ask how neural measures capture information about individual choices and broader market demand that behavioral measures alone do not. In the emotion-regulation work, I ask what a neural signature of reappraisal success captures and how well it generalizes across datasets and task contexts.",
      "Across these studies, I am interested in how different forms of neural measurement help us understand affective experience—for example, what information is captured by a brain region’s average activity versus the spatial patterns within it. I also ask which aspects of these representations remain consistent across people and contexts, and which vary. I hope to understand how the organization of affective information in the brain helps explain what people feel, how they regulate those feelings, and how affect informs their decisions."
    ]
  },

  {
    heading: "fMRI methods and statistical modeling",
    // 这一组没有独立项目，用几段话代替项目卡
    note: [
      "Every thread above rests on the same toolkit, and building it is part of the research.",
      "I develop AFNI-based GLM pipelines with parametric modulators; whole-brain multivariate decoding and neural signature development (SVM, lasso-PCR) with cross-validation, permutation testing, and bootstrap inference; decomposition methods that separate what a brain region’s average activity carries from what the finer pattern within it carries; pair-wise inter-subject correlation (ISC) on naturalistic data; and time-series models as forecasting benchmarks.",
      "In graduate school, I hope to deepen this methodological training while pursuing more fundamental questions about how the brain represents affective states: for instance, at what levels of neural organization affective information is represented, how we can design tasks that better capture and distinguish these signals, and which aspects of their neural representation generalize across people, tasks, and samples."
    ],
    tags: ["AFNI", "FSL", "FreeSurfer", "CANlab tools", "SVM", "lasso-PCR", "ISC", "Python", "R", "HPC"]
  }
];

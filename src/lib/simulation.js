
const rules = [
  {
    keywords: ["smartphone", "phone"],
    branches: [
      {
        title: "Communication changes",
        category: "society",
        description: "People seek alternative ways to communicate.",
        time: "Immediate",
        children: [
          {
            title: "Traditional communication grows",
            category: "society",
            description: "Landlines and face-to-face conversations may become more important.",
            time: "Short-term"
          },
          {
            title: "New communication tools emerge",
            category: "technology",
            description: "Demand for alternative communication devices increases.",
            time: "Medium-term"
          }
        ]
      },
      {
        title: "Businesses adapt",
        category: "economy",
        description: "Businesses dependent on mobile apps explore alternatives.",
        time: "Short-term",
        children: [
          {
            title: "Offline services become important",
            category: "economy",
            description: "Physical services and alternative payment systems may grow.",
            time: "Medium-term"
          }
        ]
      },
      {
        title: "Daily habits shift",
        category: "lifestyle",
        description: "People change how they spend their time.",
        time: "Immediate",
        children: [
          {
            title: "Face-to-face interactions increase",
            category: "society",
            description: "Some communities rely more on in-person interactions.",
            time: "Long-term"
          }
        ]
      }
    ]
  },
  {
    keywords: ["internet", "online"],
    branches: [
      {
        title: "Communication is disrupted",
        category: "society",
        description: "Digital communication platforms become unavailable.",
        time: "Immediate",
        children: [
          {
            title: "Local communication networks emerge",
            category: "society",
            description: "Communities develop offline information-sharing systems.",
            time: "Short-term"
          }
        ]
      },
      {
        title: "Digital businesses struggle",
        category: "economy",
        description: "Internet-dependent businesses experience disruption.",
        time: "Immediate",
        children: [
          {
            title: "Offline alternatives gain importance",
            category: "economy",
            description: "Businesses experiment with offline processes.",
            time: "Medium-term"
          }
        ]
      },
      {
        title: "Information access changes",
        category: "technology",
        description: "People rely more on printed and broadcast information.",
        time: "Short-term",
        children: [
          {
            title: "Local information networks grow",
            category: "society",
            description: "Communities develop alternative information systems.",
            time: "Long-term"
          }
        ]
      }
    ]
  },
  {
    keywords: ["money", "currency"],
    branches: [
      {
        title: "Trade systems change",
        category: "economy",
        description: "People need alternative ways to exchange goods and services.",
        time: "Immediate",
        children: [
          {
            title: "Bartering becomes more common",
            category: "economy",
            description: "Direct exchanges of goods and services may increase.",
            time: "Short-term"
          }
        ]
      },
      {
        title: "Social structures shift",
        category: "society",
        description: "Communities explore new resource distribution systems.",
        time: "Medium-term",
        children: [
          {
            title: "Community resource sharing grows",
            category: "society",
            description: "Shared resource systems become more important.",
            time: "Long-term"
          }
        ]
      }
    ]
  },
  {
    keywords: ["earlier", "wake up", "sleep"],
    branches: [
      {
        title: "Daily schedules shift",
        category: "lifestyle",
        description: "People reorganize their daily routines.",
        time: "Immediate",
        children: [
          {
            title: "Morning activity increases",
            category: "society",
            description: "More people may use public spaces earlier.",
            time: "Short-term"
          }
        ]
      },
      {
        title: "Businesses adjust their hours",
        category: "economy",
        description: "Businesses respond to changing customer schedules.",
        time: "Short-term",
        children: [
          {
            title: "Staffing patterns change",
            category: "economy",
            description: "Employers experiment with different working hours.",
            time: "Medium-term"
          }
        ]
      }
    ]
  },
  {
    keywords: ["school", "education", "financial literacy"],
    branches: [
      {
        title: "Education changes",
        category: "education",
        description: "Schools introduce new concepts into their curriculum.",
        time: "Short-term",
        children: [
          {
            title: "Learning habits evolve",
            category: "education",
            description: "Students develop new skills earlier.",
            time: "Medium-term"
          }
        ]
      }
    ]
  }
];

export function generateScenario(prompt) {
  const normalized = prompt.toLowerCase();

  const matchingRule = rules.find(rule =>
    rule.keywords.some(keyword => normalized.includes(keyword))
  );

  const branches = matchingRule?.branches ?? [
    {
      title: "Society adapts",
      category: "society",
      description: "People and communities respond to the change.",
      time: "Short-term",
      children: [
        {
          title: "New social habits emerge",
          category: "lifestyle",
          description: "People develop alternative routines.",
          time: "Medium-term"
        }
      ]
    },
    {
      title: "Technology responds",
      category: "technology",
      description: "New technological solutions may emerge.",
      time: "Medium-term",
      children: [
        {
          title: "New innovations develop",
          category: "technology",
          description: "Organizations explore alternative solutions.",
          time: "Long-term"
        }
      ]
    },
    {
      title: "Economic effects appear",
      category: "economy",
      description: "Businesses and consumers adjust their behavior.",
      time: "Short-term",
      children: [
        {
          title: "Industries adapt",
          category: "economy",
          description: "Industries experiment with new operating models.",
          time: "Long-term"
        }
      ]
    }
  ];

  return {
    nodes: [
      {
        id: "root",
        title: prompt,
        category: "initial",
        description: "The initial hypothetical change.",
        time: "Starting point",
        level: 0,
        children: branches
      },
      ...branches.map((branch, index) => ({
        ...branch,
        id: `branch-${index}`,
        level: 1
      }))
    ],
    edges: branches.map((branch, index) => ({
      id: `edge-${index}`,
      source: "root",
      target: `branch-${index}`
    }))
  };
}

export function expandScenario(node) {
  return (node.children || []).map((child, index) => ({
    ...child,
    id: `${node.id}-child-${index}`,
    level: (node.level || 1) + 1,
    children: child.children || []
  }));
}

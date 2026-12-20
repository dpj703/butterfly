
const scenarioTemplates = [
  {
    keywords: ["smartphone", "phone", "mobile"],
    branches: [
      {
        title: "Communication transforms",
        category: "society",
        description: "People begin relying on alternative ways to communicate.",
        time: "Immediate",
        children: [
          {
            title: "Face-to-face interactions increase",
            category: "society",
            description: "Communities may spend more time communicating in person.",
            time: "Short-term",
            children: [
              {
                title: "Public gathering spaces become more important",
                category: "lifestyle",
                description: "Parks, libraries and community centers could become more popular meeting places.",
                time: "Long-term"
              },
              {
                title: "Social relationships change",
                category: "society",
                description: "People may develop stronger local relationships while losing some distant connections.",
                time: "Long-term"
              }
            ]
          },
          {
            title: "Alternative communication tools emerge",
            category: "technology",
            description: "Companies experiment with new communication devices.",
            time: "Medium-term",
            children: [
              {
                title: "A new communication industry develops",
                category: "economy",
                description: "New businesses compete to replace smartphone functionality.",
                time: "Long-term"
              }
            ]
          }
        ]
      },
      {
        title: "Businesses adapt",
        category: "economy",
        description: "Businesses that depend on mobile applications explore alternatives.",
        time: "Short-term",
        children: [
          {
            title: "Offline services become valuable",
            category: "economy",
            description: "Physical services and in-person transactions may become more popular.",
            time: "Medium-term",
            children: [
              {
                title: "Shopping districts evolve",
                category: "lifestyle",
                description: "Some cities may see increased demand for accessible shopping districts.",
                time: "Long-term"
              }
            ]
          }
        ]
      },
      {
        title: "Entertainment changes",
        category: "lifestyle",
        description: "People search for alternatives to mobile entertainment.",
        time: "Immediate",
        children: [
          {
            title: "Traditional hobbies return",
            category: "lifestyle",
            description: "Books, board games and outdoor activities may become more attractive.",
            time: "Short-term",
            children: [
              {
                title: "Local hobby communities grow",
                category: "society",
                description: "Interest-based clubs and local communities may expand.",
                time: "Long-term"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    keywords: ["internet", "online", "wifi"],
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
            time: "Short-term",
            children: [
              {
                title: "Neighborhood communities strengthen",
                category: "society",
                description: "Local groups become important sources of information.",
                time: "Long-term"
              }
            ]
          }
        ]
      },
      {
        title: "Digital businesses struggle",
        category: "economy",
        description: "Internet-dependent businesses experience major disruption.",
        time: "Immediate",
        children: [
          {
            title: "Offline alternatives gain importance",
            category: "economy",
            description: "Businesses experiment with physical and paper-based processes.",
            time: "Medium-term",
            children: [
              {
                title: "Business models transform",
                category: "economy",
                description: "Companies redesign how they reach and serve customers.",
                time: "Long-term"
              }
            ]
          }
        ]
      },
      {
        title: "Education transforms",
        category: "education",
        description: "Students and teachers explore alternative learning methods.",
        time: "Short-term",
        children: [
          {
            title: "Libraries become learning hubs",
            category: "education",
            description: "Physical learning resources become more valuable.",
            time: "Medium-term",
            children: [
              {
                title: "Community education expands",
                category: "education",
                description: "Local learning groups and workshops become more common.",
                time: "Long-term"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    keywords: ["money", "currency", "cash"],
    branches: [
      {
        title: "Trade systems transform",
        category: "economy",
        description: "People need alternative ways to exchange goods and services.",
        time: "Immediate",
        children: [
          {
            title: "Bartering becomes more common",
            category: "economy",
            description: "People directly exchange goods and services.",
            time: "Short-term",
            children: [
              {
                title: "Community exchange networks develop",
                category: "society",
                description: "Local communities organize systems for sharing resources.",
                time: "Long-term"
              }
            ]
          }
        ]
      },
      {
        title: "Social structures change",
        category: "society",
        description: "Communities reconsider how resources are distributed.",
        time: "Medium-term",
        children: [
          {
            title: "Resource-sharing communities grow",
            category: "society",
            description: "Shared ownership and community support become more important.",
            time: "Long-term",
            children: [
              {
                title: "New economic systems emerge",
                category: "economy",
                description: "Communities experiment with alternative ways to organize resources.",
                time: "Long-term"
              }
            ]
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
        description: "Schools introduce new subjects and learning methods.",
        time: "Short-term",
        children: [
          {
            title: "Students develop new skills",
            category: "education",
            description: "Students gain practical knowledge earlier.",
            time: "Medium-term",
            children: [
              {
                title: "Career choices evolve",
                category: "economy",
                description: "Students may make different career and financial decisions.",
                time: "Long-term"
              }
            ]
          }
        ]
      },
      {
        title: "Teaching methods evolve",
        category: "society",
        description: "Teachers experiment with practical and interactive lessons.",
        time: "Short-term",
        children: [
          {
            title: "Learning becomes more practical",
            category: "education",
            description: "Students apply classroom concepts to everyday decisions.",
            time: "Medium-term"
          }
        ]
      }
    ]
  },
  {
    keywords: ["sleep", "earlier", "wake up"],
    branches: [
      {
        title: "Daily routines change",
        category: "lifestyle",
        description: "People reorganize their schedules.",
        time: "Immediate",
        children: [
          {
            title: "Morning activity increases",
            category: "society",
            description: "More people may use public spaces earlier.",
            time: "Short-term",
            children: [
              {
                title: "Cities adjust public services",
                category: "society",
                description: "Transport and public facilities may adjust operating hours.",
                time: "Long-term"
              }
            ]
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
            time: "Medium-term",
            children: [
              {
                title: "Flexible work becomes more common",
                category: "lifestyle",
                description: "Organizations reconsider traditional working schedules.",
                time: "Long-term"
              }
            ]
          }
        ]
      }
    ]
  }
];

const fallbackBranches = [
  {
    title: "Society adapts",
    category: "society",
    description: "People and communities respond to the hypothetical change.",
    time: "Short-term",
    children: [
      {
        title: "New social habits emerge",
        category: "lifestyle",
        description: "People develop different routines and behaviors.",
        time: "Medium-term",
        children: [
          {
            title: "Cultural expectations evolve",
            category: "society",
            description: "Communities gradually adjust their expectations and traditions.",
            time: "Long-term"
          }
        ]
      }
    ]
  },
  {
    title: "Technology responds",
    category: "technology",
    description: "Innovators explore new technological solutions.",
    time: "Medium-term",
    children: [
      {
        title: "New innovations develop",
        category: "technology",
        description: "Organizations experiment with alternative solutions.",
        time: "Long-term",
        children: [
          {
            title: "Entire industries transform",
            category: "economy",
            description: "New products and services reshape existing industries.",
            time: "Long-term"
          }
        ]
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
        description: "Businesses explore alternative operating models.",
        time: "Medium-term",
        children: [
          {
            title: "New markets emerge",
            category: "economy",
            description: "New opportunities develop as demand changes.",
            time: "Long-term"
          }
        ]
      }
    ]
  }
];

export function generateScenario(prompt) {
  const normalized = prompt.toLowerCase();

  const matchingTemplate = scenarioTemplates.find(template =>
    template.keywords.some(keyword =>
      normalized.includes(keyword)
    )
  );

  const branches = matchingTemplate
    ? matchingTemplate.branches
    : fallbackBranches;

  const root = {
    id: "root",
    title: prompt,
    category: "initial",
    description: "The original hypothetical change that starts this simulation.",
    time: "Starting point",
    level: 0,
    children: branches
  };

  const nodes = [root];
  const edges = [];

  function addChildren(parent, children, level) {
    children.forEach((child, index) => {
      const node = {
        ...child,
        id: `${parent.id}-child-${index}`,
        level,
        children: child.children || []
      };

      nodes.push(node);

      edges.push({
        id: `edge-${parent.id}-${node.id}`,
        source: parent.id,
        target: node.id
      });

      addChildren(node, node.children, level + 1);
    });
  }

  addChildren(root, branches, 1);

  return { nodes, edges };
}

export function expandScenario(node) {
  return (node.children || []).map((child, index) => ({
    ...child,
    id: `${node.id}-child-${index}`,
    level: (node.level || 0) + 1,
    children: child.children || []
  }));
}

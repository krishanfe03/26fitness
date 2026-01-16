// data/multiplepagedemo.js
// Per-tenant data for the "multiplepagedemo" template.

module.exports = {
  hero: {
    title: "Multiple Page Demo Site",
    subtitle: "One deployment, many client templates.",
    ctaText: "View Our Services"
  },
  services: [
    {
      name: "Personal Training",
      description: "1-to-1 coaching to help you reach your goals faster.",
      icon: "💪"
    },
    {
      name: "Group Classes",
      description: "High energy classes for strength, cardio and flexibility.",
      icon: "👯‍♀️"
    },
    {
      name: "Nutrition Planning",
      description: "Customized diet plans tailored to your lifestyle.",
      icon: "🥗"
    }
  ],
  about: {
    title: "About Our Demo Gym",
    text: "This is a demo multi-page template powered by Node.js, Express, Nunjucks and per-template data.js files.",
    highlights: [
      "Multi-tenant friendly",
      "Templates stay mostly unchanged",
      "Dynamic content from data.js"
    ]
  },
  stats: {
    members: 5138,
    trainers: 24,
    locations: 3
  }
};

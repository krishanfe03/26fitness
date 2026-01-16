// data/demo.js
// Example data for the "demo" template

module.exports = {
  hero: {
    title: "Demo Hero (Node + Nunjucks)",
    subtitle: "Multi-tenant templates with per-client data.js",
    imageUrl: "/templates/demo/assets/images/hero.jpg"
  },
  // You can add more sections, matching what you use in the template:
  about: {
    heading: "About Our Demo Client",
    text: "This content comes from data/demo.js, not hard-coded HTML."
  },
  stats: {
    users: 5138,
    projects: 128,
    uptime: "99.9%"
  }
};


// routes/admin/gymfit.js
const fs = require("fs");
const path = require("path");

module.exports = (req, res) => {
  const dataPath = path.join(__dirname, "../../data/gymfit.js");

  delete require.cache[require.resolve(dataPath)];
  const data = require(dataPath);

  if (req.method === "POST") {
    Object.keys(req.body).forEach((group) => {
      data[group] = { ...(data[group] || {}), ...req.body[group] };
    });

    fs.writeFileSync(
      dataPath,
      "module.exports = " + JSON.stringify(data, null, 2),
      "utf8"
    );

    return res.redirect("/admin/gymfit");
  }

  res.render("admin/common/template-edit", {
    templateName: "gymfit",
    data
  });
};

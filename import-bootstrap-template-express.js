// import-bootstrap-template-express.js
// Use: node import-bootstrap-template-express.js
//
// Enhancements:
// 1. Still rewrites asset src/href for CSS/JS/images/fonts/etc.
// 2. ALSO rewrites links to other HTML pages (services.html, about.html, etc.)
//    to template-aware routes: /<templateName>/services, /<templateName>/about, etc.
// 3. Handles inline styles like style="background-image:url('images/x.jpg')".
// 4. Handles asset paths starting with /assets/... or /images/... (leading slash).
// 5. Generates Nunjucks views for ALL root-level .html files in the template
//    (index.html, services.html, contact.html, ...), so you can support multi-page templates.

const fs = require("fs");
const path = require("path");
const readline = require("readline");

function prompt(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (ans) => {
      rl.close();
      resolve(ans.trim());
    });
  });
}

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    for (const child of fs.readdirSync(src)) {
      copyRecursive(path.join(src, child), path.join(dest, child));
    }
  } else {
    // Just copy bytes, do NOT modify fonts/images/etc.
    fs.copyFileSync(src, dest);
  }
}

/**
 * Rewrite asset and page paths inside HTML for a specific template.
 *
 * Handles:
 *  - src/href pointing to assets (css/js/img/images/fonts/static/vendor/plugins/media)
 *  - src/href pointing to other .html pages (about.html, services.html, etc.)
 *  - inline style="...url('images/bg.jpg')..." background images
 *  - asset paths with leading "/" like /assets/css/style.css, /images/logo.png
 *
 * For multi-page templates:
 *  - href="index.html"      -> "/<templateName>"
 *  - href="./index.html"    -> "/<templateName>"
 *  - href="services.html"   -> "/<templateName>/services"
 *  - href="pages/team.html" -> "/<templateName>/team"
 */
function rewriteHtmlAssetPathsForExpress(html, templateName) {
  const assetsBase = `/templates/${templateName}`;

  // 1) Rewrite src/href attributes
  html = html.replace(
    /(src|href)\s*=\s*["']([^"'>#]+)["']/gi,
    (match, attr, val) => {
      // Ignore external URLs, data URIs, mailto, tel, javascript:, and anchors
      if (/^(https?:\/\/|\/\/|data:|mailto:|tel:|javascript:)/i.test(val)) {
        return match;
      }

      // Normalize slightly (keep leading slash for now so we can decide)
      let cleanVal = val.replace(/^\.\//, ""); // remove leading "./" if present

      // ---- A) HTML page links (.html / .htm) -> template routes ----
      if (/\.(html?|HTML?)$/.test(cleanVal)) {
        // remove any leading slashes for page name handling
        cleanVal = cleanVal.replace(/^\/+/, "");
        // e.g. "services.html" or "pages/services.html"
        const parsed = path.parse(cleanVal);
        const base = parsed.name; // "services" or "index"

        let routePath;
        if (base.toLowerCase() === "index") {
          // index.html -> /<templateName>
          routePath = `/${templateName}`;
        } else {
          // other.html -> /<templateName>/other
          routePath = `/${templateName}/${base}`;
        }
        return `${attr}="${routePath}"`;
      }

      // ---- B) Asset paths (CSS/JS/images/fonts/etc.), with or without leading "/" ----
      // After we handled .html links above, treat remaining as assets
      if (
        /^\/?assets\//i.test(cleanVal) ||
        /^\/?(css|js|img|images|fonts|static|vendor|plugins|media)\//i.test(cleanVal)
      ) {
        // remove leading slashes
        cleanVal = cleanVal.replace(/^\/+/, "");
        return `${attr}="${assetsBase}/${cleanVal}"`;
      }

      // For anything else (e.g., "api/something", or custom relative URLs),
      // keep the original untouched.
      return match;
    }
  );

  // 2) Rewrite inline styles that contain url(...)
  // Support both style="..." and style='...'
  html = html.replace(
    /style\s*=\s*(['"])(.*?)\1/gi,
    (m, quote, styleContent) => {
      const newStyle = styleContent.replace(
        /url\((['"]?)([^'")]+)\1\)/gi,
        (mm, q, val) => {
          // Ignore external or anchor URLs
          if (/^(https?:\/\/|\/\/|data:|#)/i.test(val)) {
            return mm;
          }

          let cleanVal = val.replace(/^\.\//, "");

          if (
            /^\/?assets\//i.test(cleanVal) ||
            /^\/?(img|images|media|static|vendor|plugins)\//i.test(cleanVal)
          ) {
            cleanVal = cleanVal.replace(/^\/+/, "");
            return `url('${assetsBase}/${cleanVal}')`;
          }

          return mm;
        }
      );
      return `style=${quote}${newStyle}${quote}`;
    }
  );

  return html;
}

/**
 * Find all root-level HTML files in the provided folder.
 * E.g. index.html, services.html, about.html, contact.html, etc.
 */
function findRootHtmlFiles(srcPath) {
  return fs
    .readdirSync(srcPath)
    .filter((f) => f.toLowerCase().endsWith(".html"));
}

/**
 * For legacy reasons we still pick a "main" HTML file
 * (usually index.html) to mention in comments/logs.
 */
function findMainHtml(srcPath) {
  const candidate = path.join(srcPath, "index.html");
  if (fs.existsSync(candidate)) return candidate;

  const htmlFile = findRootHtmlFiles(srcPath)[0];
  return htmlFile ? path.join(srcPath, htmlFile) : null;
}


/* ================= ADMIN ENHANCEMENTS (NEW, STRUCTURE-INDEPENDENT) ================= */

/**
 * Generate a GENERIC admin schema (no assumptions about template structure)
 */
function generateGenericAdminSchema(templateName) {
  const schemaDir = path.join("admin-schema");
  if (!fs.existsSync(schemaDir)) fs.mkdirSync(schemaDir, { recursive: true });

  const schemaPath = path.join(schemaDir, `${templateName}.schema.json`);

  const schema = {
    template: templateName,
    editableGroups: {
      content: { type: "text" },
      images: { type: "image" },
      links: { type: "link" },
      misc: { type: "any" }
    }
  };

  fs.writeFileSync(schemaPath, JSON.stringify(schema, null, 2), "utf8");
  console.log(`Admin schema created: ${schemaPath}`);
}

/**
 * Generate admin route UNCONDITIONALLY (no <section id> dependency)
 */
function generateAdminRoute(templateName) {
  const routesDir = path.join("routes", "admin");
  if (!fs.existsSync(routesDir)) fs.mkdirSync(routesDir, { recursive: true });

  const routePath = path.join(routesDir, `${templateName}.js`);
  if (fs.existsSync(routePath)) return;

  const content = `
// routes/admin/${templateName}.js
const fs = require("fs");
const path = require("path");

module.exports = (req, res) => {
  const dataPath = path.join(__dirname, "../../data/${templateName}.js");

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

    return res.redirect("/admin/${templateName}");
  }

  res.render("admin/common/template-edit", {
    templateName: "${templateName}",
    data
  });
};
`;
  fs.writeFileSync(routePath, content, "utf8");
  console.log(`Admin route created: ${routePath}`);
}

/**
 * Extract editable content from HTML
 * This does NOT modify HTML, only reads it.
 */
function extractEditableContent(html) {
  const content = {};
  const images = {};
  const links = {};

  let hCount = 1, pCount = 1, imgCount = 1, linkCount = 1;

  // Headings
  html.replace(/<h[1-6][^>]*>(.*?)<\/h[1-6]>/gi, (_, text) => {
    const key = `heading_${hCount++}`;
    content[key] = text.replace(/<[^>]+>/g, "").trim();
  });

  // Paragraphs
  html.replace(/<p[^>]*>(.*?)<\/p>/gi, (_, text) => {
    const key = `paragraph_${pCount++}`;
    content[key] = text.replace(/<[^>]+>/g, "").trim();
  });

  // Images
  html.replace(/<img[^>]+src=["']([^"']+)["']/gi, (_, src) => {
    const key = `image_${imgCount++}`;
    images[key] = src;
  });

  // Links
  html.replace(/<a[^>]+href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gi, (_, href, text) => {
    const key = `link_${linkCount++}`;
    links[key] = {
      text: text.replace(/<[^>]+>/g, "").trim(),
      href
    };
  });

  // Background images
  html.replace(/background-image\s*:\s*url\((['"]?)([^'")]+)\1\)/gi, (_, __, url) => {
    const key = `bg_${imgCount++}`;
    images[key] = url;
  });

  return { content, images, links };
}




async function main() {
  const srcPath = await prompt("Full path to your unzipped Bootstrap template folder: ");
  const templateNameInput = await prompt("Template name (e.g. malfit, TF1, client1): ");
  const templateName = templateNameInput.trim();

  if (!fs.existsSync(srcPath)) {
    console.error("Source path does not exist.");
    process.exit(1);
  }

  // 1) Collect ALL root-level HTML files (multi-page support)
  const htmlFiles = findRootHtmlFiles(srcPath);
  if (!htmlFiles.length) {
    console.error("No .html files found in the source folder.");
    process.exit(2);
  }

  const mainHtmlPath = findMainHtml(srcPath);

  // 2) Prepare destination folders
  const viewsBase = path.join("views", "templates", templateName);
  const publicBase = path.join("public", "templates", templateName);

  fs.rmSync(viewsBase, { recursive: true, force: true });
  fs.rmSync(publicBase, { recursive: true, force: true });

  fs.mkdirSync(viewsBase, { recursive: true });
  fs.mkdirSync(publicBase, { recursive: true });

  // 3) Copy ALL non-HTML files into public/templates/<templateName>/*
  for (const entry of fs.readdirSync(srcPath)) {
    const entryPath = path.join(srcPath, entry);
    const stat = fs.statSync(entryPath);

    if (stat.isDirectory()) {
      copyRecursive(entryPath, path.join(publicBase, entry));
    } else if (!entry.toLowerCase().endsWith(".html")) {
      copyRecursive(entryPath, path.join(publicBase, entry));
    }
  }

  // 4) Convert EACH root-level .html file into a corresponding .njk view
  for (const htmlFile of htmlFiles) {
    const fullHtmlPath = path.join(srcPath, htmlFile);
    const rawHtml = fs.readFileSync(fullHtmlPath, "utf8");
    try{
        const extracted = extractEditableContent(rawHtml);
        const dataFileJs = path.join("data", `${templateName}.js`);
        if (!fs.existsSync(dataFileJs)) {
            fs.writeFileSync(
           dataFileJs,
            "module.exports = " + JSON.stringify(extracted, null, 2),
            "utf8"
            );
        console.log("Data file populated with extracted content.");
       }
    }
    catch(ex){
    console.log(ex + "Error in extracting HTML Index contents");
    }
    const rewritten = rewriteHtmlAssetPathsForExpress(rawHtml, templateName);

    const parsed = path.parse(htmlFile);
    const baseName = parsed.name; // e.g., "index", "services", "about"

    const njkPath = path.join(viewsBase, `${baseName}.njk`);

    // Suggest the route in comments:
    let suggestedRoute;
    if (baseName.toLowerCase() === "index") {
      suggestedRoute = `/${templateName}`;
    } else {
      suggestedRoute = `/${templateName}/${baseName}`;
    }

    const njkContent = `{# Auto-generated from ${fullHtmlPath}
   Template name: ${templateName}
   Page: ${baseName}
   Assets are served from /templates/${templateName}/...

   Suggested Express routes:
     - GET ${suggestedRoute}
       Renders: views/templates/${templateName}/${baseName}.njk

   In server.js you might use e.g.:

     app.get('/:templateName', (req, res) => {
       const templateName = req.params.templateName.toLowerCase();
       const tplRel = 'templates/' + templateName + '/index.njk';
       const data = loadTemplateData(templateName);
       res.render(tplRel, { data, templateName });
     });

     app.get('/:templateName/:pageName', (req, res) => {
       const templateName = req.params.templateName.toLowerCase();
       const pageName = req.params.pageName.toLowerCase(); // e.g. "services"
       const tplRel = 'templates/' + templateName + '/' + pageName + '.njk';
       const data = loadTemplateData(templateName);
       res.render(tplRel, { data, templateName });
     });

   You can now use Nunjucks variables like {{ data.hero.title }} inside this template.
#}
${rewritten}
`;

    fs.writeFileSync(njkPath, njkContent, "utf8");
    console.log(`View created: ${njkPath}`);
  }

  // 5) Create data/<templateName>.js (per-template data) if not exists
  const dataDir = path.join("data");
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

  const dataFileJs = path.join(dataDir, `${templateName}.js`);
  if (!fs.existsSync(dataFileJs)) {
    const dataJsContent = `// data/${templateName}.js
// Per-tenant data for template "${templateName}".
// Update this object to change content for this client.

module.exports = {
  hero: {
    title: "Sample Hero Title for ${templateName}",
    subtitle: "Sample subtitle text for ${templateName}",
    imageUrl: "/templates/${templateName}/assets/images/hero.jpg"
  }
  // Add more sections as needed, e.g. features, pricing, testimonials...
};
`;
    fs.writeFileSync(dataFileJs, dataJsContent, "utf8");
    console.log(`Data file created: ${dataFileJs}`);
  }

  console.log("Assets copied to:", publicBase);
  console.log();
  console.log("Next steps:");
  console.log(`  - Ensure your server.js has routes for "/:templateName" and "/:templateName/:pageName" as shown in the comments.`);
  console.log(`  - Start the server with "npm start" and open: http://localhost:3000/${templateName}`);

  // ===== ADMIN ENHANCEMENTS HOOK =====
  // Detect sections from main HTML and generate admin files
  generateGenericAdminSchema(templateName);																																					
  generateAdminRoute(templateName);

  console.log(`Template "${templateName}" imported with admin support.`);

  console.log("Admin enhancements completed.");

}

main().catch((err) => {
  console.error("Unexpected error:", err);
  process.exit(1);
});

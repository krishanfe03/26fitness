Deployment (Production)

You can deploy this Node app to:

A Linux VM (Ubuntu), Windows Server, etc.

Services like Render, Railway, Azure App Service, AWS Elastic Beanstalk, etc.

General guidelines:

Install Node & npm on the server.

Clone or upload your project.

Run:

npm install
NODE_ENV=production node server.js


Put it behind a reverse proxy (Nginx / IIS / Apache) that:

Listens on port 80/443.

Proxies traffic to http://localhost:3000.

For process management, use pm2:

npm install -g pm2
pm2 start server.js --name multi-template
pm2 save
pm2 startup

9. Multi-tenant usage pattern

Client A → templateName = "malfit" → uses:

views/templates/malfit/index.njk

public/templates/malfit/assets/...

data/malfit.js

Client B → templateName = "tf1" → uses:

views/templates/tf1/index.njk

public/templates/tf1/assets/...

data/tf1.js

Same deployment, different URLs:

/malfit

/tf1

/z10

etc.

You can even add auth/routing logic later to map tenants by domain or token.
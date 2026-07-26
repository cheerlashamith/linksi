import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.join(__dirname, '..');
const SRC_DIR = path.join(PROJECT_ROOT, 'src');
const DOCS_DIR = path.join(PROJECT_ROOT, 'docs');

function getFiles(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getFiles(filePath, files);
    } else {
      files.push(filePath);
    }
  }
  return files;
}

function parseDependencies() {
  const pkgPath = path.join(PROJECT_ROOT, 'package.json');
  if (!fs.existsSync(pkgPath)) return [];
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  return Object.keys(pkg.dependencies || {}).concat(Object.keys(pkg.devDependencies || {}));
}

function analyzeProject() {
  const allFiles = getFiles(SRC_DIR);
  const components = [];
  const services = []; // we consider contexts/utils as services
  const mockDb = ['mockUsers (in AuthContext.tsx)'];
  
  for (const file of allFiles) {
    const relPath = path.relative(SRC_DIR, file).replace(/\\/g, '/');
    if (relPath.includes('components/')) {
       components.push(relPath);
    } else if (relPath.includes('contexts/') || relPath.includes('utils/')) {
       services.push(relPath);
    }
  }
  
  return {
     components,
     services,
     mockDb,
     dependencies: parseDependencies(),
  };
}

function generateJSON(data) {
  if (!fs.existsSync(DOCS_DIR)) fs.mkdirSync(DOCS_DIR, { recursive: true });
  fs.writeFileSync(path.join(DOCS_DIR, 'architecture_graph.json'), JSON.stringify(data, null, 2));
}

function generateMarkdown(data) {
  let md = `# LinkSi Architecture Summary\n\n`;
  
  md += `## Components (${data.components.length})\n`;
  data.components.slice(0, 50).forEach(c => md += `- ${c}\n`);
  if (data.components.length > 50) md += `- ... and ${data.components.length - 50} more\n`;
  
  md += `\n## Services & Contexts\n`;
  data.services.forEach(s => md += `- ${s}\n`);
  
  md += `\n## Mock Database (Frontend Only)\n`;
  data.mockDb.forEach(db => md += `- ${db}\n`);
  
  md += `\n## Dependencies\n`;
  data.dependencies.slice(0, 20).forEach(d => md += `- ${d}\n`);
  if (data.dependencies.length > 20) md += `- ... and ${data.dependencies.length - 20} more\n`;
  
  if (!fs.existsSync(DOCS_DIR)) fs.mkdirSync(DOCS_DIR, { recursive: true });
  fs.writeFileSync(path.join(DOCS_DIR, 'architecture_summary.md'), md);
}

function generateMermaid(data) {
  let mermaid = `\`\`\`mermaid\ngraph TD\n`;
  mermaid += `  subgraph Frontend_Components\n`;
  // Group components by folder if possible
  const categories = {};
  data.components.forEach(c => {
    const parts = c.split('/');
    const folder = parts.length > 2 ? parts[2] : 'other'; // app/components/folder/...
    const name = parts[parts.length - 1].split('.')[0];
    if (!categories[folder]) categories[folder] = [];
    categories[folder].push(name);
  });
  
  Object.keys(categories).forEach(folder => {
    mermaid += `    subgraph ${folder}\n`;
    categories[folder].slice(0, 10).forEach(name => { // limit to avoid massive graph
      mermaid += `      ${name.replace(/[^a-zA-Z0-9]/g, '')}[${name}]\n`;
    });
    mermaid += `    end\n`;
  });
  mermaid += `  end\n\n`;
  
  mermaid += `  subgraph Services\n`;
  data.services.forEach(s => {
    const name = path.basename(s, path.extname(s));
    mermaid += `    ${name.replace(/[^a-zA-Z0-9]/g, '')}Service[${name}]\n`;
  });
  mermaid += `  end\n\n`;
  
  mermaid += `  subgraph Data\n`;
  data.mockDb.forEach(db => {
    mermaid += `    MockDB[${db.split(' ')[0]}]\n`;
  });
  mermaid += `  end\n\n`;
  
  mermaid += `  Frontend_Components --> Services\n`;
  mermaid += `  Services --> MockDB\n`;
  mermaid += `\`\`\`\n`;
  
  if (!fs.existsSync(DOCS_DIR)) fs.mkdirSync(DOCS_DIR, { recursive: true });
  fs.writeFileSync(path.join(DOCS_DIR, 'architecture_graph.md'), mermaid);
}

function main() {
  console.log('Analyzing project...');
  const data = analyzeProject();
  console.log('Generating JSON graph...');
  generateJSON(data);
  console.log('Generating Markdown summary...');
  generateMarkdown(data);
  console.log('Generating Mermaid graph...');
  generateMermaid(data);
  console.log('Done!');
}

main();

import chokidar from 'chokidar';
import { exec } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.join(__dirname, '..');
const SRC_DIR = path.join(PROJECT_ROOT, 'src');

console.log(`Watching for changes in ${SRC_DIR}...`);

const watcher = chokidar.watch(SRC_DIR, {
  ignored: /(^|[\/\\])\../, // ignore dotfiles
  persistent: true
});

let isRunning = false;
let pendingRun = false;

function runGenerator() {
  if (isRunning) {
    pendingRun = true;
    return;
  }
  
  isRunning = true;
  console.log('Detected change. Rebuilding knowledge graph...');
  
  exec('npm run graph:build', { cwd: PROJECT_ROOT }, (error, stdout, stderr) => {
    isRunning = false;
    if (error) {
      console.error(`Error building graph: ${error.message}`);
      return;
    }
    if (stderr) {
      console.error(`Graph builder stderr: ${stderr}`);
    }
    console.log(stdout);
    
    if (pendingRun) {
      pendingRun = false;
      runGenerator();
    }
  });
}

// Initial run
runGenerator();

watcher
  .on('add', () => runGenerator())
  .on('change', () => runGenerator())
  .on('unlink', () => runGenerator());

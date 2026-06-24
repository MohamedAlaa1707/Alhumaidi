const { execSync } = require('child_process');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');

function stopPort3000() {
  try {
    const output = execSync('netstat -ano | findstr :3000', {
      cwd: projectRoot,
      stdio: ['ignore', 'pipe', 'ignore'],
      encoding: 'utf8',
      shell: 'cmd.exe',
    });

    const pids = new Set();
    for (const line of output.split(/\r?\n/)) {
      if (!line.includes('LISTENING')) continue;
      const parts = line.trim().split(/\s+/);
      const pid = parts[parts.length - 1];
      if (/^\d+$/.test(pid)) pids.add(pid);
    }

    if (pids.size === 0) {
      console.log('No process is listening on port 3000.');
      return;
    }

    for (const pid of pids) {
      try {
        execSync(`taskkill /F /PID ${pid}`, {
          cwd: projectRoot,
          stdio: 'ignore',
          shell: 'cmd.exe',
        });
        console.log(`Stopped PID ${pid}`);
      } catch {
        console.log(`Could not stop PID ${pid}`);
      }
    }
  } catch {
    console.log('No process is listening on port 3000.');
  }
}

stopPort3000();

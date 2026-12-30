import crypto from 'crypto';

function readPassword() {
  if (!process.stdin.isTTY) {
    return new Promise((resolve, reject) => {
      let password = '';
      process.stdin.setEncoding('utf8');
      process.stdin.on('data', chunk => { password += chunk; });
      process.stdin.on('end', () => resolve(password.replace(/[\r\n]+$/, '')));
      process.stdin.on('error', reject);
    });
  }

  return new Promise(resolve => {
    let password = '';
    process.stdout.write('Admin password (minimum 12 characters): ');
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.on('data', chunk => {
      const key = chunk.toString();
      if (key === '\u0003') {
        process.stdout.write('\n');
        process.exit(130);
      }
      if (key === '\r' || key === '\n') {
        process.stdin.setRawMode(false);
        process.stdin.pause();
        process.stdout.write('\n');
        resolve(password);
      } else if (key === '\u007f' || key === '\b') {
        password = password.slice(0, -1);
      } else {
        password += key;
      }
    });
  });
}

const password = await readPassword();
if (password.length < 12) {
  console.error('Password must contain at least 12 characters.');
  process.exitCode = 1;
} else {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64);
  console.log(`scrypt$${salt.toString('hex')}$${hash.toString('hex')}`);
}

async function loadConfig() {
  try {
    const res = await fetch(chrome.runtime.getURL('config.json'));
    return await res.json();
  } catch (e) {
    return { backendUrl: 'http://localhost:8000' };
  }
}

function setStatus(text) {
  document.getElementById('status').textContent = text;
}

function setOutput(text) {
  document.getElementById('output').textContent = text;
}

document.getElementById('testBtn').addEventListener('click', async () => {
  setStatus('Loading...');
  setOutput('');
  try {
    const cfg = await loadConfig();
    const url = (cfg && cfg.backendUrl) ? cfg.backendUrl.replace(/\/$/, '') : 'http://localhost:8000';
    const res = await fetch(`${url}/api/test`, { method: 'GET' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    setOutput(JSON.stringify(json, null, 2));
    setStatus('Success');
  } catch (err) {
    setStatus('Error');
    setOutput(err && err.message ? err.message : String(err));
  }
});

// ================================
// SUPABASE SETUP
// ================================
// 1. Go to https://supabase.com and create a project
// 2. In Project Settings → API, copy:
//    - Project URL
//    - anon / public key
// 3. Paste them below

const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';

// Create the client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ================================
// Simple connection test
// ================================
const statusEl = document.getElementById('status');
const testBtn = document.getElementById('testBtn');

testBtn.addEventListener('click', async () => {
  statusEl.textContent = 'Testing connection...';

  try {
    // Simple health check - fetch the current user (will be null if not logged in)
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      statusEl.textContent = 'Error: ' + error.message;
      statusEl.style.background = '#ffe0e0';
      return;
    }

    statusEl.textContent = 'Connected to Supabase successfully! (No active session)';
    statusEl.style.background = '#e0ffe0';
  } catch (err) {
    statusEl.textContent = 'Connection failed: ' + err.message;
    statusEl.style.background = '#ffe0e0';
  }
});

console.log('Supabase client ready');

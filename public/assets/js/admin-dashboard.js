(() => {
  const API_BASE = (window.BLACK_ORG_API_BASE || '').replace(/\\/$/, '');
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const setText = (id, value) => { const node = document.getElementById(id); if (node) node.textContent = value; };
  async function loadDashboard() {
    const body = document.getElementById('recordsTableBody');
    try {
      const response = await fetch(API_BASE + '/api/admin');
      if (!response.ok) throw new Error('API returned ' + response.status);
      const payload = await response.json();
      const stats = payload.stats || {};
      setText('adminMembers', stats.registrations ?? 0);
      setText('adminVolunteers', stats.volunteers ?? 0);
      setText('adminDonations', stats.donations ?? 0);
      setText('adminMessages', stats.contacts ?? 0);
      const contacts = payload.records?.contacts || [];
      if (body) body.innerHTML = contacts.length ? contacts.slice(0, 30).map((item) => '<tr><td>' + escapeHtml(item.name) + '</td><td>' + escapeHtml(item.email) + '</td><td>' + escapeHtml(item.phone) + '</td><td>' + escapeHtml(item.message) + '</td><td>' + escapeHtml(item.createdAt ? new Date(item.createdAt).toLocaleString() : '') + '</td></tr>').join('') : '<tr><td colspan="5">No contact submissions yet.</td></tr>';
    } catch (error) {
      setText('adminMembers', '—'); setText('adminVolunteers', '—'); setText('adminDonations', '—'); setText('adminMessages', '—');
      if (body) body.innerHTML = '<tr><td colspan="5">Dashboard data is unavailable. Confirm that the API is deployed and BLACK_ORG_API_BASE is configured if it uses a separate domain.</td></tr>';
      console.error('Unable to load admin dashboard:', error);
    }
  }
  document.addEventListener('DOMContentLoaded', loadDashboard);
})();

// Curriculum tab switcher
  function showModule(id, btn) {
    document.querySelectorAll('.module-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.module-nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('mod-' + id).classList.add('active');
    btn.classList.add('active');
  }

  // Admin panel toggle
  let adminOpen = false;
  function toggleAdmin() {
    if (!adminOpen) {
      const pswd = prompt("Enter Admin Password (demo: admin123):");
      if (pswd !== "admin123") {
        alert("Incorrect password!");
        return;
      }
    }
    adminOpen = !adminOpen;
    document.getElementById('admin-panel').classList.toggle('visible', adminOpen);
    document.querySelector('.admin-toggle-btn').textContent = adminOpen ? '[ LOCK ADMIN PANEL ]' : '[ UNLOCK ADMIN PANEL ]';
  }

  // Lead storage
  let leads = JSON.parse(localStorage.getItem('ceh_leads') || '[]');

  function updateAdminStats() {
    document.getElementById('total-leads').textContent = leads.length;
    document.getElementById('new-leads').textContent = leads.filter(l=>l.status==='New').length;
    document.getElementById('contacted-leads').textContent = leads.filter(l=>l.status==='Contacted').length;
    document.getElementById('converted-leads').textContent = leads.filter(l=>l.status==='Converted').length;
  }

  function renderLeads() {
    const tbody = document.getElementById('leads-tbody');
    if (leads.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" style="color:var(--muted);text-align:center;padding:2rem;">No leads yet. Submissions will appear here.</td></tr>';
      return;
    }
    tbody.innerHTML = leads.map((l, i) => `
      <tr>
        <td style="color:var(--muted)">${i+1}</td>
        <td>${l.name}</td>
        <td style="color:var(--accent)">${l.email}</td>
        <td>${l.phone}</td>
        <td><span class="status-badge" style="color:var(--accent2);border-color:rgba(57,255,20,0.3)">${l.type}</span></td>
        <td style="color:var(--muted)">${l.experience || '—'}</td>
        <td>
          <select class="status-select" onchange="updateStatus(${i}, this.value)">
            <option ${l.status==='New'?'selected':''}>New</option>
            <option ${l.status==='Contacted'?'selected':''}>Contacted</option>
            <option ${l.status==='Converted'?'selected':''}>Converted</option>
          </select>
        </td>
        <td style="color:var(--muted)">${l.createdAt}</td>
      </tr>
    `).join('');
    updateAdminStats();
  }

  function updateStatus(i, val) {
    leads[i].status = val;
    localStorage.setItem('ceh_leads', JSON.stringify(leads));
    updateAdminStats();
  }

  let captchaAnswer = 0;
  function generateCaptcha() {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    captchaAnswer = num1 + num2;
    document.getElementById('captcha-question').textContent = num1 + " + " + num2 + " = ?";
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    const userAnswer = parseInt(document.getElementById('f-captcha').value);
    if (userAnswer !== captchaAnswer) {
      document.getElementById('captcha-error').style.display = 'block';
      generateCaptcha();
      return;
    }
    document.getElementById('captcha-error').style.display = 'none';

    const lead = {
      name: document.getElementById('f-name').value,
      email: document.getElementById('f-email').value,
      phone: document.getElementById('f-phone').value,
      type: document.getElementById('f-status').value,
      experience: document.getElementById('f-exp').value,
      message: document.getElementById('f-msg').value,
      status: 'New',
      createdAt: new Date().toLocaleDateString('en-IN', {day:'2-digit',month:'short',year:'numeric'})
    };
    leads.unshift(lead);
    localStorage.setItem('ceh_leads', JSON.stringify(leads));
    renderLeads();
    document.getElementById('lead-form-container').style.display = 'none';
    document.getElementById('success-msg').style.display = 'block';
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => observer.observe(el));

  // Init
  renderLeads();
  updateAdminStats();
  if(document.getElementById('captcha-question')) {
    generateCaptcha();
  }

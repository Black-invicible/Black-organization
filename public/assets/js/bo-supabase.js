(function () {
  const SUPABASE_URL = 'https://zgrzgwdwsaormzrsivxq.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_tpx0FfbRYlwuFpN3PC9M-w_rbxqDKQ4';
  if (!window.supabase || !window.supabase.createClient) {
    console.error('Supabase SDK did not load.');
    return;
  }
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  window.BO_DB = {
    client,
    async insert(table, payload) {
      const { error } = await client.from(table).insert(payload);
      if (error) throw error;
      return true;
    },
    async isAdmin() {
      const { data: { user } } = await client.auth.getUser();
      if (!user) return false;
      const { data, error } = await client.from('admin_users').select('user_id,role').eq('user_id', user.id).maybeSingle();
      if (error) throw error;
      return !!data;
    },
    async signIn(email, password) {
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (!(await this.isAdmin())) {
        await client.auth.signOut();
        throw new Error('This account is not authorised as a Black Organization administrator.');
      }
      return data;
    },
    async signOut() { const { error } = await client.auth.signOut(); if (error) throw error; },
    async upload(bucket, file, path) {
      const { error } = await client.storage.from(bucket).upload(path, file, { upsert: false, contentType: file.type || 'application/octet-stream' });
      if (error) throw error;
      const { data } = client.storage.from(bucket).getPublicUrl(path);
      return { path, url: data.publicUrl };
    }
  };

  function showStatus(node, message, kind) {
    if (!node) return;
    node.textContent = message;
    node.className = (node.className || '').replace(/\b(success|error)\b/g, '').trim() + ' ' + (kind || '');
  }
  function formData(form) {
    const payload = Object.fromEntries(new FormData(form).entries());
    form.querySelectorAll('input[type="checkbox"]').forEach((input) => { payload[input.name] = input.checked; });
    return payload;
  }
  const formTables = {
    registration: 'registrations',
    contact: 'contact_messages',
    volunteer: 'volunteer_applications',
    donation: 'donation_intents'
  };
  function mapPayload(type, p) {
    if (type === 'registration') return {
      first_name: p.firstName || '', last_name: p.lastName || '', email: p.email || '',
      phone: p.phone || '', country: p.country || '', city: p.city || '', address: p.address || '',
      company: p.company || '', client_type: p.clientType || 'Individual', about: p.about || '',
      consent: !!p.consent
    };
    if (type === 'contact') return { name:p.name||'', email:p.email||'', phone:p.phone||'', subject:p.subject||'', message:p.message||'', source_page:location.pathname };
    if (type === 'volunteer') return { name:p.name||'', email:p.email||'', phone:p.phone||'', focus:p.focus||'', interest:p.interest||'', message:p.message||'' };
    if (type === 'donation') return { name:p.name||'', email:p.email||'', amount:Number(p.amount), currency:p.currency||'NGN', purpose:p.purpose||'General support' };
    return p;
  }
  document.addEventListener('DOMContentLoaded', () => {
    const forms = [...document.querySelectorAll('form[data-form-type]')];
    const registration = document.getElementById('registrationForm');
    if (registration && !registration.dataset.boBound) {
      forms.push(registration);
      registration.dataset.formType = 'registration';
      registration.dataset.statusTarget = 'formStatus';
    }
    forms.forEach(form => {
      if (form.dataset.boBound) return;
      form.dataset.boBound = '1';
      form.addEventListener('submit', async event => {
        event.preventDefault();
        const type = form.dataset.formType;
        const table = formTables[type];
        if (!table) return;
        const status = document.getElementById(form.dataset.statusTarget || (type + 'Status')) ||
          document.getElementById('formStatus');
        const button = form.querySelector('[type="submit"]');
        const oldLabel = button && button.textContent;
        if (button) { button.disabled = true; button.textContent = 'Saving...'; }
        showStatus(status, 'Saving securely...', '');
        try {
          await window.BO_DB.insert(table, mapPayload(type, formData(form)));
          showStatus(status, type === 'registration' ? 'Registration saved successfully.' : 'Your submission has been received successfully.', 'success');
          form.reset();
        } catch (error) {
          console.error('Black Organization form error:', error);
          showStatus(status, error.message || 'Unable to save. Please try again.', 'error');
        } finally {
          if (button) { button.disabled = false; button.textContent = oldLabel; }
        }
      });
    });

    document.querySelectorAll('form[data-bo-service-form]').forEach(form => {
      if (form.dataset.boBound) return;
      form.dataset.boBound = '1';
      form.addEventListener('submit', async event => {
        event.preventDefault();
        const button=form.querySelector('[type="submit"]');
        const note=form.querySelector('#formNote')||document.getElementById('formNote');
        const old=button&&button.textContent;
        if(button){button.disabled=true;button.textContent='Sending...';}
        showStatus(note,'Sending your brief...','');
        try {
          const p=formData(form);
          await window.BO_DB.insert('service_briefs',{
            company_slug:form.dataset.boServiceForm,
            name:p.name||'',email:p.email||'',project_type:p.project||'',
            brief:p.brief||''
          });
          showStatus(note,'Thank you. Your brief has been received.','success');
          form.reset();
        } catch(error) {
          console.error(error);showStatus(note,error.message||'Unable to send your brief.','error');
        } finally {if(button){button.disabled=false;button.textContent=old;}}
      });
    });

    if (document.body && (location.pathname === '/admin' || location.pathname.endsWith('/admin.html'))) {
      setupAdmin();
    }
  });

  async function setupAdmin() {
    const main=document.querySelector('main');
    if(!main)return;
    const gate=document.createElement('section');
    gate.id='boAdminGate';
    gate.style.cssText='max-width:520px;margin:40px auto;padding:28px;background:#171512;color:#f5efe5;border:1px solid #d6af39;border-radius:16px';
    gate.innerHTML='<h2>Administrator sign in</h2><p>Sign in with an authorised Black Organization admin account.</p><form id="boAdminLogin"><label>Email<br><input name="email" type="email" required autocomplete="username" style="width:100%;padding:12px;margin:8px 0 16px"></label><label>Password<br><input name="password" type="password" required autocomplete="current-password" style="width:100%;padding:12px;margin:8px 0 16px"></label><button type="submit" style="padding:12px 20px">Sign in</button><p id="boAdminLoginStatus" aria-live="polite"></p></form>';
    main.prepend(gate);
    const stats=document.getElementById('adminStatsGrid');
    const panel=document.getElementById('boAdminDataPanel');
    const registrationPanel=document.getElementById('boRegistrationPanel');
    if(stats)stats.hidden=true;if(panel)panel.hidden=true;if(registrationPanel)registrationPanel.hidden=true;
    async function openDashboard(){
      const allowed=await window.BO_DB.isAdmin();
      if(!allowed)return false;
      gate.hidden=true;if(stats)stats.hidden=false;if(panel)panel.hidden=false;if(registrationPanel)registrationPanel.hidden=false;
      const [regs,vols,dons,msgs,briefs]=await Promise.all([
        client.from('registrations').select('*',{count:'exact',head:true}),
        client.from('volunteer_applications').select('*',{count:'exact',head:true}),
        client.from('donation_intents').select('*',{count:'exact',head:true}),
        client.from('contact_messages').select('*',{count:'exact',head:true}),
        client.from('service_briefs').select('*',{count:'exact',head:true})
      ]);
      [regs,vols,dons,msgs,briefs].forEach(x=>{if(x.error)throw x.error;});
      const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v??0;};
      set('adminMembers',regs.count);set('adminVolunteers',vols.count);set('adminDonations',dons.count);set('adminMessages',(msgs.count||0)+(briefs.count||0));
      const {data: registrationRows, error: registrationError} = await client
        .from('registrations')
        .select('first_name,last_name,email,phone,country,city,created_at')
        .order('created_at',{ascending:false})
        .limit(500);
      if(registrationError) throw registrationError;
      const registrationBody=document.getElementById('boRegistrationRows');
      if(registrationBody) registrationBody.innerHTML = registrationRows.length
        ? registrationRows.map(row=>'<tr><td>'+esc(row.first_name)+'</td><td>'+esc(row.last_name)+'</td><td>'+esc(row.email)+'</td><td>'+esc(row.phone)+'</td><td>'+esc(row.country)+'</td><td>'+esc(row.city)+'</td><td>'+esc(row.created_at?new Date(row.created_at).toLocaleString():'—')+'</td></tr>').join('')
        : '<tr><td colspan="7">No registrations have been submitted yet.</td></tr>';
      const registrationSearch=document.getElementById('boRegistrationSearch');
      const registrationTable=document.getElementById('boRegistrationsTable');
      if(registrationSearch && registrationTable && !registrationSearch.dataset.bound){
        registrationSearch.dataset.bound='1';
        registrationSearch.addEventListener('input',()=>{
          const term=registrationSearch.value.trim().toLowerCase();
          registrationTable.querySelectorAll('tbody tr').forEach(row=>{row.hidden=!!term&&!row.textContent.toLowerCase().includes(term);});
        });
      }
      const exportButton=document.getElementById('boExportRegistrations');
      if(exportButton && registrationTable && !exportButton.dataset.bound){
        exportButton.dataset.bound='1';
        exportButton.addEventListener('click',()=>{
          const csvCell=value=>'"'+String(value??'').replace(/"/g,'""')+'"';
          const lines=[...registrationTable.querySelectorAll('tr')].filter(row=>!row.hidden).map(row=>[...row.querySelectorAll('th,td')].map(cell=>csvCell(cell.textContent.trim())).join(','));
          const blob=new Blob(['\\uFEFF'+lines.join('\\r\\n')],{type:'text/csv;charset=utf-8;'});
          const url=URL.createObjectURL(blob);
          const link=document.createElement('a');link.href=url;link.download='black-organization-registrations.csv';
          document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);
        });
      }
      const {data,error}=await client.from('contact_messages').select('*').order('created_at',{ascending:false}).limit(50);
      if(error)throw error;
      const body=document.getElementById('recordsTableBody');
      if(body)body.innerHTML=data.length?data.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+esc(x.email)+'</td><td>'+esc(x.phone)+'</td><td>'+esc(x.message)+'</td><td>'+esc(new Date(x.created_at).toLocaleString())+'</td></tr>').join(''):'<tr><td colspan="5">No contact submissions yet.</td></tr>';
      const recordSets = [
        ['Volunteer applications','volunteer_applications',['name','email','focus','interest','status','created_at']],
        ['Donation pledges','donation_intents',['name','email','amount','currency','payment_status','created_at']],
        ['Company service briefs','service_briefs',['company_slug','name','email','project_type','brief','status','created_at']],
        ['Companies','companies',['name','category','website','is_published','created_at']],
        ['Stories awaiting moderation','stories',['title','author_name','audience','genre','status','created_at']],
        ['Design gallery','design_gallery',['title','category','description','is_published','created_at']],
        ['Document archive','documents',['name','mime_type','file_size','is_published','created_at']]
      ];
      let recordsMarkup = '<div id="boAdminRecords" style="margin-top:32px">';
      for (const [label, table, columns] of recordSets) {
        const result = await client.from(table).select('*').order('created_at',{ascending:false}).limit(100);
        if (result.error) throw result.error;
        const headers = columns.map(col=>'<th>'+esc(col)+'</th>').join('')+(table==='stories'?'<th>Moderation</th>':'');
        const rows = (result.data||[]).map(item=>'<tr>'+columns.map(col=>{
          const value=col==='created_at'&&item[col]?new Date(item[col]).toLocaleString():item[col];
          return '<td>'+esc(value===null||value===undefined?'—':value)+'</td>';
        }).join('')+(table==='stories'?'<td><button type="button" data-bo-story-id="'+esc(item.id)+'" data-bo-story-status="published">Publish</button> <button type="button" data-bo-story-id="'+esc(item.id)+'" data-bo-story-status="rejected">Reject</button></td>':'')+'</tr>').join('');
        const registrationTools = table==='registrations' ? '<div style="display:flex;gap:10px;flex-wrap:wrap;margin:12px 0"><input id="boRegistrationSearch" type="search" placeholder="Search name, email, country or phone" aria-label="Search registrations" style="flex:1;min-width:220px;padding:12px;border:1px solid #b99a43;border-radius:8px"><button id="boExportRegistrations" type="button" style="padding:12px 16px;border-radius:8px">Export visible CSV</button></div>' : '';
        const tableId = table==='registrations' ? ' id="boRegistrationsTable"' : '';
        recordsMarkup += '<div class="data-table-wrap" style="margin-top:24px"><h2>'+esc(label)+'</h2>'+registrationTools+'<div class="table-wrap"><table'+tableId+'><thead><tr>'+headers+'</tr></thead><tbody>'+(rows||'<tr><td colspan="'+(columns.length+(table==='stories'?1:0))+'">No records yet.</td></tr>')+'</tbody></table></div></div>';
      }
      recordsMarkup += '</div>';
      if(panel && !document.getElementById('boAdminRecords')) panel.insertAdjacentHTML('beforeend',recordsMarkup);
      const registrationSearch=document.getElementById('boRegistrationSearch');
      const registrationTable=document.getElementById('boRegistrationsTable');
      if(registrationSearch && registrationTable && !registrationSearch.dataset.bound){
        registrationSearch.dataset.bound='1';
        registrationSearch.addEventListener('input',()=>{
          const term=registrationSearch.value.trim().toLowerCase();
          registrationTable.querySelectorAll('tbody tr').forEach(row=>{
            row.hidden=!!term && !row.textContent.toLowerCase().includes(term);
          });
        });
      }
      const exportButton=document.getElementById('boExportRegistrations');
      if(exportButton && registrationTable && !exportButton.dataset.bound){
        exportButton.dataset.bound='1';
        exportButton.addEventListener('click',()=>{
          const csvCell=value=>'"'+String(value??'').replace(/"/g,'""')+'"';
          const lines=[...registrationTable.querySelectorAll('tr')].filter(row=>!row.hidden).map(row=>[...row.querySelectorAll('th,td')].map(cell=>csvCell(cell.textContent.trim())).join(','));
          const blob=new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/csv;charset=utf-8;'});
          const url=URL.createObjectURL(blob);
          const link=document.createElement('a');
          link.href=url;link.download='black-organization-registrations.csv';
          document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);
        });
      }
      const moderationPanel=document.getElementById('boAdminRecords');
      if(moderationPanel && !moderationPanel.dataset.bound){
        moderationPanel.dataset.bound='1';
        moderationPanel.addEventListener('click',async event=>{
          const button=event.target.closest('[data-bo-story-id][data-bo-story-status]');
          if(!button)return;
          button.disabled=true;
          try{
            const {error}=await client.from('stories').update({status:button.dataset.boStoryStatus}).eq('id',button.dataset.boStoryId);
            if(error)throw error;
            location.reload();
          }catch(error){alert(error.message||'Unable to update story status.');button.disabled=false;}
        });
      }
      return true;
    }
    document.getElementById('boAdminLogin').addEventListener('submit',async e=>{
      e.preventDefault();const f=e.currentTarget;const status=document.getElementById('boAdminLoginStatus');const b=f.querySelector('button');b.disabled=true;b.textContent='Signing in...';
      try{const p=Object.fromEntries(new FormData(f).entries());await window.BO_DB.signIn(p.email,p.password);await openDashboard();}
      catch(err){showStatus(status,err.message||'Sign in failed.','error');}
      finally{b.disabled=false;b.textContent='Sign in';}
    });
    try{await openDashboard();}catch(error){console.error('Admin dashboard:',error);showStatus(document.getElementById('boAdminLoginStatus'),error.message,'error');}
  }
  function esc(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
})();
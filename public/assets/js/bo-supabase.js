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
  function initBO() {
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

    if (document.body && (location.pathname === '/bo-control-7f3c9a2d.html')) {
      setupAdmin();
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBO, { once: true });
  } else {
    initBO();
  }

  async function setupAdmin() {
    const main=document.querySelector('main');
    if(!main)return;
    const gate=document.createElement('section');
    gate.id='boAdminGate';
    gate.style.cssText='max-width:520px;margin:40px auto;padding:28px;background:#171512;color:#f5efe5;border:1px solid #d6af39;border-radius:16px';
    gate.innerHTML='<h2>Administrator access</h2><p id="boGatePrompt">Enter your virtual number to continue.</p><form id="boIdentityGate"><label id="boGateLabel" for="boGateAnswer">Virtual number</label><input id="boGateAnswer" type="password" inputmode="numeric" autocomplete="off" required style="width:100%;padding:12px;margin:8px 0 16px"><button type="submit" style="width:100%;padding:14px 20px;background:#d6af39;color:#171512;border:0;border-radius:8px;font-weight:800;cursor:pointer">Continue</button><p id="boIdentityStatus" aria-live="polite"></p></form><form id="boAdminLogin" hidden><p>Identity check complete. Sign in with your administrator account to open the control centre.</p><label>Email<br><input name="email" type="email" required autocomplete="username" style="width:100%;padding:12px;margin:8px 0 16px"></label><label>Password<br><input name="password" type="password" required autocomplete="current-password" style="width:100%;padding:12px;margin:8px 0 16px"></label><button type="submit" style="padding:14px 20px">Sign in securely</button><p id="boAdminLoginStatus" aria-live="polite"></p></form>';
    main.prepend(gate);
    const adminSections=[...main.querySelectorAll(':scope > section')];
    adminSections.forEach(section=>{section.hidden=true;});
    const stats=document.getElementById('adminStatsGrid');
    const panel=document.getElementById('boAdminDataPanel');
    const registrationPanel=document.getElementById('boRegistrationPanel');
    if(stats)stats.hidden=true;if(panel)panel.hidden=true;if(registrationPanel)registrationPanel.hidden=true;
    gate.style.margin='48px auto';
    gate.style.boxShadow='0 18px 50px rgba(0,0,0,.28)';
    gate.style.minHeight='280px';
    gate.querySelector('h2').textContent='Welcome back, Administrator';
    const identityForm=document.getElementById('boIdentityGate');
    const identityInput=document.getElementById('boGateAnswer');
    const identityStatus=document.getElementById('boIdentityStatus');
    let identityStep=1;
    identityForm.addEventListener('submit',event=>{
      event.preventDefault();
      const answer=identityInput.value.trim();
      if(identityStep===1){
        if(answer!=='0963'){showStatus(identityStatus,'That virtual number is not correct. Try again.','error');identityInput.value='';return;}
        identityStep=2;
        document.getElementById('boGatePrompt').textContent="What's your name?";
        document.getElementById('boGateLabel').textContent='Your answer';
        identityInput.type='text';identityInput.inputMode='text';identityInput.value='';identityInput.placeholder='Enter your answer';identityInput.focus();
        showStatus(identityStatus,'Virtual number accepted. Complete the second step.','success');return;
      }
      if(answer!=='blackorganization.org'){showStatus(identityStatus,'That answer is not correct. Try again.','error');identityInput.value='';return;}
      identityForm.hidden=true;
      document.getElementById('boAdminLogin').hidden=false;
      showStatus(identityStatus,'Identity check complete. Continue with administrator sign-in.','success');
    });
    gate.querySelector('form button').style.cssText='width:100%;padding:14px 20px;background:#d6af39;color:#171512;border:0;border-radius:8px;font-weight:800;cursor:pointer';
    async function openDashboard(){
      const allowed=await window.BO_DB.isAdmin();
      if(!allowed)return false;
      gate.hidden=true;adminSections.forEach(section=>{section.hidden=false;});if(stats)stats.hidden=false;if(panel)panel.hidden=false;if(registrationPanel)registrationPanel.hidden=false;
      const [regs,members,vols,dons,msgs,briefs]=await Promise.all([
        client.from('registrations').select('*',{count:'exact',head:true}),
        client.from('community_members').select('*',{count:'exact',head:true}),
        client.from('volunteer_applications').select('*',{count:'exact',head:true}),
        client.from('donation_intents').select('*',{count:'exact',head:true}),
        client.from('contact_messages').select('*',{count:'exact',head:true}),
        client.from('service_briefs').select('*',{count:'exact',head:true})
      ]);
      [regs,members,vols,dons,msgs,briefs].forEach(x=>{if(x.error)throw x.error;});
      const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v??0;};
      set('adminMembers',(regs.count||0)+(members.count||0));set('adminVolunteers',vols.count);set('adminDonations',dons.count);set('adminMessages',(msgs.count||0)+(briefs.count||0));
      const memberPanel=document.getElementById('boCommunityMembersPanel');
      if(memberPanel){
        const {data: communityRows,error: communityError}=await client.from('community_members').select('full_name,phone,created_at').order('created_at',{ascending:false}).limit(1000);
        if(communityError)throw communityError;
        const tbody=document.getElementById('boCommunityMemberRows');
        if(tbody)tbody.innerHTML=communityRows.length?communityRows.map(row=>'<tr><td>'+esc(row.full_name)+'</td><td>'+esc(row.phone)+'</td><td>'+esc(row.created_at?new Date(row.created_at).toLocaleString():'—')+'</td></tr>').join(''):'<tr><td colspan="3">No community members yet.</td></tr>';
        const search=document.getElementById('boCommunityMemberSearch');
        const table=document.getElementById('boCommunityMembersTable');
        if(search&&table&&!search.dataset.bound){search.dataset.bound='1';search.addEventListener('input',()=>{const term=search.value.trim().toLowerCase();table.querySelectorAll('tbody tr').forEach(row=>row.hidden=!!term&&!row.textContent.toLowerCase().includes(term));});}
        const exportBtn=document.getElementById('boExportCommunityMembers');
        if(exportBtn&&!exportBtn.dataset.bound){exportBtn.dataset.bound='1';exportBtn.addEventListener('click',()=>{const cell=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const lines=[...table.querySelectorAll('tr')].filter(row=>!row.hidden).map(row=>[...row.querySelectorAll('th,td')].map(c=>cell(c.textContent.trim())).join(','));const blob=new Blob(['\\uFEFF'+lines.join('\\r\\n')],{type:'text/csv;charset=utf-8;'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='black-organization-community-members.csv';document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);});}
      }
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
        recordsMarkup += '<div id="boAdminSection-'+table+'" class="data-table-wrap" style="margin-top:24px"><h2>'+esc(label)+'</h2>'+registrationTools+'<div class="table-wrap"><table'+tableId+'><thead><tr>'+headers+'</tr></thead><tbody>'+(rows||'<tr><td colspan="'+(columns.length+(table==='stories'?1:0))+'">No records yet.</td></tr>')+'</tbody></table></div></div>';
      }
      recordsMarkup += '</div>';
      if(panel && !document.getElementById('boAdminRecords')) panel.insertAdjacentHTML('beforeend',recordsMarkup);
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
      await setupCompanyManager(panel);
      if(window.BO_PRODUCTS_ADMIN) await window.BO_PRODUCTS_ADMIN.init(panel,client,esc);

      // One control centre for every manager and record area.
      if(panel && !document.getElementById('boAdminControlNav')){
        const nav=document.createElement('section');
        nav.id='boAdminControlNav';
        nav.style.cssText='position:sticky;top:8px;z-index:30;margin:18px 0;padding:16px;background:#171512;color:#f5efe5;border:1px solid #b99a43;border-radius:14px;box-shadow:0 8px 24px #0004';
        nav.innerHTML='<div style="display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap"><div><strong style="color:#f4d97d;font-size:18px">CONTROL CENTRE</strong><div style="font-size:12px;color:#c6bba8">Manage your website from one place</div></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" id="boAdminRefresh">Refresh dashboard</button><button type="button" id="boAdminSignOut">Sign out</button></div></div><nav aria-label="Dashboard sections" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><a href="#adminStatsGrid">Overview</a><a href="#boProductManager">Products / Store</a><a href="#boCompanyManager">Companies</a><a href="#boCommunityMembersPanel">Community members</a><a href="#boRegistrationPanel">Legacy registrations</a><a href="#boAdminDataPanel">Messages</a><a href="#boAdminSection-volunteer_applications">Volunteers</a><a href="#boAdminSection-donation_intents">Donations</a><a href="#boAdminSection-service_briefs">Service briefs</a><a href="#boAdminSection-stories">Stories</a><a href="#boAdminSection-design_gallery">Design gallery</a><a href="#boAdminSection-documents">Documents</a></nav>';
        const css=document.createElement('style');
        css.textContent='#boAdminControlNav nav a{display:inline-block;padding:8px 11px;border:1px solid #ffffff28;border-radius:999px;color:#f4d97d;font-size:12px}#boAdminControlNav button{padding:9px 13px;border:0;border-radius:8px;background:#d6af39;color:#171512;font-weight:800;cursor:pointer}#boAdminControlNav a:hover{background:#d6af3922}#boAdminRecords .data-table-wrap{scroll-margin-top:190px}#boAdminRecords table{min-width:680px}#boAdminRecords th,#boAdminRecords td{padding:9px;border-bottom:1px solid #ddd;text-align:left;vertical-align:top}';
        document.head.appendChild(css);
        panel.prepend(nav);
        nav.querySelector('#boAdminRefresh').onclick=()=>location.reload();
        nav.querySelector('#boAdminSignOut').onclick=async()=>{try{await window.BO_DB.signOut();location.reload()}catch(error){alert(error.message||'Could not sign out.')}};
      }
      // Add stable anchors to existing admin sections and manager panels.
      if(panel){
        const sectionIds={boProductManager:'boProductManager',boCompanyManager:'boCompanyManager'};
        Object.values(sectionIds).forEach(id=>{const el=document.getElementById(id);if(el)el.style.scrollMarginTop='190px';});
        ['adminStatsGrid','boRegistrationPanel','boAdminDataPanel'].forEach(id=>{const el=document.getElementById(id);if(el)el.style.scrollMarginTop='190px';});
      }
      return true;
    }

    async function setupCompanyManager(panel){
      if(!panel) return;
      let section=document.getElementById('boCompanyManager');
      if(!section){
        section=document.createElement('section');
        section.id='boCompanyManager';
        section.style.cssText='margin-top:34px;padding:22px;background:#171512;color:#f5efe5;border:1px solid #b99a43;border-radius:16px';
        section.innerHTML=`
          <div style="display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap">
            <div><h2 style="margin:0">Company directory manager</h2><p style="margin:6px 0 14px;color:#c9c0b0">Manage the companies shown in the floating website hub.</p></div>
            <button type="button" id="boCompanyNew" style="padding:11px 16px;background:#d6af39;color:#171512;border:0;border-radius:8px;font-weight:800">+ Add company</button>
          </div>
          <form id="boCompanyForm" hidden style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;padding:16px;margin:10px 0 20px;background:#242016;border-radius:12px">
            <input type="hidden" name="id">
            <label>Company / project name<input name="name" required maxlength="120" style="display:block;width:100%;box-sizing:border-box;padding:11px;margin-top:6px"></label>
            <label>Category<input name="category" maxlength="120" placeholder="Company / Project" style="display:block;width:100%;box-sizing:border-box;padding:11px;margin-top:6px"></label>
            <label>Website or page link<input name="website" type="text" required maxlength="500" placeholder="/pages/example.html or https://example.com" style="display:block;width:100%;box-sizing:border-box;padding:11px;margin-top:6px"></label>
            <label>Display order<input name="display_order" type="number" step="1" value="50" required style="display:block;width:100%;box-sizing:border-box;padding:11px;margin-top:6px"></label>
            <label style="grid-column:1/-1">Description<textarea name="description" rows="2" maxlength="1000" style="display:block;width:100%;box-sizing:border-box;padding:11px;margin-top:6px"></textarea></label>
            <label style="display:flex;gap:8px;align-items:center"><input name="is_published" type="checkbox" checked> Published in company hub</label>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button type="submit" id="boCompanySave" style="padding:11px 18px;background:#d6af39;color:#171512;border:0;border-radius:8px;font-weight:800">Save company</button><button type="button" id="boCompanyCancel" style="padding:11px 18px">Cancel</button></div>
          </form>
          <p id="boCompanyStatus" role="status" aria-live="polite"></p>
          <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;min-width:620px"><thead><tr><th style="text-align:left;padding:10px">Name</th><th style="text-align:left;padding:10px">Link</th><th style="padding:10px">Order</th><th style="padding:10px">Status</th><th style="padding:10px">Actions</th></tr></thead><tbody id="boCompanyRows"><tr><td colspan="5">Loading companies…</td></tr></tbody></table></div>`;
        panel.appendChild(section);
      }
      const form=section.querySelector('#boCompanyForm');
      const rows=section.querySelector('#boCompanyRows');
      const status=section.querySelector('#boCompanyStatus');
      const setMessage=(message,kind)=>{status.textContent=message;status.style.color=kind==='error'?'#ff9b8f':kind==='success'?'#9fe0a9':'#e9d7a5';};
      const refresh=async()=>{
        rows.innerHTML='<tr><td colspan="5">Loading companies…</td></tr>';
        const {data,error}=await client.from('companies').select('id,name,category,description,website,display_order,is_published').order('display_order',{ascending:true}).order('name',{ascending:true});
        if(error)throw error;
        rows.innerHTML=data.length?data.map(item=>`<tr>
          <td style="padding:10px;border-top:1px solid #ffffff18">${esc(item.name)}</td>
          <td style="padding:10px;border-top:1px solid #ffffff18;max-width:230px;overflow-wrap:anywhere">${esc(item.website)}</td>
          <td style="padding:10px;text-align:center;border-top:1px solid #ffffff18">${esc(item.display_order)}</td>
          <td style="padding:10px;text-align:center;border-top:1px solid #ffffff18">${item.is_published?'Published':'Hidden'}</td>
          <td style="padding:10px;border-top:1px solid #ffffff18;white-space:nowrap">
            <button type="button" data-company-edit="${esc(item.id)}">Edit</button>
            <button type="button" data-company-toggle="${esc(item.id)}" data-published="${item.is_published?'true':'false'}">${item.is_published?'Hide':'Publish'}</button>
          </td></tr>`).join(''):'<tr><td colspan="5">No companies found.</td></tr>';
        section.__companies=data;
      };
      const resetForm=()=>{form.reset();form.elements.id.value='';form.elements.category.value='Company / Project';form.elements.display_order.value=String((section.__companies||[]).length+1);form.elements.is_published.checked=true;form.hidden=true;};
      section.querySelector('#boCompanyNew').onclick=()=>{resetForm();form.hidden=false;form.elements.name.focus();setMessage('Add a new company or project.');};
      section.querySelector('#boCompanyCancel').onclick=resetForm;
      form.onsubmit=async event=>{
        event.preventDefault();
        const save=form.querySelector('#boCompanySave');save.disabled=true;save.textContent='Saving…';
        try{
          const payload={
            name:form.elements.name.value.trim(),
            category:form.elements.category.value.trim()||'Company / Project',
            website:form.elements.website.value.trim(),
            description:form.elements.description.value.trim(),
            display_order:Number(form.elements.display_order.value),
            is_published:form.elements.is_published.checked,
            updated_at:new Date().toISOString()
          };
          if(!payload.name||!payload.website||!Number.isInteger(payload.display_order))throw new Error('Enter a name, website link and whole-number display order.');
          if(!/^(\/|https?:\/\/)/i.test(payload.website))throw new Error('Use a site link beginning with / or a full https:// URL.');
          const id=form.elements.id.value;
          const result=id
            ?await client.from('companies').update(payload).eq('id',id)
            :await client.from('companies').insert(payload);
          if(result.error)throw result.error;
          resetForm();await refresh();setMessage('Company saved successfully. The public hub will use the updated directory.','success');
        }catch(error){setMessage(error.message||'Could not save this company.','error');}
        finally{save.disabled=false;save.textContent='Save company';}
      };
      rows.onclick=async event=>{
        const edit=event.target.closest('[data-company-edit]');
        const toggle=event.target.closest('[data-company-toggle]');
        try{
          if(edit){
            const item=(section.__companies||[]).find(x=>x.id===edit.dataset.companyEdit);
            if(!item)return;
            form.elements.id.value=item.id;form.elements.name.value=item.name;form.elements.category.value=item.category||'';
            form.elements.website.value=item.website;form.elements.description.value=item.description||'';
            form.elements.display_order.value=item.display_order;form.elements.is_published.checked=!!item.is_published;
            form.hidden=false;form.elements.name.focus();setMessage('Editing '+item.name+'.');
          }else if(toggle){
            toggle.disabled=true;
            const next=toggle.dataset.published!=='true';
            const {error}=await client.from('companies').update({is_published:next,updated_at:new Date().toISOString()}).eq('id',toggle.dataset.companyToggle);
            if(error)throw error;
            await refresh();setMessage(next?'Company published.':'Company hidden from the public hub.','success');
          }
        }catch(error){setMessage(error.message||'Unable to update company.','error');if(toggle)toggle.disabled=false;}
      };
      try{await refresh();}catch(error){setMessage(error.message||'Could not load companies.','error');rows.innerHTML='<tr><td colspan="5">Company list could not be loaded.</td></tr>';}
    }
    document.getElementById('boAdminLogin').addEventListener('submit',async e=>{
      e.preventDefault();const f=e.currentTarget;const status=document.getElementById('boAdminLoginStatus');const b=f.querySelector('button');b.disabled=true;b.textContent='Signing in...';
      try{const p=Object.fromEntries(new FormData(f).entries());await window.BO_DB.signIn(p.email,p.password);await openDashboard();}
      catch(err){showStatus(status,err.message||'Sign in failed.','error');}
      finally{b.disabled=false;b.textContent='Sign in';}
    });
    try {
      // Always require a fresh admin sign-in on each visit, even if this browser
      // previously saved a Supabase session.
      await client.auth.signOut();
    } catch (error) {
      console.error('Could not clear the previous admin session:', error);
      showStatus(document.getElementById('boAdminLoginStatus'),'Please refresh this page and try again.','error');
    }
  }
  function esc(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
})();
const form = document.getElementById('regForm');
const photoInput = document.getElementById('photoInput');
const photoPreview = document.getElementById('photoPreview');

photoInput.addEventListener('change', () => {
  const file = photoInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    photoPreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
  };
  reader.readAsDataURL(file);
});

function showError(input, show){
  const wrap = input.closest('.field') || input.closest('fieldset');
  const msg = wrap ? wrap.querySelector(':scope > .err-msg, :scope .err-msg') : null;
}

function setFieldError(id, show){
  const input = document.getElementById(id);
  const err = input.parentElement.querySelector('.err-msg');
  if(!err) return;
  err.classList.toggle('show', show);
  input.style.borderColor = show ? 'var(--error)' : 'var(--line)';
}

form.addEventListener('submit', function(e){
  e.preventDefault();
  let valid = true;

  ['fullName','guardianName','dob','email','phone','address','qualification','institute'].forEach(id=>{
    const input = document.getElementById(id);
    const ok = input.checkValidity() && input.value.trim() !== '';
    setFieldError(id, !ok);
    if(!ok) valid = false;
  });

  const genderChecked = document.querySelector('input[name="gender"]:checked');
  document.getElementById('genderErr').classList.toggle('show', !genderChecked);
  if(!genderChecked) valid = false;

  const paymentChecked = document.querySelector('input[name="payment"]:checked');
  document.getElementById('paymentErr').classList.toggle('show', !paymentChecked);
  if(!paymentChecked) valid = false;

  const declare = document.getElementById('declare');
  document.getElementById('declareErr').classList.toggle('show', !declare.checked);
  if(!declare.checked) valid = false;

  if(!valid){
    const firstError = form.querySelector('.err-msg.show');
    if(firstError) firstError.scrollIntoView({behavior:'smooth', block:'center'});
    return;
  }

  // Build receipt
  const name = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const qualification = document.getElementById('qualification').value;
  const institute = document.getElementById('institute').value.trim();
  const payment = paymentChecked.value;

  const regId = 'NIELIT-PHP-' + Math.floor(100000 + Math.random()*900000);
  document.getElementById('regId').textContent = 'Registration ID: ' + regId;

  const body = document.getElementById('receiptBody');
  body.innerHTML = `
    <dt>Name</dt><dd>${name}</dd>
    <dt>Email</dt><dd>${email}</dd>
    <dt>Mobile</dt><dd>${phone}</dd>
    <dt>Qualification</dt><dd>${qualification}</dd>
    <dt>Institute</dt><dd>${institute}</dd>
    <dt>Course</dt><dd>Full Stack Web Development (PHP &amp; MySQL) — 40 hrs</dd>
    <dt>Fee</dt><dd>₹1,983/-</dd>
    <dt>Payment Mode</dt><dd>${payment}</dd>
  `;

  document.getElementById('receipt').classList.add('show');
  document.getElementById('receipt').scrollIntoView({behavior:'smooth', block:'center'});
  form.querySelector('button.submit').textContent = 'Registered ✓';
  form.querySelector('button.submit').disabled = true;
});

// live-clear errors on input
document.querySelectorAll('input, select, textarea').forEach(el=>{
  el.addEventListener('input', ()=>{
    if(el.id) setFieldError(el.id, false);
  });
});

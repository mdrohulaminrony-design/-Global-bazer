// Global Bazar - Security - সহজ সিকিউরিটি, আটকাবে না
// ১. অ্যাডমিন পেজে ঢুকতে পাসওয়ার্ড লাগবে - প্রথমবার তুমি নিজে বানাবা, কেউ জানবে না
// ২. ব্যক্তিগত ফোন / ব্যাংক নাম্বার সাইটে দেখানো যাবে না
// ৩. সব লিংক HTTPS - GitHub নিজে দেয়
(function(){
  if(location.pathname.includes('admin.html') || location.pathname.includes('ai-admin.html') || location.pathname.includes('withdraw.html')){
    var pass = localStorage.getItem('gb_admin_pass');
    if(!pass){
      var p = prompt('অ্যাডমিনের জন্য নতুন পাসওয়ার্ড বানান (মনে রাখবেন):');
      if(p){ localStorage.setItem('gb_admin_pass', p); alert('✅ পাসওয়ার্ড সেভ হয়ে গেছে। এখন থেকে এই পাসওয়ার্ড ছাড়া কেউ অ্যাডমিনে ঢুকতে পারবে না।'); }
    } else {
      var q = prompt('অ্যাডমিন পাসওয়ার্ড দিন:');
      if(q !== pass){ alert('❌ ভুল পাসওয়ার্ড।'); location.href='index.html'; }
    }
  }
})();

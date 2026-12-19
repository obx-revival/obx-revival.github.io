document.addEventListener('DOMContentLoaded', () => {
  const isLocal = window.location.protocol === 'file:';
  const currentPath = window.location.pathname;
  const activeUser = localStorage.getItem('obxr_oturum');

  // Üyelere özel klasörlerin listesi
  const uyeSayfalari = [
    '/anasayfa',
    '/arkadaslar',
    '/avatarım',
    '/avatar%C4%B1m',
    '/ayarlar',
    '/gruplar',
    '/oldbux',
    '/oyunlar',
    '/profil',
    '/takas'
  ];

  // 1. Otomatik Oturum Yönlendirmeleri
  if (!isLocal) {
    // Ana dizindeyse ve oturum açıksa -> /anasayfa/
    if ((currentPath === '/' || currentPath === '/index.html') && activeUser) {
      window.location.replace('/anasayfa/');
      return;
    }

    // Üye sayfalarından birindeyse ve oturum kapalıysa -> /
    const uyeSayfasindaMi = uyeSayfalari.some(yol => currentPath.startsWith(yol));
    if (uyeSayfasindaMi && !activeUser) {
      window.location.replace('/');
      return;
    }
  }

  // 2. Üye Paneli ve Alt Sayfalar Kullanıcı Adı / Çıkış İşlemleri
  const userDisplay = document.getElementById('kullaniciAdiGoster');
  const welcomeDisplay = document.getElementById('hosgeldinIsim');
  const logoutBtn = document.getElementById('cikisBtn');

  if (userDisplay) {
    userDisplay.textContent = activeUser || 'Misafir';
  }

  if (welcomeDisplay) {
    welcomeDisplay.textContent = activeUser || 'Oyuncu';
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('obxr_oturum');
      if (!isLocal) {
        window.location.replace('/');
      } else {
        alert('Yerel test: Oturum kapatıldı. Canlı sitede giriş sayfasına yönlendirilecek.');
      }
    });
  }

  // 3. Log In (Giriş Yap) Açılır Penceresi (Modal)
  const loginBtn = document.querySelector('.btn-login');
  const loginModal = document.getElementById('loginModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  if (loginBtn && loginModal && closeModalBtn) {
    loginBtn.addEventListener('click', () => {
      loginModal.style.display = 'flex';
    });

    closeModalBtn.addEventListener('click', () => {
      loginModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
      if (e.target === loginModal) {
        loginModal.style.display = 'none';
      }
    });
  }

  // 4. Erkek / Kadın Buton Seçimi
  const genderBtns = document.querySelectorAll('.gender-btn');
  let selectedGender = '';

  genderBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      genderBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedGender = btn.textContent;
    });
  });

  // 5. Kayıt Formu Kontrolü
  const signupForm = document.querySelector('.signup-card form');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!selectedGender) {
        alert('Lütfen cinsiyetinizi (Erkek veya Kadın) seçin.');
        return;
      }

      if (typeof grecaptcha !== 'undefined') {
        const captchaResponse = grecaptcha.getResponse();
        if (captchaResponse.length === 0 && !isLocal) {
          alert('Lütfen "Robot değilim" doğrulamasını tamamlayın.');
          return;
        }
      }

      const username = signupForm.querySelector('input[type="text"]').value;
      localStorage.setItem('obxr_oturum', username);

      if (!isLocal) {
        window.location.href = '/anasayfa/';
      } else {
        alert('Yerel test: Kayıt doğrulandı (' + username + '). Canlı sitede /anasayfa/ adresine yönlendirilecek.');
      }
    });
  }

  // 6. Giriş Formu Kontrolü
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('loginUsername').value;
      localStorage.setItem('obxr_oturum', user);

      if (!isLocal) {
        window.location.href = '/anasayfa/';
      } else {
        alert('Yerel test: Giriş yapıldı (' + user + '). Canlı sitede /anasayfa/ adresine yönlendirilecek.');
        if (loginModal) loginModal.style.display = 'none';
      }
    });
  }
});

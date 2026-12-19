document.addEventListener('DOMContentLoaded', () => {
  const isLocal = window.location.protocol === 'file:';
  const currentPath = window.location.pathname;
  const activeUser = localStorage.getItem('obxr_oturum');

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

  if (!isLocal) {
    if ((currentPath === '/' || currentPath === '/index.html') && activeUser) {
      window.location.replace('/anasayfa/');
      return;
    }

    const uyeSayfasindaMi = uyeSayfalari.some(yol => currentPath.startsWith(yol));
    if (uyeSayfasindaMi && !activeUser) {
      window.location.replace('/');
      return;
    }
  }

  const userDisplay = document.getElementById('kullaniciAdiGoster');
  const welcomeDisplay = document.getElementById('hosgeldinIsim');
  const sidebarUser = document.getElementById('sidebarKullaniciAdi');
  const logoutBtn = document.getElementById('cikisBtn');

  if (userDisplay) {
    userDisplay.textContent = activeUser || 'Misafir';
  }

  if (welcomeDisplay) {
    welcomeDisplay.textContent = activeUser || 'Oyuncu';
  }

  if (sidebarUser) {
    sidebarUser.textContent = activeUser || 'Oyuncu';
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

  const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
  sidebarLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath && currentPath.startsWith(linkPath)) {
      link.classList.add('active');
    }
  });

  const searchForm = document.getElementById('globalSearchForm');
  const searchInput = document.getElementById('globalSearchInput');

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = searchInput.value.trim();
      if (query) {
        if (!isLocal) {
          window.location.href = '/oyunlar/?ara=' + encodeURIComponent(query);
        } else {
          alert('Aranan kelime: ' + query + ' (Canlı sitede /oyunlar/ sayfasında aranacak)');
        }
      }
    });
  }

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

  const genderBtns = document.querySelectorAll('.gender-btn');
  let selectedGender = '';

  genderBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      genderBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedGender = btn.textContent;
    });
  });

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

/* Interactive logic for furkan-izgi.github.io */
(function () {
  'use strict';

  const STORAGE_KEY = 'fi_lang';
  const EMAIL = 'frknizgi.work@gmail.com';
  const SUPPORTED = ['tr', 'en'];

  const CASE_STUDIES = {
    atev22: {
      github: 'https://github.com/furkan-izgi/Atev22PCB',
      tr: {
        title: 'Atev22 PCB & Telemetri Kartı',
        tags: ['TEKNOFEST Finalist', 'Arduino Mega', 'LoRa', 'Nextion HMI', 'SPI / I2C', 'RTC', 'MicroSD'],
        problem: 'TEKNOFEST-TÜBİTAK Efficiency Challenge elektrikli araç prototipinde güç röleleri, kablosuz telemetri, gerçek zamanlı saat ve sürücü HMI arayüzünü tek kompakt kartta güvenilir biçimde yönetmek.',
        approach: 'Arduino Mega tabanlı çift yüzlü ara bağlantı/yönetim PCB’si tasarlandı (LoRa, Nextion Serial3, RTC, MicroSD, SPI, I2C ve 10 röle çıkışı). Takım içi tasarımda (Haydar Yiğit Gülcihan, Furkan İzgi, Seyit Cem Yılmaz; danışman Ozan Tekin) HMI arayüzü, temel kontrol yazılımı ve donanım entegrasyonu yürütüldü.',
        proof: [
          'Gerçek üst/alt yüz PCB fotoğrafları ile 3D render çıktıları aynı projede hizalı sürgü ile karşılaştırılabilir.',
          'Lehimleme, sensör entegrasyonu, tezgâh ve pist doğrulama testleri tamamlanarak finalist araç teslim edildi.',
          'Kaynak dosyaları ve ham PCB/render görselleri GitHub üzerinde kamuya açıktır.'
        ]
      },
      en: {
        title: 'Atev22 PCB & Telemetry Board',
        tags: ['TEKNOFEST Finalist', 'Arduino Mega', 'LoRa', 'Nextion HMI', 'SPI / I2C', 'RTC', 'MicroSD'],
        problem: 'Consolidate power relays, wireless telemetry, real-time clock, storage, and driver HMI interconnects for the TEKNOFEST-TÜBİTAK Efficiency Challenge electric vehicle prototype.',
        approach: 'Designed a two-sided Arduino Mega shield/carrier PCB exposing LoRa, Nextion Serial3, RTC, MicroSD, SPI, I2C, and 10 relay channels. Within the design team (Haydar Yiğit Gülcihan, Furkan İzgi, Seyit Cem Yılmaz; supervisor Ozan Tekin), led HMI interface design, core firmware, and hardware integration.',
        proof: [
          'Real top/bottom PCB photos are aligned against 3D renders inside the interactive comparison slider.',
          'Completed soldering, sensor integration, bench checks, and track validation for the finalist vehicle.',
          'Original board photographs and renders are published openly on GitHub.'
        ]
      }
    },
    stm32: {
      github: 'https://github.com/furkan-izgi/BMP280_STM32_Driver',
      tr: {
        title: 'STM32 HAL Sensör Sürücüleri',
        tags: ['C11', 'STM32 HAL', 'I2C / SPI', 'GitHub Actions CI', 'Wokwi Canlı'],
        problem: 'Farklı basınç/sıcaklık (BMP280), IMU (MPU6050) ve ortam ışığı (BH1750) sensörleri için donanım dışı birim testleriyle doğrulanabilir, güvenli ve modüler sürücü kütüphaneleri oluşturmak.',
        approach: 'Her sürücü Inc/Src/examples/tests yapısında ayrıştırıldı; Bosch Table 17 sabit noktalı kompanzasyonu, 14-bayt atomik burst read, MTreg ölçekleme ve kesme (interrupt) tabanlı okuma akışları uygulandı.',
        proof: [
          'BMP280 (0x76/0x77): OOB okuma, pointer cast ve SPI CS hataları giderildi; resmi Table 17 vektör testi geçti.',
          'MPU6050 (0x68/0x69): NULL deref ve ters AD0 adresleme düzeltildi; tek 14-bayt burst read ve DLPF eklendi.',
          'BH1750 (0x23/0x5C): Master_Transmit + Master_Receive opcode akışı ve lux dönüşümleri doğrulandı.',
          '3 repoda da host C11 birim testi (-Wall -Wextra -Werror) + arm-none-eabi-gcc Cortex-M4 CI yeşildir.'
        ]
      },
      en: {
        title: 'STM32 HAL Sensor Drivers',
        tags: ['C11', 'STM32 HAL', 'I2C / SPI', 'GitHub Actions CI', 'Wokwi Live'],
        problem: 'Build modular, safe, host-testable C11 driver libraries for pressure/temperature (BMP280), IMU (MPU6050), and ambient light (BH1750) sensors.',
        approach: 'Structured each repository under Inc/Src/examples/tests with Bosch Table 17 fixed-point compensation, 14-byte atomic burst reads, MTreg scaling, and interrupt-driven acquisition.',
        proof: [
          'BMP280 (0x76/0x77): Fixed OOB reads, pointer casts, and SPI CS masking; passes official Table 17 test vector.',
          'MPU6050 (0x68/0x69): Fixed NULL dereference and inverted AD0 addresses; added 14-byte burst read and DLPF.',
          'BH1750 (0x23/0x5C): Implemented opcode Transmit+Receive flow and accurate lux scaling.',
          'All 3 repos run green CI with strict host unit tests (-Wall -Wextra -Werror) and ARM Cortex-M4 cross-builds.'
        ]
      }
    },
    airtest: {
      github: null,
      tr: {
        title: 'AirTest & Gömülü Linux Crash RCA',
        tags: ['Gömülü Linux', 'Python', 'Bash', 'objdump / GDB', 'hostapd', 'EasyMesh', 'acsd'],
        problem: 'Saha ortamındaki Wi-Fi extender ürünlerinde tekrar edilmesi güç IEEE 802.11 / L2–L3 hataları ve zaman alan userspace/kernel crash dump inceleme süreçleri.',
        approach: 'Kurum içi C kod tabanı (hostapd, EasyMesh, acsd ve Broadcom sürücüleri) incelenerek kök neden izlendi. Python web/CLI tabanlı AirTest platformu ile saha senaryoları laboratuvarda yeniden üretilip raporlandı; userspace crash dump analizi otomatikleştirildi.',
        proof: [
          'Otomatikleştirilen userspace crash dump triage aracı ilk inceleme ve RCA süresini %50 kısalttı.',
          'Kernel crash dump’ları objdump ve GDB ile disassembly–C eşleştirmesi yapılarak incelendi.',
          'Çip üreticisi (Broadcom) ile log ve bulgu paylaşımı yürütülüp yamalar hedef donanımda doğrulandı.',
          'Kaynak kodu kurum içi olduğu için yalnızca anonimleştirilmiş mimari akış paylaşılmaktadır.'
        ]
      },
      en: {
        title: 'AirTest & Embedded Linux Crash RCA',
        tags: ['Embedded Linux', 'Python', 'Bash', 'objdump / GDB', 'hostapd', 'EasyMesh', 'acsd'],
        problem: 'Hard-to-reproduce IEEE 802.11 / L2–L3 field defects and slow manual userspace/kernel crash dump triage on Wi-Fi extender products.',
        approach: 'Traced root causes across hostapd, EasyMesh, acsd, and Broadcom driver C sources. Built AirTest (Python web/CLI) to reproduce scenarios in the lab and generate metric reports, while automating userspace crash dump analysis.',
        proof: [
          'Automated userspace crash dump triage reduced initial RCA turnaround time by 50%.',
          'Mapped objdump/GDB disassembly back to C source for kernel crash dumps.',
          'Coordinated technical findings with Broadcom and verified driver fixes on target hardware.',
          'Source code is proprietary; only an anonymized architecture summary is shared publicly.'
        ]
      }
    },
    sage: {
      github: null,
      tr: {
        title: 'TÜBİTAK SAGE — NVRAM & Güç Kartı Test GUI',
        tags: ['FreeBSD', 'VxWorks', 'NVRAM / DMA', 'C# WinForms', 'Visual C++'],
        problem: 'Savunma donanımlarında düşük seviyeli sürücü tıkanmalarının teşhis edilmesi ve güç kartı doğrulama testlerinin tekrarlanabilir GUI araçlarıyla yürütülmesi.',
        approach: 'Uzun dönem stajda FreeBSD ve VxWorks altındaki NVRAM sürücüsünün yürütme akışı breakpoint ve watchpoint ile izlenerek DMA ve bellek erişimleri doğrulandı. TÜBİTAK STAR döneminde ise WinForms C# ve Visual C++ güç kartı test uygulamaları güncellendi ve yeni bir kart için sıfırdan test GUI geliştirildi.',
        proof: [
          '2 ayrı dönem: Uzun Dönem Staj (Tem 2023 – Oca 2024) ve TÜBİTAK STAR (Şub – Haz 2024).',
          'Kart seviyesi doğrulama kapsamı ve test tekrarlanabilirliği genişletildi.',
          'Kurum gizliliği nedeniyle kod paylaşılmamaktadır.'
        ]
      },
      en: {
        title: 'TÜBİTAK SAGE — NVRAM & Power Board Test GUI',
        tags: ['FreeBSD', 'VxWorks', 'NVRAM / DMA', 'C# WinForms', 'Visual C++'],
        problem: 'Diagnose low-level driver stalls and deliver repeatable GUI verification software for defense power boards.',
        approach: 'During the long-term internship, traced an NVRAM driver under FreeBSD and VxWorks using breakpoints/watchpoints to verify DMA and memory behavior. During TÜBİTAK STAR, updated WinForms C# and Visual C++ power board test tools and built a new GUI verifier from scratch.',
        proof: [
          'Two distinct periods: Long-term Internship (Jul 2023 – Jan 2024) and TÜBİTAK STAR (Feb – Jun 2024).',
          'Expanded hardware-level verification coverage and repeatability.',
          'Source code remains confidential under defense R&D policies.'
        ]
      }
    }
  };

  const WOKWI_PROJECTS = {
    bmp280: {
      label: 'BMP280 (I2C · 0x76)',
      url: 'https://wokwi.com/projects/482415318448220161',
      embed: 'https://wokwi.com/projects/482415318448220161?view=split',
      repo: 'https://github.com/furkan-izgi/BMP280_STM32_Driver'
    },
    mpu6050: {
      label: 'MPU6050 (I2C · 0x68)',
      url: 'https://wokwi.com/projects/482414637332967425',
      embed: 'https://wokwi.com/projects/482414637332967425?view=split',
      repo: 'https://github.com/furkan-izgi/MPU6050_STM32_Driver'
    },
    bh1750: {
      label: 'BH1750 (I2C · 0x23)',
      url: 'https://wokwi.com/projects/482414954723342337',
      embed: 'https://wokwi.com/projects/482414954723342337?view=split',
      repo: 'https://github.com/furkan-izgi/BH1750_STM32_Driver'
    }
  };

  let currentLang = detectLang();
  let lastFocusedEl = null;
  let activeCertIndex = -1;

  function detectLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (_) {
      /* ignore storage restrictions */
    }
    const nav = (navigator.language || '').slice(0, 2).toLowerCase();
    return SUPPORTED.includes(nav) ? nav : 'tr';
  }

  function t(key) {
    const dict = window.FI_I18N || {};
    return (dict[currentLang] && dict[currentLang][key]) || (dict.tr && dict.tr[key]) || key;
  }

  function applyLang(lang) {
    currentLang = SUPPORTED.includes(lang) ? lang : 'tr';
    document.documentElement.lang = currentLang;
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {
      /* ignore storage restrictions */
    }

    const pageType = document.body.dataset.page || 'home';
    document.title = pageType === 'certs' ? t('meta.certsTitle') : t('meta.homeTitle');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', pageType === 'certs' ? t('meta.certsDesc') : t('meta.homeDesc'));
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function showToast(msg) {
    let el = document.getElementById('fi-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(el._timer);
    el._timer = window.setTimeout(() => el.classList.remove('show'), 2600);
  }

  function openModal(modal) {
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.classList.add('open');
    document.body.classList.add('modal-open');
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
    if (modal.id === 'wokwi-modal') {
      const iframe = modal.querySelector('iframe');
      if (iframe) iframe.src = 'about:blank';
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function bindLangSwitchers() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });
  }

  function bindMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;
    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function bindPcbCompare() {
    const box = document.getElementById('pcb-compare');
    if (!box) return;
    const range = box.querySelector('.pcb-range');
    const realImg = box.querySelector('.pcb-img-real');
    const renderImg = box.querySelector('.pcb-img-render');

    const syncSplit = (val) => {
      box.style.setProperty('--split', `${val}%`);
    };
    if (range) {
      syncSplit(range.value);
      range.addEventListener('input', (e) => syncSplit(e.target.value));
    }

    box.querySelectorAll('.pcb-side-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const side = btn.dataset.side === 'bottom' ? 'bottom' : 'top';
        box.querySelectorAll('.pcb-side-btn').forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
        if (realImg) realImg.src = `assets/atev22-${side}-pcb.webp`;
        if (renderImg) renderImg.src = `assets/atev22-${side}-render.webp`;
      });
    });
  }

  function bindProjectFilters() {
    const pills = document.querySelectorAll('[data-proj-filter]');
    const cards = document.querySelectorAll('[data-proj-cat]');
    if (!pills.length || !cards.length) return;
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const cat = pill.dataset.projFilter;
        pills.forEach((p) => {
          const active = p === pill;
          p.classList.toggle('active', active);
          p.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        cards.forEach((card) => {
          const cats = (card.dataset.projCat || '').split(' ');
          const show = cat === 'all' || cats.includes(cat);
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  function bindCaseModal() {
    const modal = document.getElementById('case-modal');
    if (!modal) return;
    const titleEl = modal.querySelector('#case-modal-title');
    const tagsEl = modal.querySelector('#case-modal-tags');
    const probEl = modal.querySelector('#case-modal-problem');
    const appEl = modal.querySelector('#case-modal-approach');
    const listEl = modal.querySelector('#case-modal-proof');
    const ghLink = modal.querySelector('#case-modal-github');
    const confNote = modal.querySelector('#case-modal-confidential');

    document.querySelectorAll('[data-case]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const key = trigger.dataset.case;
        const entry = CASE_STUDIES[key];
        if (!entry) return;
        const data = entry[currentLang] || entry.tr;
        titleEl.textContent = data.title;
        tagsEl.innerHTML = '';
        data.tags.forEach((tag) => {
          const span = document.createElement('span');
          span.className = 'chip';
          span.textContent = tag;
          tagsEl.appendChild(span);
        });
        probEl.textContent = data.problem;
        appEl.textContent = data.approach;
        listEl.innerHTML = '';
        data.proof.forEach((line) => {
          const li = document.createElement('li');
          li.textContent = line;
          listEl.appendChild(li);
        });
        if (entry.github) {
          ghLink.href = entry.github;
          ghLink.hidden = false;
          if (confNote) confNote.hidden = true;
        } else {
          ghLink.removeAttribute('href');
          ghLink.hidden = true;
          if (confNote) confNote.hidden = false;
        }
        openModal(modal);
      });
    });
  }

  function bindWokwiModal() {
    const modal = document.getElementById('wokwi-modal');
    if (!modal) return;
    const iframe = modal.querySelector('#wokwi-iframe');
    const extLink = modal.querySelector('#wokwi-ext-link');
    const repoLink = modal.querySelector('#wokwi-repo-link');
    const tabs = modal.querySelectorAll('[data-wokwi-chip]');

    const loadChip = (chipKey) => {
      const cfg = WOKWI_PROJECTS[chipKey];
      if (!cfg) return;
      tabs.forEach((tab) => {
        const active = tab.dataset.wokwiChip === chipKey;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      iframe.src = cfg.embed;
      extLink.href = cfg.url;
      repoLink.href = cfg.repo;
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => loadChip(tab.dataset.wokwiChip));
    });

    document.querySelectorAll('[data-open-wokwi]').forEach((btn) => {
      btn.addEventListener('click', () => {
        loadChip(btn.dataset.openWokwi || 'bmp280');
        openModal(modal);
      });
    });
  }

  function bindCopyEmail() {
    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(EMAIL);
          showToast(t('toast.copied'));
        } catch (_) {
          const temp = document.createElement('textarea');
          temp.value = EMAIL;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
          showToast(t('toast.copied'));
        }
      });
    });
  }

  function bindCertsPage() {
    const pills = document.querySelectorAll('[data-cert-filter]');
    const cards = Array.from(document.querySelectorAll('[data-cert-cat]'));
    if (!cards.length) return;

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const cat = pill.dataset.certFilter;
        pills.forEach((p) => {
          const active = p === pill;
          p.classList.toggle('active', active);
          p.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        cards.forEach((card) => {
          const show = cat === 'all' || card.dataset.certCat === cat;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });

    const modal = document.getElementById('lightbox-modal');
    if (!modal) return;
    const stageEl = modal.querySelector('#lightbox-stage');
    const titleEl = modal.querySelector('#lightbox-title');
    const orgEl = modal.querySelector('#lightbox-org');
    const verifyEl = modal.querySelector('#lightbox-verify');
    const prevBtn = modal.querySelector('#lightbox-prev');
    const nextBtn = modal.querySelector('#lightbox-next');

    const visibleCards = () => cards.filter((c) => !c.classList.contains('is-hidden'));

    const showIndex = (idx) => {
      const list = visibleCards();
      if (!list.length) return;
      activeCertIndex = (idx + list.length) % list.length;
      const card = list[activeCertIndex];
      const img = card.querySelector('img');
      const name = card.querySelector('.cert-name');
      const org = card.querySelector('.cert-org');
      const verify = card.querySelector('.cert-verify');
      stageEl.innerHTML = '';
      const fullImg = document.createElement('img');
      fullImg.id = 'lightbox-img';
      fullImg.src = img.src;
      fullImg.alt = img.alt;
      stageEl.appendChild(fullImg);
      titleEl.textContent = name ? name.textContent : '';
      orgEl.textContent = org ? org.textContent : '';
      if (verify && verify.href) {
        verifyEl.href = verify.href;
        verifyEl.hidden = false;
      } else {
        verifyEl.removeAttribute('href');
        verifyEl.hidden = true;
      }
    };

    cards.forEach((card) => {
      const btn = card.querySelector('.cert-thumb-btn');
      const zoom = card.querySelector('[data-cert-zoom]');
      const triggerOpen = () => {
        const idx = visibleCards().indexOf(card);
        if (idx >= 0) {
          showIndex(idx);
          openModal(modal);
        }
      };
      if (btn) btn.addEventListener('click', triggerOpen);
      if (zoom) zoom.addEventListener('click', triggerOpen);
    });

    if (prevBtn) prevBtn.addEventListener('click', () => showIndex(activeCertIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showIndex(activeCertIndex + 1));

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'ArrowLeft') showIndex(activeCertIndex - 1);
      if (e.key === 'ArrowRight') showIndex(activeCertIndex + 1);
    });
  }

  function bindGlobalModals() {
    document.querySelectorAll('.modal-backdrop').forEach((modal) => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modal);
      });
      const closeBtn = modal.querySelector('.modal-close');
      if (closeBtn) closeBtn.addEventListener('click', () => closeModal(modal));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m));
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindLangSwitchers();
    bindMobileMenu();
    bindPcbCompare();
    bindProjectFilters();
    bindCaseModal();
    bindWokwiModal();
    bindCopyEmail();
    bindCertsPage();
    bindGlobalModals();
    applyLang(currentLang);
  });
})();

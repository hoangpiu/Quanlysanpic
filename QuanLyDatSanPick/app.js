// Application Logic for Sân Pickleball Nhanh

let currentCity = 'ha-noi';
let currentDistrict = 'Tất cả Quận/Huyện';
let currentType = 'all';
let selectedAmenities = new Set();
let searchQuery = '';
let currentSort = 'default';

// User State & History
let currentUser = null; // null or { name, phone }
let userBookings = [
  {
    id: 'SPN-882194',
    courtName: 'Pickleball Bồ Đề - 237 Phú Viên',
    date: 'Hôm nay',
    time: '18:00 - 19:00, 19:00 - 20:00',
    totalPrice: 440000,
    status: 'Đã xác nhận'
  }
];

// Modal Booking State
let selectedCourtForBooking = null;
let selectedBookingSlots = new Set();
let selectedBookingDate = 'Hôm nay';
let currentAuthMode = 'login'; // 'login' or 'register'

document.addEventListener('DOMContentLoaded', () => {
  initCityTabs();
  initDistrictSelect();
  initAmenitiesFilters();
  initEventListeners();
  renderCourts();
  renderTournaments();
  renderShop();
  renderNews();
  updateAuthNavUI();
});

// Render City Tabs
function initCityTabs() {
  const container = document.getElementById('cityTabs');
  container.innerHTML = CITIES.map(city => `
    <button class="city-tab ${city.id === currentCity ? 'active' : ''}" onclick="selectCity('${city.id}')">
      ${city.name} <span class="count-badge">${city.count} sân</span>
    </button>
  `).join('');
}

function selectCity(cityId) {
  currentCity = cityId;
  const cityObj = CITIES.find(c => c.id === cityId);
  if (cityObj) {
    document.getElementById('currentCityTitle').innerText = cityObj.name.replace('Thành phố ', 'Pickleball ').replace('Tỉnh ', 'Pickleball ');
  }
  initCityTabs();
  initDistrictSelect();
  renderCourts();
}

// Populate District Filter
function initDistrictSelect() {
  const select = document.getElementById('districtSelect');
  const districts = DISTRICTS_MAP[currentCity] || ['Tất cả Quận/Huyện'];
  currentDistrict = 'Tất cả Quận/Huyện';
  select.innerHTML = districts.map(d => `<option value="${d}">${d}</option>`).join('');
}

// Amenities Tag Filtering
function initAmenitiesFilters() {
  const buttons = document.querySelectorAll('#amenitiesFilter .tag-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const amenity = btn.getAttribute('data-amenity');
      if (selectedAmenities.has(amenity)) {
        selectedAmenities.delete(amenity);
        btn.classList.remove('active');
      } else {
        selectedAmenities.add(amenity);
        btn.classList.add('active');
      }
      renderCourts();
    });
  });
}

// Global Event Listeners
function initEventListeners() {
  document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderCourts();
  });

  document.getElementById('districtSelect').addEventListener('change', (e) => {
    currentDistrict = e.target.value;
    renderCourts();
  });

  document.getElementById('typeSelect').addEventListener('change', (e) => {
    currentType = e.target.value;
    renderCourts();
  });

  document.getElementById('sortSelect').addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderCourts();
  });

  document.getElementById('btnSearchFilter').addEventListener('click', () => {
    renderCourts();
  });

  // Modal close
  document.getElementById('btnCloseModal').addEventListener('click', closeBookingModal);
  document.getElementById('bookingModal').addEventListener('click', (e) => {
    if (e.target.id === 'bookingModal') closeBookingModal();
  });
}

// Filter and Render Courts
function renderCourts() {
  let filtered = COURTS_DATA.filter(court => {
    if (court.city !== currentCity) return false;

    if (searchQuery) {
      const matchName = court.name.toLowerCase().includes(searchQuery);
      const matchAddr = court.address.toLowerCase().includes(searchQuery);
      if (!matchName && !matchAddr) return false;
    }

    if (currentDistrict !== 'Tất cả Quận/Huyện' && court.district !== currentDistrict) {
      return false;
    }

    if (currentType !== 'all' && court.type !== currentType && court.type !== 'both') {
      return false;
    }

    if (selectedAmenities.size > 0) {
      for (let am of selectedAmenities) {
        if (!court.amenities.includes(am)) return false;
      }
    }

    return true;
  });

  if (currentSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (currentSort === 'price-asc') {
    filtered.sort((a, b) => a.priceMorning - b.priceMorning);
  } else if (currentSort === 'price-desc') {
    filtered.sort((a, b) => b.priceEvening - a.priceEvening);
  }

  document.getElementById('resultsCount').innerHTML = `Danh sách cụm sân (<span>${filtered.length}</span> sân tìm thấy)`;

  const grid = document.getElementById('courtsGrid');
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: var(--bg-card); border-radius: var(--radius-md);">
        <p style="font-size: 2.5rem; margin-bottom: 10px;">🔍</p>
        <h3 style="margin-bottom: 8px;">Không tìm thấy sân phù hợp</h3>
        <p style="color: var(--text-muted);">Vui lòng thử thay đổi khu vực hoặc chọn tỉnh thành khác trên thanh điều hướng.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(court => {
    const typeLabel = court.type === 'indoor' ? '🏛️ Trong nhà' : (court.type === 'outdoor' ? '☀️ Ngoài trời' : '🌟 Tổ hợp');
    const formattedPriceM = new Intl.NumberFormat('vi-VN').format(court.priceMorning);

    return `
      <div class="court-card">
        <div class="card-img-wrapper">
          <img src="${court.image}" alt="${court.name}" class="card-img" loading="lazy">
          <span class="card-type-badge">${typeLabel}</span>
          <span class="card-rating">⭐ ${court.rating.toFixed(1)} (${court.reviewsCount})</span>
        </div>
        <div class="card-content">
          <h3 class="card-title">${court.name}</h3>
          <p class="card-address">📍 ${court.address}</p>
          
          <div class="card-info-row">
            <div>
              <span style="color: var(--text-muted); font-size: 0.8rem;">Quy mô sân</span><br>
              <strong>⚡ ${court.courtCount} Sân tiêu chuẩn</strong>
            </div>
            <div style="text-align: right;">
              <span style="color: var(--text-muted); font-size: 0.8rem;">Giá thuê chỉ từ</span><br>
              <span class="price-tag">${formattedPriceM}đ <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 400;">/giờ</span></span>
            </div>
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 16px;">
            ${court.amenities.slice(0, 3).map(a => `<span style="background: rgba(255,255,255,0.06); font-size: 0.75rem; padding: 2px 8px; border-radius: 10px; color: var(--text-muted);">${a}</span>`).join('')}
            ${court.amenities.length > 3 ? `<span style="font-size: 0.75rem; color: var(--primary-neon);">+${court.amenities.length - 3} nữa</span>` : ''}
          </div>

          <div class="card-actions">
            <a href="tel:${court.phone.replace(/\s+/g, '')}" class="btn btn-outline" style="font-size: 0.85rem;">📞 ${court.phone}</a>
            <button class="btn btn-primary" onclick="openBookingModal(${court.id})">⚡ Đặt sân ngay</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Render Tournaments
function renderTournaments() {
  const grid = document.getElementById('tournamentsGrid');
  grid.innerHTML = TOURNAMENTS_DATA.map(t => `
    <div class="court-card">
      <div class="card-img-wrapper" style="height: 180px;">
        <img src="${t.image}" alt="${t.title}" class="card-img">
        <span class="card-type-badge" style="background: var(--primary-neon); color: #0b1329;">🏆 ${t.status}</span>
      </div>
      <div class="card-content">
        <h3 class="card-title">${t.title}</h3>
        <p style="color: var(--primary-emerald); font-weight: 700; font-size: 0.9rem; margin-bottom: 6px;">📅 ${t.date}</p>
        <p class="card-address">📍 ${t.location}</p>
        <div style="background: rgba(255,255,255,0.03); padding: 10px; border-radius: 8px; margin-bottom: 15px; font-size: 0.88rem;">
          <div>💰 Giải thưởng: <strong style="color: var(--accent-amber);">${t.prize}</strong></div>
          <div style="color: var(--text-muted); margin-top: 4px;">🎯 Hạng mục: ${t.categories}</div>
        </div>
        <button class="btn btn-primary" style="width: 100%;" onclick="alert('Đăng ký tham gia giải đấu ${t.title} thành công! Ban tổ chức sẽ gửi lệ phí và lịch thi đấu qua SĐT của bạn.')">🏆 Đăng Ký Thi Đấu</button>
      </div>
    </div>
  `).join('');
}



// Render Shop Items
function renderShop() {
  const grid = document.getElementById('shopGrid');
  grid.innerHTML = SHOP_ITEMS.map(item => {
    const formattedPrice = new Intl.NumberFormat('vi-VN').format(item.price);
    const formattedOrig = new Intl.NumberFormat('vi-VN').format(item.originalPrice);
    return `
      <div class="court-card">
        <div class="card-img-wrapper" style="height: 220px; background: #ffffff; padding: 12px; display: flex; align-items: center; justify-content: center;">
          <img src="${item.image}" alt="${item.name}" class="card-img" style="object-fit: contain; width: 100%; height: 100%;">
          <span class="card-type-badge" style="background: #ef4444; color: #fff;">🔥 ${item.badge}</span>
        </div>
        <div class="card-content">
          <span style="color: var(--text-muted); font-size: 0.78rem; text-transform: uppercase;">${item.category}</span>
          <h3 class="card-title" style="font-size: 1.05rem; margin-bottom: 8px;">${item.name}</h3>
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 15px;">
            <span style="color: var(--primary-neon); font-weight: 800; font-size: 1.2rem;">${formattedPrice}đ</span>
            <span style="color: var(--text-muted); text-decoration: line-through; font-size: 0.85rem;">${formattedOrig}đ</span>
          </div>
          <button class="btn btn-primary" style="width: 100%;" onclick="alert('Đã thêm sản phẩm ${item.name} vào giỏ hàng! Đơn hàng sẽ được giao trong 24h.')">🛒 Mua Ngay</button>
        </div>
      </div>
    `;
  }).join('');
}

// Render News Section
function renderNews() {
  const container = document.getElementById('newsGrid');
  container.innerHTML = NEWS_DATA.map(g => `
    <div class="guide-card">
      <img src="${g.image}" alt="${g.title}" class="guide-img" loading="lazy">
      <div class="guide-content">
        <div class="guide-category">${g.category} • ${g.date}</div>
        <h3 class="guide-title">${g.title}</h3>
        <p style="color: var(--text-muted); font-size: 0.88rem; line-height: 1.5;">${g.summary}</p>
      </div>
    </div>
  `).join('');
}

// Modal Booking Logic
function openBookingModal(courtId) {
  const court = COURTS_DATA.find(c => c.id === courtId);
  if (!court) return;

  selectedCourtForBooking = court;
  selectedBookingSlots.clear();
  selectedBookingDate = 'Hôm nay';

  renderModalContent();
  document.getElementById('bookingModal').classList.add('active');
}

function closeBookingModal() {
  document.getElementById('bookingModal').classList.remove('active');
}

function renderModalContent() {
  const court = selectedCourtForBooking;
  const formattedPriceM = new Intl.NumberFormat('vi-VN').format(court.priceMorning);
  const formattedPriceE = new Intl.NumberFormat('vi-VN').format(court.priceEvening);

  let totalPrice = 0;
  selectedBookingSlots.forEach(time => {
    const slot = TIME_SLOTS.find(s => s.time === time);
    if (slot) {
      totalPrice += slot.period === 'evening' ? court.priceEvening : court.priceMorning;
    }
  });
  const formattedTotalPrice = new Intl.NumberFormat('vi-VN').format(totalPrice);

  const modalBody = document.getElementById('modalContent');
  modalBody.innerHTML = `
    <img src="${court.image}" class="modal-hero-img" alt="${court.name}">
    
    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; flex-wrap: wrap; gap: 10px;">
      <div>
        <h2 style="font-size: 1.6rem; font-weight: 800; color: var(--text-light);">${court.name}</h2>
        <p style="color: var(--text-muted); font-size: 0.95rem;">📍 ${court.address}</p>
      </div>
      <span style="background: var(--bg-card); border: 1px solid var(--border-glow); padding: 6px 14px; border-radius: 20px; color: var(--accent-amber); font-weight: 700;">
        ⭐ ${court.rating.toFixed(1)} / 5.0 (${court.reviewsCount} lượt đánh giá)
      </span>
    </div>

    <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass); border-radius: var(--radius-md); padding: 16px; margin-bottom: 24px;">
      <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 12px;">${court.description}</p>
      <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        ${court.amenities.map(a => `<span style="background: rgba(132,204,22,0.12); color: var(--primary-neon); font-size: 0.8rem; font-weight: 600; padding: 4px 12px; border-radius: 12px; border: 1px solid rgba(132,204,22,0.3);">✓ ${a}</span>`).join('')}
      </div>
    </div>

    <!-- Date Picker & Slots Header -->
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
      <h3 style="font-size: 1.2rem; font-weight: 700;">📅 Chọn khung giờ đặt sân</h3>
      <div style="display: flex; gap: 8px;">
        <button class="tag-btn ${selectedBookingDate === 'Hôm nay' ? 'active' : ''}" onclick="changeBookingDate('Hôm nay')">Hôm nay</button>
        <button class="tag-btn ${selectedBookingDate === 'Ngày mai' ? 'active' : ''}" onclick="changeBookingDate('Ngày mai')">Ngày mai</button>
        <button class="tag-btn ${selectedBookingDate === 'Ngày kia' ? 'active' : ''}" onclick="changeBookingDate('Ngày kia')">Ngày kia</button>
      </div>
    </div>

    <div style="display: flex; gap: 15px; font-size: 0.85rem; color: var(--text-muted); margin-bottom: 12px;">
      <span>☀️ Sáng/Chiều (06:00 - 17:00): <strong style="color: var(--primary-neon);">${formattedPriceM}đ/h</strong></span>
      <span>🌙 Tối (17:00 - 22:00): <strong style="color: var(--primary-neon);">${formattedPriceE}đ/h</strong></span>
    </div>

    <!-- Time Slots Grid -->
    <div class="booking-slots-grid">
      ${TIME_SLOTS.map((slot, index) => {
    const isBooked = index === 2 || index === 7 || index === 13;
    const isSelected = selectedBookingSlots.has(slot.time);
    const slotPrice = slot.period === 'evening' ? court.priceEvening : court.priceMorning;
    const formattedSlotPrice = new Intl.NumberFormat('vi-VN').format(slotPrice);

    return `
          <button class="slot-btn ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}" 
                  ${isBooked ? 'disabled' : ''} 
                  onclick="toggleSlot('${slot.time}', ${slotPrice})">
            <div>${slot.time}</div>
            <div style="font-size: 0.75rem; opacity: 0.8; margin-top: 2px;">${isBooked ? 'Đã kín' : formattedSlotPrice + 'đ'}</div>
          </button>
        `;
  }).join('')}
    </div>

    <!-- Summary & Confirmation -->
    <div class="booking-summary-box">
      <div>
        <div style="color: var(--text-muted); font-size: 0.85rem;">Tổng số khung giờ chọn: <strong id="selectedSlotsCount" style="color: #fff;">${selectedBookingSlots.size}</strong> slot</div>
        <div style="font-size: 1.3rem; font-weight: 800; color: var(--primary-neon);" id="totalBookingPrice">${formattedTotalPrice} VNĐ</div>
      </div>
      <button class="btn btn-primary" style="padding: 12px 28px; font-size: 1rem;" onclick="confirmBooking()">
        ⚡ Xác nhận Đặt Sân
      </button>
    </div>
  `;
}

function changeBookingDate(dateStr) {
  selectedBookingDate = dateStr;
  selectedBookingSlots.clear();
  renderModalContent();
}

function toggleSlot(slotTime, price) {
  if (selectedBookingSlots.has(slotTime)) {
    selectedBookingSlots.delete(slotTime);
  } else {
    selectedBookingSlots.add(slotTime);
  }
  renderModalContent();
}

function confirmBooking() {
  if (selectedBookingSlots.size === 0) {
    alert('Vui lòng chọn ít nhất 1 khung giờ chơi!');
    return;
  }

  let totalPrice = 0;
  selectedBookingSlots.forEach(time => {
    const slot = TIME_SLOTS.find(s => s.time === time);
    if (slot) {
      totalPrice += slot.period === 'evening' ? selectedCourtForBooking.priceEvening : selectedCourtForBooking.priceMorning;
    }
  });

  const bookingId = 'SPN-' + Math.floor(100000 + Math.random() * 900000);
  const timeList = Array.from(selectedBookingSlots).join(', ');

  userBookings.unshift({
    id: bookingId,
    courtName: selectedCourtForBooking.name,
    date: selectedBookingDate,
    time: timeList,
    totalPrice: totalPrice,
    status: 'Đã xác nhận'
  });

  alert(`🎉 ĐẶT SÂN THÀNH CÔNG!\n\n📌 Mã đơn đặt: ${bookingId}\n🏟️ Sân: ${selectedCourtForBooking.name}\n📅 Ngày chơi: ${selectedBookingDate}\n⏰ Khung giờ: ${timeList}\n\nĐơn đặt hàng đã được lưu vào Lịch sử đơn hàng của bạn.`);

  closeBookingModal();
}

// Auth Modal Switching & Handling
function openAuthModal(mode) {
  switchAuthTab(mode);
  document.getElementById('authModal').classList.add('active');
}

function closeAuthModal() {
  document.getElementById('authModal').classList.remove('active');
}

function switchAuthTab(mode) {
  currentAuthMode = mode;
  const btnLogin = document.getElementById('tabAuthLogin');
  const btnRegister = document.getElementById('tabAuthRegister');
  const title = document.getElementById('authModalTitle');
  const subtitle = document.getElementById('authModalSubtitle');
  const nameGroup = document.getElementById('registerNameGroup');
  const btnSubmit = document.getElementById('btnAuthSubmit');

  if (mode === 'login') {
    btnLogin.style.background = 'var(--primary-neon)';
    btnLogin.style.color = '#0b1329';
    btnLogin.style.fontWeight = '700';
    btnRegister.style.background = 'transparent';
    btnRegister.style.color = 'var(--text-muted)';
    btnRegister.style.fontWeight = 'normal';

    title.innerText = 'Đăng nhập tài khoản';
    subtitle.innerText = 'Trải nghiệm hệ thống đặt sân hiện đại Sân Pickleball Nhanh';
    nameGroup.style.display = 'none';
    btnSubmit.innerText = 'Đăng nhập ngay';
  } else {
    btnRegister.style.background = 'var(--primary-neon)';
    btnRegister.style.color = '#0b1329';
    btnRegister.style.fontWeight = '700';
    btnLogin.style.background = 'transparent';
    btnLogin.style.color = 'var(--text-muted)';
    btnLogin.style.fontWeight = 'normal';

    title.innerText = 'Đăng ký tài khoản';
    subtitle.innerText = 'Tạo tài khoản mới để đặt sân thần tốc và nhận nhiều ưu đãi';
    nameGroup.style.display = 'block';
    btnSubmit.innerText = 'Đăng ký tài khoản';
  }
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const phone = document.getElementById('authPhoneInput').value.trim();
  const nameInput = document.getElementById('authNameInput').value.trim();

  if (currentAuthMode === 'register' && !nameInput) {
    alert('Vui lòng nhập Họ và tên!');
    return;
  }

  currentUser = {
    name: nameInput || 'Khách hàng',
    phone: phone
  };

  alert(currentAuthMode === 'login' ? `Xin chào ${currentUser.name}, Đăng nhập thành công!` : `Tạo tài khoản ${currentUser.name} thành công!`);
  updateAuthNavUI();
  closeAuthModal();
}

function updateAuthNavUI() {
  const container = document.getElementById('authNavContainer');
  if (currentUser) {
    container.innerHTML = `
      <button class="btn btn-outline" onclick="openMyBookingsModal()">🎟️ Đơn của tôi (${userBookings.length})</button>
      <span style="color: var(--primary-neon); font-weight: 700; font-size: 0.9rem;">👋 ${currentUser.name}</span>
      <button class="btn btn-outline" style="padding: 6px 12px; font-size: 0.8rem;" onclick="logoutUser()">Đăng xuất</button>
    `;
  } else {
    container.innerHTML = `
      <button class="btn btn-outline" onclick="openMyBookingsModal()">🎟️ Đơn của tôi (${userBookings.length})</button>
      <button class="btn btn-outline" onclick="openAuthModal('login')">Đăng nhập</button>
      <button class="btn btn-primary" onclick="openAuthModal('register')">Đăng ký</button>
    `;
  }
}

function logoutUser() {
  currentUser = null;
  updateAuthNavUI();
  alert('Đã đăng xuất tài khoản!');
}

// My Bookings Modal
function openMyBookingsModal() {
  const container = document.getElementById('myBookingsList');
  if (userBookings.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px 0; color: var(--text-muted);">
        <p style="font-size: 2rem; margin-bottom: 8px;">🎟️</p>
        <p>Bạn chưa có đơn đặt sân nào. Hãy đặt sân ngay hôm nay!</p>
      </div>
    `;
  } else {
    container.innerHTML = userBookings.map(b => `
      <div style="background: var(--bg-card); border: 1px solid var(--border-glass); border-radius: var(--radius-md); padding: 16px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
        <div>
          <span style="background: rgba(132,204,22,0.15); color: var(--primary-neon); font-weight: 700; padding: 2px 8px; border-radius: 10px; font-size: 0.75rem;">${b.id}</span>
          <h4 style="font-size: 1.05rem; font-weight: 700; margin: 4px 0;">${b.courtName}</h4>
          <p style="color: var(--text-muted); font-size: 0.85rem;">📅 Ngày: ${b.date} • ⏰ Khung giờ: ${b.time}</p>
        </div>
        <div style="text-align: right;">
          <span style="color: var(--primary-neon); font-weight: 800; font-size: 1.1rem;">${new Intl.NumberFormat('vi-VN').format(b.totalPrice)}đ</span><br>
          <span style="color: #22c55e; font-size: 0.8rem; font-weight: 600;">✓ ${b.status}</span>
        </div>
      </div>
    `).join('');
  }
  document.getElementById('myBookingsModal').classList.add('active');
}

function closeMyBookingsModal() {
  document.getElementById('myBookingsModal').classList.remove('active');
}

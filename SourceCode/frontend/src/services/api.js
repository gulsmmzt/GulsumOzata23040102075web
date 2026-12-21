// Backend ile konuşan tüm istekler bu dosyada toplanır.
// Böylece adres değişirse sadece burayı düzeltmek yeterli olur.
const API_BASE = 'http://localhost:8080/api';
const SESSION_KEY = 'lunarcana_session';

// ---- Oturum (token) yönetimi ----
export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

export function saveSession(authResponse) {
  // Backend'in döndüğü cevabı sayfaların kullandığı biçime çeviriyoruz
  const session = {
    token: authResponse.token,
    id: authResponse.id,
    fullName: authResponse.username,
    email: authResponse.email,
    role: authResponse.role === 'ADMIN' ? 'admin' : 'member'
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

// Profil güncellenince oturumdaki ad/e-posta da güncellenir
export function updateSessionInfo(changes) {
  const session = getSession();
  if (!session) return;
  localStorage.setItem(SESSION_KEY, JSON.stringify({ ...session, ...changes }));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

async function request(path, options = {}) {
  const session = getSession();
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };

  // Giriş yapılmışsa her isteğe token eklenir; backend kim olduğumuzu buradan anlar
  if (session?.token) {
    headers.Authorization = `Bearer ${session.token}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch {
    // Sunucuya hiç ulaşılamadı (backend kapalı / internet yok)
    throw new Error('Cannot reach the Lunarcana server. Please make sure the backend is running.');
  }

  if (!response.ok) {
    // Token süresi dolduysa / geçersizse oturumu kapat
    if (response.status === 401 && session?.token) {
      clearSession();
    }

    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      if (body.message) {
        message = body.message;
      } else if (body.messages) {
        // @Valid hataları: { messages: { password: "...", email: "..." } }
        message = Object.values(body.messages).join(' ');
      }
    } catch {
      // cevap JSON değilse varsayılan mesaj kalır
    }
    throw new Error(message);
  }

  return response.status === 204 ? null : response.json();
}

// ---- Kimlik doğrulama ----
export function login(email, password) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

export function register(username, email, password, kvkkAccepted) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, email, password, kvkkAccepted })
  });
}

export function getMe() {
  return request('/auth/me');
}

// ---- Ürünler (Moon Coin paketleri) ----
export function getProducts() {
  return request('/products');
}

// ---- Siparişler ----
// items: [{ productId, quantity }]
export function checkout(items) {
  return request('/orders', {
    method: 'POST',
    body: JSON.stringify({ items })
  });
}

export function getMyOrders() {
  return request('/orders/my');
}

// ---- Ürün soruları ----
export function getProductQuestions(productId) {
  return request(`/products/${productId}/questions`);
}

export function askQuestion(productId, text) {
  return request(`/products/${productId}/questions`, {
    method: 'POST',
    body: JSON.stringify({ text })
  });
}

// ---- Admin ----
export function createProduct(product) {
  return request('/products', {
    method: 'POST',
    body: JSON.stringify(product)
  });
}

export function updateStock(productId, value) {
  return request(`/products/${productId}/stock?value=${value}`, { method: 'PUT' });
}

export function getAdminQuestions(onlyUnanswered) {
  return request(`/admin/questions?unanswered=${onlyUnanswered}`);
}

export function answerQuestion(questionId, text) {
  return request(`/admin/questions/${questionId}/answer`, {
    method: 'PUT',
    body: JSON.stringify({ text })
  });
}

// ---- Cüzdan ----
export function getWallet() {
  return request('/wallet');
}

// ---- Fal okumaları ----
// reading: { spreadId, question, topic, cards: ["Past: The Fool", ...], interpretation }
export function saveReading(reading) {
  return request('/readings', {
    method: 'POST',
    body: JSON.stringify(reading)
  });
}

export function getMyReadings() {
  return request('/readings/my');
}

// ---- Hesap ----
export function getProfile() {
  return request('/account/profile');
}

export function updateProfile(profile) {
  return request('/account/profile', {
    method: 'PUT',
    body: JSON.stringify(profile)
  });
}

export function changePassword(currentPassword, newPassword) {
  return request('/account/password', {
    method: 'PUT',
    body: JSON.stringify({ currentPassword, newPassword })
  });
}

export function deleteAccount(password) {
  return request('/account/delete', {
    method: 'POST',
    body: JSON.stringify({ password })
  });
}

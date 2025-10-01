

# ✅ Task Management API

Bu proje, görev yönetim sistemi için geliştirilmiş **NestJS tabanlı bir REST API**’dir.  
Kimlik doğrulama JWT ile yapılır, veriler PostgreSQL üzerinde tutulur.  
Swagger arayüzü üzerinden tüm endpointler kolayca test edilebilir.  

---

## 🚀 Başlangıç

### 1. Gereksinimler
- **Docker** ve **Docker Compose** kurulu olmalı.  
(Tüm servisler docker-compose ile ayağa kalkar, ek kurulum gerekmez.)

### 2. Çalıştırma
Projeyi klonladıktan sonra:

```bash
docker compose up -d --build
```

Bu komut, şu servisleri başlatır:
- **API** → http://localhost:3000/api  
- **Swagger UI** → http://localhost:3000/docs  
- **pgAdmin (DB arayüzü)** → http://localhost:5050  

> pgAdmin giriş:  
> Kullanıcı: `admin@example.com`  
> Şifre: `admin`  

---

## 📖 API Kullanımı

### Swagger
Tüm endpointler Swagger üzerinden test edilebilir:  
👉 [http://localhost:3000/docs](http://localhost:3000/docs)

### Önemli Endpointler
- **Kullanıcı oluşturma:** `POST /api/auth/signup`  
- **Giriş (JWT al):** `POST /api/auth/signin`  
- **Profil güncelle:** `PATCH /api/auth/profile`  
- **Görevleri listele:** `GET /api/tasks`  
- **Yeni görev ekle:** `POST /api/tasks`  

JWT token aldıktan sonra Swagger’daki **Authorize** butonu ile giriş yapabilirsiniz.

---

## 🗄️ Veritabanı
- PostgreSQL otomatik başlatılır (Docker içinde).  
- DB adı: `task-management`  
- pgAdmin ile tablolar görüntülenebilir.  

---

## ✅ Teslim Özeti
- API → http://localhost:3000/api  
- Swagger → http://localhost:3000/docs  
- pgAdmin → http://localhost:5050  
- Kullanıcı kayıt/giriş ✔  
- Görev CRUD ✔  
- Kullanıcı profili güncelleme ✔  
- Unit testler ✔  

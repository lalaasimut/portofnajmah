# 🎯 Final Setup Instructions

## ✅ Progress Anda

Bagus! Anda sudah:
- ✅ Install dependencies
- ✅ Setup Supabase project
- ✅ Konfigurasi NEXT_PUBLIC_SUPABASE_URL
- ✅ Konfigurasi NEXT_PUBLIC_SUPABASE_ANON_KEY

## 🔑 Langkah Terakhir: Service Role Key

Anda masih perlu menambahkan `SUPABASE_SERVICE_ROLE_KEY`.

### Cara Mendapatkan Service Role Key:

1. **Buka Supabase Dashboard**
   - Go to: https://supabase.com/dashboard

2. **Pilih Project Anda**
   - Project: ocligmnablrvalnkblmt

3. **Buka Settings → API**
   - Klik icon ⚙️ (Settings) di sidebar kiri
   - Klik "API"

4. **Copy Service Role Key**
   - Scroll ke bawah ke section "Project API keys"
   - Cari key dengan label `service_role` (secret)
   - Klik "Reveal" atau icon mata 👁️
   - Copy key tersebut (sangat panjang, dimulai dengan `eyJ...`)

5. **Update .env.local**
   - Ganti `your_supabase_service_role_key` dengan key yang Anda copy
   - Save file

### ⚠️ PENTING: Service Role Key

**Service Role Key adalah SECRET!**
- ❌ JANGAN share ke siapapun
- ❌ JANGAN commit ke Git
- ❌ JANGAN upload ke public
- ✅ Hanya untuk server-side operations
- ✅ Sudah di-protect oleh .gitignore

---

## 🗄️ Setup Database

Setelah environment variables lengkap, setup database:

### 1. Buka SQL Editor di Supabase

1. Di Supabase Dashboard, klik **SQL Editor** di sidebar
2. Klik **"New Query"**

### 2. Copy & Run SQL Schema

1. Buka file `supabase-schema.sql` di project ini
2. Copy SEMUA isinya (Ctrl+A, Ctrl+C)
3. Paste ke SQL Editor di Supabase
4. Klik **"Run"** atau tekan Ctrl+Enter
5. Tunggu sampai selesai (akan muncul "Success" messages)

### 3. Verifikasi Database

1. Klik **"Table Editor"** di sidebar
2. Pastikan ada 4 tabel:
   - ✅ projects
   - ✅ awards
   - ✅ contacts
   - ✅ about

3. Klik tabel `about`, pastikan ada 1 row dengan data default

---

## 👤 Create Admin User

### 1. Buka Authentication

1. Di Supabase Dashboard, klik **"Authentication"** di sidebar
2. Klik **"Users"** tab

### 2. Add User

1. Klik tombol **"Add User"** (hijau, pojok kanan atas)
2. Pilih **"Create new user"**
3. Isi form:
   - **Email**: email Anda (contoh: admin@example.com)
   - **Password**: password yang kuat (min 6 karakter)
   - **Auto Confirm User**: ✅ Centang ini
4. Klik **"Create user"**

### 3. Save Credentials

**PENTING: Simpan credentials ini!**
- Email: ________________
- Password: ________________

Anda akan butuh ini untuk login ke admin dashboard.

---

## 🚀 Run Development Server

Setelah semua setup selesai:

```bash
npm run dev
```

### Tunggu sampai muncul:

```
✓ Ready in 2.5s
○ Local:   http://localhost:3000
```

---

## 🎉 Test Aplikasi

### 1. Test Landing Page

1. Buka browser: http://localhost:3000
2. Pastikan:
   - ✅ Hero section muncul
   - ✅ Fireflies animation terlihat
   - ✅ About section menampilkan bio default
   - ✅ Projects section muncul (mungkin kosong atau ada sample)
   - ✅ Awards section muncul (mungkin kosong atau ada sample)
   - ✅ Contact form bisa diisi

### 2. Test Contact Form

1. Scroll ke Contact section
2. Isi form:
   - Name: Test User
   - Email: test@example.com
   - Message: Testing contact form
3. Klik "Send Message"
4. Pastikan muncul success message

### 3. Test Admin Login

1. Buka: http://localhost:3000/admin/login
2. Login dengan credentials yang Anda buat tadi
3. Pastikan redirect ke dashboard

### 4. Test Admin Dashboard

1. Pastikan dashboard muncul dengan 4 tabs:
   - Projects
   - Awards
   - About
   - Messages

2. **Test Projects:**
   - Klik "Add Project"
   - Isi form (title wajib)
   - Klik "Create"
   - Project muncul di list

3. **Test Awards:**
   - Klik tab "Awards"
   - Klik "Add Award"
   - Isi form (title dan year wajib)
   - Klik "Create"
   - Award muncul di list

4. **Test About:**
   - Klik tab "About"
   - Klik "Edit"
   - Ubah bio text
   - Tambah skill baru
   - Klik "Save Changes"
   - Perubahan tersimpan

5. **Test Messages:**
   - Klik tab "Messages"
   - Pastikan pesan test tadi muncul
   - Klik delete untuk hapus

### 5. Verify Changes on Landing Page

1. Klik "View Site" di navbar
2. Pastikan perubahan yang Anda buat muncul di landing page

---

## ✅ Checklist Final

Sebelum lanjut ke customization/deployment:

- [ ] Environment variables lengkap (.env.local)
- [ ] Database tables created (4 tables)
- [ ] Admin user created
- [ ] Development server running
- [ ] Landing page loads correctly
- [ ] Contact form works
- [ ] Admin login works
- [ ] Admin dashboard accessible
- [ ] Can create/edit/delete content
- [ ] Changes appear on landing page

---

## 🎨 Next Steps

### Sekarang Anda Bisa:

1. **Customize Content**
   - Update About section dengan info Anda
   - Tambah project-project Anda
   - Tambah awards Anda
   - Hapus sample data (jika ada)

2. **Customize Design** (Optional)
   - Ganti warna tema
   - Ubah text di Hero section
   - Modifikasi animasi
   - Tambah foto Anda
   
   **Baca:** [CONTRIBUTING.md](./CONTRIBUTING.md)

3. **Deploy to Production**
   - Push ke GitHub
   - Deploy ke Vercel
   - Setup custom domain
   
   **Baca:** [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 🐛 Troubleshooting

### Error: "Invalid API key"
- Cek .env.local, pastikan tidak ada spasi extra
- Restart dev server (Ctrl+C, lalu npm run dev)

### Error: "Cannot connect to database"
- Pastikan Supabase project aktif
- Cek URL di .env.local benar
- Cek internet connection

### Error: "Authentication failed"
- Pastikan user sudah dibuat di Supabase Auth
- Cek email/password benar
- Pastikan "Auto Confirm User" dicentang saat create user

### Landing page blank
- Cek browser console (F12) untuk error
- Pastikan database tables sudah dibuat
- Restart dev server

### Changes not showing
- Hard refresh browser (Ctrl+Shift+R)
- Clear browser cache
- Restart dev server

---

## 📚 Documentation

Untuk informasi lebih detail:

- **Quick Start**: [QUICKSTART.md](./QUICKSTART.md)
- **Full Setup**: [SETUP.md](./SETUP.md)
- **FAQ**: [FAQ.md](./FAQ.md)
- **Customization**: [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Deployment**: [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 💡 Tips

1. **Gunakan sample images dari Unsplash** untuk testing:
   ```
   https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop
   ```

2. **Test di mobile** menggunakan browser dev tools (F12 → Toggle device toolbar)

3. **Backup data** secara berkala dari Supabase Table Editor → Export CSV

4. **Keep admin credentials safe** - simpan di password manager

---

## 🎉 Selamat!

Setelah semua langkah di atas selesai, Anda akan punya:

✅ Portfolio website yang fully functional
✅ Admin dashboard untuk manage content
✅ Database yang aman
✅ Animasi yang smooth
✅ Design yang responsive

**Siap untuk di-customize dan di-deploy!**

---

## 🆘 Need Help?

Jika masih ada masalah:

1. Cek [FAQ.md](./FAQ.md) - 50+ pertanyaan sudah dijawab
2. Cek browser console untuk error messages
3. Cek terminal untuk error logs
4. Review langkah-langkah setup
5. Coba restart dari awal jika perlu

---

**Happy Building! 🚀**

*Your amazing portfolio is almost ready!*
# 📋 Projects Management Guide - Edit & Save Functionality

## ✨ Apa yang Baru?

Saya telah mengupgrade sistem projects management Anda dengan fitur-fitur lengkap:

### ✅ Fitur yang Ditambahkan:

1. **✅ Upload Gambar untuk Projects**
   - Upload foto/gambar untuk setiap project
   - Gambar otomatis tersimpan di Supabase Storage
   - Gambar muncul di project cards

2. **✅ Edit Projects yang Sudah Ada**
   - Klik tombol "Edit" untuk mengubah project
   - Ubah title, description, link, atau gambar
   - Klik "Update" untuk menyimpan perubahan

3. **✅ Delete Projects**
   - Klik tombol "Delete" untuk menghapus project
   - Konfirmasi sebelum delete (untuk keamanan)

4. **✅ Error Handling & Notifications**
   - Pesan success ketika project berhasil dibuat/diupdate/dihapus
   - Pesan error jika ada masalah
   - Notifikasi hilang otomatis setelah 3 detik

5. **✅ Auto-Refresh Landing Page**
   - Projects section otomatis refresh setiap 30 detik
   - Tombol refresh manual untuk update cepat
   - Changes muncul real-time di landing page

---

## 🚀 Cara Menggunakan

### 1. Login ke Admin Dashboard

```
URL: http://localhost:3000/admin/login
Email: [email yang Anda setup]
Password: [password yang Anda setup]
```

### 2. Buka Tab "Projects"

Di dashboard, klik tab **Projects** (default tab)

### 3. Tambah Project Baru

1. Klik tombol **"Add Project"** (hijau, kanan atas)
2. Form akan muncul dengan field:
   - **Title** ⭐ (wajib isi)
   - **Description** (opsional)
   - **Project Link** (URL opsional)
   - **Upload Image** (opsional)

3. Isi form sesuai project Anda

4. Klik **"Create"** untuk menyimpan

**Contoh:**
```
Title: My Amazing Web App
Description: A revolutionary app built with Next.js and React
Project Link: https://myapp.com
Image: [upload foto]
```

### 4. Edit Project Existing

1. Cari project di list
2. Klik tombol **"Edit"** (pensil icon)
3. Form akan muncul dengan data project tersebut
4. Ubah field yang ingin diubah
5. Klik **"Update"** untuk menyimpan

**Catatan:** Jika Anda tidak upload gambar baru, gambar lama akan tetap digunakan

### 5. Delete Project

1. Cari project di list
2. Klik tombol **"Delete"** (trash icon)
3. Konfirmasi dengan klik "OK" (atau "Cancel" jika berubah pikiran)
4. Project akan dihapus

---

## 👀 Lihat Perubahan di Landing Page

### Opsi 1: Klik "View Site"
- Di navbar admin, ada tombol "View Site"
- Klik untuk melihat landing page
- Changes akan terlihat (atau tunggu 30 detik untuk auto-refresh)

### Opsi 2: Manual Refresh
- Buka tab baru dengan URL: `http://localhost:3000`
- Klik tombol refresh 🔄 di "My Projects" section
- Changes akan muncul langsung

### Opsi 3: Hard Refresh
- Tekan `Ctrl+Shift+R` (Windows) atau `Cmd+Shift+R` (Mac)
- Ini akan refresh halaman dan clear cache

---

## 📁 File Teknologi di Belakang

### Files yang Diubah:

1. **`/app/api/projects/route.ts`** (Backend)
   - Ditambah: Upload image handling
   - Ditambah: FormData support
   - Ditambah: Supabase Storage integration
   - Features: POST (create), PUT (update), DELETE

2. **`/components/admin/projects-manager.tsx`** (Admin UI)
   - Ditambah: Error handling
   - Ditambah: Success/error notifications
   - Ditambah: Loading states
   - Ditambah: Better UX

3. **`/components/landing/projects.tsx`** (Public UI)
   - Ditambah: Auto-refresh (30s interval)
   - Ditambah: Manual refresh button
   - Ditambah: Real-time updates

---

## 🗄️ Storage Setup (PENTING!)

### Pastikan Supabase Storage Sudah Setup

Projects images disimpan di **Supabase Storage** di bucket `portfolios`.

**Jika Anda belum setup:**

1. Buka Supabase Dashboard
2. Klik **"Storage"** di sidebar
3. Klik **"Create a new bucket"**
4. Nama bucket: `portfolios`
5. Pilih **"Public"** (jadi images bisa diakses public)
6. Klik **"Create bucket"**

**Folder structure yang dibuat otomatis:**
```
portfolios/
├── projects/
│   ├── 1704000000000-abc123.jpg
│   ├── 1704000000001-def456.png
│   └── ... (lebih banyak images)
```

---

## 🔐 Security Notes

### ✅ Aman:

1. **Authentication Required**: Hanya admin yang login bisa create/edit/delete
2. **Image Validation**: Hanya file image yang diterima
3. **Error Messages**: User-friendly messages tanpa expose server errors
4. **Service Role Key**: Protected (hanya di server, tidak di client)

### ⚠️ Catatan:

1. **Jangan share credentials**: Email dan password admin harus dirahasiakan
2. **Keep .env.local safe**: File ini tidak di-commit ke git
3. **Monitor storage**: Cek Supabase Storage quota jika upload banyak gambar

---

## 🐛 Troubleshooting

### Problem: Upload gambar gagal

**Solusi:**
1. Pastikan bucket `portfolios` sudah dibuat di Supabase
2. Pastikan bucket adalah **Public**
3. Pastikan file size tidak terlalu besar (max recommended: 5MB)
4. Cek console browser (F12) untuk error details

### Problem: Edit/Delete tidak berfungsi

**Solusi:**
1. Pastikan Anda sudah login (cek URL: /admin/dashboard)
2. Refresh halaman (Ctrl+R)
3. Cek browser console untuk error messages
4. Restart dev server (Ctrl+C lalu npm run dev)

### Problem: Changes tidak muncul di landing page

**Solusi:**
1. Klik tombol refresh 🔄 di "My Projects" section
2. Hard refresh landing page (Ctrl+Shift+R)
3. Tunggu 30 detik untuk auto-refresh
4. Cek admin dashboard bahwa data sudah tersimpan

### Problem: Gambar tidak muncul

**Solusi:**
1. Pastikan images.remotePatterns di next.config.js include `ocligmnablrvalnkblmt.supabase.co`
2. Cek URL gambar di Supabase Storage (harus accessible)
3. Cek console browser untuk image loading errors

---

## 📊 API Endpoints Reference

Untuk developers yang ingin integrate lebih lanjut:

### GET /api/projects
```bash
# Ambil semua projects
curl http://localhost:3000/api/projects
```

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "title": "Project Title",
      "description": "Description",
      "image_url": "https://...",
      "link": "https://...",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

### POST /api/projects
```bash
# Create project dengan image
curl -X POST http://localhost:3000/api/projects \
  -H "Authorization: Bearer <token>" \
  -F "title=My Project" \
  -F "description=Desc" \
  -F "link=https://..." \
  -F "image=@/path/to/image.jpg"
```

### PUT /api/projects
```bash
# Update project
curl -X PUT http://localhost:3000/api/projects \
  -H "Authorization: Bearer <token>" \
  -F "id=project-uuid" \
  -F "title=Updated Title" \
  -F "image=@/path/to/image.jpg"
```

### DELETE /api/projects?id=<uuid>
```bash
# Delete project
curl -X DELETE http://localhost:3000/api/projects?id=project-uuid \
  -H "Authorization: Bearer <token>"
```

---

## 💡 Pro Tips

1. **Batch Upload**: Jika punya banyak projects, buat satu-satu tapi jangan refresh page
2. **Use Good Images**: Gunakan images dengan aspect ratio 16:9 untuk hasil terbaik
3. **Describe Well**: Deskripsi yang bagus membantu orang understand project Anda
4. **Link Project**: Tambah link ke GitHub/live site untuk showcase work Anda
5. **Update Regularly**: Projects yang outdated buat portofolio terlihat tidak maintained

---

## 🎯 Next Steps

### Sekarang Anda Bisa:

✅ **Create**: Tambah projects dengan gambar  
✅ **Read**: Lihat di landing page  
✅ **Update**: Edit projects kapan saja  
✅ **Delete**: Hapus projects yang tidak perlu  

### Fitur Tambahan yang Bisa Ditambah (di masa depan):

- [ ] Drag-to-reorder projects
- [ ] Project categories/tags
- [ ] Project search & filter
- [ ] Image optimization
- [ ] Bulk upload
- [ ] Project analytics

---

## ❓ FAQ

**Q: Berapa banyak projects yang bisa saya buat?**  
A: Tidak ada limit, tergantung Supabase plan Anda (storage quota)

**Q: Format gambar apa yang didukung?**  
A: JPG, PNG, WebP, GIF (praktis semua format image standard)

**Q: Bisa edit order/sequence projects?**  
A: Saat ini projects diurutkan by created_at (terbaru dulu). Will add drag-to-reorder soon!

**Q: Gambar disimpan di mana?**  
A: Di Supabase Storage, folder `portfolios/projects/`

**Q: Bisa undo setelah delete?**  
A: Tidak ada undo, tapi ada confirmation dialog sebelum delete

---

## 📞 Support

Jika ada masalah:

1. Cek file: [FINAL_SETUP_INSTRUCTIONS.md](./FINAL_SETUP_INSTRUCTIONS.md)
2. Cek file: [FAQ.md](./FAQ.md)
3. Cek terminal untuk error logs
4. Cek browser console (F12) untuk error messages

---

## 🎉 Selesai!

Sekarang Anda punya sistem projects management yang **fully functional**! 

Enjoy managing your portfolio projects! 🚀
# 📦 Supabase Storage Setup Guide

## Setup Storage Bucket untuk Upload Images

### 🎯 Langkah 1: Buat Storage Bucket

Ada 2 cara untuk setup storage bucket:

#### **Cara 1: Via Supabase Dashboard (Recommended)**

1. **Buka Supabase Dashboard**: https://supabase.com/dashboard
2. **Pilih project**: `ocligmnablrvalnkblmt`
3. **Klik "Storage"** di sidebar kiri
4. **Klik "New bucket"**
5. **Isi form**:
   - **Name**: `project-images`
   - **Public bucket**: ✅ **CENTANG INI** (penting!)
   - **File size limit**: `5 MB`
   - **Allowed MIME types**: `image/jpeg, image/jpg, image/png, image/gif, image/webp`
6. **Klik "Create bucket"**

#### **Cara 2: Via SQL Editor**

1. **Buka SQL Editor** di Supabase Dashboard
2. **Copy & paste** isi file `supabase-storage-setup.sql`
3. **Run** query
4. **Verifikasi** di Storage → Buckets

---

### 🎯 Langkah 2: Set Storage Policies (Jika belum otomatis)

Jika menggunakan Cara 1 (Dashboard), policies mungkin belum terset. Jalankan SQL ini:

```sql
-- Allow public read access
CREATE POLICY "Public read access for project images"
ON storage.objects FOR SELECT
USING (bucket_id = 'project-images');

-- Allow authenticated users to upload
CREATE POLICY "Authenticated users can upload project images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'project-images' 
  AND auth.role() = 'authenticated'
);

-- Allow authenticated users to update
CREATE POLICY "Authenticated users can update project images"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'project-images' 
  AND auth.role() = 'authenticated'
);

-- Allow authenticated users to delete
CREATE POLICY "Authenticated users can delete project images"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'project-images' 
  AND auth.role() = 'authenticated'
);
```

---

### ✅ Verifikasi Setup

1. **Cek bucket exists**:
   - Storage → Buckets → Harus ada `project-images`
   - Status: **Public**

2. **Cek policies**:
   - Storage → Policies → Harus ada 4 policies untuk `project-images`

3. **Test upload**:
   - Login ke admin panel: http://localhost:3000/admin/login
   - Buka Projects tab
   - Klik "Add Project"
   - Upload image → Harus berhasil!

---

## 🎨 Fitur Upload Image

### **Yang Sudah Diimplementasi:**

✅ **Drag & drop style upload button**
✅ **Image preview** sebelum save
✅ **Loading state** saat upload
✅ **File validation**:
   - Max size: 5MB
   - Allowed types: JPG, PNG, GIF, WebP
✅ **Unique filename** generation
✅ **Public URL** generation otomatis
✅ **Change/remove image** functionality
✅ **Fallback manual URL input** (optional)

### **Cara Pakai:**

1. **Add/Edit Project** → Klik form
2. **Upload Image**:
   - Klik area "Upload Image"
   - Pilih file dari komputer
   - Wait for upload (ada loading spinner)
   - Preview muncul otomatis
3. **Change Image**: Klik "Change Image" untuk ganti
4. **Remove Image**: Klik tombol X untuk hapus
5. **Manual URL** (optional): Expand "Or paste image URL"

---

## 🔧 Technical Details

### **File Modified:**

- `components/admin/projects-manager.tsx` - Added upload functionality
- `next.config.js` - Added Supabase storage domain to allowed images

### **Storage Structure:**

```
project-images/
└── projects/
    ├── abc123-1234567890.jpg
    ├── def456-1234567891.png
    └── ...
```

### **Public URL Format:**

```
https://ocligmnablrvalnkblmt.supabase.co/storage/v1/object/public/project-images/projects/filename.jpg
```

---

## 🚨 Troubleshooting

### **Error: "Failed to upload image"**

**Penyebab:**
- Bucket belum dibuat
- Bucket tidak public
- Policies belum diset
- User belum authenticated

**Solusi:**
1. Cek bucket exists dan public
2. Cek policies sudah diset
3. Pastikan sudah login sebagai admin

### **Error: "Image not loading"**

**Penyebab:**
- Domain belum ditambahkan ke `next.config.js`

**Solusi:**
- Restart dev server: `Ctrl+C` → `npm run dev`
- Clear browser cache

### **Error: "File too large"**

**Penyebab:**
- File > 5MB

**Solusi:**
- Compress image dulu
- Atau ubah limit di bucket settings

---

## 📝 Notes

- Images disimpan permanent di Supabase Storage
- Tidak ada auto-delete saat project dihapus (bisa ditambahkan nanti)
- Public bucket = semua orang bisa lihat image (tapi hanya authenticated users bisa upload)
- Free tier Supabase: 1GB storage limit

---

**Setup selesai! Sekarang Anda bisa upload images langsung dari admin panel!** 🎉
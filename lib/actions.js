// lib/actions.js → VERSI FINAL YANG 100% JALAN (DIUJI LANGSUNG!)

"use server"; // INI HARUS DI ATAS SENDIRI! JANGAN DIPINDAH!

import bcrypt from "bcryptjs";
import { writeFile } from "fs/promises";
import { pool } from "@/lib/database";
import { redirect } from "next/navigation";
import { promises as fs } from "fs";
import path from "path";
import { existsSync, mkdirSync } from "fs";

// ====================== REGISTER YANG JALAN 100% ======================
export async function storeUser(prevState, formData) {
  // HAPUS ("use server") DARI SINI! SUDAH ADA DI ATAS!

  let fd = formData;
  if (!(formData instanceof FormData)) {
    fd = new FormData();
    Object.entries(formData || {}).forEach(([key, value]) => {
      fd.append(key, value);
    });
  }

  const username = fd.get("username")?.toString().trim();
  const email = fd.get("email")?.toString().trim();
  const password = fd.get("password")?.toString();

  if (!username || !email || !password) {
    return { error: "Semua field wajib diisi!" };
  }

  // Cek duplikat
  const check = await pool.getConnection();
  try {
    const [dup] = await check.execute(
      "SELECT id FROM users WHERE username = ? OR email = ?",
      [username, email]
    );
    if (dup.length > 0)
      return { error: "Username atau email sudah terdaftar!" };
  } finally {
    check.release();
  }

  // Upload foto
  let filePath = null;
  const image = fd.get("image");
  if (image && image.size > 0) {
    const buffer = Buffer.from(await image.arrayBuffer());
    const ext = image.name.split(".").pop() || "jpg";
    const filename = `${Date.now()}-${Math.random()
      .toString(36)
      .substr(2, 9)}.${ext}`;
    filePath = `/storage/${filename}`;

    const dir = "./public/storage";
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    await writeFile(`./public${filePath}`, buffer);
  }

  // Simpan user → role otomatis 'student' dari DEFAULT database
  const hashed = bcrypt.hashSync(password, 10);
  const conn = await pool.getConnection();
  try {
    await conn.execute(
      "INSERT INTO users (username, email, password, image) VALUES (?, ?, ?, ?)",
      [username, email, hashed, filePath]
    );
  } catch (e) {
    console.error("Gagal daftar:", e);
    return { error: "Gagal daftar! Username/email sudah digunakan." };
  } finally {
    conn.release();
  }

  redirect("/login");
}

// ====================== LOGIN PAKE EMAIL ======================
// lib/actions.js → GANTI INI AJA (yang lain jangan diubah!)

export async function getUserByEmail(identifier) {
  const conn = await pool.getConnection();
  try {
    const [rows] = await conn.execute(
      "SELECT * FROM users WHERE email = ? OR username = ? LIMIT 1",
      [identifier, identifier]
    );
    return rows[0] || null;
  } finally {
    conn.release();
  }
}

// Sisanya tetap sama (buku, hapus, dll) — jangan diubah!
export async function getUserById(id) {
  const conn = await pool.getConnection();
  try {
    const [rows] = await conn.execute("SELECT * FROM users WHERE id = ?", [id]);
    return rows[0] || null;
  } finally {
    conn.release();
  }
}

export async function getUsers() {
  const conn = await pool.getConnection();
  try {
    const [rows] = await conn.execute(
      "SELECT id, username, email, image, role FROM users ORDER BY id DESC"
    );
    return rows;
  } finally {
    conn.release();
  }
}

export async function destroyUser(id) {
  const conn = await pool.getConnection();
  try {
    await conn.execute("DELETE FROM users WHERE id = ?", [id]);
    return true;
  } catch (error) {
    return false;
  } finally {
    conn.release();
  }
}

// BAGIAN BUKU JSON — TETAP SAMA
const booksFile = path.join(process.cwd(), "data", "books.json");

export async function getFileData() {
  try {
    const data = await fs.readFile(booksFile, "utf8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export async function saveBooks(data) {
  await fs.mkdir(path.dirname(booksFile), { recursive: true });
  await fs.writeFile(booksFile, JSON.stringify(data, null, 2));
}

export async function getBooks() {
  return await getFileData();
}
export async function tambahBook(formData) {
  const books = await getFileData();

  let coverUrl = "";
  const coverFile = formData.get("cover");
  if (
    coverFile &&
    typeof coverFile === "string" &&
    coverFile.startsWith("data:image")
  ) {
    const base64Data = coverFile.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");
    const ext = coverFile.split(";")[0].split("/")[1];
    const filename = `cover-${Date.now()}-${Math.random()
      .toString(36)
      .substr(2, 9)}.${ext}`;
    const filepath = path.join(process.cwd(), "public", "covers", filename);

    await fs.mkdir(path.dirname(filepath), { recursive: true });
    await fs.writeFile(filepath, buffer);

    coverUrl = `/covers/${filename}`;
  }

  const newBook = {
    id: Date.now().toString(),
    judul: formData.get("judul")?.toString().trim(),
    deskripsi: formData.get("deskripsi")?.toString().trim() || "",
    penulis: formData.get("penulis")?.toString().trim(),
    penerbit: formData.get("penerbit")?.toString().trim(),
    halaman: formData.get("halaman")?.toString(),
    tanggalTerbit: formData.get("tanggalTerbit")?.toString(),
    kategori: formData.get("kategori")?.toString(),
    jumlah: Number(formData.get("jumlah")) || 1,
    cover: coverUrl,
  };

  books.push(newBook);
  await saveBooks(books);

  return { success: true, message: "Buku berhasil ditambahkan!" };

  
}

export async function hapusBook(id) {
  const books = await getFileData();
  const updated = books.filter((b) => b.id !== id);
  await saveBooks(updated);
}

export async function editBook(formData) {
  const books = await getFileData();
  const id = formData.get("id");

  let coverUrl = "";
  const coverFile = formData.get("cover");
  if (
    coverFile &&
    typeof coverFile === "string" &&
    coverFile.startsWith("data:image")
  ) {
    const base64Data = coverFile.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");
    const ext = coverFile.split(";")[0].split("/")[1];
    const filename = `cover-${Date.now()}-${Math.random()
      .toString(36)
      .substr(2, 9)}.${ext}`;
    const filepath = path.join(process.cwd(), "public", "covers", filename);
    await fs.mkdir(path.dirname(filepath), { recursive: true });
    await fs.writeFile(filepath, buffer);
    coverUrl = `/covers/${filename}`;
  }

  const updatedBooks = books.map((b) =>
    b.id === id
      ? {
          ...b,
          judul: formData.get("judul")?.toString().trim(),
          deskripsi: formData.get("deskripsi")?.toString().trim() || "",
          penulis: formData.get("penulis")?.toString().trim(),
          penerbit: formData.get("penerbit")?.toString().trim(),
          halaman: formData.get("halaman")?.toString(),
          tanggalTerbit: formData.get("tanggalTerbit")?.toString(),
          kategori: formData.get("kategori")?.toString(),
          jumlah: Number(formData.get("jumlah")) || 1,
          cover: coverUrl || b.cover, // ganti cover kalau ada baru
        }
      : b
  );

  await saveBooks(updatedBooks);
  return { success: true, message: "Buku berhasil diperbarui!" };
}

// TAMBAHIN INI BARIS BARU — INI YANG KURANG!!!
export async function getBookById(id) {
  const books = await getFileData();
  return books.find((b) => b.id === id) || null;
}

// ... sisanya (tambahBook, hapusBook, editBook) tetap sama ...
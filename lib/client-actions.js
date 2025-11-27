// // lib/client-actions.js
// import { promises as fs } from "fs";
// import path from "path";

// const booksFile = path.join(process.cwd(), "data", "books.json");

// export async function getFileData() {
//   try {
//     const data = await fs.readFile(booksFile, "utf8");
//     return JSON.parse(data);
//   } catch (error) {
//     return [];
//   }
// }

// export async function saveBooks(data) {
//   await fs.mkdir(path.dirname(booksFile), { recursive: true });
//   await fs.writeFile(booksFile, JSON.stringify(data, null, 2));
// }

// export async function getBooks() {
//   return await getFileData();
// }

// export async function tambahBook(formData) {
//   // ... sama kayak sebelumnya
// }

// export async function hapusBook(id) {
//   const books = await getFileData();
//   const updated = books.filter((b) => b.id !== id);
//   await saveBooks(updated);
// }

// export async function getBookById(id) {
//   const books = await getFileData();
//   return books.find((b) => b.id === id) || null;
// }

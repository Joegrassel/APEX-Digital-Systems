import type { Product } from "@/lib/catalog";

const DB_NAME = "apex-shop";
const DB_VERSION = 1;

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("products")) {
        db.createObjectStore("products", { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains("blobs")) {
        db.createObjectStore("blobs");
      }
      if (!db.objectStoreNames.contains("meta")) {
        db.createObjectStore("meta");
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function txDone(tx: IDBTransaction) {
  return new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

export async function dbGetUploads(): Promise<Product[]> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const req = db.transaction("products").objectStore("products").getAll();
    req.onsuccess = () => resolve((req.result as Product[]) ?? []);
    req.onerror = () => reject(req.error);
  });
}

export async function dbPutProduct(product: Product, cover: Blob, file: Blob) {
  const db = await openDb();
  const tx = db.transaction(["products", "blobs"], "readwrite");
  tx.objectStore("products").put(product);
  tx.objectStore("blobs").put(cover, `${product.id}:cover`);
  tx.objectStore("blobs").put(file, `${product.id}:file`);
  await txDone(tx);
}

export async function dbDeleteProduct(id: string) {
  const db = await openDb();
  const tx = db.transaction(["products", "blobs"], "readwrite");
  tx.objectStore("products").delete(id);
  tx.objectStore("blobs").delete(`${id}:cover`);
  tx.objectStore("blobs").delete(`${id}:file`);
  await txDone(tx);
}

export async function dbGetBlob(key: string): Promise<Blob | undefined> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const req = db.transaction("blobs").objectStore("blobs").get(key);
    req.onsuccess = () => resolve(req.result as Blob | undefined);
    req.onerror = () => reject(req.error);
  });
}

export async function dbGetMeta<T>(key: string, fallback: T): Promise<T> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const req = db.transaction("meta").objectStore("meta").get(key);
    req.onsuccess = () => resolve((req.result as T | undefined) ?? fallback);
    req.onerror = () => reject(req.error);
  });
}

export async function dbSetMeta<T>(key: string, value: T) {
  const db = await openDb();
  const tx = db.transaction("meta", "readwrite");
  tx.objectStore("meta").put(value, key);
  await txDone(tx);
}

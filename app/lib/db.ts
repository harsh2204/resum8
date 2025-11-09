export interface SavedAnalysis {
  id: string;
  timestamp: number;
  resumeText: string;
  fileName?: string;
  results: {
    roles: Array<{
      title: string;
      matchScore: number;
      reasoning: string;
    }>;
    improvements: Array<{
      category: string;
      suggestion: string;
      priority: "high" | "medium" | "low";
    }>;
    companies: Array<{
      name: string;
      url: string;
      role: string;
      matchReason: string;
    }>;
  };
}

const DB_NAME = "resum8";
const DB_VERSION = 1;
const STORE_NAME = "analyses";

async function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const objectStore = db.createObjectStore(STORE_NAME, {
          keyPath: "id",
        });
        objectStore.createIndex("timestamp", "timestamp", { unique: false });
      }
    };
  });
}

export async function saveAnalysis(
  resumeText: string,
  results: SavedAnalysis["results"],
  fileName?: string
): Promise<string> {
  const db = await openDB();
  const id = crypto.randomUUID();
  const analysis: SavedAnalysis = {
    id,
    timestamp: Date.now(),
    resumeText,
    fileName,
    results,
  };

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.add(analysis);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(id);
  });
}

export async function getAllAnalyses(): Promise<SavedAnalysis[]> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], "readonly");
    const store = transaction.objectStore(STORE_NAME);
    const index = store.index("timestamp");
    const request = index.openCursor(null, "prev");

    const analyses: SavedAnalysis[] = [];

    request.onerror = () => reject(request.error);
    request.onsuccess = (event) => {
      const cursor = (event.target as IDBRequest<IDBCursorWithValue>).result;
      if (cursor) {
        analyses.push(cursor.value);
        cursor.continue();
      } else {
        resolve(analyses);
      }
    };
  });
}

export async function getAnalysis(id: string): Promise<SavedAnalysis | null> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], "readonly");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(id);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      resolve(request.result || null);
    };
  });
}

export async function deleteAnalysis(id: string): Promise<void> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(id);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve();
  });
}


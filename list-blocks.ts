import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { readFileSync } from 'fs';

const config = JSON.parse(readFileSync('./firebase-applet-config.json', 'utf-8'));
const app = initializeApp(config);
const db = getFirestore(app, config.firestoreDatabaseId);

async function run() {
  const snapshot = await getDocs(collection(db, 'blocks'));
  snapshot.docs.forEach(d => {
    if (d.id.startsWith('inst-lecture')) {
      console.log(d.id, JSON.stringify(d.data().content));
    }
  });
  console.log('done');
}
run();

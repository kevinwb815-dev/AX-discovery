import { initializeApp } from 'firebase/app';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';
import { readFileSync } from 'fs';

const config = JSON.parse(readFileSync('./firebase-applet-config.json', 'utf-8'));
const app = initializeApp(config);
const db = getFirestore(app, config.firestoreDatabaseId);

async function run() {
  const d = await getDoc(doc(db, 'config', 'layout'));
  if (d.exists()) {
    const data = d.data();
    if (data.order && !data.order.includes('digital-badge')) {
      const idx = data.order.indexOf('curriculum');
      if (idx !== -1) {
        data.order.splice(idx + 1, 0, 'digital-badge');
        await setDoc(doc(db, 'config', 'layout'), { order: data.order }, { merge: true });
        console.log('updated order', data.order);
      }
    }
  }
}
run();

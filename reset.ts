import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, deleteDoc, doc, addDoc } from 'firebase/firestore';
import { readFileSync } from 'fs';

const config = JSON.parse(readFileSync('./firebase-applet-config.json', 'utf-8'));
const app = initializeApp(config);
const db = getFirestore(app, config.firestoreDatabaseId);

const DEFAULT_FAQS = [
  {
    q: "Q. 자격시험은 어떻게 진행되나요?",
    a: "A. 시험은 2일차 17시~18시(1H)에 진행됩니다. 수강생이 개별 지참한 노트북을 활용하여 온라인으로 실시되며, 총 60분 동안 객관식 50문항을 풀이하게 됩니다."
  },
  {
    q: "Q. 교육 및 시험 참석 시 준비물이 있나요?",
    a: "A. 원활한 실습 및 온라인 시험 응시를 위해 개인 노트북을 반드시 지참하셔야 합니다. 또한, 응시자 본인 확인을 위한 신분증도 꼭 챙겨주시기 바랍니다."
  },
  {
    q: "Q. 점심 식사 및 주차는 지원되나요?",
    a: "A. 점심 식사는 별도로 제공되지 않습니다. 주차의 경우 건물 내 유료 주차장(30분당 1,500원)을 이용하실 수 있으나, 주차 비용이 발생하고 공간이 협소할 수 있으므로 가급적 대중교통 이용을 적극 권장해 드립니다."
  },
  {
    q: "Q. 1급과 2급 자격증의 차이는 무엇인가요?",
    a: "A. 2급 (실무자 과정): 실무 단위의 워크플로우를 구조화하고, AI 도구를 활용해 실제 업무 효율화를 실행할 수 있는 능력을 검정합니다.\n\n1급 (최고 전문가 과정): 2급 취득 후 응시 가능합니다. 전사적 차원의 AX(AI 전환) 마스터플랜을 수립하고, AI 프로젝트를 총괄(PM)할 수 있는 최고 전문가 수준의 역량을 검정합니다."
  },
  {
    q: "Q. 시험 중 부정행위 적발 시 어떤 불이익이 있나요?",
    a: "A. 시험 중 부정행위가 적발될 경우, 해당 검정은 즉시 중지 및 무효 처리됩니다. 아울러 적발된 시점으로부터 향후 3년간 본 자격검정 시험에 대한 응시 자격이 엄격히 정지됩니다."
  },
  {
    q: "Q. 기타 문의 사항은 어디로 연락하면 되나요?",
    a: "A. 이메일(k0ng815@naver.com)로 문의 내용을 남겨주시면 담당자가 확인 후, 영업일 기준 1~2일 내로 상세히 답변해 드리겠습니다."
  }
];

async function run() {
  const snapshot = await getDocs(collection(db, 'faqs'));
  for (const item of snapshot.docs) {
    await deleteDoc(doc(db, 'faqs', item.id));
  }
  
  let order = 0;
  for (const f of DEFAULT_FAQS) {
    await addDoc(collection(db, 'faqs'), {
      ...f,
      order: order++,
      isDeleted: false,
      updatedAt: new Date().toISOString()
    });
  }
  console.log('done!');
}

run();

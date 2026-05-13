import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

let content = fs.readFileSync('src/App.tsx', 'utf-8');

let counter = 1;
content = content.replace(/<Editable\s/g, () => {
  return `<Editable id="block-${counter++}" `;
});

let faqCounter = 1;
content = content.replace(/<AccordionItem\s/g, () => {
  return `<AccordionItem id="faq-${faqCounter++}" `;
});

fs.writeFileSync('src/App.tsx', content);

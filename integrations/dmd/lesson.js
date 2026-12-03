const escape = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export const lessonSections = [
  ['understand','概念、公式与符号讲解','Concepts, formulas and notation'],
  ['scene','情景演绎','Everyday scenario'],
  ['example','分步例题','Worked example'],
  ['video','视频参考','Video references']
];

export function lessonHTML(node, entry, language, videoCards, {prefix='', glossary=''}={}) {
  const en = language === 'en';
  const text = pair => escape(pair[language]);
  const bullets = items => items.map(item => `<li>${text(item)}</li>`).join('');
  const contents = [
    `<ul>${bullets(node.body)}</ul>
     <figure class="concept-flow"><figcaption>${en?'Logic map':'逻辑图'}</figcaption><ol>${bullets(node.flow)}</ol></figure>
     <pre class="formula">${text(node.formula)}</pre><ul class="symbol-list">${bullets(node.symbols)}</ul>${glossary}
     <details><summary>${en?'Step-by-step derivation':'逐步推导'}</summary><p>${text(entry.kind)}</p><ol class="derivation-steps">${bullets(entry.derivation)}</ol></details>
     ${node.pitfalls.map(p=>`<p class="pitfall">${text(p)}</p>`).join('')}`,
    `<p>${text(node.scene)}</p>`,
    `<div class="worked-case">
      <h3>${en?'Problem':'题目'}</h3>
      <p>${text(entry.example.scenario)}</p>
      <h3>${en?'Step-by-step solution':'标准计算步骤'}</h3>
      <ol class="steps">${entry.example.steps.map(step=>`<li><span>${text(step)}</span></li>`).join('')}</ol>
    </div>`,
    videoCards
  ];
  return lessonSections.map(([id,zh,title],i)=>`<section id="${prefix}${id}" class="lesson-section"><h2>${i+1}. ${en?title:zh}</h2>${contents[i]}</section>`).join('');
}

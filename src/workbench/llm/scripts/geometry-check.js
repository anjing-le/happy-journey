(()=>{
      const root=document.querySelector('.llm-illustration'),svg=root.querySelector('svg');
      const texts=[...svg.querySelectorAll('text')].map(e=>({text:e.textContent,element:e,r:e.getBoundingClientRect()}));
      const overlap=(a,b)=>a.left<b.right-.4&&a.right>b.left+.4&&a.top<b.bottom-.4&&a.bottom>b.top+.4;
      const overlaps=[];for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++)if(overlap(texts[i].r,texts[j].r))overlaps.push([texts[i].text,texts[j].text]);
      const bounds=svg.getBoundingClientRect(), matrix=svg.getScreenCTM();
      const cardIssues=[],cardRects=[];
      for(const g of svg.querySelectorAll('[data-qa-card]')){
        const [x,y,w,h]=g.dataset.box.split(',').map(Number),a=new DOMPoint(x,y).matrixTransform(matrix),b=new DOMPoint(x+w,y+h).matrixTransform(matrix),r={left:a.x,top:a.y,right:b.x,bottom:b.y};cardRects.push({label:g.dataset.qaCard,r});
        for(const e of g.querySelectorAll('text')){const t=e.getBoundingClientRect();if(t.left<r.left-.5||t.right>r.right+.5||t.top<r.top-.5||t.bottom>r.bottom+.5)cardIssues.push({card:g.dataset.qaCard,text:e.textContent});}
      }
      const cardOverlaps=[];for(let i=0;i<cardRects.length;i++)for(let j=i+1;j<cardRects.length;j++)if(overlap(cardRects[i].r,cardRects[j].r))cardOverlaps.push([cardRects[i].label,cardRects[j].label]);
      const arrowText=[];for(const g of svg.querySelectorAll('[data-qa-arrow]')){
        const path=g.querySelector('path'),length=path.getTotalLength(),pathMatrix=path.getScreenCTM();const hits=new Set();
        for(let at=3;at<length-3;at+=3){const p=path.getPointAtLength(at),q=({x:pathMatrix.a*p.x+pathMatrix.c*p.y+pathMatrix.e,y:pathMatrix.b*p.x+pathMatrix.d*p.y+pathMatrix.f});
          for(const t of texts){if(g.contains(t.element))continue;if(q.x>t.r.left+.5&&q.x<t.r.right-.5&&q.y>t.r.top+.5&&q.y<t.r.bottom-.5)hits.add(t.text);}
        }
        if(hits.size)arrowText.push([...hits]);
      }
      for(const path of svg.querySelectorAll('path,line')){
        if(path.closest('defs,[data-qa-arrow]')||getComputedStyle(path).stroke==='none')continue;
        const hits=new Set(),length=path.getTotalLength(),pathMatrix=path.getScreenCTM();
        for(let at=3;at<length-3;at+=3){const p=path.getPointAtLength(at),q=({x:pathMatrix.a*p.x+pathMatrix.c*p.y+pathMatrix.e,y:pathMatrix.b*p.x+pathMatrix.d*p.y+pathMatrix.f});
          for(const t of texts)if(q.x>t.r.left+.5&&q.x<t.r.right-.5&&q.y>t.r.top+.5&&q.y<t.r.bottom-.5)hits.add(t.text);
        }
        if(hits.size)arrowText.push({raw:path.getAttribute('d')||path.outerHTML,hits:[...hits]});
      }
      const badgeCards=[];for(const c of svg.querySelectorAll('circle[r="12"]')){const r=c.getBoundingClientRect();for(const b of cardRects)if(overlap(r,b.r))badgeCards.push(b.label);}
      const labelRects=[];for(const g of svg.querySelectorAll('g[transform]')){const t=g.querySelector(':scope > text');const r=g.querySelector(':scope > rect');if(t&&r)labelRects.push({text:t.textContent,r:r.getBoundingClientRect()});}
      const labelsOverCards=[];for(const l of labelRects)for(const c of cardRects)if(overlap(l.r,c.r))labelsOverCards.push([l.text,c.label]);
      const ellipsis=[...document.querySelectorAll('.wb-tab__title,.wb-chapter__title,.wb-lesson-heading,.wb-btn-next span')].filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).map(e=>e.textContent);
      const button=document.querySelector('.wb-btn-next').getBoundingClientRect(),buttonCopy=document.querySelector('.wb-btn-next span').getBoundingClientRect();
      const buttonFits=buttonCopy.top>=button.top&&buttonCopy.bottom<=button.bottom&&buttonCopy.right<=button.right;
      const symbolSpacing=[];
      for(const e of svg.querySelectorAll('[data-symbol-label]')){const t=[...svg.querySelectorAll('text')].find(t=>t.textContent.includes(e.dataset.symbolLabel));if(t){const a=e.getBoundingClientRect(),b=t.getBoundingClientRect();const gap=Math.max(0,Math.max(a.top-b.bottom,b.top-a.bottom));if(gap>24)symbolSpacing.push(e.dataset.symbolLabel+': '+gap);}}
      const symbols=[...svg.querySelectorAll('[data-symbol-label]')].filter(e=>!svg.textContent.includes(e.dataset.symbolLabel)).map(e=>e.dataset.symbolLabel);
      const badges=[...svg.querySelectorAll('circle[r="12"]')].filter(e=>e.nextElementSibling?.tagName==='text').map(e=>({n:+e.nextElementSibling.textContent,r:e.getBoundingClientRect()}));
      const badgeOrder=badges.every((b,i)=>!i||b.n>badges[i-1].n);
      const earlyTerm=root.dataset.llmScene==='llm-tasks'&&/Harness/.test(root.textContent+document.querySelector('.wb-panel').textContent);
      const shapeClipped=[...svg.querySelectorAll('path,rect,circle,polygon,polyline')].filter(e=>!e.closest('defs')).filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&(r.left<bounds.left-1||r.right>bounds.right+1||r.top<bounds.top-1||r.bottom>bounds.bottom+1)}).map(e=>e.tagName+':'+(e.getAttribute('d')||e.getAttribute('x')||''));
      return{shapeClipped,symbolSpacing,ellipsis,buttonFits,symbols,badgeOrder,earlyTerm,scene:root.dataset.llmScene,step:+root.dataset.llmPage,heading:svg.getAttribute('aria-label'),overlaps,cardIssues,cardOverlaps,arrowText,badgeCards,labelsOverCards,textClipped:texts.filter(({r})=>r.left<bounds.left-1||r.right>bounds.right+1||r.top<bounds.top-1||r.bottom>bounds.bottom+1).map(t=>t.text),overflow:[...document.querySelectorAll('.wb-step-lead,.wb-point__text,.wb-takeaway,.wb-chapter__title')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.className),docFits:document.documentElement.scrollWidth<=innerWidth+1,motions:svg.querySelectorAll('animateMotion').length,controls:document.querySelectorAll('.wb-stage-card__controls button:not(.wb-scale-seg__btn)').length,lead:document.querySelector('.wb-step-lead')?.textContent,pointCount:document.querySelectorAll('.wb-point').length};
    })()

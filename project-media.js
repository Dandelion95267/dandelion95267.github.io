(() => {
  'use strict';
  if (document.querySelector('.project-image-viewer')) return;
  const galleries = {
    'enterprise-knowledge-agent': [
      {src:'assets/enterprise-knowledge-agent/knowledge-answer.jpg', title:'知识问答与来源引用', description:'查询 VPN 证书故障，展开回答引用的手册片段。'},
      {src:'assets/enterprise-knowledge-agent/ticket-draft.jpg', title:'工单草稿与人工确认', description:'报修后生成草稿，展示故障类别、影响范围、优先级和负责团队。'},
      {src:'assets/enterprise-knowledge-agent/ticket-open.jpg', title:'刷新后审批并提交', description:'页面刷新后从工单列表确认草稿，工单变为待处理。'}
    ],
    'trip-planner': [
      {src:'assets/trip-planner/preferences.jpg', title:'需求与偏好设置', description:'目的地、出发日期、交通与住宿偏好，以及步行上限等约束。'},
      {src:'assets/trip-planner/review.jpg', title:'行程生成与审核反馈', description:'三日行程概览、审核结论与参考提醒。'},
      {src:'assets/trip-planner/itinerary-map.jpg', title:'每日行程与地图', description:'按天查看景点、餐饮建议、天气和地图上的地点。'}
    ]
  };
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const viewer = document.createElement('dialog');
  viewer.className = 'project-image-viewer';
  viewer.setAttribute('aria-labelledby', 'image-viewer-title');
  viewer.innerHTML = '<header class="image-viewer-header"><h2 id="image-viewer-title"></h2><button class="image-viewer-close" type="button" aria-label="关闭图片预览">关闭</button></header><div class="image-viewer-stage"><img alt=""></div><footer class="image-viewer-footer"><button type="button" data-gallery-prev>上一张</button><span class="image-viewer-count" aria-live="polite"></span><button type="button" data-gallery-next>下一张</button><a target="_blank" rel="noopener noreferrer">打开原图</a></footer>';
  document.body.append(viewer);
  let currentItems = [], currentIndex = 0;
  function display(index) {
    currentIndex = (index + currentItems.length) % currentItems.length;
    const item = currentItems[currentIndex];
    viewer.querySelector('h2').textContent = item.title;
    const img = viewer.querySelector('img'); img.src = item.src; img.alt = `${item.title}：${item.description}`;
    viewer.querySelector('a').href = item.src;
    viewer.querySelector('.image-viewer-count').textContent = `${currentIndex + 1} / ${currentItems.length}`;
  }
  function open(items, index) { currentItems = items; display(index); viewer.showModal(); }
  viewer.querySelector('.image-viewer-close').addEventListener('click', () => viewer.close());
  viewer.querySelector('[data-gallery-prev]').addEventListener('click', () => display(currentIndex - 1));
  viewer.querySelector('[data-gallery-next]').addEventListener('click', () => display(currentIndex + 1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); viewer.close(); return; }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); display(currentIndex + (event.key === 'ArrowRight' ? 1 : -1)); }
  });
  viewer.addEventListener('click', event => {
    const rect = viewer.getBoundingClientRect();
    if (event.target === viewer && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) viewer.close();
  });
  document.addEventListener('click', event => {
    const trigger = event.target.closest('.project-detail');
    if (!trigger) return;
    const items = galleries[trigger.dataset.project];
    const container = document.querySelector('#dialog-content');
    if (!items || !container || !document.querySelector('#project-dialog').open) return;
    const section = document.createElement('section'); section.className = 'project-gallery'; section.setAttribute('aria-label','项目实机演示');
    section.innerHTML = `<div class="gallery-heading"><h3>项目实机演示</h3><p>点击图片放大查看</p></div><div class="gallery-grid">${items.map((item,index)=>`<button class="gallery-item" type="button" data-image-index="${index}" aria-label="放大查看${escape(item.title)}"><span class="gallery-thumbnail"><img src="${escape(item.src)}" alt="${escape(item.title)}" loading="lazy" decoding="async"></span><strong>${escape(item.title)}</strong><span class="gallery-description">${escape(item.description)}</span></button>`).join('')}</div>`;
    const tags = container.querySelector('.tags');
    if (tags) tags.after(section); else container.append(section);
    section.addEventListener('click', click => { const button = click.target.closest('[data-image-index]'); if (button) open(items,Number(button.dataset.imageIndex)); });
  });
})();

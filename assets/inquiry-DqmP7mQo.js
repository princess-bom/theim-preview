(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-mail"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" />
  <path d="M3 7l9 6l9 -6" />
</svg>`,t=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-copy"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666" />
  <path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1" />
</svg>`,n=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-check"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M5 12l5 5l10 -10" />
</svg>`,r=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-download"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
  <path d="M7 11l5 5l5 -5" />
  <path d="M12 4l0 12" />
</svg>`,i=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-x"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M18 6l-12 12" />
  <path d="M6 6l12 12" />
</svg>`,a=`contact@iamkbeauty.com`,o={ko:{title:`파트너십 문의`,intro:`문의 초안을 정리해 이메일 앱으로 바로 보내거나, 복사·파일 저장으로 공유할 수 있습니다.`,close:`닫기`,roleLabel:`파트너 유형`,buyer:`해외 바이어`,brand:`국내 브랜드사`,name:`담당자명 / 회사명`,email:`회신 이메일`,contextBuyer:`대상 국가 / 유통 채널`,contextBuyerPlaceholder:`예: 일본 / 버라이어티숍·온라인몰`,contextBrand:`브랜드명 / 주요 품목`,contextBrandPlaceholder:`예: 스킨케어 12 SKU`,type:`문의 분야`,sourcing:`제품 소싱`,distribution:`유통 제휴`,export:`수출 협력`,other:`기타`,message:`문의 내용`,prompts:{sourcing:`찾으시는 제품군, 희망 단가, 예상 주문 수량을 알려 주세요.`,distribution:`브랜드명과 제품, 희망 판매 채널, 입점 일정을 알려 주세요.`,export:`수출 대상 국가, 관심 제품, 예상 물량과 희망 선적일을 알려 주세요.`,other:`궁금한 사항이나 제안하실 협업 내용을 적어 주세요.`},review:`초안 확인`,reviewTitle:`문의 초안 확인`,reviewIntro:`내용을 확인한 뒤 이메일 앱으로 보내거나 복사·저장해 주세요.`,preview:`문의 초안`,edit:`수정하기`,mailto:`이메일로 보내기`,copy:`초안 복사`,download:`텍스트 저장`,copied:`초안을 클립보드에 복사했습니다.`,copyFallback:`선택된 초안을 직접 복사해 주세요.`,required:`이 항목을 입력해 주세요.`,typeRequired:`문의 분야를 선택해 주세요.`,invalidEmail:`올바른 이메일 주소를 입력해 주세요.`},en:{title:`Partner with us`,intro:`Prepare your inquiry draft to send via email, copy to clipboard, or save as a file.`,close:`Close`,roleLabel:`I am reaching out as`,buyer:`Global buyer`,brand:`Korean brand`,name:`Name / company`,email:`Reply email`,contextBuyer:`Target country / retail channel`,contextBuyerPlaceholder:`e.g. Japan / retail & e-commerce`,contextBrand:`Brand name / product categories`,contextBrandPlaceholder:`e.g. Skincare, 12 SKUs`,type:`Inquiry topic`,sourcing:`Product sourcing`,distribution:`Distribution`,export:`Export`,other:`Other`,message:`Message`,prompts:{sourcing:`Which categories, target price tiers, and order quantities are you considering?`,distribution:`Tell us about your brand, products, target channels, and launch timing.`,export:`Share your destination market, products of interest, quantities, and preferred shipping window.`,other:`Share your questions or tell us how you would like to collaborate.`},review:`Review draft`,reviewTitle:`Review your inquiry`,reviewIntro:`Check your details, then send via your email app, copy, or save as text.`,preview:`Inquiry draft`,edit:`Edit`,mailto:`Open email app`,copy:`Copy draft`,download:`Save text`,copied:`Draft copied to clipboard.`,copyFallback:`Copy the selected draft.`,required:`Please fill in this field.`,typeRequired:`Please select an inquiry topic.`,invalidEmail:`Please enter a valid email address.`},ja:{title:`パートナー相談`,intro:`お問い合わせ内容を整理し、メールアプリ送信・コピー・ファイル保存ができます。`,close:`閉じる`,roleLabel:`お問い合わせ区分`,buyer:`海外バイヤー`,brand:`韓国ブランド様`,name:`お名前 / 会社名`,email:`返信先メール`,contextBuyer:`対象国 / 販売チャネル`,contextBuyerPlaceholder:`例: 日本 / バラエティショップ・EC`,contextBrand:`ブランド名 / 主力商品`,contextBrandPlaceholder:`例: スキンケア 12 SKU`,type:`ご相談内容`,sourcing:`製品ソーシング`,distribution:`流通提携`,export:`輸出協力`,other:`その他`,message:`詳細メッセージ`,prompts:{sourcing:`ご希望のカテゴリー、想定価格帯、予定発注数量をお知らせください。`,distribution:`ブランド名、商品構成、ご希望の販路・導入時期をお知らせください。`,export:`輸出対象国、ご関心のある商品、予定数量、希望船積み時期をお知らせください。`,other:`ご質問や協業のご提案内容をご記入ください。`},review:`内容を確認`,reviewTitle:`お問い合わせ内容の確認`,reviewIntro:`内容をご確認のうえ、メール送信またはコピー・保存をご利用ください。`,preview:`お問い合わせ下書き`,edit:`修正する`,mailto:`メールで送る`,copy:`コピー`,download:`テキスト保存`,copied:`下書きをコピーしました。`,copyFallback:`選択された内容をコピーしてください。`,required:`この項目を入力してください。`,typeRequired:`ご相談内容を選択してください。`,invalidEmail:`正しいメールアドレスを入力してください。`},zh:{title:`合作咨询`,intro:`整理咨询内容后，可直接唤起邮件发送、复制内容或保存为文本文件。`,close:`关闭`,roleLabel:`合作身份`,buyer:`海外采购商`,brand:`韩国品牌方`,name:`联系人 / 公司名称`,email:`联系邮箱`,contextBuyer:`目标国家 / 销售渠道`,contextBuyerPlaceholder:`例如：东南亚 / 电商与线下美妆店`,contextBrand:`品牌名称 / 主营品类`,contextBrandPlaceholder:`例如：护肤系列 12 SKU`,type:`咨询方向`,sourcing:`产品选品`,distribution:`分销合作`,export:`出口协作`,other:`其他`,message:`咨询详情`,prompts:{sourcing:`请告知目标品类、期望价格带及预计采购数量。`,distribution:`请介绍您的品牌、主打产品、目标渠道及入驻计划。`,export:`请填写出口目标国家、意向产品、预计货量及期望发货时间。`,other:`请填写您的问题或合作建议。`},review:`预览咨询单`,reviewTitle:`确认咨询内容`,reviewIntro:`核对信息后，可通过邮件发送、复制或保存为文本文件。`,preview:`咨询单内容`,edit:`返回修改`,mailto:`邮件发送`,copy:`复制内容`,download:`保存文本`,copied:`已复制到剪贴板。`,copyFallback:`请直接复制已选中的内容。`,required:`请填写此项内容。`,typeRequired:`请选择咨询方向。`,invalidEmail:`请输入有效的邮箱地址。`}},s=[`sourcing`,`distribution`,`export`,`other`],c;function l(){let c=document.createElement(`dialog`);c.className=`theim-inquiry`,c.setAttribute(`aria-labelledby`,`theim-inquiry-title`),c.setAttribute(`aria-describedby`,`theim-inquiry-intro`),c.innerHTML=`
    <button class="theim-inquiry__close" type="button">${i}</button>
    <h2 id="theim-inquiry-title" tabindex="-1" autofocus></h2>
    <p id="theim-inquiry-intro"></p>
    <form class="theim-inquiry__form" novalidate>
      <div class="theim-inquiry__group">
        <span class="theim-inquiry__label" data-inquiry-text="roleLabel"></span>
        <div class="theim-inquiry__segmented" role="radiogroup">
          <button type="button" role="radio" aria-checked="true" data-role="buyer" data-inquiry-text="buyer"></button>
          <button type="button" role="radio" aria-checked="false" data-role="brand" data-inquiry-text="brand"></button>
        </div>
      </div>
      <div class="theim-inquiry__row">
        <label>
          <span data-inquiry-text="name"></span>
          <input name="contact" autocomplete="organization" required />
        </label>
        <label>
          <span data-inquiry-text="email"></span>
          <input name="email" type="email" autocomplete="email" required />
        </label>
      </div>
      <label>
        <span class="theim-inquiry__context-label"></span>
        <input name="context" />
      </label>
      <div class="theim-inquiry__group">
        <span class="theim-inquiry__label" data-inquiry-text="type"></span>
        <div class="theim-inquiry__pills" role="radiogroup">
          ${s.map(e=>`<button type="button" role="radio" aria-checked="false" data-topic="${e}" data-inquiry-text="${e}"></button>`).join(``)}
        </div>
        <p class="theim-inquiry__error" role="alert" hidden></p>
      </div>
      <label>
        <span data-inquiry-text="message"></span>
        <textarea name="message" rows="4" required></textarea>
      </label>
      <div class="theim-inquiry__actions">
        <button class="theim-inquiry__primary" type="submit" data-inquiry-text="review"></button>
      </div>
    </form>
    <div class="theim-inquiry__review" hidden>
      <label>
        <span data-inquiry-text="preview"></span>
        <textarea class="theim-inquiry__preview" rows="8" readonly></textarea>
      </label>
      <div class="theim-inquiry__actions theim-inquiry__review-actions">
        <button class="theim-inquiry__edit" type="button" data-inquiry-text="edit"></button>
        <a class="theim-inquiry__mailto" href="#">
          <i aria-hidden="true">${e}</i>
          <span data-inquiry-text="mailto"></span>
        </a>
        <button class="theim-inquiry__download" type="button">
          <i aria-hidden="true">${r}</i>
          <span data-inquiry-text="download"></span>
        </button>
        <button class="theim-inquiry__primary theim-inquiry__copy" type="button">
          <i aria-hidden="true">${t}</i>
          <span data-inquiry-text="copy"></span>
        </button>
      </div>
      <p class="theim-inquiry__status" role="status"></p>
    </div>
  `;let l=c.querySelector(`h2`),u=c.querySelector(`#theim-inquiry-intro`),d=c.querySelector(`.theim-inquiry__close`),f=c.querySelector(`form`),{contact:p,email:m,context:h,message:g}=f.elements,_=c.querySelector(`.theim-inquiry__context-label`),v=Array.from(c.querySelectorAll(`[data-role]`)),y=Array.from(c.querySelectorAll(`[data-topic]`)),b=c.querySelector(`.theim-inquiry__error`),x=c.querySelector(`.theim-inquiry__review`),S=x.querySelector(`textarea`),C=x.querySelector(`.theim-inquiry__mailto`),w=x.querySelector(`.theim-inquiry__copy`),T=x.querySelector(`[role="status"]`),E=o.ko,D=`buyer`,O=``;function k(){v.forEach(e=>{let t=e.dataset.role===D;e.setAttribute(`aria-checked`,t?`true`:`false`),e.classList.toggle(`active`,t)}),_.textContent=D===`buyer`?E.contextBuyer:E.contextBrand,h.placeholder=D===`buyer`?E.contextBuyerPlaceholder:E.contextBrandPlaceholder}function A(){y.forEach(e=>{let t=e.dataset.topic===O;e.setAttribute(`aria-checked`,t?`true`:`false`),e.classList.toggle(`active`,t)}),g.placeholder=E.prompts[O]||E.prompts.other,O&&(b.hidden=!0,b.textContent=``)}v.forEach(e=>{e.addEventListener(`click`,()=>{D=e.dataset.role,k()})}),y.forEach(e=>{e.addEventListener(`click`,()=>{O=e.dataset.topic,A()})});function j(e){f.hidden=e,x.hidden=!e,l.textContent=e?E.reviewTitle:E.title,u.textContent=e?E.reviewIntro:E.intro,T.textContent=``,w.querySelector(`i`).innerHTML=t,c.scrollTop=0}return d.addEventListener(`click`,()=>c.close()),c.addEventListener(`click`,e=>{e.target===c&&c.close()}),f.addEventListener(`input`,e=>{typeof e.target.setCustomValidity==`function`&&e.target.setCustomValidity(``)}),f.addEventListener(`submit`,e=>{e.preventDefault();for(let e of[p,m,g])e.setCustomValidity(``);if(!p.value.trim()){p.setCustomValidity(E.required),p.reportValidity();return}if(!m.value.trim()){m.setCustomValidity(E.required),m.reportValidity();return}if(!m.checkValidity()){m.setCustomValidity(E.invalidEmail),m.reportValidity();return}if(!O){b.textContent=E.typeRequired,b.hidden=!1,y[0].focus();return}if(!g.value.trim()){g.setCustomValidity(E.required),g.reportValidity();return}let t=D===`buyer`?E.buyer:E.brand,n=E[O],r=h.value.trim(),i=[`[THEIM] ${E.title} (${n})`,``,`${E.roleLabel}: ${t}`,`${E.name}: ${p.value.trim()}`,`${E.email}: ${m.value.trim()}`,...r?[`${D===`buyer`?E.contextBuyer:E.contextBrand}: ${r}`]:[],`${E.type}: ${n}`,``,g.value.trim()].join(`
`);S.value=i;let o=encodeURIComponent(`[THEIM] ${E.title} - ${n}`),s=encodeURIComponent(i);C.href=`mailto:${a}?subject=${o}&body=${s}`,j(!0),l.focus()}),x.querySelector(`.theim-inquiry__edit`).addEventListener(`click`,()=>{j(!1),p.focus()}),w.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(S.value),c.open&&!x.hidden&&(T.textContent=E.copied,w.querySelector(`i`).innerHTML=n)}catch{c.open&&!x.hidden&&(S.focus(),S.select(),T.textContent=E.copyFallback)}}),x.querySelector(`.theim-inquiry__download`).addEventListener(`click`,()=>{let e=URL.createObjectURL(new Blob([S.value],{type:`text/plain;charset=utf-8`})),t=document.createElement(`a`);t.href=e,t.download=`theim-partner-inquiry.txt`,t.click(),window.setTimeout(()=>URL.revokeObjectURL(e),1e3)}),document.body.append(c),{open(e,t=null){if(c.open)return;let n=o[e]?e:`ko`;c.lang=n,E=o[n];for(let e of c.querySelectorAll(`[data-inquiry-text]`))e.textContent=E[e.dataset.inquiryText];d.setAttribute(`aria-label`,E.close),t&&s.includes(t)&&(O=t),b.hidden=!0,b.textContent=``,k(),A();for(let e of[p,m,h,g])e.setCustomValidity(``);j(!1),c.showModal()}}}function u(e,t=null){c??=l(),c.open(e,t)}export{i as n,e as r,u as t};
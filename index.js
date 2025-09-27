import{a as p,S as m,i as n}from"./assets/vendor-BNibzuFn.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function t(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(e){if(e.ep)return;e.ep=!0;const r=t(e);fetch(e.href,r)}})();const y="https://pixabay.com/api/",h="42479769-783ae4e586acc6dbf443741d9";async function g(s){const o={key:h,q:s,image_type:"photo",orientation:"horizontal",safesearch:!0};try{return(await p.get(y,{params:o})).data}catch(t){throw console.error("Error fetching images:",t),t}}const c=document.querySelector(".gallery"),l=document.querySelector(".loader");let b=new m(".gallery a",{captionsData:"alt",captionDelay:250});function u(){l.classList.add("is-visible")}function d(){l.classList.remove("is-visible")}function L(){c.innerHTML=""}async function w(s){u();const o=s.map(e=>`
        <li class="gallery-item">
          <a href="${e.largeImageURL}">
            <img src="${e.webformatURL}" alt="${e.tags}" loading="lazy" />
          </a>
          <div class="info">
            <p><b>Likes:</b> ${e.likes}</p>
            <p><b>Views:</b> ${e.views}</p>
            <p><b>Comments:</b> ${e.comments}</p>
            <p><b>Downloads:</b> ${e.downloads}</p>
          </div>
        </li>`).join("");c.insertAdjacentHTML("beforeend",o);const t=c.querySelectorAll("img"),a=Array.from(t).map(e=>e.complete?Promise.resolve():new Promise(r=>{e.onload=()=>r(),e.onerror=()=>r()}));await Promise.all(a),b.refresh(),d()}const f=document.querySelector(".form"),v=f.querySelector('input[name="search-text"]');f.addEventListener("submit",async s=>{s.preventDefault();const o=v.value.trim();if(!o){n.warning({title:"Oops",message:"Please enter a search query!",position:"topRight"});return}L(),u();try{const t=await g(o);t.hits.length===0?n.info({title:"Sorry",message:"There are no images matching your search query. Please try again!",position:"topRight"}):w(t.hits)}catch{n.error({title:"Error",message:"Failed to fetch images. Try again later.",position:"topRight"})}finally{d()}});
//# sourceMappingURL=index.js.map

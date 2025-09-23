import{a as f,S as p,i as a}from"./assets/vendor-BNibzuFn.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))n(t);new MutationObserver(t=>{for(const r of t)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function e(t){const r={};return t.integrity&&(r.integrity=t.integrity),t.referrerPolicy&&(r.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?r.credentials="include":t.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(t){if(t.ep)return;t.ep=!0;const r=e(t);fetch(t.href,r)}})();const d="https://pixabay.com/api/",m="42479769-783ae4e586acc6dbf443741d9";async function y(s){const o={key:m,q:s,image_type:"photo",orientation:"horizontal",safesearch:!0};try{return(await f.get(d,{params:o})).data}catch(e){throw console.error("Error fetching images:",e),e}}const c=document.querySelector(".gallery"),l=document.querySelector(".loader");let h=new p(".gallery a",{captionsData:"alt",captionDelay:250});function g(s){const o=s.map(e=>`
        <li class="gallery-item">
          <a href="${e.largeImageURL}">
            <img src="${e.webformatURL}" alt="${e.tags}" />
          </a>
          <div class="info">
            <p><b>Likes:</b> ${e.likes}</p>
            <p><b>Views:</b> ${e.views}</p>
            <p><b>Comments:</b> ${e.comments}</p>
            <p><b>Downloads:</b> ${e.downloads}</p>
          </div>
        </li>`).join("");c.insertAdjacentHTML("beforeend",o),h.refresh()}function b(){c.innerHTML=""}function L(){l.classList.add("is-visible")}function w(){l.classList.remove("is-visible")}const u=document.querySelector(".form"),v=u.querySelector('input[name="search-text"]');u.addEventListener("submit",async s=>{s.preventDefault();const o=v.value.trim();if(!o){a.warning({title:"Oops",message:"Please enter a search query!",position:"topRight"});return}b(),L();try{const e=await y(o);e.hits.length===0?a.info({title:"Sorry",message:"There are no images matching your search query. Please try again!",position:"topRight"}):g(e.hits)}catch{a.error({title:"Error",message:"Failed to fetch images. Try again later.",position:"topRight"})}finally{w()}});
//# sourceMappingURL=index.js.map

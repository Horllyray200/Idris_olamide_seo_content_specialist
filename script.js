const progress=document.getElementById("progress");
window.addEventListener("scroll",()=>{
  const h=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(window.scrollY/h*100)+"%";
});

const menu=document.querySelector(".menu");
const nav=document.querySelector(".nav nav");
menu?.addEventListener("click",()=>{
  const open=menu.getAttribute("aria-expanded")==="true";
  menu.setAttribute("aria-expanded",String(!open));
  nav.style.display=open?"none":"flex";
  if(!open){nav.style.position="absolute";nav.style.top="70px";nav.style.right="4%";nav.style.flexDirection="column";nav.style.background="#0b3027";nav.style.padding="18px";nav.style.borderRadius="6px";}
});

const modal=document.getElementById("modal");
const content=document.getElementById("modal-content");
const data={
 dgrandeur:{
   kicker:"D'GRANDEUR INTERIORS · CASE STUDY",
   title:"Content, SEO & website growth for a luxury interiors brand.",
   body:`<p>I worked across website SEO, content strategy, product optimization, Google Business Profile management and performance reporting for D'Grandeur Interiors.</p>
   <div class="modal-grid">
    <div class="modal-box"><strong>Documented result</strong>380 Google Search Console impressions and average position 8.</div>
    <div class="modal-box"><strong>Customer action</strong>36 direction requests and 82 Business Profile views.</div>
    <div class="modal-box"><strong>Reputation</strong>18 new customer reviews, all 5-star.</div>
    <div class="modal-box"><strong>Technical</strong>97% Performance · 100% Best Practices · 92% SEO in the referenced assessment.</div>
   </div>
   <h4>My contribution</h4><ul><li>Website and on-page SEO</li><li>Content strategy and product content</li><li>WordPress/WooCommerce migration support</li><li>Google Business Profile optimization</li><li>Search Console monitoring and reporting</li></ul>`
 },
 chrysla:{
   kicker:"CHRYSLA DEVELOPMENT · CASE STUDY",
   title:"Search and content foundation for a luxury real-estate brand.",
   body:`<p>Developed a Local SEO and content strategy for a luxury real-estate business targeting local demand and international diaspora investors.</p>
   <h4>Strategy areas</h4><ul><li>Local search and keyword-focused content</li><li>Website and service-page optimization</li><li>Investor-facing educational and authority content</li><li>Lead-generation pathways and WhatsApp booking</li><li>Digital positioning and outreach frameworks</li></ul>
   <p><strong>Focus:</strong> stronger discoverability, credible positioning and a clearer path from search discovery to enquiry.</p>`
 },
 article:{
   kicker:"SEO CONTENT SAMPLE · DEMONSTRATION",
   title:"How to Choose an Interior Designer in Lagos: A Practical Guide",
   body:`<p><strong>Search intent:</strong> informational with commercial investigation.</p><h4>Recommended structure</h4><ol><li>What an interior designer actually does</li><li>When you should hire one</li><li>How to define your style, scope and budget</li><li>What to look for in a Lagos interior-design company</li><li>Questions to ask before signing a project</li><li>How to compare proposals and timelines</li><li>Common mistakes to avoid</li><li>FAQ section addressing high-intent questions</li></ol><p><strong>On-page plan:</strong> one clear H1, descriptive H2s, natural primary/secondary keyword use, internal links to service and project pages, descriptive image alt text, optimized title/meta description and a conversion-focused CTA.</p>`
 },
 keywords:{
   kicker:"KEYWORD STRATEGY SAMPLE · DEMONSTRATION",
   title:"Luxury Interior Design — Keyword & Content Map",
   body:`<p>This is a portfolio demonstration of how I would organize a keyword set before writing. The final selection would be validated in SEMrush against live volume, difficulty, SERP competition and the client's commercial priorities.</p>
   <div class="modal-grid"><div class="modal-box"><strong>Commercial</strong>luxury interior designer Lagos<br>interior design company Lagos</div><div class="modal-box"><strong>Service</strong>interior design services Lagos<br>residential interior design Lagos</div><div class="modal-box"><strong>Informational</strong>how much does interior design cost<br>interior design ideas for apartments</div><div class="modal-box"><strong>Content mapping</strong>Service page → commercial terms<br>Blog guides → informational terms</div></div>`
 },
 onpage:{
   kicker:"ON-PAGE SEO · PUBLICATION CHECKLIST",
   title:"From draft article to publication-ready WordPress page.",
   body:`<p>I use a final optimization pass before publishing so content is useful to readers and technically clean.</p><ol><li>Confirm search intent and primary topic</li><li>Review H1, H2 and H3 hierarchy</li><li>Optimize title tag and meta description</li><li>Check natural primary and related keyword placement</li><li>Add contextual internal links</li><li>Optimize images, filenames and alt text</li><li>Add FAQ/schema where genuinely relevant</li><li>Format for readability and mobile scanning</li><li>Proofread grammar, links and CTAs</li><li>Publish in WordPress and perform a post-publish QA check</li></ol>`
 }
};
function openModal(key){
  const d=data[key]; if(!d)return;
  content.innerHTML=`<div class="modal-kicker">${d.kicker}</div><h3>${d.title}</h3>${d.body}`;
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");
}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open")}
document.querySelectorAll(".case-open,.sample-open").forEach(btn=>btn.addEventListener("click",()=>openModal(btn.dataset.case||btn.dataset.sample)));
document.querySelector(".modal-close").addEventListener("click",closeModal);
document.querySelector(".modal-backdrop").addEventListener("click",closeModal);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

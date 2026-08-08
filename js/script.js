const roles=["DevOps Engineer","Cloud Engineer","Terraform Specialist","DevSecOps Enthusiast"];
let roleIndex=0,charIndex=0,deleting=false;
const typing=document.getElementById("typing");
function type(){
  const word=roles[roleIndex];
  typing.textContent=word.substring(0,charIndex);
  if(!deleting && charIndex<word.length){charIndex++;setTimeout(type,90)}
  else if(!deleting){deleting=true;setTimeout(type,1200)}
  else if(charIndex>0){charIndex--;setTimeout(type,45)}
  else{deleting=false;roleIndex=(roleIndex+1)%roles.length;setTimeout(type,250)}
}
type();

const menuBtn=document.getElementById("menuBtn"),navLinks=document.getElementById("navLinks");
menuBtn.addEventListener("click",()=>navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("open")));

const themeBtn=document.getElementById("themeBtn");
themeBtn.addEventListener("click",()=>{
  document.body.classList.toggle("light");
  themeBtn.textContent=document.body.classList.contains("light")?"☀":"☾";
});

window.addEventListener("scroll",()=>{
  const h=document.documentElement;
  document.querySelector(".progress").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight))*100+"%";
});

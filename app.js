document.getElementById("year").textContent=new Date().getFullYear();
const f=document.getElementById("upload-form"),i=document.getElementById("file-input"),o=document.getElementById("result");
f.addEventListener("submit",async e=>{e.preventDefault();o.textContent="Uploading...";const file=i.files[0];if(!file){o.textContent="Choose a file.";return;}
const fd=new FormData();fd.append("file",file);
try{const r=await fetch(`${window.API_URL}/upload`,{method:"POST",body:fd});const j=await r.json();o.textContent=JSON.stringify(j,null,2);}catch(err){o.textContent=String(err);}});
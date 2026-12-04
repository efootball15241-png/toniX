const $ = id => document.getElementById(id);
const uploadPanel = $("uploadPanel");
function showUpload(){uploadPanel.classList.remove("hidden");uploadPanel.scrollIntoView({behavior:"smooth",block:"center"});}
$("showUpload").addEventListener("click",showUpload);
$("sideUpload").addEventListener("click",e=>{e.preventDefault();showUpload();});
$("mobileUpload").addEventListener("click",e=>{e.preventDefault();showUpload();});
$("closeUpload").addEventListener("click",()=>uploadPanel.classList.add("hidden"));
function toast(message){const t=$("toast");t.textContent=message;t.classList.remove("hidden");setTimeout(()=>t.classList.add("hidden"),2400);}
let liked=false;
$("likeBtn").addEventListener("click",()=>{liked=!liked;$("likeBtn").textContent=liked?"♥":"♡";$("likeBtn").classList.toggle("liked",liked);$("likeCount").textContent=liked?"1":"0";});
$("commentBtn").addEventListener("click",()=>$("commentPanel").classList.toggle("hidden"));
$("shareBtn").addEventListener("click",async()=>{try{if(navigator.share){await navigator.share({title:"ToniX",text:"Watch ToniX",url:location.href});}else{await navigator.clipboard.writeText(location.href);toast("লিংক কপি হয়েছে!");}}catch(e){}});
$("loginBtn").addEventListener("click",()=>toast("Login/Signup পরের ধাপে যুক্ত করব।"));
$("followingLink").addEventListener("click",e=>{e.preventDefault();toast("Following feed পরের ধাপে যুক্ত হবে।");});
$("exploreLink").addEventListener("click",e=>{e.preventDefault();toast("Explore page পরের ধাপে যুক্ত হবে।");});
$("profileLink").addEventListener("click",e=>{e.preventDefault();toast("Profile পরের ধাপে যুক্ত হবে।");});
let objectUrl=null;
$("previewBtn").addEventListener("click",()=>{const file=$("videoFile").files[0];if(!file){toast("আগে একটি ভিডিও নির্বাচন করো।");return;}if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=URL.createObjectURL(file);$("videoPreview").src=objectUrl;$("videoPreview").classList.remove("hidden");$("feedVideo").src=objectUrl;$("feedVideo").classList.remove("hidden");$("placeholder").classList.add("hidden");$("feedCaption").textContent=$("caption").value||"আমার ToniX ভিডিও ✨";toast("ভিডিও Preview তৈরি হয়েছে। এখনো অনলাইনে Publish হয়নি।");});

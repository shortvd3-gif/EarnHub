const $=id=>document.getElementById(id);
let state=JSON.parse(localStorage.getItem("eb_state")||'{"points":0,"watched":0,"referrals":0,"history":[]}');
function save(){localStorage.setItem("eb_state",JSON.stringify(state));render()}
function render(){$("balance").textContent=state.points;$("watched").textContent=state.watched;$("referrals").textContent=state.referrals;$("history").innerHTML=state.history.length?state.history.slice(-5).reverse().map(x=>`<p>• ${x}</p>`).join(""):'এখনো কোনো কার্যক্রম নেই।'}
function modal(title,html){$("modalTitle").textContent=title;$("modalBody").innerHTML=html;$("modal").classList.remove("hidden")}
$("closeModal").onclick=()=>$("modal").classList.add("hidden");
$("watchBtn").onclick=()=>modal("Rewarded Ads","<p>এটি এখন ডেমো। বাস্তব বিজ্ঞাপন চালু করতে এমন Ad Network লাগবে যারা নগদ/পয়েন্ট পুরস্কার স্পষ্টভাবে অনুমোদন করে। SDK ও অনুমোদন যুক্ত না হওয়া পর্যন্ত বিজ্ঞাপন বা পয়েন্ট দেখানো হবে না।</p>");
$("dailyBtn").onclick=()=>modal("দৈনিক বোনাস","<p>দৈনিক বোনাস চালুর আগে সার্ভার-ভিত্তিক যাচাই দরকার, যাতে একই দিনে একাধিকবার দাবি করা না যায়।</p>");
$("withdrawBtn").onclick=()=>modal("টাকা তোলার আবেদন",'<p>পেমেন্ট এখনো চালু হয়নি। আগে বৈধ আয়, পয়েন্টের হিসাব, পরিচয় যাচাই ও নিরাপদ পেমেন্ট ব্যবস্থা যুক্ত করতে হবে।</p><label>মাধ্যম</label><select><option>bKash</option><option>Nagad</option></select><label>মোবাইল নম্বর</label><input placeholder="01XXXXXXXXX" inputmode="numeric"><button class="action" disabled>পেমেন্ট চালু হয়নি</button>');
$("referBtn").onclick=()=>modal("রেফারেল","<p>রেফারেল ফিচার সার্ভার যাচাইসহ পরে যুক্ত হবে। নিজের লিংকে নিজে সাইন আপ করে বোনাস নেওয়া যাবে না।</p>");
$("historyBtn").onclick=()=>$("history").scrollIntoView({behavior:"smooth"});
$("profileBtn").onclick=$("navProfile").onclick=()=>modal("প্রোফাইল","<p>ডেমো সংস্করণে অ্যাকাউন্ট লগইন নেই। Firebase Authentication যুক্ত হলে নিরাপদ লগইন চালু হবে।</p>");
$("navEarn").onclick=()=>$("watchBtn").click();$("navWallet").onclick=()=>$("withdrawBtn").click();
render();
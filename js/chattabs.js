"use strict";
/* ================= chat goes where the open tab says (v2.3.614, user request: "I chat in one category but the message goes to another") =================
   Before: only Party, Guild and Room sent to their own channel, and only while you were in one; anything else fell
   through to the public chat, which the open tab then hid, so the line seemed to vanish into another tab. The Whisper
   tab never whispered at all.
   Now, for text typed without a /command:
   - Whisper tab: whispers to the last person you whispered with (to or from). With nobody yet, it says how to start.
   - Party, Guild or Room tab while you are not in one: nothing is sent to the public; a line in that same tab says
     why, and your text stays in the box so you can switch tabs and send it.
   - All and Chat: everyone nearby, as before.
   The box's hint says where the message will go. Loaded after js/chatrooms.js (the last of the tab senders). */
const CHT={keep:null};
// the person the Whisper tab talks to: whoever you last whispered with, either way
{const _ll=logLine;logLine=function(kind,prefix,text){if(kind==='whisper'){const m=/^\[(?:From|To) ([^\]]+)\] $/.exec(prefix||'');if(m){SOC.wTo=m[1];chtHint();}}return _ll.apply(this,arguments);};}
const chtWTo=()=>SOC.wTo||SOC.lastWhisper||null;
function chtNote(kind,text){const th=typeof LANG!=='undefined'&&LANG==='th'&&typeof TH!=='undefined'&&TH[text];logLine(kind,'',th||text);} // chat lines are not swept by the translator (js/i18n.js thNode)
{const _sc=sendChat;sendChat=function(raw){const t=clean(raw,120);
  if(t&&t[0]!=='/'&&P){const tab=SOC.tab||'all';
    if(tab==='whisper'){const to=chtWTo();
      if(to){soc('whisper',{to,text:t});return;}
      CHT.keep=t;chtNote('whisper','Nobody to whisper to yet. Type /w Name message, or tap a player and pick Whisper.');return;}
    if(tab==='party'&&!SOC.party){CHT.keep=t;chtNote('party','You are not in a party, so nothing was sent. Invite someone with /invite Name, or open the Chat tab to talk to everyone.');return;}
    if(tab==='guild'&&!(typeof GD!=='undefined'&&GD.g)){CHT.keep=t;chtNote('guild','You are not in a guild, so nothing was sent. Open the Chat tab to talk to everyone.');return;}
    if(tab==='room'&&!(typeof CR!=='undefined'&&CR.room)){CHT.keep=t;chtNote('room','You are not in a room, so nothing was sent. Type /join name to open one, or use the Chat tab.');return;}}
  return _sc.apply(this,arguments);};}
// a message that was not sent stays in the box (the form clears and closes it after sending)
$('#chatbar').addEventListener('submit',()=>{setTimeout(()=>{if(CHT.keep==null)return;const k=CHT.keep;CHT.keep=null;
  if(typeof openChat==='function')openChat();const i=$('#chatIn');if(i){i.value=k;try{i.setSelectionRange(k.length,k.length);}catch(e){}}},0);});
// the box's hint names where the message goes
function chtHint(){const i=document.getElementById('chatIn');if(!i)return;const tab=SOC.tab||'all',to=chtWTo();
  const th=typeof LANG!=='undefined'&&LANG==='th';
  const en={whisper:to?`Whisper to ${to}`:'Whisper: type /w Name message',party:SOC.party?'Say something to your party':'Party: you are not in a party',
    guild:typeof GD!=='undefined'&&GD.g?'Say something to your guild':'Guild: you are not in a guild',room:typeof CR!=='undefined'&&CR.room?`Say something in ${CR.room}`:'Room: you are not in a room'}[tab];
  const tx={whisper:to?`กระซิบถึง ${to}`:'กระซิบ: พิมพ์ /w ชื่อ ข้อความ',party:SOC.party?'พูดกับปาร์ตี้':'ปาร์ตี้: คุณยังไม่มีปาร์ตี้',
    guild:typeof GD!=='undefined'&&GD.g?'พูดกับกิลด์':'กิลด์: คุณยังไม่มีกิลด์',room:typeof CR!=='undefined'&&CR.room?`พูดในห้อง ${CR.room}`:'ห้อง: คุณยังไม่ได้อยู่ในห้อง'}[tab];
  if(!i.dataset.ph0)i.dataset.ph0=i.getAttribute('placeholder')||'';
  i.setAttribute('placeholder',en?(th?tx:en):(th&&typeof TH!=='undefined'&&TH[i.dataset.ph0]||i.dataset.ph0));}
document.querySelectorAll('#logTabs [data-tab]').forEach(b=>b.addEventListener('click',()=>setTimeout(chtHint,0)));
{const _oc=openChat;openChat=function(){const r=_oc.apply(this,arguments);try{chtHint();}catch(e){}return r;};}

if(typeof TH!=='undefined')Object.assign(TH,{
  'Nobody to whisper to yet. Type /w Name message, or tap a player and pick Whisper.':'ยังไม่มีคนให้กระซิบ พิมพ์ /w ชื่อ ข้อความ หรือแตะผู้เล่นแล้วเลือกกระซิบ',
  'You are not in a party, so nothing was sent. Invite someone with /invite Name, or open the Chat tab to talk to everyone.':'คุณยังไม่มีปาร์ตี้ ข้อความจึงยังไม่ถูกส่ง ชวนเพื่อนด้วย /invite ชื่อ หรือเปิดแท็บแชทเพื่อคุยกับทุกคน',
  'You are not in a guild, so nothing was sent. Open the Chat tab to talk to everyone.':'คุณยังไม่มีกิลด์ ข้อความจึงยังไม่ถูกส่ง เปิดแท็บแชทเพื่อคุยกับทุกคน',
  'You are not in a room, so nothing was sent. Type /join name to open one, or use the Chat tab.':'คุณยังไม่ได้อยู่ในห้อง ข้อความจึงยังไม่ถูกส่ง พิมพ์ /join ชื่อ เพื่อเปิดห้อง หรือใช้แท็บแชท'});

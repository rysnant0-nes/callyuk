<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Call Yuk!</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    :root{
      --pink-1:#ffe0ef;
      --pink-2:#ff70b5;
      --pink-3:#ec4899;
      --pink-4:#f472b6;
    }
    body{
      font-family:'Poppins',sans-serif;
      background: linear-gradient(to bottom, black 0%, black 40%, var(--pink-3) 100%);
      min-height: 100vh;
      overflow-x: hidden;
    }
    html, body { margin:0; padding:0; width:100%; height:100%; overflow:hidden; }
    @keyframes breathe { 0%,100%{ transform: translateY(0) scale(1);} 50%{ transform: translateY(-6px) scale(1.02);} }
    .breath { animation: breathe 4s ease-in-out infinite; }
    .eye{ background:#fff; border-radius:999px; position:relative; overflow:hidden; box-shadow: inset 0 3px 10px rgba(0,0,0,.08); }
    .pupil{ width:34px; height:34px; background:#111; border-radius:999px; position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); }
    .eye::after{ content:""; position:absolute; inset:0; background:#111; border-radius:999px; transform-origin:top; transform:scaleY(0); animation: blink 6s infinite; opacity:.95; }
    @keyframes blink{ 0%,92%,100%{ transform:scaleY(0);} 94%{ transform:scaleY(1);} }
    .avatar { position:absolute; bottom:10px; right:10px; width:180px; height:auto; }
    @media (max-width:768px){ .avatar{ position:absolute; bottom:0; left:50%; transform:translateX(-50%); width:100%; max-width:400px; height:auto; } }

    /* Popup */
    #callPopup{ position:fixed; inset:0; background:rgba(0,0,0,.6); display:none; align-items:center; justify-content:center; z-index:50; animation:fadeIn .3s ease forwards; }
    #callPopup .popup-box{ background:white; border-radius:1rem; padding:2rem; text-align:center; color:#111; width:280px; transform:translateY(40px); animation:slideUp .3s ease forwards; }
    .mini-avatar{ width:120px; height:120px; background:var(--pink-1); border-radius:999px; box-shadow:0 10px 25px rgba(0,0,0,.15); display:flex; align-items:center; justify-content:center; position:relative; margin:0 auto 20px auto;}
    .mini-avatar .eye{ width:24px; height:24px; background:#fff; border-radius:50%; position:absolute; top:35%; box-shadow:inset 0 2px 5px rgba(0,0,0,.1) }
    .mini-avatar .eye.left{ left:30%; } .mini-avatar .eye.right{ right:30%; }
    .mini-avatar .pupil{ width:10px; height:10px; background:#111; border-radius:50%; position:relative; top:7px; margin:auto; }
    .mini-avatar .mouth{ position:absolute; bottom:25%; left:50%; transform:translateX(-50%); width:40px; height:20px; border-bottom:5px solid #111; border-radius:0 0 50px 50px; }
    @keyframes fadeIn{ from{opacity:0} to{opacity:1} } @keyframes slideUp{ from{transform:translateY(40px)} to{transform:translateY(0)} }

    /* Unmute toast */
    #unmuteToast{
      position:fixed; bottom:16px; left:50%; transform:translateX(-50%);
      background:#111; color:#fff; padding:.6rem 1rem; border-radius:999px;
      font-size:.9rem; z-index:60; display:none;
      box-shadow:0 10px 30px rgba(0,0,0,.25);
    }
    /* EKSPRESI */
    .eye.marah {
      height: 40px !important;           /* jadi lebih menyipit */
      border-radius: 50% / 100%;         /* agak oval horizontal */
      overflow: visible;                 /* biar alis keliatan */
      position: relative;
    }
    .eye.marah::before {
      content: "";
      position: absolute;
      top: -12px;
      left: -5px;
      width: 120%;
      height: 6px;
      background: red;                   /* warna alis (bisa hitam juga) */
      transform: rotate(-15deg);         /* miring */
      border-radius: 3px;
    }
    .eye.marah::after {
      content: "";
      position: absolute;
      top: -12px;
      right: -5px;
      width: 120%;
      height: 6px;
      background: red;
      transform: rotate(15deg);          /* alis kanan miring lawan arah */
      border-radius: 3px;
    }

    .eye.sedih {
      height: 45px !important;
      border-radius: 50% / 100%;
      border-top: 4px solid blue;        /* kayak kelopak turun */
    }

    .eye.kaget {
      width: 90px !important;
      height: 90px !important;
      border-radius: 50%;
      border: 3px solid black;           /* garis tebal */
    }
    .eye.kaget .pupil {
      width: 20px;
      height: 20px;
    }

    .eye.ngantuk {
      height: 25px !important;
      border-radius: 50%;
      border-top: 4px solid black;       /* garis tipis atas kayak mata setengah tertutup */
    }

    #angerTagar {
      width: 60px;
      height: 60px;
      position: absolute;
      top: 80px;
      right: 80px;   /* geser ke kanan */
      left: auto;     /* jangan pakai translateX lagi */
      transform: rotate(20deg); /* biar miring ala anime */
    }
    #angerTagar::before,
    #angerTagar::after {
      content: "";
      position: absolute;
      background: red;
      border-radius: 2px;
    }

    /* Garis vertikal */
    #angerTagar::before {
      width: 6px;
      height: 100%;
      left: 25%;
      top: 0;
      box-shadow: 15px 0 red; /* bikin garis kedua */
    }

    /* Garis horizontal */
    #angerTagar::after {
      height: 6px;
      width: 100%;
      top: 25%;
      left: 0;
      box-shadow: 0 15px red; /* bikin garis kedua */
    }


  </style>
</head>
<body class="text-white">
  <main class="relative min-h-screen flex flex-col">
    <header class="relative z-20 flex items-center justify-between px-6 pt-6">
      <h1 class="text-xl font-semibold tracking-tight">Call Yuk!</h1>
    </header>

    <section class="relative z-20 flex-1 flex flex-col justify-center text-center px-6 mt-[-35%] md:mt-[0px]">
      <h2 class="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight uppercase">Terhubung dengan Teman Baru</h2>
      <p class="mt-3 text-sm md:text-base text-white/80 max-w-xl mx-auto">Ngobrol seru, kenalan random, atau sekadar isi waktu. Satu tombol untuk memulai panggilan acak.</p>
    </section>

    <div class="fixed bottom-[-20%] left-1/2 -translate-x-1/2 z-0 w-[130vw] h-[130vw] md:w-[420px] md:h-[420px] lg:w-[500px] lg:h-[500px] md:bottom-[-8%] md:left-auto md:right-[-12%] md:translate-x-2 md:translate-y-12 md:rotate-[-42deg]">
      <div class="relative w-full h-full rounded-full bg-[var(--pink-1)] shadow-[0_20px_60px_rgba(255,105,180,0.25)] flex items-center justify-center">
        <div class="flex items-center gap-4 md:gap-8 -translate-y-[220%] md:-translate-y-[80%]">
          <div class="eye w-[70px] h-[70px] md:w-[100px] md:h-[100px]"><div class="pupil"></div></div>
          <div class="eye w-[70px] h-[70px] md:w-[100px] md:h-[100px]"><div class="pupil"></div></div>
        </div>
         <!-- Aksesori kepala/kacamata -->
          <!-- Aksesori kepala/kacamata/topi -->
          <img id="avatarAccessoryHead" src="" alt="" class="hidden">
          <div id="angerTagar" class="hidden absolute -top-8 left-1/2 -translate-x-1/2"></div>
          <!-- Aksesori badan (dasi/baju) -->
          <img id="avatarAccessoryBody" src="" alt="" class="hidden">

      </div>
    </div>

    <div class="relative z-20 flex flex-col items-center justify-end pb-10 md:pb-16 -translate-y-12">
      <select id="lang" class="mb-5 appearance-none px-5 py-3 rounded-2xl bg-white/15 backdrop-blur text-black md:text-white text-sm md:text-base border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/40">
        <option class="text-black">♂️ Cowo</option>
        <option class="text-black">♀️ Cewe</option>
      </select>
      <p id="status" class="mb-3 text-center text-black/100 text-md"></p>
      <button id="startBtn" class="px-10 md:px-14 py-4 rounded-full bg-white text-[var(--pink-3)] font-extrabold text-lg md:text-xl shadow-[0_15px_40px_rgba(255,255,255,0.25)] hover:shadow-[0_20px_60px_rgba(255,255,255,0.35)] transition-transform active:scale-95">
        Mulai Telepon
      </button>
      <button id="cancelBtn"
        class="px-10 md:px-14 py-4 mt-3 rounded-full bg-gray-500 text-white font-extrabold text-lg md:text-xl shadow hover:bg-gray-600 transition-transform active:scale-95 hidden">
        Batalkan
      </button>

    </div>
  </main>

  <button id="settingsBtn" class="fixed top-5 right-5 z-30 p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur">⚙️</button>
  <div id="settingsModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm hidden items-center justify-center z-40">
    <div class="bg-white rounded-2xl p-6 w-[90%] max-w-sm text-black">
      <h3 class="text-lg font-bold mb-4">Atur Warna Avatar</h3>
      <div class="flex gap-3 mb-4">
        <button class="w-10 h-10 rounded-full bg-pink-300 border-2 border-black/10" data-color="#ffe0ef"></button>
        <button class="w-10 h-10 rounded-full bg-blue-300 border-2 border-black/10" data-color="#bfdbfe"></button>
        <button class="w-10 h-10 rounded-full bg-green-300 border-2 border-black/10" data-color="#bbf7d0"></button>
        <button class="w-10 h-10 rounded-full bg-yellow-300 border-2 border-black/10" data-color="#fef08a"></button>
      </div>
      <label class="block text-sm font-medium mb-1">Pilih warna custom:</label>
      <input type="color" id="colorPicker" class="w-full h-10 mb-4 cursor-pointer">
      <select id="accessoryPicker" class="w-full h-10 border rounded-lg p-2 mb-2">
        <option value="">Tanpa Aksesori</option>
        <option value="deal.png">🕶️ Kacamata Pixel</option>
        <option value="bow-tie.png">🎀 Dasi Pita</option>
      </select>
      <div class="mb-4">
        <label class="block text-sm font-medium mb-1">Warna Pupil:</label>
        <input type="color" id="eyeColorPicker" class="w-full h-10 mb-4 cursor-pointer">
      </div>
        <div class="mb-4">
          <label class="block text-sm font-medium mb-1">Ekspresi Mata:</label>
          <select id="eyeExpressionPicker" class="w-full h-10 border rounded-lg p-2">
            <option value="">Normal</option>
            <option value="marah">Marah 😠</option>
            <option value="sedih">Sedih 😢</option>
            <option value="kaget">Kaget 😲</option>
            <option value="ngantuk">Ngantuk 😴</option>
          </select>
        </div>

      <div class="flex justify-end gap-3">
        <button id="closeSettings" class="px-4 py-2 rounded-lg bg-gray-200">Simpan</button>
      </div>
    </div>
  </div>

  <!-- Popup Call -->
  <div id="callPopup" class="flex">
    <div class="popup-box shadow-lg">
      <div class="mini-avatar">
        <div class="eye left"><div class="pupil"></div></div>
        <div class="eye right"><div class="pupil"></div></div>
        <div class="mouth"></div>
      </div>
      <h3 class="font-bold text-lg mb-2">Sedang Terhubung</h3>
      <div id="callTimer" class="text-gray-700 font-mono mb-4">00:00</div>
      <button id="endCallBtn" class="px-6 py-3 bg-red-500 text-white font-bold rounded-full shadow-md hover:bg-red-600 transition">End Call</button>
    </div>
  </div>

  <!-- Unmute toast -->
  <button id="unmuteToast">🔊 Tap untuk dengar</button>

  <script src="https://cdn.socket.io/4.7.2/socket.io.min.js"></script>
  <script>
    // ===== Variabel UI =====
    const popup = document.getElementById("callPopup");
    const endCallBtn = document.getElementById("endCallBtn");
    const callTimer = document.getElementById("callTimer");
    const btn = document.getElementById("startBtn");
    const status = document.getElementById("status");
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsModal = document.getElementById('settingsModal');
    const closeSettings = document.getElementById('closeSettings');
    const colorPicker = document.getElementById('colorPicker');
    const unmuteToast = document.getElementById('unmuteToast');
    const cancelBtn = document.getElementById("cancelBtn");
    const accessoryPicker = document.getElementById("accessoryPicker");
    const avatarAccessoryHead = document.getElementById("avatarAccessoryHead");
    const avatarAccessoryBody = document.getElementById("avatarAccessoryBody");
    const pupils = document.querySelectorAll("main .pupil");
    const eyeColorPicker = document.getElementById("eyeColorPicker");
    const eyeExpressionPicker = document.getElementById("eyeExpressionPicker");
    const eyes = document.querySelectorAll("main .eye");

    const accessoryConfig = {
      "deal.png": { slot: "head", class: "w-[180px] top-20 md:top-40" },        // pixel glasses
      "bow-tie.png": { slot: "body", class: "w-[100px] md:bottom-30 bottom-90" }, // pita deket leher      // topi
    };
    

      function applyAccessory(val) {
    // reset
    avatarAccessoryHead.className = "absolute left-1/2 -translate-x-1/2 pointer-events-none select-none hidden";
    avatarAccessoryBody.className = "absolute left-1/2 -translate-x-1/2 pointer-events-none select-none hidden";

    if (!val) return;

    const conf = accessoryConfig[val];
    if (!conf) return;

    if (conf.slot === "head") {
      avatarAccessoryHead.src = "/assets/aksesoris/" + val;
      avatarAccessoryHead.className = `absolute left-1/2 -translate-x-1/2 pointer-events-none select-none ${conf.class}`;
    }
    if (conf.slot === "body") {
      avatarAccessoryBody.src = "/assets/aksesoris/" + val;
      avatarAccessoryBody.className = `absolute left-1/2 -translate-x-1/2 pointer-events-none select-none ${conf.class}`;
    }
  }

  accessoryPicker.addEventListener("change", (e) => {
    applyAccessory(e.target.value);
  }); 
    
    // EKSPRESI AVATAR
    eyeColorPicker.addEventListener("input", (e) => {
      pupils.forEach(p => p.style.backgroundColor = e.target.value);
    });

    // Ganti ekspresi
    eyeExpressionPicker.addEventListener("change", (e) => {
      const val = e.target.value;
      eyes.forEach(eye => {
        eye.classList.remove("marah", "sedih", "kaget", "ngantuk");
        if (val) eye.classList.add(val);
      });
      if (val === "marah") {
        eyes.forEach(eye => eye.classList.add("marah"));
        document.getElementById("angerTagar").classList.remove("hidden");
      } else {
        document.getElementById("angerTagar").classList.add("hidden");
      }
    });

   


    // ===== Avatar mata ikut gerak =====
    function movePupils(e){
      const { innerWidth:w, innerHeight:h } = window;
      const x = (e.touches? e.touches[0].clientX : e.clientX) - w/2;
      const y = (e.touches? e.touches[0].clientY : e.clientY) - h*0.55;
      const max = 16, damp = 18;
      const px = Math.max(Math.min(x/damp, max), -max);
      const py = Math.max(Math.min(y/damp, max), -max);
      pupils.forEach(p => p.style.transform = `translate(calc(-50% + ${px}px), calc(-50% + ${py}px))`);
    }
    window.addEventListener('mousemove', movePupils, { passive:true });
    window.addEventListener('touchmove', movePupils, { passive:true });

    // ===== Settings warna =====
    settingsBtn.addEventListener('click', () => { settingsModal.classList.remove('hidden'); settingsModal.classList.add('flex'); });
    closeSettings.addEventListener('click', () => { settingsModal.classList.add('hidden'); settingsModal.classList.remove('flex'); });
    document.querySelectorAll('[data-color]').forEach(b => b.addEventListener('click', ()=> {
      const c = b.getAttribute('data-color'); document.documentElement.style.setProperty('--pink-1', c);
    }));
    colorPicker.addEventListener('input', e => document.documentElement.style.setProperty('--pink-1', e.target.value));

    // ===== Konfigurasi Signaling =====
    const SIGNAL_URL = (location.hostname === 'localhost') ? 'http://localhost:3000' : location.origin;
    const iceServers = [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun.cloudflare.com:3478' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:stun3.l.google.com:19302' },
      { urls: 'stun:stun4.l.google.com:19302' }
    ];
    const socket = io(SIGNAL_URL, { transports: ['websocket'] });

    let pc, localStream, partnerId, role;
    let callInterval, callSeconds = 0;
    let remoteAudio;

    // ===== Helper UI =====
    function setStatus(t){ if(status) status.textContent = t; }
    function showPopup(show){ if(popup) popup.style.display = show ? 'flex' : 'none'; if(!show) clearInterval(callInterval); }
    function updateTimer(){ callTimer.textContent = String(Math.floor(callSeconds/60)).padStart(2,"0")+":"+String(callSeconds%60).padStart(2,"0"); }
function startTimer(){
  if (callInterval) return; // ⛔ sudah jalan, jangan dobel
  callSeconds = 0;
  updateTimer();
  callInterval = setInterval(()=>{
    callSeconds++;
    updateTimer();
  },1000);
}


    // ===== Media =====
    async function ensureMedia(){
      if(!localStream){
        console.log("🎤 Meminta izin microphone…");
        localStream = await navigator.mediaDevices.getUserMedia({ audio:true });
        console.log("🎤 Mic OK:", localStream);
      }
      return localStream;
    }

    function prepareRemoteAudio(){
      if (!remoteAudio){
        remoteAudio = document.createElement('audio');
        remoteAudio.id = 'remote-audio';
        remoteAudio.autoplay = true;
        remoteAudio.playsInline = true;
        remoteAudio.muted = false;
        document.body.appendChild(remoteAudio);
        remoteAudio.addEventListener('play', ()=> { unmuteToast.style.display = 'none'; });
      }
      return remoteAudio;
    }
    function tryPlayRemote(){
      const a = prepareRemoteAudio();
      a.play().then(()=> {
        console.log("🔊 Remote audio playing");
        unmuteToast.style.display = 'none';
      }).catch(err=>{
        console.warn("⚠️ Autoplay blocked:", err);
        unmuteToast.style.display = 'block';
      });
    }
    unmuteToast.addEventListener('click', ()=> tryPlayRemote());

    // ===== Cleanup =====
  
function cleanup(){
  console.log("🧹 Cleanup");
  try{ pc && pc.close(); }catch{}
  pc = null; partnerId = null; role = null;
  showPopup(false);
  if (callInterval){ clearInterval(callInterval); callInterval = null; }
  callSeconds = 0;
  updateTimer();
}

    // ===== PeerConnection =====
    function createPC(){
      pc = new RTCPeerConnection({ iceServers });
      console.log("🆕 RTCPeerConnection dibuat");

      pc.onicecandidate = (e) => {
        if(e.candidate && partnerId){
          socket.emit('signal', { to: partnerId, data: { candidate: e.candidate } });
          console.log("🧊 Kirim ICE candidate");
        }
      };
pc.onconnectionstatechange = () => {
  console.log("📶 Conn state:", pc.connectionState);
  if (pc.connectionState === 'connected'){
    showPopup(true);
    startTimer(); 
    tryPlayRemote();
  }
  if (pc.connectionState === 'failed' || pc.connectionState === 'closed'){
    cleanup();
  }
};
      pc.ontrack = (e) => {
        console.log("🎵 Remote track masuk:", e.streams);
        const a = prepareRemoteAudio();
        a.srcObject = e.streams[0];
        showPopup(true);
        if (!callInterval) startTimer();
        tryPlayRemote();
      };
      return pc;
    }

    // ===== Signaling =====
    async function makeOffer(){
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      socket.emit('signal', { to: partnerId, data: { offer } });
      console.log("📡 Offer dikirim");
    }
    async function makeAnswer(offer){
      await pc.setRemoteDescription(new RTCSessionDescription(offer));
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      socket.emit('signal', { to: partnerId, data: { answer } });
      console.log("📞 Answer dikirim");
    }

    // ===== UI Actions =====
    btn.addEventListener('click', async () => {
      prepareRemoteAudio(); // penting: buat <audio> saat user klik
      setStatus('Mencari teman…');
      socket.emit('find-partner');
      btn.style.display = 'none';
      cancelBtn.style.display = 'inline-block';
    });
    cancelBtn.addEventListener('click', () => {
      socket.emit('cancel-find');
      setStatus('Pencarian dibatalkan.');
      cancelBtn.style.display = 'none';
      btn.style.display = 'inline-block';
    });
    endCallBtn.addEventListener('click', () => {
      socket.emit('end-call');
      setStatus('Panggilan berakhir.');
      cleanup();
    });

    // ===== Socket events =====
    socket.on('queueing', () => setStatus('Menunggu partner…'));
    socket.on('queue-cancelled', () => {
      setStatus('Pencarian dibatalkan.');
      cancelBtn.style.display = 'none';
      btn.style.display = 'inline-block';
    });
    socket.on('partner-found', async (payload) => {
      console.log("✅ Partner ditemukan:", payload);
      cancelBtn.style.display = 'none';
      btn.style.display = 'inline-block';
      partnerId = payload.partnerId;
      role = payload.role; // 'caller' | 'callee'
      setStatus('Partner ditemukan! Menyambungkan…');

      try{
        const stream = await ensureMedia();
        createPC();
        stream.getTracks().forEach(t => {
          console.log("➕ addTrack:", t.kind);
          pc.addTrack(t, stream);
        });

        // langsung tampil popup supaya user yakin
        showPopup(true);

        if (role === 'caller'){
          console.log("📡 Membuat offer…");
          await makeOffer();
        }
      }catch(err){
        console.error("❌ ERROR di partner-found:", err);
        setStatus('Gagal memulai panggilan (izin mic?).');
        cleanup();
      }
    });

    socket.on('signal', async (data) => {
      try{
        if (data.offer){
          console.log("📨 Offer diterima");
          await makeAnswer(data.offer);
        } else if (data.answer){
          console.log("📨 Answer diterima");
          await pc.setRemoteDescription(new RTCSessionDescription(data.answer));
        } else if (data.candidate){
          console.log("📨 ICE candidate diterima");
          await pc.addIceCandidate(new RTCIceCandidate(data.candidate));
        }
      }catch(e){
        console.error("❌ Error handling signal:", e);
      }
    });

    socket.on('partner-left', () => {
      console.warn("👋 Partner meninggalkan panggilan");
      setStatus('Partner meninggalkan panggilan.');
      cleanup();
    });
  </script>
</body>
</html>

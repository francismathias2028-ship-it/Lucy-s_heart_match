// ---------------------------- JAVASCRIPT ----------------------------
// User data object
let userMatch = {
    name: "",
    gender: "",
    platform: "",      // "tiktok" or "whatsapp"
    contact: "",       // tiktok username OR whatsapp number
    telegram: ""
};

// DOM elements references
const step1El = document.getElementById('step1');
const step2El = document.getElementById('step2');
const step3El = document.getElementById('step3');
const step4El = document.getElementById('step4');

const goToStep2Btn = document.getElementById('goToStep2Btn');
const backToStep1Btn = document.getElementById('backToStep1Btn');
const goToStep3Btn = document.getElementById('goToStep3Btn');
const backToStep2Btn = document.getElementById('backToStep2Btn');
const confirmBookingStepBtn = document.getElementById('confirmBookingStepBtn');
const resetToBeginning = document.getElementById('resetToBeginning');
const whatsappFinalBtn = document.getElementById('whatsappFinalBtn');

const dynamicContainer = document.getElementById('dynamicContactContainer');
const reviewCardDiv = document.getElementById('reviewCard');
const paymentSummaryBox = document.getElementById('paymentSummaryBox');
const step3ErrorSpan = document.getElementById('step3Error');
const telegramInput = document.getElementById('telegramHandle');

// Helper functions
function showStep(stepNumber) {
    step1El.classList.remove('active-step');
    step2El.classList.remove('active-step');
    step3El.classList.remove('active-step');
    step4El.classList.remove('active-step');
    if (stepNumber === 1) step1El.classList.add('active-step');
    if (stepNumber === 2) step2El.classList.add('active-step');
    if (stepNumber === 3) step3El.classList.add('active-step');
    if (stepNumber === 4) step4El.classList.add('active-step');
    
    if (stepNumber === 3) generateReviewAndSummary();
    if (stepNumber === 4) generatePaymentSummary();
}

// dynamic contact field based on platform selection
function updateContactField() {
    const selectedPlatformRadio = document.querySelector('input[name="platform"]:checked');
    if (!selectedPlatformRadio) {
        dynamicContainer.innerHTML = `<div class="input-group"><label><i class="fas fa-info-circle"></i> Please select a connection style above ✨</label></div>`;
        return;
    }
    const platformVal = selectedPlatformRadio.value;
    if (platformVal === 'tiktok') {
        dynamicContainer.innerHTML = `
            <div class="input-group">
                <label><i class="fab fa-tiktok"></i> Your TikTok username (to join the live match)</label>
                <input type="text" id="contactDetailField" placeholder="@heartseeker or username" autocomplete="off">
                <small>Lucy will invite you personally to the TikTok live room at 9PM EAT 🌙</small>
            </div>
        `;
    } else {
        dynamicContainer.innerHTML = `
            <div class="input-group">
                <label><i class="fab fa-whatsapp"></i> Your WhatsApp number (with country code)</label>
                <input type="tel" id="contactDetailField" placeholder="e.g., +254712345678" autocomplete="off">
                <small>For private connection — only Lucy and your potential match will see it.</small>
            </div>
        `;
    }
    // restore previously saved contact if exists
    const contactInput = document.getElementById('contactDetailField');
    if (contactInput && userMatch.contact) contactInput.value = userMatch.contact;
}

// generate step3 review
function generateReviewAndSummary() {
    let platformText = "";
    let priceTag = "";
    if (userMatch.platform === 'tiktok') {
        platformText = "TikTok Live Match ✨";
        priceTag = "$50";
    } else if (userMatch.platform === 'whatsapp') {
        platformText = "WhatsApp Private Connect 💬";
        priceTag = "$15";
    } else {
        platformText = "Not selected";
        priceTag = "--";
    }
    let contactLabel = userMatch.platform === 'tiktok' ? "TikTok @" : "WhatsApp";
    let contactValue = userMatch.contact || "—";
    reviewCardDiv.innerHTML = `
        <p><i class="fas fa-heart" style="color:#e47660;"></i> <strong>${escapeHtml(userMatch.name || "Your name")}</strong> • ${escapeHtml(userMatch.gender || "Single soul")}</p>
        <p><i class="fas fa-link"></i> <strong>Connection:</strong> ${platformText} (${priceTag})</p>
        <p><i class="fas fa-address-card"></i> <strong>${contactLabel}:</strong> ${escapeHtml(contactValue)}</p>
        <p><i class="fab fa-telegram"></i> <strong>Telegram:</strong> ${escapeHtml(userMatch.telegram || "will be added")}</p>
        <hr style="margin: 12px 0;">
        <i class="fas fa-feather-alt"></i> <em>"Destiny is just a 'yes' away."</em>
    `;
}

function generatePaymentSummary() {
    let priceAmount = userMatch.platform === 'tiktok' ? 50 : (userMatch.platform === 'whatsapp' ? 15 : 0);
    let methodName = userMatch.platform === 'tiktok' ? "TikTok Live Romance" : "WhatsApp Heart Match";
    paymentSummaryBox.innerHTML = `
        <div style="font-size:1.3rem; font-weight:bold;">💖 Final booking summary</div>
        <p>${escapeHtml(userMatch.name)} • ${escapeHtml(userMatch.gender)}</p>
        <p>${methodName} → <span class="price-emphasis">$${priceAmount}</span></p>
        <p>Contact: ${escapeHtml(userMatch.contact)}</p>
        <p>Telegram: ${escapeHtml(userMatch.telegram)}</p>
        <div style="margin-top: 12px;"><i class="fas fa-clock"></i> Your match coordinator: Lucy (9PM EAT live or WhatsApp intro)</div>
    `;
}

function escapeHtml(str) { 
    if(!str) return ''; 
    return str.replace(/[&<>]/g, function(m){ 
        if(m==='&') return '&amp;'; 
        if(m==='<') return '&lt;'; 
        if(m==='>') return '&gt;'; 
        return m;
    }); 
}

// --- Validation step1 ---
function validateStep1() {
    const nameInput = document.getElementById('fullName');
    const nameVal = nameInput.value.trim();
    const selectedGender = document.querySelector('input[name="gender"]:checked');
    if (!nameVal || nameVal.length < 2) {
        alert("💖 Sweet soul, please share your name so love can find its way to you.");
        return false;
    }
    if (!selectedGender) {
        alert("🌹 May I know if you are a Single Man or Single Woman? This helps us find your perfect harmony.");
        return false;
    }
    userMatch.name = nameVal;
    userMatch.gender = selectedGender.value;
    return true;
}

// --- Validation step2 + capture contact field ---
function validateStep2() {
    const platformSelected = document.querySelector('input[name="platform"]:checked');
    if (!platformSelected) {
        alert("💕 Please choose a romantic path: TikTok Live or WhatsApp connection. Both are filled with possibility.");
        return false;
    }
    userMatch.platform = platformSelected.value;
    const contactInput = document.getElementById('contactDetailField');
    if (!contactInput || contactInput.value.trim() === "") {
        let msg = userMatch.platform === 'tiktok' ? "🥀 Please share your TikTok username so Lucy can bring you on the live stage." : "📱 Please enter your WhatsApp number to start the private match journey.";
        alert(msg);
        return false;
    }
    let contactRaw = contactInput.value.trim();
    if (userMatch.platform === 'whatsapp') {
        let digitsOnly = contactRaw.replace(/[^0-9+]/g, '');
        if (digitsOnly.length < 9) {
            alert("Please enter a valid WhatsApp number including country code (e.g., +2547XXXXXXXX).");
            return false;
        }
    } else {
        if (contactRaw.length < 2) {
            alert("Please enter a valid TikTok username (at least 2 characters).");
            return false;
        }
    }
    userMatch.contact = contactRaw;
    return true;
}

// --- Step3 validation: telegram handle ---
function validateStep3() {
    const telegramVal = telegramInput.value.trim();
    if (!telegramVal) {
        step3ErrorSpan.style.display = 'block';
        step3ErrorSpan.innerText = "💌 Darling, please enter your Telegram username so Lucy's bot can store your match profile and keep you updated.";
        return false;
    }
    step3ErrorSpan.style.display = 'none';
    userMatch.telegram = telegramVal;
    return true;
}

// ---- SEND to TELEGRAM BOT (configure with your token) and then redirect to WhatsApp ----
// According to requirement: store data on telegram bot and direct to Lucy's WhatsApp.
// You can add your bot token & chat ID below for real integration.
const TELEGRAM_BOT_TOKEN = "";   // REPLACE with actual token: "1234567890:ABCdefGHIjklmNOPqrStuVWXyz"
const TELEGRAM_CHAT_ID = "";     // REPLACE with your chat ID (numeric)

function sendToTelegramBot(userInfo) {
    // if token not set, we simulate log and proceed (booking still goes through WhatsApp)
    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
        console.log("📡 Telegram bot token not configured. Data would be stored in bot if credentials added. Sending to WhatsApp...");
        // still return resolved promise to not block
        return Promise.resolve({ simulated: true, message: "No token" });
    }
    const message = `❤️ NEW ROMANTIC BOOKING ❤️\n👤 Name: ${userInfo.name}\n⚧ Gender: ${userInfo.gender}\n🔗 Platform: ${userInfo.platform === 'tiktok' ? 'TikTok Live ($50)' : 'WhatsApp Connect ($15)'}\n📞 Contact (${userInfo.platform === 'tiktok' ? 'TikTok' : 'WhatsApp'}): ${userInfo.contact}\n📱 Telegram: ${userInfo.telegram}\n🕊️ Time: ${new Date().toLocaleString()}`;
    const apiUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    return fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message, parse_mode: 'HTML' })
    }).then(res => res.json()).catch(err => { console.warn("Telegram bot error", err); });
}

// finalize: combine telegram storage + redirect whatsapp (step4)
function completeBookingAndGoToPayment() {
    if (!validateStep3()) return;
    // store data to Telegram bot first
    sendToTelegramBot(userMatch).then(() => {
        // Also we can optionally send final data to WhatsApp via pre-filled message
        showStep(4);
        generatePaymentSummary();
    }).catch(() => {
        // still go to step4
        showStep(4);
        generatePaymentSummary();
    });
}

// prepare WhatsApp message with all details and price
function redirectToWhatsAppWithDetails() {
    const price = userMatch.platform === 'tiktok' ? 50 : 15;
    const platformRead = userMatch.platform === 'tiktok' ? 'TikTok Live Match' : 'WhatsApp Connection';
    const messageBody = `Hello Lucy! 💘 I'm ready to book my romantic journey.%0A%0A✨ My details:%0AName: ${encodeURIComponent(userMatch.name)}%0AGender: ${userMatch.gender}%0APlatform: ${platformRead} ($${price})%0AContact (${userMatch.platform === 'tiktok' ? 'TikTok' : 'WhatsApp'}): ${encodeURIComponent(userMatch.contact)}%0ATelegram: ${encodeURIComponent(userMatch.telegram)}%0A%0AI confirm the payment of $${price}. Please guide me on how to send and schedule my match. 🌹`;
    const waLink = `https://wa.me/254793513319?text=${messageBody}`;
    window.open(waLink, '_blank');
}

// ---- Event listeners for smooth navigation ----
goToStep2Btn.addEventListener('click', () => {
    if (validateStep1()) {
        showStep(2);
        updateContactField();
        // attach change listener to platform
        const platformRadios = document.querySelectorAll('input[name="platform"]');
        platformRadios.forEach(radio => {
            radio.removeEventListener('change', updateContactField);
            radio.addEventListener('change', updateContactField);
        });
    }
});

backToStep1Btn.addEventListener('click', () => showStep(1));

goToStep3Btn.addEventListener('click', () => {
    if (validateStep2()) {
        // recapture contact detail in case not saved
        const contactField = document.getElementById('contactDetailField');
        if (contactField) userMatch.contact = contactField.value.trim();
        showStep(3);
        generateReviewAndSummary();
    }
});

backToStep2Btn.addEventListener('click', () => {
    showStep(2);
    updateContactField();
});

confirmBookingStepBtn.addEventListener('click', () => {
    if (validateStep3()) {
        completeBookingAndGoToPayment();
    } else {
        step3ErrorSpan.style.display = 'block';
    }
});

resetToBeginning.addEventListener('click', () => {
    userMatch = { name: "", gender: "", platform: "", contact: "", telegram: "" };
    document.getElementById('fullName').value = "";
    const genderRadios = document.querySelectorAll('input[name="gender"]');
    genderRadios.forEach(r => r.checked = false);
    const platformRad = document.querySelectorAll('input[name="platform"]');
    platformRad.forEach(r => r.checked = false);
    if (telegramInput) telegramInput.value = "";
    showStep(1);
});

whatsappFinalBtn.addEventListener('click', () => {
    if (userMatch.name && userMatch.telegram && userMatch.platform && userMatch.contact) {
        redirectToWhatsAppWithDetails();
    } else {
        alert("💞 It seems some details are missing. Let's restart to ensure your perfect match booking.");
        showStep(1);
    }
});

// initial setup
showStep(1);
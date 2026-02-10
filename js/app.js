
function callNumber(num) {
  window.location.href = num;
}

function openFamily() {
  dashboard.style.display = "none";
  familyPage.style.display = "block";
}

function goBack() {
  familyPage.style.display = "none";
  dashboard.style.display = "block";
}

function openLogin() {
  loginModal.style.display = "flex";
}

function login() {
    
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");

  // حماية من null
  if (!usernameInput || !passwordInput) {
    alert("خطأ برمجي: حقول الدخول غير موجودة");
    return;
  }

  const user = usernameInput.value.trim();
  const pass = passwordInput.value.trim();

  if (user === "" || pass === "") {
    alert("يرجى إدخال اسم المستخدم وكلمة المرور");
    return;
  }

  const validUsers = [
    { username: "mustafa", password: "123" },
    { username: "doctor1", password: "doc@911" }
  ];

  const isValid = validUsers.some(u =>
    u.username === user && u.password === pass
  );

  if (isValid) {
    redirectToMedicalSystem();
  } else {
    alert("بيانات الدخول غير صحيحة");
  }
}

const MEDICAL_SYSTEM_URL = "https://ai.studio/apps/drive/19AaqNsJVaIhpWDhnOivbNWNEUHixR0Vu";

function redirectToMedicalSystem() {
  window.location.href = MEDICAL_SYSTEM_URL;
}


function redirectToMedicalSystem() {
  // تسجيل دخول ناجح
  console.log("Medical Auth Success");

  // تحويل مباشر
  window.location.href = MEDICAL_SYSTEM_URL;
}


async function scanNFC() {
  try {
    // Placeholder – هنا لاحقًا Web NFC
    const nfcVerified = true; // نفترض تحقق ناجح

    if (nfcVerified) {
      redirectToMedicalSystem();
    } else {
      alert("NFC غير صالح");
    }

  } catch (e) {
    alert("فشل قراءة NFC");
  }
}
/* =========================
   NFC + MFA (ID ONLY)
   ========================= */

// قاعدة بيانات تجريبية للمسعفين
const medicDatabase = {
  "EMS-0091": { name: "مسعف بغداد 1", pin: "2580" },
  "EMS-0023": { name: "مسعف كربلاء", pin: "1122" }
};

let currentMedicID = null;

/* قراءة NFC (محاكاة / Web NFC لاحقاً) */
async function scanNFC() {
  try {
    // لاحقاً تستبدلها بـ Web NFC
    const nfcText = "MEDIC_ID=EMS-0091";

    handleNFCData(nfcText);

  } catch (err) {
    alert("فشل قراءة NFC");
  }
}

/* تحليل بيانات NFC */
function handleNFCData(text) {
  if (!text.startsWith("MEDIC_ID=")) {
    alert("بطاقة NFC غير معروفة");
    return;
  }

  const medicID = text.split("=")[1];

  if (!medicDatabase[medicID]) {
    alert("مسعف غير مسجل");
    return;
  }

  currentMedicID = medicID;

  openMFAModal(medicDatabase[medicID].name);
}

/* فتح MFA */
function openMFAModal(medicName) {
  document.getElementById("medicLabel").innerText =
    "المعرف: " + currentMedicID + " – " + medicName;

  document.getElementById("mfaPin").value = "";
  document.getElementById("mfaModal").style.display = "flex";
}

/* التحقق من PIN */
function verifyMFA() {
  const pinInput = document.getElementById("mfaPin").value.trim();

  if (pinInput === "") {
    alert("يرجى إدخال رمز التحقق");
    return;
  }

  const correctPin = medicDatabase[currentMedicID].pin;

  if (pinInput === correctPin) {
    document.getElementById("mfaModal").style.display = "none";
    redirectToMedicalSystem();
  } else {
    alert("رمز التحقق غير صحيح");
  }
}


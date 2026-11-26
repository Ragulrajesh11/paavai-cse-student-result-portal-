// CSE-A Consolidated Student List & MC23303 (HVGE) Marks
// Evaluated & Verified by: Mr. M. Ragul, TRA in CSE Department

const COURSE_INFO = {
  college: "PAAVAI ENGINEERING COLLEGE (AUTONOMOUS)",
  location: "Namakkal, Tamil Nadu",
  department: "Department of Computer Science and Engineering",
  section: "CSE - A",
  subjectCode: "MC23303",
  subjectName: "Human Values and Gender Equality (HVGE)",
  maxMarks: 50,
  passMark: 25,
  evaluator: "Mr. M. Ragul, TRA in CSE Department"
};

const CLOUD_CONFIG = {
  enabled: true,
  binId: "6b084c83ab3a7b61448306f3",
  apiKey: "$2a$10$h4UuwEB1FLH0HFDvEO5LI.HQ0eBs82I44TkGXU66XzipMIT.UoN9G"
};

// முதல் 4 மாணவர்களுக்கு Dummy Password ("1234") கொடுக்கப்பட்டுள்ளது.
// மற்றவர்கள் New Registration வழியாகவும், முதல் 4 பேர் Forgot Password வழியாகவும் புதிய பாஸ்வேர்டு அமைக்கலாம்.
const defaultStudents = [
  { sno: 1,  reg: "622125104001", name: "AATHESWARAN A",      aim: "Full Stack Developer", hvge: 32, password: "1234", viewedResult: false },
  { sno: 2,  reg: "622125104002", name: "ABINAYA B",          aim: "AI & ML Engineer",     hvge: 21, password: "1234", viewedResult: false },
  { sno: 3,  reg: "622125104003", name: "ABISHEK S",          aim: "Cloud Architect",      hvge: 29, password: "1234", viewedResult: false },
  { sno: 4,  reg: "622125104004", name: "AJAY DEV C",         aim: "Cybersecurity Analyst",hvge: 25, password: "1234", viewedResult: false },
  { sno: 5,  reg: "622125104005", name: "AKSHAYA D",          aim: "Software Engineer",    hvge: 26, password: "",     viewedResult: false },
  { sno: 6,  reg: "622125104006", name: "AKSHAYA P",          aim: "Software Engineer",    hvge: 36, password: "",     viewedResult: false },
  { sno: 7,  reg: "622125104007", name: "ALYA BHANU M",       aim: "Software Engineer",    hvge: 38, password: "",     viewedResult: false },
  { sno: 8,  reg: "622125104008", name: "AMRITHA R",          aim: "Software Engineer",    hvge: 33, password: "",     viewedResult: false },
  { sno: 9,  reg: "622125104010", name: "ANBUARASU S",        aim: "Software Engineer",    hvge: 26, password: "",     viewedResult: false },
  { sno: 10, reg: "622125104011", name: "ANBUSELVAN A P",     aim: "Software Engineer",    hvge: 17, password: "",     viewedResult: false },
  { sno: 11, reg: "622125104012", name: "ANUDEEP S",          aim: "Software Engineer",    hvge: 14, password: "",     viewedResult: false },
  { sno: 12, reg: "622125104013", name: "ANUSUYA S",          aim: "Software Engineer",    hvge: 33, password: "",     viewedResult: false },
  { sno: 13, reg: "622125104014", name: "ARAVINTH R",         aim: "Software Engineer",    hvge: 21, password: "",     viewedResult: false },
  { sno: 14, reg: "622125104015", name: "ARUN S",             aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 15, reg: "622125104016", name: "ARUNKUMAR C",        aim: "Software Engineer",    hvge: 28, password: "",     viewedResult: false },
  { sno: 16, reg: "622125104018", name: "ASHWIN S",           aim: "Software Engineer",    hvge: 17, password: "",     viewedResult: false },
  { sno: 17, reg: "622125104019", name: "ASMITHASREE S",      aim: "Software Engineer",    hvge: 36, password: "",     viewedResult: false },
  { sno: 18, reg: "622125104020", name: "ASWIN S",            aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 19, reg: "622125104021", name: "ATCHAYA B",          aim: "Software Engineer",    hvge: 37, password: "",     viewedResult: false },
  { sno: 20, reg: "622125104022", name: "BALAJI V",           aim: "Software Engineer",    hvge: 21, password: "",     viewedResult: false },
  { sno: 21, reg: "622125104023", name: "BALAYOGI P",         aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 22, reg: "622125104024", name: "BHARATH PRIYAN G",   aim: "Software Engineer",    hvge: 22, password: "",     viewedResult: false },
  { sno: 23, reg: "622125104025", name: "BHAVANA B",          aim: "Software Engineer",    hvge: 34, password: "",     viewedResult: false },
  { sno: 24, reg: "622125104026", name: "BHAVANA S",          aim: "Software Engineer",    hvge: 35, password: "",     viewedResult: false },
  { sno: 25, reg: "622125104027", name: "BIJOSH NATESHA J M", aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 26, reg: "622125104028", name: "BIRUNDHA S",         aim: "Software Engineer",    hvge: 31, password: "",     viewedResult: false },
  { sno: 27, reg: "622125104029", name: "BIRUNTHA C",         aim: "Software Engineer",    hvge: 37, password: "",     viewedResult: false },
  { sno: 28, reg: "622125104030", name: "CHANDRU K N",        aim: "Software Engineer",    hvge: 27, password: "",     viewedResult: false },
  { sno: 29, reg: "622125104032", name: "DAKSHA R",           aim: "Software Engineer",    hvge: 36, password: "",     viewedResult: false },
  { sno: 30, reg: "622125104033", name: "DAKSHATA R",         aim: "Software Engineer",    hvge: 37, password: "",     viewedResult: false },
  { sno: 31, reg: "622125104034", name: "DARANISHWARAN R",    aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 32, reg: "622125104035", name: "DEEPAVARSHINI A",    aim: "Software Engineer",    hvge: 27, password: "",     viewedResult: false },
  { sno: 33, reg: "622125104036", name: "DEEPIKA S",          aim: "Software Engineer",    hvge: 31, password: "",     viewedResult: false },
  { sno: 34, reg: "622125104037", name: "DEEPTHI K S",        aim: "Software Engineer",    hvge: 32, password: "",     viewedResult: false },
  { sno: 35, reg: "622125104038", name: "DEIVARAJ K",         aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 36, reg: "622125104039", name: "DEVADHARSHINI K",    aim: "Software Engineer",    hvge: 33, password: "",     viewedResult: false },
  { sno: 37, reg: "622125104040", name: "DEVAMURUGA S",       aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 38, reg: "622125104041", name: "DHAKSHANAMURTHY S",  aim: "Software Engineer",    hvge: 26, password: "",     viewedResult: false },
  { sno: 39, reg: "622125104042", name: "DHAKSHINESH G",      aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 40, reg: "622125104043", name: "DHANUSH S",          aim: "Software Engineer",    hvge: 31, password: "",     viewedResult: false },
  { sno: 41, reg: "622125104044", name: "DHANUSH V",          aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 42, reg: "622125104045", name: "DHANYA V",           aim: "Software Engineer",    hvge: 36, password: "",     viewedResult: false },
  { sno: 43, reg: "622125104046", name: "DHARANI M",          aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 44, reg: "622125104047", name: "DHARSHAN S",         aim: "Software Engineer",    hvge: 16, password: "",     viewedResult: false },
  { sno: 45, reg: "622125104048", name: "DHARSHAN S K",       aim: "Software Engineer",    hvge: 4,  password: "",     viewedResult: false },
  { sno: 46, reg: "622125104049", name: "DHARSHINI M",        aim: "Software Engineer",    hvge: 32, password: "",     viewedResult: false },
  { sno: 47, reg: "622125104050", name: "DHARSHINI N",        aim: "Software Engineer",    hvge: 29, password: "",     viewedResult: false },
  { sno: 48, reg: "622125104052", name: "DHAYANITHI RAMAN T", aim: "Software Engineer",    hvge: 23, password: "",     viewedResult: false },
  { sno: 49, reg: "622125104053", name: "DHILIP R",           aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 50, reg: "622125104054", name: "DHINESH KUMAR G",    aim: "Software Engineer",    hvge: 16, password: "",     viewedResult: false },
  { sno: 51, reg: "622125104055", name: "DHIVIN S",           aim: "Software Engineer",    hvge: 31, password: "",     viewedResult: false },
  { sno: 52, reg: "622125104056", name: "DINAKARAN K B",      aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 53, reg: "622125104057", name: "DINESH K",           aim: "Software Engineer",    hvge: 27, password: "",     viewedResult: false },
  { sno: 54, reg: "622125104058", name: "DINESH R",           aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 55, reg: "622125104059", name: "DIVAGAR B",          aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 56, reg: "622125104060", name: "ELAMATHI S",         aim: "Software Engineer",    hvge: 29, password: "",     viewedResult: false },
  { sno: 57, reg: "622125104061", name: "ELANGO S",           aim: "Software Engineer",    hvge: 25, password: "",     viewedResult: false },
  { sno: 58, reg: "622125104062", name: "ESAIYARASAN T",      aim: "Software Engineer",    hvge: 26, password: "",     viewedResult: false },
  { sno: 59, reg: "622125104063", name: "GANESH MOORTHY M",   aim: "Software Engineer",    hvge: 31, password: "",     viewedResult: false },
  { sno: 60, reg: "622125104064", name: "GEETHAPRIYA C",      aim: "Software Engineer",    hvge: 33, password: "",     viewedResult: false },
  { sno: 61, reg: "622125104351", name: "DHANUSHYA R",        aim: "Software Engineer",    hvge: 32, password: "",     viewedResult: false },
  { sno: 62, reg: "622125104356", name: "SONIYA DEVI V",      aim: "Software Engineer",    hvge: 29, password: "",     viewedResult: false }
];

const STORAGE_KEY = "paavai_csea_hvge_live_db";

function getStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultStudents));
      return JSON.parse(JSON.stringify(defaultStudents));
    }
    return JSON.parse(raw);
  } catch (e) {
    return JSON.parse(JSON.stringify(defaultStudents));
  }
}

async function saveStudents(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  if (CLOUD_CONFIG.enabled) {
    await pushToCloud(list);
  }
}

async function syncFromCloud() {
  if (!CLOUD_CONFIG.enabled) return getStudents();
  try {
    const res = await fetch(`https://api.jsonbin.io/v3/b/${CLOUD_CONFIG.binId}/latest`, {
      method: "GET",
      headers: {
        "X-Master-Key": CLOUD_CONFIG.apiKey,
        "X-Bin-Meta": "false"
      }
    });
    const record = await res.json();

    if (Array.isArray(record) && record.length > 0 && record[0].init === true) {
      const initialList = getStudents();
      await pushToCloud(initialList);
      return initialList;
    }

    if (Array.isArray(record) && record.length > 0 && record[0].reg) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      return record;
    }
  } catch (err) {
    console.warn("Cloud sync fallback to local:", err);
  }
  return getStudents();
}

async function pushToCloud(list) {
  if (!CLOUD_CONFIG.enabled) return false;
  try {
    const res = await fetch(`https://api.jsonbin.io/v3/b/${CLOUD_CONFIG.binId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Master-Key": CLOUD_CONFIG.apiKey
      },
      body: JSON.stringify(list)
    });
    return res.ok;
  } catch (err) {
    console.error("Cloud update error:", err);
    return false;
  }
}
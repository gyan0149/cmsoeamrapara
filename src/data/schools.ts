// School data for this website (source: HM contact list).
import type { School, SchoolBase, SchoolExtra } from "../types/school";

// The school this website belongs to; SITE_ID is also its GitHub repo and domain name.
export const SITE_ID = "cmsoeamrapara";
export const SITE_UDISE = "20101207403";

export const SCHOOL_LIST: SchoolBase[] = [
  { slNo: 57, udise: "20101207403", district: "Pakur", block: "Amrapara", name: "CM SoE RAJKIYAKRIT +2 HIGH SCHOOL AMRAPARA", classFrom: 9, classTo: 12, hmName: "Chandan Kumar", hmPhone: "6299764255" },
];

const EXTRAS: Record<string, SchoolExtra> = {
  "20101207403": {
    village: "Amrapara",
    villageHi: "अमड़ापाड़ा",
    totalTeachers: 15,
    hmPhoto: "amr-principal.jpg",
    bannerPhoto: "amr-school-group.jpg",
    photos: [
      { src: "amr-school-group.jpg", caption: "Students and teachers in front of the school" },
      { src: "amr-morning-assembly.jpg", caption: "Morning assembly in the school ground", activity: true },
      { src: "amr-cycle-distribution.jpg", caption: "850 bicycles given to students under the BGR Mining and Rotary Club CSR programme", activity: true },
      { src: "amr-dhol-celebration.jpg", caption: "Students celebrate with the dhol", activity: true },
      { src: "amr-teachers.jpg", caption: "Our teachers" },
      { src: "amr-award-ceremony.jpg", caption: "Award ceremony on the school stage", activity: true },
      { src: "amr-parents-meeting.jpg", caption: "Parent–teacher meeting" },
      { src: "amr-certificates-ground.jpg", caption: "Students with their certificates", activity: true },
      { src: "amr-teachers-celebration.jpg", caption: "Celebration with the teachers", activity: true },
      { src: "amr-model-exhibition.jpg", caption: "Students explain their model at the exhibition", activity: true },
      { src: "amr-classroom-exhibition.jpg", caption: "Model exhibition in the classroom", activity: true },
      { src: "amr-ict-certificates.jpg", caption: "Students receive certificates in the ICT lab", activity: true },
      { src: "amr-cultural-dance.jpg", caption: "Students in traditional dress for the cultural programme", activity: true },
      { src: "amr-flag-hoisting.jpg", caption: "Flag hoisting on a national festival", activity: true },
      { src: "amr-plantation.jpg", caption: "Students plant saplings on the campus", activity: true },
      { src: "amr-staff-group.jpg", caption: "School staff in front of the school building" },
      { src: "amr-yoga-day.jpg", caption: "Yoga session in the school ground", activity: true },
      { src: "amr-freedom-fighters-play.jpg", caption: "Students perform a play about the freedom fighters", activity: true },
      { src: "amr-science-exhibition.jpg", caption: "Science exhibition", activity: true },
      { src: "amr-foundation-day-honour.jpg", caption: "The school is honoured at the Jharkhand Foundation Day district function", activity: true },
    ],
    pagePhotos: {
      principal: "amr-staff-group.jpg",
      about: "amr-school-group.jpg",
      "vision-mission": "amr-morning-assembly.jpg",
      teachers: "amr-teachers.jpg",
      "management-committee": "amr-parents-meeting.jpg",
      "mandatory-disclosure": "amr-staff-group.jpg",
      "school-information": "amr-school-group.jpg",
      academics: "amr-classroom-exhibition.jpg",
      houses: "amr-morning-assembly.jpg",
      activities: "amr-cultural-dance.jpg",
      holidays: "amr-flag-hoisting.jpg",
      fees: "amr-cycle-distribution.jpg",
      results: "amr-ict-certificates.jpg",
      admissions: "amr-certificates-ground.jpg",
      infrastructure: "amr-staff-group.jpg",
      achievements: "amr-foundation-day-honour.jpg",
      notices: "amr-award-ceremony.jpg",
      gallery: "amr-dhol-celebration.jpg",
      contact: "amr-school-group.jpg",
      alumni: "amr-teachers-celebration.jpg",
      downloads: "amr-science-exhibition.jpg",
      schemes: "amr-cycle-distribution.jpg",
    },
    // SMC members 2026 (source: school list).
    committee: [
      { name: "Smt. Namita Devi", designation: "Chairperson", category: "Farmer" },
      { name: "Sri Sanjay Kumar", designation: "Vice-Chairperson", category: "Farmer" },
      { name: "Smt. Jaysri Devi", designation: "Secretary", category: "Farmer" },
      { name: "Sabana Khatun", designation: "Member", category: "Farmer" },
      { name: "Soni Sehjadi", designation: "Member", category: "Farmer" },
      { name: "Kavita Awasthi", designation: "Member", category: "Farmer" },
      { name: "Sarita Devi", designation: "Member", category: "Farmer" },
      { name: "Sanjali Soren", designation: "Member", category: "Farmer" },
      { name: "Sonabitti Hansda", designation: "Member", category: "Farmer" },
      { name: "Sulochna Devi", designation: "Member", category: "Farmer" },
      { name: "Md. Kurbaan", designation: "Member", category: "Farmer" },
      { name: "Jahiruddin Ansari", designation: "Member", category: "Farmer" },
      { name: "Sambu Kumar Naag", designation: "Member", category: "Farmer" },
      { name: "Navin Pal", designation: "Member", category: "Farmer" },
      { name: "Premchand Soren", designation: "Member", category: "Farmer" },
      { name: "Devidhan Hembrom", designation: "Member", category: "Farmer" },
      { name: "Bipin Sharma", designation: "Member", category: "Farmer" },
      { name: "Md. Ramjan", designation: "Member", category: "Farmer" },
      { name: "Md. Aslam", designation: "Member", category: "Farmer" },
      { name: "Sri John Subhash Murmu", designation: "Member", category: "Farmer" },
      { name: "Smt. Sheela Soren", designation: "Member", category: "Farmer" },
      { name: "Sri Chandan Kumar", designation: "Member", category: "Farmer" },
      { name: "Smt. Priya Devi", designation: "Member", category: "Farmer" },
      { name: "Smt. Rita Devi", designation: "Member", category: "Farmer" },
      { name: "Basanti Tudu", designation: "Member", category: "Farmer" },
    ],
    infrastructure: {
      building: { photo: "amr-staff-group.jpg" },
      playground: { photo: "amr-morning-assembly.jpg" },
      laboratory: { photo: "amr-ict-certificates.jpg" },
      "other-rooms": { photo: "amr-classroom-exhibition.jpg" },
    },
  },
};

export const SCHOOLS: School[] = SCHOOL_LIST.map((s) => ({ ...s, ...EXTRAS[s.udise] }));

const BY_UDISE = new Map(SCHOOLS.map((s) => [s.udise, s]));

export function getSchool(udise: string | undefined): School | undefined {
  return udise ? BY_UDISE.get(udise) : undefined;
}

// Class 0 is Balvatika (pre-primary).
export function classNameEn(n: number): string {
  return n === 0 ? "Balvatika" : `${n}`;
}

export function classNameHi(n: number): string {
  return n === 0 ? "बालवाटिका" : `${n}`;
}

export function classesLabel(s: School): string {
  return `${s.classFrom === 0 ? "Balvatika" : `Class ${s.classFrom}`} to Class ${s.classTo}`;
}

export function classesLabelHi(s: School): string {
  return `${s.classFrom === 0 ? "बालवाटिका" : `कक्षा ${s.classFrom}`} से कक्षा ${s.classTo}`;
}

export function schoolLevel(s: School): string {
  return s.classTo >= 12 ? "Senior Secondary (up to Class 12)" : "Secondary (up to Class 10)";
}

export function schoolAddress(s: School): string {
  const parts = [s.village, `Block ${s.block}`, `District ${s.district}`, "Jharkhand"].filter(Boolean);
  return parts.join(", ") + (s.pinCode ? ` – ${s.pinCode}` : "");
}

export function schoolAddressHi(s: School): string {
  const parts = [s.village, `प्रखंड ${s.block}`, `ज़िला ${s.district}`, "झारखंड"].filter(Boolean);
  return parts.join(", ") + (s.pinCode ? ` – ${s.pinCode}` : "");
}

export function principalLabel(s: School): string {
  return s.hmName ?? "Headmaster";
}

export function displayPhone(phone: string): string {
  return `${phone.slice(0, 5)} ${phone.slice(5)}`;
}

export function mapQuery(s: School): string {
  return s.coords ? `${s.coords.lat},${s.coords.lng}` : `${s.name}, ${s.block}, ${s.district}, Jharkhand`;
}

export function mapEmbedUrl(s: School): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(mapQuery(s))}&z=${s.coords ? 15 : 13}&output=embed`;
}

export function mapLink(s: School): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery(s))}`;
}

export function imageUrl(file: string): string {
  return `${import.meta.env.BASE_URL}images/${file}`;
}

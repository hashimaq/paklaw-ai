require("dotenv").config();
const mongoose = require("mongoose");
const Lawyer   = require("./models/Lawyer");
const Case     = require("./models/Case");
const connectDB = require("./config/db");

const lawyers = [
  { name: "Adv. Fatima Malik",     city: "Lahore",    specialization: "Criminal Law",             caseTypes: ["fir"],              experience: 12, rating: 4.9, reviewCount: 87,  badge: "Top Rated",     phone: "+92-300-1234567", languages: ["Urdu","English"] },
  { name: "Adv. Hassan Raza",      city: "Karachi",   specialization: "Civil & Contract Law",     caseTypes: ["agreement"],        experience: 8,  rating: 4.7, reviewCount: 64,  badge: "Verified",      phone: "+92-321-7654321", languages: ["Urdu","English","Sindhi"] },
  { name: "Adv. Ayesha Siddiqui", city: "Islamabad", specialization: "Family & Civil Law",       caseTypes: ["notice","agreement"],experience: 15, rating: 4.8, reviewCount: 112, badge: "Senior Counsel", phone: "+92-333-9876543", languages: ["Urdu","English"] },
  { name: "Adv. Bilal Ahmed",      city: "Lahore",    specialization: "Criminal Law / FIR Defense",caseTypes: ["fir"],             experience: 6,  rating: 4.6, reviewCount: 43,  badge: "Verified",      phone: "+92-305-1112233", languages: ["Urdu","Punjabi"] },
  { name: "Adv. Sana Tariq",       city: "Multan",    specialization: "Property & Agreement Law", caseTypes: ["agreement"],        experience: 10, rating: 4.7, reviewCount: 59,  badge: "Verified",      phone: "+92-312-4455667", languages: ["Urdu","Saraiki"] },
  { name: "Adv. Usman Sheikh",     city: "Peshawar",  specialization: "Criminal & Civil Law",     caseTypes: ["fir","notice"],     experience: 18, rating: 5.0, reviewCount: 134, badge: "Top Rated",     phone: "+92-345-9988776", languages: ["Urdu","Pashto","English"] },
];

const cases = [
  { caseId: "C-2024-001", type: "FIR",          title: "Financial Fraud Case (PPC 420)",   city: "Lahore",    year: 2024, outcome: "Acquitted",         summary: "Accused charged with fraud under PPC 420. Court found insufficient evidence. Anticipatory bail was granted and case dismissed.", duration: "8 months",  sections: ["PPC 420","PPC 506"], similarityScore: 89 },
  { caseId: "C-2023-047", type: "Legal Notice", title: "Property Dispute Notice",           city: "Karachi",   year: 2023, outcome: "Settled",           summary: "Legal notice issued over disputed property transfer. Both parties agreed to mediation and reached an out-of-court settlement.", duration: "3 months",  sections: ["Transfer of Property Act"], similarityScore: 76 },
  { caseId: "C-2024-019", type: "Agreement",    title: "Rental Agreement Breach",           city: "Islamabad", year: 2024, outcome: "Resolved in Court", summary: "Tenant refused to vacate after lease expiry. Rent Tribunal ruled in landlord's favor. Tenant evicted within 2 months.", duration: "5 months",  sections: ["Rent Restriction Ordinance"], similarityScore: 91 },
  { caseId: "C-2023-088", type: "FIR",          title: "Cybercrime FIR (PECA)",             city: "Islamabad", year: 2023, outcome: "Bail Granted",      summary: "FIR under PECA 2016 for alleged online harassment. Accused obtained bail. Case ongoing. Charges disputed through evidence.", duration: "Ongoing",   sections: ["PECA 2016 Sec. 20"], similarityScore: 67 },
  { caseId: "C-2022-134", type: "Agreement",    title: "Business Partnership Dispute",      city: "Lahore",    year: 2022, outcome: "Arbitration",       summary: "Two partners disputed profit sharing. Arbitration clause invoked. Arbitrator ruled partial payment within 60 days.", duration: "4 months",  sections: ["Arbitration Act 1940"], similarityScore: 82 },
  { caseId: "C-2024-056", type: "Legal Notice", title: "Employment Termination Notice",     city: "Karachi",   year: 2024, outcome: "Settled",           summary: "Employee received termination notice without proper notice period. Labor court mediation resulted in full payment of dues.", duration: "2 months",  sections: ["Industrial Relations Act"], similarityScore: 73 },
];

const seed = async () => {
  await connectDB();
  await Lawyer.deleteMany({});
  await Case.deleteMany({});
  await Lawyer.insertMany(lawyers);
  await Case.insertMany(cases);
  console.log("✅ Seed data inserted!");
  process.exit(0);
};

seed();
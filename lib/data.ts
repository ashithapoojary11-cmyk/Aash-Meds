export type Product = {
  id: number;
  name: string;
  category: string;
  pack: string;
  price: number;
  prescription: boolean;
  stock: "In stock" | "Low stock";
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  { id: 1, name: "Paracetamol 500 mg", category: "General medicines", pack: "200 tablets", price: 38, prescription: false, stock: "In stock", image: "/products/paracetamol-500mg-update.png", imageAlt: "Intemol 500 mg paracetamol box and tablets" },
  { id: 2, name: "Vitamin C & Zinc", category: "Vitamins", pack: "120 capsules", price: 145, prescription: false, stock: "In stock", image: "/products/vitamin-c-zinc.png", imageAlt: "Vitamin C and Zinc supplement bottle" },
  { id: 3, name: "Cetirizine 10 mg", category: "General medicines", pack: "120 tablets", price: 62, prescription: false, stock: "Low stock", image: "/products/cetirizine-10mg.png", imageAlt: "Cetirizine 10 mg allergy relief bottle" },
  { id: 4, name: "Digital thermometer", category: "Medical equipment", pack: "1 unit", price: 290, prescription: false, stock: "In stock", image: "/products/digital-thermometer.png", imageAlt: "Flexible digital thermometer with blue tip" },
  { id: 5, name: "Antiseptic solution", category: "First aid", pack: "100 ml", price: 112, prescription: false, stock: "In stock", image: "/products/antiseptic-solution.png", imageAlt: "Savlon antiseptic disinfectant liquid bottle" },
  { id: 6, name: "Baby care lotion", category: "Baby care", pack: "100 ml", price: 210, prescription: false, stock: "In stock", image: "/products/baby-lotion.jpg", imageAlt: "Baby lotion and baby oil bottles on a shelf" },
  { id: 7, name: "Paracetamol 650 mg", category: "General medicines", pack: "150 tablets", price: 48, prescription: false, stock: "In stock", image: "/products/paracetamol-650mg-update.png", imageAlt: "Molrin 650 mg paracetamol box and blister pack" },
  { id: 8, name: "Amoxicillin 500 mg", category: "General medicines", pack: "30 capsules", price: 85, prescription: true, stock: "In stock", image: "/products/amoxicillin-500mg.png", imageAlt: "Amoxicillin 500 mg capsule bottle" },
  { id: 9, name: "Azithromycin 500 mg", category: "General medicines", pack: "30 tablets", price: 72, prescription: true, stock: "In stock", image: "/products/azithromycin-500mg-box.png", imageAlt: "Azistra 500 mg azithromycin box and tablets" },
  { id: 10, name: "Metformin 500 mg", category: "General medicines", pack: "84 tablets", price: 52, prescription: true, stock: "In stock", image: "/products/metformin-500mg-update.png", imageAlt: "Metformin 500 mg box containing 84 tablets" },
  { id: 11, name: "Pantoprazole 40 mg", category: "General medicines", pack: "10 tablets", price: 68, prescription: true, stock: "Low stock", image: "/products/pantoprazole-40mg.png", imageAlt: "Pantoprazole 40 mg tablets" },
  { id: 12, name: "Amlodipine 5 mg", category: "General medicines", pack: "10 tablets", price: 34, prescription: true, stock: "In stock", image: "/products/amlodipine-5mg.png", imageAlt: "Amlodipine 5 mg tablet box" },
  { id: 13, name: "Atorvastatin 10 mg", category: "General medicines", pack: "10 tablets", price: 64, prescription: true, stock: "In stock", image: "/products/atorvastatin-10mg.png", imageAlt: "Atorvastatin 10 mg tablet box" },
  { id: 14, name: "Omeprazole 20 mg", category: "General medicines", pack: "100 capsules", price: 42, prescription: true, stock: "In stock", image: "/products/omeprazole-20mg.png", imageAlt: "Omeprazole 20 mg gastro-resistant capsules" },
  { id: 15, name: "Vitamin B-Complex", category: "Vitamins", pack: "30 softgel capsules", price: 76, prescription: false, stock: "In stock", image: "/products/vitamin-b-complex.png", imageAlt: "Vitamin B-Complex softgel box" },
  { id: 16, name: "Zinc 20 mg", category: "Vitamins", pack: "200 tablets", price: 32, prescription: false, stock: "In stock", image: "/products/zinc-20mg.png", imageAlt: "Zinc sulphate dispersible tablet box" },
  { id: 17, name: "Antacid chewable tablets", category: "General medicines", pack: "1080 tablets", price: 39, prescription: false, stock: "In stock", image: "/products/antacid-chewable.png", imageAlt: "Antacid chewable tablet box" },
  { id: 18, name: "Calcium + Vitamin D", category: "Vitamins", pack: "15 tablets", price: 118, prescription: false, stock: "In stock", image: "/products/calcium-vitamin-d.png", imageAlt: "Calcium and Vitamin D3 tablet box" },
];

export const branches = [
  { city: "Mangaluru", detail: "Open", status: "Open" },
  { city: "Udupi", detail: "Planned", status: "Planned" },
  { city: "Manipal", detail: "Planned", status: "Planned" },
  { city: "Bengaluru", detail: "Planned", status: "Planned" },
  { city: "Mysuru", detail: "Planned", status: "Planned" },
];

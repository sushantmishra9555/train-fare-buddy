// Route data structure
export interface Route {
  id: string;
  name: string;
  from: string;
  to: string;
  color: string;
}

export const routes: Route[] = [
  { id: "kanpur-lucknow", name: "Kanpur - Lucknow", from: "Kanpur", to: "Lucknow", color: "bg-railway-orange" },
  { id: "kanpur-farrukhabad", name: "Kanpur - Farrukhabad", from: "Kanpur Central", to: "Farrukhabad", color: "bg-blue-600" },
  { id: "delhi-mumbai", name: "Delhi - Mumbai", from: "Delhi", to: "Mumbai", color: "bg-primary" },
  { id: "chennai-bangalore", name: "Chennai - Bangalore", from: "Chennai", to: "Bangalore", color: "bg-success" },
  { id: "kolkata-patna", name: "Kolkata - Patna", from: "Kolkata", to: "Patna", color: "bg-railway-red" },
];

// Station data with distances from the first station of each route
export interface Station {
  id: string;
  name: string;
  nameHindi?: string;
  code: string;
  distanceFromOrigin: number; // in km
  routeId: string;
}

export const stations: Station[] = [
  // Kanpur - Lucknow Route (with more sub-stations)
  { id: "cnb", name: "Kanpur Central", nameHindi: "कानपुर सेंट्रल", code: "CNB", distanceFromOrigin: 0, routeId: "kanpur-lucknow" },
  { id: "kun", name: "Kanpur Anwarganj", nameHindi: "कानपुर अनवरगंज", code: "KUN", distanceFromOrigin: 5, routeId: "kanpur-lucknow" },
  { id: "gnw", name: "Govindpuri", nameHindi: "गोविंदपुरी", code: "GNW", distanceFromOrigin: 8, routeId: "kanpur-lucknow" },
  { id: "pnk", name: "Panki", nameHindi: "पनकी", code: "PNK", distanceFromOrigin: 12, routeId: "kanpur-lucknow" },
  { id: "kbg", name: "Kalyanpur", nameHindi: "कल्याणपुर", code: "KBG", distanceFromOrigin: 15, routeId: "kanpur-lucknow" },
  { id: "mns", name: "Mandhana", nameHindi: "मांधना", code: "MNS", distanceFromOrigin: 17, routeId: "kanpur-lucknow" },
  { id: "unc", name: "Unnao Junction", nameHindi: "उन्नाव जंक्शन", code: "UNC", distanceFromOrigin: 18, routeId: "kanpur-lucknow" },
  { id: "rur", name: "Rooma", nameHindi: "रूमा", code: "RUR", distanceFromOrigin: 22, routeId: "kanpur-lucknow" },
  { id: "bng", name: "Bangarmau", nameHindi: "बांगरमऊ", code: "BNG", distanceFromOrigin: 26, routeId: "kanpur-lucknow" },
  { id: "saf", name: "Safedabad", nameHindi: "सफेदाबाद", code: "SAF", distanceFromOrigin: 28, routeId: "kanpur-lucknow" },
  { id: "mjp", name: "Mohan Lalganj", nameHindi: "मोहन लालगंज", code: "MJP", distanceFromOrigin: 34, routeId: "kanpur-lucknow" },
  { id: "sdn", name: "Sandila", nameHindi: "सांडीला", code: "SDN", distanceFromOrigin: 38, routeId: "kanpur-lucknow" },
  { id: "bkc", name: "Bakshi Ka Talab", nameHindi: "बक्शी का तालाब", code: "BKC", distanceFromOrigin: 42, routeId: "kanpur-lucknow" },
  { id: "mkp", name: "Malihabad", nameHindi: "मलिहाबाद", code: "MKP", distanceFromOrigin: 48, routeId: "kanpur-lucknow" },
  { id: "ald", name: "Alamnagar", nameHindi: "आलमनगर", code: "ALD", distanceFromOrigin: 52, routeId: "kanpur-lucknow" },
  { id: "dly", name: "Dilkusha", nameHindi: "दिलकुशा", code: "DLY", distanceFromOrigin: 56, routeId: "kanpur-lucknow" },
  { id: "asby", name: "Aishbagh", nameHindi: "ऐशबाग", code: "ASBY", distanceFromOrigin: 58, routeId: "kanpur-lucknow" },
  { id: "lko", name: "Lucknow Charbagh", nameHindi: "लखनऊ चारबाग", code: "LKO", distanceFromOrigin: 64, routeId: "kanpur-lucknow" },
  { id: "ljn", name: "Lucknow Junction", nameHindi: "लखनऊ जंक्शन", code: "LJN", distanceFromOrigin: 65, routeId: "kanpur-lucknow" },
  { id: "lkone", name: "Lucknow NE", nameHindi: "लखनऊ एनई", code: "LKO NE", distanceFromOrigin: 66, routeId: "kanpur-lucknow" },
  { id: "gmt", name: "Gomti Nagar", nameHindi: "गोमती नगर", code: "GMT", distanceFromOrigin: 70, routeId: "kanpur-lucknow" },

  // Kanpur - Farrukhabad Route
  { id: "cnb-fbd", name: "Kanpur Central", nameHindi: "कानपुर सेंट्रल", code: "CNB", distanceFromOrigin: 0, routeId: "kanpur-farrukhabad" },
  { id: "rpo", name: "Rawatpur", nameHindi: "रावतपुर", code: "RPO", distanceFromOrigin: 8, routeId: "kanpur-farrukhabad" },
  { id: "kap", name: "Kalianpur", nameHindi: "कालियाणपुर", code: "KAP", distanceFromOrigin: 15, routeId: "kanpur-farrukhabad" },
  { id: "mda", name: "Mandhana Jn", nameHindi: "मांधना जंक्शन", code: "MDA", distanceFromOrigin: 25, routeId: "kanpur-farrukhabad" },
  { id: "bjr", name: "Barrajpur", nameHindi: "बर्राजपुर", code: "BJR", distanceFromOrigin: 35, routeId: "kanpur-farrukhabad" },
  { id: "blu", name: "Bilhaur", nameHindi: "बिल्हौर", code: "BLU", distanceFromOrigin: 45, routeId: "kanpur-farrukhabad" },
  { id: "ghj", name: "Gursahaiganj", nameHindi: "गुरसहायगंज", code: "GHJ", distanceFromOrigin: 60, routeId: "kanpur-farrukhabad" },
  { id: "klj", name: "Kamalganj", nameHindi: "कमलगंज", code: "KLJ", distanceFromOrigin: 75, routeId: "kanpur-farrukhabad" },
  { id: "fbd", name: "Farrukhabad", nameHindi: "फर्रुखाबाद", code: "FBD", distanceFromOrigin: 85, routeId: "kanpur-farrukhabad" },

  // Delhi - Mumbai Route
  { id: "ndls", name: "New Delhi", code: "NDLS", distanceFromOrigin: 0, routeId: "delhi-mumbai" },
  { id: "dli", name: "Old Delhi", code: "DLI", distanceFromOrigin: 5, routeId: "delhi-mumbai" },
  { id: "nzm", name: "Hazrat Nizamuddin", code: "NZM", distanceFromOrigin: 10, routeId: "delhi-mumbai" },
  { id: "gzb", name: "Ghaziabad", code: "GZB", distanceFromOrigin: 25, routeId: "delhi-mumbai" },
  { id: "ald2", name: "Aligarh Junction", code: "ALJN", distanceFromOrigin: 126, routeId: "delhi-mumbai" },
  { id: "tdk", name: "Tundla Junction", code: "TDL", distanceFromOrigin: 194, routeId: "delhi-mumbai" },
  { id: "agc", name: "Agra Cantt", code: "AGC", distanceFromOrigin: 220, routeId: "delhi-mumbai" },
  { id: "gwr", name: "Gwalior", code: "GWL", distanceFromOrigin: 318, routeId: "delhi-mumbai" },
  { id: "jhs", name: "Jhansi Junction", code: "JHS", distanceFromOrigin: 403, routeId: "delhi-mumbai" },
  { id: "bpl", name: "Bhopal Junction", code: "BPL", distanceFromOrigin: 586, routeId: "delhi-mumbai" },
  { id: "itrs", name: "Itarsi Junction", code: "ET", distanceFromOrigin: 680, routeId: "delhi-mumbai" },
  { id: "nag", name: "Nagpur Junction", code: "NGP", distanceFromOrigin: 869, routeId: "delhi-mumbai" },
  { id: "bza", name: "Bhusawal Junction", code: "BSL", distanceFromOrigin: 1050, routeId: "delhi-mumbai" },
  { id: "mmr", name: "Manmad Junction", code: "MMR", distanceFromOrigin: 1152, routeId: "delhi-mumbai" },
  { id: "nsk", name: "Nashik Road", code: "NK", distanceFromOrigin: 1182, routeId: "delhi-mumbai" },
  { id: "kkw", name: "Kalyan Junction", code: "KYN", distanceFromOrigin: 1350, routeId: "delhi-mumbai" },
  { id: "thane", name: "Thane", code: "TNA", distanceFromOrigin: 1375, routeId: "delhi-mumbai" },
  { id: "dr", name: "Dadar", code: "DR", distanceFromOrigin: 1390, routeId: "delhi-mumbai" },
  { id: "cstm", name: "Mumbai CSMT", code: "CSTM", distanceFromOrigin: 1400, routeId: "delhi-mumbai" },
  { id: "bct", name: "Mumbai Central", code: "BCT", distanceFromOrigin: 1405, routeId: "delhi-mumbai" },

  // Chennai - Bangalore Route
  { id: "mas", name: "Chennai Central", code: "MAS", distanceFromOrigin: 0, routeId: "chennai-bangalore" },
  { id: "mbe", name: "Chennai Beach", code: "MSB", distanceFromOrigin: 3, routeId: "chennai-bangalore" },
  { id: "ms", name: "Chennai Egmore", code: "MS", distanceFromOrigin: 5, routeId: "chennai-bangalore" },
  { id: "tbn", name: "Tambaram", code: "TBM", distanceFromOrigin: 27, routeId: "chennai-bangalore" },
  { id: "cgl", name: "Chengalpattu Junction", code: "CGL", distanceFromOrigin: 56, routeId: "chennai-bangalore" },
  { id: "mlm", name: "Melmaruvathur", code: "MMV", distanceFromOrigin: 82, routeId: "chennai-bangalore" },
  { id: "vri", name: "Villupuram Junction", code: "VM", distanceFromOrigin: 135, routeId: "chennai-bangalore" },
  { id: "tjv", name: "Tiruvannamalai", code: "TNM", distanceFromOrigin: 185, routeId: "chennai-bangalore" },
  { id: "kpd", name: "Katpadi Junction", code: "KPD", distanceFromOrigin: 211, routeId: "chennai-bangalore" },
  { id: "jtr", name: "Jolarpettai", code: "JTJ", distanceFromOrigin: 258, routeId: "chennai-bangalore" },
  { id: "kqz", name: "Krishnarajapuram", code: "KJM", distanceFromOrigin: 330, routeId: "chennai-bangalore" },
  { id: "bncr", name: "Bangalore Cantonment", code: "BNC", distanceFromOrigin: 345, routeId: "chennai-bangalore" },
  { id: "sbc", name: "Bangalore City", code: "SBC", distanceFromOrigin: 350, routeId: "chennai-bangalore" },
  { id: "ypr", name: "Yesvantpur Junction", code: "YPR", distanceFromOrigin: 358, routeId: "chennai-bangalore" },

  // Kolkata - Patna Route
  { id: "hwh", name: "Howrah Junction", code: "HWH", distanceFromOrigin: 0, routeId: "kolkata-patna" },
  { id: "sdah", name: "Sealdah", code: "SDAH", distanceFromOrigin: 8, routeId: "kolkata-patna" },
  { id: "koaa", name: "Kolkata", code: "KOAA", distanceFromOrigin: 5, routeId: "kolkata-patna" },
  { id: "bwd", name: "Barddhaman Junction", code: "BWN", distanceFromOrigin: 105, routeId: "kolkata-patna" },
  { id: "dhn", name: "Dhanbad Junction", code: "DHN", distanceFromOrigin: 257, routeId: "kolkata-patna" },
  { id: "ghr", name: "Gaya Junction", code: "GAYA", distanceFromOrigin: 415, routeId: "kolkata-patna" },
  { id: "jeh", name: "Jehanabad", code: "JEH", distanceFromOrigin: 453, routeId: "kolkata-patna" },
  { id: "pnbe", name: "Patna Junction", code: "PNBE", distanceFromOrigin: 531, routeId: "kolkata-patna" },
  { id: "pnc", name: "Patna Sahib", code: "PNC", distanceFromOrigin: 536, routeId: "kolkata-patna" },
  { id: "rjpb", name: "Rajendra Nagar Terminal", code: "RJPB", distanceFromOrigin: 540, routeId: "kolkata-patna" },
];

// Get stations for a specific route
export const getStationsByRoute = (routeId: string): Station[] => {
  return stations.filter(s => s.routeId === routeId);
};

// Train classes with their base fare multipliers
export interface TrainClass {
  id: string;
  name: string;
  code: string;
  multiplier: number;
  description: string;
}

export const trainClasses: TrainClass[] = [
  {
    id: "general",
    name: "General",
    code: "GN",
    multiplier: 1.0,
    description: "Unreserved seating"
  },
  {
    id: "sleeper",
    name: "Sleeper Class",
    code: "SL",
    multiplier: 1.8,
    description: "Reserved sleeping berths"
  },
  {
    id: "3ac",
    name: "AC 3 Tier",
    code: "3A",
    multiplier: 4.2,
    description: "Air-conditioned 3-tier sleeper"
  },
  {
    id: "2ac",
    name: "AC 2 Tier",
    code: "2A",
    multiplier: 6.5,
    description: "Air-conditioned 2-tier sleeper"
  },
  {
    id: "1ac",
    name: "AC First Class",
    code: "1A",
    multiplier: 10.5,
    description: "Premium AC with privacy"
  },
];

// Train types with additional charges
export interface TrainType {
  id: string;
  name: string;
  additionalCharge: number;
  speed: string;
}

export const trainTypes: TrainType[] = [
  { id: "passenger", name: "Passenger", additionalCharge: 0, speed: "Slow" },
  { id: "express", name: "Express", additionalCharge: 15, speed: "Medium" },
  { id: "superfast", name: "Superfast", additionalCharge: 45, speed: "Fast" },
  { id: "rajdhani", name: "Rajdhani/Shatabdi", additionalCharge: 75, speed: "Very Fast" },
];

// Sample trains on different routes
export interface SampleTrain {
  number: string;
  name: string;
  type: string;
  departure: string;
  arrival: string;
  duration: string;
  routeId: string;
}

export const sampleTrains: SampleTrain[] = [
  // Kanpur - Lucknow
  { number: "12533", name: "Pushpak Express", type: "superfast", departure: "06:15", arrival: "07:30", duration: "1h 15m", routeId: "kanpur-lucknow" },
  { number: "12229", name: "Lucknow Mail", type: "superfast", departure: "22:40", arrival: "00:05", duration: "1h 25m", routeId: "kanpur-lucknow" },
  { number: "14257", name: "Kashi Vishwanath Exp", type: "express", departure: "08:30", arrival: "10:00", duration: "1h 30m", routeId: "kanpur-lucknow" },
  { number: "15007", name: "Krishak Express", type: "express", departure: "14:20", arrival: "15:55", duration: "1h 35m", routeId: "kanpur-lucknow" },
  { number: "54253", name: "Lucknow Passenger", type: "passenger", departure: "05:00", arrival: "07:30", duration: "2h 30m", routeId: "kanpur-lucknow" },

  // Kanpur - Farrukhabad
  { number: "14123", name: "Kalindi Express", type: "superfast", departure: "05:45", arrival: "08:15", duration: "2h 30m", routeId: "kanpur-farrukhabad" },
  { number: "54371", name: "Farrukhabad Passenger", type: "passenger", departure: "09:20", arrival: "12:30", duration: "3h 10m", routeId: "kanpur-farrukhabad" },
  { number: "15035", name: "Ganga Gomti Express", type: "express", departure: "14:35", arrival: "16:50", duration: "2h 15m", routeId: "kanpur-farrukhabad" },
  { number: "54373", name: "FBD Passenger", type: "passenger", departure: "18:15", arrival: "21:40", duration: "3h 25m", routeId: "kanpur-farrukhabad" },


  // Delhi - Mumbai
  { number: "12951", name: "Mumbai Rajdhani", type: "rajdhani", departure: "16:55", arrival: "08:35", duration: "15h 40m", routeId: "delhi-mumbai" },
  { number: "12953", name: "August Kranti Rajdhani", type: "rajdhani", departure: "17:40", arrival: "10:55", duration: "17h 15m", routeId: "delhi-mumbai" },
  { number: "12137", name: "Punjab Mail", type: "superfast", departure: "19:15", arrival: "19:10", duration: "23h 55m", routeId: "delhi-mumbai" },
  { number: "12621", name: "Tamil Nadu Express", type: "superfast", departure: "22:30", arrival: "20:45", duration: "22h 15m", routeId: "delhi-mumbai" },
  { number: "11057", name: "Godan Express", type: "express", departure: "15:25", arrival: "18:45", duration: "27h 20m", routeId: "delhi-mumbai" },

  // Chennai - Bangalore
  { number: "12007", name: "Shatabdi Express", type: "rajdhani", departure: "06:00", arrival: "10:30", duration: "4h 30m", routeId: "chennai-bangalore" },
  { number: "12027", name: "Chennai Mail", type: "superfast", departure: "23:00", arrival: "05:50", duration: "6h 50m", routeId: "chennai-bangalore" },
  { number: "12639", name: "Brindavan Express", type: "superfast", departure: "07:50", arrival: "13:00", duration: "5h 10m", routeId: "chennai-bangalore" },
  { number: "16525", name: "Bangalore Express", type: "express", departure: "21:00", arrival: "04:30", duration: "7h 30m", routeId: "chennai-bangalore" },

  // Kolkata - Patna
  { number: "12301", name: "Rajdhani Express", type: "rajdhani", departure: "13:55", arrival: "20:15", duration: "6h 20m", routeId: "kolkata-patna" },
  { number: "12023", name: "Howrah-Patna Jan Shatabdi", type: "superfast", departure: "05:45", arrival: "13:15", duration: "7h 30m", routeId: "kolkata-patna" },
  { number: "13135", name: "Koaa-Pnbe Express", type: "express", departure: "18:35", arrival: "05:45", duration: "11h 10m", routeId: "kolkata-patna" },
  { number: "13119", name: "Sealdah-Patna Express", type: "express", departure: "20:40", arrival: "07:00", duration: "10h 20m", routeId: "kolkata-patna" },
];

// Get sample trains for a route
export const getTrainsByRoute = (routeId: string): SampleTrain[] => {
  return sampleTrains.filter(t => t.routeId === routeId);
};

// Base fare per km (in INR)
export const BASE_FARE_PER_KM = 0.65;

// Minimum fare
export const MINIMUM_FARE = 10;

// Calculate distance between two stations
export const calculateDistance = (sourceId: string, destId: string): number => {
  const sourceStation = stations.find(s => s.id === sourceId);
  const destStation = stations.find(s => s.id === destId);

  if (!sourceStation || !destStation) return 0;

  return Math.abs(destStation.distanceFromOrigin - sourceStation.distanceFromOrigin);
};

// Calculate fare based on distance, class, and train type
export interface FareBreakdown {
  baseFare: number;
  classCharge: number;
  superfastCharge: number;
  reservationCharge: number;
  gst: number;
  totalFare: number;
  distance: number;
}

export const calculateFare = (
  sourceId: string,
  destId: string,
  classId: string,
  trainTypeId: string
): FareBreakdown => {
  const distance = calculateDistance(sourceId, destId);
  const trainClass = trainClasses.find(c => c.id === classId);
  const trainType = trainTypes.find(t => t.id === trainTypeId);

  if (!trainClass || !trainType || distance === 0) {
    return {
      baseFare: 0,
      classCharge: 0,
      superfastCharge: 0,
      reservationCharge: 0,
      gst: 0,
      totalFare: 0,
      distance: 0,
    };
  }

  // Calculate base fare
  let baseFare = Math.max(distance * BASE_FARE_PER_KM, MINIMUM_FARE);

  // Apply class multiplier
  const classCharge = baseFare * (trainClass.multiplier - 1);
  baseFare = Math.round(baseFare);

  // Superfast/train type charge
  const superfastCharge = trainType.additionalCharge;

  // Reservation charge based on class
  let reservationCharge = 0;
  if (classId !== "general") {
    reservationCharge = classId === "sleeper" ? 20 :
      classId === "3ac" ? 40 :
        classId === "2ac" ? 50 : 60;
  }

  // Calculate subtotal before GST
  const subtotal = baseFare + classCharge + superfastCharge + reservationCharge;

  // GST (5% for AC classes, 0% for non-AC)
  const gstRate = classId === "3ac" || classId === "2ac" || classId === "1ac" ? 0.05 : 0;
  const gst = Math.round(subtotal * gstRate);

  // Total fare
  const totalFare = Math.round(subtotal + gst);

  return {
    baseFare: Math.round(baseFare),
    classCharge: Math.round(classCharge),
    superfastCharge,
    reservationCharge,
    gst,
    totalFare,
    distance,
  };
};

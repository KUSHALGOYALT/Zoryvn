// Modern Bharat palette category colors
export const CAT_COLORS = {
  Food:          "#D4813A", // Saffron-ish
  Transport:     "#7B68C8",
  Entertainment: "#C8843A",
  Shopping:      "#C84A4A",
  "Gold & Jewelry": "#D4AF37", // Royal Gold
  "UPI / Digital":  "#138808", // Indian Green
  Health:        "#2A9D8F",
  "Bills & Maid":  "#5A8FC4",
  Income:        "#2A9D8F",
  "FD & Savings":  "#7B68C8",
  "Stocks & MF":   "#B8924A",
  "Rent & EMI":    "#CC6666",
};

export const ALL_CATEGORIES = Object.keys(CAT_COLORS);

export const TRANSACTIONS = [
  { id:1,  date:"2024-01-05", amount:125000, category:"Income",         type:"income",  desc:"Monthly Salary Transferred" },
  { id:2,  date:"2024-01-08", amount:450,    category:"Food",           type:"expense", desc:"Lunch at Haldiram's"        },
  { id:3,  date:"2024-01-12", amount:1500,   category:"UPI / Digital",  type:"expense", desc:"GPay - Grocery Store"       },
  { id:4,  date:"2024-01-15", amount:2800,   category:"Transport",      type:"expense", desc:"Uber - Office Commute"      },
  { id:5,  date:"2024-01-18", amount:15000,  category:"FD & Savings",   type:"income",  desc:"FD Interest Credit"         },
  { id:6,  date:"2024-01-20", amount:999,    category:"Entertainment",  type:"expense", desc:"Hotstar & Netflix"          },
  { id:7,  date:"2024-01-25", amount:25000,  category:"Rent & EMI",     type:"expense", desc:"Apartment Rent"             },
  { id:8,  date:"2024-01-28", amount:2500,   category:"Bills & Maid",   type:"expense", desc:"Electricity & Maid Pay"     },
  { id:9,  date:"2024-02-05", amount:125000, category:"Income",         type:"income",  desc:"Monthly Salary Transferred" },
  { id:10, date:"2024-02-10", amount:50000,  category:"Gold & Jewelry", type:"expense", desc:"Tanishq - Gold Coin"        },
  { id:11, date:"2024-02-14", amount:3500,   category:"Food",           type:"expense", desc:"Dinner at Taj Mahal"        },
  { id:12, date:"2024-02-17", amount:1200,   category:"UPI / Digital",  type:"expense", desc:"PhonePe - Swiggy"           },
  { id:13, date:"2024-02-20", amount:8500,   category:"Shopping",       type:"expense", desc:"Myntra - Festive Wear"      },
  { id:14, date:"2024-02-24", amount:12000,  category:"Stocks & MF",    type:"income",  desc:"SIP Dividend Credit"        },
  { id:15, date:"2024-02-26", amount:500,    category:"UPI / Digital",  type:"expense", desc:"Amazon Pay - Recharge"      },
  { id:16, date:"2024-03-05", amount:125000, category:"Income",         type:"income",  desc:"Monthly Salary Transferred" },
  { id:17, date:"2024-03-08", amount:200,    category:"Food",           type:"expense", desc:"Chai & Samosa - GPay"       },
  { id:18, date:"2024-03-12", amount:4500,   category:"Health",         type:"expense", desc:"Apollo Pharmacy"            },
  { id:19, date:"2024-03-16", amount:1500,   category:"Transport",      type:"expense", desc:"Petrol - Bharat Petroleum"   },
  { id:20, date:"2024-03-19", amount:25000,  category:"Stocks & MF",    type:"income",  desc:"Groww Portfolio Gains"      },
  { id:21, date:"2024-03-22", amount:1200,   category:"Entertainment",  type:"expense", desc:"PVR Cinemas - Ticket"      },
  { id:22, date:"2024-03-27", amount:1800,   category:"Bills & Maid",   type:"expense", desc:"Water & Gas Bill"           },
  { id:23, date:"2024-04-05", amount:125000, category:"Income",         type:"income",  desc:"Monthly Salary Transferred" },
  { id:24, date:"2024-04-09", amount:4500,   category:"Shopping",       type:"expense", desc:"FabIndia Order"             },
  { id:25, date:"2024-04-13", amount:1200,   category:"UPI / Digital",  type:"expense", desc:"Zomato Order"               },
  { id:26, date:"2024-04-18", amount:10000,  category:"FD & Savings",   type:"income",  desc:"Quarterly Interest"         },
  { id:27, date:"2024-04-22", amount:800,    category:"Transport",      type:"expense", desc:"Auto Rickshaw Rides"        },
  { id:28, date:"2024-04-25", amount:499,    category:"Entertainment",  type:"expense", desc:"SonyLiv Annual Sub"         },
  { id:29, date:"2024-04-29", amount:3200,   category:"Bills & Maid",   type:"expense", desc:"Broadband Bill"             },
  { id:30, date:"2024-05-05", amount:135000, category:"Income",         type:"income",  desc:"Salary + Performance Bonus" },
  { id:31, date:"2024-05-07", amount:1200,   category:"Food",           type:"expense", desc:"Mother Dairy Groceries"     },
  { id:32, date:"2024-05-14", amount:2500,   category:"Transport",      type:"expense", desc:"Cab to Airport"             },
  { id:33, date:"2024-05-16", amount:15000,  category:"Shopping",       type:"expense", desc:"Amazon - Fridge Repair"     },
  { id:34, date:"2024-05-20", amount:8500,   category:"Stocks & MF",    type:"income",  desc:"Zerodha P&L Realized"       },
  { id:35, date:"2024-05-23", amount:2200,   category:"Health",         type:"expense", desc:"Health Checkup"             },
  { id:36, date:"2024-05-28", amount:3500,   category:"Bills & Maid",   type:"expense", desc:"Newspaper & Milk Pay"       },
  { id:37, date:"2024-06-05", amount:125000, category:"Income",         type:"income",  desc:"Monthly Salary Transferred" },
  { id:38, date:"2024-06-10", amount:45000,  category:"Entertainment",  type:"expense", desc:"Family Trip to Jaipur"      },
  { id:39, date:"2024-06-15", amount:1500,   category:"Food",           type:"expense", desc:"Weekend Biryani"            },
  { id:40, date:"2024-06-18", amount:35000,  category:"Gold & Jewelry", type:"income",  desc:"Sold Old Gold Jewelry"      },
  { id:41, date:"2024-06-22", amount:500,    category:"Transport",      type:"expense", desc:"Metro Card Recharge"        },
  { id:42, date:"2024-06-26", amount:5500,   category:"Shopping",       type:"expense", desc:"Cotton World - Summer"      },
  { id:43, date:"2024-06-29", amount:1200,   category:"UPI / Digital",  type:"expense", desc:"Airtel DTH Recharge"        },
];

export const CAT_ICONS = {
  Food: "🍱", Transport: "🚗", Entertainment: "🎬",
  Shopping: "🛍", Health: "💊", "Bills & Maid": "⚡",
  "Gold & Jewelry": "👑", "UPI / Digital": "📱",
  Income: "💰", "FD & Savings": "🏦", "Stocks & MF": "📈",
  "Rent & EMI": "🏠",
};

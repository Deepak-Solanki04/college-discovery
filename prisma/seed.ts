import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const colleges = [
  {
    name: "Indian Institute of Technology Bombay",
    location: "Mumbai",
    state: "Maharashtra",
    type: "Government",
    fees: 250000,
    rating: 4.8,
    courses: ["B.Tech", "M.Tech", "MBA", "PhD"],
    placements: {
      avgPackage: 2100000,
      highestPackage: 25000000,
      topRecruiters: ["Google", "Microsoft", "Goldman Sachs", "McKinsey"]
    },
    overview: "IIT Bombay is one of the premier engineering institutions in India, known for cutting-edge research and excellent placements.",
    image: null
  },
  {
    name: "BITS Pilani",
    location: "Pilani",
    state: "Rajasthan",
    type: "Private",
    fees: 550000,
    rating: 4.6,
    courses: ["B.Tech", "M.Tech", "MBA", "B.Pharm"],
    placements: {
      avgPackage: 1800000,
      highestPackage: 20000000,
      topRecruiters: ["Amazon", "Adobe", "Qualcomm", "Tower Research"]
    },
    overview: "BITS Pilani is a top-ranked private university with a strong industry connect and unique dual degree program.",
    image: null
  },
  {
    name: "National Institute of Technology Trichy",
    location: "Tiruchirappalli",
    state: "Tamil Nadu",
    type: "Government",
    fees: 180000,
    rating: 4.4,
    courses: ["B.Tech", "M.Tech", "MBA", "MCA"],
    placements: {
      avgPackage: 1200000,
      highestPackage: 15000000,
      topRecruiters: ["TCS", "Infosys", "Wipro", "Samsung"]
    },
    overview: "NIT Trichy is one of the top NITs in India, offering excellent technical education with strong alumni network.",
    image: null
  },
  {
    name: "Vellore Institute of Technology",
    location: "Vellore",
    state: "Tamil Nadu",
    type: "Private",
    fees: 400000,
    rating: 4.1,
    courses: ["B.Tech", "M.Tech", "MBA", "BCA", "MCA"],
    placements: {
      avgPackage: 900000,
      highestPackage: 12000000,
      topRecruiters: ["CTS", "Capgemini", "HCL", "L&T"]
    },
    overview: "VIT is a large private university known for its diverse student community and strong placement record.",
    image: null
  },
  {
    name: "Delhi Technological University",
    location: "New Delhi",
    state: "Delhi",
    type: "Government",
    fees: 160000,
    rating: 4.2,
    courses: ["B.Tech", "M.Tech", "MBA"],
    placements: {
      avgPackage: 1100000,
      highestPackage: 14000000,
      topRecruiters: ["Microsoft", "Amazon", "Uber", "Paytm"]
    },
    overview: "DTU is Delhi's premier engineering college with strong placements and a vibrant tech culture.",
    image: null
  },
  {
    name: "Manipal Institute of Technology",
    location: "Manipal",
    state: "Karnataka",
    type: "Private",
    fees: 480000,
    rating: 4.0,
    courses: ["B.Tech", "M.Tech", "MBA", "B.Arch"],
    placements: {
      avgPackage: 850000,
      highestPackage: 10000000,
      topRecruiters: ["Infosys", "Wipro", "Accenture", "Deloitte"]
    },
    overview: "MIT Manipal is a leading private engineering institution known for international exposure and diverse programs.",
    image: null
  },
  {
    name: "Indian Institute of Technology Delhi",
    location: "New Delhi",
    state: "Delhi",
    type: "Government",
    fees: 250000,
    rating: 4.9,
    courses: ["B.Tech", "M.Tech", "MBA", "PhD"],
    placements: {
      avgPackage: 2300000,
      highestPackage: 30000000,
      topRecruiters: ["Google", "Apple", "Microsoft", "Bain & Company"]
    },
    overview: "IIT Delhi is one of India's most prestigious institutions, consistently ranked among the top engineering colleges.",
    image: null
  },
  {
    name: "SRM Institute of Science and Technology",
    location: "Chennai",
    state: "Tamil Nadu",
    type: "Private",
    fees: 350000,
    rating: 3.8,
    courses: ["B.Tech", "M.Tech", "MBA", "BCA", "B.Sc"],
    placements: {
      avgPackage: 700000,
      highestPackage: 9000000,
      topRecruiters: ["TCS", "Wipro", "Cognizant", "HCL"]
    },
    overview: "SRM is one of India's largest private universities with multiple campuses and strong industry partnerships.",
    image: null
  }
]

async function main() {
  console.log('Seeding database...')
  for (const college of colleges) {
    await prisma.college.create({ data: college })
  }
  console.log('Done! Seeded', colleges.length, 'colleges.')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
import type { QuoteLine } from "@/components/ui/SplitLines"

export const missionQuote: QuoteLine[] = [
  { text: "By 2035, Brunei Darussalam will be," },
  { text: "by the grace of Allah, a nation widely" },
  { text: "recognised for the accomplishments of its" },
  { text: "well-educated and highly-skilled people,", isGold: true },
  { text: "as reflected in their quality of life and a" },
  { text: "dynamic and sustainable economy.", isGold: true },
]

export type TimelineStatus = "done" | "now" | "future"
export interface TimelineItem {
  year: string
  title: string
  desc: string
  status: TimelineStatus
}

export const timelineItems: TimelineItem[] = [
  { year: "2008", title: "Wawasan Brunei 2035 Proclaimed", status: "done",
    desc: "His Majesty Sultan Hassanal Bolkiah officially announces the national long-term vision, setting targets for education, quality of life, and economic diversification by 2035." },
  { year: "2014", title: "Supreme Council Established", status: "done",
    desc: "A Supreme Council for Wawasan Brunei 2035 is created by royal decree to oversee, monitor, and drive implementation across all government ministries and agencies." },
  { year: "2016", title: "Wawasan Framework & KPIs Introduced", status: "done",
    desc: "A comprehensive measurement framework with 12 National Outcomes and Key Performance Indicators is launched to hold the nation accountable to progress." },
  { year: "2017", title: "Non-Oil Exports: Just 3%", status: "done",
    desc: "A stark baseline. Oil and gas dominate the economy almost entirely — making the diversification challenge clear, and setting the starting line for what comes next." },
  { year: "2020", title: "Temburong Bridge Opens", status: "done",
    desc: "The Sultan Haji Omar Ali Saifuddien Bridge connects Brunei-Muara and Temburong for the first time by road — a landmark infrastructure project opening Temburong's eco-tourism potential." },
  { year: "2023", title: "Non-Oil Exports Reach 61%", status: "done",
    desc: "One of the fastest economic diversification records in the region. From 3% to 61% in six years. The non-oil and gas sector now accounts for 56.6% of GDP." },
  { year: "2026 — Now", title: "The Critical Decade Begins", status: "now",
    desc: "9 years remain. The next phase requires acceleration in education quality, digital economy growth, tourism development, and social infrastructure." },
  { year: "2035", title: "Target: A Nation Transformed", status: "future",
    desc: "Brunei Darussalam ranks among the world's top 10 nations for quality of life and GDP per capita — known globally for its educated people and sustainable economy." },
]

export interface Pillar {
  num: string
  malay: string
  name: string
  body: string
  target: string
  color: string
}

export const pillars: Pillar[] = [
  { num: "01", color: "#FFD100",
    malay: "Rakyat yang Berpendidikan dan Berkelayakan Tinggi",
    name: "An Educated and Highly Skilled People",
    body: "Brunei's people will be recognised globally for their accomplishments — measured against the highest international standards. Education that produces thinkers, innovators, and leaders capable of competing at the world stage.",
    target: "World-class education outcomes by 2035" },
  { num: "02", color: "#00E5FF",
    malay: "Kualiti Hidup yang Tinggi",
    name: "Quality of Life Among the World's Top 10",
    body: "Not just comfortable — exceptional. By 2035, Brunei aims to rank among the top 10 nations globally for quality of life, encompassing healthcare, safety, housing, environment, and the social fabric that makes a nation worth living in.",
    target: "Top 10 globally for quality of life" },
  { num: "03", color: "#00FF88",
    malay: "Ekonomi yang Maju dan Mampan",
    name: "A Dynamic and Sustainable Economy",
    body: "GDP per capita among the world's top 10 — built on diversification, not dependence. Oil revenues reinvested into a resilient, knowledge-based economy that will thrive long after the wells run dry.",
    target: "Top 10 globally for GDP per capita" },
]

export interface Strategy {
  name: string
  desc: string
}

export const strategies: Strategy[] = [
  { name: "Education",
    desc: "Prepare every Bruneian for a competitive, knowledge-based world. STEM, technical, and vocational excellence measured internationally." },
  { name: "Economy",
    desc: "Diversify beyond oil. Grow the private sector. Attract investment in downstream industries and non-hydrocarbon clusters." },
  { name: "Security",
    desc: "Maintain sovereignty and political stability. Build resilience against emerging threats — climate, health, and geopolitical." },
  { name: "Institutional Development",
    desc: "High-performing, transparent governance. A public sector that moves at the speed of the economy it serves." },
  { name: "Local Business",
    desc: "Grow Brunei's SME ecosystem through DARe and beyond. Reduce reliance on government employment. Build Bruneian entrepreneurs." },
  { name: "Infrastructure",
    desc: "World-class roads, ports, digital networks, and energy systems — including the landmark Temburong Bridge." },
  { name: "Social Security",
    desc: "Ensure every citizen benefits as the nation grows. Housing, healthcare, and a social safety net that leaves no one behind." },
  { name: "Environment",
    desc: "Protect Brunei's extraordinary natural heritage — 72% intact rainforest — while building a sustainable, green economy." },
]

export interface Sector {
  num: string
  name: string
  desc: string
}

export const sectors: Sector[] = [
  { num: "01", name: "Downstream Oil & Gas",
    desc: "Move beyond extraction into refining, petrochemicals, and LNG value-adding. Capturing significantly more economic value from existing reserves before they run dry — while building expertise that outlasts the oil itself." },
  { num: "02", name: "Food & Agriculture",
    desc: "National food security and agribusiness export. Aquaculture, halal food processing, and smart farming in Brunei's fertile interior. The goal: produce enough to feed the nation and export the surplus — especially to halal markets globally." },
  { num: "03", name: "Tourism",
    desc: "Eco-tourism in Temburong, cultural heritage in Kampong Ayer, MICE tourism and luxury hospitality in BSB. Brunei's pitch: Southeast Asia's most authentic, unhurried, and spiritually grounded destination." },
  { num: "04", name: "ICT & Digital Economy",
    desc: "Smart nation infrastructure, digital government services, fintech, and data economy. Political stability and zero income tax on foreign earnings position Brunei as an attractive base for technology companies." },
  { num: "05", name: "Halal Industry & Financial Services",
    desc: "Islamic finance, halal certification, and pharmaceutical manufacturing. The global halal economy is valued at over $7 trillion. Brunei's credentials make it a natural hub." },
]

export interface StatCard {
  val: string
  label: string
  countTo?: number
  suffix?: string
  dec?: number
}

export const stats: StatCard[] = [
  { val: "3% → 61%",
    label: "Non-oil exports share, 2017 to 2023. One of the fastest diversification records in Southeast Asia." },
  { val: "56.6%", countTo: 56.6, suffix: "%", dec: 1,
    label: "GDP now from non-oil & gas sectors. The target of below 30% hydrocarbon dependency is within reach." },
  { val: "72%", countTo: 72, suffix: "%",
    label: "Of Brunei's land is intact tropical rainforest — among the highest proportions on earth." },
  { val: "8", countTo: 8,
    label: "National strategies, 12 national outcome measures, and a Supreme Council all dedicated to delivery." },
]

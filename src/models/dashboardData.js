import { FaBook, FaCalendarAlt, FaThLarge, FaUserGraduate } from "react-icons/fa";
import { paths } from "./data/drwerItems";

export const statsData = [
  { id: 1, title: "Courses", value: 48, color: "bg-blue-500", path: paths.courses.all, icon: FaBook },
  { id: 2, title: "Slots", value: 120, color: "bg-green-500", path: paths.slots.view, icon: FaCalendarAlt },
  { id: 3, title: "Categories", value: 8, color: "bg-purple-500", path: paths.categories, icon: FaThLarge },
  { id: 4, title: "Student", value: 560, color: "bg-orange-500", path: paths.students, icon: FaUserGraduate },
];

export const networkActivityData = [
  { name: "Jan", target: 1000, achieved: 1250 },
  { name: "Feb", target: 600, achieved: 1080 },
  { name: "Mar", target: 850, achieved: 520 },
  { name: "Apr", target: 1200, achieved: 690 },
  { name: "May", target: 1000, achieved: 730 },
  { name: "Jun", target: 1500, achieved: 2080 },
  { name: "Jul", target: 850, achieved: 810 },
];

export const topCampaigns = [
  { name: "Facebook", value: 80 },
  { name: "Google", value: 70 },
  { name: "LinkedIn", value: 65 },
  { name: "Twitter", value: 60 },
  { name: "YouTube", value: 68 },
  { name: "Email Marketing", value: 72 }
];

export const campaignVersions = [
  { version: "campaign1", usage: 80, count: "120k" },
  { version: "campaign2", usage: 65, count: "95k" },
  { version: "campaign3", usage: 50, count: "75k" },
  { version: "campaign4", usage: 30, count: "40k" },
  { version: "campaign5", usage: 15, count: "20k" },
];

export const monthlyLeadsData = [
  { name: "January", value: 120, color: "#3B82F6" },     // Blue
  { name: "February", value: 90, color: "#F59E0B" },     // Orange
  { name: "March", value: 75, color: "#10B981" },        // Green
  { name: "April", value: 60, color: "#8B5CF6" },        // Purple
  { name: "May", value: 100, color: "#EF4444" },         // Red
];

export const niddleData = {
  value: 80 // percentage achieved
};





export const properties = ["1BHK", "2BHK", "3BHK", "4BHK+", "Villa", "Independent floor", "Commercial", "Other"]
export const budgets = ["Under ₹3 lakh", "₹3 to under ₹5 lakh", "₹5 to under ₹10 lakh", "₹10 to under ₹20 lakh", "₹20 lakh and above", "Need guidance"]

export function validate(input: unknown) {
  if (!input || typeof input !== "object") return null
  const data = input as Record<string,unknown>
  function read(key: string) {
    const v = data[key]
    return typeof v === "string" ? v.trim() : ""
  }
  const fullName = read("fullName"), email = read("email")
  const location = read("location"), propertyType = read("propertyType")
  const mobileNumber = read("mobileNumber").replace(/[ ()-]/g,"").replace(/^\+91/,"")
  const budget = read("budget"), slug = read("slug")
  if (read("website") || data.consent !== true ||
      !/^[^\x00-\x1f<>]{2,100}$/u.test(fullName) ||
      !/^[^\x00-\x1f<>]{2,150}$/u.test(location) ||
      !/^[6-9]\d{9}$/.test(mobileNumber) ||
      email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
      !properties.includes(propertyType) || !budgets.includes(budget) ||
      !slug || slug.length > 180) return null
  return {fullName,email,mobileNumber:"+91"+mobileNumber,propertyType,location,budget,slug,consent:true}
}

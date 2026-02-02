let itemName = "Golf Putter";
let unitCost = 500;
let currentStock = 29;
let reorderLevel = 20;
let targetStock = 50;
let weeklyDemand = 6;
let supplierLeadTimeWeeks = 1;

let weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity;
let stockDeficit = Math.max(0, targetStock - currentStock);
let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0
let estimatedReorderCost = reorderQuantity * unitCost
let reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks

console.log (itemName)
console.log (weeksOfCover)
console.log (reorderNow)
console.log (reorderQuantity)
console.log (estimatedReorderCost)
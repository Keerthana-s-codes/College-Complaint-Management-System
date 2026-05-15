/**
 * Compact ticket reference: TKT + 9 digits (time fragment + random).
 * Example: TKT172838383
 */
const generateTicketId = () => {
  const timePart = String(Date.now()).slice(-6);
  const rand = String(Math.floor(100 + Math.random() * 900));
  return `TKT${timePart}${rand}`;
};

module.exports = generateTicketId;

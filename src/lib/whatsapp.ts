export function normalizeWhatsAppDigits(raw: string): string {
  const digits = raw.replace(/[^0-9]/g, "");
  // If a 10-digit Indian mobile number is provided without country code, prefix 91.
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanNumber = normalizeWhatsAppDigits(phoneDigits);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

export function buildCategoryWhatsAppMessage(categoryName: string, customTemplate?: string): string {
  if (customTemplate && customTemplate.trim().length > 0) {
    return customTemplate.trim();
  }
  return `Hello Sahoo Interior Solution, I am interested in your ${categoryName} products/services. Please share details and price.`;
}

export function buildProductWhatsAppMessage(productName: string, categoryName: string): string {
  return `Hello Sahoo Interior Solution, I am interested in "${productName}" (${categoryName}). Please share availability, specifications, and price.`;
}

export function buildQuoteWhatsAppMessage(params: {
  customerName: string;
  category: string;
  quantity: string;
  location: string;
  description: string;
}): string {
  return [
    "Hello Sahoo Interior Solution, I just submitted a quotation request:",
    `Name: ${params.customerName}`,
    `Category: ${params.category}`,
    `Quantity: ${params.quantity}`,
    `Location: ${params.location}`,
    `Details: ${params.description}`,
  ].join("\n");
}

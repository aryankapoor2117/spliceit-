import type { Receipt, ReceiptItem } from '../types';

export function parseReceiptText(text: string): Receipt {
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean);

  const items: ReceiptItem[] = [];
  let subtotal = 0;
  let tax = 0;
  let tip = 0;
  let total = 0;

  // Common patterns for prices: $XX.XX, XX.XX, etc.
  const pricePattern = /\$?(\d+\.\d{2})/;

  // Keywords to identify special lines
  const subtotalKeywords = ['subtotal', 'sub total', 'sub-total'];
  const taxKeywords = ['tax', 'gst', 'hst', 'vat'];
  const tipKeywords = ['tip', 'gratuity'];
  const totalKeywords = ['total', 'amount', 'balance'];

  for (const line of lines) {
    const lowerLine = line.toLowerCase();

    // Skip common header/footer noise
    if (lowerLine.includes('thank you') ||
        lowerLine.includes('receipt') ||
        lowerLine.includes('order') ||
        lowerLine.length < 3) {
      continue;
    }

    // Check for subtotal
    if (subtotalKeywords.some(keyword => lowerLine.includes(keyword))) {
      const match = line.match(pricePattern);
      if (match) subtotal = parseFloat(match[1]);
      continue;
    }

    // Check for tax
    if (taxKeywords.some(keyword => lowerLine.includes(keyword))) {
      const match = line.match(pricePattern);
      if (match) tax = parseFloat(match[1]);
      continue;
    }

    // Check for tip
    if (tipKeywords.some(keyword => lowerLine.includes(keyword))) {
      const match = line.match(pricePattern);
      if (match) tip = parseFloat(match[1]);
      continue;
    }

    // Check for total
    if (totalKeywords.some(keyword => lowerLine.includes(keyword))) {
      const match = line.match(pricePattern);
      if (match) total = parseFloat(match[1]);
      continue;
    }

    // Try to parse as item line (format: "Item Name XX.XX" or "Item Name $XX.XX")
    const match = line.match(/^(.+?)\s+\$?(\d+\.\d{2})$/);
    if (match) {
      const name = match[1].trim();
      const price = parseFloat(match[2]);

      // Filter out likely non-items
      if (name.length > 1 && price > 0 && price < 1000) {
        items.push({
          id: `item-${items.length}`,
          name,
          price,
          selected: false
        });
      }
    }
  }

  // Calculate subtotal from items if not found
  if (subtotal === 0 && items.length > 0) {
    subtotal = items.reduce((sum, item) => sum + item.price, 0);
  }

  // Calculate total if not found
  if (total === 0) {
    total = subtotal + tax + tip;
  }

  // If tax is missing, estimate it (assume it's included in total)
  if (tax === 0 && total > subtotal) {
    tax = total - subtotal - tip;
  }

  return {
    items,
    subtotal,
    tax,
    tip,
    total
  };
}

export function calculateUserShare(
  receipt: Receipt,
  selectedItemIds: string[]
): number {
  if (selectedItemIds.length === 0) return 0;

  const selectedItems = receipt.items.filter(item =>
    selectedItemIds.includes(item.id)
  );

  const itemsTotal = selectedItems.reduce((sum, item) => sum + item.price, 0);

  // Calculate proportion of subtotal
  const proportion = receipt.subtotal > 0 ? itemsTotal / receipt.subtotal : 0;

  // Apply proportion to tax and tip
  const proportionalTax = receipt.tax * proportion;
  const proportionalTip = receipt.tip * proportion;

  return itemsTotal + proportionalTax + proportionalTip;
}

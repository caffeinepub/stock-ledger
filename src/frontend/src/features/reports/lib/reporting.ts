import type { Item, Sale, StockAdjustment } from '@/backend';
import { timestampToDate } from '@/lib/time';

export interface ReportRow {
  itemId: string;
  itemName: string;
  unit: string;
  quantitySold: number;
  endingStock: number;
}

export interface Report {
  rows: ReportRow[];
  totalQuantitySold: number;
}

export function computeMonthlyReport(
  items: Item[],
  sales: Sale[],
  adjustments: StockAdjustment[],
  year: number,
  month: number
): Report {
  const rows: ReportRow[] = [];
  let totalQuantitySold = 0;

  for (const item of items) {
    const itemSales = sales.filter((sale) => {
      if (sale.itemId !== item.id) return false;
      const date = timestampToDate(sale.timestamp);
      return date.getFullYear() === year && date.getMonth() + 1 === month;
    });

    const quantitySold = itemSales.reduce((sum, sale) => sum + Number(sale.quantity), 0);
    totalQuantitySold += quantitySold;

    rows.push({
      itemId: item.id,
      itemName: item.name,
      unit: item.unit,
      quantitySold,
      endingStock: Number(item.stock),
    });
  }

  return { rows, totalQuantitySold };
}

export function computeYearlyReport(
  items: Item[],
  sales: Sale[],
  adjustments: StockAdjustment[],
  year: number
): Report {
  const rows: ReportRow[] = [];
  let totalQuantitySold = 0;

  for (const item of items) {
    const itemSales = sales.filter((sale) => {
      if (sale.itemId !== item.id) return false;
      const date = timestampToDate(sale.timestamp);
      return date.getFullYear() === year;
    });

    const quantitySold = itemSales.reduce((sum, sale) => sum + Number(sale.quantity), 0);
    totalQuantitySold += quantitySold;

    rows.push({
      itemId: item.id,
      itemName: item.name,
      unit: item.unit,
      quantitySold,
      endingStock: Number(item.stock),
    });
  }

  return { rows, totalQuantitySold };
}


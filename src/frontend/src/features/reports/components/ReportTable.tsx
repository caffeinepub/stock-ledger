import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter } from '@/components/ui/table';
import type { Report } from '../lib/reporting';

interface ReportTableProps {
  report: Report;
}

export default function ReportTable({ report }: ReportTableProps) {
  if (report.rows.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No data available for the selected period
      </div>
    );
  }

  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Item Name</TableHead>
            <TableHead>Unit</TableHead>
            <TableHead className="text-right">Quantity Sold</TableHead>
            <TableHead className="text-right">Ending Stock</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {report.rows.map((row) => (
            <TableRow key={row.itemId}>
              <TableCell className="font-medium">{row.itemName}</TableCell>
              <TableCell>{row.unit}</TableCell>
              <TableCell className="text-right tabular-nums">{row.quantitySold}</TableCell>
              <TableCell className="text-right tabular-nums">
                <span className={row.endingStock <= 0 ? 'text-destructive font-semibold' : ''}>
                  {row.endingStock}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2} className="font-semibold">Total</TableCell>
            <TableCell className="text-right font-semibold tabular-nums">
              {report.totalQuantitySold}
            </TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}


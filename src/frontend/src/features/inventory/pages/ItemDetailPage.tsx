import { useParams, Link } from '@tanstack/react-router';
import { ArrowLeft, TrendingDown, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useGetItems, useGetSales, useGetAdjustments } from '@/hooks/useQueries';
import { formatDateTime } from '@/lib/time';

export default function ItemDetailPage() {
  const { itemId } = useParams({ from: '/items/$itemId' });
  const { data: items = [] } = useGetItems();
  const { data: sales = [] } = useGetSales();
  const { data: adjustments = [] } = useGetAdjustments();

  const item = items.find((i) => i.id === itemId);
  const itemSales = sales.filter((s) => s.itemId === itemId).sort((a, b) => Number(b.timestamp - a.timestamp));
  const itemAdjustments = adjustments.filter((a) => a.itemId === itemId).sort((a, b) => Number(b.timestamp - a.timestamp));

  if (!item) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" asChild>
          <Link to="/items">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Items
          </Link>
        </Button>
        <Card>
          <CardContent className="py-8">
            <p className="text-center text-muted-foreground">Item not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Button variant="ghost" asChild>
        <Link to="/items">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Items
        </Link>
      </Button>

      <div>
        <h1 className="text-3xl font-semibold tracking-tight">{item.name}</h1>
        <p className="text-muted-foreground mt-1">Item details and transaction history</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Item Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Name:</span>
              <span className="font-medium">{item.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">SKU:</span>
              <span className="font-medium">{item.sku || '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Unit:</span>
              <span className="font-medium">{item.unit}</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t">
              <span className="text-muted-foreground">Current Stock:</span>
              <span className={`text-2xl font-semibold tabular-nums ${Number(item.stock) <= 0 ? 'text-destructive' : ''}`}>
                {item.stock.toString()} {item.unit}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Sales:</span>
              <span className="font-medium">{itemSales.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Adjustments:</span>
              <span className="font-medium">{itemAdjustments.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Units Sold:</span>
              <span className="font-medium tabular-nums">
                {itemSales.reduce((sum, sale) => sum + Number(sale.quantity), 0)} {item.unit}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Sales</CardTitle>
          <CardDescription>
            {itemSales.length} {itemSales.length === 1 ? 'sale' : 'sales'} recorded
          </CardDescription>
        </CardHeader>
        <CardContent>
          {itemSales.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground">No sales recorded yet</p>
          ) : (
            <div className="border rounded-md">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Quantity</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {itemSales.slice(0, 10).map((sale, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{formatDateTime(sale.timestamp)}</TableCell>
                      <TableCell className="text-right tabular-nums">
                        <div className="flex items-center justify-end gap-2">
                          <TrendingDown className="h-4 w-4 text-destructive" />
                          {sale.quantity.toString()} {item.unit}
                        </div>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        ${sale.price.toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Stock Adjustments</CardTitle>
          <CardDescription>
            {itemAdjustments.length} {itemAdjustments.length === 1 ? 'adjustment' : 'adjustments'} recorded
          </CardDescription>
        </CardHeader>
        <CardContent>
          {itemAdjustments.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground">No adjustments recorded yet</p>
          ) : (
            <div className="border rounded-md">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Change</TableHead>
                    <TableHead>Reason</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {itemAdjustments.slice(0, 10).map((adjustment, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{formatDateTime(adjustment.timestamp)}</TableCell>
                      <TableCell className="text-right tabular-nums">
                        <div className="flex items-center justify-end gap-2">
                          {Number(adjustment.quantityChange) > 0 ? (
                            <>
                              <TrendingUp className="h-4 w-4 text-chart-1" />
                              <span className="text-chart-1">+{adjustment.quantityChange.toString()}</span>
                            </>
                          ) : (
                            <>
                              <TrendingDown className="h-4 w-4 text-destructive" />
                              <span className="text-destructive">{adjustment.quantityChange.toString()}</span>
                            </>
                          )}
                          {item.unit}
                        </div>
                      </TableCell>
                      <TableCell>{adjustment.reason}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}


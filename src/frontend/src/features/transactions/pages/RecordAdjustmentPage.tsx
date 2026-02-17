import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useGetItems, useRecordStockAdjustment } from '@/hooks/useQueries';

export default function RecordAdjustmentPage() {
  const navigate = useNavigate();
  const { data: items = [] } = useGetItems();
  const recordAdjustmentMutation = useRecordStockAdjustment();

  const [formData, setFormData] = useState({
    itemId: '',
    quantityChange: '',
    reason: '',
  });

  const [formError, setFormError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formData.itemId) {
      setFormError('Please select an item');
      return;
    }

    const quantityChange = parseInt(formData.quantityChange);
    if (!formData.quantityChange || isNaN(quantityChange) || quantityChange === 0) {
      setFormError('Quantity change must be a non-zero number (positive to add, negative to reduce)');
      return;
    }

    if (!formData.reason.trim()) {
      setFormError('Please provide a reason for this adjustment');
      return;
    }

    const selectedItem = items.find((item) => item.id === formData.itemId);
    if (selectedItem && quantityChange < 0 && Number(selectedItem.stock) + quantityChange < 0) {
      setFormError(`Cannot reduce stock below zero. Current stock: ${selectedItem.stock.toString()} ${selectedItem.unit}`);
      return;
    }

    try {
      await recordAdjustmentMutation.mutateAsync({
        itemId: formData.itemId,
        quantityChange: BigInt(quantityChange),
        reason: formData.reason.trim(),
      });
      setFormData({ itemId: '', quantityChange: '', reason: '' });
      navigate({ to: '/items' });
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Failed to record adjustment');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Stock Adjustment</h1>
        <p className="text-muted-foreground mt-1">Adjust inventory levels for restocking or corrections</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PlusCircle className="h-5 w-5" />
            Adjustment Details
          </CardTitle>
          <CardDescription>
            Enter positive values to add stock (restock) or negative values to reduce stock (corrections).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="item">Item *</Label>
              <Select value={formData.itemId} onValueChange={(value) => setFormData({ ...formData, itemId: value })}>
                <SelectTrigger id="item">
                  <SelectValue placeholder="Select an item" />
                </SelectTrigger>
                <SelectContent>
                  {items.length === 0 ? (
                    <div className="px-2 py-6 text-center text-sm text-muted-foreground">
                      No items available. Add items first.
                    </div>
                  ) : (
                    items.map((item) => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.name} (Current: {item.stock.toString()} {item.unit})
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantityChange">Quantity Change *</Label>
              <Input
                id="quantityChange"
                type="number"
                step="1"
                value={formData.quantityChange}
                onChange={(e) => setFormData({ ...formData, quantityChange: e.target.value })}
                placeholder="e.g., +50 or -10"
              />
              <p className="text-sm text-muted-foreground">
                Positive number to add stock, negative to reduce (e.g., 50 or -10)
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason">Reason *</Label>
              <Textarea
                id="reason"
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                placeholder="e.g., Received new shipment, Damaged goods, Inventory correction"
                rows={3}
              />
              <p className="text-sm text-muted-foreground">
                Explain why this adjustment is being made
              </p>
            </div>

            {formError && (
              <div className="p-3 rounded-md bg-destructive/10 border border-destructive/20">
                <p className="text-sm text-destructive">{formError}</p>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate({ to: '/items' })}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={recordAdjustmentMutation.isPending || items.length === 0}
                className="flex-1"
              >
                {recordAdjustmentMutation.isPending ? 'Recording...' : 'Record Adjustment'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}


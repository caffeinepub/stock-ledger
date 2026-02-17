import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useGetItems, useRecordSale } from '@/hooks/useQueries';

export default function RecordSalePage() {
  const navigate = useNavigate();
  const { data: items = [] } = useGetItems();
  const recordSaleMutation = useRecordSale();

  const [formData, setFormData] = useState({
    itemId: '',
    quantity: '',
    price: '',
  });

  const [formError, setFormError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formData.itemId) {
      setFormError('Please select an item');
      return;
    }

    const quantity = parseInt(formData.quantity);
    if (!formData.quantity || isNaN(quantity) || quantity <= 0) {
      setFormError('Quantity must be a positive number');
      return;
    }

    const price = parseFloat(formData.price);
    if (!formData.price || isNaN(price) || price < 0) {
      setFormError('Price must be a valid number');
      return;
    }

    const selectedItem = items.find((item) => item.id === formData.itemId);
    if (selectedItem && Number(selectedItem.stock) < quantity) {
      setFormError(`Insufficient stock. Available: ${selectedItem.stock.toString()} ${selectedItem.unit}`);
      return;
    }

    try {
      await recordSaleMutation.mutateAsync({
        itemId: formData.itemId,
        quantity: BigInt(quantity),
        price,
      });
      setFormData({ itemId: '', quantity: '', price: '' });
      navigate({ to: '/items' });
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Failed to record sale');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Record Sale</h1>
        <p className="text-muted-foreground mt-1">Record a sale transaction and update stock levels</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Sale Details
          </CardTitle>
          <CardDescription>
            Enter the sale information. Stock will be automatically reduced.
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
                        {item.name} (Stock: {item.stock.toString()} {item.unit})
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity Sold *</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                step="1"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                placeholder="e.g., 5"
              />
              <p className="text-sm text-muted-foreground">
                Enter the number of units sold
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Sale Price *</Label>
              <Input
                id="price"
                type="number"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="e.g., 29.99"
              />
              <p className="text-sm text-muted-foreground">
                Total sale price for this transaction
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
                disabled={recordSaleMutation.isPending || items.length === 0}
                className="flex-1"
              >
                {recordSaleMutation.isPending ? 'Recording...' : 'Record Sale'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}


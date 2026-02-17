import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Item, Sale, StockAdjustment } from '../backend';

export function useGetItems() {
  const { actor, isFetching } = useActor();

  return useQuery<Item[]>({
    queryKey: ['items'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetSales() {
  const { actor, isFetching } = useActor();

  return useQuery<Sale[]>({
    queryKey: ['sales'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSales();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAdjustments() {
  const { actor, isFetching } = useActor();

  return useQuery<StockAdjustment[]>({
    queryKey: ['adjustments'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAdjustments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { name: string; sku: string | null; unit: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addItem(data.name, data.sku, data.unit);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });
}

export function useUpdateItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { itemId: string; name: string; sku: string | null; unit: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateItem(data.itemId, data.name, data.sku, data.unit);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });
}

export function useDeleteItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (itemId: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.deleteItem(itemId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });
}

export function useRecordSale() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { itemId: string; quantity: bigint; price: number }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.recordSale(data.itemId, data.quantity, data.price);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      queryClient.invalidateQueries({ queryKey: ['sales'] });
    },
  });
}

export function useRecordStockAdjustment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { itemId: string; quantityChange: bigint; reason: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.recordStockAdjustment(data.itemId, data.quantityChange, data.reason);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      queryClient.invalidateQueries({ queryKey: ['adjustments'] });
    },
  });
}


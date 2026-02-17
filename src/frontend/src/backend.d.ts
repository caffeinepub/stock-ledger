import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface StockAdjustment {
    itemId: string;
    quantityChange: bigint;
    timestamp: Time;
    reason: string;
}
export interface Sale {
    itemId: string;
    timestamp: Time;
    quantity: bigint;
    price: number;
}
export type Time = bigint;
export interface Item {
    id: string;
    sku?: string;
    name: string;
    unit: string;
    stock: bigint;
}
export interface backendInterface {
    addItem(name: string, sku: string | null, unit: string): Promise<string>;
    deleteItem(itemId: string): Promise<void>;
    getAdjustments(): Promise<Array<StockAdjustment>>;
    getItems(): Promise<Array<Item>>;
    getSales(): Promise<Array<Sale>>;
    recordSale(itemId: string, quantity: bigint, price: number): Promise<void>;
    recordStockAdjustment(itemId: string, quantityChange: bigint, reason: string): Promise<void>;
    updateItem(itemId: string, name: string, sku: string | null, unit: string): Promise<void>;
}

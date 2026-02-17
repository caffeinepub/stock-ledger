import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

actor {
  type Item = {
    id : Text;
    name : Text;
    sku : ?Text;
    unit : Text;
    stock : Int;
  };

  type Sale = {
    itemId : Text;
    quantity : Int;
    price : Float;
    timestamp : Time.Time;
  };

  type StockAdjustment = {
    itemId : Text;
    quantityChange : Int;
    reason : Text;
    timestamp : Time.Time;
  };

  type ShopData = {
    items : Map.Map<Text, Item>;
    sales : List.List<Sale>;
    adjustments : List.List<StockAdjustment>;
  };

  let shops = Map.empty<Principal, ShopData>();

  func getOrCreateShopData(caller : Principal) : ShopData {
    switch (shops.get(caller)) {
      case (?data) { data };
      case (null) {
        let newShop : ShopData = {
          items = Map.empty<Text, Item>();
          sales = List.empty<Sale>();
          adjustments = List.empty<StockAdjustment>();
        };
        shops.add(caller, newShop);
        newShop;
      };
    };
  };

  public shared ({ caller }) func addItem(name : Text, sku : ?Text, unit : Text) : async Text {
    let shopData = getOrCreateShopData(caller);
    let itemId = name; // Use name directly as ID
    let item : Item = {
      id = itemId;
      name;
      sku;
      unit;
      stock = 0;
    };
    shopData.items.add(item.id, item);
    item.id;
  };

  public shared ({ caller }) func updateItem(itemId : Text, name : Text, sku : ?Text, unit : Text) : async () {
    let shopData = getOrCreateShopData(caller);
    switch (shopData.items.get(itemId)) {
      case (?existing) {
        let updatedItem : Item = {
          id = itemId;
          name;
          sku;
          unit;
          stock = existing.stock;
        };
        shopData.items.add(itemId, updatedItem);
      };
      case (null) {};
    };
  };

  public shared ({ caller }) func deleteItem(itemId : Text) : async () {
    let shopData = getOrCreateShopData(caller);
    shopData.items.remove(itemId);
  };

  public shared ({ caller }) func recordSale(itemId : Text, quantity : Int, price : Float) : async () {
    let shopData = getOrCreateShopData(caller);
    let sale : Sale = {
      itemId;
      quantity;
      price;
      timestamp = Time.now();
    };
    shopData.sales.add(sale);

    // Update item stock
    switch (shopData.items.get(itemId)) {
      case (?item) {
        let updatedItem : Item = {
          id = itemId;
          name = item.name;
          sku = item.sku;
          unit = item.unit;
          stock = item.stock - quantity;
        };
        shopData.items.add(itemId, updatedItem);
      };
      case (null) {};
    };
  };

  public shared ({ caller }) func recordStockAdjustment(itemId : Text, quantityChange : Int, reason : Text) : async () {
    let shopData = getOrCreateShopData(caller);
    let adjustment : StockAdjustment = {
      itemId;
      quantityChange;
      reason;
      timestamp = Time.now();
    };
    shopData.adjustments.add(adjustment);

    // Update item stock
    switch (shopData.items.get(itemId)) {
      case (?item) {
        let updatedItem : Item = {
          id = itemId;
          name = item.name;
          sku = item.sku;
          unit = item.unit;
          stock = item.stock + quantityChange;
        };
        shopData.items.add(itemId, updatedItem);
      };
      case (null) {};
    };
  };

  public query ({ caller }) func getItems() : async [Item] {
    let shopData = getOrCreateShopData(caller);
    shopData.items.values().toArray();
  };

  public query ({ caller }) func getSales() : async [Sale] {
    let shopData = getOrCreateShopData(caller);
    shopData.sales.toArray();
  };

  public query ({ caller }) func getAdjustments() : async [StockAdjustment] {
    let shopData = getOrCreateShopData(caller);
    shopData.adjustments.toArray();
  };
};

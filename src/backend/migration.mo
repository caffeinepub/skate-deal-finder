import Array "mo:core/Array";

module {
  type OldActor = { products : [Product] };

  type Product = {
    name : Text;
    category : { #clothes; #trucks; #wheels; #decks };
    originalPrice : Nat;
    discountedPrice : Nat;
    discountPercentage : Nat;
    description : Text;
    imageUrl : Text;
  };

  public func run(_old : OldActor) : {} {
    {};
  };
};

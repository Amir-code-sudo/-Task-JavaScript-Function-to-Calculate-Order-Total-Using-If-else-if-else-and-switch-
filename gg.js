let product = "phone";
let quantity = 27;
let customerType = "vip";

let price;

// Determine price based on product
switch (product.toLowerCase()) {
  case "laptop":
    price = 15000;
    break;
  case "phone":
    price = 8000;
    break;
  case "tablet":
    price = 5000;
    break;
  default:
    console.log(" Invalid product");
    price = null;
}

if (price === null) {
  // stop execution if product invalid
} else {
  let total = price * quantity;
  let discount = 0;

  // Determine discount based on customer type
  if (customerType.toLowerCase() === "vip") {
    discount = total * 0.10;
  } else if (customerType.toLowerCase() === "employee") {
    discount = total * 0.20;
  } else if (customerType.toLowerCase() === "regular") {
    discount = 0;
  } else {
    console.log(" Invalid customer type");
    discount = null;
  }

  if (discount !== null) {
    let finalTotal = total - discount;
    let bonus = quantity >= 3 ? " Congrats! You got a free accessory." : "";

    console.log(`
 Order Summary
-------------------------
Product: ${product}
Quantity: ${quantity}
Customer Type: ${customerType}

Unit Price: ${price.toLocaleString()} EGP
Total Before Discount: ${total.toLocaleString()} EGP
Discount: ${discount.toLocaleString()} EGP
Final Total: ${finalTotal.toLocaleString()} EGP

${bonus}
`);
  }
}

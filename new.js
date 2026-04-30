var product = [];
document.getElementById("products").style.backgroundColor="aqua"
function dis(productNumber) {
    var x = document.getElementById("name").value
    var z = document.getElementById("p1").value;
    var y = document.getElementById("d1").value;

    var dis1 = z - (z * (y / 100))
    document.getElementById('dis1').innerHTML = "Total Price: $" + dis1


    /
    product.push({ "name": x, "price": dis1 })
    console.log(product)

    var prod = document.getElementById("prod")
    let p = document.createElement("span")

    p.innerHTML = x
    prod.append(p)
    prod.append(document.createElement("span").innerHTML = ":")
    let w = document.createElement("span")
    w.innerHTML = dis1 
    prod.append(w)
    prod.append(document.createElement("br"))


    document.getElementById("name").value = ""
    document.getElementById("p1").value = "";

    document.getElementById("d1").value = "";


}

function fun(){
    var pro = document.getElementById("products")

    for (i of product) {
        var prod = document.createElement("tr")
        let p = document.createElement("td")
        console.log(i)
        p.innerHTML = i["name"]
        prod.append(p)
        let w = document.createElement("td")
        w.innerHTML = i["price"]
        prod.append(w)
        pro.append(prod)
        w.classList.add("product_class")
    }
    var total = 0;


    var products = document.getElementsByClassName("product_class");


    for (var i = 0; i < products.length; i++) {

        var price = parseFloat(products[i].innerHTML);
        total += price;
    }
    document.getElementById('total').innerHTML="Total Price: $" + total
  document.getElementById('total').style.backgroundColor="aquamarine"




}var product = [];
document.getElementById("products").style.backgroundColor="aqua"
function dis(productNumber) {
    var x = document.getElementById("name").value
    var z = document.getElementById("p1").value;
    var y = document.getElementById("d1").value;

    var dis1 = z - (z * (y / 100))
    document.getElementById('dis1').innerHTML = "Total Price: $" + dis1


    /
    product.push({ "name": x, "price": dis1 })
    console.log(product)

    var prod = document.getElementById("prod")
    let p = document.createElement("span")

    p.innerHTML = x
    prod.append(p)
    prod.append(document.createElement("span").innerHTML = ":")
    let w = document.createElement("span")
    w.innerHTML = dis1 
    prod.append(w)
    prod.append(document.createElement("br"))


    document.getElementById("name").value = ""
    document.getElementById("p1").value = "";

    document.getElementById("d1").value = "";


}

function fun(){
    var pro = document.getElementById("products")

    for (i of product) {
        var prod = document.createElement("tr")
        let p = document.createElement("td")
        console.log(i)
        p.innerHTML = i["name"]
        prod.append(p)
        let w = document.createElement("td")
        w.innerHTML = i["price"]
        prod.append(w)
        pro.append(prod)
        w.classList.add("product_class")
    }
    var total = 0;


    var products = document.getElementsByClassName("product_class");


    for (var i = 0; i < products.length; i++) {

        var price = parseFloat(products[i].innerHTML);
        total += price;
    }
    document.getElementById('total').innerHTML="Total Price: $" + total
  document.getElementById('total').style.backgroundColor="aquamarine"

}
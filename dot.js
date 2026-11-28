function searchProducts(){
    let search =document
       .getElementById("search")
       .value.toLowerCase();

    let category = document
        .getElementById("category")
        .value;
    let card = document
        .querySelectorAll(".card");
        
       cards.forEach(function(card) {
        let text = card.innerText.toLowerCase();
        let type = card.dataset.category;

        let matchesSearch = text.includes(search);
        let matchesCategory=
            category === "all" || category === type;

        card.style.display =
            matchesSearch && matchesCategory
                 ? "block"
                 : "none"    
       });
}

     function contactSeller(product)
       { alert("Wahisemo: " + product + ".Hamagara nyir'ikintu.");
}
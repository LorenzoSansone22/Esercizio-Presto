let cardsWrapper = document.querySelector("#cardsWrapper");
let radiosWrapper = document.querySelector("#radiosWrapper");
let inputPrice = document.querySelector("#inputPrice");
let priceValue = document.querySelector("#priceValue");

fetch("./Annunci.json")
    .then((response) => response.json())
    .then((data) => {
        
        function createCards(array) {
            cardsWrapper.innerHTML = "";
            array.forEach((article) => {
                let badgeClass = article.type === "sell" ? "badge-sell" : "badge-search";
                let badgeText = article.type === "sell" ? "Vendita" : "Ricerca";

                let col = document.createElement("div");
                col.classList.add("col-12", "col-md-6", "col-lg-4", "mb-4");
                col.innerHTML = `
                    <div class="card card-product shadow-sm h-100">
                        <img src="${article.image}" class="card-img-top" alt="${article.name}">
                        <div class="card-body d-flex flex-column">
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <span class="badge ${badgeClass}">${badgeText}</span>
                                <small class="text-muted">${article.category}</small>
                            </div>
                            <h5 class="card-title fw-bold">${article.name}</h5>
                            <p class="price-text mt-auto mb-3">€ ${article.price}</p>
                            <a href="#" class="btn-detail">Dettagli</a>
                        </div>
                    </div>
                `;
                cardsWrapper.appendChild(col);
            });
        }

        function setCategories() {
            let categories = data.map((article) => article.category);
            let uniqueCategories = Array.from(new Set(categories));

            uniqueCategories.forEach((category) => {
                let div = document.createElement("div");
                div.classList.add("form-check", "mb-2");
                div.innerHTML = `
                    <input class="form-check-input" type="radio" name="radioDefault" id="${category}">
                    <label class="form-check-label" for="${category}">${category}</label>
                `;
                radiosWrapper.appendChild(div);
            });
        }

        function setPriceInput() {
            let prices = data.map((article) => Number(article.price));
            let maxPrice = Math.ceil(Math.max(...prices));
            
            inputPrice.max = maxPrice;
            inputPrice.value = maxPrice;
            priceValue.innerHTML = maxPrice;
        }

        function globalFilter() {
            let radioBtns = document.querySelectorAll(".form-check-input");
            let checkedRadio = Array.from(radioBtns).find((el) => el.checked);
            let category = checkedRadio.id;

            let filteredByCategory = data.filter((article) => {
                return category === "All" || article.category === category;
            });

            let limitPrice = Number(inputPrice.value);
            priceValue.innerHTML = limitPrice;

            let finalFiltered = filteredByCategory.filter((article) => {
                return Number(article.price) <= limitPrice;
            });

            createCards(finalFiltered);
        }

        setCategories();
        setPriceInput();
        createCards(data);

        radiosWrapper.addEventListener("input", () => {
            globalFilter();
        });

        inputPrice.addEventListener("input", () => {
            globalFilter();
        });

    });
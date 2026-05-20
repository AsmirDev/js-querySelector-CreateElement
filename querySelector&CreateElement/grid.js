let cars = [
    {
        name: "Porsche 911",
        price: 55911,
        manufacture: 1964,
        image: "https://images.pexels.com/photos/1082655/pexels-photo-1082655.jpeg"
    },
    {
        name: "Ford Mustang",
        price: 69990,
        manufacture: 1964,
        image: "https://images.pexels.com/photos/15359749/pexels-photo-15359749.jpeg"
    },
    {
        name: "Renault Megane",
        price: 7990,
        manufacture: 2015,
        image: "https://images.pexels.com/photos/20286882/pexels-photo-20286882.jpeg"
    },
    {
        name: "Jaguar XJ 4.0 Sport reg",
        price: 10500,
        manufacture: 1986,
        image: "https://images.pexels.com/photos/17431297/pexels-photo-17431297.jpeg"
    },
    {
        name: "Jaguar XF R-Sport 2,0 D",
        price: 12490,
        manufacture: 2024,
        image: "https://images.pexels.com/photos/7744375/pexels-photo-7744375.jpeg"
    },
    {
        name: "Fiat 500 1.2 SPORT",
        price: 9790,
        manufacture: 2007,
        image: "https://images.pexels.com/photos/7459482/pexels-photo-7459482.jpeg"
    },
    {
        name: "Jaguar XE 2.0D 180PS R-Sport AUT PANO AKT TEMPO GRET SED",
        price: 11990,
        manufacture: 2015.,
        image: "https://images.pexels.com/photos/7744375/pexels-photo-7744375.jpeg"
    },
    {
        name: "Renault Megane dCi",
        price: 15700,
        manufacture: 2015,
        image: "https://images.pexels.com/photos/32462526/pexels-photo-32462526.jpeg"
    },
    {
        name: "Alfa Romeo Tonale 1.3 T MultiAir AWD Aut. 280 KS",
        price: 38500,
        manufacture: 2026,
        image: "https://images.pexels.com/photos/36856879/pexels-photo-36856879.jpeg"
    },
    {
        name: "Peugeot 5008 5008 1,5 BlueHDI 130 Allure Business Aut.",
        price: 31900,
        manufacture: 2024,
        image: "https://images.pexels.com/photos/29036735/pexels-photo-29036735.jpeg"
    }

];

// Bolji nacin
for (let car of cars) {
    let div = document.createElement("div");
    let image = document.createElement("img");
    image.src = car.image;

    let paragraf = document.createElement("p");
    paragraf.textContent = car.name;
    document.body.appendChild(paragraf).innerHTML += "<br>Price ";

    let span = document.createElement("span");
    span.textContent = car.price
    document.body.appendChild(span).innerHTML += "€";

    paragraf.appendChild(span); // Dodavanje na kraju jos jedan HTML element

    let manufacture = document.createElement("span");
    manufacture.textContent = car.manufacture;

    document.body.appendChild(manufacture).innerHTML += ". God.";

    if(car.manufacture >= 2024) {
        document.body.appendChild(manufacture).innerHTML += " Novo.";
    }

    div.appendChild(image);
    div.appendChild(paragraf);
    div.appendChild(manufacture);

    document.querySelector("#main").appendChild(div);

    console.log(div);

}


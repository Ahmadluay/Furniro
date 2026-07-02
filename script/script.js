async function getProductData(url) {
    let response = await fetch(url)
    let data = await response.json();
    showAllProduct(data , 8);
}
getProductData("https://fakestoreapi.com/products")

function showAllProduct(data , count) {
    const containerData = document.querySelector('#productAllContainer');
    console.log(data);
    for (const element of data.slice(0,8)) {
        
        containerData.innerHTML += 
        `
    <div class="col">
                        <div class="productCard overflow-hidden position-relative">
                            <div class="front">
                            <div class="imgProd"><img class="w-100" src="${element.image}" alt="img..."></div>
                            <div class="contantCard p-3">
                                <h3 class="titleCard text-start">${element.title}</h3>
                                <div class="description text-muted">${element.description.slice(0,50)}</div>
                                <div class="price fw-bold">${element.price}</div>
                            </div>
                        </div><!--/font-->
                        <div class="back position-absolute d-flex justify-content-center align-items-center">
                            <button onclick="addCard('${element.image}' , '${element.title}' , '${element.price}')">Add to card</button>
                            <div class="backIconContent">
                                <a href="#" class="tagPara">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>share-variant</title><path d="M18,16.08C17.24,16.08 16.56,16.38 16.04,16.85L8.91,12.7C8.96,12.47 9,12.24 9,12C9,11.76 8.96,11.53 8.91,11.3L15.96,7.19C16.5,7.69 17.21,8 18,8A3,3 0 0,0 21,5A3,3 0 0,0 18,2A3,3 0 0,0 15,5C15,5.24 15.04,5.47 15.09,5.7L8.04,9.81C7.5,9.31 6.79,9 6,9A3,3 0 0,0 3,12A3,3 0 0,0 6,15C6.79,15 7.5,14.69 8.04,14.19L15.16,18.34C15.11,18.55 15.08,18.77 15.08,19C15.08,20.61 16.39,21.91 18,21.91C19.61,21.91 20.92,20.61 20.92,19A2.92,2.92 0 0,0 18,16.08Z" /></svg>
                                    <p>Share</p>
                                </a>

                                <a href="#" class="tagPara">
                                    <i class="fa-solid fa-arrow-right-arrow-left"></i>
                                    <p>Compare</p>
                                </a>

                                <a href="#" class="tagPara">
                                    <i class="fa-regular fa-heart"></i>
                                    <p>Like</p>
                                </a>
                            </div><!--/backIconContent-->
                        </div><!--/back-->
                        </div>
                    </div><!--col-->
    `
}
}

const productList = JSON.parse(localStorage.getItem("productAll")) || []
function addCard(img , name , price) {
    productList.push({imgSrc : img , name : name , price : price})
    localStorage.setItem("productAll" , JSON.stringify(productList))
    showCard(productList)
}

function showCard (arr) {
    let content = '';
    const cardList = document.querySelector("#offcanvasWithBothOptions .offcanvas-body");
    arr.forEach(product => {
        content += `
        <div class="row mb-2 align-items-center border-bottom">
            <div class="col-2">
                <img class="img-fluid img-thumbnail" src="${product.imgSrc}" alt="img...">
            </div>
            <div class="col-8">
                <h6 class='title'>${product.name}.</h6>
            </div>
            <div class="col-2">
                <h6 class='price'>${product.price}$</h6>
            </div>
        </div>
        `
    });
    cardList.innerHTML = content

}

showCard(productList)

var swiper = new Swiper(".mySwiper", {
        slidesPerView: "auto",
        spaceBetween: 30,
        pagination: {
        el: ".swiper-pagination",
        clickable: true,
        },
        loop: true,
    });

// const swiper = new Swiper('.swiper', {
//   // Optional parameters
//   loop: true,

//   // If we need pagination
//   pagination: {
//     el: '.swiper-pagination',
//   },

//   // Navigation arrows
//   navigation: {
//     nextEl: '.swiper-button-next',
//     prevEl: '.swiper-button-prev',
//   },

//   // And if we need scrollbar
//   scrollbar: {
//     el: '.swiper-scrollbar',
//   },
// });


    


let card = document.getElementById("card")
let show = document.getElementById("show")
let dis_more = document.getElementById("dis_more")
let search = document.getElementById("search")
let show_fav = document.getElementById("show_fav")
let btn_fav = document.getElementById("btn_fav")
let no_elmint = document.getElementById("no_elmint")
let notf_fav = document.getElementById("notf_fav")
let are_added = document.getElementById("are_added")
let del_fav = document.getElementById("del_fav")
let btn_carty = document.getElementById("btn_carty")
let show_cart = document.getElementById("show_cart")
let con = document.getElementById("con")
let show_info_pr = document.getElementById("show_info_pr")
let log_in = document.getElementById("log_in")
let btn_log = document.getElementById("btn_log")
let catogare = document.getElementById("catogare")
let header = document.getElementById("header")
let login_up = document.getElementById("login_up")
let form_log = document.getElementById("form_log")
let sp_log = document.getElementById("sp_log")
let create_up = document.getElementById("create_up")
let con_pas = document.getElementById("con_pas")
let first_name = document.getElementById("first_name")
let last_name = document.getElementById("last_name")
let tel_phone = document.getElementById("tel_phone")
let you_age = document.getElementById("you_age")
let nav = document.getElementById("nav")


let limit = 30;
let skip = 0 ;
let currentCategory ="";

let type_delete;

dis_more.addEventListener("click",function(){
    
    skip += limit;
    
    async function more() {
        try{
            if(currentCategory===""){
                url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
            }else{
                url = `https://dummyjson.com/products/category/${currentCategory}?limit=${limit}&skip=${skip}`
            }
            const more = await fetch(url)
            if(!more.ok){
                throw Error(`no more producets${more.status}`)
            }
            const more_js = await more.json()

            for(let i =0;i<more_js.products.length;i++){
            
            let id =(more_js.products[i].id)
            let title =(more_js.products[i].title)
            let discountPercentage =(more_js.products[i].discountPercentage)
            let price =(more_js.products[i].price)
            let rating =(more_js.products[i].rating)
            let thumbnail =(more_js.products[i].thumbnail)
           

            show.innerHTML+=`

            <div id="card">
            <div id="na_icon">
                <i onclick="add_fav(this)" det_id="${id}" id="heart" class="fa-sharp fa-solid fa-heart"></i>
                <i det_id="${id}" id="info" class="fa-solid fa-circle-info"></i>
            </div>
            
            <img src="${thumbnail}">
            <p>${title}</p>
            <p>5/${rating}
                <i class="fas fa-star"></i>
            </p>
            <span>
                <p>$ ${price}</p>
                <p>${discountPercentage} %</p>
            </span>
            <div>
            <span onclick="add_cart(this)" id="add" add_id="${id}">
                <i class="fa-sharp fa-solid fa-cart-shopping"></i>
                <p>Add to cart </p>
            </span>
            </div>
            </div>
                
            `
    }


        }catch(error){
            console.log(error)

        }

        
    }

    
    
    
    more()

    
})

async function products() {
    try{
        const url=`https://dummyjson.com/products?limit=${limit}&skip=${skip}`
        const prod = await fetch(url)

        if(!prod.ok){
            throw Error(`no prodacts ${prod.status}`)
        }
        const prod_js =await prod.json()
        for(let i =0;i<prod_js.products.length;i++){
            
            let id =(prod_js.products[i].id)
            let title =(prod_js.products[i].title)
            let discountPercentage =(prod_js.products[i].discountPercentage)
            let price =(prod_js.products[i].price)
            let rating =(prod_js.products[i].rating)
            let thumbnail =(prod_js.products[i].thumbnail)
        
            show.innerHTML+=`

            <div id="card">
            <div id="na_icon">
                <i onclick="add_fav(this)" det_id="${id}" id="heart" class="fa-sharp fa-solid fa-heart"></i>
                <i onclick="show_info(this)"  det_id="${id}" id="info" class="fa-solid fa-circle-info"></i>
            </div>
            
            <img src="${thumbnail}">
            <p>${title}</p>
            <p>5/${rating}
                <i class="fas fa-star"></i>
            </p>
            <span>
                <p>$ ${price}</p>
                <p>${discountPercentage} %</p>
            </span>
            <div>
            <span onclick="add_cart(this)" id="add" add_id="${id}" >
                <i class="fa-sharp fa-solid fa-cart-shopping"></i>
                <p>Add to cart </p>
            </span>
            </div>
            </div>
                
            `
        }
        


    }catch(error){
        console.log(error)

    }  
}

products()

async function catogarey(th) {
    skip = 0
    try{

        if(th.getAttribute("value")===""){
            url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
        }else{
            url = `https://dummyjson.com/products/category/${th.getAttribute("value")}?limit=${limit}&skip=${skip}`
        }
        currentCategory = th.getAttribute("value")

        const cato= await fetch(url)
        if(!cato.ok){
            throw Error(`this catogarey is not avail${cato.status}`)
        }

        const cato_js = await cato.json()
        show.innerHTML=""
        for(let i =0;i<cato_js.products.length;i++){
            
            let id =(cato_js.products[i].id)
            let title =(cato_js.products[i].title)
            let discountPercentage =(cato_js.products[i].discountPercentage)
            let price =(cato_js.products[i].price)
            let rating =(cato_js.products[i].rating)
            let thumbnail =(cato_js.products[i].thumbnail)

            show.innerHTML+=`

            <div id="card">
            <div id="na_icon">
                <i onclick="add_fav(this)" det_id="${id}" id="heart" class="fa-sharp fa-solid fa-heart"></i>
                <i onclick="show_info(this)"  det_id="${id}" id="info" class="fa-solid fa-circle-info"></i>
            </div>
            
            <img src="${thumbnail}">
            <p>${title}</p>
            <p>5/${rating}
                <i class="fas fa-star"></i>
            </p>
            <span>
                <p>$ ${price}</p>
                <p>${discountPercentage} %</p>
            </span>
            <div>
            <span id="add" add_id="${id}" onclick="add_cart(this)">
                <i class="fa-sharp fa-solid fa-cart-shopping"></i>
                <p>Add to cart </p>
            </span>
            </div>
            </div>
                
            `
           

        }
    }catch(error){
        console.log(error)


    }
    
}

async function to_search(){
    try{
        const url = `https://dummyjson.com/products/search?q=${search.value}`
        const sear = await fetch(url)
        if(!sear.ok){
            throw Error(`no data found ${sear.status}`)
        }
        const sear_js = await sear.json()
        show.innerHTML=""
        for(let i =0;i<sear_js.products.length;i++){
            
            let id =(sear_js.products[i].id)
            let title =(sear_js.products[i].title)
            let discountPercentage =(sear_js.products[i].discountPercentage)
            let price =(sear_js.products[i].price)
            let rating =(sear_js.products[i].rating)
            let thumbnail =(sear_js.products[i].thumbnail)

            show.innerHTML+=`

            <div id="card">
            <div id="na_icon">
                <i onclick="add_fav(this)" det_id="${id}" id="heart" class="fa-sharp fa-solid fa-heart"></i>
                <i onclick="show_info(this)"   det_id="${id}" id="info" class="fa-solid fa-circle-info"></i>
            </div>
            
            <img src="${thumbnail}">
            <p>${title}</p>
            <p>5/${rating}
                <i class="fas fa-star"></i>
            </p>
            <span>
                <p>$ ${price}</p>
                <p>${discountPercentage} %</p>
            </span>
            <div>
            <span id="add" add_id="${id}" onclick="add_cart(this)">
                <i class="fa-sharp fa-solid fa-cart-shopping"></i>
                <p>Add to cart </p>
            </span>
            </div>
            </div>
                
            `

        }

    }catch(error){
        console.log(error)


    }


}

btn_fav.addEventListener("click",function(){
    btn_fav.style.color="gold"
    btn_log.style.color="white"
    btn_carty.style.color="white"
    btn_home.style.color="white"
    show.style.display="none"
    show_cart.style.display="none"
    show_fav.style.display="flex"
    log_in.style.display="none"
    catogare.style.display=""
    type_delete="fav"
    search.style.display=""
    header.style.display=""
    
    
})

btn_home.addEventListener("click",function(){
    btn_fav.style.color="white"
    btn_log.style.color="white"
    btn_carty.style.color="white"
    btn_home.style.color="gold"
    show.style.display=""
    show_cart.style.display="none"
    log_in.style.display="none"
    show_fav.style.display="none"
    catogare.style.display=""
    search.style.display=""
    header.style.display=""
   
})

btn_carty.addEventListener("click",function(){
    btn_fav.style.color="white"
    btn_log.style.color="white"
    btn_home.style.color="white"
    btn_carty.style.color="gold"
    show.style.display="none"
    show_fav.style.display="none"
    log_in.style.display="none"
    show_cart.style.display="flex"
    search.style.display=""
    catogare.style.display=""
    header.style.display=""
    type_delete="cart"
    

})
btn_log.addEventListener("click",function(){
    btn_fav.style.color="white"
    btn_home.style.color="white"
    btn_carty.style.color="white"
    btn_log.style.color="gold"
    create_up.style.background="green"
    show.style.display="none"
    show_fav.style.display="none"
    show_cart.style.display="none"
    search.style.display="none"
    log_in.style.display="block"
    search.style.display="none"
    catogare.style.display="none"
    header.style.display="none"


    type_delete="cart"
    

})

let fav_list =JSON.parse(localStorage.getItem("fav_list"))||[]

function add_fav(th){
    let elme_fav=th.getAttribute("det_id")
    if(!fav_list.includes(elme_fav)){
        fav_list.push(elme_fav)
        notf_fav.style.display="block"
            setTimeout(function(){
            notf_fav.style.display="none"
        },2000)
    }else{
        are_added.style.display="block"
            setTimeout(function(){
            are_added.style.display="none"
        },2000)

    }
    
    localStorage.setItem("fav_list",JSON.stringify(fav_list))
}

async function get_pro() {
        show_fav.innerHTML=""
        fav_list = JSON.parse(localStorage.getItem("fav_list")) || []

        if(fav_list.length<1){
            show_fav.innerHTML=`
                <div id="no_elmint">
                    <h1>No Elment was added to Favorites list yet</h1>
                </div>`
            return
        }
        try{
            fav_list =JSON.parse(localStorage.getItem("fav_list"))
            for(let i =0;i<fav_list.length;i++){
                const url = `https://dummyjson.com/products/${fav_list[i]}`
                const fav_el =await fetch(url)
                if(!fav_el.ok){
                    throw Error(`no element fav her ${fav_el.status}`)
                }
                const fav_js =await fav_el.json()
               
               
                    
                    let id =(fav_js.id)
                    let title =(fav_js.title)
                    let discountPercentage =(fav_js.discountPercentage)
                    let price =(fav_js.price)
                    let rating =(fav_js.rating)
                    let thumbnail =(fav_js.thumbnail)

                    show_fav.innerHTML+=`

                    <div id="card_fav">
                    <div id="na_icon">
                        <i onclick="show_info(this)"   det_id="${id}" id="info" class="fa-solid fa-circle-info"></i>
                    </div>
                    
                    <img src="${thumbnail}">
                    <p>${title}</p>
                    <p>5/${rating}
                        <i class="fas fa-star"></i>
                    </p>
                    <span>
                        <p>$ ${price}</p>
                        <p>${discountPercentage} %</p>
                    </span>
                    <div>
                    <span det_id="${id}" id="delet" onclick="delet_data(this)">
                        <i id="btn_del"  class="fa-solid fa-trash"></i>
                        <p>Delet </p>
                    </span>
                    <span id="btn_buy" det_id="${id}" onclick="buy_pro(this)">
                       <i id="i_buy"  class="fa-solid fa-money-bill"></i>
                        <p>Buy Now </p>
                    </span>
                    </div>
                    </div>
                        
                    `  
            }
            
        }catch(error){
        console.log(error)

        }
        
}

let id_to_delete = null

function delet_data(th){
    id_to_delete = th.getAttribute("det_id")
    del_fav.style.display = "block"
}

function are_delet(){
    if(type_delete === "fav"){
        fav_list = fav_list.filter(item => item !== id_to_delete)
        localStorage.setItem("fav_list", JSON.stringify(fav_list))
        del_fav.style.display = "none"
        id_to_delete = null
        get_pro()

    }else{
        cart_list = cart_list.filter(item => item !== id_to_delete)
        localStorage.setItem("cart_list", JSON.stringify(cart_list))
        del_fav.style.display = "none"
        id_to_delete = null
        get_pro_cart()
        
    }
    
}

function cancel_delet(){
    del_fav.style.display = "none"
    id_to_delete = null
}    

async function show_info(th){
    let elem_info= th.getAttribute("det_id")||1
    try{
        const url =`https://dummyjson.com/products/${elem_info}`
        const info_de = await  fetch (url)
        if(!info_de.ok){
            throw Error(`no id found ${info_de.status}`)
        }
        const info_js = await info_de.json()
        let id =(info_js.id)
        let title =(info_js.title)
        let description=(info_js.description)
        let availabilityStatus =(info_js.availabilityStatus)
        let brand =(info_js.brand)
        let category =(info_js.category)
        let discountPercentage =(info_js.discountPercentage)
        let minimumOrderQuantity =(info_js.minimumOrderQuantity)
        let price =(info_js.price)
        let rating =(info_js.rating)
        let thumbnail =(info_js.thumbnail)
        let stock =(info_js.stock)
        let tags =(info_js.tags)
        let shippingInformation =(info_js.shippingInformation)
        let warrantyInformation =(info_js.warrantyInformation)
        let returnPolicy =(info_js.returnPolicy)


        show_info_pr.innerHTML=`

        <div id="show_details">

        <a href="#">
            <i class="fa-solid fa-cart-shopping"></i>
            <p>product details</p>
        </a>
        <i id="cancel" class="fa-solid fa-x" onclick="can_det()"></i>
        
        
    </div>


    <div id="con">
        <div id="con">

            <div>
                <img src=${thumbnail} alt="">
                <h3>Product Information</h3>

                <div>
                    <p>${title}</p>
                    <h1>$${price}</h1>
                    <p><span>In Stock </span>  Stock:${stock}</p>
                    <p>Rating: ${rating}/ 5</p>
                </div>
                
                <ul>
                    <li>Brand: ${brand}</li>
                    <li>Category: ${category}</li>
                    <li>Discount: ${discountPercentage}</li>
                    <li>Minimum Order: ${minimumOrderQuantity}</li>
                    <li>Availability: ${availabilityStatus}</li>
                </ul>

                <div>
                <h3>Description</h3>
                <p>${description}</p>
                <h3>Additional Information</h3>
                <ul>
                    <li>Shipping: Free shipping, delivered within${shippingInformation}business days.</li>
                    <li>Warranty: ${warrantyInformation} Years</li>
                    <li>Return Policy: ${returnPolicy} Days Return</li>
                    <li>- Tags: ${tags}</li>

                </ul>
            </div>
            
        </div>
        
    </div>

           
        
    </div>





        
        `
        show_info_pr.style.display="block"
        show.style.display="none"
        nav.style.display="none"
        


    }catch(error){
        console.log(error)

    }
} 

function can_det(){
    let cancel =document.getElementById("cancel")
    show_info_pr.style.display="none"
    show.style.display=""
    nav.style.display=""
    
}

let cart_list =JSON.parse(localStorage.getItem("cart_list"))||[]

function add_cart(th){
    let cart_id = th.getAttribute("add_id")
    if(!cart_list.includes(cart_id)){
        cart_list.push(cart_id)
        notf_fav.style.display="block"
            setTimeout(function(){
            notf_fav.style.display="none"
        },2000)
    }else{
        are_added.style.display="block"
            setTimeout(function(){
            are_added.style.display="none"
        },2000)
        

    }
    
    localStorage.setItem("cart_list",JSON.stringify(cart_list))
}

async function get_pro_cart() {
        show_cart.innerHTML=""
        cart_list = JSON.parse(localStorage.getItem("cart_list")) || []

        if(cart_list.length<1){
            show_cart.innerHTML=`
                <div id="no_elmint">
                    <h1>No Elment was added to Cart list yet</h1>
                </div>`
            return
        }
        try{
            cart_list =JSON.parse(localStorage.getItem("cart_list"))
            for(let i =0;i<cart_list.length;i++){
                const url = `https://dummyjson.com/products/${cart_list[i]}`


                console.log("Cart ID:", cart_list[i]);
                console.log("API URL:", url);


                const fav_el =await fetch(url)
                if(!fav_el.ok){
                    throw Error(`no element fav her ${fav_el.status}`)
                }
                const fav_js =await fav_el.json()
               
               
                    
                    let id =(fav_js.id)
                    let title =(fav_js.title)
                    let discountPercentage =(fav_js.discountPercentage)
                    let price =(fav_js.price)
                    let rating =(fav_js.rating)
                    let thumbnail =(fav_js.thumbnail)

                    show_cart.innerHTML+=`

                    <div id="card_fav">
                    <div id="na_icon">
                        <i onclick="show_info(this)"   det_id="${id}" id="info" class="fa-solid fa-circle-info"></i>
                    </div>
                    
                    <img src="${thumbnail}">
                    <p>${title}</p>
                    <p>5/${rating}
                        <i class="fas fa-star"></i>
                    </p>
                    <span>
                        <p>$ ${price}</p>
                        <p>${discountPercentage} %</p>
                    </span>
                    <div>
                    <span det_id="${id}" id="delet" onclick="delet_data(this)">
                        <i id="btn_del"  class="fa-solid fa-trash"></i>
                        <p>Delet </p>
                    </span>
                    <span id="btn_buy"  det_id="${id}"    onclick="buy_pro(this)">
                       <i id="i_buy"  class="fa-solid fa-money-bill"></i>
                        <p>Buy Now </p>
                    </span>
                    </div>
                    </div>
                        
                    `  
            }
            
        }catch(error){
        console.log(error)

        }
        
}


login_up.addEventListener("click", function(){
    form_log.style.transform="rotatey(360deg)"
    sp_log.innerHTML="Login"
    con_pas.style.display="none"
    first_name.style.display="none"
    last_name.style.display="none"
    tel_phone.style.display="none"
    you_age.style.display="none"
    login_up.style.background="green"
    create_up.style.background="#111"

})
create_up.addEventListener("click", function(){
    form_log.style.transform="rotatey(-360deg)"
    sp_log.innerHTML="Creat"
    create_up.style.background="green"
    login_up.style.background="#111"
    con_pas.style.display=""
    first_name.style.display=""
    last_name.style.display=""
    tel_phone.style.display=""
    you_age.style.display=""

})

async function buy_pro(th){
    let Product;
    let Price;
    
    try{
        let element_buy = th.getAttribute("det_id")
        const url =`https://dummyjson.com/products/${element_buy}`
        const byu_elment = await fetch(url)
        if(!byu_elment.ok){
            throw Error(`no data gound${byu_elment.status}`)
        }
        const byu_elment_js = await byu_elment.json()
        Product = byu_elment_js.title
        Price = byu_elment_js.price
        
        

    }catch(error){
        console.log(error)

    }
    let phone = "971508785687";
    let message = `Hello AK Store!
        I want to buy:
        Product: ${Product}
        Price: $${Price}
        Quantity: 1`;
    let waUrl = `whatsapp://send?phone=${phone}&text=${encodeURIComponent(message)}`;
    window.location.href = waUrl;
}




const parent = document.getElementById('parent')
const input = document.getElementById('input')
const ota = document.getElementById('ota')
const newbasket = JSON.parse(localStorage.getItem('basketitem')) || []

const countbasket1 = document.getElementById('countbasket1')
countbasket1.innerHTML = newbasket.length
const miniparent = document.getElementById('miniparent')

const logout = document.getElementById('logout')


const products = [

    // Maxi Box
    {
        id: 1,
        name: "Maksi Box Tradition",
        image: "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2F78199004-19e7-479a-bfbc-247629a015e8&w=1920&q=75",
        price: 32000,
        category: "maksibox",
        count: 1
    },
    {
        id: 2,
        name: "Maksi Box Popular",
        image: "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2Feb0f64ba-e9f4-4373-863c-02a4620013f7&w=1920&q=75",
        price: 35000,
        category: "maksibox",
        count: 1
    },
    {
        id: 3,
        name: "Maksi Box Retro",
        image: "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2Fd78ad5ad-9634-4502-8e3d-f0c96d0aa323&w=1920&q=75",
        price: 35000,
        category: "maksibox",
        count: 1
    },
    {
        id: 4,
        name: "Maksi Box Trend",
        image: "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2F7c408517-033f-41f9-a563-3d56410e001a&w=1920&q=75",
        price: 30000,
        category: "maksibox",
        count: 1
    },

    // Club Sandwich
    {
        id: 5,
        name: "Chicken Club Sandwich",
        image: "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2F1c9ddfa3-0208-4744-896a-05cf01b292cb&w=1920&q=75",
        price: 25000,
        category: "sendvich",
        count: 1
    },
    {
        id: 6,
        name: "Classic Sandwich",
        image: "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2Fd5306c3e-c2d9-4a51-980d-94b5dd0736cd&w=1920&q=75",
        price: 5000,
        category: "sendvich",
        count: 1
    },
    {
        id: 7,
        name: "Chicken Club Sandwich",
        image: "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2Fd5306c3e-c2d9-4a51-980d-94b5dd0736cd&w=1920&q=75",
        price: 29000,
        category: "sendvich",
        count: 1
    },
    {
        id: 8,
        name: "Classic Sandwich",
        image: "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2F1c9ddfa3-0208-4744-896a-05cf01b292cb&w=1920&q=75",
        price: 15000,
        category: "sendvich",
        count: 1
    },

    // Lavash
    {
        id: 9,
        name: "Lavash",
        image: "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2F7c6ef844-be8a-4b89-bed0-01841f744594&w=1920&q=75",
        price: 25000,
        category: "lavash",
        count: 1
    },
    {
        id: 10,
        name: "Mini Lavash",
        image: "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2F607d839e-4912-4809-a90c-cc125f555851&w=1920&q=75",
        price: 5000,
        category: "lavash",
        count: 1
    },
    {
        id: 11,
        name: "Chicken Lavash",
        image: "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2F7c6ef844-be8a-4b89-bed0-01841f744594&w=1920&q=75",
        price: 29000,
        category: "lavash",
        count: 1
    },
    {
        id: 12,
        name: "Chicken Lavash",
        image: "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2F7c6ef844-be8a-4b89-bed0-01841f744594&w=1920&q=75",
        price: 11500,
        category: "lavash",
        count: 1
    }

]



const apple = [
    {
        id: 1,
        name: "iPhone 17 Pro Max",
        image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-17-pro-max-finish-select-silver-202509?wid=800&hei=800&fmt=png-alpha",
        price: 18000000,
        category: "iphone",
        count: 1
    },
    {
        id: 2,
        name: "iPhone 17",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxBSZ2w_sigLkNTbrYzLFcYloZd-Q4oKl40bXj_1eMcg&s=10",
        price: 12000000,
        category: "iphone",
        count: 1
    },
    {
        id: 3,
        name: "MacBook Pro M4",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
        price: 25000000,
        category: "macbook",
        count: 1
    },
    {
        id: 4,
        name: "MacBook Air M4",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
        price: 16000000,
        category: "macbook",
        count: 1
    },
    {
        id: 5,
        name: "iPad Pro M4",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80",
        price: 14000000,
        category: "ipad",
        count: 1
    },
    {
        id: 6,
        name: "iPad Air",
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=800&q=80",
        price: 8500000,
        category: "ipad",
        count: 1
    },
    {
        id: 7,
        name: "Apple Watch Ultra 2",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSewgSacrSFSREHUCbILl2NM16V9oRb2ACskZeOoQ3New&s=10",
        price: 9500000,
        category: "watch",
        count: 1
    },
    {
        id: 8,
        name: "Apple Watch Series 10",
        image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=800&q=80",
        price: 5500000,
        category: "watch",
        count: 1
    },
    {
        id: 9,
        name: "AirPods Pro 2",
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=80",
        price: 3200000,
        category: "airpods",
        count: 1
    },
    {
        id: 10,
        name: "AirPods Max",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        price: 7500000,
        category: "airpods",
        count: 1
    }
]

function renderapple(apple){   
    apple.map(item => {
        const div = document.createElement("div")
        div.innerHTML = `
        <div class="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img
    src="${item.image}"
    alt="${item.name}"
    class="w-full h-56 object-contain p-4 bg-white"
    loading="lazy"
    onerror="this.src='https://placehold.co/600x400?text=Image+Not+Found'" />
      </figure>
      <div class="card-body">
        <h2 class="card-title">${item.name}</h2>
        <p>${item.category}</p>
        <div class="card-actions justify-end">
          <button id="btnbuy" class="btn btn-primary">${item.price}  $</button>
        </div>
      </div>
    </div>
        `
            const btnbuy = div.querySelector('#btnbuy')
            btnbuy.addEventListener("click", () => {
                newbasket.push(item)

                localStorage.setItem('basketitem', JSON.stringify(newbasket))
            })

    ota.append(div)
})
}
renderapple(apple)

const userreg = JSON.parse(localStorage.getItem("user"))

const navimg = document.getElementById("navimg")

const navname = document.getElementById("navname")


function renderlist(prod){   
    prod.map(item => {
        const div = document.createElement("div")
        div.innerHTML = `
        <div class="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img
    src="${item.image}"
    alt="${item.name}"
    class="w-full h-56 object-contain p-4 bg-white"
    loading="lazy"
    onerror="this.src='https://placehold.co/600x400?text=Image+Not+Found'" />
      </figure>
      <div class="card-body">
        <h2 class="card-title">${item.name}</h2>
        <p>${item.category}</p>
        <div class="card-actions justify-end">
          <button id="btnbuy" class="btn btn-primary">${item.price}  $</button>
        </div>
      </div>
    </div>
        `
            const btnbuy = div.querySelector('#btnbuy')
            btnbuy.addEventListener("click", () => {
                newbasket.push(item)

                localStorage.setItem('basketitem', JSON.stringify(newbasket))
            })

    parent.append(div)
})
}
renderlist(products)


navimg.innerHTML = `
<img
            alt="Tailwind CSS Navbar component"
            src="${userreg[0].img}" />
`
navname.innerHTML = `
            <h1>${userreg[0].name}</h1>
    
`




input.addEventListener('input' , () => {
    const filterProd = products.filter(item =>item.name.toLowerCase().includes(input.value.toLowerCase()))
    console.log(filterProd);

    const filterapple = apple.filter(item =>item.name.toLowerCase().includes(input.value.toLowerCase()))
    console.log(filterProd);
    parent.innerHTML = ``
    ota.innerHTML = ``
    renderlist(filterProd)
    renderapple(filterapple)
})


newbasket.map(item => {
    const div = document.createElement('div')
    div.innerHTML = `
        <img src="${item.image}" alt="">
        <h2 class="w-[180px]">${item.name}</h2>

    `
    miniparent.append(div)
})



logout.addEventListener('click' , () => {
    window.location.href = 'index.html'
})  
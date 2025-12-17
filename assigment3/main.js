
var productList = [];
var viewer = document.getElementById("viewer");
var fav_body = document.getElementById("fav_body");
var emg_body = document.getElementById("emg_body");
var fav_counter = document.getElementById("fav_counter")
var emg_counter = document.getElementById("emg_counter")
var people_counter = document.getElementById("people_counter")
var Allinputs = document.querySelectorAll("input")
var passregex = false
var counter = -1;



if (localStorage.getItem("productList")) {
    productList = JSON.parse(localStorage.getItem("productList"))
    counter = localStorage.getItem("counter")

    console.log(productList);
    console.log(counter);
    display();
}


var product =
{
    ID: "",
    Name,
    Phone,
    Email,
    Address,
    isfav: false,
    isemg: false

}


function reset() {
    product.Name = product.Address = product.Email = product.ID = product.Phone = '';
    var inp = document.getElementById("Name")
    inp.value = "";

    var inp = document.getElementById("Address")
    inp.value = "";

    var inp = document.getElementById("Phone")
    inp.value = "";

    var inp = document.getElementById("Email")
    inp.value = "";
}

function UnConfirmedInput(inp) {

    product[inp.name] = inp.value;
    inputs = document.getElementById(inp.name);

    if (inp.name == 'Phone' && String(inp.value).match(/^(010|011|012)\d{8}$/) ||
        inp.name == 'Email' && String(inp.value).match(/(@gmail.com)$/) ||
        inp.name != 'Email' && inp.name != 'Phone'

    ) {
        inputs.classList.remove("is-invalid")
        inputs.classList.add("is-valid")
    }
    else {
        inputs.classList.remove("is-valid")
        inputs.classList.add("is-invalid")

    }

    passregex = chechInputs()


    console.log("Product:");
    console.log(product);



}
function UnConfirmedChecks(inp) {
    product[inp.name] = !product[inp.name];
    console.log("Product:");
    console.log(product);
}

function chechInputs() {
    for (var i = 0; i < Allinputs.length; i++) {
        if (Allinputs[i].classList.contains("is-invalid")) {
            return false
        }
    }
    return true
}
function FormConfirmed(FR) {
    var isUpdated = false;
    //check if item existed,(for updates)
    for (var i = 0; i < productList.length ?? 0; i++) {
        if (product.ID === productList[i].ID) {
            console.log("0----------------------0")
            if (!passregex) {
                reset()
                Swal.fire({
                    title: "Input?",
                    text: "there is issue with input",
                    icon: "question"
                });
                alert("issue with input")
                return
            }
            console.log(product);
            console.log(productList[i]);
            Swal.fire({
                title: "Update!",
                text: "item updated successfully!",
                icon: "success"
            });
            alert("updated")
            isUpdated = true
            productList[i] = product;

        }

    }
    if (!isUpdated) {
        if (!passregex) {
            reset()
            Swal.fire({
                title: "Input?",
                text: "there is issue with input",
                icon: "question"
            });
        alert("issue with input")
            return
        }
        counter++

        Swal.fire({
            title: "Good job!",
            text: "element created" + counter,
            icon: "success"
        });
        alert("element added")
        
        product.ID = counter
        productList.push(product)

    }

    // console.log(product);
    // main.innerHTML=`<h1>${productList[0]}</h1>`;
    localStorage.setItem("productList", JSON.stringify(productList));
    localStorage.setItem("counter", counter);

    console.log("Saved:", productList);
}



function activeFavourite(index) {
    console.log("active fav")
    productList[index].isfav = !(productList[index].isfav);
    display()
}
function activeEmergency(index) {
    console.log("active emergency")
    productList[index].isemg = !(productList[index].isemg);
    display()
}
function get_search() {
    inp_result = String(document.getElementById("search")?.value) ?? '';
    return inp_result

}
// function searching(inp)
// {
//     var content=``
//     var review=String(inp.value)||""
//     var name_abrev;


//     if(review=="")
//     {display()

//     }
//     else
//     {


//         for(var i=0;i<productList.length;i++)
//         {
//             if( productList[i].Name.split(" ").length>1)
//             {
//                 name_abrev=(productList[i].Name.split(" ").at(0).charAt(0) + productList[i].Name.split(" ").at(1)?.charAt(0) ).toUpperCase();
//             }
//             else
//             {
//                 name_abrev=(productList[i].Name.split(" ").at(0).charAt(0)).toUpperCase();
//             }
//             if(String(productList[i].Name).toLowerCase().search(review.toLowerCase())>-1||String(productList[i].Phone).search(review)>-1)
//              content +=
//                 `

//                 <div class="spacer p-3">

//                     <div class="card w-100">
//                         <div class="card-body bg-white" style="width:fit-content;">


//                             <div class="d-flex">

//                                 <div
//                                     class="logo ProfilePhoto mx-2 p-3 rounded-4 fs-4 d-flex justify-content-center align-items-center">
//                                                  ${name_abrev }
//                                 </div>
//                                 <div class="logoWrapper px-2">
//                                     <h4 class=" p-0 m-0 " style="font-weight:700;">${productList[i].Name}
//                                     </h4>


//                                     <div class="d-flex">

//                                         <div
//                                             class="logo bg-body-secondary p-1 rounded-1 d-flex justify-content-center align-items-center">
//                                             <i class="fa-solid fa-phone "></i>
//                                         </div>
//                                         <div class="logoWrapper px-2 ">
//                                             <p class="ghostWrite m-0">
//                                                 ${productList[i].Phone}
//                                             </p>



//                                         </div>
//                                     </div>


//                                 </div>
//                             </div>

//                             <div class="d-flex my-3 ">

//                                 <div
//                                     class="logo bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
//                                     <i class="fa-solid fa-envelope "></i>
//                                 </div>
//                                 <div class="logoWrapper px-2 ">
//                                     <p class="ghostWrite m-0 fs-6">
//                                           ${productList[i].Email}

//                                     </p>



//                                 </div>
//                             </div>

//                             <div class="d-flex my-3 ">

//                                 <div
//                                     class="logo bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
//                                     <i class="fa-solid fa-location "></i>
//                                 </div>
//                                 <div class="logoWrapper px-2 ">
//                                     <p class="ghostWrite m-0 fs-6">
//                                           ${productList[i].Address}
//                                     </p>



//                                 </div>
//                             </div>

//                         </div>
//                         <div class="card-footer d-flex justify-content-between">

//                             <div class="lhs d-flex ">

//                                 <div
//                                     class="logo bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
//                                     <i class="fa-solid fa-envelope"></i>
//                                 </div>

//                                 <div
//                                     class="logo bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
//                                     <i class="fa-solid fa-location "></i>
//                                 </div>
//                             </div>

//                             <div class="rhs d-flex justify-content-evenly w-50">
//                                 <button
//                                     class="logo btn bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
//                                     <i class="fa-solid fa-heartbeat" onclick="activeEmergency(${i})"></i>
//                                 </button>

//                                 <button
//                                     class="logo btn bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
//                                     <i class="fa-solid fa-star" onclick="activeFavourite(${i})" ></i>
//                                 </button>

//                                 <button
//                                     class="logo btn bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
//                                     <i class="fa-solid fa-pencil" onclick="Update(${i})" data-bs-toggle="modal" data-bs-target="#GetForm"></i>
//                                 </button>

//                                 <button
//                                     class="logo btn bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
//                                     <i class="fa-solid fa-trash" onclick="Delete(${productList[i].ID})"></i>
//                                 </button>
//                             </div>
//                         </div>
//                     </div>

//                 </div>

//             `  
//         }
//         viewer.innerHTML=content
//     }




// }
function display() {

    var favourites = ``;
    var emergency = ``;
    var content = ``;
    var F_counter = 0;
    var E_counter = 0;
    var name_abrev;
    var reviewer = String(get_search())
    console.log("reviewer:", reviewer)


    for (var i = 0; i < productList.length; i++) {

        if (productList[i].Name.split(" ").length > 1) {
            name_abrev = (productList[i].Name.split(" ").at(0).charAt(0) + productList[i].Name.split(" ").at(1)?.charAt(0)).toUpperCase();
        }
        else {
            name_abrev = (productList[i].Name.split(" ").at(0).charAt(0)).toUpperCase();
        }
        if (productList[i].isfav) {
            F_counter++;
            favourites +=
                ` 
            <div class="card bg-transparent p-0 border-0 my-2 rounded-4 w-100">
            <div class="card-body p-0 d-flex align-items-center">
            
            <div class="C2 text-white rounded-2 fs-6 d-flex justify-content-center align-items-center"
            style="padding: 10px;">
            ${name_abrev}
            
            </div>
            <div class="logoWrapper px-2">
            <H6>${productList[i].Name}</H6>
            <p class=" p-0 m-0 fs-6 ghostWrite">${productList[i].Phone}</p>
            </div>
            </div>
            
            </div>
            
            `
        }
        if (productList[i].isemg) {

            E_counter++;
            emergency +=
                `     
                      <div class="card bg-transparent p-0 border-0 my-2 rounded-4 w-100">
                      <div class="card-body p-0 d-flex align-items-center">
                      
                      <div class="C3 text-white rounded-2 fs-6 d-flex justify-content-center align-items-center"
                      style="padding: 10px;">
                      ${name_abrev}
                      
                      </div>
                      <div class="logoWrapper px-2">
                      <H6>${productList[i].Name}</H6>
                      <p class=" p-0 m-0 fs-6 ghostWrite">${productList[i].Phone}</p>
                      </div>
                      </div>
                      
                      </div>
                      
                      `
        }


        if (reviewer === '' || (String(productList[i].Name).toLowerCase().search(reviewer.toLowerCase()) > -1 || String(productList[i].Phone).search(reviewer) > -1))
            content +=
                `
        
                <div class="spacer p-3">

                    <div class="card w-100">
                        <div class="card-body bg-white" style="width:fit-content;">


                            <div class="d-flex">

                                <div
                                    class="logo ProfilePhoto mx-2 p-3 rounded-4 fs-4 d-flex justify-content-center align-items-center">
                                                 ${name_abrev}
                                </div>
                                <div class="logoWrapper px-2">
                                    <h4 class=" p-0 m-0 " style="font-weight:700;">${productList[i].Name}
                                    </h4>


                                    <div class="d-flex">

                                        <div
                                            class="logo bg-body-secondary p-1 rounded-1 d-flex justify-content-center align-items-center">
                                            <i class="fa-solid fa-phone "></i>
                                        </div>
                                        <div class="logoWrapper px-2 ">
                                            <p class="ghostWrite m-0">
                                                ${productList[i].Phone}
                                            </p>



                                        </div>
                                    </div>


                                </div>
                            </div>

                            <div class="d-flex my-3 ">

                                <div
                                    class="logo bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-envelope "></i>
                                </div>
                                <div class="logoWrapper px-2 ">
                                    <p class="ghostWrite m-0 fs-6">
                                          ${productList[i].Email}

                                    </p>



                                </div>
                            </div>

                            <div class="d-flex my-3 ">

                                <div
                                    class="logo bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-location-dot"></i>
                                </div>
                                <div class="logoWrapper px-2 ">
                                    <p class="ghostWrite m-0 fs-6">
                                          ${productList[i].Address}
                                    </p>



                                </div>
                            </div>

                        </div>
                        <div class="card-footer d-flex justify-content-between">

                            <div class="lhs d-flex ">

                                <div
                                    class="logo bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-envelope"></i>
                                </div>

                                <div
                                    class="logo bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-location-dot"></i>
                                </div>
                            </div>

                            <div class="rhs d-flex justify-content-evenly w-50">
                                <button
                                    class="logo btn bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-heartbeat" onclick="activeEmergency(${i})"></i>
                                </button>

                                <button
                                    class="logo btn bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-star" onclick="activeFavourite(${i})" ></i>
                                </button>

                                <button
                                    class="logo btn bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-pencil" onclick="Update(${i})" data-bs-toggle="modal" data-bs-target="#GetForm"></i>
                                </button>

                                <button
                                    class="logo btn bg-body-secondary p-1 rounded-3 d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-trash" onclick="Delete(${productList[i].ID})"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                </div>

        `

    }

    people_counter.innerHTML = `${productList.length}`
    fav_counter.innerHTML = `${F_counter}`
    emg_counter.innerHTML = `${E_counter}`
    viewer.innerHTML = content;
    fav_body.innerHTML = favourites;
    emg_body.innerHTML = emergency;
}

function Update(index) {
    var form = document.getElementById("forming");
    var inputsCollection;

    product.ID = productList[index].ID;
    product.isfav = productList[index].isfav;
    product.isemg = productList[index].isemg;
    inputsCollection = document.getElementById("Name");
    inputsCollection.value = productList[index].Name;
    UnConfirmedInput(inputsCollection)

    inputsCollection = document.getElementById("Phone");
    inputsCollection.value = productList[index].Phone;
    UnConfirmedInput(inputsCollection)


    inputsCollection = document.getElementById("Email");
    inputsCollection.value = productList[index].Email;
    UnConfirmedInput(inputsCollection)

    inputsCollection = document.getElementById("Address");
    inputsCollection.value = productList[index].Address;
    UnConfirmedInput(inputsCollection)

}

function Delete(id) {
    var Deleteindex;
    for (var i = 0; i < productList.length; i++) {
        if (productList[i].ID === id) {
            Deleteindex = i;
        }
    }
    if (!confirm("Are you want delete " + productList[Deleteindex].Name)) {
        return;
    }
    productList.splice(Deleteindex, 1);
    console.log("new List:");
    console.log(productList);
    localStorage.setItem("productList", JSON.stringify(productList));
    localStorage.setItem("counter", counter);
    display();
}






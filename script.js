const createBtn=document.querySelector('#create');
const formDiv=document.querySelector(".form");
const closeBtn=document.querySelector("#close");
const form=document.querySelector('form');
const products=document.querySelector(".products");
const form_submit_btn=document.querySelector("#form-submit-btn");


// let productArr=[];
let updateIndex=null;
let productArr=JSON.parse(localStorage.getItem("products"))||[];
// console.log(lsd);


let ui= () =>{
 products.innerHTML="";
//  if(!lsd)return;
  productArr.forEach((elem,index)=>{
      products.innerHTML+=`<div class="card">
        <div class="top">
             <img src=${elem.imgUrl} alt="">
        </div>
        <div class="bottom">
            <div class="bottom_top"> 
             <h2>${elem.productName}</h2>
             <h3>${elem.description}</h3>
             <h3>${elem.price}</h3>
            </div>
            <div class="bottom_right">
                <button onclick="updateProduct('${elem.productName}') "  id="Updatebtn">Update</button>
                <button onclick="deleteProduct(${index})"   id="Deletebtn">Delete</button>
            </div> 
        </div>
    </div>`
  })
};
ui();
createBtn.addEventListener('click',()=>{
 formDiv.style.display='flex';
});

closeBtn.addEventListener("click",()=>{
    formDiv.style.display='none';
})

form.addEventListener('submit',(e)=>{
e.preventDefault();
let productName=e.target[0].value;
let description=e.target[1].value;
let price=e.target[2].value;
let imgUrl=e.target[3].value;

if(productName.trim()==='' || description.trim()==='' || price===''|| imgUrl===''){
     alert("These fields are required");
     return;
}

let obj={
productName,
description,
price,
imgUrl
}

if(updateIndex!=null){
productArr[updateIndex]=obj;
updateIndex=null;
localStorage.setItem("products",JSON.stringify(productArr));
}else{
productArr.push(obj);
localStorage.setItem("products",JSON.stringify(productArr));
}

ui();
form.reset();
});

form_submit_btn.addEventListener('click',(e)=>{
    formDiv.style.display="none";
})



const updateProduct=(name)=>{
formDiv.style.display="flex";    
let product=productArr.find((elem)=> elem.productName===name);
updateIndex=productArr.findIndex((elem)=> elem.productName===name);
form[0].value=product.productName;
form[1].value=product.description;
form[2].value=product.price;
form[3].value=product.imgUrl;
}

function deleteProduct(index){
  productArr.splice(index,1);
  localStorage.setItem("products",JSON.stringify(productArr));
  ui();
}
 
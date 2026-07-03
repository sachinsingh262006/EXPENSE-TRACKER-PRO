// ===============================
// Expense Tracker Pro
// ===============================

// Elements
const title = document.getElementById("title");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

const addBtn = document.getElementById("addBtn");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const saving = document.getElementById("saving");

const list = document.getElementById("list");
const search = document.getElementById("search");

const clearBtn = document.getElementById("clearBtn");

// ===============================

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

let editIndex = -1;

// ===============================

function saveData(){

localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);

}

// ===============================

function updateSummary(){

let totalIncome = 0;

let totalExpense = 0;

transactions.forEach(item=>{

if(item.type==="income"){

totalIncome += item.amount;

}else{

totalExpense += item.amount;

}

});

balance.innerText="₹"+(totalIncome-totalExpense);

income.innerText="₹"+totalIncome;

expense.innerText="₹"+totalExpense;

saving.innerText="₹"+(totalIncome-totalExpense);

}

// ===============================

function displayTransactions(filter=""){

list.innerHTML="";

transactions
.filter(item=>

item.title
.toLowerCase()
.includes(filter.toLowerCase())

)
.forEach((item,index)=>{

const li=document.createElement("li");

li.className=item.type;

li.innerHTML=`

<div>

<h3>${item.title}</h3>

<small>

${item.category}

|

${item.date}

</small>

</div>

<div>

<strong>

₹${item.amount}

</strong>

<button onclick="editTransaction(${index})">

✏️

</button>

<button onclick="deleteTransaction(${index})">

🗑️

</button>

</div>

`;

list.appendChild(li);

});

updateSummary();

saveData();

}

// ===============================

addBtn.addEventListener("click",()=>{

if(

title.value===""

||

amount.value===""

){

alert("Please Fill All Fields");

return;

}

const data={

title:title.value,

amount:Number(amount.value),

type:type.value,

category:category.value,

date:date.value

};

if(editIndex===-1){

transactions.push(data);

}else{

transactions[editIndex]=data;

editIndex=-1;

addBtn.innerText="Add Transaction";

}

displayTransactions();

clearForm();

});

// ===============================

function clearForm(){

title.value="";

amount.value="";

date.value="";

type.value="income";

category.value="Food";

}

// ===============================

function deleteTransaction(index){

if(confirm("Delete Transaction?")){

transactions.splice(index,1);

displayTransactions();

}

}

// ===============================

function editTransaction(index){

const item=transactions[index];

title.value=item.title;

amount.value=item.amount;

type.value=item.type;

category.value=item.category;

date.value=item.date;

editIndex=index;

addBtn.innerText="Update";

}

// ===============================

search.addEventListener("keyup",(e)=>{

displayTransactions(e.target.value);

});

// ===============================

clearBtn.addEventListener("click",()=>{

if(confirm("Delete All Transactions?")){

transactions=[];

displayTransactions();

}

});

// ===============================

displayTransactions();
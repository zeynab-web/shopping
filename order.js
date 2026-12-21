const firstname = document.getElementById("name");
const lastname = document.getElementById("family");
const bookdrap = document.getElementById("bookdrap");
const dropname = document.getElementById("dropname");
const btn = document.getElementById("btn");
const final = document.getElementById("final");
// ###############################

btn.addEventListener("click", function () {
 const fname = firstname.value;
 const flastname = lastname.value;
 if (fname === "" || flastname === "") {
  alert("لطفا نام نام خانوادگی را وارد کنید");

  return;
 }
 final.value = "";
 //  final.value = ` ${fname} ${flastname}`;
 //  #######################
 const dropname1 = Number(dropname.value);
 const bookdrap1 = Number(bookdrap.value);
 let total = dropname1 + bookdrap1;
 if (total >= 1000000) {
  let discount = total * 0.3;
  total = total - discount;
 } else {
  total = total - 0;
 }
 final.value = `نام ونام خانوادگی:\n${fname} 
 ${flastname}\n-مبلغ نهایی: ${total}`;
});

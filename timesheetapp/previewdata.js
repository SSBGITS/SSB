const selectedactivity = JSON.parse(sessionStorage.getItem("selectedactivity"));

// cek dulu biar gak error kalau kosong
if (selectedactivity) {
  document.getElementById("orderku").innerText = selectedactivity.order;
document.getElementById("activityku").innerText = 
selectedactivity.operationtext+" Sequence : "+selectedactivity.activity;
document.getElementById("partku").innerText = selectedactivity.operationtext;

} else {
  document.getElementById("orderku").innerText = "-";
}

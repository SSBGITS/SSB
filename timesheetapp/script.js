function goToMenu() {
  window.location.href = "mainmenu.html";
}

function goHome() {
  window.location.href = "index.html";
}

function gotojob() {
  window.location.href = "menujob.html";
}

async function caridata() {
  const order = document.getElementById("orderinput").value;
}


//===============API POSTGRES====================

 async function loaddatapg() {

  const order = document.getElementById("orderinput").value;
  
  let selectedRow = null; // 🔹 variable global
  try {
    // 🔹 Ganti ke API kamu
    const response = await fetch(`http://localhost:3000/sowkk?order=${order}`);
    const data = await response.json();

    const gallery = document.getElementById("gallery");
    gallery.innerHTML = ""; // reset biar ga dobel

    data.forEach((item) => {
      const container = document.createElement("div");
      container.classList.add("item");

      const rowData = {
        order: item.order,
        operationtext: item.operationtext,
        activity: item.activity,
        planhours: item.planhours,
        workcenter: item.workcenter,
      };

      const orderBox = document.createElement("div");
      orderBox.classList.add("textbox", "order");
      orderBox.textContent = rowData.order;

      const seqBox = document.createElement("div");
      seqBox.classList.add("textbox", "seq");
      seqBox.textContent = rowData.activity;

      const hrsBox = document.createElement("div");
      hrsBox.classList.add("textbox", "hrs");
      hrsBox.textContent = rowData.planhours;

      const actBox = document.createElement("div");
      actBox.classList.add("textbox", "act");
      actBox.textContent = rowData.operationtext;
      
      const wctBox = document.createElement("div");
      wctBox.classList.add("textbox", "wct");
      wctBox.textContent = rowData.workcenter;

      container.appendChild(orderBox);
      container.appendChild(actBox);
      container.appendChild(seqBox);
      container.appendChild(hrsBox);
      container.appendChild(wctBox);

      // klik row → simpan ke variable
      container.addEventListener("click", () => {
        // hilangkan highlight dari row lain
        document
          .querySelectorAll(".item")
          .forEach((el) => el.classList.remove("selected"));
        container.classList.add("selected");

        selectedRow = rowData;
        let selectedactivity = JSON.parse(sessionStorage.getItem("selectedactivity"));
        sessionStorage.setItem("selectedactivity", JSON.stringify(selectedRow)); // simpan
        // const val = localStorage.getItem("order"); // ambil
        window.location.href = "mainmenu.html";
        console.log("Row terpilih:", selectedRow);
        console.log("act: ",selectedactivity);
        // contoh akses: console.log(selectedRow.order)
        document.getElementById("order").innerText ="Order: " + selectedRow.order;
        document.getElementById("act").innerText ="Activity: " + selectedRow.act;
        document.getElementById("seq").innerText = "Seq: " + selectedRow.seq;
        document.getElementById("hrs").innerText = "Hours: " + selectedRow.hrs;
        document.getElementById("wct").innerText = "Workcenter: " + selectedRow.workcenter;
      });

      gallery.appendChild(container);
    });
  } catch (error) {
    console.error("Gagal load data dari API", error);
  }
}

document.getElementById("loadBtn").addEventListener("click", loaddatapg);


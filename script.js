document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("tableForm");
  const numInput = document.getElementById("number");
  const uptoInput = document.getElementById("upto");
  const result = document.getElementById("result");
  const clearBtn = document.getElementById("clear");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // stop page reload
    result.innerHTML = "";

    let n = parseInt(numInput.value);
    let upto = parseInt(uptoInput.value);

    if (isNaN(n) || isNaN(upto) || upto <= 0) {
      result.innerHTML = "<p style='color:red'>Please enter valid inputs.</p>";
      return;
    }

    let output = `<h3>Table of ${n} (1 to ${upto})</h3>`;
    for (let i = 1; i <= upto; i++) {
      output += `<p>${n} × ${i} = ${n * i}</p>`;
    }
    result.innerHTML = output;
  });

  clearBtn.addEventListener("click", () => {
    numInput.value = "";
    uptoInput.value = 10;
    result.innerHTML = "";
    numInput.focus();
  });
});



const form = document.getElementById("myform");

form.addEventListener("submit", async  (e) => {
    e.preventDefault();
    const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form), 
        headers: { "Accept": "application/json" }
    });
    if (response.ok) {
        alert("Сообщение отправлено!");
        form.reset();
    } else {
        alert("Ошибка, попробуйте еще раз");
    }
});